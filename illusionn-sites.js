export const sites=[
 ['hall','Nhà mái xanh · Quảng trường',10,6],['market','Tiệm nông sản',6,6],['dome','Nhà vòm xanh lá',5,5],['pink','Nhà mái hồng',4,5],['plaza','Sân bát giác',10,10]
].map(([key,vi,w,d])=>({id:'ill-'+key,vi,en:vi,level:'hand',style:'illusionn · phỏng theo ảnh',mtype:'Mốc kiến trúc',preview:'illusionn-icon.svg',dims:[w,d],size:[w,5,d],foot:[w,d],layer:1,site:key}))

import * as T from 'three'
const snow='#f7fbf8',wood='#865033',stone='#fff0cf',jade='#419079'
export function landmark(a){
 const group=new T.Group()
 function mesh(g,c,x,y,z){
 const o=new T.Mesh(g,new T.MeshStandardMaterial({color:c,roughness:.84}))
 o.position.set(x,y,z);group.add(o);return o
 }
 const box=(x,y,z,w,h,d,c)=>mesh(new T.BoxGeometry(w,h,d),c,x,y,z)
 const orb=(x,y,z,w,h,d,c)=>{const o=mesh(new T.SphereGeometry(1,16,10),c,x,y,z);o.scale.set(w,h,d);return o}
 const cyl=(x,y,z,r,b,h,c,n=8)=>{const o=mesh(new T.CylinderGeometry(r,b,h,n),c,x,y,z);o.rotation.y=Math.PI/n;return o}
 function door(z,c,h=2){
 box(0,h/2,z,1.4,h,.18,wood);orb(0,h,z,.7,.66,.095,wood)
 box(0,h/2,z+.1,1.14,h,.15,c);orb(0,h,z+.1,.57,.54,.08,c)
 orb(0,h,z+.18,.34,.34,.07,'#ffdf86');orb(.38,.8,z+.22,.09,.09,.09,'#ffcb53')
 }
 switch(a.site||a.key){
 case 'plaza':
 ;[ [5,'#fff9df'],[4.55,'#a1aa76'],[3.47,'#c7d193'],[2.74,'#f6ecc9'],[1.8,'#f6b467'] ].forEach(([r,c],i)=>cyl(0,.024+i*.019,0,r,r,.046,c,i===4?32:8))
 break
 case 'hall':
 box(0,.18,0,9.8,.36,5.8,'#d4bd9b')
 box(0,1.66,-.2,9.1,2.95,4.8,stone)
 for(let x of [-3,-1.8,1.8,3]){
 box(x,1.67,2.24,1.06,1.83,.17,wood);box(x,1.72,2.34,.86,1.5,.08,'#73c3cd')
 box(x,1.67,2.4,.96,.07,.05,stone)
 }
 door(2.38,jade)
 for(let j=0;j<19;j++){
 const x=(j-9)*.5,y=3.4+.7*Math.exp(-x*x/4)
 box(x,y,-.1,.51,.43,5.8,jade);box(x,y+.29,-.1,.51,.22,5.8,'#a7d95c')
 box(x,y+.43,-.6,.51,.11,4.6,snow)
 }
 box(3.62,4.22,1.2,1.55,1.9,1.4,wood);cyl(3.62,5.66,1.2,.1,1.48,1.3,'#bc763b',4)
 orb(3.62,4.54,1.96,.6,.6,.1,'#ffedab')
 box(3.62,4.66,2.08,.07,.38,.05,wood);box(3.76,4.48,2.08,.36,.08,.05,wood)
 for(let [x,y,c] of [[-4,5.2,'#6acbe4'],[-3.2,5.44,'#ffca61'],[-3.86,6,'#f6949d']]){
 box(x,(y+3.55)/2,1.85,.035,y-3.55,.035,stone);orb(x,y,1.85,.49,.57,.49,c)
 }
 break
 case 'market':
 cyl(0,1.46,0,2.58,2.6,2.92,wood);cyl(0,3.66,0,.95,3.18,2.05,'#e4a64c')
 cyl(0,4.34,0,.95,2.05,.82,snow);cyl(0,4.89,0,.77,.9,.8,wood);cyl(0,5.41,0,.25,1,.52,'#d89a51')
 box(0,1.6,2.38,3.58,1.88,.25,'#503931')
 for(let i=-3;i<=3;i++)box(i*.5,2.51,2.67,.495,.29,.74,i%2?jade:'#c6df8b').rotation.x=.25
 box(0,.63,2.61,3.48,.95,.73,'#bf803b')
 for(let i=-4;i<=4;i++)orb(i*.36,1.23,2.7,.19,.18,.19,['#fd7848','#99c958','#ffca58'][Math.abs(i)%3])
 box(2,1.6,2.4,.83,1.34,.16,wood);box(2,1.6,2.5,.7,1.12,.1,stone)
 for(let i=0;i<4;i++)box(2,1.95-i*.23,2.58,.47,.06,.08,'#845035')
 break
 case 'dome':
 cyl(0,1.1,0,2.24,2.32,2.2,stone,16);cyl(0,1.42,0,2.32,2.33,.97,'#72b4cb',16)
 for(let i=0;i<12;i++)box(2.24*Math.sin(i*Math.PI/6),1.43,2.24*Math.cos(i*Math.PI/6),.18,1.27,.18,stone)
 orb(0,2.26,0,2.5,2.13,2.5,'#a4d84e');orb(0,3.5,0,1.85,1,1.85,snow);door(2.24,jade,1.48)
 break
 case 'pink':
 const gable=new T.Shape()
 gable.moveTo(-2.14,2.4);gable.lineTo(0,4.08);gable.lineTo(2.14,2.4);gable.closePath()
 mesh(new T.ExtrudeGeometry(gable,{depth:3.38,bevelEnabled:false}),'#aae2ef',0,0,-1.69)
 orb(0,3.01,1.72,.33,.33,.07,'#ffcb68')
 box(0,1.3,0,4.28,2.6,3.4,'#8dcbea');door(1.72,'#cc6797',1.43)
 for(let s of [-1,1]){
 box(1.17*s,3,0,3.14,.34,3.92,'#ed87b6').rotation.z=-s*.65
 box(1.17*s,3.18,0,2.54,.17,3.08,snow).rotation.z=-s*.65
 orb(s*1.47,1.42,1.74,.42,.51,.1,'#fff1ad')
 }
 group.rotation.y=Math.PI/2
 break
 }
 return group
}
// Colour upper-facing leaves directly so snow stays on the crown from any angle.
export function frost(scene){
 const ice=new T.Color('#f1faff'),leaf=new T.Color()
 scene.traverse(node=>{
 if(!node.isMesh)return
 const {position:p,normal:n,color:c}=node.geometry.attributes
 if(!p||!c||!n)return
 node.geometry.computeBoundingBox()
 const h=node.geometry.boundingBox.max.y
 for(let i=0;i<p.count;i++){
 const y=p.getY(i)/h
 if(y<.4)continue
 const slope=n.getY(i)+.12*Math.sin(8*p.getX(i)+3*p.getZ(i))
 const amount=T.MathUtils.smoothstep(slope,.2,.75)*T.MathUtils.smoothstep(y,.4,.83)
 if(amount<=0)continue
 leaf.fromBufferAttribute(c,i).lerp(ice,amount*.93)
 c.setXYZ(i,leaf.r,leaf.g,leaf.b)
 }
 c.needsUpdate=true
 })
}
