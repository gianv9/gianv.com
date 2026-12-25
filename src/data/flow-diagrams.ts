export interface BilingualText {
  en: string;
  es: string;
}

export type FlowColor = 'cyan' | 'green' | 'purple' | 'amber';

export interface FlowZone {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  label: BilingualText;
  accent?: FlowColor;
  style?: 'cluster' | 'airlock';
}

export interface FlowNode {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  color: FlowColor;
  tag: BilingualText;
  title: BilingualText;
  sub: BilingualText;
  icon?: string;
  kind?: 'card' | 'pod' | 'sub';
  details: {
    desc: BilingualText;
    chips: string[];
    status: BilingualText;
  };
}

export interface FlowEdge {
  id: string;
  points: [number, number][];
  color: FlowColor;
  dashed?: boolean;
  label?: BilingualText;
}

export interface FlowMode {
  id: string;
  label: BilingualText;
  icon: string;
  nodes: string[];
  edges: string[];
  animate: string[];
  caption: BilingualText;
}

export interface FlowDiagramConfig {
  id: string;
  ariaLabel: BilingualText;
  figureTitle: BilingualText;
  hudTag: string;
  viewBox: { w: number; h: number };
  zones: FlowZone[];
  nodes: FlowNode[];
  edges: FlowEdge[];
  modes: FlowMode[];
  footer: {
    left: BilingualText;
    right: BilingualText;
  };
}

