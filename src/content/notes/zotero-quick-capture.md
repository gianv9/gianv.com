---
title:
  en: Shipping my own quick-capture pipeline into Zotero (with no vendor lock-in)
  es: Construyendo mi propio sistema de captura rápida hacia Zotero (sin vendor lock-in)
summary:
  en: Moving from scattered bookmarks to a self-owned, offline-resilient workflow that captures, enriches, and auto-tags content into Zotero with strict privacy.
  es: Cómo pasé de acumular enlaces dispersos a tener un flujo propio, resiliente offline y con privacidad estricta que captura, enriquece y etiqueta contenido en Zotero.
date: 2026-12-12
icon: bookmark
project: lab-infra-iac
showcase: capture
tags:
  - workflow
  - self-hosted
  - zotero
  - ai-assisted
---

<div data-lang-only="en">

For years I wanted one structured, searchable library I actually own — instead of scattering articles, videos, social posts, and PDFs across browser bookmarks, "Watch Later" lists, and closed platform folders.

<figure class="gb-diagram" aria-label="Quick-capture pipeline: capture, enrich, classify, own in Zotero"><div class="gb-diag-bar"><span class="gb-diag-title">FIG.01 · QUICK-CAPTURE PIPELINE</span><span class="gb-diag-badge">$0 EXTRA INFRA</span></div><div class="gb-diag-stage"><div class="gb-pipe"><div class="gb-node cyan"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/smartphone.svg)"></span><span>01 · CAPTURE</span></div><p class="gb-node-name">Any device</p><p class="gb-node-sub">Share a link from phone, tablet, or desktop.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node green"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/sliders.svg)"></span><span>02 · ENRICH</span></div><p class="gb-node-name">Clean + metadata</p><p class="gb-node-sub">Strip tracking, fetch title and metadata (video, social, PDF, web).</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node purple"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/label.svg)"></span><span>03 · CLASSIFY</span></div><p class="gb-node-name">Taxonomy-aware tags</p><p class="gb-node-sub">Reuses my existing Zotero tags; Zero Data Retention.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node amber"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/book-open.svg)"></span><span>04 · OWN</span></div><p class="gb-node-name">Zotero library</p><p class="gb-node-sub">Structured, searchable, portable — no lock-in.</p></div></div><div class="gb-fallback"><span><strong><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/clock.svg)"></span>OFFLINE FALLBACK:</strong> a local queue on my phone holds links while I'm off the network and flushes on the next online share.</span><span class="gb-pill">no extra permissions</span></div></div><div class="gb-diag-foot"><span><b>PRIVACY:</b> Zero Data Retention (~$0.02 / 1k items)</span><span><b>MODE:</b> portable · medium-agnostic</span></div></figure>

## What it does

- **Universal quick capture:** Sharing a link from my phone, tablet, or desktop triggers a private workflow that strips tracking parameters, normalizes the URL, and files the item into **Zotero** with optional notes — medium-agnostic and free of vendor lock-in.
- **Metadata & clean titles:** Pulls structured metadata automatically and generates concise titles when social posts only have noisy captions.
- **Offline-resilient mobile queue:** Captures links locally when I am offline or off the private network and drains them automatically once back online, so nothing gets lost.
- **Taxonomy-aware, private auto-tagging:** Reads my existing Zotero tags first so new items reuse established labels instead of spawning synonyms — routed strictly through **Zero Data Retention (ZDR)** (~$0.02 per 1,000 items) rather than trading personal notes for a free tier.

It runs at **$0 extra infrastructure cost** on top of my existing personal lab. Working AI-assisted — guiding the architecture, reviewing each trade-off, and keeping every piece reproducible — turned a long-standing wish into a daily tool I actually rely on.

</div>

<div data-lang-only="es">

Durante años quise una biblioteca propia, ordenada y buscable — en lugar de dispersar artículos, videos, posts y PDFs entre marcadores del navegador, listas de "Ver más tarde" y carpetas cerradas de cada plataforma.

<figure class="gb-diagram" aria-label="Flujo de captura rápida: capturar, enriquecer, clasificar y guardar en Zotero"><div class="gb-diag-bar"><span class="gb-diag-title">FIG.01 · FLUJO DE CAPTURA RÁPIDA</span><span class="gb-diag-badge">$0 INFRA EXTRA</span></div><div class="gb-diag-stage"><div class="gb-pipe"><div class="gb-node cyan"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/smartphone.svg)"></span><span>01 · CAPTURA</span></div><p class="gb-node-name">Cualquier dispositivo</p><p class="gb-node-sub">Comparto un enlace desde el teléfono, la tablet o el escritorio.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node green"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/sliders.svg)"></span><span>02 · ENRIQUECE</span></div><p class="gb-node-name">Limpieza + metadata</p><p class="gb-node-sub">Quita rastreadores y obtiene título y metadata (video, social, PDF, web).</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node purple"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/label.svg)"></span><span>03 · CLASIFICA</span></div><p class="gb-node-name">Tags según mi taxonomía</p><p class="gb-node-sub">Reutiliza mis etiquetas de Zotero; Zero Data Retention.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node amber"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/book-open.svg)"></span><span>04 · MÍO</span></div><p class="gb-node-name">Biblioteca Zotero</p><p class="gb-node-sub">Estructurada, buscable y portable — sin lock-in.</p></div></div><div class="gb-fallback"><span><strong><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/clock.svg)"></span>RESPALDO OFFLINE:</strong> una cola local en el teléfono retiene los enlaces sin red y los envía en el próximo share con conexión.</span><span class="gb-pill">sin permisos extra</span></div></div><div class="gb-diag-foot"><span><b>PRIVACIDAD:</b> Zero Data Retention (~$0.02 / 1k ítems)</span><span><b>MODO:</b> portable · agnóstico al medio</span></div></figure>

## Qué hace

- **Captura rápida universal:** Compartir un enlace desde el teléfono, la tablet o el escritorio dispara un flujo privado que limpia parámetros de rastreo, normaliza la URL y guarda el ítem en **Zotero** con notas opcionales — agnóstico al medio y sin *vendor lock-in*.
- **Metadata y títulos limpios:** Extrae metadata estructurada automáticamente y genera títulos concisos cuando un post social solo trae un *caption* ruidoso.
- **Cola offline en móvil:** Retiene enlaces localmente cuando estoy sin conexión o fuera de la red privada y los vacía automáticamente al reconectar, sin perder nada.
- **Auto-etiquetado privado alineado a mi taxonomía:** Consulta primero mis etiquetas existentes en Zotero para reutilizarlas en vez de multiplicar sinónimos — enrutado estrictamente con **Zero Data Retention (ZDR)** (~$0.02 por cada 1,000 ítems) en lugar de exponer notas personales en un plan gratuito.

Corre a **$0 de costo adicional de infraestructura** sobre mi laboratorio personal. Trabajar asistido por IA — guiando el diseño, revisando cada trade-off y manteniendo todo reproducible — convirtió una idea pendiente en una herramienta que uso todos los días.

</div>
