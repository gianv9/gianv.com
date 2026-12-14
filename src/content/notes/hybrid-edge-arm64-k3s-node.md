---
title:
  en: Adding a low-power ARM64 edge worker to a cloud K3s cluster
  es: Sumando un worker edge ARM64 de bajo consumo a un clúster K3s en la nube
summary:
  en: Extending a zero-trust cloud K3s cluster with a 5W battery-backed Raspberry Pi — enabling independent uptime monitoring, mixed amd64/arm64 scheduling, and strict ACL isolation at $0 extra.
  es: Extendiendo un clúster K3s zero-trust en la nube con una Raspberry Pi de 5W respaldada por batería — monitoreo de uptime independiente, scheduling mixto amd64/arm64 y aislamiento estricto por ACLs a $0 extra.
date: 2026-12-14
icon: cpu
project: lab-infra-iac
showcase: stack
tags:
  - kubernetes
  - edge
  - arm64
  - zero-trust
  - iac
---

<div data-lang-only="en">

Running all personal services on cloud VPSs leaves one blind spot: if the cloud host or network has an outage, any health monitor running inside it goes down too. I added an idle 5W Raspberry Pi (ARM64, 1 GB RAM, backed by a mini DC battery) as an isolated edge worker in my K3s mesh.

<figure class="gb-diagram" aria-label="Hybrid cloud-to-edge K3s pattern: battery-backed ARM64 node, zero-trust mesh ACLs, tainted worker scheduling, independent uptime monitor"><div class="gb-diag-bar"><span class="gb-diag-title">FIG.01 · HYBRID CLOUD + ARM64 EDGE</span><span class="gb-diag-badge">AMD64 + ARM64 · $0 EXTRA</span></div><div class="gb-diag-stage"><div class="gb-pipe"><div class="gb-node cyan"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/cpu.svg)"></span><span>01 · EDGE NODE</span></div><p class="gb-node-name">5W ARM64 board</p><p class="gb-node-sub">Headless OS, DC battery backup, SD wear cap &amp; memory cgroups.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node green"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/shield.svg)"></span><span>02 · ACL ISOLATION</span></div><p class="gb-node-name">Dedicated edge tag</p><p class="gb-node-sub">Terraform-tested WireGuard ACLs; only required cluster ports open.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node purple"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/sliders.svg)"></span><span>03 · TAINTED WORKER</span></div><p class="gb-node-name">Mixed-arch safety</p><p class="gb-node-sub">NoSchedule taint + labels keep heavy or amd64 pods off the 1 GB node.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node amber"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/eye.svg)"></span><span>04 · EDGE MONITOR</span></div><p class="gb-node-name">Independent checks</p><p class="gb-node-sub">Lightweight Go uptime monitor (~25 MB RAM) deployed via GitOps.</p></div></div><div class="gb-fallback"><span><strong><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/zap.svg)"></span>FAULT ISOLATION:</strong> worker-only role means edge power or link drops never affect cloud control-plane availability.</span><span class="gb-pill">zero-blast-radius</span></div></div><div class="gb-diag-foot"><span><b>PROVISIONING:</b> Terraform ACLs + Ansible baseline</span><span><b>DEPLOY:</b> ArgoCD GitOps</span></div></figure>

## Key design decisions

- **Least-privilege perimeter via IaC:** Gave the edge node its own mesh tag in Terraform with automated ACL tests — cloud servers can only reach minimal cluster/management ports, and the edge node cannot SSH into cloud servers.
- **Safe mixed-architecture (`amd64` + `arm64`) scheduling:** Parameterized the Ansible worker-join playbook with per-host taints (`NoSchedule`) and labels, so only explicitly pinned, lightweight ARM64 workloads can schedule onto the 1 GB RAM board.
- **Hardware-aware host baseline:** Automated an idempotent Ansible playbook for the board — persistent IP forwarding, UDP GRO tuning, a strict `journald` disk cap to reduce microSD wear, firewall defaults, and memory cgroups for Kubernetes.
- **Independent uptime vantage point:** Graduated a lightweight (~25 MB RAM) native ARM64 Go uptime monitor via ArgoCD GitOps, probing cloud services from an independent network and power source.

