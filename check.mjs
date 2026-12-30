import {footprint} from './placement.js'
import {initial} from './island.js'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const rows=JSON.parse(fs.readFileSync('catalog.json')),a=new Map(rows.map(a=>[a.id,a]))
import {hills,flat,slots,joinCells,brushCells} from './terrain.js'
let grid=new Map()
assert.equal(rows.filter(a=>a.status==='nature').length,270)
const H=hills()
for(let n=1;n<=3;n++)for(let i=0;i<256;i++)assert(brushCells(i,n).length===n*n&&brushCells(i,n).every(x=>x>=0&&x<256))

assert.equal(a.size,1376)
assert.equal(new Set(rows.map(a=>a.key)).size,1376)
for(let p of initial()){
 assert(a.has(p.id),p.id)
 let [w,h]=a.get(p.id).dims
 if(p.turn%2)[w,h]=[h,w]
 const c=slots(p,[w,h]);assert(c.every(i=>H[i]===H[c[0]]),p.id+' '+p.x+' '+p.z)
 for(let x=p.x;x<p.x+w;x+=.5)for(let z=p.z;z<p.z+h;z+=.5){
 let k=[x,z,a.get(p.id).layer].join(',')
 assert(!grid.has(k),k+' '+grid.get(k)+' '+p.id);grid.set(k,p.id)
 }
}
for(const m of rows){
 assert(m.source==='MuMu'&&m.photo.startsWith('/img/'),m.id)
 assert(m.size[0]<=m.dims[0]+.001&&m.size[2]<=m.dims[1]+.001,m.id)
 assert(m.poly>0,m.id)
 const b=fs.readFileSync('models/'+m.id+'.glb')
 assert.equal(b.readUInt32LE(8),b.length)
 assert.equal(fs.readFileSync('thumbs/'+m.id+'.webp').toString('ascii',8,12),'WEBP')
}
console.log('Verified',a.size,'MuMu entries and model pairs,',initial().length,'placements. Sizes from matching source',rows.filter(m=>m.foot).length)
for(const attr of ['status','level'])console.log(rows.reduce((obj,a)=>(obj[a[attr]]=(obj[a[attr]]||0)+1,obj),{}))
const heyu=JSON.parse(fs.readFileSync('manifest.json'))
const model=fs.readFileSync('models/heyu.glb')
assert.equal(model.length,model.readUInt32LE(8))
const gltf=JSON.parse(model.subarray(20,20+model.readUInt32LE(12)).toString())
assert.equal(heyu.heights.length,26)
assert(heyu.heights.every(r=>r.length===19))
assert.equal(heyu.heights.flat().filter(i=>i===3).length,14)
assert.equal(heyu.places.length,112)
assert.equal(heyu.bill.length,40)
for(const [i,b] of heyu.bill.entries())assert.equal(gltf.nodes.filter(n=>n.extras?.code===i).length,b[1])
assert.equal(heyu.bill.slice(0,13).reduce((a,b)=>a+b[1]*b[2],0),7960)
assert.equal(heyu.bill.slice(30).reduce((a,b)=>a+b[2],0),3950)
assert.equal(JSON.parse(fs.readFileSync('inventory.json')).length,14)
console.log('Heyu 19x26, 4 floors, 112 items and 14 reference images verified')

