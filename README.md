# Sendly — App Web (réplica iOS/Android)

🌐 **Web en vivo:** https://axelrodriguez52.github.io/sendly-web/

Réplica web de la app Android **Sendly** (`com.vitaliatec.sendly` v1.13.1), ejecutada
como **app web a pantalla completa** en iOS y Android. Construida mediante ingeniería
inversa del APK (jadx + apktool + hermes-dec).

## Cómo usarla en tu iPhone

1. Abre la URL en **Safari**.
2. Toca **Compartir** (cuadro con flecha) → **Añadir a pantalla de inicio**.
3. Se abre como app, sin barra de Safari, con icono propio y pantalla completa.
4. (Opcional) Para **avisos push**: entra en **Ajustes → Avisos push (iPhone)**, crea un
   [token de GitHub fine-grained](https://github.com/settings/tokens?type=beta)
   (repo `sendly-web`, *Contents: Read and write*), pégalo en el campo PAT, toca
   **Activar avisos push** y después **Sincronizar avisos ahora**. A partir de ahí,
   cada envío programado te dispara un aviso a la hora exacta (cada 5 min GitHub
   Actions revisa la cola). Los avisos caducan con el tiempo: si dejan de llegar,
   vuelve a tocar «Activar avisos push».

> También funciona en Chrome/Edge (Android y escritorio) como PWA.

## Qué incluye

- 5 pestañas: Programados, Calendario, Auto-respuesta, Plantillas, Ajustes.
- Compositor de mensajes con destinatarios, repetición, reintentos, seguimiento y prioridad.
  **Elegir contactos**: en Android/Chrome se abre la agenda real del teléfono (Contact
  Picker API — los mismos contactos que ves en WhatsApp); en iOS, agenda propia de la app
  con alta manual e **importación por pegado/CSV** (WhatsApp no expone su agenda a webs).
- Historial, Estadísticas y Modo campaña.
- **Avisos push en iPhone**: la app te notifica a la hora exacta de cada envío (incluso
  con la app cerrada) mediante Web Push + GitHub Actions como servidor gratuito, y al
  tocar el aviso se abre Sendly con el mensaje listo para enviar con un toque a WhatsApp.
  Se activa en **Ajustes → Avisos push (iPhone)**.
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
| `sw.js` | Service Worker que muestra los avisos push |
| `.github/workflows/notify.yml` | GitHub Actions: revisa la cola cada 5 min y envía los avisos |
| `scripts/notify.js` | Envío real de Web Push (paquete `web-push` + claves VAPID como secretos) |

Dato técnico: los textos, paleta, radii, logo vectorial y modelo de datos provienen de
la descompilación del bundle Hermes (544.609 líneas) y de las fuentes Java.

---
Réplica con fines de estudio. «Sendly automatiza WhatsApp en tu propio teléfono.
Automatizar WhatsApp puede ir contra sus términos de servicio; úsalo de forma
responsable y solo con tu cuenta.»
