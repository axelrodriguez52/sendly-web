# Sendly — App Web (réplica iOS/Android)

🌐 **Web en vivo:** https://axelrodriguez52.github.io/sendly-web/

Réplica web de la app Android **Sendly** (`com.vitaliatec.sendly` v1.13.1), ejecutada
como **app web a pantalla completa** en iOS y Android. Construida mediante ingeniería
inversa del APK (jadx + apktool + hermes-dec).

## Cómo usarla en tu iPhone

1. Abre la URL en **Safari**.
2. Toca **Compartir** (cuadro con flecha) → **Añadir a pantalla de inicio**.
3. Se abre como app, sin barra de Safari, con icono propio y pantalla completa.

> También funciona en Chrome/Edge (Android y escritorio) como PWA.

## Qué incluye

- 5 pestañas: Programados, Calendario, Auto-respuesta, Plantillas, Ajustes.
- Compositor de mensajes con destinatarios, repetición, reintentos, seguimiento y prioridad.
- Historial, Estadísticas y Modo campaña.
- Temas claro/oscuro con los tokens de color exactos extraídos del bytecode.
- Motor de envío **simulado** con límites anti-bloqueo (la automatización real de
  WhatsApp usa servicios nativos de Android: servicio de accesibilidad y listener de
  notificaciones, que no existen en un navegador).
- Todo local: datos en `localStorage`, respaldo/exportación en JSON.

## Archivos

| Archivo | Descripción |
|---|---|
| `index.html` | Aplicación completa (un solo archivo, sin dependencias) |
| `apple-touch-icon.png` | Icono 180×180 para pantalla de inicio |

Dato técnico: los textos, paleta, radii, logo vectorial y modelo de datos provienen de
la descompilación del bundle Hermes (544.609 líneas) y de las fuentes Java.

---
Réplica con fines de estudio. «Sendly automatiza WhatsApp en tu propio teléfono.
Automatizar WhatsApp puede ir contra sus términos de servicio; úsalo de forma
responsable y solo con tu cuenta.»
