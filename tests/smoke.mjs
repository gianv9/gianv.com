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
  '/projects/finance-pipeline',
  '/projects/ai-fitness-agent',
  '/projects/transactional-ai-agent',
  '/projects/payments-telecom-leadership',
  '/notes/dns-as-code',
  '/notes/dual-mode-site',
  '/notes/zotero-quick-capture',
  '/notes/ship-to-write-skill',
  '/notes/personal-cloud-k3s-gitops',
  '/notes/hybrid-edge-arm64-k3s-node',
  '/notes/gitops-update-pipeline',
  '/notes/layered-k3s-observability',
  '/notes/airlock-finance-pipeline',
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

    // Test EN/ES toggle on home + one-page cartridge accordion & soft drill-down
    await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' });
    const initiallyOpen = await page.getAttribute('#consoleDrawer', 'data-open');
    const expectedInitial = vp.width >= 720 ? 'true' : 'false';
    if (initiallyOpen !== expectedInitial) {
      console.error(`FAIL [${vp.name}] home cartridge drawer expected data-open=${expectedInitial} (got: ${initiallyOpen})`);
      failed = true;
    }
    const before = await page.evaluate(() => document.documentElement.dataset.lang);
    await page.click('#langToggle');
    const after = await page.evaluate(() => document.documentElement.dataset.lang);
    if (before === after) {
      console.error(`FAIL [${vp.name}] EN/ES toggle did not change lang`);
      failed = true;
    }

    const themeBefore = await page.evaluate(() => document.documentElement.dataset.theme);
    await page.click('#themeToggle');
    const themeAfter = await page.evaluate(() => document.documentElement.dataset.theme);
    if (themeBefore === themeAfter) {
      console.error(`FAIL [${vp.name}] theme toggle did not change data-theme`);
      failed = true;
    }

    // Verify module switching pushes history & Back steps cleanly inside /
    await page.click('[data-console-tab="experience"]');
    await page.waitForSelector('#consoleDrawer[data-open="true"]', { timeout: 3000 });
    await page.click('[data-console-tab="projects"]');
    await page.waitForSelector('#consoleDrawer[data-open="true"]', { timeout: 3000 });
    await page.goBack();
    await page.waitForTimeout(200);
    const backHash = await page.evaluate(() => window.location.hash);
    if (backHash !== '#experience') {
      console.error(`FAIL [${vp.name}] browser Back did not step back to #experience (got: ${backHash})`);
      failed = true;
    }
    await page.click('[data-console-tab="projects"]');
    await page.waitForFunction(() => {
      const txt = document.getElementById('consoleCrumbs')?.textContent || '';
      return txt.includes('SYS.MAP') && (txt.includes('Projects') || txt.includes('Proyectos'));
    }, { timeout: 3000 });
    if (SHOT_DIR) {
      await page.waitForTimeout(300);
      await page.screenshot({ path: `${SHOT_DIR}/home-projects-open-${vp.name}.png` });
    }

    // Soft-navigate to /projects/lab-infra-iac via ClientRouter & verify lang persists
    await Promise.all([
      page.waitForURL('**/projects/lab-infra-iac', { timeout: 5000 }),
      page.click('#projects a[href="/projects/lab-infra-iac"]'),
    ]);
    await page.waitForLoadState('networkidle');
    const prefsAfterNav = await page.evaluate(() => ({
      lang: document.documentElement.dataset.lang,
      theme: document.documentElement.dataset.theme,
    }));
    if (prefsAfterNav.lang !== after || prefsAfterNav.theme !== themeAfter) {
      console.error(`FAIL [${vp.name}] prefs reset after ClientRouter nav:`, prefsAfterNav);
      failed = true;
    }

    // Test Related Notes & interactive isometric diorama on /projects/lab-infra-iac
    const labChecks = await page.evaluate(() => {
      const canvas = document.querySelector('[data-lab-diorama] canvas');
      return {
        relatedNotes: document.querySelectorAll('.related-notes .note-row').length,
        diagrams: document.querySelectorAll('.gb-diagram').length,
        crumbs: document.querySelectorAll('.gb-crumb-item').length,
        dioramaCanvasReady: Boolean(canvas && canvas.width > 100 && canvas.height > 100),
      };
    });
    if (
      labChecks.relatedNotes < 3 ||
      labChecks.diagrams < 1 ||
      labChecks.crumbs < 3 ||
      !labChecks.dioramaCanvasReady
    ) {
      console.error(`FAIL [${vp.name}] /projects/lab-infra-iac checks failed:`, labChecks);
      failed = true;
    }

    // Exercise diorama controls (DMG 8-Bit, Zoom, Fullscreen + Reset)
    await page.click('[data-diorama-dmg]');
    await page.click('[data-diorama-zoom-in]');
    await page.click('[data-diorama-zoom-out]');
    await page.click('[data-diorama-fullscreen]');
    const ctrlState = await page.evaluate(() => {
      const fig = document.querySelector('[data-lab-diorama]');
      const rect = fig?.getBoundingClientRect();
      return {
        dmgPressed: document.querySelector('[data-diorama-dmg]')?.getAttribute('aria-pressed'),
        fsPressed: document.querySelector('[data-diorama-fullscreen]')?.getAttribute('aria-pressed'),
        fsWidth: rect ? Math.round(rect.width) : 0,
        fsHeight: rect ? Math.round(rect.height) : 0,
        vpWidth: window.innerWidth,
        vpHeight: window.innerHeight,
      };
    });
    if (
      ctrlState.dmgPressed !== 'true' ||
      ctrlState.fsPressed !== 'true' ||
      ctrlState.fsWidth < ctrlState.vpWidth - 2 ||
      ctrlState.fsHeight < ctrlState.vpHeight - 2
    ) {
      console.error(`FAIL [${vp.name}] diorama controls/fullscreen failed:`, ctrlState);
      failed = true;
    }
    // Exit fullscreen, reset toggles & camera, and verify horizontal overflow stays 0
    await page.click('[data-diorama-fullscreen]');
    await page.click('[data-diorama-reset]');
    await page.click('[data-diorama-dmg]');
    const dioramaOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    if (dioramaOverflow) {
      console.error(`FAIL [${vp.name}] /projects/lab-infra-iac overflow after diorama interaction`);
      failed = true;
    }
    if (SHOT_DIR) {
      await page.screenshot({ path: `${SHOT_DIR}/project-window-${vp.name}.png` });
    }

    // Drill down into a related note & verify 5-level canonical breadcrumb + browser Back
    await Promise.all([
      page.waitForURL('**/notes/**', { timeout: 5000 }),
      page.locator('.related-notes .note-row').first().click(),
    ]);
    await page.waitForLoadState('networkidle');
    const noteCrumbs = await page.locator('.gb-crumb-item').count();
    if (noteCrumbs < 5) {
      console.error(`FAIL [${vp.name}] project-linked note should have 5 breadcrumb items (got ${noteCrumbs})`);
      failed = true;
    }
    await Promise.all([
      page.waitForURL('**/projects/lab-infra-iac', { timeout: 5000 }),
      page.goBack(),
    ]);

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

    // Test interactive 2D Flow Diagram on /projects/finance-pipeline
    await page.goto(`${BASE_URL}/projects/finance-pipeline`, { waitUntil: 'networkidle' });
    await page.click('[data-flow-mode="airlock"]');
    await page.click('[data-flow-mode="telegram"]');
    await page.click('[data-flow-node="n-airlock"]');
    const flowChecks = await page.evaluate(() => {
      const insp = document.querySelector('[data-flow-inspector]');
      const related = document.querySelectorAll('.related-notes .note-row').length;
      const overflow = document.documentElement.scrollWidth > window.innerWidth + 1;
      return {
        inspVisible: Boolean(insp && !insp.hasAttribute('hidden')),
        related,
        overflow,
      };
    });
    if (!flowChecks.inspVisible || flowChecks.related < 1 || flowChecks.overflow) {
      console.error(`FAIL [${vp.name}] /projects/finance-pipeline flow diagram check failed:`, flowChecks);
      failed = true;
    }
    await page.click('[data-flow-insp-close]');
    await page.click('[data-flow-dmg]');
    await page.click('[data-flow-fullscreen]');
    const flowFs = await page.evaluate(() => ({
      fsPressed: document.querySelector('[data-flow-fullscreen]')?.getAttribute('aria-pressed'),
      dmgPressed: document.querySelector('[data-flow-dmg]')?.getAttribute('aria-pressed'),
    }));
    if (flowFs.fsPressed !== 'true' || flowFs.dmgPressed !== 'true') {
      console.error(`FAIL [${vp.name}] flow diagram controls failed:`, flowFs);
      failed = true;
    }
    await page.click('[data-flow-dmg]');
    await page.click('[data-flow-node="n-sidecar"]');
    if (SHOT_DIR) {
      await page.waitForTimeout(150);
      await page.screenshot({ path: `${SHOT_DIR}/finance-pipeline-fs-${vp.name}.png` });
    }
    await page.click('[data-flow-insp-close]');
    await page.click('[data-flow-fullscreen]');
    if (SHOT_DIR) {
      await page.waitForTimeout(150);
      await page.screenshot({ path: `${SHOT_DIR}/finance-pipeline-${vp.name}.png` });
    }

    // Test /play 6th house: Space-Station Airlock cycle -> Main Financial Control Deck -> ARCH showcase
    await page.goto(`${BASE_URL}/play?enter=finance-pipeline`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(250);
    const initialAirlockBadge = await page.textContent('#locationBadge');
    if (!initialAirlockBadge?.includes('AIRLOCK')) {
      console.error(`FAIL [${vp.name}] expected AIRLOCK badge on entry (got: ${initialAirlockBadge})`);
      failed = true;
    }
    if (SHOT_DIR) {
      await page.screenshot({ path: `${SHOT_DIR}/play-airlock-chamber-${vp.name}.png` });
    }
    await page.click('[data-airlock-pill="true"]');
    await page.waitForFunction(() => {
      return (document.getElementById('locationBadge')?.textContent || '').includes('DECK');
    }, { timeout: 6000 });
    await page.waitForTimeout(200);
    if (SHOT_DIR) {
      await page.screenshot({ path: `${SHOT_DIR}/play-airlock-open-${vp.name}.png` });
    }
    await page.click('.quick-pill:has-text("ARCH")');
    await page.waitForSelector('#dialogue.open', { timeout: 8000 });
    await page.waitForTimeout(250);
    if (SHOT_DIR) {
      await page.screenshot({ path: `${SHOT_DIR}/play-airlock-arch-${vp.name}.png` });
    }
    await page.keyboard.press('Escape');
    await page.waitForSelector('#dialogue.open', { state: 'hidden', timeout: 3000 });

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
