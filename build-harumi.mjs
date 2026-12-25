import fs from 'node:fs'
import assert from 'node:assert/strict'
import {homes,readMap,splitMap,isHome,doorOK,entryCells,blocksDoor} from './housing.js'
import {slots,wet} from './terrain.js'
import {setSize} from './grid.js'
import {inventory,summarize,countsCSV} from './map-counts.js'
setSize(64,64)
const catalog=JSON.parse(fs.readFileSync('catalog.json','utf8'))
const keys=new Map([...catalog,...homes].map(a=>[a.key||a.id,a]))
const byId=new Map([...catalog,...homes].map(a=>[a.id,a]))
const idx=(x,z)=>x+64*z,inside=(x,z)=>x>=0&&z>=0&&x<64&&z<64
const levels=Array.from({length:4096},(_,i)=>i<17*64?4:i<39*64?2:0)
const surface=Array(4096).fill(0),placed=[],used=new Map(),road=new Set()
const size=p=>p.turn%2?[...byId.get(p.id).dims].reverse():byId.get(p.id).dims
const flower='hexian-flower-tree',lilac='taffean-flower-tree',pine='welcoming-pine',bamboo='bamboo'
const pink='p5949',white='p5881',violet='p5984',peach='p5951',bush='azalea-bush',leaf='gardenia-bush'
const lamp='f5292',stone='f4971',pot='f5284',rock='f4985',hedge='f4798',rail='f5272'
function rect(x,z,w,d,fn){for(let v=z;v<z+d;v++)for(let u=x;u<x+w;u++){assert(inside(u,v));fn(u,v,idx(u,v))}}
function patch(x,z,w,d,c){rect(x,z,w,d,(u,v,i)=>{if(!road.has(i)&&!wet(surface[i]))surface[i]=c})}
function path(x,z,w,d,c=13){rect(x,z,w,d,(u,v,i)=>{assert(!wet(surface[i]),'water '+u+','+v);surface[i]=c;road.add(i)})}
const add=(key,x,z,turn=0,soft=false)=>{
 const a=keys.get(key);assert(a,'unknown '+key)
 const p={id:a.id,x,z,turn,...(a.resident?{resident:a.resident}:{})}
 const [w,d]=size(p),cells=slots(p,[w,d])
 const transit=['Cầu','Đường Dốc'].includes(a.mtype)
 const bad=cells.find(i=>used.has(i)||levels[i]!==levels[cells[0]]||road.has(i)&&!transit||
   wet(surface[i])!==(a.mtype==='Cầu'||key==='f4156'))
 if(!inside(x,z)||x+w>64||z+d>64||bad!==undefined){
  if(soft)return false
  throw Error([key,x,z,'collision',bad%64,Math.floor(bad/64),used.get(bad),road.has(bad),surface[bad]].join(' '))
 }
 for(const i of cells){used.set(i,key);if(transit)road.add(i)}
 placed.push(p);return true
}
const maybe=(...args)=>add(args[0],args[1],args[2],args[3]||0,true)
const group=(k,points)=>points.forEach(p=>add(k,...p))
function border(x,z,n,arr,vertical=false){
 for(let t=0;t<n;t++)maybe(arr[t%arr.length],x+(vertical?0:t),z+(vertical?t:0),0)
}
const meals=[]
function tea(x,z,table,chair,shade,axis=0){
 add(table,x,z)
 for(const dir of [-1,1]){
  const cx=axis?x:x+dir,cz=axis?z+dir:z,turn=axis?(dir<0?0:2):(dir<0?1:3)
  add(chair,cx,cz,turn);meals.push([cx,cz,turn,x,z])
 }
 if(shade)add(shade,x+(axis?1:0),z-(axis?0:1))
}
// Three terraces. The canal is four cells wide at each bridge.
rect(0,0,64,64,(x,z,i)=>{
 const pool=(cx,cz,w,d)=>((x-cx)/w)**2+((z-cz)/d)**2<=1
 const shift=Math.round(1.15*Math.sin((x-14)*Math.PI/17))
 if(z>=47+shift&&z<=50+shift)surface[i]=2
 if(pool(9,7,4.7,3.1)||pool(51,8,4.2,2.8)||pool(39,49,4.6,4.15)||pool(6,50,4,3.58))surface[i]=3
 if([14,15,31,32,49,50].includes(x)&&z>=45&&z<=53)surface[i]=z>=47&&z<=50?2:0
})
// Linked promenades. Keep every cell of the lane free from furniture.
for(let x=4;x<60;x++)path(x,13+Number(x<12||x>51),1,2,x<12||x>51?8:13);path(30,9,3,8,7);path(15,7,2,8,11);path(44,6,2,9,11)
path(18,7,8,1,11);path(16,7,2,1,11);path(39,6,6,1,11)
for(const x of [12,31,50]){path(x,15,2,7,8);add(x===31?'f3911':'f3660',x,17,2)}
path(12,21,40,1,8)
for(const x of [12,50]){path(x,21,2,9,8);path(x,28,2,6,8)}
path(31,21,2,5,7)
path(23,25,18,1);path(23,25,2,9);path(39,25,2,9)
path(29,25,2,8,11);path(33,25,2,8,11);path(30,26,4,1,11);path(30,30,4,1,11)
for(let x=3;x<=60;x++){
 const z=x<7||x>=57?31:x<19||x>=45?32:33
 path(x,z,1,3,7)
}
for(const x of [6,18,44,56])path(x-1,27,3,7)
for(const x of [14,31,49]){
 path(x,34,2,13,8);add(x===31?'f3911':'f3660',x,39,2)
 add(x===31?'f5289':'f3658',x,47)
 path(x,51,2,6,11)
}
path(4,43,56,2);path(4,55,56,2)
path(31,56,2,8,7)
for(const x of [5,19,44,57])path(x,56,2,6,11)
path(5,61,16,1);path(44,61,15,1)
path(3,33,2,6,8);path(59,33,2,6,8)
// Landings at the ends of the promenade.
for(const x of [3,59]){path(x,39,2,4,8);add('f3660',x,39,2)}
// Main house, blossom courtyard and listening garden.
add('house-bright',28,5)
patch(24,4,15,9,12);patch(24,9,15,4,11)
for(const x of [29,33]){add(pot,x,9);add(lamp,x,11)}
add('f5275',34,10);add('f5278',28,12)
tea(26,11,'f5288','f5290','f5286')
add('f4993',35,10);add('f5264',36,11);add('f5283',37,11)
group('f5280',[[25,5],[36,5]])
group(flower,[[22,4],[39,3],[25,1],[34,1]])
group(lilac,[[28,1],[31,1],[37,1]])
border(25,3,14,[bush,white,pink,leaf])
for(const x of [27,35])border(x,5,4,[violet,leaf,pink,bush],true)
for(const x of [24,38])border(x,9,4,[rail,rail,pot,stone],true)
border(25,12,3,[white,bush,pink]);border(35,12,3,[pink,bush,white])
// Western tea room and koi pond. East terrace has a spring and bamboo court.
patch(17,4,6,8,11);tea(19,6,'f3878','f3876','f4176')
group('f5398',[[18,9,3],[42,9,1]])
add('f5395',18,4);add('f3225',17,4);add('f5396',20,4);add('f4965',11,2)
group(rock,[[6,4],[13,5],[9,11],[48,5],[55,6],[47,9]])
group('f5024',[[13,9],[54,11]])
group('f4156',[[8,8,1],[50,8],[39,49,1],[6,50]])
add('f4505',42,3);path(42,5,2,1,11);add('f3493',39,5);add('f4965',52,3);add('f5271',48,10)
patch(39,7,5,6,12);tea(40,9,'f5397','f4164',null,1)
add('f4855',46,9);add('f5284',43,12);add('f3897',41,11)
group('f4967',[[7,12,2],[50,12,2]])
for(const x of [5,11,16,22,40,46,53,58])maybe(stone,x,12)
for(const [x,z] of [[3,2],[4,8],[15,2],[21,1],[39,1],[44,2],[48,1],[56,3],[57,8],[60,5]])maybe(x<22?pine:bamboo,x,z)
for(let x=2;x<63;x+=3){maybe([flower,lilac,pine,bamboo][x%4],x,0);maybe(x<40?flower:bamboo,x,15)}
for(let z=4;z<13;z+=3){maybe(flower,1,z);maybe(bamboo,61,z)}
for(let x=4;x<59;x++)if(x<15||x>46)for(let z=4;z<13;z++){
 const i=idx(x,z)
 if(!wet(surface[i])&&[1,-1,64,-64].some(d=>wet(surface[i+d])))maybe([pink,leaf,white,rock,violet][(x+z)%5],x,z)
}

