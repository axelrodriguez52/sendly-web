/* Sendly — envía los avisos push pendientes (corre en GitHub Actions) */
const fs = require('fs');
const webpush = require('web-push');

const SUB_FILE = '.push/subscriber.json';
const QUEUE_FILE = '.push/queue.json';
const GRACE_MS = 10 * 60 * 1000; // tolerancia si el runner se atrasó

const vapidPublic = process.env.VAPID_PUBLIC;
const vapidPrivate = process.env.VAPID_PRIVATE;
if (!vapidPrivate) { console.log('Sin VAPID_PRIVATE: nada que enviar.'); process.exit(0); }

webpush.setVapidDetails('mailto:axelrodriguez52@users.noreply.github.com', vapidPublic, vapidPrivate);

function readJSON(p, fallback) {
  try { return JSON.parse(fs.readFileSync(p, 'utf8')); } catch (e) { return fallback; }
}

(async () => {
  const sub = readJSON(SUB_FILE, null);
  const queue = readJSON(QUEUE_FILE, []);
  if (!sub || !Array.isArray(queue) || queue.length === 0) {
    console.log('Sin suscriptor o cola vacía.');
    process.exit(0);
  }

  const now = Date.now();
  const due = queue.filter(item => now >= Date.parse(item.sendAt) && now - Date.parse(item.sendAt) < GRACE_MS);
  const rest = queue.filter(item => !due.includes(item));

  for (const item of due) {
    try {
      await webpush.sendNotification(sub, JSON.stringify({
        title: item.title || 'Sendly',
        body: item.body || '',
        tag: item.id || 'sendly',
        url: 'https://axelrodriguez52.github.io/sendly-web/?aviso=' + encodeURIComponent(item.id || '')
      }));
      console.log('Enviado:', item.id, item.title);
    } catch (e) {
      console.error('Fallo al enviar', item.id, e.statusCode || '', e.body || e.message);
      if (e.statusCode === 404 || e.statusCode === 410) {
        // suscripción caducada: bajar el archivo para que la app vuelva a suscribirse
        fs.writeFileSync(SUB_FILE, 'null');
      }
    }
  }

  fs.writeFileSync(QUEUE_FILE, JSON.stringify(rest, null, 2));
  console.log('Enviados:', due.length, '| pendientes:', rest.length);
})();
