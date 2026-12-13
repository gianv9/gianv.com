// Lightweight E2E smoke test: checks 0 console errors, 0 horizontal overflow on mobile & desktop,
// EN/ES toggle, and entering a house + opening an animated station in /play.
// Run with: BASE_URL=http://127.0.0.1:4321 node tests/smoke.mjs

import { mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const pwPath = process.env.PLAYWRIGHT_MODULE || 'playwright';
const { chromium } = require(pwPath);

const BASE_URL = process.env.BASE_URL || 'http://127.0.0.1:4321';
const SHOT_DIR = process.env.SHOT_DIR || '';
if (SHOT_DIR) mkdirSync(SHOT_DIR, { recursive: true });

const ROUTES = [
  '/',
  '/play',
  '/projects/finanzen',
  '/projects/lab-infra-iac',
  '/projects/ai-fitness-agent',
  '/projects/transactional-ai-agent',
  '/projects/payments-telecom-leadership',
  '/notes/dns-as-code',
  '/notes/dual-mode-site',
  '/notes/zotero-quick-capture',
  '/notes/ship-to-write-skill',
  '/notes/personal-cloud-k3s-gitops',
];
const VIEWPORTS = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'mobile', width: 360, height: 780 },
];

const browser = await chromium.launch();
let failed = false;

try {
  for (const vp of VIEWPORTS) {
    const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });

    for (const route of ROUTES) {
      const res = await page.goto(`${BASE_URL}${route}`, { waitUntil: 'networkidle' });
      if (!res || res.status() !== 200) {
        console.error(`FAIL [${vp.name}] ${route}: HTTP ${res?.status()}`);
        failed = true;
      }
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
      if (overflow) {
        console.error(`FAIL [${vp.name}] ${route}: horizontal overflow detected`);
        failed = true;
      }
    }

    if (SHOT_DIR) {
      await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' });
      await page.screenshot({ path: `${SHOT_DIR}/home-${vp.name}.png` });
    }

    // Test EN/ES toggle on home
    await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' });
    const before = await page.evaluate(() => document.documentElement.dataset.lang);
    await page.click('#langToggle');
    const after = await page.evaluate(() => document.documentElement.dataset.lang);
    if (before === after) {
      console.error(`FAIL [${vp.name}] EN/ES toggle did not change lang`);
      failed = true;
    }

    // Test Related Notes & retro diagram on /projects/lab-infra-iac
    await page.goto(`${BASE_URL}/projects/lab-infra-iac`, { waitUntil: 'networkidle' });
    const labChecks = await page.evaluate(() => ({
      relatedNotes: document.querySelectorAll('.related-notes .note-row').length,
      diagrams: document.querySelectorAll('.gb-diagram').length,
    }));
    if (labChecks.relatedNotes < 3 || labChecks.diagrams < 2) {
      console.error(`FAIL [${vp.name}] /projects/lab-infra-iac checks failed:`, labChecks);
      failed = true;
    }

    // Test /play: enter Finanzen house & open IMPACT animated scene
    await page.goto(`${BASE_URL}/play?enter=finanzen`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(300);
    if (SHOT_DIR) {
      await page.screenshot({ path: `${SHOT_DIR}/play-interior-${vp.name}.png` });
    }
    await page.click('.quick-pill:has-text("IMPACT")');
    await page.waitForSelector('#dialogue.open', { timeout: 5000 });
    await page.waitForTimeout(250);
    if (SHOT_DIR) {
      await page.screenshot({ path: `${SHOT_DIR}/play-showcase-finanzen-${vp.name}.png` });
    }

    // Verify dialogue ARIA + focus management & Enter on focused link inside #dialogue navigates cleanly
    const dlgA11y = await page.evaluate(() => {
      const dlg = document.getElementById('dialogue');
      return {
        modal: dlg?.getAttribute('aria-modal'),
        labelledBy: dlg?.getAttribute('aria-labelledby'),
        focusInside: dlg?.contains(document.activeElement) ?? false,
      };
    });
    if (dlgA11y.modal !== 'true' || dlgA11y.labelledBy !== 'dlgTitle' || !dlgA11y.focusInside) {
      console.error(`FAIL [${vp.name}] dialogue a11y/focus check failed:`, dlgA11y);
      failed = true;
    }

    const writeupLink = page.locator('#dialogue a.dialogue-link').first();
    await writeupLink.focus();
    await Promise.all([
      page.waitForURL('**/projects/finanzen', { timeout: 5000 }),
      page.keyboard.press('Enter'),
    ]);

    // Test Infra Lab architecture diagram scene + B1F stairs transition
    await page.goto(`${BASE_URL}/play?enter=lab-infra-iac`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(250);
    await page.click('.quick-pill:has-text("ARCH")');
    await page.waitForSelector('#dialogue.open', { timeout: 5000 });
    await page.waitForTimeout(250);
    if (SHOT_DIR) {
      await page.screenshot({ path: `${SHOT_DIR}/play-showcase-lab-${vp.name}.png` });
    }
    await page.keyboard.press('Escape');
    await page.waitForSelector('#dialogue.open', { state: 'hidden', timeout: 3000 });

    await page.click('.quick-pill:has-text("▼ B1F")');
    await page.waitForSelector('.quick-pill:has-text("▲ 1F")', { timeout: 5000 });
    const b1fBadge = await page.textContent('#locationBadge');
    if (!b1fBadge?.includes('B1F')) {
      console.error(`FAIL [${vp.name}] B1F stairs did not switch floor (badge: ${b1fBadge})`);
      failed = true;
    }

    // Test mobile D-pad pointer events + multi-touch isolation
    if (vp.name === 'mobile') {
      await page.goto(`${BASE_URL}/play`, { waitUntil: 'networkidle' });
      await page.waitForTimeout(200);
      await page.evaluate(() => {
        const rightBtn = document.querySelector('.dpad button[data-dir="right"]');
        const btnA = document.getElementById('btnA');
        if (!rightBtn || !btnA) throw new Error('Missing touch controls');
        rightBtn.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true, pointerId: 1 }));
        btnA.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true, pointerId: 2 }));
        window.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, cancelable: true, pointerId: 2 }));
        rightBtn.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, cancelable: true, pointerId: 1 }));
      });
      await page.waitForTimeout(200);
    }

    if (errors.length) {
      console.error(`FAIL [${vp.name}] console/page errors:`, errors);
      failed = true;
    }
    await context.close();
  }
} finally {
  await browser.close();
}

if (failed) process.exit(1);
console.log('ALL SMOKE CHECKS PASSED!');
