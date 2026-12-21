---
title:
  en: Lab Infra IaC
  es: Lab Infra IaC
tagline:
  en: Personal zero-trust 3-node hybrid K3s GitOps cloud (VPS + ARM64 edge), encrypted WebDAV storage, self-hosted workflows, and AI-assisted IaC labs.
  es: Nube personal zero-trust en K3s híbrido de 3 nodos (VPS + edge ARM64) con GitOps, almacenamiento WebDAV cifrado, flujos propios y laboratorios IaC asistidos por IA.
year: "2025–2026"
status: active
icon: cloud-server
role:
  en: Personal Lab · IaC, Sysadmin & AI-Assisted Ops
  es: Laboratorio Personal · IaC, Sysadmin y Ops Asistidas por IA
stack:
  - K3s & ArgoCD GitOps
  - Terraform & Ansible
  - Tailscale Mesh & Operator
  - Encrypted WebDAV & Backups
  - Self-Hosted Workflows (Zotero)
  - Cloudflare DNSSEC
impact:
  - en: "Consolidated 100% of daily personal services into a 3-node hybrid K3s GitOps cluster (existing prepaid VPSs + a tainted 5W ARM64 edge worker, $0 extra/mo) with auto-discovered dashboard, visual cluster map, layered observability (edge HTTPS probes, VictoriaMetrics, Alertmanager, Loki & Grafana Alloy), private HTTPS per app, and daily encrypted cloud backups."
    es: "Consolidé el 100% de mis servicios personales diarios en un clúster K3s híbrido de 3 nodos con GitOps (VPS ya prepagados + un worker edge ARM64 de 5W con taint, $0 extra/mes), con dashboard auto-descubierto, mapa visual del clúster, observabilidad por capas (sondas HTTPS en edge, VictoriaMetrics, Alertmanager, Loki y Grafana Alloy), HTTPS privado por app y backups diarios cifrados en la nube."
  - en: "Shipped a personal quick-capture & metadata pipeline into Zotero (portable, medium-agnostic, no vendor lock-in) running declaratively inside K3s alongside an encrypted 5 TB WebDAV vault."
    es: "Construí un flujo propio de captura rápida y enriquecimiento de metadata hacia Zotero (portable, agnóstico al medio y sin vendor lock-in) corriendo de forma declarativa en K3s junto a una bóveda WebDAV cifrada de 5 TB."
  - en: "Pragmatic cost engineering: keep reusable, spawnable PoC sandboxes (bare-metal Proxmox/pfSense, Nextcloud, and K3s labs) separate from active production — torn down to $0/mo when idle while graduating proven pieces into daily use."
    es: "Ingeniería pragmática de costos: mantengo sandboxes PoC reutilizables y spawnables (bare-metal Proxmox/pfSense, Nextcloud y laboratorios K3s) separados de la infraestructura activa — desmontados a $0/mes cuando no se usan mientras gradúo lo probado al uso diario."
architecture:
  - en: "Active personal cloud: Terraform manages Tailscale ACLs and node tags (with automated tests), secret containers, and Cloudflare DNS/DNSSEC; Ansible bootstraps and upgrades the 3-node hybrid K3s mesh (amd64 VPSs + tainted arm64 edge worker), schedules staggered OS security patches and preventive build-cache pruning, syncs secrets from a secret manager (zero credentials in Git/tfstate), and runs daily encrypted SQLite backups with a cluster health pulse; ArgoCD reconciles all workloads (dashboard, visual map, edge HTTPS uptime monitor, VictoriaMetrics + Alertmanager + Loki + Grafana Alloy observability, encrypted WebDAV/Filestash, workflows) while approval-gated Renovate keeps images, Helm charts, and IaC current."
    es: "Nube personal activa: Terraform gestiona ACLs y tags de nodos en Tailscale (con tests automáticos), contenedores de secretos y DNS/DNSSEC en Cloudflare; Ansible inicializa y actualiza el clúster K3s híbrido de 3 nodos (VPS amd64 + worker edge arm64 con taint), programa parches escalonados del SO y limpieza preventiva de caché, sincroniza secretos desde un gestor externo (cero credenciales en Git/tfstate) y corre backups diarios cifrados de SQLite con pulso de salud; ArgoCD reconcilia todas las apps (dashboard, mapa visual, monitor HTTPS en edge, observabilidad con VictoriaMetrics + Alertmanager + Loki + Grafana Alloy, WebDAV/Filestash cifrado, flujos) mientras Renovate con aprobación humana mantiene al día imágenes, charts Helm e IaC."
  - en: "Spawnable experiments (kept at $0/mo when idle): a prior bare-metal Proxmox/pfSense/Packer/K3s lab and a disposable cloud K3s sandbox — preserved as self-contained IaC blueprints after graduating uptime monitoring, runtime IDS, and lightweight observability into daily use."
    es: "Experimentos spawnables (en $0/mes cuando están apagados): un laboratorio previo en bare-metal (Proxmox/pfSense/Packer/K3s) y un sandbox desechable en K3s — conservados como blueprints IaC autocontenidos tras graduar el monitoreo de uptime, IDS en runtime y la observabilidad liviana al uso diario."
