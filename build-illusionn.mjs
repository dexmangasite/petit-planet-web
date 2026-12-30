import fs from 'node:fs'
import assert from 'node:assert/strict'
import {homes,entryCells,isHome,heyuParts,splitMap} from './housing.js'
import {setSize} from './grid.js'
import {slots,wet} from './terrain.js'
import {sites} from './illusionn-sites.js'
const W=168,D=90
setSize(W,D)
const rows=JSON.parse(fs.readFileSync('catalog.json'))
const lookup=new Map([...rows,...homes,...sites].map(a=>[a.key||a.id,a]))
const items=[],busy=new Set(),front=new Set(),H=Array(W*D).fill(0),S=H.map(()=>4)
const at=(x,z)=>z*W+x
function rect(x,z,w,d,k,h){
 for(let y=z;y<z+d;y++)for(let u=x;u<x+w;u++){
 const i=at(u,y)
 if(k!=null)S[i]=k
 if(h!=null)H[i]=h
 }
}
// Approximate projection of the stitched minimap. Dock axis x=37, plaza axis x=90.
for(let z=0;z<D;z++)for(let x=0;x<W;x++){
 const edge=Math.abs(x-82)
 const shore=68+Math.round(Math.sin(x/8)+Math.cos(x/5)*.6)-Math.round(Math.max(0,edge-54)**2/28)
 const sea=84+Math.round(2*Math.sin(x/13))-Math.round(Math.max(0,edge-62)**2/27)
 if(z>shore||x<18||x>146)S[at(x,z)]=5
 if(z>sea||x<6+Math.round(Math.sin(z/8)*2)||x>156+Math.round(Math.sin(z/7)*3))S[at(x,z)]=2
}
function add(key,x,z,turn=0,optional=false){
 const a=lookup.get(key);assert(a,key)
 const p={id:a.id,x,z,turn},dims=turn%2?[...a.dims].reverse():a.dims
 if(isHome(p))p.resident=a.resident
 if(heyuParts[key]!==undefined)p.style='heyu'
 const cells=slots(p,dims)
 const door=isHome(p)?entryCells(p):[]
 if(cells.some(i=>busy.has(i)||front.has(i)||H[i]!==H[cells[0]]||wet(S[i])&&a.mtype!=='Cầu')||door.some(i=>busy.has(i)||wet(S[i])||H[i]!==H[cells[0]])){
 if(optional)return false
 throw Error([key,x,z,'blocked'].join(' '))
 }
 cells.forEach(i=>busy.add(i));door.forEach(i=>front.add(i))
 items.push(p);return true
}
const tree=(key,x,z)=>add(key,x,z,0,true)
const pink='hexian-flower-tree',yellow='taffean-flower-tree',pine='fir',apple='apple-tree',bush='gardenia-bush',rock='f5253'
// West terraces, inlet, southern shore
rect(18,0,19,43,4,4)
rect(19,0,52,14,4,4)
rect(36,12,26,15,4,2)
rect(47,0,20,11,4,6)
for(let j=0;j<7;j++)rect(49+j,17-j,2,5,4,4)
rect(19,45,14,16,4,2)
rect(20,49,12,12,2,0)
rect(21,51,8,8,4,0)
rect(22,51,6,8,11)
rect(18,17,4,13,4,2)
rect(22,12,4,7,2,4)
rect(27,20,3,11,2,4)
rect(20,22,16,2,8)
rect(26,21,5,5,2,4)
rect(24,32,9,9,8)
rect(21,23,2,17,8)
rect(23,15,4,3,11)
rect(31,25,4,3,8)
rect(30,30,4,1,11)
rect(36,36,3,33,7)
rect(37,57,54,3,7)
rect(36,36,8,3,7)
rect(42,33,11,3,7)
rect(42,34,3,4,7)
rect(42,28,10,5,11)
rect(39,40,12,12,8)
for(let j=0;j<5;j++)rect(39+2*j,45+(j%2),1,4,11)
rect(40,41,4,3,3);rect(40,41,2,1,8)
rect(50,39,4,4,2)
rect(35,68,6,14,5)
rect(36,81,3,9,15)
// Central plateau, slopes, street network
rect(55,0,78,51,4,2)
rect(54,11,9,19,4,2)
rect(56,51,28,1,4,2)
rect(87,50,6,6,4,0)
rect(93,50,39,2,4,2)
rect(87,0,44,9,4,6)
rect(65,0,22,5,4,4)
rect(91,4,36,5,2,4)
rect(96,5,5,4,4,4)
rect(55,33,78,2,6)
rect(77,10,2,24,6)
rect(100,10,2,24,6)
rect(88,34,4,16,6)
rect(112,35,2,14,6)
rect(88,54,4,6,7)
rect(81,10,17,22,13)
rect(80,17,19,15,13)
rect(67,7,8,12,7)
for(let i=0;i<4;i++)rect(67+2*i,14,1,2,13)
rect(62,20,9,11,11)
rect(71,26,4,4,2)
rect(51,21,4,2,3)
rect(58,37,16,11,13);rect(62,38,8,10,7)
for(let j=0;j<2;j++)for(let i=0;i<2;i++)rect(78+i*5,39+j*5,4,4,11)
rect(94,36,17,12,11)
rect(103,39,7,8,13)
rect(98,36,4,12,4,4)
rect(110,11,19,17,4,4)
rect(112,12,9,13,13)
rect(114,14,5,9,4);rect(115,16,3,5,7)
rect(107,16,3,6,2)
rect(124,13,2,12,2)
rect(104,11,6,2,4,2);rect(104,24,6,2,4,2)
// 4 by 3 square beds, 6 by 3 long beds
rect(116,36,17,13,12)
rect(96,53,38,12,12)
for(let j=0;j<3;j++){
 for(let i=0;i<4;i++)rect(117+i*4,37+j*4,3,3,9)
 for(let i=0;i<6;i++)rect(97+i*6,54+j*4,5,2,10)
}
rect(115,65,1,4,7)
// Landmarks observed at ground level
add('house-manna',22,52,1)
// Two flush abutments. Keep the path through the eastern planter clear.
rect(28,55,4,1,2,0);rect(32,55,2,1,8,0)
add('f5042',28,55,1)
add('f3661',32,56,1);add('f5160',33,58)
for(let z of [51,57]){add('bamboo',26,z);add(rock,27,z+2,0,true)}
for(let z of [52,53,54,56,57])add(rock,26,z,0,true)
add('house-rebella',49,45,3)
add('f4154',46,40);add('f3876',46,50);add('f3876',48,50,3)
for(let [x,z] of [[39,42],[39,43],[41,41],[42,40],[43,40],[44,41],[44,42],[44,43],[40,44],[41,44],[42,44],[43,44]])add(rock,x,z)
for(let x=46;x<=49;x++)add('f4983',x,51)
for(let [x,z] of [[45,42],[47,44],[45,49],[48,43],[43,51],[44,51]])add(bush,x,z)
add('f3460',36,67)
for(let [x,z,k] of [[38,77,5504],[36.5,76,5501],[38,75,5500],[36.5,74,5498],[38,73,5500],[36.5,72,5500],[38,71,5498],[36.5,70,5500],[38,69,5500]])add('f'+k,x,z)
add('f4612',34,76,1)
tree(pink,34,65);tree(pine,39,62);tree('p5910',41,61)
for(let i=0;i<3;i++)add(bush,39+i,64)
add('f5113',49,28)
for(let i=29;i<33;i++)add('f4798',51,i)
for(let x of [43,46,49]){add('f3661',x,29);add('f4979',x,31)}
add('f3852',50,32)
for(let z of [56,60])rect(39,z,49,1,13)
for(let z of [54,61]){
 for(let x of [44,46,48,60,62,64,66,77,79,81,83,86])tree('mango-tree',x,z)
 for(let x of [53,72])for(let i=0;i<5;i++){
 const row=z===54?55:61
 rect(x+i,row,1,1,10)
 add(x===53?'p5912':i===2?'p5910':'p5958',x+i,row)
 }
}
rect(62,20,9,11,null,4)
rect(71,22,4,2,4,2)
add('house-small',63,25,1)
add('f4140',71,22,3)
add('f4140',51,33,1)
rect(26,23,1,1,8,4);add('f5042',27,23,1)
rect(21,22,4,1,8,2);add('f5040',21,22,1)
add('f4140',88,50,2);add('f4140',90,50,2)
rect(102,38,4,2,4,2);add('f5305',102,38,3);add('f4839',103,42,1);add('f5516',106,43)
for(let z of [11,24])add('f4140',106,z,1)
add('f4140',99,9,2)
add('house-tika',25,34)
add('house-isaki',68,7)
add('ill-hall',84,9)
add('ill-plaza',85,19)
add('ill-market',63,40,2)
add('ill-dome',119,15)
add('ill-pink',98,41)
for(let i=0;i<5;i++){
 add('f4744',96+i,65)
 add('f4983',65+i,30)
}
for(let j=0;j<3;j++)for(let i=0;i<6;i++){
 if(i===0&&j===2)continue
 const k=[[5925,5924,5924,5954,5926,5969],[5918,5980,5930,5932,5919,5945],[0,5896,5882,5884,5881,5883]][j][i]
 for(let a=0;a<10;a++)add('p'+(!j&&!i?[5925,5925,5954,5954,5924][a%5]:k),97+i*6+a%5,54+j*4+(a>=5?1:0))
}
for(let x=98;x<134;x+=3)tree(x%2?'p5882':'p5884',x,66)
// Thin channels separate rows of firs and blossom trees on the east shore.
for(let [x,k] of [[138,pine],[144,pink]]){
 for(let [z,d] of [[5,7],[15,12],[37,15]])rect(x,z,1,d,2)
 for(let z=37;z<52;z+=3){tree(k,x-2,z);tree(k,x+1,z)}
}
for(let z of [10,17,26])for(let x of [79,98])tree(pine,x,z)
for(let x of [65,74])for(let z of [7,10,14,17])tree(x===65?pink:'ginkgo',x,z)
for(let x of [55,57,59,61,63,65,67,69,71,73,75,77,80,83,85,93,96,99,102,108,111,114,117,126,129,132]){
 tree([yellow,pink,apple,pine][x%4],x,48)
}
for(let x of [94,97,100,111,116,127,130,133])tree(pink,x,51)
for(let z of [36,39,42,45])tree(pink,96,z)
for(let z of [53,56,59])tree(apple,92,z)
for(let z of [10,25])for(let x of [111,114,118,121])tree(x===111?'ginkgo':pine,x,z)
for(let x of [43,45,47,49,51])tree(x<47?yellow:apple,x,38)
for(let [x,z] of [[21,59],[23,49],[30,61],[18,45],[32,61],[35,60],[39,50],[48,52],[39,32],[40,30],[50,36],[53,43],[55,41],[51,17],[53,15],[55,13],[57,12],[60,12],[57,16],[61,18],[30,6],[127,18],[129,21],[129,12],[121,9],[83,36],[85,37],[92,35],[72,30],[61,21],[94,62],[133,61],[134,48],[134,41],[54,44]])tree([pink,pine,apple,yellow][x%4],x,z)
for(let x of [87,94,116,122,128])tree(pine,x,1)
for(let x=54;x<=72;x++)if(x<61||x>64)tree('f4798',x,36)
for(let x of [20,34])for(let z=30;z<41;z++)add('f4973',x,z,1,true)
for(let x=20;x<=33;x++)if(x!==28&&x!==27)tree('f4973',x,41)
for(let x=112;x<121;x++)tree('f4983',x,27)
for(let j=0;j<3;j++)for(let i=0;i<4;i++)for(let t=0;t<9;t++){
 const k=[[0,456,[455,452,462,464,462,462,458,458,458][t],457],[0,456,462,466],[0,460,0,466]][j][i]
 if(k&&(j===0||t%2))tree('p'+k,117+i*4+t%3,37+j*4+Math.floor(t/3))
}
add('f3973',124,40)
for(let x of [130,131,132])tree('f4744',x,36)
// Decorations inferred from the visible clusters. Never fill a gap to make a layout look complete.
const extrasStart=items.length
function decorate(code,x,z,stop,turn=0,evidence='near'){
 add('f'+code,x,z,turn)
 Object.assign(items.at(-1),{stop,evidence})
}
for(const [code,x,z,stop,turn] of [
 [4985,24,51,2],[4437,27,54,2],
 [5472,32,54,2],[5380,33,57,2],
 [4172,45,41,3],[4437,40,40,3],[4437,43,45,3],[4985,44,44,3],
 [3876,46,49,3,1],[5380,47,49,3],[5472,49,44,3],
 [4011,48,28,4],[3852,42,29,4],[5383,43,32,4,2],[5383,46,32,4,2],[5383,49,32,4,2],
 [5232,62,39,6],[4275,64,38,6],[4279,66,38,6],[4279,67,38,6],[4160,68,38,6],[4160,69,39,6],
 [4279,69,40,6],[4279,62,41,6],[3852,61,39,6],[3852,70,39,6],
 [4985,51,23,4],[4437,53,23,4],[4985,54,20,4],
 [5472,62,24,5],[4963,68,25,5],[4172,69,29,5],[5472,70,25,5],
 [4951,98,40,10],[3988,101,46,10],[5472,105,44,10],[3988,108,43,10],[4951,108,44,10],
 [5472,113,36,9],[4279,116,48,9],
 [5373,89,18,12],[5107,84,25,12,1]
])decorate(code,x,z,stop,turn)
for(let j=0;j<4;j++)for(let i=0;i<2;i++)decorate(5450,68+i,21+j,5)
for(let j=0;j<3;j++)for(let i=0;i<3;i++)decorate(5315,105+i,40+j,10)
for(let z of [36,37,46,47])for(let x of [95,96])tree(z<40?'p5886':'p5946',x,z)
for(let x of [96,133])for(let z of [54,57,60,63])decorate(4255,x,z,8,1)
for(let x of [110,115,120,125,130])for(let z of [53,64])tree(z===53?'p5946':'p5947',x,z)
for(let z of [53,55,57,59])for(let x of [95,134])tree('p5945',x,z)
for(const [n,p] of items.slice(extrasStart).entries()){
 p.evidence='near';p.stop??=p.z<50?10:8;p.detailId='d'+(n+1)
}
// 16 is unresolved. Preserve known items and their entrances, including where frames overlap.
const gaps=new Set(JSON.parse(fs.readFileSync('illusionn-gaps.json')))
for(let i=0;i<W*D;i++){
 const x=i%W,z=Math.floor(i/W)
 const hiddenNorth=z<5&&x>=75&&x<87 || z<4&&x>=125&&x<138
 const obscuredWest=(z<7&&x>34&&x<47)||(z<11&&x>=47&&x<62&&z<Math.max(3,10-(x-47)*.6))
 const unclear=(z<6&&x>=18&&x<24)||(z>=15&&z<23&&x>=38&&x<49)
 if(!busy.has(i)&&!front.has(i)&&(gaps.has(i)||S[i]===4&&(hiddenNorth||obscuredWest||unclear)))S[i]=16
}
console.log('Decor',items.filter(p=>p.evidence).length);console.log('Unresolved cells',S.filter(k=>k===16).length)
const out={...splitMap(items,H,S),origin:{x:0,z:0}}
const usage={}
for(const p of items)usage[p.id]=(usage[p.id]||0)+1
fs.writeFileSync('illusionn.json',JSON.stringify(out))
fs.writeFileSync('illusionn-inventory.json',JSON.stringify(usage,null,2))
console.log('illusionn',out.width,out.depth,items.length,out.houses.length,Object.keys(usage).length)
