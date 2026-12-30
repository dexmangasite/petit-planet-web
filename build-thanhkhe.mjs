import {residents,homes,isHome,splitMap,heyuParts} from './housing.js'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {setSize} from './grid.js'
import {slots} from './terrain.js'
setSize(64,64)
const catalog=JSON.parse(fs.readFileSync('catalog.json','utf8'))
const byKey=new Map(catalog.map(a=>[a.key,a]))
for(const a of homes)byKey.set(a.id,a)
const idx=(x,z)=>z*64+x
const items=[],levels=[],surface=[],zone=[],built=new Map(),roads=new Set(),links=new Map(),doors=[]
const stone='f3659',ivory='f4134',clay='f4556',pine='welcoming-pine',pink='hexian-flower-tree',lilac='taffean-flower-tree',yellow='ginkgo',bamboo='bamboo',fir='fir'
const hedge='f4798',rail='f4983',rock='f4985',lantern='f4971',post='f4174',bench='f4967',shrub='gardenia-bush',rose='azalea-bush'
const bounds=(x,z)=>x>=0&&z>=0&&x<64&&z<64
function rect(x,z,w,d,fn){for(let b=z;b<z+d;b++)for(let a=x;a<x+w;a++){assert(bounds(a,b));fn(a,b,idx(a,b))}}
function ellipse(x,z,c,r,w,d){return ((x-c)/w)**2+((z-r)/d)**2<=1}
rect(0,0,64,64,(x,z,i)=>{
 const top=z<18&&!(z>=14&&x>=33)&&x>=16&&x<48&&!(z<3&&(x<19-z||x>44+z))&&!(z>14&&(x<z+2||x>61-z))
 const mid=z<35+(x<6||x>57?2:0)-(x>=15&&x<=22||x>41&&x<49?2:0)
 levels[i]=top?4:mid?2:0
 zone[i]=top?'Sân viện trên đồi':mid?x<16&&z<19?'Vườn trúc':x>=48&&z<19?'Vườn cây ăn quả':'Xóm nhỏ và quảng trường':x<20?'Vườn hoa':x>45?'Ruộng vườn':'Hồ và đường ven nước'
 let k=0
 if(ellipse(x,z,21.8,8.7,3.3,2.2)||ellipse(x,z,23,8,1.5,2.3))k=3
 if(ellipse(x,z,42.7,7.3,3.1,3.9)||ellipse(x,z,40,9,1.55,1.5))k=3
 if(z>=10&&z<=42){
 const center=[43,43,43,42,42,41,41,41,41,41,42,42,42,41,41,40,40,40,40,40,40,40,40,39,38,38,38,39,39,39,39,38,37][z-10]
 if(x===center||x===center+1||z>=34&&x===center+2||z>=15&&z<20&&x===center-1)k=2
 }
 if(ellipse(x,z,31.8,48.1,11.75,7.8)||ellipse(x,z,39.6,44,4.2,4.4)||ellipse(x,z,24,50,3.5,4.2))k=3
 if(x>=28&&x<=35&&z>=45&&z<=51&&!(z===45&&(x===28||x===35)||z===51&&(x===28||x===35)))k=0
 if(z>=41&&z<=44&&x>=31&&x<=32||z>=52&&z<=55&&x>=31&&x<=32)k=3
 if(z===40&&x<36||z===56&&x>=30&&x<=33)k=0
 if(z>=43&&z<=55&&(x===53||x===54)&&z!==49)k=2
 surface[i]=k
})
function add(key,x,z,turn=0,soft=false){
 const a=byKey.get(key);assert(a&&a.level!=='bounds',key)
 const dims=turn%2?a.dims.slice().reverse():a.dims
 const cells=slots({x,z},dims)
 const bridge=a.mtype==='Cầu',steps=a.mtype==='Đường Dốc'
 const bad=cells.find(i=>built.has(i)||levels[i]!==levels[cells[0]]||!bridge&&surface[i]>=2||a.layer&&roads.has(i))
 if(x<0||z<0||x+dims[0]>64||z+dims[1]>64||bad!==undefined){
 if(soft)return false
 throw Error([key,x,z,'at',bad%64,Math.floor(bad/64),built.get(bad)?.key,'surface',surface[bad],roads.has(bad)].join(' '))
 }
 const m={id:a.id,x,z,turn}
 if(isHome(m))m.resident=residents[doors.length/2]
 else if(heyuParts[key]!==undefined)m.style='heyu'
 for(const i of cells){built.set(i,a);if(bridge||steps||!a.layer)roads.add(i)}
 if(steps){
 if(turn===3){
 for(let v=z;v<z+2;v++){
 const i=idx(x,v)
 assert.equal(levels[i-1]-levels[i],2)
 links.set(i,1)
 }
 return items.push(m)
 }
 assert.equal(turn,2)
 for(let u=x;u<x+2;u++){
 const i=idx(u,z)
 assert.equal(levels[i-64]-levels[i],2)
 links.set(i,64)
 }
 }
 items.push(m);return true
}
function path(x,z,w,d,key=stone){
 rect(x,z,w,d,(u,v,i)=>{
 if(roads.has(i))return
 if(key==='dirt'){assert(!built.has(i)&&surface[i]<2,'trail '+[u,v]);surface[i]=1;roads.add(i)}
 else add(key,u,v)
 })
}
function trail(...p){path(...p,'dirt')}
function row(k,x,z,n,r=0){for(let i=0;i<n;i++)add(k,x+(r%2?0:i),z+(r%2?i:0),r)}
function group(key,coords){for(let p of coords)add(key,...p)}
function maybe(key,x,z,t=0){return add(key,x,z,t,true)}
function border(x,z,w,d,key){
 path(x,z,w,1,key);path(x,z+d-1,w,1,key);path(x,z,1,d,key);path(x+w-1,z,1,d,key)
}
function home(x,z){
 const resident=residents[doors.length/2]
 const a=homes.find(m=>m.grade==='bright'&&resident==='Nhà chính'||!m.grade&&m.resident===resident)
 add(a.id,x+2-a.dims[0]/2,z)
 doors.push([x+1,z+4],[x+2,z+4])
}
// Sân trên. Đường vòng hai bên nhà, nhà thủy tạ cạnh hồ hòn non bộ.
home(30,5)
add('f3911',31,18,2);add('f3660',21,18,2)
path(31,9,2,9,ivory);path(27,10,10,2,stone)
border(26,4,12,10,stone);path(21,14,6,1);path(21,15,2,3)
path(27,14,4,1,ivory);path(37,12,4,1);path(26,14,1,2)
path(23,12,1,3);path(19,13,5,1)
group('f4965',[[18,2],[19,11],[38,6]])
group('f4505',[[21,11],[37,17]])
group(rock,[[19,7],[20,6],[24,11],[25,10],[39,5],[42,12],[45,11]])
group(bench,[[28,12],[34,14]])
group('f4987',[[27,9],[35,9]])
group(lantern,[[30,9],[33,9],[25,13],[38,11],[29,16],[36,14],[20,15],[23,15]])
row('f4973',25,3,14)
row('f4973',25,4,1,1);row('f4973',38,4,2,1)
row(rail,24,17,5);row(rail,33,12,3)
group(pine,[[27,1],[35,1],[17,4],[24,15],[17,12],[44,17],[45,14]])
group(pink,[[29,1],[33,1],[17,9],[43,2]])
group(bamboo,[[21,2],[24,1],[37,1],[40,3],[46,8]])
group(rose,[[27,7],[27,12],[36,12]])
for(let x of [27,28,35,36]){if(x===27||x===36)add('p5879',x,8);if(x<31)add('p5882',x,15)}
// Thang ngang từ hiên xuống sân trà nhìn về thác.
add('f3911',33,15,3)
path(37,15,2,1);path(37,16,3,1);path(39,17,1,6)
path(35,19,5,1);path(35,20,1,4)
group('f5399',[[34,17],[36,21,2]])
group('f4979',[[36,18],[38,21]])
group('f4152',[[33,17],[39,14]])
group('f3493',[[36,6],[27,6]])
group('f4437',[[41,12],[40,14],[39,15]])
// Hàng bình phong, ghế đan, bàn trà và chậu hoa cạnh hồ đá.
row('f4904',20,4,5)
group('f3672',[[20,5],[23,5]])
group('f4485',[[22,5]])
group('f3665',[[19,5],[22,6]])
group('f5253',[[18,8],[19,10],[23,11],[25,11],[25,8],[38,10],[40,11],[41,11],[45,12],[44,14],[43,16]])
group('f5394',[[27,16],[28,16]])
group('f4951',[[29,9],[36,7]])
// Hai xóm, nhánh vào từng sân và quảng trường có lối vòng đài nước.
add('f3908',39,29,1)
path(4,29,56,2)
path(31,22,2,4,ivory);path(31,28,2,7,ivory)
path(21,22,2,7)
path(23,22,9,1)
border(26,23,12,11,stone)
border(29,24,6,5,ivory);path(27,26,3,1);path(35,26,2,1)
add('f5516',31,26)
add('f5509',38,25)
row('f4973',43,24,5,1)
row('f4973',43,31,3,1)
row('f5253',36,34,2)
group('f4437',[[42,27],[42,32],[37,36],[42,38]])
group('f4505',[[27,24],[35,24]])
group(bench,[[27,27],[35,27],[28,32,2],[34,32,2]])
group(post,[[25,28],[38,28],[30,21],[33,21],[30,31],[33,31],[39,31],[42,31]])
group(rose,[[30,25],[33,25],[30,27],[33,27]])
for(let x of [27,28,35,36])add('p5926',x,31)
for(const [x,z,n] of [[6,21,0],[15,22,1],[46,22,2],[55,20,3]]){
 home(x,z)
 path(x+1,z+4,2,29-(z+4),n%2?ivory:stone)
 path(x-1,z+4,6,1,n%2?stone:ivory)
 row(hedge,x-1,z-1,6)
 row(n%2?rail:hedge,x-2,z,4,1)
 add(n%2?lilac:pink,...(n===1?[18,19]:n===3?[51,21]:[x+5,z+1]))
 add(n%2?pine:yellow,x-2,z+5)
 add(n%2?bench:'f3661',x+3,z+5)
 add(lantern,x,z+5);add(shrub,x+5,z+5)
 for(const a of [0,3])add(['p5882','p5926','p5917','p5945'][n],x+a,z+6)
}


