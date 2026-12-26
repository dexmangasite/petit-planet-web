import {prices,recipes} from './glenn-data.js'
import {isHome} from './housing.js'

const fmt=n=>n.toLocaleString('vi-VN')
const need=(mat,n)=>Object.entries(mat).map(([k,v])=>k+' × '+(+v*n)).join(' · ')
export function billOfMaterials(items,data){
 const totals=new Map(),materials=new Map(),buy=[],make=[],other=[]
 let cost=0,bought=0,made=0
 for(const p of items){
  const a=data.get(p.id)
  if(isHome(p)||a.status==='nature')continue
  totals.set(a,(totals.get(a)||0)+1)
 }
 for(const [a,n] of totals){
  const price=prices[a.key],recipe=recipes[a.key]
  if(price){
   cost+=price*n;bought+=n
   buy.push({a,n,price,sum:price*n,detail:fmt(price)+' Dough / món'})
  }else if(recipe){
   const [via,mat]=recipe
   made+=n
   for(const [k,v] of Object.entries(mat))materials.set(k,(materials.get(k)||0)+n*Number(v))
   make.push({a,n,via,detail:need(mat,n)})
  }else other.push({a,n,detail:'Chưa tính giá hoặc nguyên liệu'})
 }
 buy.sort((a,b)=>b.sum-a.sum)
 make.sort((a,b)=>b.n-a.n)
 return {buy,make,other,cost,bought,made,materials:[...materials].sort((a,b)=>b[1]-a[1])}
}
export function glennCSV(bill){
 const rows=[['Nguồn','Mã','Tên','Số lượng','Đơn giá Dough','Tổng Dough','Nguyên liệu cho cả nhóm','Mở công thức']]
 for(const r of bill.buy)rows.push(['Glenn',r.a.key,r.a.vi,r.n,r.price,r.sum,'',''])
 for(const r of bill.make)rows.push(['Chế tạo',r.a.key,r.a.vi,r.n,'','',r.detail,r.via])
 for(const r of bill.other)rows.push(['Chưa đối chiếu',r.a.key,r.a.vi,r.n,'','','',''])
 rows.push(['Tổng ở Glenn','','',bill.bought,'',bill.cost,'',''])
 for(const [k,n] of bill.materials)rows.push(['Gom nguyên liệu','',k,n,'','','',''])
 return '\uFEFF'+rows.map(r=>r.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(',')).join('\r\n')
}
export function showGlenn(items,data,url,download){
 const b=billOfMaterials(items,data)
 const dlg=document.createElement('dialog')
 dlg.id='glennBill'
 dlg.setAttribute('aria-labelledby','glennTitle')
 dlg.innerHTML=`<div class="cntHead"><h2 id="glennTitle">Mua & chế tạo</h2><button aria-label="Đóng danh sách">×</button></div>
 <div class="gbSum"><div>Tiệm Glenn<strong>${fmt(b.cost)} Dough</strong></div><div>${b.bought} món mua<br>${b.made} món tự chế</div></div>
 <div class="cntTabs"></div><div class="cntMeta"><b aria-live="polite"></b><button class="soft">Xuất CSV ↓</button></div>
 <div class="cntList"></div>
 <small>Chỉ tính đồ đang đặt, gồm cả cầu và dốc. Không tính nhà, cây, hoa và địa hình. Cần mở công thức trước khi chế tạo.</small>
 <small>Giá tham khảo từ <a href="https://mumu-petitplanet.com/vi/furniture/" target="_blank" rel="noopener">MuMu</a> · Công thức từ <a href="https://petitplanet.life/crafting/" target="_blank" rel="noopener">Petit Planet Life</a></small>`
 const list=dlg.querySelector('.cntList'),tabs=dlg.querySelector('.cntTabs')
 dlg.querySelector('.cntHead button').addEventListener('click',()=>dlg.close())
 dlg.onclose=()=>dlg.remove()
 dlg.querySelector('.cntMeta button').addEventListener('click',()=>download('Ben-Hoa-Moc.csv',new Blob([glennCSV(b)],{type:'text/csv;charset=utf-8'})))
 function tab(label,rows){
  const btn=document.createElement('button')
  btn.textContent=label+' · '+rows.length;tabs.append(btn)
  btn.onclick=()=>{
   for(const t of tabs.querySelectorAll('button'))t.setAttribute('aria-pressed',String(t===btn))
   list.replaceChildren()
   dlg.querySelector('.cntMeta b').textContent=rows===b.make?'Nguyên liệu cho đủ số lượng':rows===b.materials?'Tổng nguyên liệu cần gom':rows===b.buy?'Chi phí theo từng món':'Ngoài danh sách mẫu'
   for(const r of rows){
    const el=document.createElement('div'),name=document.createElement('div'),qty=document.createElement('strong')
    name.className='cntInfo'
    if(rows===b.materials){
     name.textContent=r[0];qty.textContent='× '+fmt(r[1])
    }else{
     const img=document.createElement('img');img.src=url(r.a);img.alt='';img.loading='lazy';el.append(img)
     name.textContent=r.a.vi+' × '+r.n
     const detail=document.createElement('small')
     detail.textContent=r.detail;name.append(detail)
     qty.textContent=r.sum?fmt(r.sum)+' Dough':r.via||''
    }
    el.append(name,qty);list.append(el)
   }
   list.scrollTop=0
  }
  return btn
 }
 const first=tab('Glenn',b.buy)
 tab('Tự chế',b.make);tab('Nguyên liệu',b.materials)
 if(b.other.length)tab('Chưa tính',b.other)
 document.body.append(dlg);first.click();dlg.showModal()
}