Total added monthly cost: **$0** — turning spare hardware into an isolated edge vantage point and hands-on hybrid Kubernetes practice without adding operational noise to the core cluster.

</div>

<div data-lang-only="es">

Correr todos los servicios personales en VPS cloud deja un punto ciego: si el proveedor o la red fallan, cualquier monitor de salud que viva ahí dentro también cae. Sumé una Raspberry Pi de 5W que tenía guardada (ARM64, 1 GB de RAM, respaldada por una mini batería DC) como worker edge aislado dentro de mi clúster K3s.

<figure class="gb-diagram" aria-label="Patrón híbrido K3s cloud + edge: nodo ARM64 con batería, ACLs zero-trust, worker con taint y monitor de uptime independiente"><div class="gb-diag-bar"><span class="gb-diag-title">FIG.01 · K3S HÍBRIDO CLOUD + EDGE ARM64</span><span class="gb-diag-badge">AMD64 + ARM64 · $0 EXTRA</span></div><div class="gb-diag-stage"><div class="gb-pipe"><div class="gb-node cyan"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/cpu.svg)"></span><span>01 · NODO EDGE</span></div><p class="gb-node-name">Placa ARM64 de 5W</p><p class="gb-node-sub">SO headless, respaldo DC, límite de logs en SD y cgroups de memoria.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node green"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/shield.svg)"></span><span>02 · AISLAMIENTO</span></div><p class="gb-node-name">Tag edge dedicado</p><p class="gb-node-sub">ACLs WireGuard testeadas en Terraform; solo puertos mínimos del clúster.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node purple"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/sliders.svg)"></span><span>03 · WORKER TAINT</span></div><p class="gb-node-name">Seguridad multi-arch</p><p class="gb-node-sub">Taint NoSchedule + labels evitan pods pesados o amd64 en 1 GB de RAM.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node amber"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/eye.svg)"></span><span>04 · MONITOR EDGE</span></div><p class="gb-node-name">Chequeos externos</p><p class="gb-node-sub">Monitor de uptime en Go (~25 MB RAM) desplegado por GitOps.</p></div></div><div class="gb-fallback"><span><strong><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/zap.svg)"></span>AISLAMIENTO DE FALLOS:</strong> al ser solo worker, una caída eléctrica o de red en el edge nunca afecta el control-plane cloud.</span><span class="gb-pill">radio de impacto cero</span></div></div><div class="gb-diag-foot"><span><b>PROVISIÓN:</b> ACLs en Terraform + baseline Ansible</span><span><b>DESPLIEGUE:</b> ArgoCD GitOps</span></div></figure>

## Decisiones clave de diseño

- **Perímetro de mínimo privilegio como código:** Creé un tag dedicado para el nodo edge en Terraform con tests automáticos de ACL — los servidores cloud solo alcanzan los puertos mínimos del clúster/gestión y el nodo edge tiene bloqueado SSH hacia los servidores cloud.
- **Scheduling seguro multi-arquitectura (`amd64` + `arm64`):** Parametricé el playbook Ansible de unión de workers con taints (`NoSchedule`) y labels por nodo, garantizando que solo cargas ligeras `arm64` explícitamente toleradas aterricen en la placa de 1 GB de RAM.
- **Baseline adaptado al hardware:** Playbook Ansible idempotente para la placa — IP forwarding persistente, ajuste de UDP GRO, tope de disco en `journald` para cuidar la microSD, firewall por defecto y cgroups de memoria para Kubernetes.
- **Punto de vista independiente de uptime:** Gradué un monitor de uptime nativo ARM64 en Go (~25 MB RAM) vía ArgoCD GitOps para vigilar los servicios cloud desde una red y alimentación independientes.

Costo mensual adicional: **$0** — reutilizando hardware propio para ganar observabilidad independiente y práctica real en Kubernetes híbrido cloud + edge sin añadir ruido operativo al núcleo del clúster.

</div>
