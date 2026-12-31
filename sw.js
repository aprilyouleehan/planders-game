// 인터넷이 되면 항상 새 화면을 받고, 안 되면 마지막에 받아 둔 화면을 연다.
const NAME='planders-game-1';
const FILES=['./','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(NAME).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('planders-game-')&&n!==NAME).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
const keep=async(req,res)=>{if(res.ok)(await caches.open(NAME)).put(req,res.clone());return res};
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(x=>keep(e.request,x))));return}
if(u.origin!==location.origin)return;
if(e.request.mode==='navigate')e.respondWith(fetch(e.request,{cache:'no-cache'}).then(x=>keep('./',x)).catch(()=>caches.match('./')));
else e.respondWith(fetch(e.request).then(x=>keep(e.request,x)).catch(()=>caches.match(e.request)))});
