import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js'
import {spawnSync} from 'node:child_process'
import fs from 'node:fs'
const catalog=JSON.parse(fs.readFileSync('catalog.json')),output=[],previews=[]
function preview(g,a){
 const n=384,p=g.attributes.position,normal=g.attributes.normal,c=g.attributes.color
 const pixels=Buffer.alloc(n*n*4),depth=new Float32Array(n*n).fill(-Infinity)
 const [x,y,z]=a.size,light=new T.Vector3(-.33,.82,.65).normalize()
 const q=new T.Quaternion().setFromEuler(new T.Euler(a.key==='f3848'?.04:a.key==='f4674'?.14:.345,a.key==='f3848'?0:a.key==='f4674'?-.523:-.43,0))
 const v=[],l=[],colors=[],bound=new T.Box3()
 for(let j=0;j<p.count;j++){
 const b=new T.Vector3().fromBufferAttribute(p,j).applyQuaternion(q);bound.expandByPoint(b);v.push(b)
 const norm=new T.Vector3().fromBufferAttribute(normal,j).applyQuaternion(q)
 l.push(.41+.78*Math.max(0,norm.dot(light))+.13*norm.y)
 colors.push(new T.Color().fromBufferAttribute(c,j).multiplyScalar(l[j]).convertLinearToSRGB())
 }
 const center=bound.getCenter(new T.Vector3()),s=n*.893/Math.max(bound.max.x-bound.min.x,bound.max.y-bound.min.y)
 for(const b of v){b.sub(center).multiplyScalar(s);b.x+=n/2;b.y=n/2-b.y}
 for(let j=0;j<p.count;j+=3){
 const A=v[j],B=v[j+1],C=v[j+2],U=colors[j],V=colors[j+1],W=colors[j+2]
 const dx=B.x-A.x,dy=B.y-A.y,ex=C.x-A.x,ey=C.y-A.y,den=dx*ey-dy*ex
 if(den>=-.0001)continue
 for(let y=Math.ceil(Math.min(A.y,B.y,C.y));y<=Math.max(A.y,B.y,C.y);y++)for(let x=Math.ceil(Math.min(A.x,B.x,C.x));x<=Math.max(A.x,B.x,C.x);x++){
 const t=((x-A.x)*ey-(y-A.y)*ex)/den,u=((y-A.y)*dx-(x-A.x)*dy)/den,r=1-t-u
 if(t<0||u<0||r<0)continue
 const h=r*A.z+t*B.z+u*C.z,i=y*n+x
 if(depth[i]>=h)continue
 depth[i]=h;let k=i*4
 for(let f of ['r','g','b'])pixels[k++]=Math.min(255,Math.max(0,255*(r*U[f]+t*V[f]+u*W[f])))
 pixels[k]=255
 }
 }
 for(let i=n;i<n*n-n;i++)if(pixels[i*4+3]&&[i+1,i-1,i+n,i-n].some(k=>depth[i]-depth[k]>9)){
 for(let j=0;j<3;j++)pixels[i*4+j]*=.51
 }
 previews.push(pixels);output.push(a.id)
}
export async function bake(build){
 for(const a of catalog){
 if(process.argv.includes('--quick')&&a.status==='nature')continue
 if(process.argv.includes('--pair')&&!['f4674','f3848'].includes(a.key))continue
 const part=build(a)
 if(!part)continue
 const {parts,type,ratio=1}=part,g=mergeGeometries(parts)
 g.computeBoundingBox()
 const size=g.boundingBox.getSize(new T.Vector3()),mid=g.boundingBox.getCenter(new T.Vector3())
 const scale=Math.min(a.dims[0]/size.x,a.dims[1]/size.z)*ratio
 g.translate(-mid.x,-g.boundingBox.min.y,-mid.z);g.scale(scale,scale,scale)
 a.size=size.multiplyScalar(scale).toArray().map(v=>+v.toFixed(5));a.poly=g.attributes.position.count/3;a.level=type
 a.revision=part.revision||7
 const mesh=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.8}))
 mesh.name=a.id
 fs.writeFileSync('models/'+a.id+'.glb',Buffer.from(await new GLTFExporter().parseAsync(mesh,{binary:true})))
 preview(g,a)
 }
 const r=spawnSync('python',['-c',`from PIL import Image
import sys,json
for stem in json.loads(sys.stdin.buffer.readline()):
 im=Image.frombytes("RGBA",(384,384),sys.stdin.buffer.read(384*384*4))
 im.save("thumbs/"+stem+".webp",quality=94,method=3)
`],{input:Buffer.concat([Buffer.from(JSON.stringify(output)+'\n'),...previews])})
 if(r.status!==0)throw Error(r.stderr)
 fs.writeFileSync('catalog.json',JSON.stringify(catalog))
 console.log('Baked GLBs and WebP',output.length)
}
