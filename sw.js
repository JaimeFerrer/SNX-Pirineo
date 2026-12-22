// SNX Pirineo: guarda el juego en el móvil para que se abra rápido y funcione sin conexión.
const CACHE='snx-pirineo-v11';
const LOCAL=['./','index.html','manifest.webmanifest','data/meta.json','data/oeste.png','data/centro.png','data/este.png','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png'];
const REMOTE=['https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js'];
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(LOCAL);
  for(const u of REMOTE){try{const r=await fetch(u,{mode:'no-cors'});await c.put(u,r)}catch(_){}}
  self.skipWaiting()})())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==CACHE)await caches.delete(k);await self.clients.claim()})())});
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;const u=new URL(q.url);
  // la página: primero la red (para recibir las novedades), y si no hay conexión, la copia guardada
  if(q.mode==='navigate'||(u.origin===location.origin&&/\/(index\.html)?$/.test(u.pathname))){
    e.respondWith((async()=>{try{const r=await fetch(q);if(r.ok){const c=await caches.open(CACHE);c.put('index.html',r.clone())}return r}catch(_){return(await caches.match('index.html'))||(await caches.match('./'))}})());return}
  // relieve, iconos, three.js y fuentes: la copia guardada al momento y se actualiza por detrás
  if(u.origin===location.origin||/cdnjs\.cloudflare\.com|fonts\.(googleapis|gstatic)\.com/.test(u.host)){
    e.respondWith((async()=>{const c=await caches.open(CACHE),hit=await c.match(q);const net=fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone());return r}).catch(()=>null);
      if(hit){e.waitUntil(net);return hit}return(await net)||Response.error()})())}});
