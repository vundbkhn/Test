/* Service worker: chạy offline. Phiên bản lấy từ js/config.js nên chỉ cần đổi số ở đó + version.json. */
importScripts('js/config.js');
const CACHE='be-hoc-toan-'+APP_VERSION;
const PRECACHE=[
  './',
  'index.html',
  'assets/icons/apple-touch-icon.png',
  'assets/icons/favicon-32.png',
  'assets/icons/icon-192.png',
  'assets/icons/icon-512.png',
  'assets/icons/icon-maskable-512.png',
  'assets/img/park/boss.webp',
  'assets/img/park/ice.webp',
  'assets/img/park/race.webp',
  'assets/img/park/rest.webp',
  'assets/img/stickers/capy-01.webp',
  'assets/img/stickers/capy-02.webp',
  'assets/img/stickers/capy-03.webp',
  'assets/img/stickers/capy-04.webp',
  'assets/img/stickers/capy-05.webp',
  'assets/img/stickers/capy-06.webp',
  'assets/img/stickers/capy-07.webp',
  'assets/img/stickers/capy-b-01.webp',
  'assets/img/stickers/capy-b-02.webp',
  'assets/img/stickers/capy-b-03.webp',
  'assets/img/stickers/capy-b-04.webp',
  'assets/img/stickers/capy-b-05.webp',
  'assets/img/stickers/capy-b-06.webp',
  'assets/img/stickers/capy-b-07.webp',
  'assets/img/stickers/capy-b-08.webp',
  'assets/img/stickers/capy-b-09.webp',
  'assets/img/stickers/capy-b-10.webp',
  'assets/img/stickers/capy-b-11.webp',
  'assets/img/stickers/capy-b-12.webp',
  'assets/img/stickers/capy-b-13.webp',
  'css/style.css',
  'js/app.js',
  'js/boot.js',
  'js/boss-game.js',
  'js/challenge.js',
  'js/config.js',
  'js/custom-range.js',
  'js/fit-question.js',
  'js/graphics.js',
  'js/home-header.js',
  'js/no-zoom.js',
  'js/park-anim.js',
  'js/pc-scale.js',
  'js/speech-hush.js',
  'manifest.webmanifest'
];

self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(PRECACHE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()));
});

self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('be-hoc-toan-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});

self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET')return;
  const url=new URL(req.url);
  if(url.origin!==location.origin)return;
  /* version.json luôn lấy từ mạng để biết có bản mới; mất mạng thì để trình duyệt tự báo lỗi */
  if(url.pathname.endsWith('/version.json'))return;
  e.respondWith(
    caches.match(req,{ignoreSearch:true}).then(hit=>{
      if(hit)return hit;
      return fetch(req).then(res=>{
        if(res&&res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(req,copy))}
        return res;
      }).catch(()=>req.mode==='navigate'?caches.match('index.html'):Response.error());
    })
  );
});
