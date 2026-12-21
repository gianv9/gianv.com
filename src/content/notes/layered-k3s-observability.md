---
title:
  en: Closing observability blind spots in a hybrid K3s lab
  es: Cerrando puntos ciegos de observabilidad en un lab K3s híbrido
summary:
  en: How a silent mesh-ACL outage and 95% disk usage exposed four monitoring blind spots — and the lean 2026 observability stack (edge HTTPS probes, VictoriaMetrics, Alertmanager, Loki, and Grafana Alloy) that fixed them.
  es: Cómo una caída silenciosa por ACL en el mesh y un disco al 95% expusieron cuatro puntos ciegos — y el stack liviano 2026 (sondas HTTPS desde edge, VictoriaMetrics, Alertmanager, Loki y Grafana Alloy) que los cerró.
date: 2026-12-21
icon: eye
project: lab-infra-iac
showcase: stack
tags:
  - kubernetes
  - observability
  - victoriametrics
  - loki
  - grafana-alloy
  - gitops
---

<div data-lang-only="en">

A real incident is the fastest audit of any monitoring setup. When a worker node lost its mesh tag after a 180-day key re-authentication while the control plane crept to 95% disk usage from stale build cache, multiple daily apps timed out — yet internal service checks and the cluster dashboard stayed green.

<figure class="gb-diagram" aria-label="Layered K3s observability: real HTTPS probes from the ARM64 edge node, VictoriaMetrics and Loki fed by Grafana Alloy, Alertmanager grouping and inhibition to Telegram, plus daily backup health pulse"><div class="gb-diag-bar"><span class="gb-diag-title">FIG.01 · LAYERED K3S OBSERVABILITY</span><span class="gb-diag-badge">LOW-FOOTPRINT · 2026 STACK</span></div><div class="gb-diag-stage"><div class="gb-pipe"><div class="gb-node cyan"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/globe.svg)"></span><span>01 · EDGE PROBES</span></div><p class="gb-node-name">Real HTTPS checks</p><p class="gb-node-sub">Edge uptime monitor tests private TLS endpoints end-to-end + 12h reminders.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node green"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/database.svg)"></span><span>02 · METRICS &amp; LOGS</span></div><p class="gb-node-name">VictoriaMetrics + Loki</p><p class="gb-node-sub">14d TSDB &amp; logs on control plane; Grafana Alloy on VPSs, node_exporter on edge.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node purple"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/zap.svg)"></span><span>03 · SMART ALERTS</span></div><p class="gb-node-name">Alertmanager → Bot</p><p class="gb-node-sub">Grouped by node/namespace, root-cause inhibition &amp; noisy K8s rules filtered.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node amber"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/shield.svg)"></span><span>04 · HYGIENE</span></div><p class="gb-node-name">Daily pulse &amp; prune</p><p class="gb-node-sub">1-line node/disk/tag summary in daily backup + weekly build-cache prune.</p></div></div><div class="gb-fallback"><span><strong><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/lock.svg)"></span>ZERO-TRUST &amp; BUDGETED:</strong> Grafana runs behind private mesh ACLs with read-only anonymous access and external-secret admin credentials; the 1 GB ARM64 edge worker skips log shipping to protect RAM and SD wear.</span><span class="gb-pill">14d retention</span></div></div><div class="gb-diag-foot"><span><b>REPLACES:</b> legacy Promtail (EOL) via Alloy</span><span><b>DELIVERY:</b> ArgoCD GitOps + Ansible</span></div></figure>

## Four blind spots fixed

- **Probe what users actually hit:** Switched the home-edge uptime monitor from internal cluster DNS probes to real private HTTPS endpoints over the mesh (validating DNS, WireGuard routing, TLS termination, and ingress proxies) and added 12-hour alert reminders so active outages never go silent after the first ping.
- **Lean 2026 metrics + logs stack:** Graduated observability from a disposable sandbox into ArgoCD using `victoria-metrics-k8s-stack` (`VMSingle`, `vmalert`, `Alertmanager`, `Grafana`) paired with `Loki` and `Grafana Alloy` (replacing EOL Promtail). Pinning stateful backends to the control-plane VPS ensures alerts still fire if a worker drops, while the 1 GB ARM64 edge node runs only `node_exporter` (~20 MiB RAM).
- **Signal over noise in Telegram:** Configured Alertmanager with curated K8s/node rules, node/namespace grouping, inhibition (`NodeNotReady` silences child pod noise), and a 12-hour repeat interval — plus a single-line cluster, disk, and mesh-tag health pulse appended to the existing daily encrypted backup message.
- **Preventive IaC guardrails:** Pinned worker mesh tags declaratively in Terraform (disabling 180-day key expiry drift) and added a weekly Ansible systemd timer to prune stale container build cache before disk pressure can build up.

