const CACHE='behoctoan-v46';
const HOME=new URL('index.html',self.registration.scope).href;
const VERSION=new URL('version.json',self.registration.scope).href;
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const c=await caches.open(CACHE);await c.add(new Request(HOME,{cache:'reload'}));await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())if(/^behoctoan-v\d+$/.test(k)&&k!==CACHE)await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==self.location.origin)return;
  if(u.pathname===new URL(VERSION).pathname){e.respondWith(fetch(r,{cache:'no-store'}));return}
  if(u.pathname!==new URL(HOME).pathname&&u.pathname!==new URL(self.registration.scope).pathname)return;
  e.respondWith((async()=>{
    const c=await caches.open(CACHE);
    try{
      const res=await fetch(r,{cache:'no-store'});
      if(res.ok&&/text\/html/i.test(res.headers.get('content-type')||'')){
        try{await c.put(HOME,res.clone())}catch(e){}
      }
      if(res.status<500)return res;
      return (await c.match(HOME))||res;
    }catch(err){return (await c.match(HOME))||Response.error()}
  })());
});
