// Keep each GitHub Pages project in its own cache.
const root = self.registration.scope
const prefix = 'pp-maps:' + root + ':'
const version = prefix + '7'
const shell = ['index.html','app.js','style.css','inspector.css','leaf.svg','sky.svg','app.webmanifest',
  'icon-192.png','icon-512.png','catalog.json','falls-icon.svg','heyu-icon.svg','illusionn-icon.svg','shop-icon.svg','thanhkhe-icon.svg']
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const cache = await caches.open(version)
  await cache.addAll(shell.map(p=>new Request(new URL(p,root),{cache:'reload'})))
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const name of await caches.keys())if(name.startsWith(prefix)&&name!==version)await caches.delete(name)
  await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
  const req=e.request
  if(req.method!=='GET'||!req.url.startsWith(root)||req.headers.has('range'))return
  const path=req.url.slice(root.length).split('?')[0]
  const navigation=req.mode==='navigate'&&(!path||path==='index.html')
  const asset=/^(models|thumbs|fonts)\//.test(path)
  if(!navigation&&!asset&&!shell.includes(path)&&!['illusionn.png','inventory.json','icon-180.png'].includes(path))return
  e.respondWith((async()=>{
    const cache=await caches.open(version)
    const key=navigation?new URL('index.html',root).href:req
    if(asset){
      const hit=await cache.match(key)
      if(hit)return hit
    }
    try{
      const res=await fetch(req)
      if(res.ok){
        try{await cache.put(key,res.clone())}catch{}
        return res
      }
      return await cache.match(key)||res
    }catch{
      return await cache.match(key)||Response.error()
    }
  })())
})