// Four neighbours: each gets its own working yard, garden and seating.
/** @type {Array<[number,string,string,string,string,string]>} */
const yards=[
 [6,'manna',flower,pink,'f5107','f5284'],
 [18,'yunguo',bamboo,white,'f4971','f4762'],
 [44,'harpeno',lilac,violet,'f5275','f4815'],
 [56,'tika','apple-tree',peach,'f5107','f5194']
]
for(const [x,name,tree,fl,mail,accent] of yards){
 add('house-'+name,x-2,23)
 patch(x-4,22,9,10,12);patch(x-4,28,9,3,11)
 add(mail,x-2,27)
 add(name==='harpeno'?'f4371':accent,x+2,27)
 for(const s of [-1,1]){
  add(tree,x+(s<0?-4:3),22)
  border(x+s*3,24,4,[leaf,fl,bush,white],true)
  border(x+s*4,24,3,[hedge,hedge,fl],true)
  add(name==='yunguo'?stone:lamp,x+s*2,30)
 }
 border(x-2,22,5,[fl,bush,white,bush,fl])
 border(x-4,31,3,[rail,fl,rail]);border(x+2,31,3,[rail,fl,rail])
}
// Manna: pastry table and an outdoor record player.
tea(3,29,'f5288','f5290','f5286')
add('f4993',8,28);add('f5282',9,29);add('f5283',10,29)
add('f5291',8,29);add('f4373',5,19);group(flower,[[2,18],[8,18]])
// Yunguo: bamboo tea bench and a small plant nursery.
tea(15,29,'f4166','f3876','f4176')
add('f4771',20,28);add('f4760',22,28);add('f4767',20,29);add('f4762',22,29)
add('f4756',17,19);add('f4769',19,19);group(bamboo,[[14,18],[21,18]])
// Harpeno: reading nook, telescope and starlight swing.
add('f4815',41,28);add('f5454',42,29);add('f5401',41,29);add('f4371',41,30)
tea(47,29,'f4669','f5456','f5160')
group(lilac,[[40,18],[46,18]]);add('f4373',43,19);add('f5338',45,19)
// Tika: harvest counter, sunflower breakfast and orchard.
add('f4275',52,28);add('f4277',54,28);add('f4261',52,29);add('f5269',53,29)
tea(59,29,'f3860','f4164','f3867')
group('apple-tree',[[53,18],[56,18],[59,18]]);add('f4277',55,20)
for(const [x,z] of [[9,19],[15,20],[24,19],[37,19],[48,19],[60,20]])maybe(flower,x,z)
// Plaza: two food counters facing a ring of four walkways and a fountain.
patch(23,22,18,14,13)
add('f5276',31,28)
group('f4411',[[26,24],[36,24]])
group('f4415',[[25,24],[38,24]])
// The kiosk fronts have their own clearance along the promenade.
tea(26,28,'f5288','f5290','f5286')
tea(37,28,'f3860','f4164','f5160')
group('f5268',[[26,31,2],[36,31,2]])
group('f5282',[[28,30],[35,30]])
group('f5278',[[25,31],[38,31,2]])
group(lamp,[[28,26],[35,26],[28,32],[35,32]])
group('f5284',[[28,27],[35,27],[28,31],[35,31]])
group(flower,[[25,22],[37,22]])
for(const x of [26,36])border(x,26,2,[pink,white])
for(const [x,z] of [[4,30],[10,30],[14,31],[21,32],[24,32],[39,32],[43,32],[49,31],[53,31],[58,30]])maybe(lamp,x,z)
for(const x of [6,16,24,35,43,53]){
 const z=x===6||x===53?35:36
 maybe('f3661',x,z,2);maybe(lamp,x+2,z);maybe(bush,x-1,z)
 border(x-1,z+1,5,[white,leaf,peach,leaf,pink])
}
for(let x=6;x<59;x+=3)maybe(x%2?lilac:flower,x,37)
for(const x of [3,14,31,49,59]){
 for(const dx of [-1,2]){
  maybe(stone,x+dx,38);maybe(stone,x+dx,42)
  border(x+dx,39,3,[pink,bush,white],true)
 }
}
for(const x of [12,31,50])for(const dx of [-1,2]){
 maybe(stone,x+dx,16);maybe(stone,x+dx,20)
 border(x+dx,17,3,[white,leaf,peach],true)
}
// Canal and south bank: lamp pairs, picnic decks and three separate gardens.
for(const x of [14,31,49])for(const dx of [-1,2])for(const z of [46,51]){
 maybe(lamp,x+dx,z);maybe(dx<0?pink:white,x+dx,z+(z<50?-1:1))
}
for(const x of [8,19,25,36,42,53]){
 maybe('f5268',x,45);maybe(pot,x-1,45);maybe(leaf,x+2,45)
}
for(const x of [28,35]){tea(x,53,'f5288','f5290','f5286');maybe(pot,x,54)}
for(const x of [8,18,25,36,45,53]){
 maybe('f3661',x,53,2);maybe(stone,x+2,53);maybe(bush,x-1,53)
}
for(const x of [1,7,11,17,22,27,35,41,45,53,56,61]){
 maybe(x%3?flower:lilac,x,41);maybe(x%3?lilac:flower,x,51)
}
for(const x of [4,11,21,28,34,42,52,59])for(const z of [42,54])maybe(lamp,x,z)
for(let x=2;x<62;x+=2)for(let z of [46,47,51,52]){
 if(wet(surface[idx(x,z)]))continue
 if([64,-64].some(di=>wet(surface[idx(x,z)+di])))maybe([bush,white,rock,pink,leaf][(x+z)%5],x,z)
}
// West flower beds split by gravel aisles.
for(const x of [7,11,15])path(x+3,57,1,4,1)
for(let i=0;i<3;i++)for(let dz=0;dz<4;dz++)border(7+i*4,57+dz,3,[[white,pink,white],[violet,'p5945',violet],[peach,'p5882',peach]][i])
add('f4771',2,58);add('f4760',4,58);add('f4773',3,59)
add('f5293',22,59);add('f5285',24,59);add('f5283',25,59);add('f5273',26,59)
patch(21,57,7,5,11);path(23,56,2,3,11);group('f5268',[[21,61,2],[25,61,2]])
// Moon-viewing decks flank the entrance.

