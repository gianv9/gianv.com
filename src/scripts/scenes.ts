// 8-bit Chiptune Music Sequencer + Animated Showcase Scenes (Battle-style pixel-art)
// Pure Web Audio API + HTML5 Canvas (0 KB external assets).

export class ChiptuneEngine {
  private ctx: AudioContext | null = null;
  private enabled = false;
  private track: 'town' | 'interior' = 'town';
  private step = 0;
  private timer: number | null = null;

  constructor() {
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', () => {
        if (!this.enabled) return;
        if (document.hidden) {
          this.stopLoop();
          if (this.ctx && this.ctx.state === 'running') {
            this.ctx.suspend().catch(() => {});
          }
        } else {
          this.ensureCtx();
          this.startLoop();
        }
      });
    }
  }

  // Nostalgic Pallet-Town-inspired loop (Hz, 0 = rest)
  private readonly TOWN_MELODY = [
    523.25, 0, 587.33, 659.25, 783.99, 0, 659.25, 587.33,
    523.25, 0, 440.0, 523.25, 587.33, 0, 0, 0,
    659.25, 0, 783.99, 880.0, 783.99, 659.25, 587.33, 0,
    523.25, 587.33, 659.25, 523.25, 587.33, 0, 0, 0,
  ];
  private readonly TOWN_BASS = [
    261.63, 0, 196.0, 0, 261.63, 0, 196.0, 0,
    220.0, 0, 164.81, 0, 196.0, 0, 146.83, 0,
    174.61, 0, 220.0, 0, 196.0, 0, 246.94, 0,
    261.63, 0, 196.0, 0, 196.0, 0, 146.83, 0,
  ];

  // Calm Lab / Project Interior loop
  private readonly LAB_MELODY = [
    392.0, 493.88, 587.33, 0, 659.25, 587.33, 493.88, 0,
    440.0, 523.25, 659.25, 0, 587.33, 0, 493.88, 0,
    392.0, 493.88, 587.33, 659.25, 783.99, 0, 659.25, 587.33,
    523.25, 493.88, 440.0, 392.0, 440.0, 0, 0, 0,
  ];
  private readonly LAB_BASS = [
    196.0, 0, 146.83, 0, 196.0, 0, 146.83, 0,
    220.0, 0, 164.81, 0, 196.0, 0, 146.83, 0,
    196.0, 0, 246.94, 0, 261.63, 0, 196.0, 0,
    220.0, 0, 196.0, 0, 146.83, 0, 196.0, 0,
  ];

  private ensureCtx() {
    if (!this.ctx) this.ctx = new AudioContext();
    if (this.ctx.state === 'suspended') this.ctx.resume();
  }

  public isEnabled() {
    return this.enabled;
  }

  public toggle(): boolean {
    this.enabled = !this.enabled;
    if (this.enabled) {
      this.ensureCtx();
      this.beep(880, 0.06);
      this.startLoop();
    } else {
      this.stopLoop();
    }
    return this.enabled;
  }

  public setTrack(next: 'town' | 'interior') {
    if (this.track === next) return;
    this.track = next;
    this.step = 0;
  }

  public beep(freq = 660, duration = 0.06, type: OscillatorType = 'square', vol = 0.045) {
    if (!this.enabled) return;
    try {
      this.ensureCtx();
      const now = this.ctx!.currentTime;
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(vol, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      osc.connect(gain);
      gain.connect(this.ctx!.destination);
      osc.start(now);
      osc.stop(now + duration);
    } catch {}
  }

  public playDoor(entering: boolean) {
    if (!this.enabled) return;
    const seq = entering ? [523, 659, 880] : [784, 587, 440];
    seq.forEach((f, i) => window.setTimeout(() => this.beep(f, 0.06), i * 48));
  }

  public playAirlockCycle(openingInner: boolean) {
    if (!this.enabled) return;
    const seq = openingInner
      ? [
          { f: 220, t: 'sawtooth' as OscillatorType, d: 0.09, ms: 0 },
          { f: 185, t: 'sawtooth' as OscillatorType, d: 0.11, ms: 90 },
          { f: 440, t: 'square' as OscillatorType, d: 0.06, ms: 240 },
          { f: 659, t: 'square' as OscillatorType, d: 0.06, ms: 330 },
          { f: 880, t: 'square' as OscillatorType, d: 0.09, ms: 420 },
        ]
      : [
          { f: 659, t: 'square' as OscillatorType, d: 0.06, ms: 0 },
          { f: 440, t: 'square' as OscillatorType, d: 0.07, ms: 85 },
          { f: 210, t: 'sawtooth' as OscillatorType, d: 0.12, ms: 190 },
          { f: 330, t: 'square' as OscillatorType, d: 0.08, ms: 340 },
        ];
    seq.forEach((n) => window.setTimeout(() => this.beep(n.f, n.d, n.t, 0.04), n.ms));
  }

  private startLoop() {
    if (this.timer !== null) return;
    this.timer = window.setInterval(() => {
      if (!this.enabled || (typeof document !== 'undefined' && document.hidden)) return;
      const mel = this.track === 'town' ? this.TOWN_MELODY : this.LAB_MELODY;
      const bas = this.track === 'town' ? this.TOWN_BASS : this.LAB_BASS;
      const idx = this.step % mel.length;
      if (mel[idx] > 0) this.beep(mel[idx], 0.14, 'square', 0.022);
      if (bas[idx] > 0) this.beep(bas[idx], 0.17, 'triangle', 0.03);
      this.step++;
    }, 210);
  }

  private stopLoop() {
    if (this.timer !== null) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }
}

