const PREFIX='he-test-cache-';
const CACHE=PREFIX+'090-test1';
const scope=new URL(self.registration.scope);
const safe=scope.origin==='https://dashatemn.github.io' && scope.pathname==='/hvatay-edu-test/';
const assets=['./','./index.html','./manifest.json','./icon.png','./config.js','./version.json'];
self.addEventListener('install',e=>{e.waitUntil((async()=>{if(!safe)throw Error('Wrong TEST scope');const c=await caches.open(CACHE);await c.addAll(assets.map(x=>new Request(new URL(x,scope),{cache:'reload'})));await self.skipWaiting();})());});
self.addEventListener('activate',e=>{if(!safe)return;e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(PREFIX)&&k!==CACHE)await caches.delete(k);await self.clients.claim();})());});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(!safe||e.request.method!=='GET'||u.origin!==scope.origin||!u.pathname.startsWith(scope.pathname)||u.pathname.endsWith('/version.json'))return; e.respondWith(fetch(e.request,{cache:'no-store'}).catch(async()=>{const c=await caches.open(CACHE);return (await c.match(e.request))||(e.request.mode==='navigate'?await c.match(new URL('index.html',scope)):null)||Response.error();}));});
