import {isHome} from './housing.js'
const fmt=n=>n.toLocaleString('vi-VN')
export function inventory(items,data,levels,surface,width){
 const all=[],ground=[],heights=new Set(levels)
 for(const [i,p] of items.entries()){
  const a=data.get(p.id)
  const group=isHome(a)?'Nhà ở':a.site||a.id==='shop'||['Cầu','Đường Dốc','Kiến Trúc Cảnh Quan'].includes(a.mtype)?'Công trình':a.status==='nature'?'Cây và hoa':'Nội thất'
  const h=levels[Math.floor(p.z)*width+Math.floor(p.x)]
  all.push({id:a.id,name:a.vi,code:a.key||a.id,group,sub:a.group||a.mtype||group,a,i,h})
 }
 for(let i=0;i<surface.length;i++)ground.push({id:surface[i],group:'Mặt nền',h:levels[i]})
 return {all,ground,heights:[...heights].sort((a,b)=>b-a)}
}
export function summarize(records,height='',group='',search=''){
 const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d')
 const terms=norm(search.trim()).split(/[^a-z0-9]+/).filter(Boolean),map=new Map()
 for(const p of records){
  if(height!==''&&p.h!==Number(height)||group&&p.group!==group)continue
  if(!map.has(p.id))map.set(p.id,{...p,count:0,at:new Map()})
  const entry=map.get(p.id)
  entry.count++
  entry.at.set(p.h,(entry.at.get(p.h)||0)+1)
 }
 return [...map.values()].filter(r=>{
  const text=norm([r.name,r.code,r.sub,r.a?.en,r.a?.style].join(' '))
  const words=text.split(/[^a-z0-9]+/)
  return terms.every(s=>words.some(word=>word.startsWith(s))||norm(String(r.code||'')).startsWith(s)||(/^\d+$/.test(s)&&String(r.code||'').includes(s)))
 }).sort((a,b)=>b.count-a.count||a.name?.localeCompare(b.name,'vi')||0)
}
export function countsCSV(rows){
 const table=[['Tên','Mã','Nhóm','Loại','Số lượng','Đơn vị','Theo cao độ (ô × số lượng)']]
 for(const r of rows)table.push([r.name,r.code,r.group,r.sub,r.count,r.a?'món':'ô',[...r.at].map(([h,n])=>h+' × '+n).join(' / ')])
 return '\uFEFF'+table.map(row=>row.map(cell=>'"'+String(cell).replaceAll('"','""')+'"').join(',')).join('\r\n')
}
export function openCounts({items,data,levels,surface,width,grounds,details,focus,download,url}){
 const {all,ground,heights}=inventory(items,data,levels,surface,width)
 const d=document.createElement('dialog')
 d.id='mapCounts';d.setAttribute('aria-labelledby','countsHeading')
 d.innerHTML=`<div class="cntHead"><div><h2 id="countsHeading">Vật phẩm trên bản đồ</h2><small></small></div><button aria-label="Đóng thống kê">×</button></div>
 <div class="cntTabs"></div>
 <div class="cntTools"><input type="search" placeholder="Tìm tên, nhóm hoặc mã…" aria-label="Tìm vật phẩm đã đặt"><select aria-label="Chọn cao độ"><option value="">Mọi cao độ</option></select></div>
 <div class="cntMeta"><b aria-live="polite"></b><button class="soft">Xuất CSV ↓</button></div>
 <div class="cntList"></div><small class="cntHint"></small>`
 const q=s=>d.querySelector(s),tabs=q('.cntTabs'),list=q('.cntList'),select=q('select'),input=q('input'),csv=q('.cntMeta button')
 q('.cntHead small').textContent=fmt(all.length)+' món · '+fmt(new Set(all.map(x=>x.id)).size)+' loại · '+fmt(surface.length)+' ô nền'
 q('.cntHead button').onclick=()=>d.close()
 d.onclose=()=>d.remove()
 for(const h of heights)select.add(new Option('Cao '+h+' ô',String(h)))
 const pages=['','Nội thất','Cây và hoa','Nhà ở','Công trình','Mặt nền']
 let group='',shown=[]
 for(const value of pages){
  const btn=document.createElement('button')
  btn.dataset.tab=value;btn.append(value||'Tất cả')
  btn.append(document.createElement('b'));tabs.append(btn)
  btn.onclick=()=>{group=value;input.value='';paint()}
 }
 function paint(){
  const floor=select.value,terrain=group==='Mặt nền'
  for(const el of tabs.children){
   const v=el.dataset.tab
   const n=(v==='Mặt nền'?ground:all).filter(r=>(!v||v==='Mặt nền'||r.group===v)&&(floor===''||+floor===r.h)).length
   el.lastChild.textContent=fmt(n);el.setAttribute('aria-pressed',String(v===group))
  }
  shown=terrain?summarize(ground,floor).map(r=>({...r,name:grounds[r.id],code:'',group:'Mặt nền',sub:'Địa hình'})):summarize(all,floor,group,input.value)
  input.hidden=terrain
  const total=shown.reduce((n,r)=>n+r.count,0)
  q('.cntMeta b').textContent=fmt(shown.length)+' loại · '+fmt(total)+(terrain?' ô':' món')
  q('.cntHint').textContent=terrain?'Mặt nền tính theo ô, tách riêng với vật phẩm.':'Bấm tên để xem tất cả vị trí. Bấm ↗ để đến vị trí đầu tiên trong nhóm đã lọc.'
  list.replaceChildren();list.scrollTop=0;csv.disabled=!total
  if(!shown.length)list.textContent=all.length?'Không có kết quả phù hợp.':'Chưa đặt vật phẩm nào trên bản đồ.'
  for(const row of shown){
   const el=document.createElement('div')
   const info=document.createElement(terrain?'div':'button')
   info.className='cntInfo'
   const title=document.createElement('b'),sub=document.createElement('small'),qty=document.createElement('strong')
   title.textContent=row.name
   sub.textContent=terrain?(100*row.count/total).toLocaleString('vi-VN',{maximumFractionDigits:1})+'% diện tích đã chọn':[row.sub,row.code].join(' · ')
   qty.textContent=terrain?fmt(row.count)+' ô':'×'+fmt(row.count)
   info.append(title,sub)
   if(terrain){el.className='surfaceCount';el.style.setProperty('--fill',100*row.count/total+'%');el.append(info,qty)}
   else{
    const im=new Image();im.alt='';im.loading='lazy';im.src=isHome(row.a)&&!row.a.preview?'heyu-icon.svg':url(row.a)
    info.onclick=()=>details(row.a,row.i)
    const go=document.createElement('button');go.className='objectGo';go.textContent='↗';go.title='Đến '+row.name;go.setAttribute('aria-label',go.title)
    go.onclick=()=>{d.close();focus(items[row.i])}
    el.append(im,info,qty,go)
   }
   list.append(el)
  }
 }
 csv.onclick=()=>download(group==='Mặt nền'?'mat-nen.csv':'vat-pham.csv',new Blob([countsCSV(shown)],{type:'text/csv;charset=utf-8'}))
 input.oninput=select.onchange=paint
 document.body.append(d);paint();d.showModal()
}