The takeaway: internal green checks can hide broken user paths. Combining independent edge probes, low-overhead metrics and logs, and declarative guardrails closes the gap between symptom and root cause in minutes instead of days.

</div>

<div data-lang-only="es">

Un incidente real es la auditoría más rápida para cualquier sistema de monitoreo. Cuando un nodo worker perdió su tag en el mesh tras re-autenticar una clave de 180 días mientras el control plane llegaba al 95% de disco por caché de builds, varias apps diarias dejaron de responder — pero las sondas internas y el dashboard del clúster seguían en verde.

<figure class="gb-diagram" aria-label="Observabilidad K3s por capas: sondas HTTPS reales desde el nodo edge ARM64, VictoriaMetrics y Loki alimentados por Grafana Alloy, Alertmanager con agrupación e inhibición hacia Telegram, más pulso diario en el backup"><div class="gb-diag-bar"><span class="gb-diag-title">FIG.01 · OBSERVABILIDAD K3S POR CAPAS</span><span class="gb-diag-badge">BAJO CONSUMO · STACK 2026</span></div><div class="gb-diag-stage"><div class="gb-pipe"><div class="gb-node cyan"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/globe.svg)"></span><span>01 · SONDAS EDGE</span></div><p class="gb-node-name">HTTPS real de usuario</p><p class="gb-node-sub">Monitor en nodo edge prueba endpoints TLS privados + recordatorio cada 12h.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node green"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/database.svg)"></span><span>02 · MÉTRICAS Y LOGS</span></div><p class="gb-node-name">VictoriaMetrics + Loki</p><p class="gb-node-sub">Retención 14d en control plane; Grafana Alloy en VPS y solo node_exporter en edge.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node purple"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/zap.svg)"></span><span>03 · ALERTAS</span></div><p class="gb-node-name">Alertmanager → Bot</p><p class="gb-node-sub">Agrupación por nodo/namespace, inhibición de causa raíz y filtro de ruido K8s.</p></div><div class="gb-arrow" aria-hidden="true"><span>▶</span></div><div class="gb-node amber"><div class="gb-node-tag"><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/shield.svg)"></span><span>04 · HIGIENE</span></div><p class="gb-node-name">Pulso diario y prune</p><p class="gb-node-sub">Resumen de 1 línea (nodos/disco/tags) en el backup diario + limpieza semanal de caché.</p></div></div><div class="gb-fallback"><span><strong><span class="px-icon" aria-hidden="true" style="--icon:url(/icons/pixel/lock.svg)"></span>ZERO-TRUST Y ACOTADO:</strong> Grafana corre tras ACLs privadas con lectura anónima y admin en gestor externo; el nodo ARM64 de 1 GB omite el envío de logs para cuidar RAM y tarjeta SD.</span><span class="gb-pill">14d retención</span></div></div><div class="gb-diag-foot"><span><b>REEMPLAZA:</b> Promtail (EOL) con Alloy</span><span><b>ENTREGA:</b> ArgoCD GitOps + Ansible</span></div></figure>

## Cuatro puntos ciegos cerrados

- **Probar el camino real del usuario:** Cambié las sondas del monitor en el nodo edge de DNS interno a los endpoints HTTPS privados reales sobre el mesh (validando DNS, túnel WireGuard, TLS y proxies de ingress) y activé recordatorios cada 12 horas para que una caída activa no quede en silencio tras el primer aviso.
- **Stack 2026 liviano de métricas y logs:** Gradué la observabilidad desde el sandbox hacia ArgoCD con `victoria-metrics-k8s-stack` (`VMSingle`, `vmalert`, `Alertmanager`, `Grafana`) junto a `Loki` y `Grafana Alloy` (reemplazo moderno de Promtail EOL). Fijar los backends en el control plane asegura que las alertas sigan saliendo si cae un worker, mientras el nodo ARM64 de 1 GB solo corre `node_exporter` (~20 MiB de RAM).
- **Señal sobre ruido en Telegram:** Configuré Alertmanager con reglas curadas de K8s/nodos, agrupación por nodo y namespace, inhibición (`NodeNotReady` silencia el ruido de pods hijos) y repetición cada 12 horas — sumando además un pulso diario de 1 línea (nodos, disco y tags del mesh) dentro del mensaje del backup cifrado.
- **Guardrails preventivos en IaC:** Fijé los tags de nodos de forma declarativa en Terraform (eliminando expiraciones de 180 días por re-autenticación) y agregué un timer semanal en Ansible para podar caché viejo de builds antes de volver a presionar el disco.

La lección: los checks internos en verde pueden ocultar rutas rotas para el usuario. Combinar sondas externas desde el edge, métricas/logs livianos y prevención declarativa reduce el diagnóstico de días a minutos.

</div>
