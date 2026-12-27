// Only public, release-versioned files with bounded decoded sizes. Never
// intercept navigations, profiles, payments, audio, models or live requests.
const scope = new URL('/nukus/mobile/', self.location.origin);
const release = 'kk22a', prefix = 'nukus-rush:mobile:assets:', bucket = prefix + release;
const KiB = 1024, limits = new Map([
 ['app.js?v='+release, 5*1024*KiB], ['style.css?v=kk11', 128*KiB]
]);
for (const [set, count, size] of [['l',16,160],['s',15,640]]) {
 for (let i=0;i<count;i++) limits.set('tex/'+set+i+'.ktx2?v='+release,size*KiB);
}
// The complete space of eligible keys, including races between fetches, is
// bounded to 17 MiB. Never store origin-supplied Vary variants of the same URL.
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 if(self.registration.scope!==scope.href)return;
 try{
  const names=await caches.keys();
  await Promise.all(names.filter(n=>n.startsWith(prefix)&&n!==bucket).map(n=>caches.delete(n)));
 }catch{/* Private browsers can deny storage. Networking is still available. */}
 await self.clients.claim()
})()));
async function remember(cache,key,response,limit){
 if(!cache||response.status!==200||response.redirected||response.type!=='basic')return;
 const h=response.headers;
 if(/(?:private|no-store|no-cache)/i.test(h.get('cache-control')||'')||
    /(?:html|json|audio)/i.test(h.get('content-type')||'')||
    (h.get('vary')||'').split(',').some(t=>t.trim()&&!/^accept-encoding$/i.test(t.trim()))||
    Number(h.get('content-length'))>limit)return;
 const copy=response.clone();
 const bytes=(await copy.clone().arrayBuffer()).byteLength;
 if(bytes>0&&bytes<=limit)await cache.put(key,copy)
}
async function asset(req,limit){
 // An explicit hard refresh also refreshes the saved copy.
 let cache;
 try{
  cache=await caches.open(bucket);
  if(req.cache!=='reload'&&req.cache!=='no-cache'){
   const hit=await cache.match(req.url);
   if(hit)return {response:hit}
  }
 }catch{cache=null}
 const response=await fetch(req);
 return {response,write:remember(cache,req.url,response,limit).catch(()=>{})}
}
self.addEventListener('fetch',e=>{
 const req=e.request;
 if(self.registration.scope!==scope.href||req.method!=='GET'||req.mode==='navigate'||
    req.cache==='no-store'||req.headers.has('range')||req.headers.has('authorization')||
    !req.url.startsWith(scope.href))return;
 const limit=limits.get(req.url.slice(scope.href.length));
 if(!limit)return;
 const work=asset(req,limit);
 e.respondWith(work.then(a=>a.response));
 e.waitUntil(work.then(a=>a.write).catch(()=>{}))
});
