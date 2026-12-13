---
title:
  en: Lab Infra IaC
  es: Lab Infra IaC
tagline:
  en: Personal zero-trust 2-node K3s GitOps cloud, encrypted WebDAV storage, self-hosted quick-capture workflows, and AI-assisted IaC labs.
  es: Nube personal zero-trust en K3s de 2 nodos con GitOps, almacenamiento WebDAV cifrado, flujos de captura rápida y laboratorios IaC asistidos por IA.
year: "2025–2026"
status: active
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
  - en: "Consolidated 100% of daily personal services into a 2-node K3s GitOps cluster on existing prepaid VPSs ($0 extra/mo) with auto-discovered dashboard, visual cluster map, private HTTPS per app, and daily encrypted cloud backups."
    es: "Consolidé el 100% de mis servicios personales diarios en un clúster K3s de 2 nodos con GitOps sobre VPS ya prepagados ($0 extra/mes), con dashboard auto-descubierto, mapa visual del clúster, HTTPS privado por app y backups diarios cifrados en la nube."
  - en: "Shipped a personal quick-capture & metadata pipeline into Zotero (portable, medium-agnostic, no vendor lock-in) running declaratively inside K3s alongside an encrypted 5 TB WebDAV vault."
    es: "Construí un flujo propio de captura rápida y enriquecimiento de metadata hacia Zotero (portable, agnóstico al medio y sin vendor lock-in) corriendo de forma declarativa en K3s junto a una bóveda WebDAV cifrada de 5 TB."
  - en: "Pragmatic cost engineering: keep reusable, spawnable PoC sandboxes (bare-metal Proxmox/pfSense, Nextcloud, and K3s observability/IDS labs) separate from active production — torn down to $0/mo when idle while graduating proven pieces into daily use."
    es: "Ingeniería pragmática de costos: mantengo sandboxes PoC reutilizables y spawnables (bare-metal Proxmox/pfSense, Nextcloud y laboratorios de observabilidad/IDS en K3s) separados de la infraestructura activa — desmontados a $0/mes cuando no se usan mientras gradúo lo probado al uso diario."
architecture:
  - en: "Active personal cloud: Terraform manages Tailscale ACLs (with automated tests), secret containers, and Cloudflare DNS/DNSSEC; Ansible bootstraps the 2-node K3s mesh, syncs secrets from a secret manager (zero credentials in Git/tfstate), and runs daily encrypted SQLite backups; ArgoCD reconciles all workloads (dashboard, visual map, encrypted WebDAV/Filestash, workflows)."
    es: "Nube personal activa: Terraform gestiona ACLs de Tailscale (con tests automáticos), contenedores de secretos y DNS/DNSSEC en Cloudflare; Ansible inicializa el clúster K3s de 2 nodos, sincroniza secretos desde un gestor externo (cero credenciales en Git/tfstate) y corre backups diarios cifrados de SQLite; ArgoCD reconcilia todas las apps (dashboard, mapa visual, WebDAV/Filestash cifrado, flujos)."
  - en: "Spawnable experiments (kept at $0/mo when idle): a prior bare-metal Proxmox/pfSense/Packer/K3s lab and a disposable cloud K3s sandbox exploring Prometheus/Grafana, uptime alerting, and runtime IDS — preserved as self-contained IaC blueprints."
    es: "Experimentos spawnables (en $0/mes cuando están apagados): un laboratorio previo en bare-metal (Proxmox/pfSense/Packer/K3s) y un sandbox desechable en K3s explorando Prometheus/Grafana, alertas de uptime e IDS en runtime — conservados como blueprints IaC autocontenidos."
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

Hands-on personal sandbox evolving from low-level bare-metal virtualization (Proxmox, pfSense, Packer, K3s) to a lean, cost-optimized zero-trust personal cloud — practicing IaC, sysadmin, and AI-assisted engineering (Antigravity, Claude Code, OpenCode).

</div>

<div data-lang-only="es">

Laboratorio personal en evolución: desde virtualización bare-metal de bajo nivel (Proxmox, pfSense, Packer, K3s) hasta una nube personal zero-trust liviana y optimizada en costos — practicando IaC, sysadmin e ingeniería asistida por IA (Antigravity, Claude Code, OpenCode).

</div>
