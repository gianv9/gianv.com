---
title:
  en: Consolidating my personal cloud into a 2-node K3s GitOps cluster (at $0 extra)
  es: Consolidando mi nube personal en un clúster K3s de 2 nodos con GitOps (a $0 extra)
summary:
  en: Turning scattered VPS services into a portable, zero-trust Kubernetes lab with automated encrypted cloud backups — designed for real daily use and lift-and-shift freedom.
  es: Cómo pasé de servicios dispersos en VPS a un laboratorio Kubernetes portable y zero-trust con backups cifrados automáticos — pensado para uso diario real y libertad de lift-and-shift.
date: 2026-12-12
icon: server
project: lab-infra-iac
showcase: arch
tags:
  - kubernetes
  - gitops
  - iac
  - zero-trust
  - ai-assisted
---

<div data-lang-only="en">

I wanted every personal service I rely on daily — encrypted cloud storage, quick-capture workflows, and a single visual hub — to be portable across providers instead of tied to one-off server configs.

<figure class="gb-diagram" aria-label="Personal cloud K3s GitOps flow: GitOps repo, 2-node K3s mesh, private hub, encrypted cloud vault"><div class="gb-diag-bar"><span class="gb-diag-title">FIG.01 · PERSONAL CLOUD K3S GITOPS</span><span class="gb-diag-badge">$0 EXTRA / MO</span></div><div class="gb-diag-stage"><div class="gb-pipe"><div class="gb-node cyan"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/code.svg)"></span><span>01 · GITOPS</span></div><p class="gb-node-name">Declarative repo</p><p class="gb-node-sub">Active production manifests + strict CI, separate from spawnable sandboxes.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node green"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/cloud.svg)"></span><span>02 · 2-NODE K3S</span></div><p class="gb-node-name">Private mesh cluster</p><p class="gb-node-sub">Runs on existing prepaid VPSs over encrypted WireGuard — no extra bill.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node purple"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/eye.svg)"></span><span>03 · PRIVATE HUB</span></div><p class="gb-node-name">Unified map &amp; apps</p><p class="gb-node-sub">Auto-discovered dashboard, visual cluster map, WebDAV, and workflows.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node amber"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/lock.svg)"></span><span>04 · VAULT</span></div><p class="gb-node-name">Encrypted durability</p><p class="gb-node-sub">5 TB client-side encrypted cloud storage + daily SQLite backups.</p></div></div><div class="gb-fallback"><span><strong><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/shield.svg)"></span>ZERO-TRUST DEFAULT:</strong> zero public TCP ports exposed; every app gets automatic private HTTPS only inside the mesh.</span><span class="gb-pill">lift-and-shift ready</span></div></div><div class="gb-diag-foot"><span><b>SECRETS:</b> decoupled secret manager (0 in Git/tfstate)</span><span><b>SCOPE:</b> daily-use personal cloud</span></div></figure>

## Key design decisions

- **Graduating experiments into production:** Kept reusable, spawnable proof-of-concept sandboxes completely separate from live production manifests — testing observability and runtime security on disposable cloud VMs first, then graduating only the lean core I actually use every day.
- **Two-tier $0 storage model:** Hot application state (small SQLite databases) stays on fast local SSDs while automated daily encrypted snapshots and multi-terabyte files live in client-side encrypted cloud storage — making any future VPS or provider migration a quick restore.
- **Zero-trust & secret hygiene:** Zero public TCP ports, automatic private HTTPS per service inside the mesh, least-privilege registry/repo tokens, and a decoupled secret lifecycle with zero credentials in Git or Terraform state.
- **AI-assisted, human-steered:** I owned the architecture, cost boundaries, and security trade-offs while delegating low-level manifest and playbook implementation to AI coding agents — reviewing, testing, and verifying every step end to end.

Every personal service now runs declaratively at **$0 extra monthly cost**, ready to outlive any single VPS subscription.

</div>

<div data-lang-only="es">

Quería que cada servicio personal que uso a diario — almacenamiento cifrado en la nube, flujos de captura rápida y un único hub visual — fuera portable entre proveedores en lugar de depender de configuraciones manuales atadas a un solo servidor.

<figure class="gb-diagram" aria-label="Flujo de nube personal K3s GitOps: repositorio GitOps, clúster K3s de 2 nodos, hub privado y bóveda cifrada"><div class="gb-diag-bar"><span class="gb-diag-title">FIG.01 · NUBE PERSONAL K3S GITOPS</span><span class="gb-diag-badge">$0 EXTRA / MES</span></div><div class="gb-diag-stage"><div class="gb-pipe"><div class="gb-node cyan"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/code.svg)"></span><span>01 · GITOPS</span></div><p class="gb-node-name">Repo declarativo</p><p class="gb-node-sub">Manifiestos activos con CI estricto, separados de sandboxes desechables.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node green"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/cloud.svg)"></span><span>02 · K3S 2 NODOS</span></div><p class="gb-node-name">Clúster en red privada</p><p class="gb-node-sub">Corre sobre VPS ya prepagados por WireGuard — sin sumar facturas.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node purple"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/eye.svg)"></span><span>03 · HUB PRIVADO</span></div><p class="gb-node-name">Mapa y apps unificadas</p><p class="gb-node-sub">Dashboard auto-descubierto, mapa visual del clúster, WebDAV y flujos.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node amber"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/lock.svg)"></span><span>04 · BÓVEDA</span></div><p class="gb-node-name">Durabilidad cifrada</p><p class="gb-node-sub">5 TB cifrados del lado cliente + backups diarios de SQLite en la nube.</p></div></div><div class="gb-fallback"><span><strong><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/shield.svg)"></span>ZERO-TRUST POR DEFECTO:</strong> cero puertos TCP públicos; cada app obtiene HTTPS privado automático solo dentro de la red mesh.</span><span class="gb-pill">listo para lift-and-shift</span></div></div><div class="gb-diag-foot"><span><b>SECRETOS:</b> gestor desacoplado (0 en Git/tfstate)</span><span><b>USO:</b> nube personal diaria</span></div></figure>

## Decisiones clave de diseño

- **Graduar experimentos a producción:** Separé los sandboxes autocontenidos y *spawnables* de la infraestructura activa — probando observabilidad y seguridad en VMs desechables primero, para luego graduar solo el núcleo liviano que realmente uso a diario.
- **Modelo de almacenamiento en dos capas a $0 extra:** El estado caliente (pequeñas bases SQLite) vive en SSD local rápido, mientras los snapshots diarios cifrados y los archivos de varios terabytes viven cifrados del lado cliente en la nube — permitiendo cambiar de proveedor con una restauración rápida.
- **Zero-trust e higiene de secretos:** Cero puertos TCP públicos, HTTPS privado automático por servicio dentro de la red mesh, tokens de mínimo privilegio y ciclo de vida de secretos desacoplado (cero credenciales en Git ni en el state de Terraform).
- **Asistido por IA, dirigido por criterio propio:** Yo definí la arquitectura, los límites de costo y cada *trade-off* de seguridad mientras delegaba la implementación de bajo nivel de manifiestos y playbooks en agentes de IA — revisando, probando y verificando cada paso de punta a punta.

Hoy todos mis servicios personales corren de forma declarativa a **$0 de costo mensual adicional**, listos para sobrevivir a cualquier suscripción de VPS.

</div>
