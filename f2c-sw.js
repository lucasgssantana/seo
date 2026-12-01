/* Self-unregistering cleanup worker to retire legacy Framer proxy SW */
self.addEventListener("install", function () {
  self.skipWaiting();
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    self.registration.unregister().then(function () {
      return self.clients.matchAll({ type: "window" });
    })
  );
});
