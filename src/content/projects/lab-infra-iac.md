---
title:
  en: Lab Infra IaC
  es: Lab Infra IaC
tagline:
  en: Personal zero-trust network, encrypted WebDAV storage, and IaC labs (from bare-metal Proxmox + K3s to a low-cost, lift-and-shift personal cloud).
  es: Red personal zero-trust, almacenamiento WebDAV cifrado y laboratorios IaC (desde bare-metal con Proxmox + K3s hasta una nube personal económica y portable).
year: "2025–2026"
status: active
role:
  en: Personal Lab · IaC, Sysadmin & AI-Assisted Ops
  es: Laboratorio Personal · IaC, Sysadmin y Ops Asistidas por IA
stack:
  - Terraform & Ansible
  - Packer & Proxmox (K3s)
  - pfSense & WireGuard
  - Tailscale Mesh & VPN
  - Encrypted WebDAV
  - Cloudflare DNSSEC
impact:
  - en: "Connects all personal devices over a private mesh with built-in VPN, private-only hosting, and an encrypted WebDAV storage layer leveraging low-cost cloud durability."
    es: "Conecta todos mis dispositivos en una red privada con VPN integrada, servicios privados y almacenamiento WebDAV cifrado aprovechando el buen precio y durabilidad de la nube."
  - en: "Pragmatic cost engineering: built full bare-metal (Proxmox + pfSense + K3s) and Nextcloud + backup IaC blueprints, then transitioned to a far cheaper, lower-maintenance setup while keeping all IaC reusable."
    es: "Ingeniería pragmática de costos: monté blueprints completos en bare-metal (Proxmox + pfSense + K3s) y de Nextcloud + backups en IaC, y luego migré a una arquitectura mucho más económica conservando todo el IaC reutilizable."
architecture:
  - en: "Current personal cloud: Terraform versions Tailscale ACL policies (with automated tests) and Cloudflare DNS/DNSSEC, while Ansible handles host provisioning — enabling real lift-and-shift with zero secrets in git."
    es: "Nube personal actual: Terraform versiona las políticas ACL de Tailscale (con tests automáticos) y DNS/DNSSEC en Cloudflare, y Ansible provisiona hosts — habilitando lift-and-shift real con cero secretos en git."
  - en: "Prior bare-metal lab (reproducible IaC): dedicated server running Proxmox VE, pfSense + WireGuard VPN, Packer + cloud-init Ubuntu golden images, Terraform VM provisioning, and automated K3s cluster deployment via Ansible."
    es: "Laboratorio bare-metal previo (IaC reproducible): servidor dedicado con Proxmox VE, pfSense + WireGuard VPN, imágenes base con Packer + cloud-init, provisión de VMs con Terraform y clúster K3s automatizado con Ansible."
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
