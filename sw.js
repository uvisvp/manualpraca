// POP Praça — funciona sem internet depois do primeiro acesso
const CACHE='pop-praca-bbab34e551',OCR_CACHE='pop-praca-ocr-7.0.0-por';
const FILES=['./','index.html','manifest.webmanifest','favicon.png','favicon.ico','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png','icons/apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('pop-praca-')&&k!==CACHE&&k!==OCR_CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 // leitor de texto (OCR): guardado no primeiro uso, para funcionar sem internet depois
 if(new URL(r.url).pathname.includes('/ocr/')){e.respondWith(caches.open(OCR_CACHE).then(c=>c.match(r,{ignoreSearch:true}).then(m=>m||fetch(r).then(res=>{if(res.ok)c.put(r,res.clone());return res;}))));return;}
 if(r.mode==='navigate'){e.respondWith(fetch(r).then(res=>{if(res.ok&&res.type==='basic'){const cp=res.clone();caches.open(CACHE).then(c=>c.put('index.html',cp));}return res;}).catch(()=>caches.open(CACHE).then(c=>c.match('index.html'))));return;}
 e.respondWith(caches.open(CACHE).then(c=>c.match(r)).then(m=>m||fetch(r)));
});
