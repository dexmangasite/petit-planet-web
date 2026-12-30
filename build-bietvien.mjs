import fs from 'node:fs'
import assert from 'node:assert/strict'
import {readMap,splitMap,homes,isHome,entryCells,doorOK,blocksDoor,heyuParts} from './housing.js'
import {height,water} from './heyudata.js'
import {slots,wet} from './terrain.js'
import {setSize} from './grid.js'
import {inventory,summarize} from './map-counts.js'

setSize(64,64)
const read=f=>JSON.parse(fs.readFileSync(f,'utf8'))
const source=read('Vuon-Thanh-Khe.json')
const H=source.levels.slice(),S=source.surface.slice()
const assets=[...read('catalog.json'),...homes]
const byId=new Map(assets.map(a=>[a.id,a])),keys=new Map(assets.map(a=>[a.key||a.id,a]))
const ix=(x,z)=>x+64*z
import {footprint,landing,onTable} from './placement.js'
const size=p=>footprint(byId.get(p.id),p)
const cells=p=>slots(p,size(p))
const records=[],used=new Map(),lanes=new Set(),steps=new Map()
function rect(x,z,w,d,fn){
 assert(x>=0&&z>=0&&x+w<=64&&z+d<=64)
 for(let v=z;v<z+d;v++)for(let u=x;u<x+w;u++)fn(ix(u,v),u,v)
}
// Preserve the central river, western village, bridges, lake and farm.
const replace=(x,z)=>x>=45&&z<29||x>=44&&z>=31&&z<38&&x!==52&&x!==53||x>=37&&z>=58||
 x>=14&&x<=23&&z>=31&&z<=36||x>=3&&x<=12&&z>=59
