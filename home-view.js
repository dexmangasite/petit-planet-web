import {cottage} from './cottages.js'
import * as T from 'three'
import {designs,isHome,heyuParts} from './housing.js'
let source
// Geometry and colours are adapted locally from T3_house, without importing game files.
function exterior(geo,resident){
 const [,,,low,high,door,wall]=designs[resident]
 const g=geo.clone(),p=g.attributes.position,c=g.attributes.color,ink=new T.Color()
 for(let i=0;i<c.count;i++){
 ink.fromBufferAttribute(c,i)
 const key=ink.getHexString()
 if(key==='68412a')ink.set(wall)
 else if(key==='ac4922'||key==='903b1e')ink.set(door).multiplyScalar(key==='903b1e'?.66:1)
 else if(ink.g>ink.r&&ink.g>ink.b&&p.getY(i)>.82){
 const t=ink.g
 ink.set(low).lerp(new T.Color(high),Math.min(.97,.14+t*.9))
 }
 c.setXYZ(i,ink.r,ink.g,ink.b)
 }
 return g
}
export async function fromHeyu(loader,a,p){
 const original=p.id==='house-heyu'&&p.style==='heyu'
 if(isHome(p)&&!original&&designs[p.resident]?.[7]!==0)return cottage(a)
 if(!source)source=loader.loadAsync('models/heyu.glb?v=3').then(r=>r.scene.children[0]).catch(e=>{source=null;throw e})
 const scene=await source
 const raw=isHome(p)?scene.getObjectByName('T3_house'):scene.children.find(m=>m.userData.code===heyuParts[a.key])
 if(!raw)throw Error('Không tìm thấy '+a.vi)
 const m=raw.clone(false)
 m.position.set(0,0,0);m.rotation.set(0,0,0)
 if(isHome(p)&&!original)m.geometry=exterior(m.geometry,p.resident)
 const size=new T.Box3().setFromObject(m,true).getSize(new T.Vector3())
 m.scale.setScalar(Math.min(1,a.dims[0]/size.x,a.dims[1]/size.z))
 return m
}
export function thumbnails(){
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-3.1,3.1,3.1,-3.1,.01,70)
 const r=new T.WebGLRenderer({alpha:true,antialias:true})
 r.setSize(136,136,false)
 const sun=new T.DirectionalLight(0xffefd9,2.15);sun.position.set(-6,9,7)
 scene.add(sun,new T.HemisphereLight(0xffffff,0xffdfd8,1.85))
 cam.position.set(4,5.8,10);cam.lookAt(0,1.9,0)
 return {capture(obj){
 cam.zoom=obj.userData.big?.775:1;cam.updateProjectionMatrix();scene.add(obj);r.render(scene,cam);scene.remove(obj)
 return r.domElement.toDataURL()
 },close(){r.dispose();r.forceContextLoss()}}
}
