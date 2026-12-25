import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
globalThis.FileReader=class{async readAsArrayBuffer(blob){this.result=await blob.arrayBuffer();this.onloadend?.()}}

let parts=[],seed=19
const rand=()=>((seed=seed*16807%2147483647)/2147483647)
function shape(g,c,x,y,z,rz=0,ry=0,rx=0){
 if(g.index)g=g.toNonIndexed()
 g.deleteAttribute('uv')
 g.rotateX(rx);g.rotateZ(rz);g.rotateY(ry);g.translate(x,y,z)
 let color=new T.Color(c),colors=new Float32Array(g.attributes.position.count*3)
 for(let i=0;i<colors.length;i+=3)color.toArray(colors,i)
 g.setAttribute('color',new T.BufferAttribute(colors,3))
 parts.push(g)
}
const box=(c,x,y,z,w,h,d,r=0,...rot)=>shape(r?new RoundedBoxGeometry(w,h,d,1,r):new T.BoxGeometry(w,h,d),c,x,y,z,...rot)
const ball=(c,x,y,z,w,h=w,d=w,s=1)=>shape(new T.IcosahedronGeometry(1,s).scale(w,h,d),c,x,y,z)
const tube=(c,x,y,z,rt,rb,h,n=12,...rot)=>shape(new T.CylinderGeometry(rt,rb,h,n),c,x,y,z,...rot)
const tau=2*Math.PI,co=Math.cos,si=Math.sin,wood='#995138',green='#439442',lime='#91c932',gold='#ffca39'
function twig(x,y,z,X,Y,Z,r,c=wood){
 let v=new T.Vector3(X-x,Y-y,Z-z)
 let g=new T.CylinderGeometry(.66*r,r,v.length(),7)
 g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),v.normalize()))
 shape(g,c,(x+X)/2,(y+Y)/2,(z+Z)/2)
}
function leaves(x,y,z,n,s,c=green,tilt=.8){
 for(let i=0;i<n;i++){
 let t=tau*i/n
 shape(new T.OctahedronGeometry(1,1).scale(.115*s,.31*s,.047*s),i%3?c:lime,x+si(t)*.2*s,y+.19*s,z+co(t)*.2*s,0,t,tilt+.16*si(5*t))
 }
}
function bloom(x,y,z,s,c,n=6,m=gold,tilt=.82,layers=1){
 for(let j=0;j<layers;j++)for(let i=0;i<n;i++){
 let a=tau*i/n+j*.3,r=s*(.55-j*.134),g=new T.IcosahedronGeometry(1,0).scale(s*(n<7?.4:.24),s*.6,s*.2)
 g.rotateX(-j*.32).translate(0,r,s*j*.17).rotateZ(a).rotateX(-tilt)
 shape(g,j?new T.Color(c).lerp(new T.Color('#fffada'),.15*j):c,x,y,z)
 }
 ball(m,x,y+s*.23*si(tilt),z+s*.23*co(tilt),s*.37,s*.37,s*.37,0)
}

const cream='#ffe6a8',brown='#703821',pine='#426938',red='#ce3440'
function ring(c,x,y,z,r,w,front=false){
 shape(new T.TorusGeometry(r,w,6,24),c,x,y,z,0,0,front?0:Math.PI/2)
}
function route(c,pts,r){
 shape(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),Math.max(8,pts.length*3),r,7,false),c,0,0,0)
}
function relief(c,points,x,y,z,depth=.05,bevel=.01){
 let p=new T.Shape(points.map(q=>new T.Vector2(...q)));p.closePath()
 shape(new T.ExtrudeGeometry(p,{depth,bevelEnabled:true,bevelSize:bevel,bevelThickness:bevel,bevelSegments:2}),c,x,y,z)
}
export function reset(n){parts=[];seed=n}
export {T,parts,rand,shape,box,ball,tube,tau,co,si,wood,green,lime,gold,twig,leaves,bloom,cream,brown,pine,red,ring,route,relief}
