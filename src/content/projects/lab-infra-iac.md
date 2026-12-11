---
title:
  en: Lab Infra IaC
  es: Lab Infra IaC
tagline:
  en: Personal zero-trust network, encrypted WebDAV storage, self-hosted quick-capture workflows, and AI-assisted IaC labs.
  es: Red personal zero-trust, almacenamiento WebDAV cifrado, flujos propios de captura rápida y laboratorios IaC asistidos por IA.
year: "2025–2026"
status: active
role:
  en: Personal Lab · IaC, Sysadmin & AI-Assisted Ops
  es: Laboratorio Personal · IaC, Sysadmin y Ops Asistidas por IA
stack:
  - Terraform & Ansible
  - Tailscale Mesh & Services
  - Encrypted WebDAV
  - Self-Hosted Workflows (Zotero)
  - Cloudflare DNSSEC
  - Packer & Proxmox (K3s)
impact:
  - en: "Connects all personal devices over a private mesh with built-in VPN, private-only hosting, and an encrypted WebDAV storage layer leveraging low-cost cloud durability."
    es: "Conecta todos mis dispositivos en una red privada con VPN integrada, servicios privados y almacenamiento WebDAV cifrado aprovechando el buen precio y durabilidad de la nube."
  - en: "Shipped a personal quick-capture & metadata pipeline into Zotero (portable, medium-agnostic, no vendor lock-in) at $0 extra cost by reusing existing lab infrastructure."
    es: "Construí un flujo propio de captura rápida y enriquecimiento de metadata hacia Zotero (portable, agnóstico al medio y sin vendor lock-in) a $0 de costo extra aprovechando la infraestructura del lab."
  - en: "Pragmatic cost engineering: built bare-metal (Proxmox + pfSense + K3s), Nextcloud, and temporary K3s GitOps/observability/security sandbox experiments via AI-assisted IaC for hands-on exposure, then tore them down to $0/mo while keeping the code reusable."
    es: "Ingeniería pragmática de costos: monté en IaC (asistido por IA) blueprints de bare-metal (Proxmox + pfSense + K3s), Nextcloud y un sandbox temporal de K3s con GitOps, observabilidad y seguridad para ganar experiencia práctica, y luego los desmonté a $0/mes conservando el código reutilizable."
architecture:
  - en: "Current personal cloud: Terraform versions Tailscale ACLs/Services (with automated tests) and Cloudflare DNS/DNSSEC, while Ansible provisions hosts and private services (encrypted WebDAV + Zotero quick-capture) with zero secrets in git or tfstate."
    es: "Nube personal actual: Terraform versiona ACLs/Servicios de Tailscale (con tests automáticos) y DNS/DNSSEC en Cloudflare, mientras Ansible provisiona hosts y servicios privados (WebDAV cifrado + captura rápida a Zotero) con cero secretos en git ni en el state."
  - en: "Experiments & blueprints (torn down to $0/mo): a prior bare-metal Proxmox/pfSense/Packer/K3s lab and a short-lived AI-assisted K3s sandbox exploring GitOps, observability, and runtime security — kept as reproducible IaC."
    es: "Experimentos y blueprints (desmontados a $0/mes): un laboratorio previo en bare-metal (Proxmox/pfSense/Packer/K3s) y un sandbox temporal en K3s asistido por IA para explorar GitOps, observabilidad y seguridad en runtime — conservados como IaC reproducible."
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