world:
  theme: lab
  label: INFRA LAB
basement:
  label: B1F · BARE-METAL
  title:
    en: "B1F · Bare-Metal Lab (2025)"
    es: "B1F · Laboratorio Bare-Metal (2025)"
  stations:
    - id: proxmox
      label: PROXMOX
      title:
        en: "Proxmox VE & pfSense Networking"
        es: "Proxmox VE y Red con pfSense"
      bullets:
        - en: "Dedicated bare-metal server running Proxmox VE with segmented WAN/LAN Linux bridges."
          es: "Servidor dedicado bare-metal con Proxmox VE y puentes Linux segmentados (WAN/LAN)."
        - en: "Virtualized pfSense router/firewall + WireGuard VPN tunnel for private internal LAN access."
          es: "Router/firewall pfSense virtualizado + túnel VPN WireGuard para acceso privado a la LAN interna."
    - id: packer
      label: PACKER+TF
      title:
        en: "Packer Golden Images & Terraform"
        es: "Imágenes Base con Packer y Terraform"
      bullets:
        - en: "Automated Ubuntu golden image templates built with Packer + cloud-init and scoped Proxmox API roles."
          es: "Templates base de Ubuntu automatizados con Packer + cloud-init y roles acotados en la API de Proxmox."
        - en: "Terraform provisioned a 3-VM cluster reproducibly from code — still kept in IaC to spin up anytime."
          es: "Terraform provisionaba un clúster de 3 VMs de forma reproducible — aún conservado en IaC para levantarlo cuando quiera."
    - id: k3s
      label: K3S
      title:
        en: "Automated K3s Cluster (Ansible)"
        es: "Clúster K3s Automatizado (Ansible)"
      bullets:
        - en: "One-command full-stack bootstrap: Ansible installed and configured the K3s Kubernetes cluster and sample workloads."
          es: "Bootstrap completo en un comando: Ansible instalaba y configuraba el clúster Kubernetes K3s y apps de prueba."
        - en: "Retired to optimize personal costs, keeping every IaC module and networking lesson ready for future needs."
          es: "Retirado para optimizar costos personales, conservando cada módulo IaC y el aprendizaje de redes/virtualización."
order: 4
---

<div data-lang-only="en">