export const FINANCE_PIPELINE_DIAGRAM: FlowDiagramConfig = {
  id: 'finance-pipeline-flow',
  ariaLabel: {
    en: 'Interactive 2D architecture diagram for Personal Finance Pipeline: Airlock email chamber, outbound Telegram long-polling, n8n orchestrator, hardened Python sidecar, ZDR multimodal LLM, swappable ledger adapter, and encrypted vault.',
    es: 'Diagrama 2D interactivo de arquitectura de Personal Finance Pipeline: cámara de correo Airlock, long-polling saliente de Telegram, orquestador n8n, sidecar Python endurecido, LLM multimodal ZDR, adaptador de ledger intercambiable y bóveda cifrada.',
  },
  figureTitle: {
    en: 'FIG.01 · INTERACTIVE AIRLOCK & SIDECAR PIPELINE',
    es: 'FIG.01 · PIPELINE INTERACTIVO AIRLOCK Y SIDECAR',
  },
  hudTag: 'AIRLOCK.SYS // 0 PUBLIC PORTS · NON-ROOT · RO-FS',
  viewBox: { w: 840, h: 382 },
  zones: [
    {
      id: 'z-airlock',
      x: 10,
      y: 126,
      w: 164,
      h: 100,
      label: { en: 'AIRLOCK CHAMBER', es: 'CÁMARA AIRLOCK' },
      accent: 'amber',
      style: 'airlock',
    },
    {
      id: 'z-cluster',
      x: 196,
      y: 8,
      w: 444,
      h: 364,
      label: {
        en: 'PRIVATE K3S CLUSTER · 0 PUBLIC PORTS · READ-ONLY FS',
        es: 'CLÚSTER K3S PRIVADO · 0 PUERTOS PÚBLICOS · FS SOLO-LECTURA',
      },
      accent: 'green',
      style: 'cluster',
    },
  ],
  nodes: [
    // Left column: Triggers / External intake
    {
      id: 'n-tg',
      x: 16,
      y: 28,
      w: 152,
      h: 82,
      color: 'cyan',
      icon: 'send',
      tag: { en: 'INPUT · MOBILE', es: 'ENTRADA · MÓVIL' },
      title: { en: 'Telegram Bot', es: 'Bot Telegram' },
      sub: { en: 'Text · Voice · Photo', es: 'Texto · Voz · Foto' },
      details: {
        desc: {
          en: 'Primary street-level UI. Supports quick text, voice notes, receipt photos, inline category/note edits, and native offline queueing when signal drops.',
          es: 'Interfaz principal en la calle. Recibe texto rápido, notas de voz, fotos de facturas, edición de categorías/notas con botones y cola offline nativa si se va la señal.',
        },
        chips: ['Text / Voice / Photo', 'Inline Buttons', 'Offline Queue'],
        status: { en: '● NEAR REAL-TIME UX', es: '● UX CASI EN TIEMPO REAL' },
      },
    },
    {
      id: 'n-airlock',
      x: 18,
      y: 146,
      w: 148,
      h: 70,
      color: 'amber',
      icon: 'mail',
      tag: { en: 'CHAMBER · ISOLATED', es: 'ESCLUSA · AISLADA' },
      title: { en: 'Airlock Mailbox', es: 'Buzón Airlock' },
      sub: { en: 'Alerts only · 0 OTPs', es: 'Alertas · 0 OTPs' },
      details: {
        desc: {
          en: 'Isolated forwarding inbox receiving only filtered transaction notifications (OTPs and security emails excluded). Zero bank credentials or personal inbox exposure.',
          es: 'Buzón aislado que recibe únicamente notificaciones filtradas de movimientos (excluyendo OTPs y alertas de seguridad). Cero acceso a bancos ni al correo personal.',
        },
        chips: ['No Bank Scraping', 'Anti-OTP Filter', 'Blast-Radius Cap'],
        status: { en: '● SEALED AIRLOCK', es: '● ESCLUSA SELLADA' },
      },
    },
    {
      id: 'n-cron',
      x: 16,
      y: 244,
      w: 152,
      h: 82,
      color: 'purple',
      icon: 'clock',
      tag: { en: 'SCHEDULE · PULSE', es: 'AGENDA · PULSO' },
      title: { en: 'Nightly Pulse', es: 'Pulso Nocturno' },
      sub: { en: 'Today · Month · Next', es: 'Hoy · Mes · Próximos' },
      details: {
        desc: {
          en: 'Scheduled evening trigger (and on-demand /resumen command) summarizing today’s spending, month-to-date totals, and upcoming recurring bills.',
          es: 'Disparador nocturno automático (y comando /resumen a demanda) que resume el gasto de hoy, el acumulado del mes y los próximos cobros recurrentes.',
        },
        chips: ['Daily Digest', 'On-Demand /resumen', 'Recurring Bills'],
        status: { en: '● AUTOMATED PULSE', es: '● PULSO AUTOMÁTICO' },
      },
    },

    // Center-left: n8n Orchestrator Pod
    {
      id: 'n-n8n',
      x: 208,
      y: 48,
      w: 138,
      h: 310,
      color: 'green',
      icon: 'sliders',
      kind: 'pod',
      tag: { en: 'ORCHESTRATOR', es: 'ORQUESTADOR' },
      title: { en: 'n8n Workflows', es: 'Flujos n8n' },
      sub: { en: 'UX · IMAP · Cron', es: 'UX · IMAP · Cron' },
      details: {
        desc: {
          en: 'High-level visual orchestrator inside the private K3s namespace. Handles Telegram interactive menus, IMAP polling from the Airlock mailbox, and nightly scheduling without owning brittle parsing code.',
          es: 'Orquestador visual de alto nivel en el namespace privado de K3s. Maneja menús interactivos de Telegram, lectura IMAP del buzón Airlock y la agenda nocturna sin cargar lógica frágil de parseo.',
        },
        chips: ['Visual Routing', 'Interactive Cards', 'IMAP Guard'],
        status: { en: '● PRIVATE NAMESPACE', es: '● NAMESPACE PRIVADO' },
      },
    },

    // Center-right: Python Sidecar Pod + internal modules
    {
      id: 'n-sidecar',
      x: 374,
      y: 48,
      w: 252,
      h: 310,
      color: 'cyan',
      icon: 'cpu',
      kind: 'pod',
      tag: { en: 'COMPANION POD · 264 PYTEST', es: 'POD SIDECAR · 264 PYTEST' },
      title: { en: 'Python Sidecar API', es: 'API Sidecar Python' },
      sub: { en: 'Non-root · RO-FS · In-memory', es: 'Non-root · RO-FS · En RAM' },
      details: {
        desc: {
          en: 'Hardened custom Python companion container running alongside n8n (non-root UID, read-only root filesystem, 264 unit tests in pytest). Owns outbound polling, deterministic parsers, ZDR extraction, and the swappable ledger adapter.',
          es: 'Contenedor Python propio endurecido corriendo junto a n8n (usuario non-root, filesystem solo-lectura, 264 tests unitarios en pytest). Encapsula el poller saliente, parsers deterministas, extracción ZDR y el adaptador de ledger.',
        },
        chips: ['264 pytest', 'Non-root Container', 'Read-Only FS', 'Swappable Adapter'],
        status: { en: '● HARDENED SIDECAR', es: '● SIDECAR ENDURECIDO' },
      },
    },
    {
      id: 'm-poller',
      x: 386,
      y: 112,
      w: 228,
      h: 48,
      color: 'cyan',
      kind: 'sub',
      tag: { en: 'THREAD 1 · OUTBOUND ONLY', es: 'HILO 1 · SOLO SALIENTE' },
      title: { en: 'HTTP Long-Poller', es: 'Long-Polling HTTP' },
      sub: { en: 'getUpdates() → n8n · 0 exposed ports', es: 'getUpdates() → n8n · 0 puertos públicos' },
      details: {
        desc: {
          en: 'Maintains persistent outbound HTTPS long-polling from inside the private VPN to Telegram, achieving webhook-like latency with zero inbound ports exposed to the Internet.',
          es: 'Mantiene conexiones HTTPS salientes persistentes desde la VPN privada hacia Telegram, logrando latencia de webhook sin exponer ningún puerto entrante a Internet.',
        },
        chips: ['0 Public Ports', 'Outbound HTTPS', 'Offline Resilience'],
        status: { en: '● ZERO INGRESS', es: '● CERO INGRESS' },
      },
    },
    {
      id: 'm-extractor',
      x: 386,
      y: 172,
      w: 108,
      h: 74,
      color: 'purple',
      kind: 'sub',
      tag: { en: 'MODULE', es: 'MÓDULO' },
      title: { en: 'extractor', es: 'extractor' },
      sub: { en: 'Multimodal ZDR', es: 'Multimodal ZDR' },
      details: {
        desc: {
          en: 'Normalizes unstructured text, voice notes, and receipt photos via Zero Data Retention (ZDR) multimodal models into strict structured transaction payloads.',
          es: 'Convierte texto libre, notas de voz y fotos de facturas en transacciones estructuradas usando modelos multimodales bajo política estricta Zero Data Retention (ZDR).',
        },
        chips: ['Text / Audio / Vision', 'Strict ZDR', 'Schema Validation'],
        status: { en: '● PRIVACY-SCOPED', es: '● PRIVACIDAD ZDR' },
      },
    },
    {
      id: 'm-email',
      x: 506,
      y: 172,
      w: 108,
      h: 74,
      color: 'amber',
      kind: 'sub',
      tag: { en: '0 LLM', es: '0 LLM' },
      title: { en: 'parsers', es: 'parsers' },
      sub: { en: 'Regex local', es: 'Regex local' },
      details: {
        desc: {
          en: 'Deterministic local parsers turn forwarded bank notification emails into structured transactions with zero LLM calls, fast execution, and full pytest coverage.',
          es: 'Parsers deterministas locales transforman correos bancarios reenviados en transacciones estructuradas sin llamadas a LLM, con latencia mínima y cobertura en pytest.',
        },
        chips: ['Deterministic Regex', '0 LLM Cost', 'Unit Tested'],
        status: { en: '● DETERMINISTIC', es: '● DETERMINISTA' },
      },
    },
    {
      id: 'm-ledger',
      x: 386,
      y: 258,
      w: 108,
      h: 74,
      color: 'green',
      kind: 'sub',
      tag: { en: 'ADAPTER', es: 'ADAPTADOR' },
      title: { en: 'ledger', es: 'ledger' },
      sub: { en: 'Dedup · CRUD', es: 'Dedup · CRUD' },
      details: {
        desc: {
          en: 'Decoupled ledger port handling duplicate detection, transaction creation, inline edits, and receipt attachments — currently wired to Lunch Money API v2 and swappable later.',
          es: 'Puerto desacoplado de ledger que gestiona deduplicación, alta de transacciones, ediciones rápidas y adjuntos — hoy conectado a Lunch Money API v2 y reemplazable a futuro.',
        },
        chips: ['Adapter Pattern', 'Dedup Guard', 'Attachments'],
        status: { en: '● PORTABLE PORT', es: '● PUERTO PORTABLE' },
      },
    },
    {
      id: 'm-summary',
      x: 506,
      y: 258,
      w: 108,
      h: 74,
      color: 'cyan',
      kind: 'sub',
      tag: { en: 'DIGEST', es: 'RESUMEN' },
      title: { en: 'summary', es: 'summary' },
      sub: { en: 'Pulse · 72h', es: 'Pulso · 72h' },
      details: {
        desc: {
          en: 'Aggregates today’s spending, month-to-date progress, upcoming recurring bills, and 72-hour in-transit reconciliation items into a crisp Telegram summary card.',
          es: 'Agrega lo gastado hoy, el acumulado mensual, los próximos cobros recurrentes y movimientos en tránsito (72h) en una tarjeta clara para Telegram.',
        },
        chips: ['Past/Present/Future', '72h In-Transit', 'Card Formatter'],
        status: { en: '● DAILY SIGNAL', es: '● SEÑAL DIARIA' },
      },
    },

    // Right column: External destinations
    {
      id: 'n-llm',
      x: 666,
      y: 28,
      w: 158,
      h: 88,
      color: 'purple',
      icon: 'zap',
      tag: { en: 'AI · STRICT ZDR', es: 'IA · ZDR ESTRICTO' },
      title: { en: 'Multimodal LLM', es: 'LLM Multimodal' },
      sub: { en: 'Zero Data Retention', es: 'Cero retención de datos' },
      details: {
        desc: {
          en: 'Invoked only for unstructured Telegram captures (free text, voice notes, receipt photos) through Zero Data Retention endpoints — never touched for structured bank emails.',
          es: 'Se invoca solo para capturas no estructuradas de Telegram (texto libre, voz, fotos de facturas) vía endpoints Zero Data Retention — nunca se usa en correos bancarios estructurados.',
        },
        chips: ['Zero Data Retention', 'Voice + Vision', 'Fallback Only'],
        status: { en: '● ZDR ENFORCED', es: '● ZDR ACTIVO' },
      },
    },
    {
      id: 'n-ledger',
      x: 666,
      y: 144,
      w: 158,
      h: 92,
      color: 'green',
      icon: 'chart-line',
      tag: { en: 'DEST · SWAPPABLE', es: 'DEST · INTERCAMBIABLE' },
      title: { en: 'Ledger API v2', es: 'Ledger API v2' },
      sub: { en: 'Lunch Money + receipts', es: 'Lunch Money + facturas' },
      details: {
        desc: {
          en: 'System of record for budgets, categories, recurring bills, and receipt attachments (Lunch Money API v2 today), isolated behind an adapter so the backend can change without rewriting workflows.',
          es: 'Registro central de presupuestos, categorías, recurrentes y adjuntos (hoy Lunch Money API v2), aislado tras un adaptador para poder migrar de backend sin reescribir los flujos.',
        },
        chips: ['Lunch Money v2', 'Receipt Attachments', 'Decoupled'],
        status: { en: '● ACTIVE LEDGER', es: '● LEDGER ACTIVO' },
      },
    },
    {
      id: 'n-vault',
      x: 666,
      y: 264,
      w: 158,
      h: 88,
      color: 'amber',
      icon: 'lock',
      tag: { en: 'STORAGE · CRYPT', es: 'BÓVEDA · CIFRADA' },
      title: { en: 'Encrypted Vault', es: 'Bóveda Cifrada' },
      sub: { en: 'WebDAV · 72h buffer', es: 'WebDAV · buffer 72h' },
      details: {
        desc: {
          en: 'Private client-encrypted WebDAV vault storing sanitized email samples for parser tests and a temporary 72-hour in-transit reconciliation buffer.',
          es: 'Bóveda WebDAV cifrada en cliente que guarda muestras para probar parsers y un buffer temporal de 72 horas para reconciliar movimientos en tránsito.',
        },
        chips: ['Encrypted WebDAV', 'Parser Samples', '72h Reconciliation'],
        status: { en: '● PRIVATE VAULT', es: '● BÓVEDA PRIVADA' },
      },
    },
  ],
  edges: [
    // Outbound long-poll from Telegram -> Sidecar Poller (clears cluster label & pod title)
    {
      id: 'e-tg-poll',
      points: [
        [168, 58],
        [184, 58],
        [184, 34],
        [596, 34],
        [596, 112],
      ],
      color: 'cyan',
    },
    // Poller -> n8n
    {
      id: 'e-poll-n8n',
      points: [
        [386, 136],
        [346, 136],
      ],
      color: 'cyan',
    },
    // Airlock Mailbox -> n8n
    {
      id: 'e-airlock-n8n',
      points: [
        [166, 181],
        [208, 181],
      ],
      color: 'amber',
    },
    // Nightly Cron -> n8n
    {
      id: 'e-cron-n8n',
      points: [
        [168, 285],
        [208, 285],
      ],
      color: 'purple',
    },
    // n8n -> Sidecar HTTP API
    {
      id: 'e-n8n-sidecar',
      points: [
        [346, 208],
        [374, 208],
      ],
      color: 'green',
    },
    // Sidecar -> Multimodal LLM (ZDR)
    {
      id: 'e-sc-llm',
      points: [
        [626, 128],
        [646, 128],
        [646, 72],
        [666, 72],
      ],
      color: 'purple',
    },
    // Sidecar -> Ledger API v2
    {
      id: 'e-sc-ledger',
      points: [
        [626, 190],
        [666, 190],
      ],
      color: 'green',
    },
    // Sidecar -> Encrypted Vault
    {
      id: 'e-sc-vault',
      points: [
        [626, 306],
        [666, 306],
      ],
      color: 'amber',
      dashed: true,
    },
  ],
  modes: [
    {
      id: 'overview',
      icon: 'cpu',
      label: { en: 'Anatomy', es: 'Anatomía' },
      nodes: [
        'n-tg',
        'n-airlock',
        'n-cron',
        'n-n8n',
        'n-sidecar',
        'm-poller',
        'm-extractor',
        'm-email',
        'm-ledger',
        'm-summary',
        'n-llm',
        'n-ledger',
        'n-vault',
      ],
      edges: [
        'e-tg-poll',
        'e-poll-n8n',
        'e-airlock-n8n',
        'e-cron-n8n',
        'e-n8n-sidecar',
        'e-sc-llm',
        'e-sc-ledger',
        'e-sc-vault',
      ],
      animate: ['e-tg-poll', 'e-airlock-n8n', 'e-n8n-sidecar', 'e-sc-ledger'],
      caption: {
        en: 'Companion sidecar pattern: n8n handles visual workflows and interactive Telegram cards while a hardened Python container (264 pytest, non-root, read-only FS, 0 public ports) owns parsing, ZDR extraction, and the swappable ledger adapter.',
        es: 'Patrón Pod acompañante / sidecar: n8n orquesta flujos visuales y tarjetas en Telegram mientras un contenedor Python endurecido (264 pytest, non-root, disco solo-lectura, 0 puertos públicos) ejecuta parsers, extracción ZDR y el adaptador de ledger.',
      },
    },
    {
      id: 'telegram',
      icon: 'send',
      label: { en: 'Telegram', es: 'Telegram' },
      nodes: ['n-tg', 'n-n8n', 'n-sidecar', 'm-poller', 'm-extractor', 'm-ledger', 'n-llm', 'n-ledger'],
      edges: ['e-tg-poll', 'e-poll-n8n', 'e-n8n-sidecar', 'e-sc-llm', 'e-sc-ledger'],
      animate: ['e-tg-poll', 'e-poll-n8n', 'e-n8n-sidecar', 'e-sc-llm', 'e-sc-ledger'],
      caption: {
        en: 'Layer B (Street capture): Outbound HTTP long-polling pulls Telegram text, voice notes, or receipt photos with zero public ports → extractor structures via ZDR LLM → ledger deduplicates, creates the entry, and attaches the photo.',
        es: 'Capa B (Captura en calle): Long-polling HTTP saliente recoge texto, voz o fotos desde Telegram sin exponer puertos → extractor estructura vía LLM con ZDR → ledger deduplica, crea el registro y adjunta la factura.',
      },
    },
    {
      id: 'airlock',
      icon: 'mail',
      label: { en: 'Airlock Email', es: 'Correo Airlock' },
      nodes: ['n-airlock', 'n-n8n', 'n-sidecar', 'm-email', 'm-ledger', 'm-summary', 'n-ledger', 'n-vault'],
      edges: ['e-airlock-n8n', 'e-n8n-sidecar', 'e-sc-ledger', 'e-sc-vault'],
      animate: ['e-airlock-n8n', 'e-n8n-sidecar', 'e-sc-ledger', 'e-sc-vault'],
      caption: {
        en: 'Layer A (0 LLM · Zero scraping): Bank alerts forward into an isolated Airlock mailbox (OTPs excluded) → n8n reads over IMAP → deterministic regex parsers post directly to the ledger and archive 72h reconciliation state in the encrypted vault.',
        es: 'Capa A (0 LLM · Cero scraping): Los correos bancarios se reenvían a un buzón Airlock aislado (sin OTPs) → n8n lee por IMAP → parsers deterministas con regex registran directo en el ledger y guardan estado de 72h en la bóveda cifrada.',
      },
    },
    {
      id: 'summary',
      icon: 'chart-line',
      label: { en: '/resumen · Pulse', es: '/resumen · Pulso' },
      nodes: ['n-tg', 'n-cron', 'n-n8n', 'n-sidecar', 'm-poller', 'm-ledger', 'm-summary', 'n-ledger', 'n-vault'],
      edges: ['e-tg-poll', 'e-poll-n8n', 'e-cron-n8n', 'e-n8n-sidecar', 'e-sc-ledger', 'e-sc-vault'],
      animate: ['e-cron-n8n', 'e-n8n-sidecar', 'e-sc-ledger', 'e-sc-vault'],
      caption: {
        en: 'Past, present, future pulse: Triggered on demand via /resumen or automatically every night → queries the ledger adapter + 72h in-transit buffer and returns today’s spend, month-to-date totals, and upcoming recurring charges.',
        es: 'Pulso pasado, presente y futuro: Se dispara a demanda con /resumen o automáticamente cada noche → consulta el adaptador de ledger + buffer de 72h en tránsito y entrega lo gastado hoy, acumulado del mes y próximos recurrentes.',
      },
    },
  ],
  footer: {
    left: {
      en: '<b>GUARDRAILS:</b> 0 bank credentials · 0 public ports · strict ZDR',
      es: '<b>GUARDRAILS:</b> 0 credenciales bancarias · 0 puertos públicos · ZDR estricto',
    },
    right: {
      en: '<b>TIP:</b> switch modes or click any module to inspect',
      es: '<b>TIP:</b> cambia de modo o haz clic en cualquier módulo',
    },
  },
};
