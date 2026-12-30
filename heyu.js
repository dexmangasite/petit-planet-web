import {progressStore,trackRow,locateModel,stopTracking} from './tracking.js'
import {inspector,contextTarget} from './inspector.js'
import {initMaps,mapKey} from './maps.js'
import * as T from 'three'
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {bill,heights,water} from './heyudata.js'
import {Save,createElement,House,BookOpen,Grid2x2,ArrowDownToLine,Scan,Plus,Minus,Trees,Layers,Map,Camera,X,ChevronRight,ChevronLeft,PanelRight,Box,RotateCcw,RotateCw,Move,Undo2} from 'lucide'
const icons={Save,House,BookOpen,Grid2x2,ArrowDownToLine,Scan,Plus,Minus,Trees,Layers,Map,Camera,X,ChevronRight,ChevronLeft,PanelRight,Box,RotateCcw,RotateCw,Move,Undo2}
const $=id=>document.getElementById(id)
const btn=(id,title,icon,text='')=>'<button id="'+id+'" title="'+title+'" aria-label="'+title+'"><i data-icon="'+icon+'"></i>'+(text?'<span>'+text+'</span>':'')+'</button>'
document.title='Nhà của Heyu · 19 × 26'
document.body.className='hey'
document.body.innerHTML=`
<div id="hybar" class="row"><img src="leaf.svg" alt=""><div><strong>Nhà của Heyu</strong><small>19 × 26 ô · 4 tầng</small></div>
<div class="row end"><button id="newMap" aria-label="Bản đồ mới">＋ Bản đồ mới</button>${btn('saveHeyu','Lưu bản đồ','Save','Lưu')}${btn('blueprints','Xem 14 ảnh mẫu','BookOpen','Bản vẽ')}${btn('shopping','Danh sách 112 món','PanelRight','Vật phẩm · 112')}${btn('export','Tải mô hình và bản vẽ','ArrowDownToLine','Tải về')}</div></div>
<div id="viewport"><canvas id="hy" aria-label="Công trình Nhà của Heyu"></canvas>
<div id="hTools" class="row hcard">${btn('reset','Góc ảnh mẫu','Scan','Phối cảnh')}${btn('planView','Nhìn từ trên','Map','Mặt bằng')}${btn('gridView','Lưới nửa ô','Grid2x2')}${btn('treeView','Ẩn hoặc hiện cây','Trees')}</div>
<div id="camTools" class="hcard">${btn('addZoom','Phóng to','Plus')}${btn('subZoom','Thu nhỏ','Minus')}${btn('orbitLeft','Xoay trái','RotateCcw')}${btn('orbitRight','Xoay phải','RotateCw')}</div>
<div id="hBottom" class="hcard row"><button data-floor="4" class="on">Toàn cảnh</button>${[1,2,3,4].map(i=>'<button data-floor="'+(i-1)+'">Tầng '+i+'</button>').join('')}</div>
<div id="hEdit" class="hcard row" hidden>
<button data-shift="-1,0" title="Dịch trái nửa ô">←</button><button data-shift="1,0" title="Dịch phải nửa ô">→</button>
<button data-shift="0,-1" title="Lùi nửa ô">↑</button><button data-shift="0,1" title="Tiến nửa ô">↓</button>
${btn('turnPiece','Xoay món 90°','RotateCw')}${btn('undoPiece','Hoàn tác chỉnh sửa','Undo2')}${btn('savePiece','Lưu thay đổi trên máy','ArrowDownToLine','Lưu')}
</div><div id="hTag" hidden></div><div id="hTip">Đang dựng Nhà của Heyu…</div>
</div>
<div id="goods" hidden><div class="row"><strong>40 loại · 112 món</strong>${btn('hideGoods','Đóng danh mục','X')}</div>
<div id="ledger"></div><div id="total"></div></div>
<dialog id="hDialog"><div class="row"><strong id="hTitle"></strong>${btn('closeBook','Đóng','X')}</div><div id="book"></div></dialog>`
document.querySelectorAll('[data-icon]').forEach(e=>e.replaceWith(createElement(icons[e.dataset.icon])))
const canvas=$('hy'),container=$('viewport'),scene=new T.Scene(),cam=new T.OrthographicCamera(-13,13,16,-16,.02,220)
const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true,preserveDrawingBuffer:true})
renderer.setPixelRatio(Math.min(2,devicePixelRatio));renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false
const control=new OrbitControls(cam,canvas)
control.minZoom=.58;control.maxZoom=7;control.minPolarAngle=.001;control.maxPolarAngle=1.53
control.enableDamping=false;control.zoomToCursor=true
const sun=new T.DirectionalLight(0xffead2,2.14)
sun.position.set(8,19,6);sun.castShadow=true
Object.assign(sun.shadow.camera,{near:.1,far:65,left:-19,right:19,top:19,bottom:-19})
sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.00021;sun.shadow.normalBias=.023
scene.add(sun,new T.HemisphereLight(0xfffefa,0xffdfd0,1.67))
let model,layer=4,top=false,grid=false,trees=true,raf=0,marked=[],tipTimer,levelGrid=new T.Group()
scene.add(levelGrid);levelGrid.visible=false
function draw(shadow=false){
 if(shadow===true)renderer.shadowMap.needsUpdate=true
 if(!raf)raf=requestAnimationFrame(()=>{raf=0;renderer.render(scene,cam)})
}
control.addEventListener('change',()=>draw())
function resize(){
 const w=container.clientWidth,h=container.clientHeight
 if(!w||!h)return
 const margin=Math.min(.32,115/h),size=Math.max((top?27:21.8)/(1-margin),22.5*h/w)
 renderer.setSize(w,h,false)
 Object.assign(cam,{left:-size*w/h/2,right:size*w/h/2,top:size/2,bottom:-size/2})
 cam.updateProjectionMatrix();draw()
}
new ResizeObserver(resize).observe(container)
function view(over=false){
 top=over;resize()
 cam.zoom=1;cam.position.set(0,top?56:36,top?.06:44);control.target.set(0,top?0:2.123,0)
 cam.updateProjectionMatrix();control.update()
 $('planView').classList.toggle('on',top);$('reset').classList.toggle('on',!top);draw()
}
function tip(s,t=3100){
 clearTimeout(tipTimer);$('hTip').textContent=s;$('hTip').hidden=!s
 if(t)tipTimer=setTimeout(()=>$('hTip').hidden=true,t)
}
function show(){
 if(!model)return
 const cap=Math.min(3,layer)
 for(let m of model.children){
 const {level,tag}=m.userData
 m.visible=level<=cap&&(trees||!['tree','bamboo','flower'].includes(tag))
 }
 levelGrid.visible=grid
 for(let m of levelGrid.children)m.visible=m.userData.cap===cap
 $('treeView').classList.toggle('on',!trees);$('gridView').classList.toggle('on',grid)
 document.querySelectorAll('[data-floor]').forEach(b=>b.classList.toggle('on',+b.dataset.floor===layer))
 draw(true)
}
function lines(cap){
 const V=[[],[]]
 for(let j=0;j<26;j++)for(let i=0;i<19;i++){
 let y=Math.min(cap,heights[j][i])+.083,x=i-9.5,z=j-13
 for(let a of [0,.5,1])V[a===.5?1:0].push(x+a,y,z,x+a,y,z+1,x,y,z+a,x+1,y,z+a)
 }
 V.forEach((vs,k)=>{
 let m=new T.LineSegments(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(vs,3)),new T.LineBasicMaterial({transparent:true,opacity:k?.21:.54,color:k?0xffffff:0x16362d,depthWrite:false}))
 m.userData.cap=cap;levelGrid.add(m)
 })
}
for(let k=0;k<4;k++)lines(k)
const defaults=new globalThis.Map(),history=[],saveKey=mapKey
function layout(){
 return Object.fromEntries(model.children.filter(m=>m.userData.code>=0).map(m=>[m.name,[...m.position.toArray(),m.rotation.y,m.userData.level]]))
}
function carry(){
 for(let m of model.children)if(m.userData.host){
 const table=model.getObjectByName(m.userData.host)
 if(table){m.position.copy(table.position);m.rotation.y=table.rotation.y;m.userData.level=table.userData.level}
 }
}
function restore(records){
 if(!records)return
 for(let m of model.children){
 let a=records[m.name]
 if(m.userData.code<0||!Array.isArray(a)||a.length!==5||!a.every(Number.isFinite)||Math.abs(a[0])>9.5||Math.abs(a[2])>13||a[1]<0||a[1]>3||a[1]!==a[4]||!Number.isInteger(a[1]))continue
 m.position.set(...a.slice(0,3));m.rotation.y=a[3];m.userData.level=a[4]
 }
 carry()
}
function change(dx,dz,rotate=false){
 const m=marked[0]
 if(!m||marked.length!==1||$('hEdit').hidden)return
 const x=m.position.x+dx*.5,z=m.position.z+dz*.5
 if(x< -9.5||x>=9.5||z< -13||z>=13){tip('Đã đến mép đảo');return}
 const y=rotate?m.userData.level:heights[Math.floor(z+13)][Math.floor(x+9.5)]
 history.push(layout());if(history.length>64)history.shift()
 m.position.set(x,y,z);m.userData.level=y
 if(rotate)m.rotation.y+=Math.PI/2
 layer=4;carry();show();highlight([m])
}
for(let b of document.querySelectorAll('[data-shift]'))b.onclick=()=>change(...b.dataset.shift.split(',').map(Number))
$('turnPiece').onclick=()=>change(0,0,true)
$('undoPiece').onclick=()=>{
 if(!history.length)return tip('Chưa chỉnh món nào')
 const m=marked.slice();restore(history.pop());show();highlight(m)
}
$('savePiece').onclick=()=>{
 try{localStorage.setItem(saveKey,JSON.stringify(layout()));tip('Đã lưu bố trí Heyu trên trình duyệt')}
 catch{tip('Không lưu được trên trình duyệt')}
}
$('saveHeyu').onclick=()=>{if(model)$('savePiece').click()}
initMaps()
function unmark(){
 $('hEdit').hidden=true;container.classList.remove('hasPiece')
 for(let m of marked){m.material.dispose();m.material=m.saved;delete m.saved}
 marked=[];$('hTag').hidden=true
}
function highlight(arr){
 stopTracking()
 unmark()
 if(!arr.length)return
 for(let m of arr){
 m.saved=m.material;m.material=m.material.clone();m.material.emissive.set(0xffab20);m.material.emissiveIntensity=.87
 }
 marked=arr
 const editing=arr.length===1&&!arr[0].userData.host&&![13,14].includes(arr[0].userData.code)
 $('hEdit').hidden=!editing;container.classList.toggle('hasPiece',editing)
 $('undoPiece').disabled=!history.length
 $('hTip').hidden=true
 const {tag,level}=arr[0].userData
 $('hTag').textContent=tag+' · '+[...new Set(arr.map(o=>o.userData.level+1))].sort().map(k=>'T'+k).join(', ')+(arr.length>1?' · ×'+arr.length:'')+'  ×'
 $('hTag').hidden=false;draw()
}
$('hTag').onclick=()=>{unmark();draw()}
const inspect=inspector(),alias={9:'f4979',15:'f5399',17:'f5395',18:'f5394',19:'f5392',20:'f5397',23:'f4485',24:'f5455',25:'f3876'}
let catalog=[]
fetch('catalog.json').then(r=>r.json()).then(rows=>catalog=rows).catch(()=>{})
function heyuInfo(code,picked){
 const [name,n,c,alt]=bill[code]
 const ref=catalog.find(a=>alias[code]?a.key===alias[code]:a.vi===name)
 const a={...ref,vi:name}
 const instances=model?.children.filter(m=>m.userData.code===code)||[]
 const places=instances.map(m=>({text:'Tầng '+(m.userData.level+1)+' · X '+Number((m.position.x+9.5).toFixed(2))+' · Y '+Number((m.position.z+13).toFixed(2))}))
 const extra=[['Cách nhận',code<13?'Tiệm Glenn':code<30?'Tự chế':'Món đặc biệt']]
 if(code<13)extra.push(['Đơn giá',fmt(c)+' Dough'],['Tổng tiền',fmt(n*c)+' Dough'])
 if(alt)extra.push(['Có thể thay bằng',alt+' · '+fmt(c)+' Dough'])
 if(ref&&name!==ref.vi)extra.push(['Tên tham khảo',ref.vi])
 if(code===14)a.dims=a.foot=[7,2]
 if(code===13)a.dims=a.foot=[3,2]
 if(code===31)a.dims=a.foot=[3,3]
 return {a,places,selected:places[instances.indexOf(picked)],extra}
}
let down
canvas.addEventListener('pointerdown',e=>{down=[e.clientX,e.clientY,e.button]})
canvas.addEventListener('pointerup',e=>{
 if(!model||!down||Math.hypot(down[0]-e.clientX,down[1]-e.clientY)>4)return
 let b=canvas.getBoundingClientRect(),ray=new T.Raycaster()
 ray.setFromCamera(new T.Vector2(2*(e.clientX-b.left)/b.width-1,1-2*(e.clientY-b.top)/b.height),cam)
 let hit=ray.intersectObjects(model.children.filter(m=>m.visible),false)[0]
 if(down[2]===2){
 const obj=hit?.object
 if(obj?.userData.code>=0)inspect.quick(e,heyuInfo(obj.userData.code,obj))
 else if(obj){
 const tag=obj.userData.tag
 const fallback={house:['Nhà Heyu','heyu-icon.svg'],tree:['Cây xanh','thumbs/bot-welcoming-pine.webp'],flower:['Cụm hoa','thumbs/bot-p5881.webp'],bamboo:['Tre','thumbs/bot-bamboo.webp']}
 if(fallback[tag]){
 const [vi,preview]=fallback[tag]
 const instances=model.children.filter(m=>m.userData.tag===tag)
 const places=instances.map(m=>({text:'Tầng '+(m.userData.level+1)}))
 inspect.quick(e,{a:{vi,preview,group:'Nhà Heyu'},places,selected:places[instances.indexOf(obj)],mode:'Cụm mô hình'})
 }
 }
 return
 }
 unmark();draw()
 if(!hit)return
 let m=hit.object,{tag,code,level}=m.userData
 if(code>=0)highlight([m])
 else{
 const desc={house:'Nhà Heyu · 4 × 4',tree:'Cây xanh',ground:'Đất',water:'Mặt nước',stone:'Gạch lát',flower:'Cụm hoa',bamboo:'Tre',food:'Món ăn'}
 tip((desc[tag]||tag)+' · Tầng '+(level+1)+' · X '+Math.max(1,Math.min(19,Math.ceil(hit.point.x+9.5)))+' · Y '+Math.max(1,Math.min(26,Math.ceil(hit.point.z+13))))
 }
})
const texts=['Mặt nền · Sông, guồng nước, cầu và cổng','Cao 1 ô · Đảo giữa, hồ sen và đình','Cao 2 ô · Nhà mái lá và sân nghỉ','Cao 3 ô · Bệ cây bên phải 7 × 2']
document.querySelectorAll('[data-floor]').forEach(b=>b.onclick=()=>{
 unmark();layer=+b.dataset.floor
 if(layer<4){trees=layer===3;tip(texts[layer])}
 else{trees=true;tip('Đủ bốn tầng · 19 × 26 ô')}
 show()
})
$('reset').onclick=()=>view(false);$('planView').onclick=()=>view(true)
$('gridView').onclick=()=>{grid=!grid;show()}
$('treeView').onclick=()=>{trees=!trees;show()}
for(let [name,f] of [['addZoom',1.24],['subZoom',1/1.24]])$(name).onclick=()=>{cam.zoom=T.MathUtils.clamp(cam.zoom*f,.58,7);cam.updateProjectionMatrix();draw()}
for(let [name,f] of [['orbitLeft',-1],['orbitRight',1]])$(name).onclick=()=>{cam.position.sub(control.target).applyAxisAngle(new T.Vector3(0,1,0),f*Math.PI/4).add(control.target);control.update();draw()}
const fmt=n=>n.toLocaleString('vi-VN')
function togglePanel(on){
 $('goods').hidden=!on;document.body.classList.toggle('shopping',on);$('shopping').classList.toggle('on',on)
}
$('shopping').onclick=()=>togglePanel($('goods').hidden)
$('hideGoods').onclick=()=>togglePanel(false)
let swaps=new Set()
function total(){
 let sum=[...swaps].reduce((n,i)=>n+bill[i][2],7960)
 $('total').innerHTML='<b>'+fmt(sum)+' Dough</b><small>'+swaps.size+' món thay thế · Chỉ tính chi phí</small>'
}
for(let [i,[name,n,c,alt]] of bill.entries()){
 if([0,13,30].includes(i))$('ledger').insertAdjacentHTML('beforeend','<h3>'+({0:'Tiệm Glenn · 67 món',13:'Tự chế · 35 món',30:'Đặc biệt · 10 món'})[i]+'</h3>')
 let b=document.createElement('button')
 b.innerHTML='<b>×'+n+'</b><span>'+name+'</span><small>'+(i<13?fmt(c*n):i<30?'Tự chế':'Riêng')+'</small>'
 b.onclick=()=>{
 if(!model)return
 layer=4;show();highlight(model.children.filter(m=>m.userData.code===i))
 if(innerWidth<850)togglePanel(false)
 }
 contextTarget(b,()=>heyuInfo(i),inspect)
 b.dataset.bill=i
 $('ledger').append(b)
 if(alt){
 let t=document.createElement('label');t.innerHTML='<input type="checkbox"> Thay bằng '+alt+' (+'+fmt(c)+')'
 t.firstChild.onchange=e=>{if(e.target.checked)swaps.add(i);else swaps.delete(i);total()}
 $('ledger').append(t)
 }
}
total()
const modal=$('hDialog'),book=$('book')
$('closeBook').onclick=()=>modal.close()
let docs,index=0
function page(){
 $('hTitle').textContent=(index<7?'Địa hình':'Nội thất')+' · '+(index%7+1)+' / 7'
 book.innerHTML='<img id="sheet" alt="Bản vẽ của syaorandesu"><div class="row"><button id="prevPage">← Trước</button><button id="flipBook">'+(index<7?'Nội thất':'Địa hình')+'</button><button id="nextPage">Sau →</button></div>'
 $('sheet').src='data:image/jpeg;base64,'+docs[index]
 $('prevPage').onclick=()=>{index=(index+13)%14;page()}
 $('nextPage').onclick=()=>{index=(index+1)%14;page()}
 $('flipBook').onclick=()=>{index=(index+7)%14;page()}
 $('sheet').onclick=()=>$('sheet').classList.toggle('large')
}
$('blueprints').onclick=async()=>{docs??=await fetch('inventory.json').then(r=>r.json());page();modal.showModal()}
$('export').onclick=()=>{
 $('hTitle').textContent='Tải về'
 book.innerHTML='<a href="models/heyu.glb?v=3" download="Nha-cua-Heyu.glb">Mô hình đầy đủ · GLB</a><a href="manifest.json" download="Heyu-19x26.json">Cao độ, sông hồ và vị trí · JSON</a><button id="shot">Lưu góc đang xem · PNG</button><p>Thiết kế iiYaovo · Bản phân tích syaorandesu. Dựng lại từ 14 ảnh bạn cung cấp.</p>'
 $('shot').onclick=()=>{renderer.render(scene,cam);let a=document.createElement('a');a.download='Heyu.png';a.href=canvas.toDataURL();a.click();modal.close()}
 let exportEdited=document.createElement('button');exportEdited.textContent='GLB theo bố trí hiện tại'
 exportEdited.onclick=async()=>{
 if(!model)return
 exportEdited.disabled=true;unmark();draw()
 try{
 const buffer=await new GLTFExporter().parseAsync(model,{binary:true,onlyVisible:false})
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([buffer],{type:'model/gltf-binary'}));a.download='Heyu-tuy-chinh.glb';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);modal.close()
 }finally{exportEdited.disabled=false}
 }
 let revert=document.createElement('button');revert.textContent='Khôi phục bố trí mẫu'
 revert.onclick=()=>{if(!model)return;history.push(layout());restore(defaults.get('original'));layer=4;trees=true;unmark();show();modal.close();tip('Đã khôi phục trong phiên này')}
 book.append(exportEdited,revert)
 modal.showModal()
}
window.addEventListener('keydown',e=>{if(document.querySelector('dialog[open]'))return;if(e.key==='Escape'){unmark();togglePanel(false);draw()}})
view()
new GLTFLoader().load('models/heyu.glb?v=3',g=>{
 model=g.scene.children[0];model.traverse(m=>{if(m.isMesh)m.receiveShadow=m.castShadow=true})
 defaults.set('original',layout())
 try{restore(JSON.parse(localStorage.getItem(saveKey)))}catch{}
 scene.add(model);show()
 const store=progressStore(saveKey),ledger=$('ledger')
 function addTracking(b,name,group){
  if(!group.length)return
  b.after(trackRow({store,name,keys:group.map(m=>'heyu:'+model.children.indexOf(m)),
   start:()=>{unmark();togglePanel(false);layer=4;trees=true;show()},
   point:i=>{
    const m=group[i],pos=m.position
    const text='Tầng '+(m.userData.level+1)+' · X '+Number((pos.x+9.5).toFixed(2))+' · Y '+Number((pos.z+13).toFixed(2))
    return locateModel(m,scene,cam,control,draw,text)
   },
   back:()=>togglePanel(true)
  }))
 }
 for(const [i,[name]] of bill.entries()){
  addTracking(ledger.querySelector('[data-bill="'+i+'"]'),name,model.children.filter(m=>m.userData.code===i))
 }
 ledger.insertAdjacentHTML('beforeend','<h3>Nhà & cảnh quan ngoài bảng giá</h3>')
 for(const [tag,name] of Object.entries({house:'Nhà Heyu',tree:'Cây',flower:'Hoa',bamboo:'Tre',food:'Món ăn',stone:'Đá',water:'Mặt nước',ground:'Nền đất'})){
  const group=model.children.filter(m=>m.userData.code<0&&m.userData.tag===tag)
  const title=document.createElement('strong')
  title.textContent=name+' ×'+group.length;ledger.append(title)
  addTracking(title,name,group)
 }
 tip('Kéo để xoay · Cuộn để phóng · Chạm để xem tên',2600)
},undefined,()=>tip('Không đọc được tệp mô hình Heyu',0))