// Lối dạo vườn trúc phía tây và vườn cây ăn quả phía đông.
trail(3,11,1,19);trail(4,11,10,1);trail(13,6,1,13);trail(4,18,10,1)
trail(4,6,9,1);trail(4,6,1,5)
add('f4505',7,9)
group('f4965',[[10,7],[5,14]])
group(bench,[[9,12,2],[6,5]])
group(lantern,[[5,10],[12,12],[4,17],[2,24]])
for(const [x,z] of [[1,1],[3,2],[5,1],[9,2],[12,3],[14,1],[1,7],[1,12],[1,15],[14,11],[10,15],[7,14],[14,16]])add(bamboo,x,z)
group(pine,[[5,7],[10,4],[11,13],[7,16],[14,8]])
group(rock,[[9,8],[9,15],[5,13],[11,9],[12,16]])
trail(59,29,3,1);trail(61,4,1,25)
trail(49,4,12,1);trail(49,16,12,1);trail(49,4,1,12);trail(50,10,11,1)
for(const [k,x] of [['apple-tree',50],['plum-tree',53],['mango-tree',56],['avocado-tree',59]]){
 for(const z of [5,8,11,14])add(k,x,z)
}
group(bench,[[52,17,2],[58,17,2]])
group(lantern,[[48,10],[62,10],[62,19],[60,26]])
for(const x of [50,54,58])row(hedge,x,3,3)
for(const x of [5,13,16,21,43,50,55,59]){
 for(const z of [28,31])maybe(post,x,z)
}
// Thềm trung xuống bờ nam. Đường ven hồ và hai cầu đến đảo đình.
for(const x of [10,31,52]){
 add(x===31?'f3911':'f3660',x,35,2)
 path(x,31,2,4);path(x,39,2,2)
 group(lantern,[[x-1,34],[x+2,34],[x-1,38],[x+2,38]])
}
add('f4074',31,41);add('f4141',31,52)
path(18,39,20,1)
add('f4141',38,39,1);path(42,39,5,1)
trail(4,39,14,1);trail(47,39,13,1)
trail(18,40,1,18);trail(45,40,1,18)
trail(4,57,55,1);path(31,56,2,1)
path(31,45,2,7,ivory);path(29,48,6,1)
add('f4505',33,46);add(pine,29,46)
add(bench,29,49);add(rose,34,49)
group(lantern,[[30,45],[33,45],[30,51],[33,51],[30,40],[33,40],[30,56],[33,56]])
group(rock,[[28,48],[28,50],[35,47],[35,50],[20,45],[42,52]])
group('f4965',[[21,41],[41,54],[22,55]])
group(lilac,[[23,40],[43,40],[24,55]])
group(pine,[[19,43],[43,52],[38,55],[34,58]])
group(bench,[[25,40],[35,56,2]])
for(const x of [5,13,17,22,29,34,40,46,51,58])maybe(post,x,58)
// Vườn hoa chia bốn ô màu, đặt ghế ở giữa và chừa đường xuyên các luống.
trail(4,40,1,17);trail(11,40,1,17);trail(5,48,13,1)
for(const [x,z,palette] of [[6,42,['p5882','p5945','p5879']],[13,42,['p5925','p5924','p5926']],[6,51,['p5910','p5959','p5881']],[13,51,['p5917','p5981','p5931']]]){
 for(let j=0;j<5;j++)for(let i=0;i<4;i++){
 if((i===0||i===3)&&(j===0||j===4))continue
 add(palette[j===0||j===4?2:i===0||i===3?1:0],x+i,z+j)
 }
}
group('f3661',[[7,47],[14,49,2]])
group(pink,[[5,40],[13,40],[5,49],[16,49],[2,52],[2,43]])
group(shrub,[[10,47],[12,49],[17,47],[5,51]])
for(const z of [41,47,50,56])for(const x of [5,10,12,17])maybe(lantern,x,z)
// Ruộng rau hai bờ mương, cối xay và trục đường đất.
trail(59,40,1,18);trail(46,49,13,1);trail(46,42,13,1)
trail(52,43,1,13);trail(55,43,1,13)
add('f5521',56,40);add('f5521',47,40)
for(const [x,z,cols,crops] of [[47,44,4,['p424','p456']],[56,44,3,['p454','p454']],[47,51,4,['p458','p461']],[56,51,3,['p451','p460']]]){
 rect(x,z,cols,5,(u,v,i)=>{
 if(v===z+2){surface[i]=1;roads.add(i);return}
 surface[i]=1;add(crops[v>z+2?1:0],u,v)
 })
}
trail(46,43,1,13);trail(51,43,1,13)
for(const x of [47,48,49,50,56,57,58])add('p5910',x,56)
group('f3661',[[48,50,2],[56,50,2]])
group(post,[[46,41],[58,41],[60,49],[53,56]])
for(const x of [60,61,62])for(const z of [43,47,51,55])maybe(hedge,x,z)


