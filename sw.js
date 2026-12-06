'use strict';
const cacheName='genryo-static-v1';
const shell=['./','./index.html','./app.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(shell))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('genryo-static-')&&k!==cacheName).map(k=>caches.delete(k))))));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!shell.some(path=>new URL(path,self.registration.scope).href===e.request.url))return;
 e.respondWith(fetch(e.request).catch(()=>caches.open(cacheName).then(c=>c.match(e.request))));
});
