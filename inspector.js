const make=(tag,cls,text)=>{
 const el=document.createElement(tag)
 if(cls)el.className=cls
 if(text!=null)el.textContent=text
 return el
}
const src=a=>a.preview||'thumbs/'+a.id+'.webp?v=10'
const status={main:'Cẩm Nang',outside:'Ngoài Cẩm Nang',gacha:'Gọi Thuyền',event:'Sự kiện',nature:'Thực vật'}
const closeButton=fn=>{
 const b=make('button','inspectClose','×')
 b.setAttribute('aria-label','Đóng thông tin vật phẩm');b.onclick=fn
 return b
}
function photo(a,remote=true){
 const img=new Image()
 img.referrerPolicy='no-referrer';img.alt=a.vi;img.draggable=false
 img.onerror=()=>{img.onerror=null;img.src=src(a)}
 img.src=remote&&a.photo?'https://mumu-petitplanet.com'+a.photo:src(a)
 return img
}
export function inspector(){
 const card=make('div','quickItem'),dialog=make('dialog','itemDetails')
 card.hidden=true;card.setAttribute('role','group');card.setAttribute('aria-label','Thông tin nhanh')
 dialog.setAttribute('aria-labelledby','inspectTitle')
 document.body.append(card,dialog)
 const hide=()=>{card.hidden=true}
 document.addEventListener('pointerdown',e=>{if(!card.contains(e.target))hide()},true)
 document.addEventListener('keydown',e=>{
 if(dialog.open)return
 if(card.hidden)return
 if(e.key==='Escape'){hide();e.stopImmediatePropagation();e.preventDefault()}
 else if(!['Tab','Shift','Enter',' '].includes(e.key))hide()
 else if(card.contains(e.target))e.stopPropagation()
 },true)
 window.addEventListener('resize',hide)
 document.addEventListener('scroll',hide,true)
 window.addEventListener('wheel',hide,{passive:true})
 dialog.onclick=e=>{if(e.target===dialog){
 const b=dialog.getBoundingClientRect()
 if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close()
 }}
 function details({a,places,extra=[],local=false,mode='',selected}){
 hide()
 dialog.replaceChildren()
 const header=make('div','inspectHead'),title=make('h2','',a.vi)
 title.id='inspectTitle'
 const close=closeButton(()=>dialog.close())
 if(a.resident)close.setAttribute('aria-label','Đóng hồ sơ nhà')
 header.append(title,close)
 const hero=make('div','inspectHero'),imageSlot=make('div','inspectPhoto')
 let showLocal=local
 const text=make('div','inspectIntro')
 const badge=make('b','inspectBadge',a.resident?(places.length?'Đã xây':'Chưa xây'):'Trên bản đồ ×'+places.length)
 text.append(badge)
 if(a.en)text.append(make('span','',a.en))
 text.append(make('small','', [a.group,a.mtype].filter((s,i,arr)=>s&&arr.indexOf(s)===i).join(' · ')))
 function swap(){
 imageSlot.replaceChildren(photo(a,!showLocal))
 if(a.photo&&a.id){
 const b=make('button','inspectToggle',showLocal?'Xem ảnh MuMu':'Xem mẫu 3D')
 b.onclick=()=>{showLocal=!showLocal;swap()};imageSlot.append(b)
 }
 }
 if(a.photo){
 const pair=make('div','sidePair')
 for(const remote of [true,false]){
 const col=make('div')
 const im=photo(a,remote)
 const caption=make('small','',remote?'Ảnh MuMu':'Mô hình 3D')
 if(remote)im.onerror=()=>{im.hidden=true;caption.textContent='Ảnh MuMu chưa tải'}
 col.append(im,caption);pair.append(col)
 }
 hero.classList.add('paired');hero.append(pair,text)
 }else{swap();hero.append(imageSlot,text)}
 const dl=make('dl','inspectFacts')
 const facts=[['Mã vật phẩm',a.key],[a.resident?'Ngoài trời':'Kích thước',a.dims?a.dims.join(' × ')+' ô'+(a.foot?'':' (ước tính)'):null],[a.resident?'Loại nhà':'Bộ / giống',a.style],['Nguồn',status[a.status]],['Mô hình',mode],...extra]
 for(const [key,value] of facts)if(value&&value!=='—')dl.append(make('dt','',key),make('dd','',value))
 dialog.append(header,hero,dl)
 if(places.length){
 const locations=make('details','inspectPlaces')
 locations.open=places.length<=4
 locations.append(make('summary','', 'Vị trí đã đặt ('+places.length+')'))
 const loc=make('div','placeList')
 for(const [i,p] of places.entries()){
 const s=make('div',p===selected?'placePicked':'')
 s.append(make('strong','',p===selected?'Đang xem':'#'+(i+1)),make('span','',p.text))
 loc.append(s)
 }
 locations.append(loc);dialog.append(locations)
 }else if(!a.resident)dialog.append(make('p','emptyPlace','Chưa đặt vật phẩm này trên bản đồ.'))
 if(a.page){
 const link=make('a','inspectLink',a.resident?'Xem hồ sơ nhà trên Game8 ↗':'Mở mục này trên MuMu ↗')
 link.href=a.page;link.target='_blank';link.rel='noreferrer';dialog.append(link)
 }
 dialog.showModal();dialog.scrollTop=0
 }
 function quick(e,info){
 const {a,places,local}=info
 const open=make('button','quickOpen')
 open.setAttribute('aria-label','Chi tiết '+a.vi)
 const copy=make('div','quickText')
 copy.append(make('b','',a.vi),make('span','',a.resident?a.style+' · '+a.dims.join(' × '):'Trên bản đồ ×'+places.length),make('small','','Xem chi tiết ›'))
 open.append(photo(a,!local),copy)
 open.onclick=()=>details(info)
 card.replaceChildren(open,closeButton(hide))
 card.hidden=false
 const w=card.offsetWidth,h=card.offsetHeight
 const x=e.clientX+w+16<innerWidth?e.clientX+12:e.clientX-w-12
 const y=e.clientY-h-14>8?e.clientY-h-12:e.clientY+12
 card.style.left=Math.max(8,Math.min(x,innerWidth-w-8))+'px'
 card.style.top=Math.max(8,Math.min(y,innerHeight-h-8))+'px'
 }
 return {hide,quick,details}
}
export function contextTarget(node,info,inspect){
 node.addEventListener('contextmenu',e=>{
 e.preventDefault()
 let pt=e
 if(!e.clientX&&!e.clientY){const b=node.getBoundingClientRect();pt={clientX:b.right,clientY:b.top+b.height/2}}
 inspect.quick(pt,info())
 })
}

