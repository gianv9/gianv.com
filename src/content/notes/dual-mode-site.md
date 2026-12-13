---
title:
  en: Building a dual-mode personal site (Classic + 8-bit World)
  es: Diseñando un sitio personal dual (Clásico + Mundo 8-bit)
summary:
  en: Keeping a portfolio fast and scannable for busy readers while still having fun with an interactive Game Boy world.
  es: Cómo mantener un portafolio rápido y serio para lectores con prisa sin renunciar a un mundo interactivo estilo Game Boy.
date: 2026-12-04
icon: gamepad
tags:
  - web
  - astro
  - design
---

<div data-lang-only="en">

Most creative portfolios fail for one simple reason: they put a game in front of the content.

This site uses **one Markdown source of truth** rendered two ways. By default, every page is fast static HTML with zero clutter. Whenever you feel like exploring, hit **Play 8-bit World** to walk into each project house on a Game Boy-inspired map using keyboard or mouse/touch.


<figure class="gb-diagram" aria-label="One Markdown source, built statically, rendered as a classic page or an 8-bit world"><div class="gb-diag-bar"><span class="gb-diag-title">FIG.01 · ONE SOURCE, TWO MODES</span><span class="gb-diag-badge">0 CLUTTER</span></div><div class="gb-diag-stage"><div class="gb-pipe"><div class="gb-node cyan"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/note.svg)"></span><span>01 · WRITE</span></div><p class="gb-node-name">One Markdown source</p><p class="gb-node-sub">Bilingual EN/ES content for every project and note.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node green"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/code.svg)"></span><span>02 · BUILD</span></div><p class="gb-node-name">Static generator</p><p class="gb-node-sub">Everything pre-rendered; no heavy runtime.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node purple"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/file.svg)"></span><span>03 · CLASSIC</span></div><p class="gb-node-name">Fast static HTML</p><p class="gb-node-sub">The default view: scannable, zero clutter.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node amber"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/zap.svg)"></span><span>04 · PLAY</span></div><p class="gb-node-name">8-bit world</p><p class="gb-node-sub">Optional: walk into each project house with keyboard, mouse, or touch.</p></div></div></div><div class="gb-diag-foot"><span><b>DEFAULT:</b> content first</span><span><b>OPTIONAL:</b> the game, never in the way</span></div></figure>
</div>

<div data-lang-only="es">

La mayoría de los portafolios creativos fallan por una razón simple: ponen un juego delante del contenido.

Este sitio usa **una sola fuente de verdad en Markdown** renderizada de dos formas. Por defecto, cada página es HTML estático, rápido y sin ruido. Cuando quieras explorar, entra a **Mundo 8-bit** para recorrer cada casa de proyecto en un mapa inspirado en Game Boy usando teclado, mouse o pantalla táctil.


<figure class="gb-diagram" aria-label="Una fuente en Markdown, compilada de forma estática, como página clásica o mundo 8-bit"><div class="gb-diag-bar"><span class="gb-diag-title">FIG.01 · UNA FUENTE, DOS MODOS</span><span class="gb-diag-badge">0 RUIDO</span></div><div class="gb-diag-stage"><div class="gb-pipe"><div class="gb-node cyan"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/note.svg)"></span><span>01 · ESCRIBO</span></div><p class="gb-node-name">Una fuente Markdown</p><p class="gb-node-sub">Contenido bilingüe EN/ES de cada proyecto y nota.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node green"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/code.svg)"></span><span>02 · COMPILA</span></div><p class="gb-node-name">Generador estático</p><p class="gb-node-sub">Todo pre-renderizado; sin runtime pesado.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node purple"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/file.svg)"></span><span>03 · CLÁSICO</span></div><p class="gb-node-name">HTML estático rápido</p><p class="gb-node-sub">La vista por defecto: escaneable y sin ruido.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node amber"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/zap.svg)"></span><span>04 · JUEGA</span></div><p class="gb-node-name">Mundo 8-bit</p><p class="gb-node-sub">Opcional: entra a cada casa de proyecto con teclado, mouse o touch.</p></div></div></div><div class="gb-diag-foot"><span><b>POR DEFECTO:</b> el contenido primero</span><span><b>OPCIONAL:</b> el juego, sin estorbar</span></div></figure>
</div>
