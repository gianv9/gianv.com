---
title:
  en: Why I moved my personal DNS to Terraform + Cloudflare
  es: Por qué pasé mi DNS personal a Terraform + Cloudflare
summary:
  en: Separating registrar, DNS, and static hosting with zero manual clicks and $11/yr renewals.
  es: Separar registrador, DNS y hosting estático sin clics manuales y con renovaciones de $11/año.
date: 2026-12-04
icon: globe
project: lab-infra-iac
showcase: dns
tags:
  - infrastructure
  - terraform
  - cloudflare
---

<div data-lang-only="en">

Moving personal domains into version control eliminates the most annoying personal-ops bug: forgetting what record you edited six months ago.

With **Cloudflare Registrar** (wholesale pricing, free WHOIS privacy, auto-managed DNSSEC) and a small **Terraform** root module backed by GCS state and GCP Secret Manager, every DNS change goes through `plan` → `apply` — production discipline without the enterprise bill.


<figure class="gb-diagram" aria-label="DNS as code: registrar, Terraform module, off-repo state and secrets, independent hosting"><div class="gb-diag-bar"><span class="gb-diag-title">FIG.01 · DNS AS CODE</span><span class="gb-diag-badge">~$11/YR</span></div><div class="gb-diag-stage"><div class="gb-pipe"><div class="gb-node cyan"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/bookmark.svg)"></span><span>01 · REGISTRAR</span></div><p class="gb-node-name">Cloudflare Registrar</p><p class="gb-node-sub">At-cost renewals, free WHOIS privacy, auto-managed DNSSEC.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node green"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/code.svg)"></span><span>02 · DNS AS CODE</span></div><p class="gb-node-name">Terraform module</p><p class="gb-node-sub">Every change goes through plan → apply.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node purple"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/lock.svg)"></span><span>03 · STATE & SECRETS</span></div><p class="gb-node-name">Off-repo</p><p class="gb-node-sub">Remote state in a cloud bucket, credentials in a secret manager — nothing in git.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node amber"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/cloud.svg)"></span><span>04 · HOSTING</span></div><p class="gb-node-name">Static site</p><p class="gb-node-sub">Registrar, DNS, and hosting stay independent and swappable.</p></div></div></div><div class="gb-diag-foot"><span><b>WORKFLOW:</b> zero manual clicks</span><span><b>COST:</b> ~$11/yr renewals</span></div></figure>
</div>

<div data-lang-only="es">

Pasar mis dominios personales a control de versiones elimina el bug más molesto de las operaciones personales: olvidar qué registro editaste hace seis meses.

Con **Cloudflare Registrar** (precio de costo, privacidad WHOIS gratuita y DNSSEC gestionado automáticamente) y un módulo pequeño de **Terraform** con estado en GCS y credenciales en GCP Secret Manager, cada cambio de DNS pasa por `plan` → `apply` — disciplina de producción sin la factura empresarial.


<figure class="gb-diagram" aria-label="DNS como código: registrador, módulo Terraform, estado y secretos fuera del repo, hosting independiente"><div class="gb-diag-bar"><span class="gb-diag-title">FIG.01 · DNS COMO CÓDIGO</span><span class="gb-diag-badge">~$11/AÑO</span></div><div class="gb-diag-stage"><div class="gb-pipe"><div class="gb-node cyan"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/bookmark.svg)"></span><span>01 · REGISTRADOR</span></div><p class="gb-node-name">Cloudflare Registrar</p><p class="gb-node-sub">Renovaciones a precio de costo, privacidad WHOIS gratis y DNSSEC automático.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node green"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/code.svg)"></span><span>02 · DNS COMO CÓDIGO</span></div><p class="gb-node-name">Módulo Terraform</p><p class="gb-node-sub">Cada cambio pasa por plan → apply.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node purple"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/lock.svg)"></span><span>03 · ESTADO Y SECRETOS</span></div><p class="gb-node-name">Fuera del repo</p><p class="gb-node-sub">Estado remoto en un bucket y credenciales en un gestor de secretos — nada en git.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node amber"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/cloud.svg)"></span><span>04 · HOSTING</span></div><p class="gb-node-name">Sitio estático</p><p class="gb-node-sub">Registrador, DNS y hosting independientes e intercambiables.</p></div></div></div><div class="gb-diag-foot"><span><b>FLUJO:</b> cero clics manuales</span><span><b>COSTO:</b> ~$11/año en renovaciones</span></div></figure>
</div>
