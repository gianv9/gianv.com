---
title:
  en: "The Airlock Pattern: Zero-Port Personal Finance Automation"
  es: "El patrón Airlock: automatización financiera sin puertos públicos"
summary:
  en: How an isolated forwarding mailbox, outbound HTTP long-polling, and a read-only Python sidecar turn bank emails and Telegram captures into structured ledger entries without scraping credentials or exposing ports.
  es: Cómo un buzón de reenvío aislado, long-polling HTTP saliente y un sidecar Python solo-lectura convierten correos bancarios y capturas en Telegram en registros contables sin scraping ni puertos públicos.
date: 2026-12-24
icon: mail
project: finance-pipeline
showcase: airlock
tags:
  - airlock
  - kubernetes
  - n8n
  - python
  - telegram
  - privacy
---

<div data-lang-only="en">

When banks do not offer open APIs for individuals, personal finance automation usually splits into two painful extremes: manual spreadsheets or fragile RPA/scraping bots holding real banking credentials. This note documents the **Airlock + Companion Sidecar** pattern I built as an active personal lab experiment to get near-real-time capture without compromising security or exposing a single public port.

<figure class="gb-diagram" aria-label="Airlock pattern: bank notification email filtered into isolated Airlock mailbox, read by private n8n and hardened Python sidecar, posted to decoupled ledger adapter"><div class="gb-diag-bar"><span class="gb-diag-title">FIG.01 · AIRLOCK CONTAINMENT FLOW</span><span class="gb-diag-badge">0 CREDENTIALS · 0 PORTS</span></div><div class="gb-diag-stage"><div class="gb-pipe"><div class="gb-node amber"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/mail.svg)"></span><span>01 · FILTER</span></div><p class="gb-node-name">Forwarding rules</p><p class="gb-node-sub">Only transaction alerts leave the inbox; OTPs and security codes stay out.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node cyan"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/shield.svg)"></span><span>02 · AIRLOCK</span></div><p class="gb-node-name">Isolated mailbox</p><p class="gb-node-sub">Decoupled blast-radius chamber — zero access to banks or personal email.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node green"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/cpu.svg)"></span><span>03 · SIDECAR</span></div><p class="gb-node-name">n8n + Python API</p><p class="gb-node-sub">Deterministic regex parsers (0 LLM) + 264 pytest + read-only filesystem.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node purple"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/chart-line.svg)"></span><span>04 · LEDGER</span></div><p class="gb-node-name">Swappable adapter</p><p class="gb-node-sub">Posts to Lunch Money API v2 today; easy to swap backends later.</p></div></div><div class="gb-fallback"><span><strong><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/send.svg)"></span>OUTBOUND LONG-POLLING:</strong> Telegram bot pulls updates from behind a private VPN with 0 public ports + offline queue resilience when signal drops.</span><span class="gb-pill">strict ZDR</span></div></div><div class="gb-diag-foot"><span><b>LAYERS:</b> A (email) + B (Telegram) + C (statements next)</span><span><b>STATUS:</b> active lab experiment</span></div></figure>

## Three architectural choices that made it click

- **Treat email as an Airlock, not a raw integration:** Forwarding rules route only transaction notifications into a dedicated intermediate mailbox (explicitly blocking OTPs and security notices). If that mailbox or pipeline were ever compromised, neither bank accounts nor personal email are exposed — and bank emails finally become useful pipeline fuel instead of inbox anxiety.
- **Outbound HTTP long-polling instead of public webhooks:** Running Telegram `getUpdates` outbound from inside a private VPN/K3s cluster delivers webhook-like responsiveness on the street with **zero exposed ingress ports** — and automatically buffers messages inside Telegram's native queue when mobile connectivity drops.
- **Separate visual orchestration from tested domain code:** Keeping `n8n` for interactive Telegram cards, IMAP triggers, and nightly schedules while moving deterministic email parsers, strict Zero Data Retention (ZDR) multimodal extraction, and the swappable ledger adapter into a non-root, read-only Python sidecar (**264 pytest unit tests**) keeps the whole stack fast to iterate and safe to refactor.

## Why layered capture still matters

No email-driven pipeline is infallible — if a bank delays or drops a notification, automation alone misses it. Pairing real-time bank emails (**Layer A**) with instant text/voice/photo capture in Telegram (**Layer B**) and planned monthly statement reconciliation (**Layer C**, not yet tested in this flow) keeps the design honest as it matures through daily use.

