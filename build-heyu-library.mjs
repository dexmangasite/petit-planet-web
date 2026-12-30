// Rebuild after build-heyu.mjs. The reference scene uses a unit-wide terrain
// grid. A bookcase, lamp or plant can be smaller than its reserved footprint.
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js'
import {T,box,tube,ball,reset,parts,route,bloom} from './geometry.mjs'
import {heyuParts} from './housing.js'
import {planSizes} from './placement.js'
import {bake} from './bake-assets.mjs'
const bytes=fs.readFileSync('models/heyu.glb')
const source=(await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'')).scene.children[0]
const codes={...heyuParts,f5526:4,f4156:10,f4158:11,f3911:13,f4138:14,f5391:21,f5460:24,f3876:25,f5271:33,f3553:37,f4056:38,f4894:39}
assert.equal(new Set(Object.values(codes)).size,40)
function reference(k){
 const geo=source.children.find(m=>m.userData.code===k).geometry
 const g=geo.index?geo.toNonIndexed():geo.clone()
 if(k===13)g.rotateY(Math.PI)
 if(k===14)g.rotateY(Math.PI/2)
 g.computeBoundingBox()
 const c=g.boundingBox.getCenter(new T.Vector3())
 g.translate(-c.x,-g.boundingBox.min.y,-c.z)
 return g
}
function fit(g,[w,d],scale=1){
 g.computeBoundingBox()
 const size=g.boundingBox.getSize(new T.Vector3())
 return g.scale(Math.min(scale,w/size.x),scale,Math.min(scale,d/size.z))
}
const exporter=new GLTFExporter(),plans=new Map()
for(const [key,dims] of Object.entries(planSizes)){
 const g=fit(reference(codes[key]),dims)
 if(key==='f3911')g.scale(1,1/1.051,1)
 g.computeBoundingBox()
 plans.set(key,g.boundingBox.getSize(new T.Vector3()).toArray().map(v=>+v.toFixed(5)))
 const mesh=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.87}))
 mesh.name='heyu-'+key
 fs.writeFileSync('models/'+mesh.name+'.glb',Buffer.from(await exporter.parseAsync(mesh,{binary:true})))
}
const stairs={
 f5254:['#80b247','#b18a52','#a6cf61'],f5150:['#43887d','#315950','#a8c8ad'],
 f4143:['#e0b081','#916047','#f3d39c'],f5307:['#849063','#646856','#adbe82'],
 f3660:['#c4b6a0','#918573','#eadbc1'],f3911:['#e29a58','#b46d43','#f8bd76'],
 f5040:['#bc8050','#71432c','#edb573'],f4140:['#a75730','#6f3724','#d7964f'],
 f5305:['#77cdeb','#5086bb','#c3f5ff']
}
function flight(a){
 const [top,side,lip]=stairs[a.key],[w,d]=a.dims
 // Flat upper tread meets the next terrace. All flights rise towards +Z.
 const n=8
 for(let i=0;i<n;i++){
  const z=(i+.5)*d/n-d/2,h=(i+1)/n
  box(side,0,(h-.08)/2,z,w-.05,h-.08,d/n)
  box(top,0,h-.042,z,w,.084,d/n,.014)
  box(lip,0,h-.031,z-d/n/2+.012,w-.01,.035,.025)
  if(['f4140','f4143','f5040'].includes(a.key)){
   for(const s of [-1,1])tube(side,s*(w/2-.09),h,z,.022,.022,.006,8)
  }else if(a.key==='f5305'){
   for(const s of [-1,1])box(lip,s*.85,h-.073,z-.248,.16,.035,.018)
  }else if(a.key!=='f5254')box(side,(i%2?-.16:.16)*w,h-.005,z,.012,.01,d/n-.02)
 }
}
function bridge(a){
 const {key}=a,[w,d]=a.dims
 const flat=key==='f5042',stone=['f3908','f3658'].includes(key),floral=key==='f5289'
 const [plank,rail,trim]=({
  f5156:['#659c8e','#265754','#e6b54c'],f4141:['#eac999','#a27146','#ffeab3'],
  f3908:['#d89058','#975335','#f3c384'],f3658:['#d2c3aa','#897a6b','#f1e9d3'],
  f5289:['#ecba97','#bc626b','#ffd97c'],f4074:['#d59352','#ab3930','#f5c250']
 })[key]||['#c4834b','#773b26','#efb86a']
 const n=14
 const rise=z=>flat ? .095 : .092+.235*(1-(2*z/d)**2)
 for(let i=0;i<n;i++){
  const z=(i+.5)*d/n-d/2,y=rise(z)
  const tint=new T.Color(plank).multiplyScalar([.93,1.05,.84,1][i%4])
  box(tint,0,y-.045,z,w,.09,d/n-.014,.012)
  box(rail,0,y-.028,z+d/(2*n)-.009,w-.016,.026,.018)
  if(flat)box('#b57544',i%2 ? .1 : -.1,y,z+.04,.49,.003,.014)
  for(const s of [-1,1]){
   box(rail,s*w*.38,y-.095,z,.111,.078,d/n)
   tube(trim,s*(w*.5-.075),y,z,.022,.022,.007,8)
  }
 }
 if(!flat)for(const s of [-1,1]){
  const x=s*(w/2-.11),rope=key==='f5038'
  for(let j=-2;j<=2;j++){
   const z=j*.939,h=rise(z)
   box(rail,x,h+.357,z,.126,.758,.126,.014)
   box(trim,x,h+.719,z,.178,.079,.178,.015)
   if(!rope)ball(trim,x,h+.814,z,.066)
   if(floral)bloom(x-s*.088,h+.57,z,.114,'#ffdcdf',5,'#e69138',.8)
   if(j<2){
    const next=z+.939,mid=(next+z)/2
    for(const dy of [.27,.64])route(rail,[[x,h+dy,z],[x,rise(mid)+dy-(rope ? .133 : 0),mid],[x,rise(next)+dy,next]],stone ? .073 : rope ? .025 : .049)
    if(stone)box(plank,x,rise(mid)+.451,mid,.091,.324,.81,.026)
   }
  }
 }
}
const seen=new Set()
await bake(a=>{
 const k=a.key
 if(plans.has(k))a.planSize=plans.get(k)
 reset(19)
 if(stairs[k])flight(a)
 else if(a.mtype==='Cầu'&&k!=='f4138')bridge(a)
 else if(codes[k]!==undefined||k==='f4164'){
  const code=codes[k]??25,g=reference(code)
  // Preserve the upright scale of narrow screens and parasols. For compact
  // pavilions, use the smaller variant rather than stretch the roof vertically.
  if(code===30)g.scale(.45,.45,.45)
  if(code===31)g.scale(.82,.82,.82)
  if(code===14)g.scale(1,.79,1)
  if(code===10)g.scale(.55,.79,.8)
  if(code===12)g.scale(.52,.84,.52)
  if(code===36)g.scale(.61,.94,1)
  if(k==='f4164'){
   const colors=g.getAttribute('color'),c=new T.Color()
   for(let i=0;i<colors.count;i++){
    c.fromBufferAttribute(colors,i)
    if(c.g>c.r)c.lerp(new T.Color('#cd8a46'),.78)
    colors.setXYZ(i,c.r,c.g,c.b)
   }
   g.scale(.94,.96,1)
  }
  parts.push(fit(g,a.dims))
 }else return
 seen.add(k)
 const g=parts[0]
 // bake() normalizes to full width by default. Cancel that enlargement for
 // props which are deliberately smaller than one cell.
 let ratio=1
 if(parts.length===1){
  g.computeBoundingBox()
  const b=g.boundingBox.getSize(new T.Vector3())
  ratio=Math.max(b.x/a.dims[0],b.z/a.dims[1])
 }
 return {parts,type:'hand',ratio,revision:9}
})
for(const key of Object.keys(codes))assert(seen.has(key),key)
console.log('Heyu placements',Object.keys(codes).length,'catalog models',seen.size,'full-size variants',plans.size)