for(const x of [30,33]){add(lamp,x,58);add(lamp,x,62);border(x,59,3,[white,bush,pink],true)}
// Picnic lawn and east farm.
patch(36,57,7,5,12);path(38,57,2,2,11)
add('f5064',38,59,2);add('f4214',40,59);add('f5282',41,59);add('f5274',36,59);add('f5283',37,59)
group(flower,[[35,61],[41,61]])
for(const x of [46,50,54]){
 patch(x,57,3,4,9)
 for(let z=57;z<=60;z++)border(x,z,3,[x===46?'p424':x===50?'p454':'p455'])
 if(x!==54)path(x+3,57,1,4,1)
}
add('f5521',59,57);add('f4767',59,59);add('f4760',60,59);add('f4275',59,60)
for(let x=2;x<62;x+=3){
 if(x<27||x>36)maybe(x%2?flower:'apple-tree',x,62)
}
for(const x of [0,62])for(let z=18;z<60;z+=4)maybe(z%3?pine:bamboo,x,z)
// Flower edging follows the curve of each terrace, clear of doorways.
for(const x of [4,9,18,23,34,39,49,54]){
 border(x,15,4,[pink,'p5945',peach,white])
 border(x,36,4,['p5882',pink,white,'p5945'])
 border(x,42,4,[violet,white,pink,peach])
}
for(const x of [23,39])for(let z=8;z<13;z++)maybe(z%2?pink:white,x,z)
for(let x=25;x<=38;x++){
 if(x===30||x===31||x===32||x===33)continue
 maybe([pink,'p5945','p5882'][x%3],x,23)
}
for(const x of [1,2,59,60])border(x,9,4,[violet,white,leaf,bush],true)
const output=splitMap(placed,levels,surface)
console.log(output.items.length,output.houses.length)

