const C='training-lab-journal-cobalt-v1',FILES=['./','./index.html','./archiv.html','./app.js','./manifest.json','./icon.png','./icon512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(url=>new Request(url,{cache:'reload'}))))));
self.addEventListener('fetch',e=>{
const req=e.request;
if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return;
e.respondWith(fetch(req).catch(async()=>{const cache=await caches.open(C);return (await cache.match(req))||(req.mode==='navigate'?await cache.match('./index.html'):null)||Response.error()}))
});