import * as T from 'three'

// Old projects have no per-object ID. Use the position before any map expansion.
export function placedKey(p,origin={x:0,z:0}){
 return p.checkId||p.id+'@'+(p.x-origin.x)+','+(p.z-origin.z)
}
export function progressStore(mapKey,storage=undefined){
 const key='pp-checked-v1:'+mapKey
 let done=new Set(),local=true
 try{
  storage??=window.localStorage
  const saved=JSON.parse(storage.getItem(key)||'[]')
  if(Array.isArray(saved))done=new Set(saved.filter(k=>typeof k==='string'))
 }catch{local=!!storage}
 return {
  has:k=>done.has(k),
  count:keys=>keys.reduce((n,k)=>n+Number(done.has(k)),0),
  set(keys,value){
   for(const k of keys)if(value)done.add(k);else done.delete(k)
   try{
    if(done.size)storage.setItem(key,JSON.stringify([...done]))
    else storage.removeItem(key)
    local=true
   }catch{local=false}
  },
  get local(){return local}
 }
}
let active=null
export function stopTracking(){active?.()}

function button(text,title,click){
 const b=document.createElement('button')
 b.type='button';b.title=title;b.setAttribute('aria-label',title)
 b.textContent=text;b.onclick=click
 return b
}

// Each row shares its list's store. Only the active instance needs a map marker.
export function trackRow({store,name,keys,start,point,back,change=()=>{}}){
 const row=document.createElement('div'),check=document.createElement('input')
 row.className='trackTools'
 check.type='checkbox';check.title='Hoàn thành cả nhóm '+name;check.setAttribute('aria-label',check.title)
 const count=button('','Dò vị trí '+name,()=>open(index??Math.max(0,keys.findIndex(k=>!store.has(k)))))
 count.className='trackCount'
 let index=null
 const n=keys.length
 function refresh(){
  const done=store.count(keys)
  check.checked=done===n;check.indeterminate=done>0&&done<n
  count.textContent=done+'/'+n
  count.title=done+' / '+n+' đã xong · Dò '+name
  count.setAttribute('aria-label',count.title)
  row.classList.toggle('complete',done===n)
  row.classList.toggle('temporary',!store.local)
  change()
 }
 check.onchange=()=>{store.set(keys,check.checked);refresh()}
 row.append(check,button('↑','Vị trí trước của '+name,()=>open(index===null?n-1:index-1)),count,
  button('↓','Vị trí sau của '+name,()=>open(index===null?0:index+1)))
 refresh()
 function open(first){
  stopTracking()
  start()
  const bar=document.createElement('section'),events=new AbortController()
  bar.className='tracker';bar.setAttribute('aria-label','Dò vật phẩm')
  bar.innerHTML='<div class="trHead"><div aria-live="polite"><b></b><small></small></div></div><div class="trNav"><label><input type="checkbox"> Xong</label><div><input type="number" min="1" step="1" aria-label="Số thứ tự vị trí"><span></span></div></div>'
  const find=s=>bar.querySelector(s),nav=find('.trNav'),jump=find('input[type=number]'),tick=find('input[type=checkbox]')
  let clear
  function close(){
   events.abort();clear?.();bar.remove();active=null
   document.body.classList.remove('locating')
  }
  function show(i){
   clear?.()
   index=(i+n)%n
   const {text,remove}=point(index)
   clear=remove
   jump.value=String(index+1)
   tick.checked=store.has(keys[index])
   find('b').textContent=name+' · '+(index+1)+'/'+n
   find('small').textContent=text+(!store.local?' · Chưa lưu được trên máy':'')
   bar.classList.toggle('done',tick.checked)
  }
  find('.trHead').prepend(button('‹ Bảng','Quay lại bảng vật phẩm',()=>{close();back()}))
  find('.trHead').append(button('×','Dừng dò vị trí',close))
  jump.max=String(n);find('span').textContent=' / '+n
  jump.onchange=()=>{if(jump.value&&jump.validity.valid)show(+jump.value-1);else jump.value=String(index+1)}
  jump.onkeydown=e=>{if(e.key==='Enter')jump.blur()}
  tick.onchange=()=>{
   store.set([keys[index]],tick.checked);refresh()
   bar.classList.toggle('done',tick.checked)
   if(!store.local)show(index)
  }
  nav.insertBefore(button('↑','Vị trí trước',()=>show(index-1)),nav.lastChild)
  nav.append(button('↓','Vị trí sau',()=>show(index+1)))
  document.addEventListener('keydown',e=>{
   if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();close();back()}
   else if(e.target!==jump&&['ArrowUp','ArrowDown'].includes(e.key)){
    e.preventDefault();e.stopImmediatePropagation();show(index+(e.key==='ArrowUp'?-1:1))
   }
  },{capture:true,signal:events.signal})
  document.addEventListener('pointerdown',e=>{
   if(e.target instanceof Element&&!bar.contains(e.target)&&!e.target.closest('canvas,#zoomctl,#camTools'))close()
  },{capture:true,signal:events.signal})
  active=close
  document.body.classList.add('locating')
  document.querySelector('#viewport,main').append(bar)
  show(first)
 }
 return row
}
export function outline(scene,box,draw){
 const mark=new T.Box3Helper(box.expandByScalar(.045),0xffb000)
 Object.assign(mark.material,{depthTest:false,depthWrite:false,transparent:true})
 mark.renderOrder=9999
 const size=box.getSize(new T.Vector3()),center=box.getCenter(new T.Vector3())
 const rings=[0xffffff,0x008877].map((color,i)=>{
  const ring=new T.Mesh(new T.RingGeometry(i?.9:.82,i?.99:1.07,64),
   new T.MeshBasicMaterial({color,depthTest:false,depthWrite:false,transparent:true,side:T.DoubleSide}))
  ring.position.set(center.x,box.min.y+.055,center.z)
  ring.rotation.x=-Math.PI/2
  ring.scale.set(size.x*.53,size.z*.53,1)
  ring.renderOrder=10000+i
  return ring
 })
 scene.add(mark,...rings);draw()
 return ()=>{
  mark.removeFromParent();mark.dispose()
  for(const ring of rings){ring.removeFromParent();ring.geometry.dispose();ring.material.dispose()}
  draw()
 }
}
export function locateModel(obj,scene,cam,control,draw,text){
 obj.updateWorldMatrix(true,false)
 // A shop counter may also carry several independently tracked items.
 if(!obj.geometry.boundingBox)obj.geometry.computeBoundingBox()
 const box=obj.geometry.boundingBox.clone().applyMatrix4(obj.matrixWorld)
 const center=box.getCenter(new T.Vector3())
 cam.position.sub(control.target).add(center);control.target.copy(center)
 cam.zoom=Math.min(control.maxZoom,Math.min(cam.right-cam.left,cam.top-cam.bottom)/(2.5*Math.max(1,...box.getSize(new T.Vector3()).toArray())))
 cam.updateProjectionMatrix();control.update()
 return {text,remove:outline(scene,box,draw)}
}
