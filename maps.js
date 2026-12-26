import {sizeOK,sizeLabel} from './grid.js'
const q=new URLSearchParams(location.search)
export const template=q.has('heyu')?'heyu':['falls','thanhkhe','illusionn','harumi','bietvien','glenn'].includes(q.get('map'))?q.get('map'):q.get('map')==='shop'?'shop':q.get('map')==='empty'?'empty':'garden'
const id=q.get('id')||'',valid=/^[a-z0-9-]{6,64}$/.test(id)
const types={glenn:['Bến Hoa Mộc','64 × 64 ô · 3 cao độ · 5 nhà','Chợ ven suối · Mua ở Glenn và tự chế'],bietvien:['Thanh Khê · Biệt viện Heyu','64 × 64 ô · 5 cao độ · 5 nhà','Thác đôi, hiên sách, vườn quả và chợ trà'],harumi:['Phố hoa Harumi','64 × 64 ô · 3 cao độ · 5 nhà','Vườn trà, café và kênh hoa Nhật Bản'],illusionn:['illusionn','168 × 90 ô · Lưới ước tính','Bến sao, quảng trường và vườn tuyết'],heyu:['Nhà Heyu','19 × 26 ô · 4 tầng · 112 món','Mái lá, hồ nước và sân đình'],falls:['Tiệm bên thác','64 × 64 · 4.096 ô','Suối bậc thang, hồ và tiệm phố cũ'],thanhkhe:['Vườn Thanh Khê','64 × 64 · 3 cao độ','Sân viện, xóm nhỏ và vườn ven hồ'],shop:['Tiệm tạp hóa phố cũ','Mô hình 4 × 4 ô · 17 món','Quầy kính, máy bán hàng và TV'],garden:['Vườn mẫu','16 × 16 ô · 155 vị trí','Đồi cây, vườn hoa và lối đi'],empty:['Đảo trống','16 × 16 ô · Mặt đất phẳng','Bắt đầu từ ô đất đầu tiên']}
const prefix='mapstudio-v1-'
export const mapKey=valid?prefix+template+'-'+id:['falls','thanhkhe','illusionn','harumi','bietvien','glenn'].includes(template)?template+'-layout-v1':template==='heyu'?'heyu-layout-v1':template==='shop'?'shop-layout-v1':template==='empty'?'empty-layout-v1':'petit-mumu-plan-v1'
function url(type,suffix,w=16,d=16){return (type==='heyu'?'?heyu':'?map='+type)+(suffix?'&id='+suffix:'')+(type==='empty'?'&w='+w+'&d='+d:'')}
const date=i=>new Date(parseInt(i.split('-')[0],36)).toLocaleString('vi-VN')
function launch(href){
 const a=document.createElement('a')
 a.target='_blank';a.rel='noopener';a.href=href;document.body.append(a);a.click();a.remove()
}
export function openMaps(){
 const uid=()=>Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,9)
 let d=/** @type {HTMLDialogElement|null} */(document.getElementById('mapPicker'))
 if(!d){d=document.createElement('dialog');d.id='mapPicker';document.body.append(d)}
 d.innerHTML='<div class="row"><h2>Bản đồ mới</h2><button aria-label="Đóng bản đồ mới">×</button></div><p>Mỗi bản mở ở thẻ riêng và có chỗ lưu riêng.</p><form id="newIsland"><div><b>Đảo trống</b><small>Từ 16 ô mỗi cạnh</small></div><label>Rộng<input type="number" min="16" value="16" name="width" required></label>×<label>Dài<input type="number" min="16" value="16" name="depth" required></label><button class="primary" type="submit" aria-label="New">＋ New</button><output></output></form><div id="mapCards"></div><div id="recents"></div>'
 d.querySelector('button').onclick=()=>d.close()
 const form=d.querySelector('form'),w=/** @type {HTMLInputElement} */(form.elements.namedItem('width')),h=/** @type {HTMLInputElement} */(form.elements.namedItem('depth')),out=form.querySelector('output')
 const refreshSize=()=>{w.setCustomValidity(+w.value * +h.value>0xffffffff?'Bản đồ quá lớn cho bộ nhớ trình duyệt':'');out.textContent=form.checkValidity()?sizeLabel(+w.value,+h.value):w.validationMessage||'Nhập số nguyên từ 16'}
 form.oninput=refreshSize;refreshSize()
 form.onsubmit=e=>{e.preventDefault();if(form.reportValidity()){d.close();launch(url('empty',uid(),+w.value,+h.value))}}
 for(const [type,[title,details,note]] of Object.entries(types)){
 if(type==='empty')continue
 const b=document.createElement('button')
 b.className='mapCard '+type;b.setAttribute('aria-label',title)
 const img=type==='glenn'?'bountiful-harvest-cart':type==='bietvien'?'mu-f4505-moonlit-crane-plum-pavilion':type==='harumi'?'bot-hexian-flower-tree':type==='empty'?'garden-stone-path':type==='garden'?'mu-f4387-starry-moment-clockhouse':'bot-ginkgo'
 b.innerHTML='<div class="mapArt"><img src="thumbs/'+img+'.webp" alt=""></div><div><strong>'+title+'</strong><small>'+details+'</small><small>'+note+'</small></div><b>↗</b>'
 b.onclick=()=>{d.close();launch(url(type,Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,9)))}
 if(['heyu','shop','falls','thanhkhe','illusionn'].includes(type))b.querySelector('img').src=type+'-icon.svg'
 d.querySelector('#mapCards').append(b)
 }
 const recent=d.querySelector('#recents')
 try{
 const keys=Object.keys(localStorage).filter(k=>/^mapstudio-v1-(heyu|empty|garden|shop|thanhkhe|falls|illusionn|harumi|bietvien|glenn)-[a-z0-9]+-[a-z0-9]+$/.test(k)).map(k=>k.slice(prefix.length)).sort((a,b)=>b.split('-')[1].localeCompare(a.split('-')[1]))
 if(keys.length){
 recent.innerHTML='<h3>Bản đã lưu trên máy</h3>'
 for(const key of keys){
 const type=key.split('-')[0],suffix=key.slice(type.length+1)
 let state={}
 try{state=JSON.parse(localStorage.getItem(prefix+key))||{}}catch{}
 const w=sizeOK(state.width)?state.width:16,h=sizeOK(state.depth)?state.depth:16
 const label=type==='heyu'?sizeLabel(19,26):type==='shop'?sizeLabel(4,4):sizeLabel(w,h)
 const a=document.createElement('a');a.href=url(type,suffix,w,h);a.target='_blank';a.rel='noopener';a.textContent=types[type][0]+' · '+label+' · '+date(suffix)+' ↗'
 recent.append(a)
 }}
 }catch{}
 d.showModal()
}
export function initMaps(){
 document.getElementById('newMap').onclick=openMaps
 if(valid)document.title=types[template][0]+' · '+date(id)
 if(q.has('new'))openMaps()
}