export interface ShowcaseTheme {
  isDmg: boolean;
  bg: string;
  panel: string;
  ink: string;
  mid: string;
  accent: string;
  highlight: string;
}

function getShowcaseColors(isDmg: boolean, projectTheme: string): ShowcaseTheme {
  if (isDmg) {
    return {
      isDmg: true,
      bg: '#9bbc0f',
      panel: '#8bac0f',
      ink: '#0f380f',
      mid: '#306230',
      accent: '#0f380f',
      highlight: '#d8e8a0',
    };
  }
  if (projectTheme === 'hq') {
    // Finanzen brand palette (#F7622C orange + #F8F7F5 warm cream)
    return {
      isDmg: false,
      bg: '#f8f7f5',
      panel: '#efe8db',
      ink: '#1c170d',
      mid: '#7a6c58',
      accent: '#f7622c',
      highlight: '#ffffff',
    };
  }
  if (projectTheme === 'baremetal' || projectTheme === 'lab') {
    return {
      isDmg: false,
      bg: '#0f1b16',
      panel: '#182b23',
      ink: '#e6f2ec',
      mid: '#4d7c66',
      accent: '#58d68d',
      highlight: '#f5b041',
    };
  }
  if (projectTheme === 'studio') {
    return {
      isDmg: false,
      bg: '#141d26',
      panel: '#1f2d3b',
      ink: '#edf2f7',
      mid: '#5a7896',
      accent: '#38bdf8',
      highlight: '#4ade80',
    };
  }
  if (projectTheme === 'career') {
    return {
      isDmg: false,
      bg: '#141923',
      panel: '#1e2736',
      ink: '#eef2f7',
      mid: '#5c6f8c',
      accent: '#f59e0b',
      highlight: '#34d399',
    };
  }
  if (projectTheme === 'airlock') {
    return {
      isDmg: false,
      bg: '#0c131d',
      panel: '#162233',
      ink: '#e8f4fc',
      mid: '#4d6b8a',
      accent: '#38bdf8',
      highlight: '#58d68d',
    };
  }
  // tower (Transactional AI Agent)
  return {
    isDmg: false,
    bg: '#161622',
    panel: '#232336',
    ink: '#f0f0f8',
    mid: '#6c6c94',
    accent: '#a78bfa',
    highlight: '#34d399',
  };
}

