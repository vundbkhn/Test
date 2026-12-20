/* Bé Học Toán - service worker: mở ngay từ bộ nhớ đệm, tải bản mới ở nền; version.json luôn lấy từ mạng trước */
const CACHE='behoctoan-v69';
const FILES=['./','./index.html','./version.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
  const net=fetch(r.url,{cache:'no-cache',credentials:'same-origin'}).then(res=>{if(res&&res.ok&&!res.redirected){const cp=res.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(r,cp)))}return res});
  const fallback=()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('./index.html')||caches.match('./'));
  if(u.pathname.endsWith('version.json')){e.respondWith(net.catch(fallback));return}
  e.respondWith(caches.match(r).then(hit=>{if(hit){e.waitUntil(net.catch(()=>{}));return hit}return net.catch(fallback)}));
});
