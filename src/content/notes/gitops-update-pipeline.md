---
title:
  en: Human-in-the-loop updates for a self-hosted K3s lab
  es: Actualizaciones con aprobación humana en un lab K3s propio
summary:
  en: Keeping OS packages, containers, Helm charts, and Kubernetes itself patched without PR spam, GitOps drift, or surprise breakages — at $0 extra and 0 MB of cluster RAM.
  es: Cómo mantener al día el SO, contenedores, charts Helm y Kubernetes sin spam de PRs, drift en GitOps ni sorpresas — a $0 extra y 0 MB de RAM en el clúster.
date: 2026-12-16
icon: reload
project: lab-infra-iac
showcase: stack
tags:
  - kubernetes
  - gitops
  - renovate
  - ansible
  - automation
---

<div data-lang-only="en">

Deploying a self-hosted K3s cluster is the easy part; keeping every layer patched without breaking daily apps is where most homelabs stall. Cluster-side auto-updaters fight ArgoCD GitOps (any live edit gets reverted as drift), while unmanaged floating tags (`:latest`) break silently on pod restarts.

<figure class="gb-diagram" aria-label="GitOps update loop: daily Renovate scan in CI, Telegram digest and single checklist dashboard, PR with changelog and CI lint gate, ArgoCD rollout to K3s"><div class="gb-diag-bar"><span class="gb-diag-title">FIG.01 · GITOPS UPDATE LOOP</span><span class="gb-diag-badge">HUMAN-IN-THE-LOOP · $0 EXTRA</span></div><div class="gb-diag-stage"><div class="gb-pipe"><div class="gb-node cyan"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/reload.svg)"></span><span>01 · DAILY SCAN</span></div><p class="gb-node-name">Self-hosted Renovate</p><p class="gb-node-sub">Scheduled CI job scans K8s YAML, Helm, Terraform &amp; K3s pins.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node green"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/checkbox.svg)"></span><span>02 · REVIEW UI</span></div><p class="gb-node-name">Telegram + Checklist</p><p class="gb-node-sub">Morning ping links to one dashboard issue; zero unsolicited PRs.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node purple"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/git-branch.svg)"></span><span>03 · PR + CI GATE</span></div><p class="gb-node-name">Tick to open PR</p><p class="gb-node-sub">Review changelog, exact diff &amp; lint checks before merging.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node amber"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/cloud.svg)"></span><span>04 · ROLLOUT</span></div><p class="gb-node-name">ArgoCD GitOps</p><p class="gb-node-sub">Merge to main triggers automatic reconciliation in K3s.</p></div></div><div class="gb-fallback"><span><strong><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/shield.svg)"></span>OS &amp; CLUSTER LAYERS:</strong> unattended OS security patching runs on staggered off-peak reboots, and K3s upgrades use a rolling SHA256-verified Ansible playbook.</span><span class="gb-pill">0 MB cluster RAM</span></div></div><div class="gb-diag-foot"><span><b>TRACKED:</b> K8s images, Helm, Terraform, CI, K3s</span><span><b>GUARDRAIL:</b> approval-only PRs</span></div></figure>

## Three-layer maintenance model

- **OS layer (automated):** Unattended security updates run daily across all nodes with staggered off-peak kernel reboots so the cluster never loses multiple nodes at once.
- **Apps, Helm & IaC (approval-gated GitOps):** Self-hosted Renovate runs in GitHub Actions with `dependencyDashboardApproval: true`, keeping one live checklist issue instead of spamming PRs. Ticking a checkbox wakes CI immediately to open a PR with release notes and lint checks; merging lets ArgoCD roll out the update cleanly.
- **Pinned versions & safe migrations:** Replaced floating tags with explicit semver pins (and digest pinning for `:latest`-only images) so every change is auditable. Stateful upgrades stay deliberate — catching Python/CI incompatibilities on PRs and enabling in-place DB migrations before rollout.
- **Cluster layer (rolling K3s playbook):** Stepped the 3-node `amd64` + `arm64` cluster across 6 minor Kubernetes versions one minor at a time after an encrypted snapshot, then codified the flow into a rolling (`serial: 1`) server-first Ansible playbook that verifies SHA256 checksums and preserves existing systemd flags.

