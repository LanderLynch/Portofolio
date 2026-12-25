// Kill-switch Service Worker (v56): purges all legacy portfolio caches and unregisters itself.
self.addEventListener("install", (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      try {
        const keys = await caches.keys();
        await Promise.all(keys.map((key) => caches.delete(key)));
      } catch (error) {
        // Ignore cache storage cleanup errors.
      }

      try {
        await self.clients.claim();
      } catch (error) {
        // Ignore claim errors.
      }

      try {
        await self.registration.unregister();
      } catch (error) {
        // Ignore unregister errors.
      }

      try {
        const clients = await self.clients.matchAll({
          type: "window",
          includeUncontrolled: true
        });
        for (const client of clients) {
          client.postMessage({ type: "SW_CACHE_CLEARED" });
        }
      } catch (error) {
        // Ignore postMessage errors.
      }
    })()
  );
});
