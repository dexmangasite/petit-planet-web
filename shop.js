import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js'
import {inspector,contextTarget} from './inspector.js'
import {progressStore,trackRow,locateModel,stopTracking} from './tracking.js'
import {mapKey,initMaps} from './maps.js'
document.title='Tiệm tạp hóa phố cũ'
document.body.className='shopView'
document.body.innerHTML=`
<header class="row"><div class="brand row"><img src="leaf.svg" alt=""><strong>Tiệm tạp hóa phố cũ</strong></div>
<button id="newMap" class="heyu-link">＋ Bản đồ mới</button>
<div class="end row"><button class="soft" id="pics">Ảnh mẫu</button><button class="soft" id="stock">Vật phẩm · 17</button><button id="exportShop" title="Tải mô hình 3D đã chỉnh">↓ GLB</button><button id="save" class="primary">Lưu</button></div></header>
<main><canvas id="shopWorld" aria-label="Tiệm tạp hóa 3D"></canvas>
<div id="modes" class="row panel"><button data-angle="0" class="on">Góc nghiêng</button><button data-angle="1">Chính diện</button><button data-angle="2">Từ trên</button></div>
<div id="zoomctl" class="panel"><button id="home" title="Về giữa">⌂</button><button id="plus">＋</button><small id="zoom">100%</small><button id="minus">−</button></div>
<div id="shopEdit" class="panel" hidden><div class="row"><button id="shopName"></button><button id="shopClose">×</button></div>
<div class="row"><button id="turn">Xoay</button><button data-dir="0">←</button><button data-dir="1">↑</button><button data-dir="2">↓</button><button data-dir="3">→</button><button id="revert">Đặt lại</button></div></div>
<div id="notice" role="status">Đang dựng cửa tiệm…</div><div class="panel" id="status">4 × 4 ô ước tính · Nhấp để chỉnh, chuột phải xem chi tiết</div>
</main>
<dialog id="shopDialog"><div class="row"><h2></h2><button id="exitStock">×</button></div><section></section></dialog>`
const $=id=>document.getElementById(id),canvas=$('shopWorld'),inspect=inspector(),dialog=$('shopDialog'),content=dialog.querySelector('section')
const v=(...a)=>new T.Vector3(...a)
let timer
function message(s){clearTimeout(timer);$('notice').hidden=false;$('notice').textContent=s;timer=setTimeout(()=>$('notice').hidden=true,1900)}
initMaps()
const r=new T.WebGLRenderer({canvas,antialias:true,alpha:true}),cam=new T.OrthographicCamera(-3,3,3,-3,.01,120),scene=new T.Scene()
r.setPixelRatio(Math.min(devicePixelRatio,2));r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap
function light(s,shadow){
 const sun=new T.DirectionalLight(0xffedcb,2.32)
 sun.position.set(4,8,4);sun.castShadow=shadow
 Object.assign(sun.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:.1,far:24})
 sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.00018;sun.shadow.normalBias=.009
 s.add(sun,new T.HemisphereLight(0xfffdff,0xffdec8,1.79))
}
light(scene,true)
const controls=new OrbitControls(cam,canvas)
controls.minZoom=.44;controls.maxZoom=5;controls.maxPolarAngle=1.55
function draw(){r.render(scene,cam);$('zoom').textContent=Math.round(cam.zoom*100)+'%'}
controls.addEventListener('change',draw)
function resize(){
 const w=canvas.clientWidth,h=canvas.clientHeight,ratio=w/h,H=Math.max(7.2,6.6/ratio)
 Object.assign(cam,{top:H/2,bottom:-H/2,left:-H*ratio/2,right:H*ratio/2})
 cam.updateProjectionMatrix();r.setSize(w,h,false);draw()
}
new ResizeObserver(resize).observe(canvas)
function angle(n){
 const a=[.413,0,0][n],el=[.64,.656,1.5707][n]
 controls.target.set(-.13,n===2?0:1.39,0)
 cam.position.setFromSphericalCoords(12,Math.PI/2-el,a).add(controls.target)
 cam.zoom=n===2?1.15:1
 cam.updateProjectionMatrix();controls.update();draw()
 for(const b of document.querySelectorAll('[data-angle]'))b.classList.toggle('on',+b.dataset.angle===n)
}
for(const b of document.querySelectorAll('[data-angle]'))b.onclick=()=>angle(+b.dataset.angle)
$('home').onclick=()=>angle(0)
for(const id of ['plus','minus'])$(id).onclick=()=>{cam.zoom=T.MathUtils.clamp(cam.zoom*(id==='plus'?1.18:1/1.18),.44,5);cam.updateProjectionMatrix();draw()}
$('exitStock').onclick=()=>dialog.close()
function popup(title){
 dialog.querySelector('h2').textContent=title;content.replaceChildren();dialog.showModal();dialog.scrollTop=0
}
$('pics').onclick=async()=>{
 const pics=await fetch('models/shop-photos.txt').then(res=>res.json())
 popup('Hai góc tham khảo')
 for(const src of pics){const im=new Image();im.src='data:image/png;base64,'+src;im.className='shopPhoto';content.append(im)}
}
async function start(){
 const [glb,rows]=await Promise.all([new GLTFLoader().loadAsync('models/shop.glb'),fetch('catalog.json').then(res=>res.json())])
 const root=glb.scene.children[0],pieces=[...root.children].slice(1),previews=new Map(),tags=new Map()
 scene.add(root)
 const small=new T.Scene(),sc=new T.OrthographicCamera(-1,1,1,-1,.01,60)
 light(small,false);r.setSize(144,144,false)
 for(const obj of root.children){
 obj.castShadow=obj.receiveShadow=true
 const {tag}=obj.userData
 if(!pieces.includes(obj))continue
 if(!tags.has(tag)){
 tags.set(tag,[])
 const copy=obj.clone(false),bounds=new T.Box3().setFromObject(copy,true)
 copy.position.sub(bounds.getCenter(v()))
 small.add(copy)
 sc.position.set(4,4,9);sc.lookAt(0,0,0);sc.zoom=1.46/Math.max(...bounds.getSize(v()).toArray())
 sc.updateProjectionMatrix();r.render(small,sc)
 previews.set(tag,canvas.toDataURL());small.remove(copy)
 }
 tags.get(tag).push(obj)
 }
 root.updateMatrixWorld(true)
 for(const obj of pieces)if(obj.userData.parent)root.getObjectByName(obj.userData.parent).attach(obj)
 const state=()=>pieces.map(o=>[o.position.x,o.position.z,o.rotation.y]),defaults=state()
 function restore(o,p){o.position.x=p[0];o.position.z=p[1];o.rotation.y=p[2]}
 try{
 const saved=JSON.parse(localStorage.getItem(mapKey))
 if(saved?.length===pieces.length&&saved.every(p=>p.length===3&&p.every(Number.isFinite)))pieces.forEach((o,i)=>restore(o,saved[i]))
 }catch{}
 resize();angle(0);$('notice').hidden=true
 let selected=null,helper
 function info(o){
 const {tag,key,kind}=o.userData,all=tags.get(tag)
 const ref=rows.find(a=>a.key===key)
 const a={...ref,vi:tag,preview:previews.get(tag),group:kind}
 const places=all.map(t=>{let pos=t.getWorldPosition(v());return {text:'X '+(pos.x+2).toFixed(2)+' · Y '+(pos.z+2).toFixed(2)+' · Cao '+pos.y.toFixed(2)}})
 return {a,places,selected:places[all.indexOf(o)],mode:'Dựng theo ảnh',local:true}
 }
 function select(o){
 stopTracking()
 selected=o;helper?.removeFromParent();helper?.dispose();helper=null
 $('shopEdit').hidden=!o;$('status').hidden=!!o
 if(o){
 $('shopName').textContent=o.userData.tag+'  ×'+tags.get(o.userData.tag).length+'  ›'
 helper=new T.BoxHelper(o,0xffce62);scene.add(helper)
 }
 draw()
 }
 $('shopClose').onclick=()=>select(null)
 $('shopName').onclick=()=>inspect.details(info(selected))
 contextTarget($('shopName'),()=>info(selected),inspect)
 $('turn').onclick=()=>{selected.rotation.y+=Math.PI/2;select(selected)}
 $('revert').onclick=()=>{restore(selected,defaults[pieces.indexOf(selected)]);select(selected)}
 for(const b of document.querySelectorAll('[data-dir]'))b.onclick=()=>{
 const [x,z]=[[-1,0],[0,-1],[0,1],[1,0]][+b.dataset.dir]
 const p=selected.getWorldPosition(v()).add(v(x*.125,0,z*.125))
 if(Math.abs(p.x)>2||Math.abs(p.z)>2)return message('Đã tới mép nền')
 selected.position.copy(selected.parent.worldToLocal(p));select(selected)
 }
 const ray=new T.Raycaster()
 let down
 canvas.addEventListener('pointerdown',e=>{down=[e.clientX,e.clientY,e.button]})
 canvas.addEventListener('contextmenu',e=>e.preventDefault())
 canvas.addEventListener('pointerup',e=>{
 if(!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>4)return
 const box=canvas.getBoundingClientRect()
 ray.setFromCamera(new T.Vector2((e.clientX-box.left)/box.width*2-1,1-(e.clientY-box.top)/box.height*2),cam)
 const o=ray.intersectObjects(pieces,false)[0]?.object
 if(down[2]===2){if(o)inspect.quick(e,info(o))}
 else select(o)
 down=null
 })
 const store=progressStore(mapKey)
 $('stock').onclick=()=>{
 popup('17 vật phẩm · '+tags.size+' loại')
 for(const [tag,all] of tags){
 const row=document.createElement('div');row.className='row shopRow'
 const pic=document.createElement('button'),im=new Image(),name=document.createElement('button')
 im.src=previews.get(tag);pic.append(im);pic.title='Chọn '+tag
 pic.onclick=()=>{dialog.close();select(all[0])}
 name.textContent=tag+'  ×'+all.length+' ›';name.onclick=()=>inspect.details(info(all[0]))
 let scroll=0
 row.append(pic,name)
 content.append(row,trackRow({store,name:tag,keys:all.map(o=>'shop:'+pieces.indexOf(o)),
  start:()=>{scroll=dialog.scrollTop;dialog.close();select(null)},
  point:i=>locateModel(all[i],scene,cam,controls,draw,info(all[i]).selected.text),
  back:()=>{dialog.showModal();dialog.scrollTop=scroll}
 }))
 }
 }
 $('save').onclick=()=>{try{localStorage.setItem(mapKey,JSON.stringify(state()));message('Đã lưu cửa tiệm trên máy')}catch{message('Không đủ dung lượng lưu')}}
 $('exportShop').onclick=async()=>{
 const file=await new GLTFExporter().parseAsync(root,{binary:true}),a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([file]));a.download='Tiem-pho-cu.glb';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
 }
}
start().catch(e=>{console.error(e);$('notice').textContent='Không mở được tiệm. '+e.message})