rect(44,31,8,6,i=>{H[i]=2})
rect(14,31,10,6,i=>{H[i]=2})
const keep=readMap(source).filter(p=>!cells(p).some(i=>replace(i%64,Math.floor(i/64))))
for(let i=0;i<S.length;i++)if(replace(i%64,Math.floor(i/64)))S[i]=0
// Translate the 19 x 26 Heyu plan onto Thanh Khe's middle terrace.
rect(45,0,19,26,(i,x,z)=>{
 const kind=water(x-44,z+1)
 H[i]=2+2*height(x-44,z+1)
 S[i]=!kind?0:kind>=3?3:2
})
// Keep all six river cells open. The deck bears half a cell on each bank.
function place(p){
 const a=byId.get(p.id),[w,d]=size(p),foot=cells(p)
 assert(p.x>=0&&p.z>=0&&p.x+w<=64&&p.z+d<=64&&[0,1,2,3].includes(p.turn),p.id)
 const stair=a.mtype==='Đường Dốc',bridge=a.mtype==='Cầu'
 const fit=p.fit==='heyu'&&(stair||bridge)?landing(a,p,H,S):null
 if(fit)assert(fit.ok,'landing '+a.key+' '+[p.x,p.z])
 for(const i of foot){
  const pos=[a.key||p.id,i%64,Math.floor(i/64)].join(' ')
  assert(!used.has(i),pos+' on '+used.get(i)?.id)
  if(!fit)assert.equal(H[i],H[foot[0]],pos+' uneven')
  assert(!wet(S[i])||bridge||a.key==='f4156',pos+' shore')
  used.set(i,p)
  if(!a.layer||stair||bridge)lanes.add(i)
  if(stair&&(p.turn===2?Math.floor(i/64)===Math.ceil(p.z):i%64===Math.ceil(p.x))){
   const jump=p.turn===2?64:1
   assert.equal(H[i-jump]-H[i],2,pos+' landing')
   steps.set(i,jump)
  }
 }
 records.push(p)
}
keep.forEach(place)
for(let i=0;i<S.length;i++)if(S[i]===1&&!used.has(i))lanes.add(i)
function add(k,x,z,turn=0,fit=undefined){
 const a=keys.get(k)
 assert(a,k)
 place({id:a.id,x,z,turn,...(fit?{fit}:{}),...(a.resident?{resident:a.resident,...(k==='house-heyu'?{style:'heyu'}:{})}:heyuParts[k]!==undefined?{style:'heyu'}:{})})
}
function set(k,pts){for(const [x,z,t] of pts)add(k,x,z,t)}
function row(k,x,z,n,t=0){for(let i=0;i<n;i++)add(k,x+(t%2?0:i),z+(t%2?i:0),t)}
function tile(x,z,w,d,code=13){
 rect(x,z,w,d,i=>{assert(!wet(S[i]),'paving on water '+i);S[i]=code})
}
function path(x,z,w,d,code=8){
 tile(x,z,w,d,code)
 rect(x,z,w,d,i=>lanes.add(i))
}
function tea(x,z,table='f5397',chair='f4164',shade='f4176'){
 add(table,x,z);add(chair,x-1,z,1);add(chair,x+1,z,3)
 if(shade)add(shade,x,z-1)
}
const lamp='f4971',lotus='f4172',red='f4287',pot='f4551',pink='hexian-flower-tree',pine='welcoming-pine',bamboo='bamboo'
const blush='p5949',white='p5881',gold='p5910',bush='azalea-bush',rail='f4983',rock='f5253'
// Pine ridge, leaf house, double sofa court and upper pool.
set(pine,[[48,0],[50,0],[52,0],[54,1],[58,1],[61,1],[61,7]])
set(pink,[[56,1],[61,4],[46,2]])
set(bamboo,[[48,2],[51,2]])
set(bush,[[45,4],[45,6],[60,3],[62,9],[63,10],[53,2],[53,3]])
tile(47,5,8,5);tile(55,4,5,7);tile(53,10,2,3)
add('house-heyu',55.5,5)
row('f4904',48,5,2);row('f4904',52,5,2)
add('f4503',50,5);add('f5394',51,5)
set('f3672',[[48,6],[52,6]])
set('f4485',[[50,6],[52,7]])
set('f5396',[[46,5,1],[46,6,1],[46,7,1]])
set('f3665',[[47,6],[53,7],[56,9]])
set('f3493',[[60,4],[54,5]])
set(lotus,[[59,9],[47,7]])
set(lamp,[[55,9],[60,9],[53,13],[54,4],[46,8],[47,13]])
set(rail,[[46,10,1],[46,11,1],[46,12,1],[59,10],[60,10]])
path(47,8,8,1,12);path(54,8,1,5)
path(54,10,5,1,12);path(57,9,2,1,12);path(53,11,1,2);path(53,8,1,3)
set(rock,[[48,10],[49,9],[50,9],[51,10],[52,11],[52,12],[51,13],[48,13],[47,12],[47,11]])
set('f4437',[[48,9],[52,10],[50,13]])
set(white,[[47,10],[47,9],[52,13],[59,4]])
add('f3911',54.5,11,3,'heyu');path(58,11,1,2)
// East pavilion, reading alcove, rock garden and island lounge.
tile(59,11,4,8);tile(55,13,4,4);tile(58,17,1,2)
path(59,15,2,5,12);path(58,13,1,2);path(53,15,7,1)
add('f4505',59,11,0,'heyu')
set('f5399',[[51,15],[62,15,3],[62,17,3]])
set('f5395',[[51,14]])
add('f4176',53,14);add('f4485',53,16);add('f4170',63,15,3)
set('f5460',[[63,14,3],[63,17,3]])
set('f4973',[[63,11,1],[63,12,1],[63,13,1],[63,18,1],[63,19,1]])
add('f4979',54,16);add('f4965',55,13)
set(lamp,[[50,15],[58,17],[57,13],[58,19],[61,18]])
add('f4152',58,16);add('f5397',61,16);add('f5392',61,17)
set('f4987',[[56,19],[61,19]])
set(rock,[[55,16],[56,16],[54,17],[54,18],[55,19]])
set('f4437',[[57,16],[50,14],[46,16]])
set(pot,[[61,15],[57,14],[58,18]])

set('f4985',[[54,14],[47,17],[45,17]])
set(bamboo,[[45,14]])
set(white,[[45,16],[46,17]])
// Waterwheel, skiff, teak bridge and the front tea court.
add('f3911',59,19.5,2,'heyu')
add('f4138',48.5,22,1,'heyu');add('f4156',50,24,0,'heyu')
add('f5509',46,19,0,'heyu');row('f4973',45,19,3,1)
set('f4158',[[47,18],[54,19]])
tile(55,21,8,4);path(48,22,1,2);path(55,22,4,2);path(58,23,3,1);path(58,24,1,1)
path(58,24,3,1,12);path(60,25,1,1,12);path(59,26,2,3,12)
path(48,24,1,5);path(48,27,12,1)
row('f4973',63,20,6,1);add('f4973',62,25);row('f4973',57,25,2);add('f4975',59,25)
row(rail,55,25,2);add('f5395',55,24);add('f4979',55,21)
add('f4164',56,21,1);add('f5397',57,21);add('f4168',58,21)
set(lamp,[[46,18],[55,20],[58,26],[61,26],[47,24],[57,24]])
add(pine,61,21);set(lotus,[[61,23],[58,20],[56,20]])
set(bush,[[62,23],[62,24],[45,22],[46,23],[47,25]])
set(pink,[[45,24],[61,27]])
set('f4174',[[47,27],[49,28],[54,28],[58,28],[63,28]])
for(const x of [49,50,51,52,53,54,55,56,57,62,63]){
 add(x%3===1?white:blush,x,26)
 if(x>49&&x<58&&x!==54)add(x%3===0?bush:white,x,28)
}