</div>

<div data-lang-only="es">

Cuando los bancos no ofrecen APIs abiertas para personas naturales, automatizar finanzas personales suele caer en dos extremos incómodos: hojas de cálculo manuales o bots/RPA frágiles con credenciales bancarias reales. Esta nota documenta el patrón **Airlock + Sidecar acompañante** que armé como experimento activo en mi lab personal para capturar gastos casi en tiempo real sin comprometer seguridad ni abrir un solo puerto público.

<figure class="gb-diagram" aria-label="Patrón Airlock: correo bancario filtrado hacia buzón Airlock aislado, leído por n8n privado y sidecar Python endurecido, enviado a un adaptador de ledger intercambiable"><div class="gb-diag-bar"><span class="gb-diag-title">FIG.01 · FLUJO DE CONTENCIÓN AIRLOCK</span><span class="gb-diag-badge">0 CREDENCIALES · 0 PUERTOS</span></div><div class="gb-diag-stage"><div class="gb-pipe"><div class="gb-node amber"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/mail.svg)"></span><span>01 · FILTRO</span></div><p class="gb-node-name">Reglas de reenvío</p><p class="gb-node-sub">Solo salen alertas de movimientos; los OTPs y códigos de seguridad quedan fuera.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node cyan"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/shield.svg)"></span><span>02 · AIRLOCK</span></div><p class="gb-node-name">Buzón aislado</p><p class="gb-node-sub">Cámara intermedia de contención — cero acceso a bancos o correo personal.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node green"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/cpu.svg)"></span><span>03 · SIDECAR</span></div><p class="gb-node-name">n8n + API Python</p><p class="gb-node-sub">Parsers regex deterministas (0 LLM) + 264 pytest + disco solo-lectura.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node purple"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/chart-line.svg)"></span><span>04 · LEDGER</span></div><p class="gb-node-name">Adaptador libre</p><p class="gb-node-sub">Registra en Lunch Money API v2 hoy; intercambiable a futuro sin reescribir flujos.</p></div></div><div class="gb-fallback"><span><strong><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/send.svg)"></span>LONG-POLLING SALIENTE:</strong> el bot de Telegram consulta desde una VPN privada con 0 puertos públicos + cola offline nativa cuando falla la señal.</span><span class="gb-pill">ZDR estricto</span></div></div><div class="gb-diag-foot"><span><b>CAPAS:</b> A (correos) + B (Telegram) + C (extractos a futuro)</span><span><b>ESTADO:</b> experimento activo</span></div></figure>

## Tres decisiones de arquitectura que marcaron la diferencia

- **Usar el correo como Airlock y no como integración directa:** Reglas de reenvío envían únicamente alertas de movimientos a un buzón intermedio aislado (excluyendo OTPs y alertas de seguridad). Si ese buzón o el pipeline se expusieran, nunca comprometen cuentas bancarias ni el correo personal — y los correos bancarios pasan de dar ansiedad a alimentar el sistema.
- **HTTP Long-Polling saliente en lugar de webhooks públicos:** Ejecutar `getUpdates` de forma saliente desde un clúster K3s tras VPN privada logra respuesta casi instantánea en la calle con **0 puertos expuestos a Internet**, aprovechando gratis la cola offline nativa de Telegram cuando se pierde señal.
- **Separar orquestación visual de lógica de dominio probada:** Dejar en `n8n` las tarjetas interactivas de Telegram, disparadores IMAP y agenda nocturna mientras los parsers deterministas de correo, la extracción multimodal con Zero Data Retention (ZDR) y el adaptador de ledger viven en un sidecar Python non-root con filesystem solo-lectura (**264 tests en pytest**) hace que evolucionar el flujo sea rápido y predecible.

## Por qué siguen haciendo falta varias capas

Ningún pipeline basado en correos es infalible: si un banco falla en emitir una notificación, esa compra no entra sola. Combinar correos automáticos en tiempo real (**Capa A**) con captura rápida por texto/voz/foto en Telegram (**Capa B**) y la futura carga y reconciliación de extractos mensuales (**Capa C**, aún pendiente de probar) mantiene el sistema honesto mientras madura con el uso real.

</div>
