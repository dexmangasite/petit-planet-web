const fs=require("node:fs"),http=require("node:http"),path=require("node:path")
const port=Number(process.env.PORT||4783)
const mime={webmanifest:'application/manifest+json',png:'image/png',html:'text/html; charset=utf-8',js:'text/javascript',css:'text/css',glb:'model/gltf-binary',woff2:'font/woff2',json:'application/json',webp:'image/webp',csv:'text/csv',svg:'image/svg+xml',txt:'text/plain; charset=utf-8'}
const server=http.createServer((req,res)=>{
 let file=req.url.split('?')[0].slice(1)||'index.html'
 if(!/^(index\.html|illusionn\.png|app\.webmanifest|worker\.js|icon-(?:180|192|512)\.png|illusionn\.json|Pho-Hoa-Harumi\.json|Ben-Hoa-Moc\.json|Thanh-Khe-Biet-Vien-Heyu\.json|app\.js|(?:style|inspector)\.css|[a-z-]+\.svg|(?:inventory|manifest|catalog|items)\.json|blocks\.csv|(?:models|fonts|thumbs)\/[a-zA-Z0-9_.-]+\.(?:glb|woff2|webp|txt))$/.test(file)||!['GET','HEAD'].includes(req.method)){res.writeHead(404);res.end();return}
 const dest=path.join(__dirname,file)
 fs.stat(dest,(e,s)=>{
  if(e||!s.isFile()){res.writeHead(404);res.end();return}
  res.writeHead(200,{'Content-Type':mime[file.split('.').pop()],'Content-Length':s.size,'Cache-Control':file.includes('/')?'private,max-age=3600':'no-cache','X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'self'; img-src 'self' blob: data: https://petitplanet.life https://mumu-petitplanet.com; style-src 'self' 'unsafe-inline'; connect-src 'self' blob: data:; worker-src 'self' blob:; frame-ancestors 'none'"})
  if(req.method==='HEAD')res.end()
  else fs.createReadStream(dest).on('error',()=>res.destroy()).pipe(res)
 })
})
function open(){if(process.argv.includes('--open'))require('node:child_process').spawn('explorer.exe',['http://127.0.0.1:'+port],{windowsHide:true,stdio:'ignore'}).unref()}
server.on('error',e=>{if(e.code==='EADDRINUSE')http.get('http://127.0.0.1:'+port+'/index.html',r=>{let h='';r.on('data',d=>h+=d);r.on('end',()=>{if(h.includes('PlanStudio'))open();else console.error('Port busy')})});else console.error(e)})
server.listen(port,'127.0.0.1',()=>{console.log('http://127.0.0.1:'+port);open()})



