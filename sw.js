/* Macht die Spiele offline spielbar: sofort aus dem Speicher, im Hintergrund auffrischen */
const C='spiele-4ba83f26af',F=["./", "dart/", "dart/barlow-condensed-latin-500-normal.woff2", "dart/barlow-condensed-latin-700-normal.woff2", "dart/barlow-latin-400-normal.woff2", "dart/barlow-latin-600-normal.woff2", "dart/icon-180.png", "dart/icon-192.png", "dart/icon-512.png", "dart/manifest.webmanifest", "wolfsburg/", "wolfsburg/icon-180.png", "wolfsburg/icon-192.png", "wolfsburg/icon-512.png", "wolfsburg/jost-latin-500-normal.woff2", "wolfsburg/jost-latin-800-normal.woff2", "wolfsburg/manifest.webmanifest", "wolfsburg/three.min.js"];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('spiele-')&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(registration.scope))return;
  e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(r,{ignoreSearch:true});
    const net=fetch(r,{cache:'no-cache'}).then(a=>{if(a.ok&&!a.redirected)c.put(r,a.clone());return a});
    if(hit){e.waitUntil(net.catch(()=>{}));return hit}return net}))});