<figure class="gb-diagram" aria-label="Lab Infra IaC architecture: IaC and GitOps, 3-node hybrid K3s private mesh, daily apps and edge monitor, encrypted backups, plus spawnable sandboxes"><div class="gb-diag-bar"><span class="gb-diag-title">FIG.01 · PERSONAL INFRA ARCHITECTURE</span><span class="gb-diag-badge">ZERO-TRUST · $0 EXTRA</span></div><div class="gb-diag-stage"><div class="gb-pipe"><div class="gb-node cyan"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/code.svg)"></span><span>01 · IAC &amp; GITOPS</span></div><p class="gb-node-name">Terraform + Ansible</p><p class="gb-node-sub">Tailscale ACLs, DNSSEC, secrets sync &amp; ArgoCD reconciliation.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node green"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/cloud.svg)"></span><span>02 · 3-NODE K3S</span></div><p class="gb-node-name">Hybrid WireGuard mesh</p><p class="gb-node-sub">Prepaid amd64 VPSs + tainted 5W arm64 edge worker; zero public ports.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node purple"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/eye.svg)"></span><span>03 · DAILY APPS</span></div><p class="gb-node-name">Hub, monitor &amp; flows</p><p class="gb-node-sub">Dashboard, cluster map, edge uptime checks, WebDAV &amp; Zotero capture.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node amber"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/lock.svg)"></span><span>04 · DURABILITY</span></div><p class="gb-node-name">Encrypted backups</p><p class="gb-node-sub">5 TB client-side encrypted vault + daily SQLite cloud snapshots.</p></div></div><div class="gb-fallback"><span><strong><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/box.svg)"></span>SPAWNABLE SANDBOXES:</strong> bare-metal Proxmox/pfSense and disposable K3s labs stay as reusable IaC blueprints — torn down when idle.</span><span class="gb-pill">$0/mo idle</span></div></div><div class="gb-diag-foot"><span><b>SECRETS:</b> external secret manager (0 in Git/tfstate)</span><span><b>MODE:</b> lift-and-shift portable</span></div></figure>

Hands-on personal sandbox evolving from low-level bare-metal virtualization (Proxmox, pfSense, Packer, K3s) to a lean, cost-optimized zero-trust personal cloud — practicing IaC, sysadmin, and AI-assisted engineering (Antigravity, Claude Code, OpenCode).

</div>

<div data-lang-only="es">

<figure class="gb-diagram" aria-label="Arquitectura de Lab Infra IaC: IaC y GitOps, clúster K3s híbrido de 3 nodos en red privada, apps diarias y monitor edge, backups cifrados y sandboxes spawnables"><div class="gb-diag-bar"><span class="gb-diag-title">FIG.01 · ARQUITECTURA DEL LAB</span><span class="gb-diag-badge">ZERO-TRUST · $0 EXTRA</span></div><div class="gb-diag-stage"><div class="gb-pipe"><div class="gb-node cyan"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/code.svg)"></span><span>01 · IAC Y GITOPS</span></div><p class="gb-node-name">Terraform + Ansible</p><p class="gb-node-sub">ACLs de Tailscale, DNSSEC, secretos y reconciliación en ArgoCD.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node green"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/cloud.svg)"></span><span>02 · K3S 3 NODOS</span></div><p class="gb-node-name">Mesh híbrido WireGuard</p><p class="gb-node-sub">VPS amd64 prepagados + worker edge arm64 de 5W; cero puertos públicos.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node purple"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/eye.svg)"></span><span>03 · APPS DIARIAS</span></div><p class="gb-node-name">Hub, monitor y flujos</p><p class="gb-node-sub">Dashboard, mapa del clúster, uptime en edge, WebDAV y captura Zotero.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node amber"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/lock.svg)"></span><span>04 · DURABILIDAD</span></div><p class="gb-node-name">Backups cifrados</p><p class="gb-node-sub">Bóveda de 5 TB cifrada en cliente + snapshots diarios de SQLite.</p></div></div><div class="gb-fallback"><span><strong><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/box.svg)"></span>SANDBOXES SPAWNABLES:</strong> laboratorios bare-metal (Proxmox/pfSense) y sandboxes K3s desechables se conservan como blueprints IaC — apagados sin uso.</span><span class="gb-pill">$0/mes inactivos</span></div></div><div class="gb-diag-foot"><span><b>SECRETOS:</b> gestor externo (0 en Git/tfstate)</span><span><b>MODO:</b> portable lift-and-shift</span></div></figure>

Laboratorio personal en evolución: desde virtualización bare-metal de bajo nivel (Proxmox, pfSense, Packer, K3s) hasta una nube personal zero-trust liviana y optimizada en costos — practicando IaC, sysadmin e ingeniería asistida por IA (Antigravity, Claude Code, OpenCode).

</div>
