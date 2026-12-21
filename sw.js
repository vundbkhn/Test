/* Bé Học Toán: lưu game vào máy để chơi khi mất mạng */
const CACHE='be-hoc-toan';
const PAGE=new URL('index.html',self.registration.scope).href;
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll([PAGE,...['stickers.js','icon.png','icon-32.png','icon-192.png','icon-512.png','icon-maskable-512.png'].map(f=>new URL(f,self.registration.scope).href)].map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const req=e.request,u=new URL(req.url);
  if(req.method!=='GET'||u.origin!==location.origin||u.searchParams.has('_'))return; // kiểm tra cập nhật: luôn lấy từ mạng
  const key=req.mode==='navigate'?PAGE:req;
  const net=fetch(req).then(async r=>{
    if(r.ok){const copy=r.clone();await (await caches.open(CACHE)).put(key,copy)}
    return r;
  });
  e.waitUntil(net.catch(()=>{}));
  e.respondWith((async()=>{
    const hit=await (await caches.open(CACHE)).match(key);
    if(!hit)return net;
    // mạng chậm quá 3 giây hoặc mất mạng thì dùng bản đã lưu
    const slow=new Promise(ok=>setTimeout(()=>ok(hit),3000));
    return Promise.race([net.then(r=>r.ok?r:hit,()=>hit),slow]);
  })());
});
