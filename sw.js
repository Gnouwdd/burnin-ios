self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("push", (event) => {
  let data = { title: "Burn-in Monitor", body: "Có thông báo mới từ phòng tủ luyện.", sound_mode: "message", seq: 0 };
  if (event.data) {
    try {
      const parsed = event.data.json();
      data = Object.assign(data, parsed);
    } catch (e) {
      data.body = event.data.text();
    }
  }

  const isUrgent = (data.sound_mode === "critical" || data.sound_mode === "alarm");
  const options = {
    body: data.body || "",
    icon: "./icon-192.png",
    badge: "./icon-192.png",
    tag: "burnin-alert-" + (data.seq || Date.now()),
    renotify: true,
    requireInteraction: isUrgent,
    data: {
      url: "./",
      sound_mode: data.sound_mode,
      title: data.title,
      body: data.body
    }
  };

  event.waitUntil(
    self.registration.showNotification(data.title || "Burn-in Monitor", options)
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ("focus" in client) {
          return client.focus();
        }
      }
      if (self.clients.openWindow) {
        return self.clients.openWindow("./");
      }
    })
  );
});
