---
title:
  en: Closing the ship-to-write loop with a reusable AI publishing skill
  es: Cerrando el ciclo de construir a documentar con un skill reutilizable de IA
summary:
  en: How I turned portfolio updates into a repeatable, low-friction workflow across projects — with strict privacy guardrails and a mandatory private preview before publishing.
  es: Cómo convertí las actualizaciones de mi sitio en un flujo repetible y sin fricción desde cualquier proyecto — con reglas estrictas de privacidad y preview privado obligatorio antes de publicar.
date: 2026-12-12
icon: magic-edit
tags:
  - workflow
  - ai-assisted
  - writing
  - guardrails
---

<div data-lang-only="en">

Most of the work I actually care about sharing never made it to my site simply because switching context to write, translate, format, and deploy felt like a separate project. At the same time, I never wanted blind AI auto-publishing that inflates claims or leaks internal details.

To bridge that gap, I built a reusable **publishing skill** I can invoke from any active project once I finish shipping something:

- **Two-tier routing:** Pure content updates (new notes or updates to existing project entries) happen right from the current context; structural changes (new projects, layout refactors, or custom UI) produce a sanitized handoff brief for a dedicated site session instead of mixing concerns.
- **Outcome over tool checklists:** Every draft leads with the problem solved and what was actually shipped, staying honest about daily-use systems versus short-lived lab experiments.
- **Privacy by design:** The golden rule is sharing **patterns and guardrails, never literal internal configs** — stripping out hostnames, internal network details, credentials, and private project context by default.
- **Mandatory private preview:** Nothing gets committed or pushed until a live preview is spun up privately and visually checked on desktop and mobile.

<figure class="gb-diagram" aria-label="Publishing skill flow: invoke, route by scope, then publish in place or hand off"><div class="gb-diag-bar"><span class="gb-diag-title">FIG.01 · PUBLISHING SKILL FLOW</span><span class="gb-diag-badge">2-TIER ROUTER</span></div><div class="gb-diag-stage"><div class="gb-node cyan gb-trigger"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/zap.svg)"></span><span>TRIGGER · ANY PROJECT</span></div><p class="gb-node-name">Finish shipping → invoke the skill</p><p class="gb-node-sub">Reads the current context and applies the privacy rule: patterns only, never literal configs.</p></div><div class="gb-route" aria-hidden="true">▼ ROUTE BY SCOPE ▼</div><div class="gb-tiers"><div class="gb-tier"><div class="gb-tier-head"><span class="gb-tier-badge"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/checkbox.svg)"></span>TIER 1 · IN PLACE</span><span class="gb-tier-scope">Notes & existing projects</span></div><ul class="gb-steps"><li>1. Propose a scannable EN/ES draft</li><li>2. Build + private preview</li><li>3. Visual check on desktop and mobile</li><li>4. Explicit OK → publish</li></ul></div><div class="gb-tier amber"><div class="gb-tier-head"><span class="gb-tier-badge"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/arrow-right-box.svg)"></span>TIER 2 · HANDOFF</span><span class="gb-tier-scope">New project / UI refactor</span></div><ul class="gb-steps"><li>1. Never patch site code from another project</li><li>2. Produce a sanitized bilingual brief</li><li>3. Continue in a dedicated site workspace</li><li>4. Keep history and architecture clean</li></ul></div></div></div><div class="gb-diag-foot"><span><b>GUARDRAIL:</b> private preview before publishing</span><span><b>PRIVACY:</b> patterns, never literal configs</span></div></figure>

Turning "document what you built" into a repeatable, guarded workflow means my site stays alive with real progress instead of becoming a forgotten backlog.

</div>

<div data-lang-only="es">

Gran parte de lo que construía nunca llegaba a mi web simplemente porque cambiar de contexto para redactar, traducir, dar formato y desplegar se sentía como otro proyecto aparte. Al mismo tiempo, nunca quise autopublicación ciega con IA que exagere resultados o filtre detalles internos.

Para cerrar esa brecha, armé un **skill reutilizable de publicación** que puedo invocar desde cualquier proyecto apenas termino de construir algo:

- **Ruteo en dos niveles:** Los cambios puros de contenido (nuevas notas o actualizaciones a proyectos existentes) se resuelven desde el contexto actual; los cambios estructurales (proyectos nuevos, refactors de layout o UI) generan un *brief* sanitizado para trabajarlos en una sesión dedicada al sitio, sin mezclar contextos.
- **Resultados antes que listas de herramientas:** Cada borrador prioriza el problema resuelto y lo que realmente se construyó, manteniendo claridad entre sistemas de uso diario y experimentos temporales de laboratorio.
- **Privacidad por diseño:** La regla de oro es publicar **el patrón y las guardrails, nunca la configuración literal** — dejando fuera por defecto hostnames, detalles de red interna, credenciales o contexto privado.
- **Preview privado obligatorio:** Nada se commitea ni se sube a producción sin levantar antes un preview privado y revisarlo visualmente en escritorio y móvil.

<figure class="gb-diagram" aria-label="Flujo del skill de publicación: invocar, rutear por alcance y publicar en el lugar o derivar"><div class="gb-diag-bar"><span class="gb-diag-title">FIG.01 · FLUJO DEL SKILL DE PUBLICACIÓN</span><span class="gb-diag-badge">ROUTER 2 NIVELES</span></div><div class="gb-diag-stage"><div class="gb-node cyan gb-trigger"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/zap.svg)"></span><span>DISPARADOR · CUALQUIER PROYECTO</span></div><p class="gb-node-name">Termino de construir → invoco el skill</p><p class="gb-node-sub">Lee el contexto actual y aplica la regla de privacidad: solo patrones, nunca configuración literal.</p></div><div class="gb-route" aria-hidden="true">▼ RUTEO POR ALCANCE ▼</div><div class="gb-tiers"><div class="gb-tier"><div class="gb-tier-head"><span class="gb-tier-badge"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/checkbox.svg)"></span>NIVEL 1 · AQUÍ</span><span class="gb-tier-scope">Notas y proyectos existentes</span></div><ul class="gb-steps"><li>1. Propone un borrador EN/ES escaneable</li><li>2. Build + preview privado</li><li>3. Revisión visual en escritorio y móvil</li><li>4. OK explícito → publicar</li></ul></div><div class="gb-tier amber"><div class="gb-tier-head"><span class="gb-tier-badge"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/arrow-right-box.svg)"></span>NIVEL 2 · DERIVAR</span><span class="gb-tier-scope">Proyecto nuevo / refactor de UI</span></div><ul class="gb-steps"><li>1. Nunca edita el código del sitio desde otro proyecto</li><li>2. Genera un brief bilingüe sanitizado</li><li>3. Continúa en un espacio dedicado al sitio</li><li>4. Mantiene limpios historial y arquitectura</li></ul></div></div></div><div class="gb-diag-foot"><span><b>GUARDRAIL:</b> preview privado antes de publicar</span><span><b>PRIVACIDAD:</b> patrones, nunca configuración literal</span></div></figure>

Convertir el hábito de documentar en un flujo repetible y acotado hace que el sitio refleje avances reales en lugar de quedarse en un pendiente eterno.

</div>
