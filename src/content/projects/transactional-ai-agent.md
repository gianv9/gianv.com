---
title:
  en: Transactional AI Agent (Top-Ups & Bill Payments)
  es: Agente de IA Transaccional (Recargas y Pagos)
tagline:
  en: Multichannel WhatsApp & Telegram AI assistant evolved from an n8n prototype into a portable, local-first architecture where the AI acts strictly through an audited MCP API.
  es: Asistente multicanal (WhatsApp y Telegram) evolucionado de prototipo en n8n a una arquitectura portable y local-first donde la IA solo actúa vía una API controlada por MCP.
year: "2025–2026"
status: delivered
icon: banknote
role:
  en: Project Lead, Architect & AI Solutions Builder
  es: Líder de Proyecto, Arquitecto y Constructor de Soluciones IA
stack:
  - AI Orchestrator
  - MCP Server API
  - Docker (Local-First)
  - Terraform & CI/CD
  - Conversational E2E & Simulator
impact:
  - en: "Evolved from a single-prompt n8n prototype into a full code-based platform across 3 environments (portable local Docker stack, develop, and staging) with automated CI/CD."
    es: "Evolucionó de un prototipo en n8n a una plataforma completa en código con 3 ambientes (stack local portable en Docker, develop y staging) y despliegue continuo."
  - en: "Built a payment-gateway simulator and automated conversational tests; handed off at staging after catching critical third-party settlement edge cases before public launch."
    es: "Construí un simulador de pasarela y pruebas conversacionales automatizadas; entregado en staging tras detectar fallas críticas de conciliación de terceros antes del lanzamiento público."
architecture:
  - en: "Conversational AI orchestrator (WhatsApp & Telegram) that can only act through a controlled MCP API enforcing business rules, pre-payment eligibility checks, and async webhooks."
    es: "Orquestador conversacional (WhatsApp y Telegram) que solo actúa a través de una API controlada vía MCP con reglas de negocio, validaciones previas al cobro y webhooks asíncronos."
  - en: "Strict user isolation (the API validates conversation identity on every call — the LLM never chooses which user it acts on) and local-first Docker portability for on-premise or cloud deployment."
    es: "Aislamiento estricto entre usuarios (la API valida la identidad en cada llamada; el LLM nunca elige sobre qué usuario opera) y diseño local-first en Docker para despliegue on-premise o cloud."
world:
  theme: tower
  label: PAY AGENT
order: 2
---

<div data-lang-only="en">

<figure class="gb-diagram" aria-label="Transactional AI Agent flow: WhatsApp and Telegram channels, AI orchestrator, audited MCP API with user isolation, and payment gateway webhooks"><div class="gb-diag-bar"><span class="gb-diag-title">FIG.01 · TRANSACTIONAL AGENT FLOW</span><span class="gb-diag-badge">AUDITED MCP API</span></div><div class="gb-diag-stage"><div class="gb-pipe"><div class="gb-node cyan"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/message.svg)"></span><span>01 · CHANNELS</span></div><p class="gb-node-name">WhatsApp &amp; Telegram</p><p class="gb-node-sub">Multichannel conversational intake for top-ups &amp; bill payments.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node green"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/cpu.svg)"></span><span>02 · ORCHESTRATOR</span></div><p class="gb-node-name">AI turn engine</p><p class="gb-node-sub">Guides user intent — never holds direct DB or payment credentials.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node purple"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/lock.svg)"></span><span>03 · MCP API</span></div><p class="gb-node-name">User-isolated rules</p><p class="gb-node-sub">Validates identity per call and enforces pre-payment eligibility.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node amber"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/credit-card.svg)"></span><span>04 · SETTLEMENT</span></div><p class="gb-node-name">Gateway &amp; webhooks</p><p class="gb-node-sub">Async payment confirmation with auditable state transitions.</p></div></div><div class="gb-fallback"><span><strong><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/box.svg)"></span>LOCAL-FIRST PORTABILITY:</strong> full Docker stack + payment-gateway simulator + automated E2E tests across local, develop, and staging.</span><span class="gb-pill">cloud or on-prem</span></div></div><div class="gb-diag-foot"><span><b>SECURITY:</b> LLM never picks target user</span><span><b>HANDOFF:</b> staging-ready CI/CD</span></div></figure>

A real-world architecture evolution: graduating from low-code prototyping to a controlled, auditable, portable AI-agent platform handed off in staging ready for production integration.

</div>

<div data-lang-only="es">

<figure class="gb-diagram" aria-label="Flujo de agente de IA transaccional: canales WhatsApp y Telegram, orquestador IA, API MCP auditada con aislamiento y pasarela de pagos con webhooks"><div class="gb-diag-bar"><span class="gb-diag-title">FIG.01 · FLUJO DE AGENTE TRANSACCIONAL</span><span class="gb-diag-badge">API MCP AUDITADA</span></div><div class="gb-diag-stage"><div class="gb-pipe"><div class="gb-node cyan"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/message.svg)"></span><span>01 · CANALES</span></div><p class="gb-node-name">WhatsApp y Telegram</p><p class="gb-node-sub">Entrada conversacional multicanal para recargas y pagos.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node green"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/cpu.svg)"></span><span>02 · ORQUESTADOR</span></div><p class="gb-node-name">Motor de turnos IA</p><p class="gb-node-sub">Guía la intención — nunca tiene acceso directo a BD ni cobros.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node purple"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/lock.svg)"></span><span>03 · API MCP</span></div><p class="gb-node-name">Reglas y aislamiento</p><p class="gb-node-sub">Valida identidad por llamada y reglas previas al cobro.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node amber"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/credit-card.svg)"></span><span>04 · LIQUIDACIÓN</span></div><p class="gb-node-name">Pasarela y webhooks</p><p class="gb-node-sub">Confirmación asíncrona con transiciones de estado auditables.</p></div></div><div class="gb-fallback"><span><strong><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/box.svg)"></span>PORTABILIDAD LOCAL-FIRST:</strong> stack Docker completo + simulador de pasarela + pruebas E2E en local, develop y staging.</span><span class="gb-pill">cloud u on-prem</span></div></div><div class="gb-diag-foot"><span><b>SEGURIDAD:</b> el LLM nunca elige usuario</span><span><b>ENTREGA:</b> CI/CD listo en staging</span></div></figure>

Una evolución real de arquitectura: pasar de un prototipo low-code a una plataforma de agentes de IA controlada, auditable y portable, entregada en staging lista para integración en producción.

</div>
