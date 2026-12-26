import {billOfMaterials,glennCSV} from './glenn.js'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {homes,readMap,splitMap,isHome,doorOK,entryCells,blocksDoor} from './housing.js'
import {slots,wet} from './terrain.js'
import {setSize} from './grid.js'
import {inventory,summarize} from './map-counts.js'
setSize(64,64)
const catalog=JSON.parse(fs.readFileSync('catalog.json','utf8'))
const keys=new Map([...catalog,...homes].map(a=>[a.key||a.id,a]))
const byId=new Map([...catalog,...homes].map(a=>[a.id,a]))
const idx=(x,z)=>x+64*z,inside=(x,z)=>x>=0&&z>=0&&x<64&&z<64
const levels=Array.from({length:4096},(_,i)=>i<18*64?4:i<39*64?2:0)
const surface=Array(4096).fill(0),placed=[],used=new Map(),road=new Set()
const size=p=>p.turn%2?[...byId.get(p.id).dims].reverse():byId.get(p.id).dims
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
// Central stream, paired falls, and a tea pier extending into a twin-lobed lake.
rect(0,0,64,64,(x,z,i)=>{
 const oval=(u,v,w,h)=>((x-u)/w)**2+((z-v)/h)**2<=1
 if(oval(31.5,14,5.4,2.8)||oval(26,51,6.7,5.7)||oval(37,51,6.7,5.7)||oval(31.5,54,9,5.5))surface[i]=3
 if(z>=16&&z<=51&&x>=30&&x<=33)surface[i]=z<=17||z>=46?3:2
 if(z>=18&&z<=26&&oval(31.5,21,4.3,4.7))surface[i]=3
 if(z>=53&&x>=28&&x<=35&&(z<57||x>=30&&x<=33))surface[i]=0
})
const white='p5881',pink='p5949',purple='p5984',sun='p5910',shrub='azalea-bush',leaf='gardenia-bush'
const lamp='f5392',daisy='f5472',rose='f4501',rock='f5253',rail='f4983',bench='f5398'
const maple='hexian-flower-tree',pine='welcoming-pine',lilac='taffean-flower-tree'
function pair(x,z,table='f4431',chair='f5456',shade=null){
 tea(x,z,table,chair,shade)
}
function run(k,x,z,n){for(let t=0;t<n;t++)add(k,x+t,z)}
// The upper promenade splits around the spring. All crossings land on a dry path.
path(3,14,23,2);path(38,14,23,2)
path(24,10,16,2,12);path(24,11,2,4);path(38,11,2,4)
path(31,8,2,3,11)
for(const x of [16,46]){
 path(x,14,2,4);for(const dx of [0,1])add('f5040',x+dx,18,2);path(x,22,2,9)
}
for(const x of [4,58]){
 path(x,6,2,9,11);path(x,30,2,7)
}
path(4,6,19,1,11);path(41,6,19,1,11)
for(const x of [12,50])path(x,6,2,9,11)
for(const z of [30,36,44]){
 path(3,z,27,2,z===30?7:8);path(34,z,27,2,z===30?7:8)
 for(const dz of [0,1])add('f5042',30,z+dz,1)
}
for(const x of [10,25,37,52]){
 path(x,31,2,8);for(const dx of [0,1])add('f5040',x+dx,39,2);path(x,43,2,2)
}
for(const x of [3,17,45,59])path(x,45,2,16,x===17||x===45?8:1)
path(3,60,58,2,12);path(31,53,2,11,11)
path(5,52,12,1,1);path(47,52,12,1,1)
for(const x of [10,52])path(x,45,2,16,1)
// Hilltop courtyard, open workshop and blossom kitchen.
add('house-small',29.5,4)
patch(23,3,18,7,13);patch(24,7,16,3,11)
group(rose,[[30,8],[33,8]])
group('f4174',[[29,9],[34,9]])
pair(26,8,'f5397','f5456','f4176')
add('f5399',36,7);add('f5395',36,6);add('f5396',38,7)
add('f5397',37,9);add('f4172',39,7)
group('f5394',[[25,4],[26,4],[27,4],[36,4],[37,4],[38,4]])
group('f4965',[[25,5],[38,5]])
for(const x of [23,40])border(x,4,6,[shrub,white,pink],true)
for(const x of [23,40])run(rail,x,13,1)
for(const x of [26,37])add(lamp,x,12)
group(pine,[[21,3],[41,3],[24,0],[38,0]])
group(maple,[[27,1],[30,0],[32,0],[35,1]])
for(const x of [18,42]){patch(x,7,4,6,11);path(x+1,7,2,7,11)}
add('f4226',18,8,1);add('f5062',18,10);add('f4756',21,8,3)
add('f4762',21,10);add('f4760',21,11);add('f4764',18,11)
add('f4526',42,8,1);add('f4359',42,10);add('f3935',42,11)
add('f5234',45,9);add('f3822',45,8);add('f3852',45,10)
for(const x of [22,41])border(x,7,6,[leaf,white,pink,shrub],true)
// Orchard to the west, bamboo and reading tables to the east.
for(const [x,k] of [[2,'plum-tree'],[6,'apple-tree'],[9,'mango-tree'],[14,'avocado-tree']]){
 for(const z of [1,4,8,11])add(k,x,z)
}
for(const x of [48,53,56,60])for(const z of [1,4,8,11])if(x!==53||z>5)maybe(x===53?pine:'bamboo',x,z)
for(const x of [6,9,16,46,54,58])maybe(bench,x,13)
patch(49,2,7,4,11)
add('f5465',51,3);add('f5456',51,4,2)
add('f5465',54,3);add('f5456',54,4,2)
add('f4170',52,2)
for(let x=2;x<62;x++)if(x<29||x>34)maybe([white,pink,leaf,shrub][x%4],x,16)
for(let x=3;x<63;x+=4)maybe(x%3?lilac:pine,x,0)
// Four homes. Each patio has a two-cell lane, a pair of planters and distinct furniture.
for(const [i,name] of ['yunguo','manna','heyu','tika'].entries()){
 const x=[8,22,40,54][i],tree=['bamboo',maple,pine,'apple-tree'][i],fl=[white,pink,purple,sun][i]
 path(x,27,2,4,12);patch(x-4,22,10,8,11)
 add('house-'+name,x-1.5,23)
 for(const u of [x-1,x+2])add(i%2?rose:daisy,u,27)
 for(const u of [x-4,x+4]){
  add(tree,u,22);border(u,24,3,[shrub,fl,white],true)
 }
 border(x-3,22,7,[leaf,fl,white]);border(x-3,24,3,[fl,white,fl],true)
 for(const u of [x-4,x+5])add(lamp,u,29)
 for(const u of [x-3,x+2])border(u,29,3,[fl,leaf,fl])
}
pair(6,28,'f5397','f5456')
add('f5395',10,28);add('f4172',12,28)
pair(20,28,'f4431','f4443')
add('f5399',24,28);add('f4501',26,28)
pair(38,28,'f4981','f5456')
add('f5399',42,28);add('f4168',44,28)
pair(52,28)
add('f4275',56,28);add('f3852',58,28)
// Narrow garden lanes to the two end cottages.
for(const x of [2,60]){
 path(x,24,1,7,1);path(x===2?2:58,30,3,1,7)
 for(const z of [24,26,28])maybe(z===26?lamp:shrub,x===2?1:61,z)
}
for(const x of [16,46,10,25,37,52]){
 const z=x===16||x===46?22:38
 for(const u of [x-1,x+2])maybe(lamp,u,z)
}
for(const x of [2,5,9,13,19,23,38,42,50,54,58,61]){
 maybe(x%2?maple:lilac,x,18);maybe(x%3?pine:'ginkgo',x,20)
}
for(let z=18;z<39;z++)for(const x of [27,28,29,34,35,36]){
 if((z<32||z>35)&&(wet(surface[idx(x,z)-1])||wet(surface[idx(x,z)+1])))maybe([rock,leaf,pink,white][z%4],x,z)
}
// Riverside street market. A grocery, a tea stand and two open-air dining decks.
for(const x of [12,39])patch(x,32,13,4,11)
add('f4002',13,32);add('f4006',15,32);add('f3990',12,32)
add('f3998',13,34);add('f4008',14,34);add('f4011',16,34);add('f3994',12,34)
path(17,32,2,4,12);path(45,32,2,4,12)
pair(21,34,'f5380','f5383','f5160')
add('f5232',23,32);add('f3608',24,32)
add('f3585',39,32);add('f3929',40,32)
pair(42,34,'f4431','f5456','f5160')
add('f4004',47,32);add('f5234',48,32);add('f3935',49,32);add('f4359',50,32)
add('f3924',49,34);add('f3926',48,34,1);add('f3926',50,34,3)
for(const x of [6,55]){
 patch(x,32,3,4,13);add('f4154',x,33);add(daisy,x+2,33)
}
for(const x of [27,34]){
 patch(x,32,3,4,12);add(bench,x,33);add(lamp,x+2,34)
}
for(let x=2;x<62;x++){
 if(x%7<5)maybe([pink,white,shrub,white,purple][x%7],x,38)
 if(x%5===0)maybe(maple,x,40)
}
// Lower farm, flower ribbons, and lakeside pier.
for(const x of [6,13,48,55])for(const z of [47,54]){
 const crop=['p424','p456','p458','p461'][Number(x===13)+2*Number(z===54)]
 for(let t=0;t<5;t++)for(let j=0;j<3;j++){
  if(x<20){patch(x+j,z+t,1,1,9);add(crop,x+j,z+t)}
  else if(t%4!==0||j===1)add([pink,white,purple,sun][(t+Number(x===55)*2+Number(z===54))%4],x+j,z+t)
 }
}
add('f4275',7,46);add('f4767',15,46);add('f4760',13,46)
add('f4771',48,46);add('f4762',55,46);add('f5345',57,46)
for(const x of [6,13,48,55]){add(bench,x,59,2);add(lamp,x+2,59)}
for(const x of [20,41]){add(bench,x,46);add(bench,x,58,2)}
for(const x of [19,44])for(const z of [47,53,57])add(lamp,x,z)
group('f4156',[[25,50,1],[39,55,3]])
patch(28,53,8,4,15)
pair(29,55,'f5397','f5456','f4176')
pair(34,55,'f5397','f5456','f4176')
for(const x of [28,35])for(const z of [53,56])add('f4158',x,z)
group('f4174',[[30,59],[33,59],[29,43],[34,43]])
for(const x of [23,36])run(rail,x,59,4)
for(let x=19;x<45;x++)for(let z=46;z<=59;z++){
 const i=idx(x,z)
 if((x<28||x>35)&&[1,-1,64,-64].some(d=>wet(surface[i+d])))maybe([white,pink,leaf,rock,shrub,purple][(x+z)%6],x,z)
}
for(const x of [1,20,42,59])for(const z of [40,42])maybe(z===40?pine:shrub,x,z)
for(const x of [3,47])for(const z of [46,53]){
 for(let j=0;j<12;j++)maybe([white,shrub,pink,leaf][j%4],x+j,z)
}
for(const x of [21,39])maybe(maple,x,56)
for(const x of [0,61])for(let z=2;z<63;z+=3)maybe([lilac,maple,pine,'ginkgo'][z%4],x,z)
for(let x=2;x<62;x+=3)maybe(x%2?maple:pine,x,62)
for(const x of [2,15,47,60])for(const z of [28,32,35,47,54])maybe(shrub,x,z)
// Frame the landings, leaving the full ramp width clear.
for(const x of [10,25,37,52])for(const u of [x-1,x+2]){
 border(u,39,5,[leaf,white,pink,white,shrub],true)
}
for(const x of [16,46])for(const u of [x-1,x+2]){
 border(u,18,4,[shrub,white,pink,leaf],true)
}
for(const x of [28,35])border(x,4,4,[shrub,white,pink,leaf],true)
for(const x of [6,39])border(x,42,12,[pink,white,shrub,white])
const output=splitMap(placed,levels,surface)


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

 for(const [x,z] of [[19,9],[43,9],[16,22],[46,22],[17,33],[45,33],[31,54],[10,52],[52,52]])assert(paved.has(idx(x,z)))
 const bill=billOfMaterials(records,byId)
 assert.equal(bill.other.length,0,'Unknown sources')
 assert.equal(bill.bought+bill.made,records.filter(p=>!isHome(p)&&byId.get(p.id).status!=='nature').length)
 assert.equal(bill.cost,30380);assert.equal(bill.bought,83);assert.equal(bill.made,122)
 assert.equal(bill.buy.length,43);assert.equal(bill.make.length,17)
 assert.equal(bill.materials.length,8)
 assert.equal(glennCSV(bill).split('\r\n').length,70)
 const changes=billOfMaterials([...records,{id:keys.get('f4156').id},{id:keys.get('f5042').id}],byId)
 assert.equal(changes.cost,bill.cost+620)
 assert.equal(new Map(changes.materials).get('Mảnh gỗ vỡ'),426)
 assert.equal(billOfMaterials([{id:keys.get('f4505').id}],byId).other.length,1)
 console.log({Glenn:bill.bought,Dough:bill.cost,craft:bill.made})
 const rows=summarize(inventory(records,byId,H,S,64).all)
 console.log({items:records.length,types:rows.length,homes:map.houses.length,roads:paved.size,water:S.filter(wet).length})
}
verify(output)
const file='Ben-Hoa-Moc.json'
if(process.argv.includes('--check'))assert.deepEqual(JSON.parse(fs.readFileSync(file,'utf8')),output)
else fs.writeFileSync(file,JSON.stringify(output))