import {N,D,sizeOK,setSize} from './grid.js'
import {paintStroke,buildRelief,floorY} from './terrain.js'
import {Group} from 'three'
const shop=fs.readFileSync('models/shop.glb')
assert.equal(shop.length,shop.readUInt32LE(8))
const nodes=JSON.parse(shop.subarray(20,20+shop.readUInt32LE(12)).toString()).nodes
const stock=nodes.filter(n=>n.extras?.tag&&n.extras.kind!=='Địa hình')
assert.equal(stock.length,17)
assert.equal(new Set(stock.map(n=>n.extras.tag)).size,15)
for(const t of ['Máy bán hàng','Quầy kính'])assert.equal(stock.filter(n=>n.extras.tag===t).length,2)
for(const n of stock)if(n.extras.parent)assert(stock.some(m=>m.name===n.extras.parent))
const photos=JSON.parse(fs.readFileSync('models/shop-photos.txt'))
assert(photos.length===2&&photos.every(p=>p.startsWith('iVBORw0KGgo')))
assert(!sizeOK(15)&&sizeOK(65)&&sizeOK(168)&&!sizeOK(16.5))
for(const [w,d] of [[16,16],[27,39],[64,16],[16,64],[64,64]]){
 setSize(w,d)
 const i=N*Math.floor(D/2)+Math.floor(N/2)
 const heights=flat(),tiles=flat(),groups=joinCells([{x:0,z:0}],()=>[2,2])
 assert.equal(heights.length,w*d)
 for(const size of [1,2,3,5,7,9])for(const j of [0,i,N-1,N*(D-1),N*D-1])for(const shape of ['river','hill','lake']){
 const cells=brushCells(j,size,shape)
 assert(cells.includes(j)&&cells.every(k=>k>=0&&k<w*d))
 }
 const stroke=(mode,n=1,target=0,begin=i)=>paintStroke(heights,tiles,groups,new Set([0]),begin,mode,n,target)
 const hill=stroke('hill',7);hill.line(i);assert(hill.H[i]>hill.H[i+3]);assert.equal(heights[i],0)
 const river=stroke('river',1,0,0);river.line(0);river.line(i);assert(river.skipped&&river.S[0]===0&&river.S[i]===2)
 const lake=paintStroke(hill.H,river.S,groups,new Set(),i,'lake',7);lake.line(i)
 assert(brushCells(i,7,'lake').every(k=>lake.S[k]===3&&lake.H[k]===hill.H[i]))
 for(const n of [-4,8]){
 const tier=stroke('level',1,n,0);tier.line(0)
 assert([0,1,N,N+1].every(k=>tier.H[k]===n))
 }
 const up=stroke('up');up.line(i);up.line(i+2);up.line(i);assert.equal(up.H[i],1)
 const step=stroke('down');step.line(i);assert.equal(step.H[i],-1)
 const dirt=stroke('dirt');dirt.line(i);assert.equal(dirt.S[i],1)
 assert(floorY(0,2)<floorY(0,1))
 const scene=new Group(),relief=buildRelief(scene,{})
 relief.fill(hill.H,river.S);assert.equal(relief.probe.count,w*d)
 relief.fill(heights.map((_,i)=>(i%w+Math.floor(i/w))%2?8:-4),tiles.map(()=>2))
 for(const m of scene.children)if(m.isInstancedMesh)assert(m.count<=m.instanceMatrix.count)
}
setSize(16,16)
console.log('Shop 17 pieces, 2 photos, 5 grid sizes, strokes, bounds, water, hills and waterfalls verified')


import {cottage} from './cottages.js'
import {homes,houseById,entryCells,entry,doorOK,blocksDoor,splitMap,readMap,heyuParts} from './housing.js'
for(const file of ['Vuon-Thanh-Khe.json','Tiem-ben-thac.json']){
 const {width,depth,items,surface,levels,houses}=JSON.parse(fs.readFileSync(file))
 assert.equal(width,64);assert.equal(depth,64);setSize(width,depth)
 assert.equal(surface.length,4096);assert.equal(levels.length,4096)
 assert(surface.every(v=>[0,1,2,3].includes(v)))
 const seen=new Set(),tiers=new Set(levels),village=file.startsWith('Vuon')
 if(village)assert.deepEqual(tiers,new Set([0,2,4]))
 for(const p of items){
 const asset=a.get(p.id)??(!village&&p.id==='shop'?{dims:[4,4]}:null)
 assert(asset,p.id)
 assert([0,1,2,3].includes(p.turn))
 const [x,z]=p.turn%2?asset.dims.slice().reverse():asset.dims
 assert(p.x>=0&&p.z>=0&&p.x+x<=64&&p.z+z<=64)
 const cells=slots(p,[x,z])
 for(const i of cells){
 assert(!seen.has(i),p.id+' at '+i)
 assert(levels[i]===levels[cells[0]])
 assert(surface[i]<2||asset.mtype==='Cầu')
 seen.add(i)
 }
 }
 if(village){
 assert.equal(items.filter(p=>a.get(p.id).mtype==='Cầu').length,4)
 assert.equal(items.filter(p=>a.get(p.id).mtype==='Đường Dốc').length,6)
 assert.equal(items.filter(p=>a.get(p.id).key==='f4387').length,0)
 assert.equal(houses.length,5)
 assert.equal(new Set(houses.map(p=>p.resident)).size,5)
 assert.equal(homes.length,12)
 for(const home of homes){
  if(!['Yunguo','Manna'].includes(home.resident)){
   const g=cottage(home).geometry
   g.computeBoundingBox()
   const {min,max}=g.boundingBox
   assert(min.y>=-.001&&min.x>=-home.dims[0]/2&&max.x<=home.dims[0]/2&&min.z>=-2.001&&max.z<=2.001,home.id)
   g.dispose()
  }
  for(let turn=0;turn<4;turn++){
   const p={id:home.id,resident:home.resident,x:10,z:10,turn}
   const H=flat(),S=flat(),step=entryCells(p)[0]
   assert(doorOK(p,H,S))
   assert(blocksDoor(p,entry(p),()=>[1,1]))
   S[step]=2;assert(!doorOK(p,H,S))
   S[step]=0;H[step]=1;assert(!doorOK(p,H,S))
   H[step]=0
   const [x,z]=[[10,60],[60,10],[10,0],[0,10]][turn]
   assert(!doorOK({...p,x,z},H,S))
  }
 }
 assert.deepEqual(splitMap(readMap({items,houses}),levels,surface),{items,houses,levels,surface,width,depth})
 for(const p of houses){
 const home=houseById.get(p.id)
 assert(doorOK(p,levels,surface))
 const cells=slots(p,home.dims)
 for(const i of cells){assert(!seen.has(i)&&surface[i]<2&&levels[i]===levels[cells[0]]);seen.add(i)}
 assert(!items.some(q=>a.get(q.id).layer&&blocksDoor(p,q,q=>q.turn%2?a.get(q.id).dims.slice().reverse():a.get(q.id).dims)))
 }
 for(const p of items.filter(m=>m.style==='heyu'))assert(gltf.nodes.some(n=>n.extras?.code===heyuParts[a.get(p.id).key]))
 }
 console.log(file,items.length,'placements verified within 64x64, no overlaps')
}
setSize(16,16)

