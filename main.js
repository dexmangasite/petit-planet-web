import {outline,placedKey,progressStore,stopTracking} from './tracking.js'
import previousDecor from './decor-keys.json'
import {isTable,isAccessory,onTable,assetSize,planSizes,planFit,modelFile,footprint,landing,crossing,support,levelAt} from './placement.js'
import {openCounts} from './map-counts.js'
import {installation} from './install.js'
import illusionn from './illusionn.json'
import {sites,landmark,frost} from './illusionn-sites.js'
import {installAtlas} from './illusionn-atlas.js'
import {homes,houseById,isHome,entry,entryCells,doorOK,blocksDoor,splitMap,readMap,heyuParts} from './housing.js'
import {fromHeyu,thumbnails} from './home-view.js'
import falls from './Tiem-ben-thac.json'
import glenn from './Ben-Hoa-Moc.json'
import {showGlenn} from './glenn.js'
import bietvien from './Thanh-Khe-Biet-Vien-Heyu.json'
import harumi from './Pho-Hoa-Harumi.json'
import thanhkhe from './Vuon-Thanh-Khe.json'
import {inspector,contextTarget} from './inspector.js'
import {flat,hills,STEP,MIN,MAX,wet,floorY,paintStroke,slots,brushCells,joinCells} from './terrain.js'
import {initMaps,openMaps,mapKey,template} from './maps.js'
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {View} from './view.js'
import {N,D,setSize,sizeOK,sizeLabel} from './grid.js'
import {initial} from './island.js'
import {createElement,Undo2,Redo2,CircleHelp,FolderOpen,Save,Layers,Box,Grid3x3,PackageOpen,Scan,Plus,Minus,ScanEye,X,RotateCw,Copy,Trash2,Check,Download,Maximize2,ChevronDown,Search,SlidersHorizontal} from 'lucide'
const icons={Undo2,Redo2,CircleHelp,FolderOpen,Save,Layers,Box,Grid3x3,PackageOpen,Scan,Plus,Minus,ScanEye,X,RotateCw,Copy,Trash2,Check,Download,Maximize2,ChevronDown,Search,SlidersHorizontal}
const $=id=>document.getElementById(id),bind=(id,f)=>$(id).onclick=f
document.querySelectorAll('[i]').forEach(t=>t.replaceWith(createElement(icons[t.getAttribute('i')])))
const canvas=$('world'),list=$('list'),body=document.body,d=$('dialog'),section=d.querySelector('section')
const mobile=()=>innerWidth<=990,base='https://mumu-petitplanet.com'
const norm=s=>s.toLowerCase().replaceAll('đ','d').normalize('NFD').replace(/[\u0300-\u036f]/g,'')
const modelLabel=a=>a.revision===10?'3D · phỏng dựng':label[a.level]
const label={bot:'Mẫu thực vật',hand:'Dựng riêng',concept:'Mẫu theo loại'}
const url=a=>a.preview?a.preview:a.id==='shop'?'shop-icon.svg':'thumbs/'+a.id+'.webp?v=10',key=mapKey
const decorGroups=['Tất cả','Ghế ngồi','Bàn và tủ','Ngoài trời','Thực vật','Đèn','Giường và tắm','Trang trí','Thiết bị','Tường và sàn','Khác']
const plantsGroups=['Tất cả','Cây','Bụi','Cỏ và nấm','Hoa','Cây trồng','Vua']
const query=new URLSearchParams(location.search)
const preset={falls,thanhkhe,illusionn,harumi,bietvien,glenn}[template]
const presetTitle={glenn:'Bến Hoa Mộc',bietvien:'Thanh Khê · Biệt viện Heyu',harumi:'Phố hoa Harumi',thanhkhe:'Vườn Thanh Khê',illusionn:'illusionn',falls:'Tiệm bên thác'}[template]
if(preset)setSize(preset.width,preset.depth)
if(template==='empty'&&sizeOK(+query.get('w'))&&sizeOK(+query.get('d')))setSize(+query.get('w'),+query.get('d'))
let surface=flat()
let nature=true,groups=plantsGroups,levels=hills(),earth=false,mode='up',stroke
let v,rows,group=groups[0],visible=[],shown=0,online=true,items=[],undo=[],redo=[],draft=null,slot=-1,ghost,drag,lastToken=0,wait=0,timer,zoomBefore
const loader=new GLTFLoader(),models=new Map(),data=new Map()
const inspect=inspector()
let cap=null,noTrees=false,refreshFrame,origin={x:0,z:0}
const shopItem={id:'shop',vi:'Tiệm tạp hóa phố cũ',en:'Mẫu từ hai ảnh tham khảo',mtype:'Công trình',group:'Ngoài trời',dims:[4,4],size:[4,3.6,4],level:'hand',layer:1,preview:'shop-icon.svg',key:'shop'}
data.set(shopItem.id,shopItem)
for(const a of sites)data.set(a.id,a)
for(const a of homes)data.set(a.id,a)
let totals=new Map()
function quantities(){
 totals=new Map()
 $('mapStock').disabled=false
 $('mapStock').querySelector('b').textContent=items.length.toLocaleString('vi-VN')
 for(const p of items)totals.set(p.id,(totals.get(p.id)||0)+1)
 for(const card of list.querySelectorAll('.item'))badge(card)
}
function badge(card){
 const n=totals.get(card.dataset.id)||0
 const qty=card.querySelector('.itemQty')
 qty.textContent='×'+n;qty.hidden=!n
 qty.title='Đã đặt trên bản đồ · '+n
}
function infoFor(a,index=-1){
 const places=[]
 let selected
 items.forEach((p,i)=>{
 if(p.id!==a.id)return
 const pos={text:(p.evidence==='near'?'Ước tính · ':'')+'X '+(p.x+1)+' · Y '+(p.z+1)+' · Cao '+levelAt(a,p,levels)*STEP+' ô · '+(90*p.turn)+'°'+(planSizes[a.key]?' · '+dims(p).join('×')+(planFit(a,p)?' Heyu':' kho'):'')+(tableOf(p)?' · Trên bàn':'')}
 places.push(pos);if(index===i)selected=pos
 })
 if(planSizes[a.key])return {a,places,selected,mode:modelLabel(a),local:!online,extra:[['Bản vẽ Heyu',planSizes[a.key].join(' × ')+' ô'],['Cách đặt','Dùng nút đổi kích thước dưới tên món để chọn cỡ kho hoặc bản vẽ Heyu.']]}
 if(a.site)return {a,places,selected,mode:'Mốc 3D ước tính',local:true}
 if(isHome(a))return {a,places,selected,mode:'Nhà ở · phỏng theo ảnh',local:true,extra:[['Chủ nhà',a.resident],['Trong nhà',a.inside],['Chi phí',a.price?a.price.toLocaleString('vi-VN')+' Dough':''],['Yêu cầu',a.req]]}
 return {a,places,selected,mode:modelLabel(a),local:!online}
}
function inspectScene(e){
 if(v.solo){inspect.quick(e,infoFor(v.solo,slot));return}
 const hit=v.itemAt(e,ghost)
 if(!hit)return
 const index=hit===ghost?slot:hit.userData.slot
 const p=hit===ghost?draft:items[index]
 if(p)inspect.quick(e,infoFor(data.get(p.id),index))
}
bind('name',()=>{if(draft)inspect.details(infoFor(data.get(draft.id),slot))})
contextTarget($('name'),()=>infoFor(data.get(draft.id),slot),inspect)
function notice(s,t=2200){
 clearTimeout(timer);$('notice').hidden=!s;$('notice').textContent=s
 if(t)timer=setTimeout(()=>$('notice').hidden=true,t)
}
function dialog(title,msg=''){
 d.querySelector('h2').textContent=title;section.innerHTML=msg;d.showModal()
}
function option(s,f){let el=document.createElement('button');el.textContent=s;el.onclick=()=>{d.close();f()};section.append(el)}
bind('close',()=>d.close())
function link(s,href){let a=document.createElement('a');a.href=href;a.target='_blank';a.rel='noreferrer';a.textContent=s;section.append(a)}
function download(file,arg){
 const a=document.createElement('a');a.download=file
 a.href=typeof arg==='string'?arg:URL.createObjectURL(arg)
 a.click()
 if(a.href.startsWith('blob:'))setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
async function model(id,p=data.get(id)){
 const a=data.get(id),custom=isHome(p)||!a.revision&&p.style==='heyu'&&heyuParts[a.key]!==undefined
 const winter=template==='illusionn'||items.some(q=>q.id==='ill-hall')
 const local=a.site
 const modelKey=planFit(a,p)?modelFile(a,p):id==='house-heyu'&&p.style==='heyu'?'scene:heyu-original':local?'landmark:'+id:winter&&a.group==='Cây'?'snow:'+id:custom?'scene:'+id:id
 if(!models.has(modelKey)){
 models.set(modelKey,(local?Promise.resolve({scene:landmark(a)}):custom?fromHeyu(loader,a,p).then(scene=>({scene})):loader.loadAsync('models/'+modelFile(a,p)+'?v=10')).then(({scene})=>{
 const box=new T.Box3().setFromObject(scene,true),center=box.getCenter(new T.Vector3())
 if(id==='shop')scene.position.y=-box.min.y
 else scene.position.sub(new T.Vector3(center.x,box.min.y,center.z))
 scene.traverse(m=>{if(m.isMesh)m.castShadow=m.receiveShadow=true})
 let pivot=new T.Group();pivot.add(scene);if(winter&&a.group==='Cây'&&a.key!=='bamboo')frost(pivot);return pivot
 }).catch(e=>{models.delete(modelKey);throw e}))
 }
 return (await models.get(modelKey)).clone()
}
function dims(p){
 return footprint(data.get(p.id),p)
}
function under(p){return slots(p,dims(p))}
function even(p,H=levels,S=surface){
 const a=data.get(p.id)
 if(planFit(a,p)&&crossing(a))return landing(a,p,H,S).ok
 const c=under(p)
 return c.every(i=>H[i]===H[c[0]])
}
const aquatic=p=>/bridge|skiff|rowboat/.test(p.id)
function positionable(p,S=surface){return aquatic(p)||under(p).every(i=>!wet(S[i]))}
function tableOf(p){
 if(isAccessory(data.get(p.id)))return items.find(q=>onTable(p,q,data))
}
function passengerOf(index){
 const table=items[index]
 return table&&isTable(data.get(table.id))?items.findIndex(q=>onTable(q,table,data)):-1
}
function yOf(p){
 const host=tableOf(p)
 return support(data.get(p.id),p,levels,surface).y+(host?data.get(host.id).size[1]:0)
}
function valid(p,except=-1,all=items,H=levels,S=surface,loading=false){
 const [w,h]=dims(p),layer=data.get(p.id).layer
 if(p.x<0||p.z<0||p.x+w>N||p.z+h>D||!even(p,H,S)||!positionable(p,S))return false
 // Reading a legacy layout must not discard it for an old decorative crossing.
 const a=data.get(p.id)
 if(!loading&&crossing(a)&&!landing(a,p,H,S).ok)return false
 if(isHome(p)&&!doorOK(p,H,S))return false
 const carried=p===draft&&except>=0?passengerOf(except):-1
 return !all.some((q,i)=>{
 if(i===except||i===carried||data.get(q.id).layer!==layer)return false
 if(onTable(p,q,data)||carried<0&&onTable(q,p,data))return false
 if(isHome(p)&&(q.resident===p.resident||blocksDoor(p,q,dims))||isHome(q)&&blocksDoor(q,p,dims))return true
 let [a,b]=dims(q)
 return p.x<q.x+a&&p.x+w>q.x&&p.z<q.z+b&&p.z+h>q.z
 })
}
function put(root,p){
 const [w,h]=dims(p),a=data.get(p.id)
 root.position.set(p.x+w/2-N/2,a.layer?.031:.018,p.z+h/2-D/2)
 if(a.layer)for(const q of items){
  const tile=data.get(q.id)
  if(tile.layer)continue
  const [x,z]=dims(q)
  if(p.x<q.x+x&&p.x+w>q.x&&p.z<q.z+z&&p.z+h>q.z)root.position.y=Math.max(root.position.y,.018+tile.size[1])
 }
 const table=tableOf(p)
 if(table)root.position.y+=data.get(table.id).size[1]
 const base=support(a,p,levels,surface)
 root.scale.y=base.scaleY
 root.position.y+=base.y
 root.rotation.y=p.turn*Math.PI/2
}
function showLayers(){
 const reduced=cap!==null
 const H=reduced?levels.map(h=>Math.min(h,cap)):levels
 const S=reduced?surface.map((k,i)=>levels[i]>cap&&k!==16?(template==='illusionn'?4:0):k):surface
 v.relief.fill(H,S,v.grid)
 v.assets.children.forEach((root,i)=>{
 const p=items[i]
 if(!p)return
 root.visible=i!==slot&&(!reduced||levelAt(data.get(p.id),p,levels)<=cap)&&(!noTrees||data.get(p.id).group!=='Cây')
 })
 v.draw(true)
}
function clearCut(){
 if(cap===null&&!noTrees)return
 cap=null;noTrees=false
 document.querySelectorAll('[data-cap]').forEach(b=>b.classList.toggle('on',b.dataset.cap==='all'))
 $('canopy')?.classList.remove('on')
 showLayers()
}
async function draw(){
 stopTracking()
 refreshFrame?.();quantities()
 clearCut();v.relief.fill(levels,surface,v.grid);$('status').textContent=(preset?(presetTitle)+' · ':'')+sizeLabel()
 let token=++lastToken
 $('undo').disabled=!undo.length;$('redo').disabled=!redo.length
 let chunks=await Promise.all(items.map(p=>model(p.id,p)))
 if(token!==lastToken)return
 v.assets.clear()
 chunks.forEach((root,i)=>{
 const p=items[i],a=data.get(p.id)
 put(root,p);root.userData.slot=i;root.visible=i!==slot
 if(a.layer){
 const size=assetSize(a,p);let shade=v.shade.clone();shade.scale.set(size[0]*1.5,1,size[2]*1.5);shade.position.y=.012;shade.raycast=()=>{};root.add(shade)
 }
 v.assets.add(root)
 })
 v.draw(true)
}
function chooseCell(p,pt){
 const [w,h]=dims(p)
 p.x=Math.max(0,Math.min(N-w,Math.round((pt.x-w/2)*2)/2))
 p.z=Math.max(0,Math.min(D-h,Math.round((pt.z-h/2)*2)/2))
}
function nearest(p,pt){
 chooseCell(p,pt)
 const asset=data.get(p.id)
 if(isAccessory(asset)){
  const dist=t=>(t.x-p.x)**2+(t.z-p.z)**2
  const host=items.filter(t=>isTable(data.get(t.id))&&dist(t)<=9)
   .sort((a,b)=>dist(a)-dist(b)).find(t=>valid({...p,x:t.x,z:t.z}))
  if(host){p.x=host.x;p.z=host.z;return}
 }
 if(valid(p))return
 if(crossing(asset)){
  const start=p.turn
  let best=null,distance=Infinity
  for(let n=0;n<4;n++){
   const turn=(start+n)%4,q={...p,turn},[w,d]=dims(q)
   const inset=planFit(asset,p) ? .5 : 0
   for(let x=turn%2?inset:0;x<=N-w;x++)for(let z=turn%2?0:inset;z<=D-d;z++){
    const r=(x+w/2-pt.x)**2+(z+d/2-pt.z)**2
    if(r>=distance)continue
    q.x=x;q.z=z
    if(valid(q)){best={x,z,turn};distance=r}
   }
  }
  if(best)Object.assign(p,best)
  return
 }
 const [w,h]=dims(p)
 const all=[]
 for(let x=0;x<=N-w;x+=.5)for(let z=0;z<=D-h;z+=.5)all.push({x,z,d:(x+w/2-pt.x)**2+(z+h/2-pt.z)**2})
 let q=all.sort((a,b)=>a.d-b.d).find(c=>valid({...p,x:c.x,z:c.z}))
 if(q){p.x=q.x;p.z=q.z}
}
function move(pt){
 if(!draft||v.solo)return
 if(pt)chooseCell(draft,pt)
 let [w,h]=dims(draft),ok=valid(draft,slot)
 if(ghost){
  put(ghost,draft)
  const child=v.assets.children[passengerOf(slot)]
  if(child){
   child.position.copy(ghost.position)
   child.position.y+=data.get(draft.id).size[1]
  }
 }
 const a=data.get(draft.id)
 if(isAccessory(a))$('spec').textContent=tableOf(draft)?'Trên '+data.get(tableOf(draft).id).vi:'Đặt trên đất hoặc giữa bàn 1 × 1'
 if(planSizes[a.key]){
  $('spec').textContent=w+' × '+h+' ô · '+(planFit(a,draft)?'Bản vẽ Heyu':'Cỡ kho')
  $('fitMode').textContent=planFit(a,draft)?'Đổi sang cỡ kho · '+a.dims.join(' × '):'Dùng tỷ lệ bản vẽ Heyu · '+planSizes[a.key].join(' × ')
 }
 if(crossing(a)){
  const r=landing(a,draft,levels,surface)
  $('spec').textContent=w+' × '+h+' ô · '+(r.ok?(a.mtype==='Cầu'?'Đủ hai bờ':'Lên '+r.delta*STEP+' ô'):r.hint)
 }
 v.door.visible=isHome(draft)
 if(v.door.visible){
 const e=entry(draft)
 v.door.scale.set(e.w,.85,e.d)
 v.door.position.set(e.x+e.w/2-N/2,yOf(draft)+.155,e.z+e.d/2-D/2)
 v.door.material.color.set(ok?0x47d6ff:0xff5a47)
 }
 v.marker.visible=true;v.marker.scale.set(w,1,h)
 v.marker.position.set(draft.x+w/2-N/2,.118+yOf(draft),draft.z+h/2-D/2)
 v.marker.material.color.set(ok?0x4ff6a0:0xff4451)
 $('ok').disabled=!ok;$('ok').querySelector('span').textContent=ok?(slot===-1?'Đặt':'Xác nhận'):!positionable(draft)?'Mặt nước':crossing(a)&&!landing(a,draft,levels,surface).ok?'Kiểm tra mép':even(draft)?(isHome(draft)?'Kiểm tra cửa':items.some(q=>isHome(q)&&blocksDoor(q,draft,dims))?'Chắn cửa':'Trùng ô'):planFit(a,draft)?'Kiểm tra mép':'Nền lệch'
 v.draw(true)
}
function exitPreview(){
 if(!v.solo)return
 v.focus.clear();v.solo=null;v.stage.visible=true
 Object.assign(v,zoomBefore)
 $('compare').hidden=false;$('compare').hidden=true
 $('edit').hidden=false;$('preview').classList.remove('on');if(ghost)ghost.visible=true
 move();v.draw(true)
}
function cancel(){
 wait++;exitPreview()
 if(slot>=0&&v.assets.children[slot])v.assets.children[slot].visible=true
 const child=passengerOf(slot)
 if(child>=0&&v.assets.children[child])put(v.assets.children[child],items[child])
 slot=-1;ghost?.removeFromParent();ghost=null;draft=null;v.marker.visible=false;v.door.visible=false;v.paint=false
 $('act').hidden=true;body.classList.remove('editing');list.querySelector('.active')?.classList.remove('active')
 notice('');v.draw(true)
}
async function pick(a,index=-1,clone=null){
 stopTracking()
 clearCut()
 if(earth)setEarth(false)
 let inspect=!!v.solo
 cancel()
 const token=++wait
 body.classList.remove('expanded');$('more').hidden=true;$('filter').classList.remove('on')
 if(mobile())body.classList.add('collapsed')
 body.classList.add('editing')
 slot=index
 draft=index>=0?{...items[index]}:{id:a.id,turn:clone?.turn||0,x:0,z:0}
 if(isHome(a)){
 const [w,h]=dims(draft)
 const mid={x:draft.x+w/2,z:draft.z+h/2}
 draft.id=a.id;draft.resident=a.resident
 if(index>=0)chooseCell(draft,mid)
 }
 if(index<0&&planSizes[a.key]&&(!clone||clone.fit==='heyu'))draft.fit='heyu'
 $('fitMode').hidden=!planSizes[a.key]
 if(clone?.style==='heyu')draft.style='heyu'
 if(index<0)nearest(draft,clone?{x:clone.x+1,z:clone.z+1}:{x:N/2+v.target.x,z:D/2+v.target.z+1.5})
 else v.assets.children[index].visible=false
 $('ref').title=a.site?'Đối chiếu minimap':isHome(a)?'Xem ngoại thất nhà':'So với ảnh MuMu'
 $('remove').title=isHome(a)?'Gỡ nhà khỏi bản đồ':'Xóa'
 $('act').hidden=false;$('mini').src=url(a);$('name').textContent=a.vi;$('name').title='Xem chi tiết · '+a.en
 $('act').classList.toggle('hasReference',!!a.photo)
 $('miniSource').hidden=!a.photo
 if(a.photo){$('miniSource').src=base+a.photo;$('miniSource').onerror=()=>$('miniSource').hidden=true}
 $('spec').textContent=isHome(a)?a.resident+' · '+a.dims.join(' × ')+' ô · Chừa lối vào':a.dims.join(' × ')+' ô'+(a.foot?'':' ước tính')+' · Đã đặt ×'+(totals.get(a.id)||0)
 if(a.photo)$('spec').textContent=(a.foot?'':'~')+a.dims.join(' × ')+' · '+modelLabel(a)+' · ×'+(totals.get(a.id)||0)
 $('copy').hidden=index<0||isHome(a);$('remove').hidden=index<0;v.paint=true
 list.querySelector('[data-id="'+a.id+'"]')?.classList.add('active')
 move()
 try{
 const root=await model(a.id,draft)
 if(token!==wait)return
 ghost=root;v.scene.add(root);move()
 if(inspect)compare()
 else notice('Kéo mẫu hoặc chạm vào ô muốn đặt',1700)
 }catch(err){cancel();notice('Không đọc được mô hình '+a.vi)}
}
function referenceCamera(a){
 v.home()
 v.target.y=a.size[1]/2
 v.el=a.key==='f3848'?.04:a.key==='f4674'?.14:.37
 v.az=a.key==='f3848'?0:a.key==='f4674'?.523:.434
 v.draw()
}
function compare(){
 if(v.solo){exitPreview();return}
 if(!draft||!ghost)return
 notice('')
 const a=data.get(draft.id)
 zoomBefore={target:v.target,az:v.az,el:v.el,zoom:v.zoom}
 const measured={...a,dims:planFit(a,draft)||a.dims,size:assetSize(a,draft)}
 v.solo=measured;v.stage.visible=false;ghost.visible=false;v.marker.visible=false;v.door.visible=false
 let main=ghost.clone();main.visible=true;main.position.set(0,0,0);main.rotation.set(0,0,0)
 main.scale.y=1;v.focus.add(main);referenceCamera(measured)
 $('sourceImg').hidden=false;$('sourceImg').onerror=()=>{$('sourceImg').hidden=true;$('sourceLink').textContent='Ảnh chưa tải · Mở MuMu ↗'};$('sourceLink').textContent='Xem trên MuMu ↗'
 if(isHome(a)){
 $('sourceImg').src=a.preview;$('sourceLink').href=a.page;$('sourceLink').textContent='Hồ sơ trên Game8 ↗'
 }else if(a.site){
 $('sourceImg').src='illusionn.png';$('sourceLink').href='illusionn.png';$('sourceLink').textContent='Xem minimap ↗'
 }else if(a.id==='shop'){
 $('sourceImg').src=a.preview;$('sourceLink').href='?map=shop';$('sourceLink').textContent='Mở tiệm và hai ảnh mẫu ↗'
 }else{$('sourceImg').src=base+a.photo;$('sourceLink').href=a.page}
 $('compare').querySelector('strong').textContent=a.site?'illusionn':isHome(a)?a.vi:a.id==='shop'?'Phố cũ':'MuMu'
 $('measure').textContent=(a.key||a.en)+' · '+a.mtype+' · '+modelLabel(a)+' · '+measured.dims.join(' × ')+(planFit(a,draft)?' ô · Heyu':a.foot?' ô tham khảo':' ô ước tính')
 $('download').hidden=!!a.site||isHome(a)||draft.style==='heyu'&&!a.revision
 $('compare').hidden=false;$('edit').hidden=true;$('preview').classList.add('on')
 v.draw(true)
}
bind('sourceImg',()=>{
 if(!v.solo)return
 if(v.solo.site||isHome(v.solo)||v.solo.id==='shop')return $('sourceLink').click()
 dialog(v.solo.vi)
 const img=new Image();img.referrerPolicy='no-referrer';img.className='bigpic';img.src=base+v.solo.photo;section.append(img);link('Xem trên MuMu ↗',v.solo.page)
})
function snapshot(){return {items,levels,surface,width:N,depth:D,origin}}
function saveState(){
 const result=splitMap(items,levels,surface)
 if(template==='illusionn'||origin.x||origin.z)result.origin=origin
 return result
}
function remember(){undo.push(snapshot());if(undo.length>60)undo.shift();redo=[]}
function update(next,H=levels,S=surface,w=N,d=D,offset=origin){
 remember();cancel();setSize(w,d);origin=offset;v.paint=earth;v.relief.hover([]);surface=S;items=next;levels=H;draw()
}
function back(from,to){if(!from.length)return;stroke=null;cancel();to.push(snapshot());const state=from.pop();if(N!==state.width||D!==state.depth){setSize(state.width,state.depth);v.home()}
 origin=state.origin;items=state.items;levels=state.levels;surface=state.surface;v.paint=earth;v.relief.hover([]);draw()}
function setEarth(open){
 clearCut();cancel();stroke=null;earth=open;v.paint=open;v.relief.hover([],levels)
 $('land').classList.toggle('on',open);$('earth').hidden=!open
 if(open&&mobile())menu(false)
 v.draw()
}
bind('land',()=>setEarth(!earth));bind('earthClose',()=>setEarth(false))
const grounds=['Cỏ','Đất','Sông','Hồ','Tuyết','Cát','Đường nhựa','Gạch đỏ','Đá lát','Đất trồng','Luống hoa','Sàn gỗ','Viền vườn','Sân lát','Đá xanh','Cầu tàu','Chưa xác định']
const materials=document.createElement('select')
materials.id='surfaceType';materials.setAttribute('aria-label','Tô mặt nền')
materials.add(new Option('Tô mặt nền…',''))
;['snow','sand','road','brick','stone','field','bed','wood','border','plaza','frost','pier','unknown'].forEach((val,i)=>materials.add(new Option(grounds[i+4],val)))
$('earthHelp').before(materials)
materials.onchange=()=>{
 if(!materials.value){document.querySelector('[data-tool=grass]').click();return}
 mode=materials.value
 document.querySelectorAll('[data-tool]').forEach(t=>t.classList.remove('on'))
 $('earthHelp').textContent=mode==='unknown'?'Tô đỏ sẫm vùng chưa xác định.':'Kéo để tô nền, giữ nguyên độ cao.'
}
for(let b of document.querySelectorAll('[data-tool]'))b.onclick=()=>{
 materials.value='';mode=b.dataset.tool;for(let q of document.querySelectorAll('[data-tool]'))q.classList.toggle('on',q===b)
 const hints={river:'Kéo vẽ sông. Nước nối qua hai tầng sẽ tạo thác.',lake:'Chấm hoặc kéo tạo hồ phẳng theo tầng của ô đầu.',dirt:'Tô đất nâu hoặc lấp nước bằng đất.',grass:'Phủ cỏ lên đất hoặc lấp nước.',up:'Kéo để nâng ½ ô. Giữ Alt để xoay.',down:'Kéo để hạ ½ ô. Thấp nhất là −2 ô.',hill:'Tạo gò tròn. Cọ lớn cho đỉnh cao hơn.',flat:'Kéo từ ô mẫu để san về cùng độ cao.',level:'Chọn độ cao từ −2 đến +4 ô rồi tô lên đảo.'}
 $('earthHelp').textContent=hints[mode]
 if(['lake','hill'].includes(mode)&&+$('brush').value<3)$('brush').value='5'
 if(mode==='river'&&+$('brush').value>3)$('brush').value='1'
}
for(const o of $('height').options)o.textContent=(+o.value>0?'+':'')+(+o.value*STEP)+' ô'
$('height').onchange=()=>document.querySelector('[data-tool=level]').click()
$('brush').onchange=()=>{if(['lake','hill'].includes(mode)&&+$('brush').value<3)$('brush').value='3'}
function terrainInput(e,begin=false){
 const pt=v.point(e)
 if(!pt){v.relief.hover([]);v.draw();return}
 const i=Math.floor(pt.z)*N+Math.floor(pt.x),width=+$('brush').value,cells=brushCells(i,width,mode)
 if(begin){
 const protectedItems=items.filter(p=>crossing(data.get(p.id))&&landing(data.get(p.id),p,levels,surface).ok)
 const groups=joinCells(items.filter(p=>!protectedItems.includes(p)),dims)
 const blocked=new Set(items.filter(p=>!aquatic(p)).flatMap(under))
 for(const p of items.filter(isHome)){
 const union=[...new Set([...under(p),...entryCells(p)].flatMap(j=>groups[j]))]
 for(const j of union){groups[j]=union;blocked.add(j)}
 }
 stroke=paintStroke(levels,surface,groups,blocked,i,mode,width,+$('height').value)
 stroke.protectedItems=protectedItems
 }
 const old=stroke?.protectedItems.length?[stroke.H.slice(),stroke.S.slice()]:null
 const changed=stroke?.line(i)
 if(changed&&old&&stroke.protectedItems.some(p=>!landing(data.get(p.id),p,stroke.H,stroke.S).ok)){
  for(let j=0;j<stroke.H.length;j++){stroke.H[j]=old[0][j];stroke.S[j]=old[1][j]}
  notice('Giữ nguyên hai đầu cầu và bậc thang',1500);return
 }
 if(stroke?.skipped&&!stroke.warned){notice('Bỏ qua ô có vật phẩm trên cạn');stroke.warned=true}
 if(changed){
 if(!stroke.changed){remember();levels=stroke.H;surface=stroke.S;stroke.changed=true}
 v.relief.fill(levels,surface,v.grid)
 v.assets.children.forEach((r,j)=>{if(items[j])put(r,items[j])})
 $('undo').disabled=false;$('redo').disabled=true
 }
 $('altitude').textContent=grounds[surface[i]]+' · Cao '+levels[i]*STEP+' ô · '+(i%N+1)+', '+(Math.floor(i/N)+1)
 v.relief.hover(cells,levels,surface);v.draw(changed)
}
canvas.onpointerleave=()=>{if(earth){v.relief.hover([],levels);v.draw()}}
bind('undo',()=>back(undo,redo));bind('redo',()=>back(redo,undo))
bind('ok',()=>{
 if(!draft||!valid(draft,slot))return
 let next=items.slice(),isNew=slot<0
 const home=isHome(draft)
 const checkId=isNew?'new-'+Date.now()+'-'+Math.random().toString(36).slice(2):placedKey(items[slot],origin)
 const child=passengerOf(slot)
 if(child>=0)next[child]={...items[child],x:draft.x,z:draft.z,checkId:placedKey(items[child],origin)}
 next[isNew?next.length:slot]={...draft,checkId}
 update(next)
 notice(home?'Đã cập nhật nhà ở':isNew?'Đã đặt vật phẩm':'Đã cập nhật vị trí',1300)
})
bind('cancel',cancel);bind('copy',()=>pick(data.get(draft.id),-1,draft))
bind('remove',()=>{if(slot>=0)update(items.filter((_,i)=>i!==slot))})
bind('rot',()=>{if(!draft)return;let [w,h]=dims(draft)
 const point={x:draft.x+w/2,z:draft.z+h/2}
 draft.turn=(draft.turn+1)%4;move(point)})
bind('ref',compare);bind('preview',compare)
bind('download',()=>{if(draft){const file=modelFile(data.get(draft.id),draft);download(file,'models/'+file+'?v=10')}})
bind('fitMode',async()=>{
 if(!draft||v.solo)return
 const a=data.get(draft.id),[w,h]=dims(draft),pt={x:draft.x+w/2,z:draft.z+h/2},token=++wait
 const next={...draft}
 if(planFit(a,next))delete next.fit
 else next.fit='heyu'
 try{
  const root=await model(a.id,next)
  if(token!==wait||!draft)return
  draft.fit=next.fit
  ghost?.removeFromParent();ghost=root;v.scene.add(root)
  chooseCell(draft,pt)
  if(slot<0&&!valid(draft))nearest(draft,pt)
  move()
 }catch{notice('Không tải được cỡ mẫu đã chọn',2000)}
})
function menu(open){body.classList.toggle('collapsed',!open);body.classList.remove('expanded');$('more').hidden=true;$('filter').classList.remove('on')}
bind('show',()=>{if(earth)setEarth(false);menu(true)});bind('hide',()=>menu(false))
bind('tiles',()=>{body.classList.toggle('expanded');if(!body.classList.contains('expanded'))$('more').hidden=true})
bind('filter',()=>{
 $('more').hidden=!$('more').hidden
 $('filter').classList.toggle('on',!$('more').hidden)
 if(mobile())body.classList.toggle('expanded',!$('more').hidden)
})
bind('clear',()=>{for(let id of ['q','mode','type','set','kind'])$(id).value='';group=groups[0];refresh()})
bind('online',()=>{online=!online;$('online').textContent=online?'Hiện mẫu 3D':'Hiện ảnh MuMu';$('photoMode').textContent=online?'Ảnh MuMu · trực tuyến':'Mẫu 3D · trên máy';$('online').setAttribute('aria-pressed',String(online));refresh()})
function cards(){
 let frag=document.createDocumentFragment()
 for(const a of visible.slice(shown,shown+42)){
 const b=document.createElement('div'),choose=document.createElement('button'),pic=new Image(),nm=document.createElement('button'),size=document.createElement('small'),qty=document.createElement('b')
 b.className='item';b.dataset.id=a.id;b.title=[a.vi,a.en,a.mtype,a.style,a.key,modelLabel(a)].join(' · ')
 b.classList.toggle('active',draft?.id===a.id)
 pic.loading='lazy';pic.alt='';pic.referrerPolicy='no-referrer'
 pic.onerror=()=>{pic.onerror=null;pic.src=url(a);size.textContent="3D · "+size.textContent}
 pic.src=online?base+a.photo:url(a);nm.textContent=a.vi
 size.textContent=planSizes[a.key]?planSizes[a.key].join('×'):(a.foot?'':'~')+a.dims.join('×')
 if(planSizes[a.key])size.title='Bản vẽ Heyu · Cỡ kho '+a.dims.join('×')
 choose.className='itemPick';choose.setAttribute('aria-label','Đặt '+a.vi);choose.title='Đặt '+a.vi
 choose.append(pic,size);choose.onclick=()=>{pick(a);choose.blur()}
 nm.className='itemName';nm.title='Xem chi tiết · '+a.vi;nm.onclick=()=>inspect.details(infoFor(a))
 qty.className='itemQty'
 b.append(choose,nm,qty);badge(b)
 contextTarget(b,()=>infoFor(a),inspect);frag.append(b)
 }
 list.append(frag);shown+=42
}
function refresh(){
 const terms=norm($('q').value.trim()).split(/\s+/)
 visible=rows.filter(a=>(nature===(a.status==='nature'))&&(group===groups[0]||group===a.group)&&(!$('type').value||a.mtype===$('type').value)&&(!$('mode').value||a.status===$('mode').value)&&(!$('set').value||a.style===$('set').value)&&(!$('kind').value||a.level===$('kind').value||$('kind').value==='revised'&&a.revision||$('kind').value==='latest'&&a.revision===10||$('kind').value==='heyu'&&a.revision===9||$('kind').value==='previous'&&previousDecor.includes(a.key))&&terms.every(q=>a.search.includes(q)))
 $('count').textContent=visible.length.toLocaleString('vi-VN')
 list.replaceChildren();list.scrollTop=list.scrollLeft=shown=0
 if(!visible.length)list.innerHTML='<small>Không có kết quả.</small>'
 ;[...$('groups').children].forEach((el,i)=>el.classList.toggle('on',groups[i]===group))
 cards()
}
list.onscroll=()=>{
 if(shown>=visible.length)return
 let h=mobile()&&!body.classList.contains('expanded')
 if(h?list.scrollWidth-list.scrollLeft-list.clientWidth<550:list.scrollHeight-list.scrollTop-list.clientHeight<500)cards()
}
for(let id of ['type','set','mode','kind'])$(id).onchange=refresh
$('q').oninput=refresh
$('groups').onwheel=e=>{if(e.deltaY){e.preventDefault();$('groups').scrollLeft+=e.deltaY}}
list.onwheel=e=>{if(mobile()&&!body.classList.contains('expanded')&&e.deltaY){e.preventDefault();list.scrollLeft+=e.deltaY}}
bind('plants',()=>switchShelf(true));bind('decor',()=>switchShelf(false))
function switchShelf(to){
 nature=to;groups=nature?plantsGroups:decorGroups;group=groups[0]
 for(let id of ['q','mode','type','set','kind'])$(id).value=''
 $('plants').classList.toggle('on',nature);$('decor').classList.toggle('on',!nature)
 filters()
}
function filters(){
 $('groups').replaceChildren();$('groups').scrollLeft=0
 for(let id of ['set','type'])$(id).length=1
 $('set').options[0].text=nature?'Mọi giống':'Tất cả bộ'
 $('set').setAttribute('aria-label',nature?'Giống':'Bộ nội thất')
 $('mode').hidden=nature;$('kind').hidden=false
 for(const opt of $('kind').options)opt.hidden=nature?['previous','latest','heyu','concept','hand'].includes(opt.value):opt.value==='bot'
 
 for(let g of groups){let b=document.createElement('button');b.textContent=g;b.onclick=()=>{group=g;refresh();b.scrollIntoView({inline:'nearest',block:'nearest'})};$('groups').append(b)}
 for(let [id,k] of [['type','mtype'],['set','style']])for(let val of [...new Set(rows.filter(x=>(x.status==='nature')===nature).map(x=>x[k]))].sort((a,b)=>a.localeCompare(b,'vi')))$(id).add(new Option(val,val))
 refresh()
}

canvas.onpointerdown=e=>{
 if(!v?.camera)return
 canvas.setPointerCapture(e.pointerId)
 if(earth&&!e.shiftKey&&!e.altKey&&e.button===0){terrainInput(e,true);return}
 let hit=v.solo?-1:v.pick(e)
 drag={button:e.button,x:e.clientX,y:e.clientY,moved:false,hit,pan:e.shiftKey||e.button!==0,orbit:e.altKey||!!v.solo||!v.point(e)}
}
canvas.onpointermove=e=>{
 if(earth&&!drag){terrainInput(e);return}
 if(!drag)return
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y
 if(!drag.moved&&Math.hypot(dx,dy)<4)return
 if(!drag.moved&&drag.hit>=0&&!draft&&!drag.orbit&&!drag.pan){
 const obj=items[drag.hit];if(data.get(obj.id).layer)pick(data.get(obj.id),drag.hit)
 }
 drag.moved=true;drag.x=e.clientX;drag.y=e.clientY
 if(drag.pan||drag.orbit||!draft)v.drag(dx,dy,drag.pan)
 else move(v.point(e))
}
canvas.onpointerup=e=>{
 if(drag?.button===2&&e.button===2&&!drag.moved&&Math.hypot(drag.x-e.clientX,drag.y-e.clientY)<4){
 drag=null;inspectScene(e);return
 }
 if(earth){if(stroke?.changed)refreshFrame?.();drag=stroke=null;return}
 if(drag&&!drag.moved&&!drag.pan&&!v.solo){
 if(draft)move(v.point(e))
 else if(drag.hit>=0)pick(data.get(items[drag.hit].id),drag.hit)
 }
 drag=null
}
canvas.onpointercancel=()=>drag=stroke=null
canvas.oncontextmenu=e=>e.preventDefault()
canvas.onwheel=e=>{e.preventDefault();v.zoomBy(Math.exp(Math.max(-.45,Math.min(.45,-e.deltaY*.0014))))}
for(let b of document.querySelectorAll('[data-mode]'))b.onclick=()=>{
 v.mode=b.dataset.mode
 document.querySelectorAll('[data-mode]').forEach(c=>c.classList.toggle('on',b===c));v.draw()
}
bind('home',()=>{clearCut();if(v.solo)referenceCamera(v.solo);else v.home()})
bind('grid',()=>{v.grid=!v.grid;$('grid').classList.toggle('on',v.grid);showLayers()})
bind('plus',()=>v.zoomBy(1.18));bind('minus',()=>v.zoomBy(1/1.18))
function validate(objects,H=levels,S=surface){
 if(!Array.isArray(S)||S.length!==N*D||!S.every(n=>Number.isInteger(n)&&n>=0&&n<=16))return false
 if(!Array.isArray(H)||H.length!==N*D||!H.every(n=>Number.isInteger(n)&&n>=MIN&&n<=MAX))return false
 if(!Array.isArray(objects)||objects.length>N*D*8)return false
 return objects.every(p=>p&&data.has(p.id))&&objects.every((p,i)=>[p.x,p.z].every(n=>Number.isFinite(n)&&Number.isInteger(2*n))&&[0,1,2,3].includes(p.turn)&&valid(p,i,objects,H,S,true))
}
bind('save',()=>{
 try{localStorage.setItem(key,JSON.stringify(saveState()));notice('Đã lưu trên trình duyệt này')}
 catch{notice('Không đủ chỗ lưu. Hãy xuất JSON.')}
})
const progress=progressStore(key)
function showCounts(){
 openCounts({store:progress,origin,items,data,levels,surface,width:N,grounds,url,download,
  details:(a,i)=>inspect.details(infoFor(a,i)),
  focus:({i,h},terrain)=>{
   if(v.solo)exitPreview()
   if(earth)setEarth(false)
   if(mobile())menu(false)
   cancel();clearCut()
   const p=terrain?{x:i%N,z:Math.floor(i/N)}:items[i]
   const [w,d]=terrain?[1,1]:dims(p)
   const y=terrain?floorY(h,surface[i]):yOf(p)
   const height=terrain?.04:Math.max(.12,assetSize(data.get(p.id),p)[1]*support(data.get(p.id),p,levels,surface).scaleY)
   v.target.set(p.x+w/2-N/2,(terrain?y:v.assets.children[i]?.position.y??y)+height/2,p.z+d/2-D/2)
   v.zoom=Math.max(N,D)/16*Math.min(2.8,9/Math.max(w,d,height));v.az=.13;v.el=terrain?1.32:.8
   const box=new T.Box3().setFromCenterAndSize(v.target,new T.Vector3(w,height,d))
   const text=(p.evidence==='near'?'Ước tính · ':'')+'X '+(p.x+1)+' · Y '+(p.z+1)+' · Cao '+h*STEP+' ô'
   return {text,remove:outline(v.scene,box,()=>v.draw())}
  }
 })
}
bind('mapStock',showCounts)
bind('files',()=>{
 dialog('Bản bố trí')
 option('Bản đồ mới',openMaps)
 option('Vật phẩm trên bản đồ',showCounts)
 installation(option,dialog)
 if(preset)option('Khôi phục mẫu gốc',()=>{update(readMap(preset),preset.levels,preset.surface,preset.width,preset.depth,{x:0,z:0});v.home()})
 option('Đặt Tiệm tạp hóa phố cũ · 4 × 4 ô',()=>pick(shopItem))
 option('Xuất bố trí JSON',()=>download(template==='glenn'?'Ben-Hoa-Moc.json':template==='bietvien'?'Thanh-Khe-Biet-Vien-Heyu.json':template==='harumi'?'Pho-Hoa-Harumi.json':template==='illusionn'?'illusionn.json':template==='thanhkhe'?'Vuon-Thanh-Khe.json':template==='falls'?'Tiem-ben-thac.json':'bo-tri.json',new Blob([JSON.stringify(saveState(),null,2)],{type:'application/json'})))
 option('Mở bố trí JSON',()=>$('load').click())
 option('Tải danh mục MuMu',()=>download('mumu-1376.json','catalog.json'))
 option('Chụp mô hình PNG',()=>{v.render();canvas.toBlob(b=>download('bo-tri.png',b))})
 option('Dựng nền trống',()=>{update([],flat(),flat());v.home()})
 option('San phẳng toàn đảo',()=>{
  if(items.some(p=>data.get(p.id).mtype==='Đường Dốc')){
   notice('Cần dời các dốc và bậc thang trước khi san phẳng toàn đảo.',3200);return
  }
  update(items,flat())
 })
 option('Khôi phục khu vườn mẫu',()=>{update(initial(),hills(),flat());v.home()})
})
$('load').onchange=async e=>{
 try{const x=JSON.parse(await e.target.files[0].text());let o=unpack(x);if(!o)throw Error();update(o.items,o.levels,o.surface,o.width,o.depth,o.origin);v.home()}
 catch{notice('Bố trí có ô chồng, sai mã hoặc không hợp lệ')}
 e.target.value=''
}
bind('help',()=>{
 dialog('Cách bố trí','<p>Nhấp chuột phải vào vật trên đảo hoặc trong kho để xem ảnh và số lượng đã đặt. Bấm tên để xem chi tiết. Kéo chuột phải để dịch góc nhìn.</p><p>Chọn ảnh món rồi kéo hoặc chạm lên nền. Màu xanh cho biết có thể đặt. Màu đỏ báo vị trí đã bị chiếm. R xoay, Enter xác nhận, Esc hủy. Nền và vật phẩm nằm ở hai lớp.</p><p>Kéo khoảng trống để xoay. Giữ Alt để xoay khi đang đặt, Shift để dịch. Cuộn để thu phóng.</p><p>Chọn biểu tượng mắt để xem mẫu cạnh ảnh MuMu. Nhãn ~ là số ô ước tính. Mô hình minh họa dùng cho bố trí, hình dạng thực trong game có thể khác.</p><p>Mỗi lần nâng, hạ là ½ ô, từ −2 đến +4 ô. Cầu cần hai bờ ngang nhau. Đầu cao của thang Heyu lấn ½ ô vào vách cao 1 ô. Đặt ấm trà cúc trắng, lư hương hoặc chậu hoa giữa bàn đá, bàn gỗ vuông hoặc bàn trà Bóng Sen để xếp lên bàn. Kéo vẽ sông, tạo hồ, gò đất, đổi đất và cỏ. Dùng Đặt tầng hoặc kéo san từ một ô mẫu. Hai ô nước liền kề chênh cao tạo thác. Cọ nước bỏ qua vật trên cạn. Các ô bên dưới cùng một vật sẽ được chỉnh cùng nhau. 270 mục thực vật gồm 24 mục tự nhiên, 93 màu hoa, 85 dạng nông sản và 68 màu Vua. Ảnh nông sản minh họa phần thu hoạch. 3D được dựng theo loại, kích thước ước tính.</p><p>1.106 mục nội thất từ MuMu gồm 953 món Cẩm Nang, 68 sự kiện, 18 Chỉ Gọi Thuyền và 67 ngoài Cẩm Nang. 482 số đo mặt bằng từ danh mục thứ hai trùng tên tiếng Anh, chưa xác minh trong game.</p>')
 link('Cây tự nhiên · MuMu',base+'/vi/islands/materials/#plants')
 link('Hoa và cây trồng · MuMu',base+'/vi/planting/')
 link('Danh mục MuMu',base+'/vi/furniture/')
 link('Số ô tham khảo · Petit Planet Life','https://petitplanet.life/vi/furniture/')
 link('Ảnh tham khảo nhà và hàng rào','https://www.breakflip.com/uploads/68d52394244d3-petit-planet-mode-construction.jpg')
 link('Ảnh tham khảo sân và nhà','https://cdn.ourplay.net/xspace/news/cb34d5cda1b8963880a6c578281y4rc5.webp')
})
document.onkeydown=e=>{
 if(document.querySelector('dialog[open]')||/INPUT|SELECT/.test(e.target.tagName))return
 if(e.ctrlKey||e.metaKey){
 let cmd={s:'save',z:e.shiftKey?'redo':'undo',y:'redo'}[e.key.toLowerCase()]
 if(cmd){e.preventDefault();$(cmd).click()}return
 }
 if(e.key==='Escape'){if(earth)setEarth(false);else if(v.solo)exitPreview();else cancel();return}
 if(!draft||v.solo)return
 if((e.key==='Enter'||e.key===' ')&&e.target.closest('#name,.itemName,.itemPick'))return
 if(e.key==='Enter'){e.preventDefault();$('ok').click()}
 if(e.key.toLowerCase()==='r')$('rot').click()
 if(e.key==='Delete')$('remove').click()
 const dir={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key]
 if(dir){
 e.preventDefault()
 const [w,h]=dims(draft)
 move({x:draft.x+w/2+dir[0]/2,z:draft.z+h/2+dir[1]/2})
 }
}
function unpack(x){
 if(!x)return null
 const old=[N,D]
 if(Array.isArray(x))x={items:x,levels:Array(256).fill(0)}
 try{
 setSize(x.width??16,x.depth??16)
 const S=x.surface??flat()
 const all=readMap(x)
 const offset=x.origin||{x:0,z:0}
 if(![offset.x,offset.z].every(n=>Number.isSafeInteger(n)&&n>=0)||offset.x>=N||offset.z>=D)return null
 return x.levels&&validate(all,x.levels,S)?{items:all,levels:x.levels,surface:S,width:N,depth:D,origin:offset}:null
 }finally{setSize(...old)}
}
async function start(){
 v=new View(canvas,s=>$('zoom').textContent=s)
 v.defaultMap=template
 if(preset)document.title=presetTitle
 rows=await fetch('catalog.json').then(r=>r.json())
 $('kind').add(new Option('Đã dựng lại','revised'))
 $('kind').add(new Option('Thực vật','bot'))
 const first=['soda-pop-pop-lamp','sunflower-garden-arbor','bot-apple-tree','bot-hexian-flower-tree','bot-ginkgo','bot-fir','bot-bamboo','bot-plum-tree','bot-mango-tree','bot-taffean-flower-tree','bot-welcoming-pine','bot-baobab-tree','bot-avocado-tree','bot-dragon-blood-tree','bot-cactus','bot-azalea-bush','bot-gardenia-bush','bot-bird-of-paradise-bush','bot-shrub','mu-f4387-starry-moment-clockhouse','emerald-garden-gazebo','wheatfield-windmill','verdant-guardian-topiary','mu-f5134-fluffy-snowdrift-pine','potted-daisy','mn-sun-woven-armchair','mn-sun-loveseat','mn-sun-woven-round-table','simple-wooden-bridge','garden-stone-path','mu-f4365-rustic-wooden-fence','mn-sun-crochet-rug','sprouting-star-fountain','park-bench','golden-savanna-tent','mn-sun-woven-lamp','potted-sunflower','laneway-streetlamp','hedge-fence']
 let rank=a=>first.includes(a.id)?first.indexOf(a.id):a.level==='hand'?50:100
 rows.sort((a,b)=>rank(a)-rank(b))
 for(let a of rows){data.set(a.id,a);a.search=norm([a.vi,a.en,a.key,a.group,a.mtype,a.style,a.ref.replaceAll('-',' ')].join(' '))}
 if(['latest','previous','heyu'].includes(query.get('shelf'))){
   nature=false;groups=decorGroups;group=groups[0]
   $('plants').classList.remove('on');$('decor').classList.add('on')
   $('kind').value=query.get('shelf');$('more').hidden=false;$('filter').classList.add('on')
   online=false;$('online').textContent='Hiện ảnh MuMu';$('photoMode').textContent='Mẫu 3D · trên máy';$('online').setAttribute('aria-pressed','false')
 }
 filters()
 let saved
 try{saved=unpack(JSON.parse(localStorage.getItem(key)||'null'))}catch{}
 if(!saved&&preset)saved={...preset,items:readMap(preset)}
 if(saved){origin=saved.origin||origin;setSize(saved.width,saved.depth);surface=saved.surface;v.home()}
 levels=saved?.levels||(template==='empty'?flat():hills());items=saved?.items||(template==='empty'?[]:initial())
 initMaps()
 if(['thanhkhe','illusionn','harumi','bietvien','glenn'].includes(template))setupCourtyard()
 if(!validate(items))throw Error('Mẫu đang có vật phẩm chồng ô')
 await draw()
 if(template==='bietvien'&&query.get('view')==='heyu'){
  $('walkHarumi').value='1';$('walkHarumi').onchange()
 }
 if(items.some(isHome))homePreviews()
 notice('')
 const preview=rows.find(a=>a.key===query.get('preview'))
 if(preview){await pick(preview);if(ghost)compare()}
 else if(template==='glenn'&&query.has('bill'))showGlenn(items,data,url,download)
 else if(query.has('counts')&&!query.has('new'))showCounts()
}
start().catch(e=>{console.error(e);notice('Không thể mở cảnh. '+e.message,0)})


let previewTask
function homePreviews(){
 if(!previewTask)previewTask=(async()=>{
 const meshes=await Promise.all(homes.map(a=>model(a.id)))
 const screen=thumbnails()
 try{homes.forEach((a,i)=>{meshes[i].userData.big=a.dims[0]>5;a.preview=screen.capture(meshes[i])})}finally{screen.close()}
 })().catch(e=>{previewTask=null;console.error(e)})
 return previewTask
}
const housing=document.createElement('dialog')
housing.id='homesDialog'
document.body.append(housing)
bind('housing',async()=>{
 if(!v||!rows)return
 housing.innerHTML='<div class="row"><strong>Nhà ở</strong><button aria-label="Đóng nhà ở">×</button></div><p>Mỗi cư dân có một nhà. Chọn tên để xem thông tin, hoặc bấm ảnh để đến vị trí nhà.</p>'
 housing.querySelector('button').onclick=()=>housing.close()
 for(const [owner,title] of [[true,'Nhà người chơi'],[false,'Nhà hàng xóm']]){
 const h=document.createElement('h3'),grid=document.createElement('div')
 h.textContent=title;grid.className='housesGrid';housing.append(h,grid)
 for(const a of homes.filter(a=>!!a.grade===owner)){
 const i=items.findIndex(p=>p.resident===a.resident),placed=items[i]?.id===a.id
 const block=document.createElement('div')
 block.className='residence'+(placed?' built':'')
 const action=placed?'Di chuyển':i>=0?'Đổi nhà':'Xây nhà'
 block.innerHTML='<button class="modelPic" title="'+(placed?'Đến nhà':action)+'"><img alt="'+a.vi+'" src="'+a.preview+'">'+(placed?'<b>Đã xây</b>':'')+'</button><button class="modelText">'+a.vi+'</button><small>'+(a.grade?a.price.toLocaleString('vi-VN')+' Dough':a.style)+'</small><div class="row"><small>'+a.dims.join(' × ')+' ô</small><button class="buildHome">'+action+'</button></div>'
 block.querySelector('.modelPic').setAttribute('aria-label',(placed?'Đến vị trí ':action+' ')+a.vi)
 block.querySelector('.modelText').onclick=()=>inspect.details(infoFor(a,i))
 const go=async edit=>{
 housing.close();setEarth(false);if(mobile())menu(false)
 const current=items[i]
 if(current){
 const [w,h]=dims(current)
 v.target.set(current.x+w/2-N/2,yOf(current)+1.2,current.z+h/2-D/2+1.85)
 v.zoom=Math.max(N,D)/16*1.29;v.el=.57;v.az=.065;v.draw()
 }
 if(edit||!placed)await pick(a,i)
 else notice(a.vi+' · '+a.style)
 }
 block.querySelector('.modelPic').onclick=()=>go(false)
 block.querySelector('.buildHome').onclick=()=>go(true)
 grid.append(block)
 }
 }
 housing.showModal();housing.scrollTop=0
 await homePreviews()
 housing.querySelectorAll('img').forEach((im,j)=>im.src=homes[j].preview)
})


function setupCourtyard(){
 const bar=document.createElement('div')
 bar.id='tierBar';bar.className='panel row'
 bar.innerHTML='<button class="on" data-cap="all">Toàn cảnh</button><button data-cap="0">Tầng 1</button><button data-cap="2">Tầng 2</button><button data-cap="4">Tầng 3</button><button id="yardView">Sân nhà</button><button id="planTop">Mặt bằng</button><button id="canopy" title="Ẩn hoặc hiện cây lớn">Cây</button>'
 if(template==='illusionn'){
 $('world').parentNode.append(bar)
 bar.querySelector('#yardView').outerHTML='<button data-cap="6">Tầng 4</button><button id="atlasOpen">Minimap</button>'
 installCompare(bar)
 refreshFrame=installAtlas(bar,v,snapshot,clearCut,next=>{
 update(next.items,next.levels,next.surface,next.width,next.depth,next.origin)
 v.home();notice('Đã mở rộng. Nhấn Lưu để giữ thay đổi.')
 })
 }else $('world').parentNode.append(bar)
 const villa=template==='bietvien'
 const market=template==='glenn'
 if(market){
  bar.classList.add('market')
  const buy=document.createElement('button')
  buy.id='glennOpen';buy.textContent='Mua & chế tạo'
  buy.onclick=()=>showGlenn(items,data,url,download)
  bar.prepend(buy)
 }
 if(market||villa||template==='harumi'){
 if(villa){
  bar.classList.add('villa')
  bar.querySelector('#yardView').insertAdjacentHTML('beforebegin','<button data-cap="6">Tầng 4</button><button data-cap="8">Tầng 5</button>')
 }
 const select=document.createElement('select')
 select.id='walkHarumi';select.setAttribute('aria-label','Tham quan '+presetTitle)
 const stops=market?[['Tham quan'],['Nhà chính',31,8,4],['Xưởng mộc',19,9,4],['Bếp vườn',43,9,4],['Yunguo',8,26,2],['Manna',22,26,2],['Heyu',40,26,2],['Tika',54,26,2],['Tiệm tạp hóa',16,33,2],['Chợ ẩm thực',45,33,2],['Cầu đôi',31,31,2,3.8],['Bến trà',31,54,0],['Ruộng rau',10,52,0],['Vườn hoa',52,52,0]]:villa?[['Tham quan'],['Biệt viện Heyu',54,13,4,2.95],['Nhà Heyu',56,8,6],['Thác đôi',50,16,4],['Sân đình',59,15,4],['Cầu gỗ',53,23,2],['Nhà chính',31,9,4],['Hiên sách',18,33,2],['Bàn cờ',47,33,2],['Chợ nhỏ',58,33,2],['Đình giữa hồ',31,48,0],['Trà hoa',7,59,0],['Vườn Tika',49,60,0]]:[['Tham quan'],['Vườn trà',16,8,4],['Nhà chính',31,9,4],['Manna',6,27,2],['Yunguo',18,27,2],['Café',32,28,2],['Harpeno',44,27,2],['Tika',56,27,2],['Kênh hoa',32,49,0],['Vườn hoa',13,58,0],['Nông trại',53,58,0]]
 stops.forEach(([name],i)=>select.add(new Option(name,i)))
 select.onchange=()=>{
 const [,x,z,h,zoom]=stops[+select.value]
 if(x===undefined)return
 clearCut();v.target.set(x+.5-N/2,h*STEP+.68,z+.5-D/2);v.az=villa ? .05 : .18;v.el=zoom ? .83 : .69;v.zoom=zoom||5.34;v.draw()
 select.value='0'
 }
 bar.querySelector('#yardView').replaceWith(select)
 }
 $('grid').title='Lưới nửa ô'
 for(const b of bar.querySelectorAll('[data-cap]'))b.onclick=()=>{
 cap=b.dataset.cap==='all'?null:+b.dataset.cap
 bar.querySelectorAll('[data-cap]').forEach(t=>t.classList.toggle('on',b===t))
 if(cap===null)v.home()
 showLayers()
 }
 bind('canopy',()=>{noTrees=!noTrees;$('canopy').classList.toggle('on',noTrees);showLayers()})
 if($('yardView'))bind('yardView',()=>{
 clearCut()
 const p=items.find(m=>m.resident==='Nhà chính')
 if(!p){$('housing').click();return}
 const [w,h]=dims(p)
 v.target.set(p.x+w/2-N/2,yOf(p)+.35,p.z+h/2-D/2+4.75)
 v.el=.691;v.az=0;v.zoom=Math.max(N,D)/16*.81;v.draw()
 })
 bind('planTop',()=>{v.home();v.el=Math.PI/2-.0001;v.az=0;v.zoom=template==='illusionn'?1.51:1.15;v.draw()})
}


function installCompare(bar){
 const trigger=document.createElement('button')
 trigger.id='compareObjects';trigger.textContent='Đối chiếu'
 bar.querySelector('#atlasOpen').after(trigger)
 const dlg=document.createElement('dialog')
 dlg.id='assetReview'
 dlg.innerHTML='<div class="row"><h2>Vật phẩm trên illusionn</h2><button aria-label="Đóng đối chiếu">×</button></div><div class="row reviewFilters"><input type="search" placeholder="Tên hoặc mã…" aria-label="Tìm trong bản đồ"><select aria-label="Nhóm đối chiếu"><option value="">Tất cả</option><option value="extra">Trang trí ước tính</option><option value="new">Mẫu dựng lại</option><option value="bot">Cây và hoa</option><option value="decor">Nội thất</option></select></div><p></p><div class="assetHeading"><span>MuMu</span><span>3D</span><span>Tên · Mã · Số lượng</span></div><div class="assetRows"></div><small>Chọn tên để xem mọi tọa độ. Bấm ↗ để đến vị trí đầu tiên. Số lượng tính theo bản dựng.</small>'
 document.body.append(dlg)
 const input=dlg.querySelector('input'),sel=dlg.querySelector('select'),rowsEl=dlg.querySelector('.assetRows')
 dlg.querySelector('button').onclick=()=>dlg.close()
 function paint(){
 const query=norm(input.value),used=new Map()
 for(const [index,p] of items.entries()){
 const a=data.get(p.id)
 if(!a.photo||!a.search.includes(query))continue
 if(sel.value==='extra'&&p.evidence!=='near'||sel.value==='new'&&!a.revision||sel.value==='bot'&&a.status!=='nature'||sel.value==='decor'&&a.status==='nature')continue
 if(!used.has(a))used.set(a,[])
 used.get(a).push(index)
 }
 rowsEl.replaceChildren()
 const byPriority=([a])=>(a.status==='nature'?100:0)+(a.revision?0:30)
 let count=0
 for(const [a,indices] of [...used].sort((x,y)=>byPriority(x)-byPriority(y))){
 count+=indices.length
 const index=indices[0],p=items[index],row=document.createElement('div')
 const approx=indices.filter(i=>items[i].evidence==='near').length
 row.innerHTML='<img loading="lazy" alt="MuMu" referrerpolicy="no-referrer"><img loading="lazy" alt="3D"><button class="objectInfo"><b></b><small></small></button><button class="objectGo">↗</button>'
 row.children[0].src=base+a.photo;row.children[0].onerror=()=>row.children[0].style.visibility='hidden'
 row.children[1].src=url(a)
 row.querySelector('b').textContent=a.vi+' ×'+indices.length
 row.querySelector('small').textContent=a.key+' · '+modelLabel(a)+(approx?' · '+approx+' ước tính':'')
 row.children[2].onclick=()=>inspect.details(infoFor(a,index))
 row.children[3].title='Đến '+a.vi
 row.children[3].onclick=()=>{dlg.close();clearCut();const [w,h]=dims(p);v.target.set(p.x+w/2-N/2,yOf(p)+.58,p.z+h/2-D/2);v.zoom=Math.max(N,D)/16*1.75;v.az=.13;v.el=.65;v.draw()}
 rowsEl.append(row)
 }
 dlg.querySelector('p').textContent=used.size+' mã MuMu · '+count+' vị trí · Không tính nhà ở và mốc kiến trúc'
 }
 input.oninput=sel.onchange=paint
 trigger.onclick=()=>{paint();dlg.showModal()}
}