// Tea and chess beneath the red lanterns, looking over the falls.
tile(45,32,6,3,11)
path(47,31,2,2);path(45,33,6,1,12)
tea(46,34,'f4981','f4977',null)
tea(49,34,'f4166','f4164',null)
set('f4170',[[46,32],[49,32]])
set('f4168',[[45,32],[50,32]])
set(red,[[44,33],[51,33],[46,31],[49,31]])
set(pink,[[44,35],[48,35]])
set(bush,[[46,35],[47,35],[50,35]])
set('f4437',[[44,34],[50,36],[45,31]])
row(white,46,36,2)
set(lamp,[[44,37],[48,37],[51,34],[54,34]])
// Bamboo market. The central alley leads to a pair of small outdoor stalls.
tile(55,31,8,4,11)
path(58,31,2,4,8);path(55,33,8,1,12)
row('f5443',55,31,3);row('f5443',60,31,3)
set('f3608',[[56,32],[61,32]])
set('f4275',[[55,34],[61,34]])
set('f4160',[[55,32],[62,32]])
add('f5234',57,32);add('f5282',60,32)
set(red,[[54,32],[63,32],[57,34],[60,34]])
set('f5228',[[54,33],[63,33]])
set(bamboo,[[55,35],[61,35]])
set(pine,[[58,35]])
set(bush,[[54,35],[57,35],[60,35],[63,35]])
row(gold,56,37,6)
// Garden library. A quiet, open reading terrace off the avenue.
tile(15,31,8,2,11);tile(16,33,6,3,11)
path(18,31,2,5,13);path(16,34,6,1,13)
set('f5455',[[15,31],[21,31]])
set('f5399',[[15,32],[21,32],[16,35,2],[20,35,2]])
set('f5392',[[17,31],[20,31],[15,35],[22,35]])
set('f5397',[[17,33],[20,33]])
set(pine,[[14,33],[22,33]])
set(rail,[[16,36],[17,36],[20,36],[21,36]])
set(lotus,[[15,36],[22,36]])
set(white,[[14,32],[23,32],[14,35],[23,35]])
set(blush,[[14,31],[23,31],[14,36],[23,36]])
path(16,33,1,1,11);path(21,33,1,1,11)
// South shore orchard and the relocated Tika cottage.
add('house-tika',46.5,58)
path(44,57,2,6);path(52,57,2,6);path(46,62,6,1,12)
path(38,60,6,1,11);path(54,60,7,1,11)
set('apple-tree',[[38,58],[41,58],[55,58],[58,58]])
set('mango-tree',[[38,61],[41,61]])
set('plum-tree',[[55,61],[58,61]])
set('avocado-tree',[[61,58],[61,61]])
set('f4249',[[43,59],[43,61],[54,59],[54,61]])
set('f4275',[[39,63],[58,63]])
set('f3852',[[47,63],[50,63]])
set('f3661',[[45,63,2],[51,63,2]])
set(lamp,[[44,63],[53,63]])
set(bush,[[37,59],[37,61],[60,59],[60,61],[63,59],[63,61]])
for(const x of [37,38,41,42,43,54,55,56,57,60,61,62,63])add(x%2?white:gold,x,63)
// Flower shop and parasols along the western garden.
tile(4,59,8,3,12)
path(7,58,2,5);path(4,61,8,1)
tea(5,60,'f5288','f5290','f5286')
tea(10,60,'f3878','f3876')
set('f5270',[[4,62],[11,62]])
set('f5284',[[4,59],[6,59],[9,59],[11,59]])
set(pink,[[5,62],[9,62]])
set('f5292',[[3,61],[12,61],[6,58],[9,58]])
set(blush,[[4,58],[10,58],[11,58],[3,60],[12,60]])
set(white,[[3,59],[12,59],[3,62],[12,62],[7,63],[8,63]])
// Blossom hedges behind the upper lounge and the landing of the waterwheel.
set(bush,[[46,4],[47,4],[50,4],[51,4],[53,4],[55,3],[58,3],[45,18],[61,9]])
set(white,[[48,4],[52,4],[56,3],[57,3],[45,7],[45,10],[45,12],[44,17],[48,18]])
set(blush,[[49,4],[59,3],[45,8],[45,9],[45,11],[45,13],[46,22],[47,22]])
set('f4437',[[45,5],[46,13],[61,10],[62,10]])
set('f4287',[[45,26],[45,28],[63,27]])
set('f4798',[[44,26],[44,27],[44,28],[45,27]])
add(blush,45,23);add(blush,61,24);add(bush,57,20)
set(white,[[46,26],[46,28],[47,28],[47,26]])
set('gardenia-bush',[[46,27],[61,20],[62,20],[47,23]])
// Extra planting along the water and at the entry to the two new courtyards.
for(const x of [44,45,50,51,54,55,56,57,60,61,62,63]){
 const i=ix(x,31)
 if(!used.has(i)&&!lanes.has(i))add(x%2?blush:white,x,31)
}

