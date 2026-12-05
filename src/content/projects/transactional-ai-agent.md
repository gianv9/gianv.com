---
title:
  en: Transactional AI Agent (Top-Ups & Bill Payments)
  es: Agente de IA Transaccional (Recargas y Pagos)
tagline:
  en: Multichannel WhatsApp & Telegram AI assistant evolved from an n8n prototype into a portable, local-first architecture where the AI acts strictly through an audited MCP API.
  es: Asistente multicanal (WhatsApp y Telegram) evolucionado de prototipo en n8n a una arquitectura portable y local-first donde la IA solo actúa vía una API controlada por MCP.
year: "2025–2026"
status: delivered
role:
  en: Project Lead, Architect & AI Solutions Builder
  es: Líder de Proyecto, Arquitecto y Constructor de Soluciones IA
stack:
  - AI Orchestrator
  - MCP Server API
  - Docker (Local-First)
  - Terraform & CI/CD
  - Conversational E2E & Simulator
impact:
  - en: "Evolved from a single-prompt n8n prototype into a full code-based platform across 3 environments (portable local Docker stack, develop, and staging) with automated CI/CD."
    es: "Evolucionó de un prototipo en n8n a una plataforma completa en código con 3 ambientes (stack local portable en Docker, develop y staging) y despliegue continuo."
  - en: "Built a payment-gateway simulator and automated conversational tests; handed off at staging after catching critical third-party settlement edge cases before public launch."
    es: "Construí un simulador de pasarela y pruebas conversacionales automatizadas; entregado en staging tras detectar fallas críticas de conciliación de terceros antes del lanzamiento público."
architecture:
  - en: "Conversational AI orchestrator (WhatsApp & Telegram) that can only act through a controlled MCP API enforcing business rules, pre-payment eligibility checks, and async webhooks."
    es: "Orquestador conversacional (WhatsApp y Telegram) que solo actúa a través de una API controlada vía MCP con reglas de negocio, validaciones previas al cobro y webhooks asíncronos."
  - en: "Strict user isolation (the API validates conversation identity on every call — the LLM never chooses which user it acts on) and local-first Docker portability for on-premise or cloud deployment."
    es: "Aislamiento estricto entre usuarios (la API valida la identidad en cada llamada; el LLM nunca elige sobre qué usuario opera) y diseño local-first en Docker para despliegue on-premise o cloud."
world:
  theme: tower
  label: PAY AGENT
order: 2
---

<div data-lang-only="en">

A real-world architecture evolution: graduating from low-code prototyping to a controlled, auditable, portable AI-agent platform handed off in staging ready for production integration.

</div>

<div data-lang-only="es">

Una evolución real de arquitectura: pasar de un prototipo low-code a una plataforma de agentes de IA controlada, auditable y portable, entregada en staging lista para integración en producción.

</div>
