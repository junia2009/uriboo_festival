// Pages replaces the release token on each deployment.
const prefix = 'uriboo-festival:'
const version = prefix + '__RELEASE__'
const assets = ['index.html', 'score.wav?v=3', 'app.js?v=28', 'sando.glb?v=9', 'manifest.webmanifest?v=27',
  'icon-32.png?v=26', 'icon-maskable.png?v=26', 'icon-180.png?v=26', 'icon-192.png?v=26', 'icon-512.png?v=26']
const root = self.registration.scope
const urls = new Set(assets.map(path => new URL(path, root).href))

// Install the whole game atomically. Leave active sessions on the old build.
self.addEventListener('install', event => {
  event.waitUntil(caches.open(version).then(cache =>
    cache.addAll([...urls].map(url => new Request(url, {cache:'reload'})))))
})

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith(prefix) && key !== version) await caches.delete(key)
    }
    await self.clients.claim()
  })())
})

self.addEventListener('fetch', event => {
  const req = event.request
  if (req.method !== 'GET' || req.headers.has('range')) return
  const url = new URL(req.url)
  if (req.mode === 'navigate') {
    url.search = ''
    if (url.href === root) url.pathname += 'index.html'
  }
  if (!urls.has(url.href)) return
  event.respondWith(caches.open(version).then(async cache =>
    (await cache.match(url.href)) || fetch(req)))
})
