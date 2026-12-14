self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", () => {
  self.clients.claim();
});

// fetch handler is required (even if empty)
self.addEventListener("fetch", () => {});
