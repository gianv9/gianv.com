---
title:
  en: Personal Finance Pipeline
  es: Pipeline de Finanzas Personales
tagline:
  en: Live personal lab experiment turning bank alert emails and quick Telegram captures into structured ledger entries — using an isolated Airlock mailbox, zero-port long-polling, and a hardened K3s Python sidecar.
  es: Experimento activo en mi lab personal que convierte correos bancarios y capturas rápidas en Telegram en registros estructurados — usando un buzón Airlock aislado, long-polling sin puertos públicos y un sidecar Python endurecido en K3s.
year: "2026"
status: active
icon: receipt
role:
  en: Solo Personal Experiment · Architecture, Automation & Privacy
  es: Experimento Personal · Arquitectura, Automatización y Privacidad
stack:
  - Airlock Email Pattern
  - K3s Sidecar (Python · 264 pytest)
  - n8n Orchestrator
  - Telegram Long-Polling (0 Ports)
  - Multimodal LLM (Strict ZDR)
  - Lunch Money API v2 Adapter
impact:
  - en: "Flipped personal finance tracking from a chore into a system working for me: on my first real street test after swiping my card 3 times, all 3 Telegram notifications arrived while walking out of the store and were categorized with notes in seconds."
    es: "Cambió el seguimiento de finanzas personales de una carga a un sistema que trabaja para mí: en las primeras pruebas reales en calle, tras pasar la tarjeta 3 veces, llegaron las 3 notificaciones a Telegram saliendo del comercio y ajusté categorías y notas en segundos."
  - en: "Turned inbox noise into structured signal without scraping banks or exposing credentials — combining automated email ingestion (0 LLM calls), multimodal Telegram capture (text/voice/photo), and a nightly past-present-future /resumen pulse."
    es: "Convirtió el ruido de la bandeja en gasolina del sistema sin hacer scraping bancario ni exponer credenciales — combinando ingesta automática de correos (0 LLM), captura multimodal en Telegram (texto/voz/foto) y un pulso nocturno /resumen de pasado, presente y futuro."
  - en: "Early, honest experiment still proving itself in daily use — yet on day one someone close with a pile of paper receipts saw it and asked if they could feed theirs in too, sparking a long-term architectural question without rushing ahead."
    es: "Experimento reciente y honesto aún por madurar en el uso diario — pero el mismo día que arrancó, alguien cercano con una pila de facturas lo vio y preguntó cómo tenerlo, abriendo una pregunta de arquitectura a futuro sin sobre-prometer."
architecture:
  - en: "Airlock mailbox pattern: instead of fragile RPA/scraping bots that risk account lockouts or hold bank credentials, an isolated forwarding inbox receives only filtered transaction alerts (excluding OTPs/security codes). Even if exposed, it never grants access to banks or personal email."
    es: "Patrón Airlock (esclusa de aire): en lugar de bots/RPA frágiles que arriesgan bloqueos o exponen credenciales bancarias, un buzón aislado recibe solo alertas filtradas de movimientos (excluyendo OTPs/seguridad). Aunque se expusiera, jamás da acceso a bancos ni al correo personal."
  - en: "Zero-port outbound long-polling + companion K3s sidecar: a non-root, read-only Python container (264 pytest unit tests) runs beside n8n inside a private VPN/K3s namespace, maintaining outbound Telegram getUpdates() with webhook-like speed, Zero Data Retention (ZDR) multimodal extraction, and a decoupled ledger adapter (Lunch Money API v2 today, swappable later)."
    es: "Long-polling saliente sin puertos públicos + pod acompañante en K3s: un contenedor Python non-root con filesystem solo-lectura (264 tests en pytest) corre junto a n8n en un namespace privado tras VPN, manteniendo getUpdates() saliente hacia Telegram casi en tiempo real, extracción multimodal con política Zero Data Retention (ZDR) y un adaptador de ledger desacoplado (hoy Lunch Money API v2, intercambiable a futuro)."
world:
  theme: airlock
  label: FIN.PIPE
order: 5
---

<div data-lang-only="en">

Separate from [Finanzen](/projects/finanzen) (the Google Play Android app I co-founded with a 4-person team), this is a **solo, active personal experiment** running on my own K3s lab. I have high hopes for it, and the first street tests have been genuinely promising — now comes the real test: seeing how it holds up over continuous daily use.

## The shift in the real world

Before building this, tracking personal finances always felt like **carrying the responsibility of maintaining yet another system** — stuffing paper receipts into pockets, opening apps or spreadsheets at home, and reconciling against bank statements later.

On the first real run out in the wild, that feeling inverted completely. Walking out of a store after three card swipes, all three alerts landed in Telegram as I walked down the street, and tweaking categories and notes took seconds. It felt like a system finally working *for* me instead of demanding maintenance.

> "Finally bank emails are good for something other than giving me anxiety and filling my inbox — I turned an annoyance into the fuel for my system."

With so many fancy APIs and webhooks around, it is easy to underestimate how reliable plain email becomes when paired with disciplined filters and forwarding.

## Key engineering takeaways