// Viền rừng thưa, các khóm cây nối những khoảng trống giữa từng cụm nhà.
let seed=7346
const random=()=>((seed=seed*16807%2147483647)/2147483647)
const choose=list=>list[Math.floor(random()*list.length)]
function scatter(x,z,w,d,stride,keys,prob){
 for(let b=z;b<z+d;b+=stride)for(let a=x;a<x+w;a+=stride){
 if(random()>prob)continue
 const u=a+Math.floor(random()*(stride-1)),v=b+Math.floor(random()*(stride-1))
 if(bounds(u,v))maybe(choose(keys),u,v)
 }
}
for(const [x,z,w,d,palette] of [
 [0,0,63,4,[fir,pine,bamboo, fir,yellow]],[0,2,3,60,[bamboo, fir,pine, pink]],[61,0,3,62,[pine,fir,yellow,lilac]],
 [15,1,6,16,[pine, fir,bamboo]],[42,1,7,16,[fir,pine,bamboo]],
 [4,16,17,5,[fir,pine,yellow,pink]],[24,18,6,4,[bamboo, fir]],[34,18,6,4,[pine,bamboo]],
 [45,15,17,6,[pine,bamboo,pink]],[1,31,8,7,[pink,yellow,pine]],
 [13,31,11,7,[pine,fir,lilac]],[24,34,6,5,[pine,pink]],[34,34,5,5,[bamboo,pine]],
 [43,32,8,6,[pink, pine,yellow]],[55,31,8,7,[pine,yellow,fir]],
 [1,59,61,4,[pink,pine,yellow, fir,lilac]]
])scatter(x,z,w,d,3,palette,.82)
for(const [x,z,w,d] of [[0,0,62,4],[0,3,3,53],[61,5,3,53],[2,59,59,4],[17,4,8,10],[39,4,8,13],[1,19,61,9],[1,31,62,8],[19,40,26,17]]){
 scatter(x,z,w,d,3,[rock,shrub,'heavenly-bamboo-shrub','shrub',rose,'wildgrass','p5881','p5879'],.7)
}
for(let z=10;z<39;z++)for(let x=36;x<47;x++){
 if(surface[idx(x,z)]<2&&(surface[idx(x-1,z)]===2||surface[idx(x+1,z)]===2)&&random()<.72)maybe(choose([rock,rock,'wildgrass','p5926',shrub]),x,z)
}
for(const x of [4,14,24,39,48,56]){
 maybe(bench,x,59,2)
 for(let u=x-1;u<=x+2;u++)maybe('p5881',u,60)
}
// Kiểm tra mạng đường. Chỉ đi ngang dọc, qua nước bằng cầu và đổi cao độ ở đầu thang.
const visited=new Set(),queue=[idx(31,9)]
while(queue.length){
 const i=queue.pop()
 if(visited.has(i)||!roads.has(i))continue
 visited.add(i)
 for(const n of [i-64,i+64,i-1,i+1]){
 if(Math.abs(n%64-i%64)>1||!roads.has(n))continue
 if(levels[i]===levels[n]||links.get(Math.max(n,i))===Math.abs(i-n))queue.push(n)
 }
}
const detached=[...roads].filter(i=>!visited.has(i))
assert(!detached.length,'disconnected '+detached.length+' '+detached.slice(0,12).map(i=>[i%64,Math.floor(i/64)].join(',')).join(' '))
for(const [x,z] of doors)assert(visited.has(idx(x,z)))
for(const [i,stride] of links){assert(visited.has(i+4*stride)&&visited.has(i-stride))}
assert.equal(links.size,12)
const count=(arr)=>arr.reduce((s,t)=>(s[t]=(s[t]||0)+1,s),{})
// Align the stream beneath both spans, without moving the existing landings.
for(const p of items){
 const a=catalog.find(a=>a.id===p.id)
 if(a?.mtype!=='Cầu')continue
 const [w,d]=p.turn%2?[...a.dims].reverse():a.dims
 rect(p.x,p.z,w,d,(x,z,i)=>{if(surface[i]<2)surface[i]=2})
}
const zones=count(zone),tiers=count(levels),water=surface.filter(k=>k>1).length
const qty=count(items.filter(m=>!isHome(m)).map(m=>m.id))
console.log({zones,tiers,water,roads:roads.size,items:items.length,types:Object.keys(qty).length,poly:catalog.reduce((n,a)=>n+(qty[a.id]||0)*a.poly,0)})
const out=splitMap(items,levels,surface)
fs.writeFileSync('Vuon-Thanh-Khe.json',JSON.stringify(out))
const fmt=n=>(100*n/4096).toFixed(1).replace('.',',')+'%'
const table=Object.entries(zones).map(([name,n])=>'| '+name+' | '+n+' | '+fmt(n)+' |').join('\n')
const inv=catalog.filter(a=>qty[a.id]).sort((a,b)=>qty[b.id]-qty[a.id]).map(a=>'| '+a.vi+' | '+a.key+' | '+a.id+' | '+qty[a.id]+' |').join('\n')
fs.writeFileSync('Thanh-Khe.md',`# Vườn Thanh Khê

Bản đồ 64 × 64 ô. Từ sân viện có thể theo bậc đá qua quảng trường, xuống hồ và đi qua hai cầu tới đình giữa nước. Hai lối ven hồ nối vườn hoa ở phía tây với ruộng bên mương phía đông. Tường, lan can thấp và hàng trúc tạo khoảng riêng cho sân. [Nhà chính Bright Cottage](https://game8.co/games/Petit-Planet/archives/641243) dùng 7 × 4 ô. [Nhà hàng xóm](https://game8.co/games/Petit-Planet/archives/648192) của Yunguo, Manna, Heyu và Tika dùng 5 × 4 ô mỗi căn. Mô hình ngoại thất phỏng theo hai bảng ảnh Game8 được cung cấp. Mỗi cửa có lối trống 2 × 1 ô.

| Khu quy hoạch | Ô | Tỷ lệ |
| --- | ---: | ---: |
${table}

Đất cao +2 ô có ${tiers[4]} ô, đất trung +1 ô có ${tiers[2]} ô, đất thấp 0 có ${tiers[0]} ô. Diện tích mỗi khu đã gồm đường và mặt nước bên trong. Tổng cộng ${water} ô nước, ${roads.size} ô giao thông kể cả cầu và bậc thang. Bốn cầu, sáu thang, năm hiên nhà đều thông với quảng trường.

## Dữ liệu

Mở **Bản đồ mới → Vườn Thanh Khê** hoặc vào **Dự án → Mở bố trí JSON** và chọn Vuon-Thanh-Khe.json. Hai mảng levels và surface đều có 4.096 phần tử theo hàng. Tại ô (x, z) tính từ 0 ở góc trái phía sau, chỉ số là 64 × z + x. Mỗi đơn vị trong levels là nửa ô chiều cao. Trong surface, 0 chỉ cỏ, 1 chỉ đất, 2 chỉ sông, 3 chỉ hồ. Nhà ở thuộc mảng houses. resident ghi chủ nhà và id chọn mẫu nhà trong housing.js. Mỗi phần tử items ghi id tài nguyên, x, z góc đầu và turn là số lần xoay 90°. Tầng của vật lấy từ ô đất bên dưới.

## Danh mục ngoài 5 nhà ở gồm ${out.items.length} vị trí, ${Object.keys(qty).length} mã có sẵn

| Tên | Mã kho | ID trong JSON | Số lượng |
| --- | --- | --- | ---: |
${inv}
`)

