// The old Flutter admin registered a service worker at this address and cached
// its app. Browsers re-check this file on their next visit; this version
// empties those caches, unregisters itself and reloads open tabs onto the new panel.
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys()
    await Promise.all(keys.map((k) => caches.delete(k)))
    await self.registration.unregister()
    const tabs = await self.clients.matchAll({ type: 'window' })
    tabs.forEach((tab) => tab.navigate(tab.url))
  })())
})