// Draw a Pokémon-battle-style animated 8-bit showcase inside the dialogue box
export function drawShowcaseScene(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  projectTheme: string,
  stationType: string,
  isDmg: boolean,
  tick: number
) {
  const C = getShowcaseColors(isDmg, projectTheme);
  ctx.imageSmoothingEnabled = false;

  // Sky / backdrop + subtle scanlines
  ctx.fillStyle = C.bg;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = C.panel;
  ctx.fillRect(0, h - 22, w, 22);
  ctx.fillStyle = C.ink;
  ctx.fillRect(0, h - 23, w, 2);

  // Corner battle-frame ticks
  ctx.fillStyle = C.ink;
  ctx.fillRect(4, 4, 8, 2);
  ctx.fillRect(4, 4, 2, 8);
  ctx.fillRect(w - 12, 4, 8, 2);
  ctx.fillRect(w - 6, 4, 2, 8);

  const pulse = Math.floor(tick / 16) % 2;
  const wave = Math.sin(tick * 0.08);

  if (projectTheme === 'hq') {
    if (stationType === 'arch') {
      // --- FINANZEN ARCH: Animated Release Pipeline (DEV -> STAGING -> PRE-PROD -> PLAY) ---
      const stages = [
        { x: 14, t: 'CODE', s: 'CI' },
        { x: 92, t: 'STAGE', s: 'QA' },
        { x: 170, t: 'PRE', s: 'UAT' },
        { x: 248, t: 'PLAY', s: 'PROD' },
      ];
      ctx.fillStyle = C.mid;
      ctx.fillRect(66, 40, 190, 4);
      const pkt = 68 + ((tick * 2) % 184);
      ctx.fillStyle = C.accent;
      ctx.fillRect(pkt, 38, 8, 8);

      stages.forEach((st, i) => {
        const active = Math.floor(tick / 18) % stages.length === i;
        ctx.fillStyle = active ? C.accent : C.panel;
        ctx.fillRect(st.x, 22, 56, 40);
        ctx.strokeStyle = C.ink;
        ctx.lineWidth = 2;
        ctx.strokeRect(st.x, 22, 56, 40);
        ctx.fillStyle = active ? C.highlight : C.ink;
        ctx.font = 'bold 9px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(st.t, st.x + 28, 39);
        ctx.font = '8px monospace';
        ctx.fillText(st.s, st.x + 28, 53);
      });
      ctx.fillStyle = C.ink;
      ctx.font = 'bold 8px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('AUTOMATED RELEASES · SELF-HOSTED BI ANALYTICS', w / 2, 93);
      return;
    }

    // --- FINANZEN IMPACT/STACK: 8-BIT BATTLE SHOWCASE (Orange #F7622C + Mobile App + Animated Bars) ---
    // Pixel Smartphone on left
    const px = 22;
    const py = 12 + Math.round(wave * 1.5);
    ctx.fillStyle = C.ink;
    ctx.fillRect(px, py, 56, 76);
    ctx.fillStyle = C.highlight;
    ctx.fillRect(px + 4, py + 8, 48, 60);
    // Orange Finanzen header bar
    ctx.fillStyle = C.accent;
    ctx.fillRect(px + 4, py + 8, 48, 13);
    ctx.fillStyle = C.highlight;
    ctx.font = 'bold 7px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('FINANZEN', px + 28, py + 17);
    // Animated mini bar chart inside phone
    const bars = [18, 28, 22, 34];
    bars.forEach((bh, i) => {
      const animH = Math.max(8, bh + Math.round(Math.sin(tick * 0.09 + i) * 4));
      ctx.fillStyle = i === 3 ? C.accent : C.mid;
      ctx.fillRect(px + 10 + i * 10, py + 62 - animH, 7, animH);
    });

    // Right side: Battle HUD stats & trophy
    ctx.fillStyle = C.panel;
    ctx.fillRect(94, 14, 206, 58);
    ctx.strokeStyle = C.ink;
    ctx.lineWidth = 2;
    ctx.strokeRect(94, 14, 206, 58);

    ctx.fillStyle = C.ink;
    ctx.font = 'bold 10px monospace';
    ctx.textAlign = 'left';
    ctx.fillText('FINANZEN APP  Lv.48', 104, 30);

    // XP / Growth bar
    ctx.fillStyle = C.mid;
    ctx.fillRect(104, 38, 176, 8);
    const fillW = 140 + Math.round(((tick % 60) / 60) * 34);
    ctx.fillStyle = C.accent;
    ctx.fillRect(104, 38, Math.min(176, fillW), 8);

    ctx.fillStyle = C.ink;
    ctx.font = 'bold 9px monospace';
    ctx.fillText('4,800+ USERS · GOOGLE PLAY', 104, 60);

    // Floating pixel coins
    const coinY = 86 + (pulse ? -2 : 0);
    ctx.fillStyle = C.accent;
    ctx.fillRect(268, coinY, 8, 8);
    ctx.fillRect(282, coinY - 2, 8, 8);
    ctx.fillStyle = C.ink;
    ctx.font = 'bold 8px monospace';
    ctx.fillText(stationType === 'arch' ? 'STAGING -> PREPROD -> PROD' : 'USD / BS · BUDGET CONTROL', 104, 94);
    return;
  }

  if (projectTheme === 'baremetal') {
    // --- INFRA LAB B1F: Bare-Metal Proxmox + pfSense + Packer/TF + K3s ---
    const nodes = [
      { x: 12, label: 'PROXMOX', sub: 'BARE-MTL' },
      { x: 88, label: 'PFSENSE', sub: 'WG VPN' },
      { x: 164, label: 'PACKER', sub: '+TF VMs' },
      { x: 240, label: 'K3S', sub: 'ANSIBLE' },
    ];
    ctx.fillStyle = C.mid;
    ctx.fillRect(62, 40, 194, 4);
    const pkt = 64 + ((tick * 2) % 188);
    ctx.fillStyle = C.highlight;
    ctx.fillRect(pkt, 38, 8, 8);

    nodes.forEach((n, idx) => {
      const lit = Math.floor(tick / 18) % nodes.length === idx;
      ctx.fillStyle = lit ? C.accent : C.panel;
      ctx.fillRect(n.x, 22, 64, 40);
      ctx.strokeStyle = C.ink;
      ctx.lineWidth = 2;
      ctx.strokeRect(n.x, 22, 64, 40);
      ctx.fillStyle = lit && !C.isDmg ? '#0b140d' : lit && C.isDmg ? C.highlight : C.ink;
      ctx.font = 'bold 9px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(n.label, n.x + 32, 39);
      ctx.font = '8px monospace';
      ctx.fillText(n.sub, n.x + 32, 53);
    });
    ctx.fillStyle = C.ink;
    ctx.font = 'bold 8px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('ONE-COMMAND FULL-STACK BOOTSTRAP · REUSABLE IAC', w / 2, 93);
    return;
  }

  if (projectTheme === 'lab') {
    if (stationType === 'capture') {
      // --- INFRA LAB CAPTURE: Any Link (Mob/Web) -> Clean + AI Metadata -> Zotero (Self-Owned) ---
      ctx.fillStyle = C.mid;
      ctx.fillRect(68, 42, 184, 4);
      const p1 = 70 + ((tick * 2) % 86);
      const p2 = 164 + ((tick * 2) % 84);
      ctx.fillStyle = C.accent;
      ctx.fillRect(p1, 40, 8, 8);
      ctx.fillStyle = C.highlight;
      ctx.fillRect(p2, 40, 8, 8);

      // Left: Any source
      ctx.fillStyle = C.panel;
      ctx.fillRect(14, 18, 60, 48);
      ctx.strokeStyle = C.ink;
      ctx.lineWidth = 2;
      ctx.strokeRect(14, 18, 60, 48);
      ctx.fillStyle = C.ink;
      ctx.font = 'bold 8px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('ANY LINK', 44, 36);
      ctx.fillText('MOB · WEB', 44, 52);

      // Center: Capture + Metadata enrichment
      ctx.fillStyle = C.accent;
      ctx.fillRect(114, 18, 92, 48);
      ctx.strokeStyle = C.ink;
      ctx.strokeRect(114, 18, 92, 48);
      ctx.fillStyle = C.isDmg ? C.highlight : '#0b140d';
      ctx.font = 'bold 9px monospace';
      ctx.fillText('CAPTURE', 160, 38);
      ctx.fillText('META + AI', 160, 52);

      // Right: Zotero self-owned library
      ctx.fillStyle = C.panel;
      ctx.fillRect(244, 18, 62, 48);
      ctx.strokeStyle = C.highlight;
      ctx.strokeRect(244, 18, 62, 48);
      ctx.fillStyle = C.ink;
      ctx.font = 'bold 8px monospace';
      ctx.fillText('ZOTERO', 275, 36);
      ctx.fillText('OWN LIB', 275, 52);

      ctx.fillStyle = C.ink;
      ctx.font = 'bold 8px monospace';
      ctx.fillText('PORTABLE · NO VENDOR LOCK-IN · $0 EXTRA COST', w / 2, 93);
      return;
    }

    if (stationType === 'dns') {
      // --- INFRA LAB DNS: Git -> Terraform Plan/Apply -> Cloudflare DNSSEC ---
      ctx.fillStyle = C.mid;
      ctx.fillRect(68, 42, 184, 4);
      const p1 = 70 + ((tick * 2) % 86);
      const p2 = 164 + ((tick * 2) % 84);
      ctx.fillStyle = C.accent;
      ctx.fillRect(p1, 40, 8, 8);
      ctx.fillStyle = C.highlight;
      ctx.fillRect(p2, 40, 8, 8);

      ctx.fillStyle = C.panel;
      ctx.fillRect(14, 18, 60, 48);
      ctx.strokeStyle = C.ink;
      ctx.lineWidth = 2;
      ctx.strokeRect(14, 18, 60, 48);
      ctx.fillStyle = C.ink;
      ctx.font = 'bold 8px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('GIT', 44, 36);
      ctx.fillText('RECORDS', 44, 52);

      ctx.fillStyle = C.accent;
      ctx.fillRect(114, 18, 92, 48);
      ctx.strokeStyle = C.ink;
      ctx.strokeRect(114, 18, 92, 48);
      ctx.fillStyle = C.isDmg ? C.highlight : '#0b140d';
      ctx.font = 'bold 9px monospace';
      ctx.fillText('TERRAFORM', 160, 38);
      ctx.fillText('PLAN/APPLY', 160, 52);

      ctx.fillStyle = C.panel;
      ctx.fillRect(244, 18, 62, 48);
      ctx.strokeStyle = C.highlight;
      ctx.strokeRect(244, 18, 62, 48);
      ctx.fillStyle = C.ink;
      ctx.font = 'bold 8px monospace';
      ctx.fillText('CLOUDFLARE', 275, 36);
      ctx.fillText('DNSSEC', 275, 52);

      ctx.fillStyle = C.ink;
      ctx.font = 'bold 8px monospace';
      ctx.fillText('ZERO MANUAL CLICKS · GCS STATE · $11/YR', w / 2, 93);
      return;
    }

    if (stationType === 'impact') {
      // --- INFRA LAB IMPACT: Personal Devices -> Private Mesh/VPN -> Encrypted Storage & Private Apps ---
      ctx.fillStyle = C.mid;
      ctx.fillRect(68, 42, 184, 4);
      const p1 = 70 + ((tick * 2) % 86);
      const p2 = 164 + ((tick * 2) % 84);
      ctx.fillStyle = C.accent;
      ctx.fillRect(p1, 40, 8, 8);
      ctx.fillStyle = C.highlight;
      ctx.fillRect(p2, 40, 8, 8);

      // Left: Devices
      ctx.fillStyle = C.panel;
      ctx.fillRect(14, 18, 56, 48);
      ctx.strokeStyle = C.ink;
      ctx.lineWidth = 2;
      ctx.strokeRect(14, 18, 56, 48);
      ctx.fillStyle = C.ink;
      ctx.font = 'bold 8px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('DEVICES', 42, 36);
      ctx.fillText('PC · MOB', 42, 52);

      // Center: Private Mesh + VPN
      ctx.fillStyle = C.accent;
      ctx.fillRect(118, 18, 84, 48);
      ctx.strokeStyle = C.ink;
      ctx.strokeRect(118, 18, 84, 48);
      ctx.fillStyle = C.isDmg ? C.highlight : '#0b140d';
      ctx.font = 'bold 9px monospace';
      ctx.fillText('PRIVATE', 160, 38);
      ctx.fillText('MESH+VPN', 160, 52);

      // Right: Encrypted WebDAV + Apps
      ctx.fillStyle = C.panel;
      ctx.fillRect(244, 18, 62, 48);
      ctx.strokeStyle = C.highlight;
      ctx.strokeRect(244, 18, 62, 48);
      ctx.fillStyle = C.ink;
      ctx.font = 'bold 8px monospace';
      ctx.fillText('WEBDAV', 275, 36);
      ctx.fillText('ENC · $$', 275, 52);

      ctx.fillStyle = C.ink;
      ctx.font = 'bold 8px monospace';
      ctx.fillText('PRIVATE ACCESS · ENCRYPTED CLOUD · COST-OPTIMIZED', w / 2, 93);
      return;
    }

    if (stationType === 'stack') {
      // --- INFRA LAB STACK: 4-Layer IaC Stack Visualizer ---
      const layers = [
        { x: 14, t: 'IAC', s: 'TF/ANS' },
        { x: 92, t: 'NET', s: 'TAILNET' },
        { x: 170, t: 'STORAGE', s: 'WEBDAV' },
        { x: 248, t: 'EDGE', s: 'DNSSEC' },
      ];
      layers.forEach((l, idx) => {
        const lit = Math.floor(tick / 16) % layers.length === idx;
        ctx.fillStyle = lit ? C.highlight : C.panel;
        ctx.fillRect(l.x, 22, 58, 42);
        ctx.strokeStyle = C.ink;
        ctx.lineWidth = 2;
        ctx.strokeRect(l.x, 22, 58, 42);
        ctx.fillStyle = lit && !C.isDmg ? '#0b140d' : lit && C.isDmg ? C.highlight : C.ink;
        ctx.font = 'bold 9px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(l.t, l.x + 29, 39);
        ctx.font = '8px monospace';
        ctx.fillText(l.s, l.x + 29, 54);
      });
      ctx.fillStyle = C.ink;
      ctx.font = 'bold 8px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('ASSET INVENTORY · SYSADMIN · AI-ASSISTED LAB', w / 2, 93);
      return;
    }

    // --- INFRA LAB ARCH: SAFE HIGH-LEVEL LIFT-AND-SHIFT DIAGRAM ---
    const nodes = [
      { x: 14, label: 'GIT', sub: 'INVENT.' },
      { x: 92, label: 'TF/ANS', sub: 'PROVIS.' },
      { x: 170, label: 'ACLs', sub: 'VERSION' },
      { x: 248, label: 'CLOUD', sub: 'PORTABLE' },
    ];

    ctx.fillStyle = C.mid;
    ctx.fillRect(66, 40, 190, 4);

    const pktX = 68 + ((tick * 2) % 184);
    ctx.fillStyle = C.accent;
    ctx.fillRect(pktX, 38, 8, 8);
    const pktX2 = 68 + (((tick * 2) + 92) % 184);
    ctx.fillStyle = C.highlight;
    ctx.fillRect(pktX2, 38, 6, 8);

    nodes.forEach((n, idx) => {
      const active = Math.floor(tick / 20) % nodes.length === idx;
      ctx.fillStyle = active ? C.accent : C.panel;
      ctx.fillRect(n.x, 22, 56, 40);
      ctx.strokeStyle = C.ink;
      ctx.lineWidth = 2;
      ctx.strokeRect(n.x, 22, 56, 40);

      ctx.fillStyle = active && !C.isDmg ? '#0b140d' : active && C.isDmg ? C.highlight : C.ink;
      ctx.font = 'bold 9px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(n.label, n.x + 28, 39);
      ctx.font = '8px monospace';
      ctx.fillText(n.sub, n.x + 28, 53);
    });

    ctx.fillStyle = C.ink;
    ctx.font = 'bold 8px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('NETWORK AS CODE · ZERO SECRETS · LIFT-AND-SHIFT', w / 2, 93);
    return;
  }

  if (projectTheme === 'studio') {
    // --- AI FITNESS COACHING AGENT: TG <-> AI GUARDRAILS <-> MCP <-> ERP + 6/6 BENCHMARK ---
    if (stationType === 'impact') {
      // Animated Benchmark Battle Bars (Cost & Accuracy)
      ctx.fillStyle = C.ink;
      ctx.font = 'bold 9px monospace';
      ctx.textAlign = 'left';
      ctx.fillText('ANONYMIZED E2E MODEL EVAL (~7x LOWER COST)', 16, 22);

      // Baseline candidate
      ctx.fillText('BASELINE', 16, 42);
      ctx.fillStyle = C.panel;
      ctx.fillRect(92, 32, 198, 12);
      ctx.strokeStyle = C.ink;
      ctx.strokeRect(92, 32, 198, 12);
      ctx.fillStyle = C.mid;
      ctx.fillRect(94, 34, 24, 8);

      // Selected candidate
      ctx.fillStyle = C.ink;
      ctx.fillText('SELECTED', 16, 66);
      ctx.fillStyle = C.panel;
      ctx.fillRect(92, 56, 198, 12);
      ctx.strokeStyle = C.ink;
      ctx.strokeRect(92, 56, 198, 12);
      const barW = Math.min(194, 156 + ((tick * 2) % 40));
      ctx.fillStyle = C.highlight;
      ctx.fillRect(94, 58, barW, 8);

      ctx.fillStyle = C.ink;
      ctx.font = 'bold 8px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('CODE GUARDRAILS + ADVERSARIAL SECURITY TESTS', w / 2, 93);
    } else {
      // Animated Flow: TELEGRAM <-> BOUNDED AGENT <-> MCP <-> ERP
      const boxes = [
        { x: 14, t: 'TG BOT' },
        { x: 96, t: 'AI+SAFE' },
        { x: 178, t: 'MCP' },
        { x: 244, t: 'ERP' },
      ];
      ctx.fillStyle = C.mid;
      ctx.fillRect(58, 42, 200, 4);
      const p1 = 60 + ((tick * 2) % 192);
      ctx.fillStyle = C.accent;
      ctx.fillRect(p1, 40, 8, 8);

      boxes.forEach((b, i) => {
        const bw = i === 2 ? 46 : 64;
        ctx.fillStyle = C.panel;
        ctx.fillRect(b.x, 26, bw, 34);
        ctx.strokeStyle = i === 1 ? C.accent : C.ink;
        ctx.lineWidth = 2;
        ctx.strokeRect(b.x, 26, bw, 34);
        ctx.fillStyle = C.ink;
        ctx.font = 'bold 9px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(b.t, b.x + bw / 2, 46);
      });

      ctx.fillStyle = C.ink;
      ctx.font = 'bold 8px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('BOUNDED AGENT · MCP · CODE GUARDRAILS', w / 2, 93);
    }
    return;
  }

  if (projectTheme === 'career') {
    // --- CAREER HQ: 6-Year Progression (ENG -> MGR -> CTO) + 300+ TPS Switch Meter ---
    if (stationType === 'arch') {
      // Animated 300+ TPS ISO 8583 Switch Throughput
      ctx.fillStyle = C.ink;
      ctx.font = 'bold 9px monospace';
      ctx.textAlign = 'left';
      ctx.fillText('ISO 8583 SWITCH · 300+ TPS', 14, 20);

      // Left partners -> Center Switch -> Right carriers
      ctx.fillStyle = C.mid;
      ctx.fillRect(62, 46, 196, 4);
      const p1 = 64 + ((tick * 3) % 90);
      const p2 = 166 + ((tick * 3) % 90);
      ctx.fillStyle = C.highlight;
      ctx.fillRect(p1, 44, 8, 8);
      ctx.fillStyle = C.accent;
      ctx.fillRect(p2, 44, 8, 8);

      [
        { x: 14, t: 'B2B API', w: 50 },
        { x: 118, t: 'SWITCH', w: 84 },
        { x: 256, t: 'TELCO', w: 50 },
      ].forEach((n, i) => {
        ctx.fillStyle = i === 1 ? C.accent : C.panel;
        ctx.fillRect(n.x, 30, n.w, 34);
        ctx.strokeStyle = C.ink;
        ctx.lineWidth = 2;
        ctx.strokeRect(n.x, 30, n.w, 34);
        ctx.fillStyle = i === 1 && !C.isDmg ? '#10141c' : C.ink;
        ctx.font = 'bold 9px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(n.t, n.x + n.w / 2, 50);
      });
      ctx.fillStyle = C.ink;
      ctx.font = 'bold 8px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('ISO 8583 · REST · SOAP · ZERO CRITICAL DOWNTIME', w / 2, 93);
      return;
    }

    // Scope Progression Animation: SYSTEMS -> TEAMS -> ORG & OPS
    const rungs = [
      { x: 20, y: 52, h: 24, t: 'SYSTEMS', yr: '300+ TPS' },
      { x: 118, y: 36, h: 40, t: 'TEAMS', yr: 'SCRUM' },
      { x: 216, y: 18, h: 58, t: 'ORG/OPS', yr: 'PEOPLE' },
    ];
    rungs.forEach((rg, i) => {
      const lit = Math.floor(tick / 22) % 3 === i;
      ctx.fillStyle = lit ? C.accent : C.panel;
      ctx.fillRect(rg.x, rg.y, 84, rg.h);
      ctx.strokeStyle = C.ink;
      ctx.lineWidth = 2;
      ctx.strokeRect(rg.x, rg.y, 84, rg.h);
      ctx.fillStyle = lit && !C.isDmg ? '#10141c' : C.ink;
      ctx.font = 'bold 9px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(rg.t, rg.x + 42, rg.y + 14);
      if (rg.h >= 36) {
        ctx.font = '8px monospace';
        ctx.fillText(rg.yr, rg.x + 42, rg.y + 28);
      }
    });
    ctx.fillStyle = C.ink;
    ctx.font = 'bold 8px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('BEYOND CODE · MENTORING · CLIENTS & AUTONOMOUS OPS', w / 2, 93);
    return;
  }

  if (projectTheme === 'airlock') {
    // --- PERSONAL FINANCE PIPELINE: Space-Station Airlock Chamber + Telegram Street Capture ---
    if (stationType === 'impact') {
      // Pixel Smartphone receiving 3 instant street-test Telegram alerts + /resumen meter
      const px = 18;
      const py = 12 + Math.round(wave * 1.2);
      ctx.fillStyle = C.ink;
      ctx.fillRect(px, py, 56, 74);
      ctx.fillStyle = C.bg;
      ctx.fillRect(px + 4, py + 8, 48, 58);
      ctx.fillStyle = C.accent;
      ctx.fillRect(px + 4, py + 8, 48, 12);
      ctx.fillStyle = C.isDmg ? C.highlight : '#09111a';
      ctx.font = 'bold 7px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('TG BOT', px + 28, py + 17);

      // 3 incoming alert cards popping in sequentially
      const litCount = (Math.floor(tick / 18) % 3) + 1;
      for (let i = 0; i < 3; i++) {
        const active = i < litCount;
        ctx.fillStyle = active ? C.highlight : C.panel;
        ctx.fillRect(px + 8, py + 24 + i * 13, 40, 10);
        ctx.fillStyle = active && !C.isDmg ? '#08130d' : C.ink;
        ctx.font = 'bold 7px monospace';
        ctx.fillText(`TX#${i + 1} OK`, px + 28, py + 31 + i * 13);
      }

      // Right HUD: /resumen Past · Present · Future
      ctx.fillStyle = C.panel;
      ctx.fillRect(88, 14, 214, 58);
      ctx.strokeStyle = C.accent;
      ctx.lineWidth = 2;
      ctx.strokeRect(88, 14, 214, 58);

      ctx.fillStyle = C.ink;
      ctx.font = 'bold 9px monospace';
      ctx.textAlign = 'left';
      ctx.fillText('/RESUMEN · ACTIVE EXPERIMENT', 98, 30);

      const bars = [
        { label: 'TODAY', w: 58, col: C.highlight },
        { label: 'MONTH', w: 112, col: C.accent },
        { label: 'NEXT', w: 82, col: C.mid },
      ];
      bars.forEach((b, idx) => {
        const by = 38 + idx * 11;
        ctx.fillStyle = C.ink;
        ctx.font = '7px monospace';
        ctx.fillText(b.label, 98, by + 6);
        ctx.fillStyle = C.bg;
        ctx.fillRect(134, by, 154, 7);
        const animW = Math.min(150, b.w + Math.round(Math.sin(tick * 0.08 + idx) * 8));
        ctx.fillStyle = b.col;
        ctx.fillRect(136, by + 1, animW, 5);
      });

      ctx.fillStyle = C.ink;
      ctx.font = 'bold 8px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('STREET TEST: 3 SWIPES -> CATEGORIZED IN SECONDS', w / 2, 93);
      return;
    }

    if (stationType === 'stack') {
      const mods = [
        { x: 12, t: 'AIRLOCK', s: 'NO OTP' },
        { x: 88, t: 'POLLER', s: '0 PORT' },
        { x: 164, t: 'SIDECAR', s: '264 UT' },
        { x: 240, t: 'LEDGER', s: 'ADAPT' },
      ];
      mods.forEach((m, idx) => {
        const lit = Math.floor(tick / 16) % mods.length === idx;
        ctx.fillStyle = lit ? C.accent : C.panel;
        ctx.fillRect(m.x, 22, 66, 42);
        ctx.strokeStyle = lit ? C.highlight : C.ink;
        ctx.lineWidth = 2;
        ctx.strokeRect(m.x, 22, 66, 42);
        ctx.fillStyle = lit && !C.isDmg ? '#08121b' : lit && C.isDmg ? C.highlight : C.ink;
        ctx.font = 'bold 9px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(m.t, m.x + 33, 39);
        ctx.font = '8px monospace';
        ctx.fillText(m.s, m.x + 33, 54);
      });
      ctx.fillStyle = C.ink;
      ctx.font = 'bold 8px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('NON-ROOT · READ-ONLY FS · STRICT ZDR · N8N+PYTHON', w / 2, 93);
      return;
    }

    // --- AIRLOCK ARCH / LOGS: Animated Bulkhead Filter blocking OTPs, passing TX to Sidecar ---
    ctx.fillStyle = C.mid;
    ctx.fillRect(62, 42, 198, 4);

    // Passing green TX packet across full pipe
    const txPkt = 64 + ((tick * 2) % 192);
    ctx.fillStyle = C.highlight;
    ctx.fillRect(txPkt, 40, 8, 8);

    // Blocked OTP packet bouncing at Airlock chamber (x=64..108)
    const otpCycle = (tick * 2) % 72;
    const otpX = otpCycle < 42 ? 64 + otpCycle : 106 - (otpCycle - 42);
    ctx.fillStyle = C.isDmg ? C.ink : '#f59e0b';
    ctx.fillRect(otpX, 28, 7, 7);

    // Left: Bank Mail
    ctx.fillStyle = C.panel;
    ctx.fillRect(10, 20, 56, 44);
    ctx.strokeStyle = C.ink;
    ctx.lineWidth = 2;
    ctx.strokeRect(10, 20, 56, 44);
    ctx.fillStyle = C.ink;
    ctx.font = 'bold 8px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('ALERTS', 38, 38);
    ctx.fillText('MAIL', 38, 52);

    // Center: Airlock Security Chamber (with scan sweep)
    ctx.fillStyle = C.panel;
    ctx.fillRect(108, 16, 72, 52);
    ctx.strokeStyle = pulse ? C.accent : C.highlight;
    ctx.lineWidth = 2;
    ctx.strokeRect(108, 16, 72, 52);
    const scanY = 20 + ((tick * 1) % 42);
    ctx.fillStyle = C.accent;
    ctx.fillRect(111, scanY, 66, 2);
    ctx.fillStyle = C.ink;
    ctx.font = 'bold 9px monospace';
    ctx.fillText('AIRLOCK', 144, 38);
    ctx.font = '7px monospace';
    ctx.fillText('NO OTPs', 144, 52);

    // Right: Private Sidecar -> Ledger
    ctx.fillStyle = C.accent;
    ctx.fillRect(222, 20, 86, 44);
    ctx.strokeStyle = C.ink;
    ctx.strokeRect(222, 20, 86, 44);
    ctx.fillStyle = C.isDmg ? C.highlight : '#08121b';
    ctx.font = 'bold 8px monospace';
    ctx.fillText('SIDECAR', 265, 38);
    ctx.fillText('-> LEDGER', 265, 52);

    ctx.fillStyle = C.ink;
    ctx.font = 'bold 8px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('AIRLOCK PATTERN · 0 BANK SCRAPING · 0 PUBLIC PORTS', w / 2, 93);
    return;
  }

  // --- TOWER: TRANSACTIONAL AI AGENT (WA/TG -> AI AGENT -> MCP API -> GATEWAY) ---
  const stages = [
    { x: 12, t: 'WA / TG' },
    { x: 86, t: 'AI ORQ' },
    { x: 158, t: 'MCP API' },
    { x: 236, t: 'GATEWAY' },
  ];
  ctx.fillStyle = C.mid;
  ctx.fillRect(54, 42, 204, 4);
  const dot = 56 + ((tick * 3) % 196);
  ctx.fillStyle = C.highlight;
  ctx.fillRect(dot, 40, 8, 8);

  stages.forEach((s, i) => {
    const bw = 64;
    const isLit = Math.floor(tick / 18) % stages.length === i;
    ctx.fillStyle = isLit ? C.accent : C.panel;
    ctx.fillRect(s.x, 26, bw, 34);
    ctx.strokeStyle = C.ink;
    ctx.lineWidth = 2;
    ctx.strokeRect(s.x, 26, bw, 34);
    ctx.fillStyle = isLit && !C.isDmg ? '#101018' : isLit && C.isDmg ? C.highlight : C.ink;
    ctx.font = 'bold 9px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(s.t, s.x + bw / 2, 46);
  });

  ctx.fillStyle = C.ink;
  ctx.font = 'bold 8px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('LOCAL-FIRST · USER ISOLATION · AUTOMATED E2E', w / 2, 93);
}
