---
title:
  en: AI Fitness Coaching Agent
  es: Agente de IA para Entrenamiento Personal
tagline:
  en: Telegram AI coaching agent integrated with an ERP backend via MCP — built with a 3-person team (including the stakeholder) using a local-first Docker stack and anonymized E2E evals.
  es: Agente de IA en Telegram integrado con un panel ERP vía MCP — construido en un equipo de 3 personas (incluyendo el stakeholder) con stack local en Docker y evals E2E anonimizadas.
year: "2026"
status: active
icon: dumbbell
role:
  en: Project Lead, AI Agent & Infra (team of 3 incl. stakeholder)
  es: Líder de Proyecto, Agente IA e Infra (equipo de 3 incl. stakeholder)
stack:
  - Bounded AI Agent & MCP
  - ERP Backend
  - Routing & Prompt Chaining
  - Code Evaluator Guardrails
  - Redis & PostgreSQL
  - Docker & Ansible
impact:
  - en: "Owned requirements discovery, project tracking, MCP contract design, and close collaboration (including functional proposals) with the ERP backend owner."
    es: "A cargo del levantamiento de requerimientos, seguimiento del proyecto, diseño del contrato MCP y colaboración estrecha (incluyendo propuestas funcionales) con el encargado del backend ERP."
  - en: "Empirical model selection per task on anonymized E2E evals eliminated document/image extraction errors while cutting cost ~7×, backed by unit/E2E agent tests and adversarial checks."
    es: "La selección empírica de modelos sobre evals E2E anonimizadas eliminó errores en lectura de comprobantes/imágenes reduciendo ~7× el costo, respaldado por pruebas unitarias, E2E y tests de ataques."
architecture:
  - en: "Workflow + Bounded Agent design: code controls turn routing, per-request MCP tools, prompt chaining (voice/image pipelines), and an evaluator-optimizer guard in code with safe fallbacks."
    es: "Diseño Workflow + Agente Acotado: el código controla el routing por turno, herramientas MCP por solicitud, prompt chaining (voz/imágenes) y un evaluador en código con respuestas seguras."
  - en: "Owned agent testing, deployment, and hardened server infrastructure (Ansible), plus a local Docker Compose stack with chat simulator and PII-stripped conversation replay."
    es: "Responsable de las pruebas del agente, despliegue e infraestructura asegurada (Ansible), más un stack local en Docker Compose con simulador de chat y replay de conversaciones despersonalizadas."
world:
  theme: studio
  label: FITNESS AI
order: 1
---

<div data-lang-only="en">

<figure class="gb-diagram" aria-label="Bounded AI Fitness Coaching Agent architecture: Telegram chat, code router and prompt chaining, scoped MCP ERP tools, and code evaluator guardrail"><div class="gb-diag-bar"><span class="gb-diag-title">FIG.01 · BOUNDED AGENT ARCHITECTURE</span><span class="gb-diag-badge">~7× COST CUT</span></div><div class="gb-diag-stage"><div class="gb-pipe"><div class="gb-node cyan"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/message.svg)"></span><span>01 · CHANNEL</span></div><p class="gb-node-name">Telegram chat</p><p class="gb-node-sub">Text, voice notes, and payment or progress images from clients.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node green"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/sliders.svg)"></span><span>02 · CODE ROUTER</span></div><p class="gb-node-name">Prompt chaining</p><p class="gb-node-sub">Deterministic turn routing &amp; dedicated voice/image pipelines.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node purple"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/database.svg)"></span><span>03 · SCOPED MCP</span></div><p class="gb-node-name">ERP backend tools</p><p class="gb-node-sub">Per-request MCP tools backed by Redis &amp; PostgreSQL state.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node amber"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/shield.svg)"></span><span>04 · GUARDRAIL</span></div><p class="gb-node-name">Code evaluator</p><p class="gb-node-sub">Validates outputs before reply with deterministic safe fallbacks.</p></div></div><div class="gb-fallback"><span><strong><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/bug.svg)"></span>EMPIRICAL EVALS:</strong> anonymized E2E conversation replay + adversarial tests in a local Docker simulator drove model selection per task.</span><span class="gb-pill">0 extraction errors</span></div></div><div class="gb-diag-foot"><span><b>OPS:</b> hardened server via Ansible</span><span><b>STACK:</b> local-first Docker Compose</span></div></figure>

Collaborative 3-person project (including the stakeholder) where I focused on project discovery, the AI agent, MCP contract design, ERP backend collaboration, automated testing, and deployment infrastructure.

</div>

<div data-lang-only="es">

<figure class="gb-diagram" aria-label="Arquitectura del agente de IA para entrenamiento: chat en Telegram, router en código y prompt chaining, herramientas MCP con ERP y evaluador en código"><div class="gb-diag-bar"><span class="gb-diag-title">FIG.01 · ARQUITECTURA DE AGENTE ACOTADO</span><span class="gb-diag-badge">~7× MENOR COSTO</span></div><div class="gb-diag-stage"><div class="gb-pipe"><div class="gb-node cyan"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/message.svg)"></span><span>01 · CANAL</span></div><p class="gb-node-name">Chat en Telegram</p><p class="gb-node-sub">Texto, notas de voz e imágenes de comprobantes o progreso.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node green"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/sliders.svg)"></span><span>02 · ROUTER</span></div><p class="gb-node-name">Prompt chaining</p><p class="gb-node-sub">Routing determinista por turno y pipelines de voz/imágenes.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node purple"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/database.svg)"></span><span>03 · MCP ACOTADO</span></div><p class="gb-node-name">Herramientas ERP</p><p class="gb-node-sub">Herramientas MCP por solicitud con estado en Redis y PostgreSQL.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node amber"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/shield.svg)"></span><span>04 · GUARDRAIL</span></div><p class="gb-node-name">Evaluador en código</p><p class="gb-node-sub">Valida respuestas antes de enviarlas con fallbacks seguros.</p></div></div><div class="gb-fallback"><span><strong><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/bug.svg)"></span>EVALS EMPÍRICAS:</strong> replay E2E anonimizado + tests adversarios en simulador Docker local guiaron la elección de modelo por tarea.</span><span class="gb-pill">0 errores de lectura</span></div></div><div class="gb-diag-foot"><span><b>OPS:</b> servidor asegurado con Ansible</span><span><b>STACK:</b> Docker Compose local-first</span></div></figure>

Proyecto colaborativo de 3 personas (incluyendo el stakeholder) donde estuve a cargo del levantamiento de requerimientos, el agente de IA, el diseño del contrato MCP, la colaboración con el backend ERP, pruebas automatizadas e infraestructura de despliegue.

</div>