import {sites,landmark} from './illusionn-sites.js'
import {expandMap,stops} from './illusionn-atlas.js'
import {wet} from './terrain.js'
{
 const map=JSON.parse(fs.readFileSync('illusionn.json'))
 const all=readMap(map),ids=new Map([...a,...houseById,...sites.map(t=>[t.id,t])])
 const inventory=JSON.parse(fs.readFileSync('illusionn-inventory.json'))
 assert.equal(all.length,625)
 assert.equal(map.houses.length,5)
 assert.equal(stops.length,18)
 for(const site of sites)assert(landmark(site).children.length>0)
 assert.deepEqual(all.reduce((r,p)=>{r[p.id]=(r[p.id]||0)+1;return r},{}),inventory)
 const state={...map,items:all}
 function validateFrame(t){
 const {width,depth,items,levels:H,surface:S,origin}=t
 setSize(width,depth)
 assert.equal(H.length,N*D);assert.equal(S.length,H.length)
 assert(S.every(k=>Number.isInteger(k)&&k>=0&&k<=16))
 const seen=new Set()
 for(const p of items){
 const obj=ids.get(p.id);assert(obj,p.id)
 const dims=p.turn%2?[...obj.dims].reverse():obj.dims
 assert(p.x>=0&&p.z>=0&&p.x+dims[0]<=width&&p.z+dims[1]<=depth)
 const cells=slots(p,dims)
 for(const i of cells){
 assert(!seen.has(i)&&H[i]===H[cells[0]]&&S[i]!==16,p.id)
 assert(!wet(S[i])||p.id.includes('bridge'),p.id);seen.add(i)
 }
 if(p.id.endsWith('-steps')||p.id.endsWith('-ramp')){
 const [dx,dz]=[[0,1],[1,0],[0,-1],[-1,0]][p.turn]
 const first=cells[0],last=cells.at(-1),j=dx+dz*N
 assert.equal(H[(j>0?last:first)+j],H[first]+2,p.id+' high end '+p.x+' '+p.z)
 assert.equal(H[(j>0?first:last)-j],H[first],p.id+' low end '+p.x+' '+p.z)
 }
 }
 for(const p of items.filter(p=>houseById.has(p.id))){
 assert(doorOK(p,H,S));assert(entryCells(p).every(i=>!seen.has(i)))
 }
 for(const [,x,z] of stops)assert(S[(origin.z+z)*width+x+origin.x]!==16)
 }
 validateFrame(state)
 const next=expandMap(state,[8,19,4,11])
 assert.deepEqual(next.origin,{x:11,z:8});assert.equal(next.width,198);assert.equal(next.depth,102)
 for(let i=0;i<state.surface.length;i++){
 const j=(Math.floor(i/168)+8)*next.width+i%168+11
 assert.equal(next.surface[j],state.surface[i]);assert.equal(next.levels[j],state.levels[i])
 }
 const total=t=>t.surface.filter(k=>k===16).length
 assert.equal(total(next)-total(state),next.width*next.depth-state.width*state.depth)
 assert.throws(()=>expandMap(state,[1,-1,0,0]))
 validateFrame(next)
 const after=expandMap(next,[1,0,0,3])
 assert.deepEqual(after.origin,{x:14,z:9})
 validateFrame(after)
 const S=after.surface,H=after.levels
 const scene=new Group(),relief=buildRelief(scene,{})
 relief.fill(H,S,true)
 assert.equal(relief.probe.count,N*D)
 for(const m of scene.children)if(m.isInstancedMesh)assert(m.count<=m.instanceMatrix.count)
 const groups=joinCells([],()=>[1,1])
 const snow=paintStroke(H,S,groups,new Set(),0,'snow',1,0)
 snow.line(0);assert.equal(snow.S[0],4)
 const mark=paintStroke(H,snow.S,groups,new Set(),0,'unknown',1,0)
 mark.line(0);assert.equal(mark.S[0],16)
 setSize(16,16)
 console.log('illusionn: 625 placements, doors, stairs, 18 stops, 4-way expansion and surface edits verified')
}

