'use strict';
const PREFIX='shl-recall:'+encodeURIComponent(self.registration.scope)+':',CACHE=PREFIX+'v1.1.2';
const FILES=['./','./index.html','./style.css','./content.js','./formulas.js','./search-map.js','./core.js','./app.js','./manifest.webmanifest','./icon.svg','./icon.png','./SOURCES.txt','./FORMULA-SOURCES.txt','./LICENSE-OpenCC.txt'];
const URLS=FILES.map(x=>new URL(x,self.registration.scope).href),ALLOWED=new Set(URLS);
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(URLS.map(url=>new Request(url,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||!ALLOWED.has(u.origin+u.pathname))return;e.respondWith(caches.open(CACHE).then(c=>c.match(e.request,{ignoreSearch:true})).then(hit=>hit||fetch(e.request)));});