- **Airlock over scraping:** In environments without open banking APIs for individuals, scraping/RPA bots are brittle, risk account lockouts, and force you to hand over banking credentials. An isolated Airlock inbox accepts only forwarded transaction notices (stripping OTPs and security alerts) as a containment chamber into the pipeline.
- **Zero-port real-time responsiveness:** Running outbound HTTP long-polling (`getUpdates`) from behind a private VPN behaves almost like a real-time webhook while exposing **0 public ports** to the Internet — and inherits Telegram's native offline queue for free whenever mobile signal drops on the street.
- **Companion sidecar discipline:** `n8n` stays focused on visual orchestration and interactive Telegram menus, delegating heavy lifting to a custom Python sidecar container (non-root, read-only root filesystem, **264 pytest unit tests**) covering deterministic regex parsers (0 LLM calls for bank emails), ZDR multimodal extraction, and a swappable ledger adapter.
- **Past, present, future pulse:** Running `/resumen` (or waiting for the automatic nightly pulse) surfaces today's spending, month-to-date totals, and upcoming recurring charges in one glance.

## Unexpected validation, limits & next steps

On the very first day it came alive, someone close who had a stack of accumulated receipts saw it in action and asked: *"How can I get that? Can I send it all these receipts so it organizes them in Lunch Money?"* (which already works today by snapping receipts one by one and adjusting them in Telegram). While I designed this 100% for my personal lab, that moment raised an interesting future question: offering something like this to others would require a radically different architecture (multi-tenancy, strict isolation, onboarding) — intentionally left undesigned until it proves itself in my own routine first.

- **Honest limits:** The system is not infallible. Ideally banks would offer secure APIs or webhooks for individuals; if a bank fails to send an alert email, that transaction will not enter automatically.
- **Three-layer defense (A / B / C):** **Layer A** covers automated real-time bank alert emails; **Layer B** handles fast manual street capture via text, voice, or receipt photo in Telegram; **Layer C** (next stage, not yet tested in this flow) adds monthly bank statement import and reconciliation to catch anything missed.

</div>

<div data-lang-only="es">

A diferencia de [Finanzen](/projects/finanzen) (la app Android en Google Play que cofundé con un equipo de 4 personas), este es un **experimento personal activo** corriendo en mi propio lab K3s. Le tengo fe y las primeras impresiones en calle han sido muy prometedoras — ahora toca ver cómo madura con el uso continuo.

## El cambio en la calle (antes vs. ahora)

Antes, llevar finanzas personales siempre se sentía como **tener sobre los hombros la responsabilidad de mantener otro sistema más**: guardar facturas físicas, abrir apps o Excel al llegar a casa y cruzar movimientos contra el banco.

En las primeras pruebas reales se sintió justo al revés — como **un sistema que te está ayudando a ti**. Al salir de un comercio tras pasar la tarjeta tres veces, llegaron las tres notificaciones a Telegram caminando por la calle y en segundos quedaron ajustadas categorías y notas sin fricción.

> "Por fin los correos bancarios sirven de algo más que para darme ansiedad y llenarme la bandeja — convertí una molestia en la gasolina de mi sistema."

Con tantas APIs y webhooks llamativos alrededor, suele subestimarse lo simple y efectivo que resulta el correo tradicional cuando se combina con buenos filtros y reenvío.

## Aprendizajes técnicos clave

- **Patrón Airlock frente al scraping:** En entornos sin APIs bancarias abiertas para personas naturales, usar bots/RPA frágiles arriesga bloqueos de cuentas y expone credenciales bancarias. Un buzón Airlock aislado recibe únicamente notificaciones filtradas de movimientos (excluyendo OTPs y alertas de seguridad) y actúa como cámara intermedia hacia el pipeline.
- **Tiempo real con 0 puertos públicos:** Descubrir que un servicio tras una VPN privada puede mantener conexiones salientes de HTTP long-polling (`getUpdates`) hacia Telegram y responder casi como un webhook sin abrir ningún puerto a Internet — heredando además la cola offline nativa de Telegram cuando no hay señal en la calle.
- **Pod acompañante / Sidecar en Kubernetes:** `n8n` se queda con la orquestación visual y las tarjetas interactivas en Telegram, delegando el trabajo crítico a una API Python propia en el mismo namespace privado (contenedor non-root, filesystem solo-lectura, **264 tests unitarios en pytest**) que encapsula parsers deterministas (0 LLM para correos bancarios), extracción multimodal con política Zero Data Retention (ZDR) y un adaptador de ledger desacoplado (hoy Lunch Money API v2, intercambiable a futuro).
- **Pulso "pasado, presente y futuro":** El comando `/resumen` (y el pulso nocturno automático) entrega de un vistazo lo gastado hoy, lo acumulado del mes y los próximos cobros recurrentes.

## Validación inesperada, límites y siguientes pasos

El mismo día que empezó a funcionar, alguien cercano con una pila de facturas acumuladas lo vio y preguntó: *"¿Cómo puedo tener eso? ¿Le puedo pasar todas estas facturas para que me las organice en Lunch Money?"* (algo que hoy ya funcionaría enviando foto una a una y editando en Telegram). Aunque este sistema fue diseñado 100% para mi lab personal, ese interés dejó una pregunta abierta a futuro: si algún día decidiera ofrecerlo a terceros —de forma puntual o comercial—, la arquitectura tendría que evolucionar de forma drástica (multi-tenancy, aislamiento, onboarding), algo que prefiero no diseñar todavía porque primero toca validarlo conmigo mismo.

- **Límites honestos:** No es infalible. Lo ideal sería que los bancos ofrecieran APIs o webhooks seguros para personas naturales; si un banco falla en enviar un correo, esa transacción no entra automáticamente.
- **Defensa en tres capas (A / B / C):** **Capa A** para correos bancarios automáticos en tiempo real; **Capa B** para captura manual rápida por texto, voz o foto en Telegram; y **Capa C** (próxima etapa, aún no probada en este flujo) para carga y reconciliación de extractos bancarios mensuales.

</div>
