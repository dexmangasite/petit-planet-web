import {N,D,sizeLabel} from './grid.js'
import {STEP} from './terrain.js'

// Coordinates relative to the first frame. The editor displays 1-based addresses.
export const stops=[
 ['Bến sao',37,75,1],['Nhà lá bên cầu',25,55,1],['Nhà xanh và hồ đá',46,46,1],
 ['Quán đầu đường',48,31,1],['Nhà trên bậc cao',65,27,1],['Chợ nông sản',66,43,1],
 ['Đường cây ăn quả',70,58,1],['Vườn hoa',113,59,1],['Khu canh tác',124,42,1],
 ['Nhà mái hồng',100,43,1],['Kênh ven biển',139,45,1],
 ['Sân bát giác',90,24,0],['Nhà mái xanh',89,12,0],['Vườn nhà vòm',120,19,0],
 ['Đồi phía tây',27,36,0],['Nhà mái vàng',70,10,0],['Bậc đôi',90,51,0],
 ['Bờ bắc',100,6,0]
]
export function expandMap(state,[north,east,south,west]){
 if(![north,east,south,west].every(n=>Number.isSafeInteger(n)&&n>=0))throw Error('Số ô phải là số nguyên không âm')
 const width=state.width+east+west,depth=state.depth+north+south
 if(width*depth>0xffffffff)throw Error('Kích thước vượt khả năng lưu trữ của trình duyệt')
 const levels=Array(width*depth).fill(0),surface=Array(width*depth).fill(16)
 for(let i=0;i<state.surface.length;i++){
 const j=(north+Math.floor(i/state.width))*width+west+i%state.width
 levels[j]=state.levels[i];surface[j]=state.surface[i]
 }
 const origin={x:state.origin.x+west,z:state.origin.z+north}
 return {width,depth,levels,surface,origin,items:state.items.map(p=>({...p,x:p.x+west,z:p.z+north}))}
}
function modal(id,heading){
 const d=document.createElement('dialog');d.id=id;d.setAttribute('aria-label',heading)
 d.innerHTML='<div class="row"><h2>'+heading+'</h2><button aria-label="Đóng">×</button></div>'
 d.querySelector('button').onclick=()=>d.close()
 document.body.append(d)
 return d
}
export function installAtlas(bar,v,state,clearCut,apply){
 const badge=document.createElement('div')
 badge.id='frameInfo';badge.className='panel'
 badge.innerHTML='<button id="frameSummary" title="Đối chiếu với ảnh gốc"></button><button id="extendFrame">＋ Mở rộng</button>'
 bar.before(badge)
 const summary=badge.firstChild
 const update=()=>{
 const {surface}=state(),missing=surface.filter(k=>k===16).length
 summary.innerHTML='<b>illusionn · '+N+' × '+D+'</b><small>'+missing.toLocaleString('vi-VN')+' ô chưa xác định</small>'
 }
 const d=modal('islandAtlas','illusionn · Minimap')
 d.insertAdjacentHTML('beforeend','<div class="atlasKey"><span>Đã xem trong game</span><span>Chỉ từ minimap</span><span>Chưa xác định</span></div><div class="atlasGrid"><div class="scanPhoto"><img alt="Ảnh ghép minimap do bạn cung cấp" src="illusionn.png"></div><div class="atlasStops"></div></div><p>Chọn một mốc hoặc chạm vào ảnh để đến gần. Vị trí, cao độ và mẫu nhà đều là ước tính. Các mốc bám theo ảnh gốc khi mở rộng.</p>')
 const photo=d.querySelector('.scanPhoto'),list=d.querySelector('.atlasStops')
 function go(x,z){
 const {origin,levels}=state()
 x=Math.max(0,Math.min(N-1,origin.x+x));z=Math.max(0,Math.min(D-1,origin.z+z))
 d.close();clearCut()
 v.target.set(x+.5-N/2,levels[z*N+x]*STEP+.65,z+.5-D/2)
 v.az=0;v.el=.81;v.zoom=Math.max(N,D)/16*.85;v.draw()
 }
 photo.querySelector('img').onclick=e=>{
 const b=e.target.getBoundingClientRect()
 go(Math.floor(((e.clientX-b.left)*2795/b.width-48)/16),Math.floor(((e.clientY-b.top)*1497/b.height-32)/16))
 }
 function open(){
 const {origin,levels}=state()
 list.replaceChildren();photo.querySelectorAll('button').forEach(b=>b.remove())
 stops.forEach(([name,x,z,live],i)=>{
 const u=x+origin.x,w=z+origin.z
 if(u>=N||w>=D)return
 const pin=document.createElement('button'),row=document.createElement('button')
 pin.className=row.className=live?'groundPin':'photoPin'
 pin.style.left=(56+x*16)/2795*100+'%';pin.style.top=(40+z*16)/1497*100+'%'
 pin.textContent=i+1;pin.title=name;pin.setAttribute('aria-label','Đến '+name)
 row.innerHTML='<b>'+(i+1)+'</b><span>'+name+'<small>X '+(u+1)+' · Y '+(w+1)+' · Cao '+levels[w*N+u]+' ô</small></span>'
 row.onclick=pin.onclick=()=>go(x,z)
 row.onmouseenter=()=>pin.classList.add('pointed');row.onmouseleave=()=>pin.classList.remove('pointed')
 photo.append(pin);list.append(row)
 })
 d.showModal();list.scrollTop=0
 }
 summary.onclick=bar.querySelector('#atlasOpen').onclick=open
 const ext=modal('growIsland','Mở rộng bản đồ')
 ext.insertAdjacentHTML('beforeend','<p>Nhập số ô muốn thêm ở mỗi phía. Vùng mới sẽ có nền đỏ sẫm cho đến khi bạn tô lại.</p><form><div class="extendGrid"></div><output></output><button class="primary" type="submit">Mở rộng</button></form>')
 const form=ext.querySelector('form'),output=form.querySelector('output'),submit=form.querySelector('button')
 for(const side of ['Bắc ↑','Đông →','Nam ↓','Tây ←']){
 form.querySelector('.extendGrid').insertAdjacentHTML('beforeend','<label>'+side+'<input type="number" min="0" step="1" required value="0"></label>')
 }
 const values=()=>[...form.querySelectorAll('input')].map(t=>+t.value)
 form.oninput=()=>{
 const [n,e,s,w]=values(),width=N+w+e,depth=D+n+s
 const ok=form.checkValidity()&&width*depth<=0xffffffff
 output.textContent=ok?sizeLabel(width,depth):'Kiểm tra lại số ô mỗi phía'
 submit.disabled=!ok||width*depth===N*D
 }
 badge.lastChild.onclick=()=>{form.reset();form.oninput();ext.showModal()}
 form.onsubmit=e=>{
 e.preventDefault()
 if(submit.disabled)return
 try{const next=expandMap(state(),values());apply(next);ext.close()}catch(err){output.textContent=err.message}
 }
 update()
 return update
}
