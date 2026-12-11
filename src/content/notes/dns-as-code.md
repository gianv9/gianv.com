---
title:
  en: Why I moved my personal DNS to Terraform + Cloudflare
  es: Por qué pasé mi DNS personal a Terraform + Cloudflare
summary:
  en: Separating registrar, DNS, and static hosting with zero manual clicks and $11/yr renewals.
  es: Separar registrador, DNS y hosting estático sin clics manuales y con renovaciones de $11/año.
date: 2026-12-04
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

</div>

<div data-lang-only="es">

Pasar mis dominios personales a control de versiones elimina el bug más molesto de las operaciones personales: olvidar qué registro editaste hace seis meses.

Con **Cloudflare Registrar** (precio de costo, privacidad WHOIS gratuita y DNSSEC gestionado automáticamente) y un módulo pequeño de **Terraform** con estado en GCS y credenciales en GCP Secret Manager, cada cambio de DNS pasa por `plan` → `apply` — disciplina de producción sin la factura empresarial.

</div>
