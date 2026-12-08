/* Sendly — Service Worker: avisos push en iOS/Android */
const APP_URL = 'https://axelrodriguez52.github.io/sendly-web/';

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

self.addEventListener('push', (event) => {
  let data = {};
  try { data = event.data ? event.data.json() : {}; }
  catch (e) { data = { title: 'Sendly', body: event.data ? event.data.text() : '' }; }
  const title = data.title || 'Sendly';
  event.waitUntil(
    self.registration.showNotification(title, {
      body: data.body || '',
      icon: 'apple-touch-icon.png',
      badge: 'apple-touch-icon.png',
      tag: data.tag || 'sendly',
      data: { url: data.url || APP_URL }
    })
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const url = (event.notification.data && event.notification.data.url) || APP_URL;
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
      for (const c of list) {
        if ('focus' in c) return c.focus();
      }
      return clients.openWindow(url);
    })
  );
});