The result feels like a desktop Software Updater for the entire stack: a daily Telegram summary when updates exist, a single checklist to decide what ships, and zero extra cluster RAM or recurring SaaS cost.

</div>

<div data-lang-only="es">

Desplegar un clúster K3s propio es la parte fácil; mantener cada capa al día sin romper las apps diarias es donde la mayoría de los homelabs se estancan. Los auto-updaters dentro del clúster pelean contra ArgoCD GitOps (cualquier cambio en vivo se revierte por drift), mientras que los tags flotantes (`:latest`) pueden romper un pod en silencio al reiniciarse.

<figure class="gb-diagram" aria-label="Flujo de actualizaciones GitOps: escaneo diario con Renovate en CI, resumen por Telegram y checklist único, PR con changelog y lint en CI, despliegue con ArgoCD en K3s"><div class="gb-diag-bar"><span class="gb-diag-title">FIG.01 · FLUJO DE ACTUALIZACIONES GITOPS</span><span class="gb-diag-badge">APROBACIÓN HUMANA · $0 EXTRA</span></div><div class="gb-diag-stage"><div class="gb-pipe"><div class="gb-node cyan"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/reload.svg)"></span><span>01 · ESCANEO</span></div><p class="gb-node-name">Renovate en CI</p><p class="gb-node-sub">Escaneo diario de YAML K8s, Helm, Terraform y versión de K3s.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node green"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/checkbox.svg)"></span><span>02 · REVISIÓN</span></div><p class="gb-node-name">Telegram + Checklist</p><p class="gb-node-sub">Aviso diario a un único issue con checkboxes; cero spam de PRs.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node purple"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/git-branch.svg)"></span><span>03 · PR + CI</span></div><p class="gb-node-name">Marcar y abrir PR</p><p class="gb-node-sub">Revisión de changelog, diff exacto y lint antes de hacer merge.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node amber"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/cloud.svg)"></span><span>04 · DESPLIEGUE</span></div><p class="gb-node-name">ArgoCD GitOps</p><p class="gb-node-sub">Al hacer merge a main, ArgoCD reconcilia los pods en K3s.</p></div></div><div class="gb-fallback"><span><strong><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/shield.svg)"></span>SO Y CLÚSTER:</strong> parches desatendidos del SO con reinicios escalonados de madrugada y playbook Ansible rolling con SHA256 para K3s.</span><span class="gb-pill">0 MB RAM en clúster</span></div></div><div class="gb-diag-foot"><span><b>CUBRE:</b> imágenes K8s, Helm, Terraform, CI, K3s</span><span><b>CONTROL:</b> PRs solo bajo aprobación</span></div></figure>

## Modelo de mantenimiento en tres capas

- **Capa de SO (automática):** Parches de seguridad desatendidos a diario en todos los nodos con reinicios escalonados en horario nocturno para no bajar varios nodos a la vez.
- **Apps, Helm e IaC (GitOps con aprobación):** Renovate auto-hospedado en GitHub Actions con `dependencyDashboardApproval: true` mantiene un solo issue tipo checklist sin inundar de PRs. Marcar una casilla despierta CI al instante para abrir el PR con release notes y validaciones de lint; al hacer merge, ArgoCD despliega el cambio.
- **Versiones fijadas y migraciones seguras:** Reemplacé tags flotantes por versiones semver explícitas (y digests SHA256 para imágenes que solo publican `:latest`), detectando incompatibilidades de CI en el PR y habilitando migraciones de BD controladas antes del rollout.
- **Capa de clúster (playbook rolling para K3s):** Escalé el clúster híbrido de 3 nodos (`amd64` + `arm64`) a lo largo de 6 versiones menores de Kubernetes una a la vez tras un backup cifrado, y luego codifiqué el proceso en un playbook Ansible rolling (`serial: 1`, control-plane primero) con verificación SHA256 que preserva los flags de systemd.

El resultado funciona como el actualizador de software de un escritorio para todo el stack: un resumen diario en Telegram cuando hay novedades, una única lista para decidir qué entra y cero RAM extra o SaaS de pago.

</div>
