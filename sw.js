self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

self.addEventListener('push', (event) => {
  let data = { title: '⚡ Burn-in Monitor', body: 'Có cảnh báo mới từ tủ luyện!' };
  try {
    if (event.data) data = Object.assign(data, event.data.json());
  } catch (e) {
    if (event.data) data.body = event.data.text();
  }

  event.waitUntil(
    self.registration.showNotification(data.title || '⚡ Burn-in Monitor', {
      body: data.body || data.text || 'Kiểm tra trạng thái tủ luyện',
      icon: './icon-192.png',
      badge: './icon-192.png',
      tag: data.tag || ('burnin-' + Date.now()),
      renotify: true,
      silent: false,
      data: { url: data.url || './' }
    })
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
      for (const client of list) {
        if ('focus' in client) return client.focus();
      }
      if (clients.openWindow) return clients.openWindow(event.notification.data?.url || './');
    })
  );
});
