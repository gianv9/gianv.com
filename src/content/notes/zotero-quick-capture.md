---
title:
  en: Shipping my own quick-capture pipeline into Zotero (with no vendor lock-in)
  es: Construyendo mi propio sistema de captura rápida hacia Zotero (sin vendor lock-in)
summary:
  en: Moving from scattered bookmarks to a self-owned, offline-resilient workflow that captures, enriches, and auto-tags content into Zotero with strict privacy.
  es: Cómo pasé de acumular enlaces dispersos a tener un flujo propio, resiliente offline y con privacidad estricta que captura, enriquece y etiqueta contenido en Zotero.
date: 2026-12-12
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

## What it does

- **Universal quick capture:** Sharing a link from my phone, tablet, or desktop triggers a private workflow that strips tracking parameters, normalizes the URL, and files the item into **Zotero** with optional notes — medium-agnostic and free of vendor lock-in.
- **Metadata & clean titles:** Pulls structured metadata automatically and generates concise titles when social posts only have noisy captions.
- **Offline-resilient mobile queue:** Captures links locally when I am offline or off the private network and drains them automatically once back online, so nothing gets lost.
- **Taxonomy-aware, private auto-tagging:** Reads my existing Zotero tags first so new items reuse established labels instead of spawning synonyms — routed strictly through **Zero Data Retention (ZDR)** (~$0.02 per 1,000 items) rather than trading personal notes for a free tier.

It runs at **$0 extra infrastructure cost** on top of my existing personal lab. Working AI-assisted — guiding the architecture, reviewing each trade-off, and keeping every piece reproducible — turned a long-standing wish into a daily tool I actually rely on.

</div>

<div data-lang-only="es">

Durante años quise una biblioteca propia, ordenada y buscable — en lugar de dispersar artículos, videos, posts y PDFs entre marcadores del navegador, listas de "Ver más tarde" y carpetas cerradas de cada plataforma.

## Qué hace

- **Captura rápida universal:** Compartir un enlace desde el teléfono, la tablet o el escritorio dispara un flujo privado que limpia parámetros de rastreo, normaliza la URL y guarda el ítem en **Zotero** con notas opcionales — agnóstico al medio y sin *vendor lock-in*.
- **Metadata y títulos limpios:** Extrae metadata estructurada automáticamente y genera títulos concisos cuando un post social solo trae un *caption* ruidoso.
- **Cola offline en móvil:** Retiene enlaces localmente cuando estoy sin conexión o fuera de la red privada y los vacía automáticamente al reconectar, sin perder nada.
- **Auto-etiquetado privado alineado a mi taxonomía:** Consulta primero mis etiquetas existentes en Zotero para reutilizarlas en vez de multiplicar sinónimos — enrutado estrictamente con **Zero Data Retention (ZDR)** (~$0.02 por cada 1,000 ítems) en lugar de exponer notas personales en un plan gratuito.

Corre a **$0 de costo adicional de infraestructura** sobre mi laboratorio personal. Trabajar asistido por IA — guiando el diseño, revisando cada trade-off y manteniendo todo reproducible — convirtió una idea pendiente en una herramienta que uso todos los días.

</div>
