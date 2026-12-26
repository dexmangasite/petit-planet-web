import * as T from 'three'
import {buildRelief} from './terrain.js'
import {N,D} from './grid.js'

const vec=(...args)=>new T.Vector3(...args)
function lighting(scene){
 let sun=new T.DirectionalLight(0xffeed4,2.25)
 sun.position.set(-7,13,9);sun.castShadow=true
 Object.assign(sun.shadow.camera,{left:-13,right:13,top:13,bottom:-13,near:.3,far:46})
 sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.022;sun.shadow.bias=-.00022
 let rim=new T.DirectionalLight(0xffedd7,.54);rim.position.set(3,5,-6)
 scene.add(sun,rim,new T.HemisphereLight(0xfffcff,0xffdfec,1.72))
 return sun
}
function shadow(){
 let canvas=document.createElement('canvas');canvas.width=canvas.height=128
 let c=canvas.getContext('2d'),g=c.createRadialGradient(64,64,0,64,64,64)
 g.addColorStop(0,'#47261799');g.addColorStop(.62,'#49251445');g.addColorStop(1,'#49251400')
 c.fillStyle=g;c.fillRect(0,0,128,128)
 return new T.Mesh(new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),new T.MeshBasicMaterial({map:new T.CanvasTexture(canvas),transparent:true,depthWrite:false}))
}
export class View{
 constructor(canvas,onZoom){
 this.canvas=canvas;this.onZoom=onZoom
 const r=this.r=new T.WebGLRenderer({canvas,antialias:true,alpha:true,preserveDrawingBuffer:true})
 r.setPixelRatio(Math.min(2,devicePixelRatio))
 r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.shadowMap.autoUpdate=false
 this.scene=new T.Scene();this.sun=lighting(this.scene)
 this.stage=new T.Group();this.assets=new T.Group();this.focus=new T.Group()
 this.stage.add(this.assets);this.scene.add(this.stage,this.focus)
 this.marker=new T.Mesh(new T.BoxGeometry(1,.035,1),new T.MeshBasicMaterial({color:0xffee8a,transparent:true,opacity:.72,depthWrite:false}))
 this.door=this.marker.clone();this.door.material=this.marker.material.clone();this.door.visible=this.marker.visible=false;this.scene.add(this.marker,this.door)
 this.geo=new T.EdgesGeometry(new T.BoxGeometry(1,1,1).translate(0,.5,0))
 this.outline=new T.LineBasicMaterial({color:0xffdf5a,depthTest:false})
 this.ray=new T.Raycaster();this.iso=new T.OrthographicCamera(-1,1,1,-1,.01,300)
 this.persp=new T.PerspectiveCamera(33,1,.01,300)
 this.mode='iso';this.queued=false;this.shade=shadow();this.seq=0;this.selection=-1
 this.terrain={};this.relief=buildRelief(this.stage,this.terrain);this.home()
 new ResizeObserver(()=>this.resize()).observe(canvas)
 this.resize()
 }
 home(){
 const factor=Math.max(N,D)/16
 const light=this.sun
 light.position.set(-7,13,9).multiplyScalar(factor)
 Object.assign(light.shadow.camera,{left:-13*factor,right:13*factor,top:13*factor,bottom:-13*factor,far:46*factor})
 light.shadow.camera.updateProjectionMatrix()
 this.az=.61;this.el=.644;this.zoom=1
 this.target=vec(0,.7,0)
 if(!this.solo&&this.defaultMap==="illusionn"){this.az=0;this.el=1.11;this.zoom=Math.min(1.51,1.17*Math.max(N,D)/D);this.target=vec(0,1,-1)}
 if(!this.solo&&N===64&&D===64){
 if(this.defaultMap==='falls'){this.az=.924;this.el=.34;this.zoom=3.9}
 if(this.defaultMap==='glenn'){this.az=.035;this.el=.915;this.zoom=1.18;this.target=vec(0,1.6,0)}
 if(this.defaultMap==='bietvien'){this.az=.04;this.el=.91;this.zoom=1.32;this.target=vec(0,1.9,0)}
 if(this.defaultMap==='harumi'){this.az=.048;this.el=.91;this.zoom=1.35;this.target=vec(0,1.45,0)}
 if(this.defaultMap==='thanhkhe'){this.az=.085;this.el=.92;this.zoom=1.31;this.target=vec(0,1.3,0)}
 }
 this.draw()
 }
 resize(){
 let w=this.canvas.clientWidth,h=this.canvas.clientHeight
 if(!w||!h)return
 this.r.setSize(w,h,false);this.draw()
 }
 draw(dirty=false){
 if(dirty)this.r.shadowMap.needsUpdate=true
 if(this.queued)return
 this.queued=true
 requestAnimationFrame(()=>{this.queued=false;this.render()})
 }
 render(){
 const ratio=this.canvas.clientWidth/this.canvas.clientHeight||1
 let height=(this.solo?Math.max(...this.solo.size)*Math.max(2.35,1.9/ratio):Math.max(20.6,25.1/ratio)*Math.max(N,D)/16)/this.zoom
 if(this.defaultMap==='thanhkhe'&&!this.solo&&N===64&&D===64)height=Math.max(height,96/this.zoom)
 if(this.defaultMap==='falls'&&!this.solo&&N===64&&D===64)height=Math.max(height,91/this.zoom)
 let cam=this.camera=this.mode==='persp'?this.persp:this.iso
 cam.aspect=ratio
 Object.assign(cam,{top:height/2,bottom:-height/2,left:-height*ratio/2,right:height*ratio/2})
 let r=cam===this.persp?height/2/Math.tan(cam.fov*Math.PI/360):Math.max(65,Math.hypot(N,D))
 cam.far=Math.max(300,r+Math.hypot(N,D)+30);cam.near=Math.min(.04,r*.01)
 cam.position.setFromSphericalCoords(r,Math.PI/2-this.el,this.az).add(this.target)
 cam.lookAt(this.target);cam.updateProjectionMatrix()
 if(this.terrain)this.terrain.grid.visible=!!(this.grid||this.mode==='wire'||this.paint)
 this.onZoom(Math.round(this.zoom*100)+'%')
 this.r.render(this.scene,cam)
 }
 zoomBy(n){this.zoom=T.MathUtils.clamp(this.zoom*n,.22,7*Math.max(N,D)/16);this.draw()}
 drag(dx,dy,pan){
 if(pan){
 let unit=(this.camera.top-this.camera.bottom)/this.canvas.clientHeight
 this.target.addScaledVector(vec(1,0,0).applyQuaternion(this.camera.quaternion),-dx*unit)
 this.target.addScaledVector(vec(0,1,0).applyQuaternion(this.camera.quaternion),dy*unit)
 }else{
 this.az-=dx*.009;this.el=T.MathUtils.clamp(this.el+dy*.007,this.solo?-1.5:.1,1.55)
 }
 this.draw()
 }
 point(e){
 const b=this.canvas.getBoundingClientRect()
 this.ray.setFromCamera(new T.Vector2((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2),this.camera)
 const hit=this.ray.intersectObject(this.relief.probe)[0]
 if(!hit)return null
 const x=hit.instanceId%N,z=Math.floor(hit.instanceId/N)
 return {x:T.MathUtils.clamp(hit.point.x+N/2,x,x+.9999),z:T.MathUtils.clamp(hit.point.z+D/2,z,z+.9999)}
 }
 itemAt(e,ghost){
 this.point(e)
 const roots=this.assets.children.filter(r=>r.visible)
 if(ghost?.visible)roots.push(ghost)
 const hit=this.ray.intersectObjects(roots,true)[0]
 if(!hit)return null
 const surface=this.ray.intersectObject(this.relief.probe)[0]
 if(surface&&surface.distance+.22<hit.distance)return null
 let m=hit.object
 while(m&&m!==ghost&&m.parent!==this.assets)m=m.parent
 return m
 }
 pick(e){
 this.point(e)
 let m=this.ray.intersectObjects(this.assets.children.filter(r=>r.visible),true)[0]?.object
 while(m&&m.parent!==this.assets)m=m.parent
 return m?.userData.slot??-1
 }
}
