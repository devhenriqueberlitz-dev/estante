// Cache atualizado para a nova interface do Cantinho da Brenda
const CACHE='estante-v4';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','./index.html','./preparar.html','./manifest.webmanifest','./icon.png','https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js','https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js']))) });
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('estante')&&k!==CACHE)await caches.delete(k);await clients.claim()})()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith((async()=>{const c=await caches.open(CACHE),saved=await c.match(e.request);if(saved&&(/\.livro$|cdnjs/i.test(e.request.url)))return saved;try{const r=await fetch(e.request);if(r.ok||r.type==='opaque')c.put(e.request,r.clone()).catch(()=>{});return r}catch(err){if(saved)return saved;throw err}})())});