// Reference placements sit on a supporting surface, not on the ground.
function garnish(key,x,z){
 const host=used.get(ix(x,z)),p={id:keys.get(key).id,x,z,turn:0}
 assert(host&&onTable(p,host,byId))
 assert(!records.some(q=>q!==host&&q.x===x&&q.z===z))
 records.push(p)
}
garnish('f4056',54,16)
garnish('f3553',55,21)
garnish('f4056',52,7)

// Only the central opening of the arched gate is walkable.
const map=splitMap(records,H,S)
assert.equal(map.width,64);assert.equal(map.depth,64)
assert.equal(H.length,4096);assert.equal(S.length,4096)
assert.deepEqual([...new Set(H)].sort(),[0,2,4,6,8])
assert.equal(new Set(map.houses.map(p=>p.resident)).size,5)
assert.equal(map.houses.length,5)
for(const i of lanes){
 const p=used.get(i),a=p&&byId.get(p.id)
 assert(!a?.layer||['Cầu','Đường Dốc'].includes(a.mtype)||a.key==='f4975'&&i%64===60,'blocked '+[i%64,Math.floor(i/64),a?.key])
}
const queue=[ix(31,30)],seen=new Set(queue)
for(const i of queue)for(const j of [i+1,i-1,i+64,i-64]){
 if(seen.has(j)||!lanes.has(j)||Math.abs(i%64-j%64)>1)continue
 if(H[i]!==H[j]&&steps.get(Math.max(i,j))!==Math.abs(i-j))continue
 seen.add(j);queue.push(j)
}
const disconnected=[...lanes].filter(i=>!seen.has(i))
assert(!disconnected.length,'isolated '+disconnected.slice(0,20).map(i=>[i%64,Math.floor(i/64)].join(',')).join(' '))
for(const [i,j] of steps)assert(seen.has(i-j)&&seen.has(i+(used.get(i)?.fit?3:4)*j),'stair '+[i%64,Math.floor(i/64)])
for(const p of map.houses){
 assert(doorOK(p,H,S)&&entryCells(p).every(i=>seen.has(i)),p.id)
 for(const q of records)if(p!==q&&byId.get(q.id).layer)assert(!blocksDoor(p,q,size),p.id+' / '+q.id)
}
assert.equal(map.houses.find(p=>p.id==='house-heyu')?.style,'heyu')
for(const [x,z] of [[53,15],[59,15],[48,23],[18,34],[47,33],[58,33],[31,48],[7,61],[49,62]])assert(seen.has(ix(x,z)))
const inv=inventory(records,byId,H,S,64)
console.log({placed:records.length,retained:keep.length,types:summarize(inv.all).length,
 groups:inv.all.reduce((result,r)=>{result[r.group]=(result[r.group]||0)+1;return result},{}),
 paths:seen.size,water:S.filter(wet).length,stairs:steps.size/2,bridges:inv.all.filter(r=>r.a.mtype==='Cầu').length})
const file='Thanh-Khe-Biet-Vien-Heyu.json'
if(process.argv.includes('--check'))assert.deepEqual(read(file),map)
else fs.writeFileSync(file,JSON.stringify(map))
