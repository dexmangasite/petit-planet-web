import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {designs} from './housing.js'

// Dimensions are for placement. The silhouettes follow the two user-supplied reference sheets.
export function cottage(a){
 const parts=[],player=!!a.grade,big=player&&a.grade!=='small',bright=a.grade==='bright'
 const [,,,roof,tile,door,wall,profile]=player?[0,0,0,'#299b93','#74d5bc','#f1ead8','#fff6de',6]:designs[a.resident]
 const cream=player?'#fff7de':'#f4d692',trim=player?'#ac916c':profile===5?'#244a79':'#723f23',gold='#fdc34b',glass=player?'#426671':profile===5?'#86f3ff':'#fff192'
 const peak=big?4.24:3.56,span=big?3.25:2.35,base=big?1.72:1.38
 const PI=Math.PI
 function add(g,c,x,y,z,r=0,ry=0,rx=0){
 if(g.index)g=g.toNonIndexed()
 g.deleteAttribute('uv');g.rotateX(rx);g.rotateZ(r);g.rotateY(ry);g.translate(x,y,z)
 const col=new T.Color(c),v=new Float32Array(g.attributes.position.count*3)
 for(let j=0;j<v.length;j+=3)col.toArray(v,j)
 g.setAttribute('color',new T.BufferAttribute(v,3));parts.push(g)
 }
 function B(c,x,y,z,w,h,d,rad=.025,...rot){add(rad?new RoundedBoxGeometry(w,h,d,1,rad):new T.BoxGeometry(w,h,d),c,x,y,z,...rot)}
 function ball(c,x,y,z,u,v=u,w=u){add(new T.SphereGeometry(1,12,8).scale(u,v,w),c,x,y,z)}
 function beam(c,x,y,X,Y,z,t,d){B(c,(x+X)/2,(y+Y)/2,z,Math.hypot(X-x,Y-y)+.07,t,d,.026,Math.atan2(Y-y,X-x))}
 function arch(c,x,y,z,r,h,d){
 const s=new T.Shape();s.moveTo(-r,0);s.lineTo(r,0);s.lineTo(r,h);s.absarc(0,h,r,0,PI,false);s.lineTo(-r,0)
 add(new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false,curveSegments:12}),c,x,y,z)
 }
 function windowPane(x,y,z,w,h){
 arch(trim,x,y,z,w,h,.055);arch(cream,x,y+.048,z+.052,w-.05,h-.04,.046)
 arch(glass,x,y+.091,z+.093,w-.106,h-.09,.025)
 B(cream,x,y+h*.65,z+.13,.058,h*1.25,.052);B(cream,x,y+h*.72,z+.13,w*1.67,.054,.06)
 B(trim,x,y,z+.07,w*2+.085,.097,.22)
 }
 const arched=profile===3||profile===4||profile===5
 const slope=t=>peak-(peak-base)*(arched?Math.pow(t,profile===5?3.8:2.2):profile===1?Math.pow(t,.78):t)
 const shape=new T.Shape(),width=span-.57
 shape.moveTo(-width,0);shape.lineTo(width,0)
 for(let j=18;j>=-18;j--)shape.lineTo(width*j/18,slope(Math.abs(width*j/18)/span)-.04)
 shape.closePath()
 add(new T.ExtrudeGeometry(shape,{depth:2.9,bevelEnabled:false}),wall,0,0,-1.45)
 B(trim,0,.115,0,width*2+.12,.23,3.01)
 B(cream,0,.246,0,width*2+.05,.085,2.98)
 for(const side of [-1,1]){
 B(cream,side*(width-.08),1.075,1.45,.18,1.8,.15)
 for(let j=0;j<4;j++)B(cream,side*(width+.01),.67+j*.303,0,.048,.052,2.91)
 for(let j=0;j<3;j++)B(trim,side*(width+.039),1.11,-.7+j*.76,.054,.847,.53)
 for(let j=0;j<3;j++)B(glass,side*(width+.075),1.11,-.7+j*.76,.036,.682,.395)
 const n=arched?9:7
 for(let j=0;j<n;j++){
 const u=j/n,v=(j+1)/n,x=span*side*u,X=span*side*v,y=slope(u),Y=slope(v)
 const angle=Math.atan2(Y-y,X-x),length=Math.hypot(X-x,Y-y)
 beam(roof,x,y,X,Y,0,.165,3.49)
 for(let k=0;k<10;k++){
 const color=new T.Color(tile).lerp(new T.Color(roof),((j*13+k*7)%11)/23)
 B(color,(x+X)/2,(y+Y)/2+.102,-1.58+k*.35,length+.064,.118,.349,.049,angle)
 }
 beam(trim,x,y-.012,X,Y,1.752,.242,.115)
 beam(cream,x,y+.05,X,Y,1.815,.148,.096)
 if(profile===4)for(let k=0;k<3;k++)ball(k%2?gold:cream,x+(X-x)*k/3,y+(Y-y)*k/3,1.908,.079,.154,.081)
 }
 }
 B(cream,0,peak+.1,0,.27,.21,3.75,.09)
 if(player){
 B('#efddbb',-span*.46,slope(.46)+.17,-.87,.46,1.42,.47)
 B('#fff7e9',-span*.46,slope(.46)+.878,-.87,.57,.207,.6,.054)
 if(big){for(const sign of [-1,1])windowPane(sign*1.68,.62,1.477,.383,.71)}
 if(bright){
 // The front gable projects in front of the two sheltered window bays.
 for(const side of [-1,1]){
 beam(roof,0,4.126,side*1.48,2.28,1.725,.255,.49)
 beam(cream,0,4.132,side*1.48,2.286,1.964,.181,.105)
 beam(trim,0,3.903,side*1.27,2.296,1.854,.08,.12)
 B(cream,side*1.109,1.221,1.74,.179,2.396,.307)
 B(trim,side*1.109,.316,1.74,.25,.46,.344)
 B(cream,side*1.107,.536,1.741,.242,.132,.354)
 }
 ball(gold,0,4.112,1.94,.145)

 for(const sign of [-1,1]){
 for(let j=0;j<5;j++)B(j%2?tile:roof,sign*2.134,1.93-j*.077,1.395+j*.113,1.45,.146,.216,.04,0,0,.45)
 B(cream,sign*2.696,.878,1.793,.107,1.66,.122)
 B(trim,sign*1.65,.493,1.701,1,.26,.325)
 for(let i=-2;i<=2;i++){ball('#348756',sign*1.65+i*.165,.664,1.742,.16);ball(i%2?'#ff948d':gold,sign*1.65+i*.17,.79,1.75,.09)}
 }
 }
 }else if(profile===2){
 for(const side of [-1,1])for(let j=0;j<4;j++)B(cream,side*1.405,.54+j*.28,1.465,.655,.075,.108)
 if(a.resident==='Tika'){
 ball('#4e932f',-.51,.793,1.933,.105,.163,.07)
 ball('#dce851',-.51,.792,1.985,.073,.113,.031)
 for(const s of [-1,1]){ball('#a1d444',s*.119,3.847,0,.148,.068,.095)}
 }
 }else if(profile===1){
 for(let j=0;j<6;j++)for(const s of [-1,1])ball(j%2?'#426737':'#758735',s*(1.43+j*.12),.37+j*.214,1.523,.306,.257,.29)
 }else if(profile===3)for(const s of [-1,1]){
 if(a.resident==='Msafiri'){
 for(let j=0;j<7;j++)B(j%2?'#ee8954':'#a83f29',s*1.195,2.682-j*.029,-1.285+j*.408,.171,.108,.275,.026,-s*.45)
 for(let j=0;j<5;j++)B('#df6241',s*(.23+j*.294),3.338-j*.152,1.835,.272,.107,.12,.025,-s*.43)
 }else{
 for(let j=0;j<4;j++)B('#a4602f',s*1.703,.418+j*.421,1.576,.396,.2,.17)
 }
 B(trim,s*1.551,1.053,1.56,.12,1.981,.122)
 for(let j=0;j<4;j++)B(j%2?roof:cream,s*1.444,.784+.133*j,1.58,.552,.124,.121)
 }else if(profile===5){
 for(const s of [-1,1])for(let j=0;j<3;j++)add(new T.OctahedronGeometry(1).scale(.24,.5+.146*j,.234),j%2?'#9cefff':'#528fe4',s*(1.25+j*.284),.5+.146*j,1.576,.174*s)
 }
 arch(trim,0,.185,1.498,1.01,1.474,.112)
 arch(cream,0,.185,1.606,.904,1.45,.077)
 arch(door,0,.197,1.677,.786,1.409,.073)
 for(let j=-3;j<=3;j++)B(new T.Color(door).multiplyScalar(.73),j*.202,.802,1.755,.019,1.196,.016,.002)
 if(player){
 windowPane(0,1.182,1.755,.451,.417)
 B(trim,0,1.12,1.772,.034,1.88,.025)
 for(const x of [-.118,.118])ball(gold,x,.882,1.825,.079)
 }else{
 ball(trim,0,1.61,1.767,.449,.449,.054);ball(glass,0,1.61,1.822,.383,.383,.048)
 const count=profile===4?5:profile===5?6:4
 for(let j=0;j<count;j++){let t=j*2*PI/count;B(trim,.18*Math.sin(t),1.61+.18*Math.cos(t),1.875,.066,.34,.052,.02,-t)}
 ball(gold,-.572,.808,1.843,.081)
 B(gold,0,.934,1.79,.417,.102,.063)
 }
 if(peak>3.7){ball(trim,0,3.069,1.515,.279,.279,.058);ball(glass,0,3.069,1.566,.214,.214,.054)}
 B('#d1bc93',0,.096,1.714,1.936,.192,.482,.041)
 B(cream,0,.19,1.716,1.934,.051,.486)
 const g=mergeGeometries(parts);g.computeBoundingBox()
 const size=g.boundingBox.getSize(new T.Vector3())
 g.translate(0,0,-(g.boundingBox.max.z+g.boundingBox.min.z)/2)
 g.scale(Math.min(1,a.dims[0]/size.x),1,Math.min(1,4/size.z))
 return new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.91}))
}