{
 const frame=JSON.parse(fs.readFileSync('illusionn.json'))
 const used=frame.items.map(p=>a.get(p.id)).filter(Boolean)
 assert.equal(used.length,615)
 assert.equal(new Set(used.map(a=>a.key)).size,83)
 assert(used.every(m=>m.revision&&m.level!=='bounds'))
 assert.equal(frame.items.filter(p=>p.evidence==='near').length,90)
 const collection=rows.filter(a=>a.revision===10)
 assert.equal(collection.length,653)
 const bodies=new Map()
 for(const t of collection){
  const bytes=fs.readFileSync('models/'+t.id+'.glb')
  const body=bytes.subarray(28+bytes.readUInt32LE(12)).toString('base64')
  assert(!bodies.has(body),t.key+' matches '+bodies.get(body))
  bodies.set(body,t.key)
  assert.equal(t.layer,['Thảm','Sàn','Mở khóa đường'].includes(t.mtype)?0:1,t.key)
  assert(t.size.every(n=>Number.isFinite(n)&&n>0),t.key)
  assert(t.size[1]<(t.layer?2.65:.1),t.key)
  for(let turn=0;turn<4;turn++){
   const [w,d]=footprint(t,{turn})
   assert(t.size[turn%2?2:0]<=w+.001&&t.size[turn%2?0:2]<=d+.001,t.key)
  }
 }
 console.log('Checked 653 distinct mesh/color pairs at 4 rotations')
 const changed=rows.filter(a=>a.revision)
 assert.equal(rows.filter(t=>t.level==='bounds').length,0)
 const decor=new Set(JSON.parse(fs.readFileSync('decor-keys.json')))
 assert.equal(decor.size,222)
 const latest=rows.filter(t=>decor.has(t.key))
 assert(latest.every(t=>t.revision>=8))
 assert.equal(latest.length,222)
 const shapes=new Set()
 for(const t of latest){
  const b=fs.readFileSync('models/'+t.id+'.glb')
  const shape=b.subarray(28+b.readUInt32LE(12)).toString('base64')
  assert(!shapes.has(shape),t.id)
  shapes.add(shape)
  assert(decor.has(t.key),t.id)
  assert(t.size.every(n=>Number.isFinite(n)&&n>0),t.id)
  assert(t.size[1]<2.65,t.id)
  const thumb=fs.readFileSync('thumbs/'+t.id+'.webp')
  assert.equal(thumb.toString('ascii',8,12),'WEBP')
  assert.equal(thumb.readUInt32LE(4)+8,thumb.length)
 }
 for(const t of changed){
 const b=fs.readFileSync('models/'+t.id+'.glb')
 const g=JSON.parse(b.subarray(20,20+b.readUInt32LE(12)).toString())
 const attr=g.accessors[g.meshes[0].primitives[0].attributes.POSITION]
 assert(attr.min.every(Number.isFinite)&&attr.max.every(Number.isFinite),t.id)
 assert(attr.max.every((n,i)=>Math.abs((n-attr.min[i])-t.size[i])<.001),t.id)
 assert(Math.abs(attr.min[1])<.001,t.id)
 }
 assert(a.get('sunflower-garden-arbor').size[0]>2.9)
 assert(a.get('soda-pop-pop-lamp').poly>5000)
 console.log(changed.length,'revised GLBs verified, including all 83 MuMu ids used on illusionn')
}
