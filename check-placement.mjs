import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {setSize} from './grid.js'
import {STEP,slots,hills,flat} from './terrain.js'
import {initial} from './island.js'
import {homes,readMap,blocksDoor,isHome,doorOK} from './housing.js'
import {sites} from './illusionn-sites.js'
import {planSizes,footprint,modelFile,landing,support,onTable,crossing,levelAt} from './placement.js'
const json=name=>JSON.parse(readFileSync(name+'.json'))
const rows=json('catalog'),data=new Map([...rows,...homes,...sites,{id:'shop',dims:[4,4],layer:1}].map(a=>[a.id,a]))
const dims=p=>footprint(data.get(p.id),p)
assert.equal(STEP*2,1)
assert.equal(rows.filter(a=>a.revision===9).length,57)
const keys=new Map(rows.map(a=>[a.key,a]))
for(const [key,[w,d]] of Object.entries(planSizes)){
 const a=keys.get(key),p={id:a.id,fit:'heyu',turn:0}
 const b=readFileSync('models/'+modelFile(a,p))
 const g=JSON.parse(b.subarray(20,20+b.readUInt32LE(12)))
 const v=g.accessors[g.meshes[0].primitives[0].attributes.POSITION]
 assert.equal(b.length,b.readUInt32LE(8))
 assert(Math.abs(v.min[1])<.001)
 assert(v.max.every((x,i)=>Math.abs(x-v.min[i]-a.planSize[i])<.001))
 assert(a.planSize[0]<=w+.001&&a.planSize[2]<=d+.001)
 for(let turn=0;turn<4;turn++){
  p.turn=turn
  assert.deepEqual(dims(p),turn%2?[d,w]:[w,d])
  if(!crossing(a))continue
  setSize(16,16)
  p.x=turn%2?4.5:4;p.z=turn%2?4:4.5
  const H=flat(),S=flat(),bridge=key==='f4138'
  for(let k=4;k<4+d+1;k++)for(let j=4;j<6;j++){
   const i=turn%2?16*j+k:16*k+j
   if(bridge&&k>4&&k<4+d)S[i]=2
   if(!bridge&&k===(turn>=2?4:4+d))H[i]=2
  }
  const land=landing(a,p,H,S)
  assert(land.ok,key+' turn '+turn)
  assert.equal(levelAt(a,p,H),0)
  assert.equal(support(a,p,H,S).y,0)
  if(bridge)assert.equal(land.span.length,12)
  S[land.top[0]]=2
  assert(!landing(a,p,H,S).ok)
 }
}
const pair=k=>({id:keys.get(k).id,x:1,z:2})
assert(onTable(pair('f4056'),pair('f4979'),data))
assert(!onTable(pair('f4056'),pair('f3553'),data))
assert(!onTable(pair('f4056'),{...pair('f4979'),x:1.5},data))
const stats={placed:0,bridges:0,stairs:0,tables:0}
setSize(16,16)
for(const name of ['garden','Ben-Hoa-Moc','Pho-Hoa-Harumi','Thanh-Khe-Biet-Vien-Heyu','Vuon-Thanh-Khe','Tiem-ben-thac','illusionn']){
 const m=name==='garden'?{width:16,depth:16,items:initial(),levels:hills(),surface:flat()}:json(name)
 const {width,depth,levels:H,surface:S}=m
 setSize(width,depth)
 const objects=readMap(m),occupied=new Map(),houses=objects.filter(isHome)
 for(const p of objects){
  const a=data.get(p.id),[w,d]=dims(p),label=name+' '+p.id+' '+p.x+'/'+p.z
  assert(p.x>=0&&p.z>=0&&p.x+w<=width&&p.z+d<=depth,label)
  if(crossing(a)){
   const land=landing(a,p,H,S)
   assert(land.ok,label)
   if(a.mtype==='Cầu')stats.bridges++
   else {
    stats.stairs++
    const base=support(a,p,H,S)
    assert(Math.abs(base.y+base.scaleY-H[land.top[0]]*STEP)<.001,label)
   }
  }else assert(new Set(slots(p,[w,d]).map(i=>H[i])).size===1,label)
  if(isHome(p))assert(doorOK(p,H,S),label)
  if(a.layer)for(const h of houses)if(h!==p)assert(!blocksDoor(h,p,dims),label)
  let stacked=false
  for(let x=p.x;x<p.x+w;x+=.5)for(let z=p.z;z<p.z+d;z+=.5){
   const key=[x,z,a.layer].join('/'),others=occupied.get(key)||[]
   for(const q of others){
    assert(onTable(p,q,data)||onTable(q,p,data),label+' vs '+q.id)
    stacked=true
   }
   occupied.set(key,[...others,p])
  }
  if(stacked)stats.tables++
  stats.placed++
 }
}
console.log('Placement checks',stats)