// Re-read the finished map, independently of the placement helper.
function verify(map){
 const records=readMap(map),H=map.levels,S=map.surface
 const blocked=new Set(),walk=new Set(),occupied=new Set(),stairs=new Set()
 assert.equal(map.width,64);assert.equal(map.depth,64)
 assert.equal(H.length,4096);assert.equal(S.length,4096)
 for(const p of records){
  const a=byId.get(p.id)
  assert(a&&[0,1,2,3].includes(p.turn),p.id)
  const [w,d]=size(p),cells=slots(p,[w,d])
  assert(p.x>=0&&p.z>=0&&p.x+w<=64&&p.z+d<=64)
  const stair=a.mtype==='Đường Dốc',bridge=a.mtype==='Cầu'
  for(const i of cells){
   assert(!occupied.has(i),'duplicate '+i);occupied.add(i)
   assert.equal(H[i],H[cells[0]])
   assert.equal(wet(S[i]),bridge||a.key==='f4156')
   if(stair||bridge)walk.add(i)
   else{blocked.add(i);assert(!road.has(i),'on path '+[p.id,p.x,p.z])}
  }
  if(stair){
   assert.equal(p.turn,2)
   for(let x=p.x;x<p.x+w;x++){
    const i=idx(x,p.z)
    assert.equal(H[i-64]-H[i],2)
    stairs.add(i)
   }
  }
 }
 for(let i=0;i<S.length;i++)if(!blocked.has(i)&&!wet(S[i]))walk.add(i)
 const bfs=(allowed)=>{
  const start=idx(31,63),seen=new Set([start]),queue=[start]
  for(const i of queue){
   for(const j of [i+64,i-64,i+1,i-1]){
    if(!allowed.has(j)||seen.has(j)||Math.abs(i%64-j%64)>1)continue
    if(H[j]!==H[i]&&!(Math.abs(j-i)===64&&stairs.has(Math.max(i,j))))continue
    queue.push(j);seen.add(j)
   }
  }
  return seen
 }
 const reach=bfs(walk),paved=bfs(road)
 assert.equal(paved.size,road.size,'disconnected lane '+[...road].filter(i=>!paved.has(i)).slice(0,4))
 for(const i of road)assert(reach.has(i),'not walkable '+i)
 for(const p of map.houses){
  assert(doorOK(p,H,S)&&entryCells(p).every(i=>paved.has(i)&&reach.has(i)),p.id)
  for(const other of records)if(other!==p)assert(!blocksDoor(p,other,size),other.id)
 }
 for(const [x,z,t,X,Z] of meals){
  const p=records.find(p=>p.x===x&&p.z===z)
  assert(p.turn===t&&X-x===[0,1,0,-1][p.turn]&&Z-z===[1,0,-1,0][p.turn])
 }
 for(const [x,z] of [[15,7],[45,6],[42,5],[43,5],[31,25],[12,30],[50,30],[26,29],[37,29],[14,49],[31,49],[49,49],[10,58],[48,61],[38,57],[23,58],[59,56]])assert(reach.has(idx(x,z)),[x,z].join())
 const groups={}
 for(const p of map.items){
  const a=byId.get(p.id)
  const name=['Cầu','Đường Dốc'].includes(a.mtype)?a.mtype:a.status==='nature'?a.group:
    /lamp|lantern|light/i.test(a.en)?'Đèn':/chair|bench|sofa|stool|table|shade|umbrella|swing/i.test(a.en)?'Bàn ghế và ô':/fence|balustrade/i.test(a.en)?'Hàng rào':/potted|plant|flower|grow|nursery|topiary/i.test(a.en)?'Chậu cây và giá trồng':'Tiểu cảnh và phụ kiện'
  groups[name]=(groups[name]||0)+1
 }
 const inv=inventory(records,byId,H,S,64)
 const rows=summarize(inv.all)
 assert.equal(rows.reduce((sum,x)=>sum+x.count,0),records.length)
 assert.equal(summarize(inv.all,'','Nhà ở').length,5)
 assert.equal(summarize(inv.all,'2','Nhà ở').length,4)
 for(const q of ['đèn','den'])assert.equal(summarize(inv.all,'','',q).reduce((n,v)=>n+v.count,0),groups['Đèn'])
 assert.equal(summarize(inv.all,'','','f5292').length,1)
 assert.equal(countsCSV(rows).split('\r\n').length,rows.length+1)
 console.log({groups,roads:paved.size,water:S.filter(wet).length,seats:meals.length,distinct:rows.length,heights:inv.heights.map(h=>[h,summarize(inv.all,String(h)).reduce((n,v)=>n+v.count,0)])})
}
verify(output)
if(process.argv.includes('--check'))assert.deepEqual(JSON.parse(fs.readFileSync('Pho-Hoa-Harumi.json','utf8')),output)
else fs.writeFileSync('Pho-Hoa-Harumi.json',JSON.stringify(output))
