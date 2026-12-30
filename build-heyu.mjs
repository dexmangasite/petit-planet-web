import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js'
import fs from 'node:fs'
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
import {bill,heights,height,water} from './heyudata.js'
import {mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js'
import assert from 'node:assert/strict'
const root=new T.Group(),counts=bill.map(()=>0),places=[],PI=Math.PI,TAU=PI*2,S=Math.sin,C=Math.cos,choose=a=>a[Math.floor(rand()*a.length)]
const cream='#fff1c6',stone='#d3bd9b',dark='#3d2831',wood='#94502b',oak='#be7941',honey='#e7a357',gold='#ffd069',red='#98392f',ink='#353243',jade='#3e8573',leaf='#6c9e28',white='#fff5d8'
root.name='Heyu'
const material=new T.MeshStandardMaterial({vertexColors:true,roughness:.95})
function group(tag,level,x=0,z=0,rot=0,base=level){
 // Small details shared by the standalone scene and catalog models.
 if(tag===22){
  for(let i=-5;i<=5;i++)B('#b97942',i*.146,.605,.061,.018,.105,.71,.008)
  for(const s of [-1,1])for(let j=0;j<4;j++)B('#e9ab61',s*.871,.832,-.28+.175*j,.125,.143,.027,.012)
 }
 if(tag===15||tag===25){
  for(let i=-1;i<=1;i++)E('#789849',i*.12,.656,.18-.04*Math.abs(i),.089,.013,.134,0,i*.83)
  if(tag===25)for(const s of [-1,1])rod('#90a337',0,.773,-.302,s*.279,1.168,-.306,.034)
 }
 if(tag===20){
  for(let j=0;j<8;j++){
   const t=j*TAU/8
   rod('#96633e',0,.933,0,.413*S(t),.933,.413*C(t),.007)
  }
  E('#729238',-.049,.951,.051,.054,.017,.107,0,-.53)
 }
 if(tag===10){
  for(let i=-3;i<=3;i++)B('#bf8150',i*.196,.258,0,.188,.046,.58)
  D('#91ad3a',-.221,.329,.09,.102,.195,.086,14)
  E('#e8b275',.614,.423,-.354,.201,.042,.102,0,.51)
 }
 if(tag===11)for(let j=0;j<3;j++){
  const u=j*.38-.38,v=j===1?.29:0
  for(let i=-1;i<=1;i++)E('#ffc25e',u+i*.064,.148,v+.162,.036,.084,.012,-i*.52)
 }
 if(tag===12)for(let i=0;i<10;i++){
  const t=i*TAU/10
  E('#437f76',.757*S(t),2.141,.757*C(t),.146,.035,.193,0,t,.33)
  E('#fff2bc',.747*S(t),2.173,.747*C(t),.053,.038,.094,0,t,.33)
  D('#ffc76f',1.117*S(t),1.978,1.117*C(t),.045,.026,.105,7)
 }
 if(tag===17||tag===36){
  for(const s of [-1,1]){
   B(gold,s*.786,1.81,0,.068,.159,.138,.016)
   if(tag===17)B('#6b472f',.38*s,.348,.074,.451,.132,.163,.026)
  }
  if(tag===36){
   B('#a34330',0,1.23,.062,.033,1.28,.035)
   for(const x of [-.31,.3]){
    E('#fffdf0',x,1.218,.097,.18,.078,.038,.313)
    rod('#313e44',x+.119,1.26,.096,x+.185,1.486,.096,.021)
    E(red,x+.185,1.49,.1,.041,.038,.032)
    E('#435551',x-.133,1.28,.122,.158,.047,.021,-.64)
   }
  }
 }
 if(tag===30)for(let i=0;i<8;i++){
  const t=PI/8+TAU*i/8
  for(const h of [2.58,2.68])D(gold,1.44*S(t),h,1.44*C(t),.146,.146,.039,12)
  for(let j=-1;j<=1;j++)B(j?'#c68945':red,1.57*S(t),2.79+.074*j,1.57*C(t),.41+.08*j,.071,.49,.018,0,t)
  D('#b1392d',1.88*S(t),2.968,1.88*C(t),.061,.04,.201,8)
 }
 if(tag===31)for(let i=0;i<14;i++){
  const t=TAU*i/14
  for(const s of [-1,1])rod(wood,s*.237,1.35,0,s*.237,1.35+.961*C(t),.961*S(t),.033)
 }
 if(tag===32){
  for(const s of [-1,1])E('#697288',s*.319,.942,0,.145,.064,.126,.35*s)
  for(let i=0;i<10;i++)E('#b3a397',.466*S(i*TAU/10),.369,.466*C(i*TAU/10),.104,.168,.046,0,i*TAU/10)
 }
 if(tag===37||tag===38){
  for(const s of [-1,1]){
   if(tag===37){B('#294039',s*.236,1.317,0,.098,.194,.155,.024);D(ink,s*.171,.947,.11,.057,.048,.105)}
   else {D(cream,s*.229,1.008,.19,.109,.105,.034);D('#885323',s*.21,1.149,.177,.071,.071,.01)}
  }
  if(tag===38)rod(gold,-.105,1.13,-.03,-.308,1.249,-.03,.065,.037)
 }
 if(!parts.length)throw Error(tag)
 let geo=mergeGeometries(parts);parts=[]
 let code=typeof tag==='number'?tag:-1
 if(code>=0){counts[code]++;places.push({code,name:bill[code][0],floor:level+1,x,z,rot})}
 let mesh=new T.Mesh(mergeVertices(geo,.0001),material)
 mesh.name='T'+(level+1)+'_'+(code>=0?'item_'+code+'_'+counts[code]:tag)
 mesh.userData={level,code,tag:code>=0?bill[code][0]:tag}
 mesh.position.set(x-9.5,base,z-13);mesh.rotation.y=rot
 root.add(mesh)
}
const B=box,D=tube
function E(c,x,y,z,a,b,d,rot=0,ry=0,rx=0,s=0){
 shape(new T.IcosahedronGeometry(1,s).scale(a,b,d),c,x,y,z,rot,ry,rx)
}
function rod(c,x,y,z,X,Y,Z,r,R=r,n=7){
 let v=new T.Vector3(X-x,Y-y,Z-z),g=new T.CylinderGeometry(R,r,v.length(),n)
 g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),v.normalize()))
 shape(g,c,(x+X)/2,(y+Y)/2,(z+Z)/2)
}
function ring(c,x,y,z,r,t,ry=0,rx=0,n=24){
 shape(new T.TorusGeometry(r,t,6,n),c,x,y,z,0,ry,rx)
}
function grass(x,y,z,s,c=leaf){
 for(let i=0;i<8;i++){
 let t=i*2.4
 E(i%2?c:'#aac84c',x+.134*s*S(t),y+.172*s,z+.134*s*C(t),.096*s,.269*s,.046*s,0,t,.25+i*.136)
 }}
function blossom(x,y,z,s,c){
 for(let i=0;i<6;i++)E(c,x+s*.52*S(i*1.047),y,z+s*.52*C(i*1.047),.39*s,.25*s,.641*s,0,i*1.047,.45)
 ball(gold,x,y+.081*s,z,.34*s,.3*s,.34*s,0)
}
function boulder(x,y,z,s,c){E(c||choose(['#69655a','#8e8775','#575551','#93816a']),x,y+.24*s,z,s*.435,s*.497,s*.405,.32,rand()*3,.15)}
const grassColors=['#98bf43','#90b83d','#91bb42','#9ac242']
for(let l=0;l<4;l++){
 for(let y=1;y<=26;y++)for(let x=1;x<=19;x++){
 if(height(x,y)<l)continue
 let X=x-.5,Z=y-.5,wet=height(x,y)===l&&water(x,y)
 B('#b77648',X,-.614,Z,1,.799,1)
 B('#de9c5a',X,-.337,Z,1.001,.28,1.001)
 B('#c38544',X,-.193,Z,1,.072,1)
 B(wet?'#287667':choose(grassColors),X,-.083,Z,1.001,.166,1.001)
 if(!wet&&l===height(x,y)&&rand()<.5)for(let j=0;j<4;j++)E('#b8d854',X+rand()*.68-.34,.008,Z+rand()*.68-.34,.074,.01,.035)
 }
 group('ground',l)
 for(let y=1;y<=26;y++)for(let x=1;x<=19;x++){
 let q=water(x,y)
 if(!q||height(x,y)!==l)continue
 let col=['','#17574d','#19766b','#33c4bd','#41cfcb'][q]
 B(col,x-.5,.017,y-.5,1.001,.04,1.001)
 if(q>=3){
 for(let i=0;i<4;i++){
 let X=x-.75+i%2*.5,Z=y-.75+Math.floor(i/2)*.5
 D(choose(['#4fd7cd','#36bebd','#70dfd5']),X,.038,Z,.251,.251,.008,7)
 }
 }else for(let i=0;i<4;i++)E('#408e7a',x-rand()*.78-.11,.041,y-rand()*.89-.05,.036+rand()*.124,.007,.019)
 }
 if(l===1||l===2){
 let x=l===1?3:4,z=l===1?18:14,w=l===1?5:1
 B(l===1?'#207c77':'#35b4be',x+w/2,-.456,z+.048,w,1.018,.108)
 for(let j=0;j<w*13;j++){
 let a=x+(j+.5)/13,h=.38+.52*rand()
 B(choose(['#a4e5dc','#74caca','#479da7']),a,.025-h/2,z+.11,.032*rand(),h,.012)
 E('#c6f6e4',a,-.929,z+.123+rand()*.153,.105,.055+rand()*.066,.145)
 }}
 if(parts.length)group('water',l)
}
function tiles(l,x,z,w,d){
 for(let j=0;j<d;j++)for(let i=0;i<w;i++){
 let X=x+i+.5,Z=z+j+.5
 let p=(l===1&&Math.abs(X-15.6+(Z-14)*.527)<.89||l===2&&X>10.5&&X<12.6&&Z>=9)
 B(p?'#ae8371':choose(['#beb09b','#b5a996','#baa996','#cfbfa7','#b3a899']),X,.024,Z,.988,.052,.987)
 if(p){for(let k=0;k<2;k++)D('#c5e249',X+rand()*.62-.31,.061,Z+rand()*.75-.37,.096,.095,.017,7)}
 }}
tiles(0,10.5,20.5,8,3);tiles(0,10.5,23.5,6,1);tiles(0,.5,18.5,3,3);group('stone',0)
tiles(1,10.5,11.5,8,3);tiles(1,9.5,14.5,9,2);tiles(1,13.5,16.5,5,3);group('stone',1)
tiles(2,9.5,3.5,6,1);tiles(2,1.5,4.5,14,5);tiles(2,1.5,9.5,2,1);tiles(2,6.5,9.5,9,1);tiles(2,1.5,10.5,1,3);tiles(2,7.5,10.5,2,3);group('stone',2)
function stair(l,x,z,r){
 for(let j=0;j<6;j++){
 let h=(6-j)/6+.051
 B(j%2?'#e5a25f':'#d69254',0,h/2,-1.25+j*.5,2,h,.5,.028)
 B('#f3bc77',0,h-.026,-1.022+j*.5,2,.046,.047)
 }
 group(13,l,x,z,r)
}
stair(0,15.5,21,0);stair(1,11,12.5,PI/2)
for(let j=0;j<21;j++){
 let x=(j-10)/3,h=.34-Math.max(0,Math.abs(x)-2.48)*.278
 B(j%3?oak:'#d98d43',x,h,0,.327,.145,2,.019)
 for(let s of [-1,1]){
 B(wood,x,h-.12,s*.831,.342,.19,.158)
 if(j%3===1){B('#723a23',x,h+.384,s*.916,.111,.862,.12);B(honey,x,h+.85,s*.916,.151,.085,.16)}
 }}
for(let s of [-1,1]){
 B('#76371f',0,1.052,s*.922,5.07,.129,.119,.017)
 for(let q of [-1,1])B(wood,2.98*q,.907,s*.922,1.081,.142,.133,0,-.292*q)
}
group(14,0,7,22.5)
B(wood,0,.138,0,1.56,.208,.67,.094)
for(let s of [-1,1]){
 B(oak,0,.275,s*.333,1.52,.205,.075)
 B('#753a21',s*.813,.236,0,.419,.202,.67,0,s*.414)
 B(honey,s*.375,.306,0,.211,.062,.644)}
B('#e6b16d',0,.41,0,1.513,.066,.083,0,0,.53);D(leaf,0,.443,.09,.032,.215,.114)
group(10,0,5.5,24,-.24)
for(let i=0;i<3;i++){
 let x=i*.38-.38,z=i===1?.29:0,h=i?.31:.426
 B('#ffe78b',x,h/2,z,.307,h,.32,.028)
 for(let s of [-1,1]){B(wood,x,h/2+h*.5*s,z,.35,.041,.349)
 for(let t of [-1,1])B(wood,x+s*.152,h/2,z+t*.151,.028,h,.028)}
}
group(11,1,3.801,15.893,.16)

function wall(l,x,z,r=0,gate=false){
 if(!gate){
 B('#f3e3c9',0,1,0,1.008,2,.259);B(ink,0,.104,0,1.005,.208,.31)
 }else{
 for(let s of [-1,1]){
 B('#f5e6c8',s*1.049,1,0,.91,2,.27);B(ink,s*.624,1.006,0,.124,2.11,.31)
 B(ink,s*1.053,.109,0,.916,.218,.316)
 }
 B('#f1debd',0,2,0,2.98,.362,.273)
 B(ink,0,1.91,0,1.18,.161,.331)
 }
 
 let w=gate?3:1
 for(let j=0;j<5*w;j++){
 let a=-w/2+.1+j*.2,h=2+(gate?.335*(1-Math.abs(a)/1.5):0)
 B(ink,a,h-.035,0,.203,.194,.498)
 rod(j%2?'#43404b':'#363240',a,h+.055,-.28,a,h+.055,.28,.105)
 }
 group(gate?1:0,l,x,z,r)
}
for(let i=0;i<9;i++)wall(1,18.65,10.5+i,PI/2)
wall(0,18.65,20.5,PI/2,true)
for(let i=0;i<3;i++)wall(0,18.65,22.5+i,PI/2)
for(let x of [13.5,17.5,18.5])wall(0,x,24.5)
wall(0,15.5,24.5,0,true)
function rail(l,x,z,r=0){
 B(stone,0,.318,0,.98,.519,.144);B('#ad9274',0,.062,0,.98,.124,.246)
 for(let s of [-1,1]){
 B(stone,.463*s,.374,0,.12,.74,.199);B('#eddbb7',.463*s,.741,0,.171,.127,.211)
 }
 B('#e6cfaa',0,.55,0,.876,.101,.191)
 for(let s of [-1,1]){D('#866e57',0,.324,.078*s,.122,.122,.024,8,0,0,PI/2);D('#cfe0b1',0,.324,.092*s,.085,.085,.017,8,0,0,PI/2)}
 group(2,l,x,z,r)
}
for(let z of [7,8,9,10,11,12])rail(2,1.38,z,PI/2)
for(let z of [7.5,8.5,9.5])rail(2,15.61,z,PI/2)
for(let x of [10.5,11.5,12.5])rail(1,x,19.44)
for(let x of [10.62,11.62])rail(1,x,13.82)
rail(0,11,24.35);rail(0,12,24.35)
for(let j=0;j<3;j++){
 for(let i=0;i<4;i++)B(i%2?'#cd9766':'#e7b482',0,i*.327+.162,0,.979,.32,.321,.024)
 group(4,0,.55,19+j,PI/2)
}
for(let l of [1,2]){
 let ar=l===1?[[10.48,17.47],[10.48,18.4],[11.42,16.96],[12.36,16.96],[13.01,17.49],[13,18.4]]:[[3,10.99],[3,11.95],[3,12.88],[3.57,10.73],[4.214,10.077],[5.09,10.06],[5.99,10.03],[6.58,10.7],[7,11.43],[7,12.46],[6.55,13],[5.67,13]]
 for(let [x,z] of ar){boulder(-.13,0,0,.84);boulder(.25,0,.05,.54);boulder(.049,0,.137,.346);group(3,l,x,z,rand()*3)}
}
for(let x of [13.563,17.421]){
 B(stone,0,.24,0,1.789,.48,.665);B('#54a879',0,.493,0,1.638,.041,.558)
 for(let i of [-1,1]){
 B('#e0cba7',0,.542,i*.318,1.795,.142,.083)
 B('#edcf9f',i*.84,.551,0,.081,.156,.659)
 for(let j of [-1,1])B(stone,i*.848,.441,j*.29,.136,.876,.134)
 D(leaf,i*.4,.533,0,.144,.144,.043,8)}
 group(8,1,x,19.465)
}
function wheel(){
 B('#55bfbc',0,.067,0,1.91,.104,2.67,.05)
 for(let j=0;j<21;j++)boulder(1.036*S(j*.299),.01,1.33*C(j*.299),rand()*.24+.459)
 for(let s of [-1,1]){
 B('#c8a067',s*.635,.813,0,.189,1.625,.31)
 B(wood,s*.635,1.67,0,.439,.115,.569)
 ring('#e2af51',s*.231,1.35,0,1.057,.092,PI/2)
 }
 rod(wood,-.93,1.351,0,.93,1.351,0,.118)
 for(let i=0;i<14;i++){
 let t=TAU*i/14
 B('#be8d43',0,1.35+1.03*C(t),1.03*S(t),.616,.316,.08,0,0,0,t)
 rod('#e9bd64',0,1.35,0,0,1.35+C(t),S(t),.046)
 }
 B('#e9c478',0,1.42,-1.12,1.31,2.77,.21);B('#ffdb79',0,2.87,-1.1,1.63,.139,.529)
 grass(.765,.14,.707,1.13);grass(-.658,.1,-.693,1.1)
 group(31,0,2.215,20,.237)
}
wheel()
function pavilion(){
 for(let j=0;j<3;j++)D(j===1?'#a39586':'#e6dbbb',0,.061+.097*j,0,1.995-j*.143,1.995-j*.143,.122,8)
 for(let i=0;i<8;i++){
 let t=PI/8+TAU*i/8,x=1.44*S(t),z=1.44*C(t)
 D(red,x,1.625,z,.112,.143,2.635,12)
 for(let h of [.36,.529,2.709,2.914])D(h<1?stone:gold,x,h,z,.179,.172,.129,8)
 B(red,1.338*S(t+PI/8),2.893,1.338*C(t+PI/8),1.289,.221,.199,0,0,t+PI/8)
 }
 for(let i=0;i<6;i++)D(i%2?'#323349':'#424157',0,3.07+i*.185,0,2.109-i*.392-.39,2.22-i*.392,.233,8,0,PI/8)
 for(let i=0;i<40;i++){
 let t=i*TAU/40+PI/8,r=2.14-.163*siDist(i)
 function siDist(i){return Math.abs(S(i*PI/5))}
 rod('#55526a',.069*S(t),4.12,.069*C(t),r*S(t),3.051,r*C(t),.044,.098)
 if(!(i%5)){
 rod(ink,r*S(t),3.03,r*C(t),2.335*S(t),3.381,2.335*C(t),.129,.059)
 ball(gold,2.335*S(t),3.395,2.335*C(t),.078)
 }else ball('#bc9167',r*S(t),3.019,r*C(t),.072,.072,.072,0)
 }
 D(gold,0,4.12,0,.14,.328,.205,12);ball(gold,0,4.363,0,.17,.236,.17)
 group(30,1,16.5,12.5)
}
pavilion()
function home(){
 D('#68412a',0,1.039,0,1.68,1.85,2.079,28)
 ball('#276336',0,1.768,0,1.962,2.133,1.943,2)
 const colors=['#2b7641','#378441','#46993c','#61a836','#85bb39','#a2c636','#bdd847']
 for(let j=0;j<7;j++){
 let u=j*.225,n=26-3*j,r=1.916*C(u),y=1.735+2.151*S(u)
 for(let i=0;i<n;i++){
 let t=(i+.5*(j%2))*TAU/n
 if(C(t)>.86&&y<3.07)continue
 let tint=new T.Color(colors[j]).multiplyScalar(.84+rand()*.319)
 E(tint,r*S(t),y,r*C(t),.429,.713,.167,0,t,-u-.163,1)
 }}
 ball('#b3d647',0,3.9,0,.527,.111,.542)
 for(let s of [-1,1]){
 B('#4b7729',s*.953,1.143,1.536,.251,2.19,.328,.07)
 grass(s*1.031,.03,1.8,.96)
 }
 for(let [r,z,c] of [[1.018,1.651,'#487635'],[.87,1.776,'#662f21'],[.748,1.855,'#ac4922']]){
 D(c,0,1.586,z,r,r,.157,32,0,0,PI/2);B(c,0,.815,z,r*2,1.573,.159)
 }
 for(let i=-3;i<=3;i++)B('#903b1e',i*.19,.781,1.94,.016,1.454,.014)
 D('#ffdf67',0,1.591,1.969,.473,.473,.058,28,0,0,PI/2);ring('#73371f',0,1.591,2.004,.468,.067)
 rod('#925025',-.275,1.403,2.01,.256,1.818,2.01,.033)
 for(let i=-1;i<=1;i++)E('#825525',i*.161,1.63+i*.116,2.035,.073,.157,.039,.64)
 B(gold,0,.838,1.987,.42,.089,.072,.029);ball(gold,-.538,.787,1.997,.087)
 D('#417136',-1.231,3.311,-.346,.236,.307,1.389,10,.147)
 for(let h of [3.53,3.935])D('#7fa133',-1.294,h,-.346,.297,.289,.153,10,.147)
 D('#293e24',-1.301,4.012,-.346,.191,.19,.027,10,.147)
 group('house',2,12.5,7.5)
}
home()
function tree(l,x,z,s,kind=0){
 let t1=kind?1.4:2.22
 D('#66412a',0,t1*s/2,0,.167*s,.349*s,t1*s,9,-.075)
 for(let i=0;i<5;i++)rod('#60412b',0,.381*s,0,.449*s*S(i*1.251),0,.449*s*C(i*1.251),.175*s,.075*s)
 for(let j=0;j<7;j++){
 let t=j*2.397,r=Math.sqrt(j)*.361*s,X=r*S(t),Z=r*C(t),h=(t1+.823-.145*j)*s,w=(.802+rand()*.168)*s
 rod('#68432a',-.031*s,t1*.558*s,0,X,h,Z,.145*s,.06*s)
 E(j>3?'#275626':'#467523',X,h,Z,w,.576*s,w,0,t,0,1)
 for(let k=0;k<20;k++){
 let b=k*2.4,d=Math.sqrt(k/20),v=rand()
 E(choose(j>3?['#396b28','#42772a','#548535','#386924']:['#5b8c2e','#63972d','#78a637','#427d2a']),X+w*d*S(b),h+.58*s*Math.sqrt(1-d*d),Z+w*d*C(b),.247*s,.136*s,(.323+.149*v)*s,0,b,d*.68)
 }}
 group('tree',l,x,z)
}
for(let [x,z,s] of [[4.14,1,.93],[6.14,.821,1.1],[8.07,1.24,.871],[2.203,5.558,1.04],[4.323,4.87,.917],[8.82,4.858,1.066],[15.223,4.886,1.018]])tree(2,x,z,s)
for(let x of [10.23,12.498,14.728])tree(3,x,2,1.036)
for(let z of [3.817,6.702,9.456,11.8])tree(1,.51,z,.947)
tree(1,17.949,10.81,.81);tree(0,17.817,21.369,.991,1)
for(let z of [14.76,15.354,15.941]){
 for(let i=0;i<6;i++){
 let x=.87+S(z*13)*.22
 D('#6e942b',x,.295+i*.56,z,.137,.153,.56,9)
 D('#acb84a',x,.572+i*.56,z,.153,.163,.057,9)
 if(i>1)grass(x,i*.56,z,1.141)
 }}
group('bamboo',1)
for(let l of [0,1,2,3]){
 for(let [x,z] of [[[1.385,18.86],[2.89,18.74],[17.38,21.16]],[[1,16.538],[1.915,16.704],[.51,14.552],[6.34,14.414],[8,14.489],[14.92,11.15]],[[2.29,4.752],[3.142,4.853],[4.19,5.22],[8.1,5.209],[9.68,4.48],[14.58,4.09],[15.31,4.879]],[[9.829,2.42],[13.36,2.11],[15.471,2.533]]][l]){
 grass(x,.024,z,1.392)
 for(let i=0;i<4;i++)blossom(x+rand()*.7-.35,.317+rand()*.192,z+rand()*.63-.316,.19,white)
 }
 group('flower',l)
}
function seat(l,x,z,r,bar=false,narrow=false){
 let w=narrow?.793:1.905,c=bar?'#aa4823':narrow?'#72922b':'#dcaa71'
 for(let s of [-1,1])for(let j of [-1,1])B(c,s*w*.454,.417,j*.36,.096,.8,.099,.036)
 B(c,0,.35,0,w,.217,.92,.075)
 B(narrow?'#a6b747':bar?'#ecb266':cream,0,.528,.017,w*.9,.247,.857,.112)
 B(c,0,.857,-.401,w,.756,.123,.054)
 for(let s of [-1,1])B(c,s*w*.457,.831,0,.117,.132,.834,.052)
 if(bar){
 for(let k=0;k<12;k++)B('#dd8641',-.795+k*.144,.865,-.33,.036,.537,.042)
 for(let k=-1;k<=1;k++){
 B(k?'#73382c':'#d77c33',k*.532,.921,-.178,.465,.451,.212,.072)
 B(cream,k*.532,.921,-.057,.235,.235,.05,0,.785)
 B(red,k*.532,.921,-.024,.132,.132,.048,0,.785)
 }}
 else {ball('#7e923d',-.281*w,.797,-.196,.201,.194,.114);E('#acba69',.13,.666,.083,.296,.018,.188)}
 group(bar?22:narrow?25:15,l,x,z,r)
}
seat(2,4.761,7,0,true);seat(2,7.678,7,0,true);seat(1,7,15.56,0);seat(1,17.418,15.886,-PI/2);seat(1,17.418,17.916,-PI/2);seat(0,12.559,21.942,.133,false,true)
for(let x of [4.278,5.264,7.251,8.237]){
 B(wood,0,1,0,.964,1.921,.101,.044)
 B('#a4582f',0,1,.064,.713,1.586,.06)
 for(let s of [-1,1]){
 B(oak,s*.453,1.209,0,.089,2.402,.144)
 B(oak,0,2.319,0,.987,.079,.123)
 for(let i=-1;i<=1;i++)B(oak,i*.235,2.109,0,.044,.457,.041,0,.683*s)
 }
 group(5,2,x,5.751)
}
function rack(k,l,x,z,r){
 const w=k===36?1.553:k===18?.847:1.729,h=k===36?1.904:k===18?1.83:1.536,c=k===36?red:'#d9ab74'
 for(let s of [-1,1]){
 B(c,s*w*.47,h*.52,0,.109,h,.116)
 B(honey,s*w*.25,h+.015,0,w*.57,.098,.136,0,-.136*s)
 }
 B(oak,0,.166,0,w,.189,.426);B(k===18?'#649052':cream,0,h*.648,0,w*.746,h*.639,.052)
 B('#437358',0,h*.436,.051,.719*w,.197,.034)
 E(leaf,-.12,h*.716,.077,.168,.067,.033,.541);E(red,.112,h*.699,.071,.106,.038,.015,-.46)
 group(k,l,x,z,r)
}
rack(36,2,6.231,6.14,0)
for(let z of [14.846,15.753])rack(18,1,.259,z,PI/2)
rack(17,1,6.795,14.286,0);rack(17,0,11.682,23.649,0);rack(17,1,18.163,16.895,-PI/2)
function shelf(k,l,x,z,r){
 if(k===16){
  for(const s of [-1,1])B(honey,s*.386,.884,0,.096,1.76,.53,.021)
  for(const y of [.1,.642,1.128,1.708])B('#efc08c',0,y,0,.774,.083,.527,.012)
  B('#e7a76b',0,.352,.132,.692,.439,.21,.023)
  for(let j=0;j<3;j++)B(j===1?'#95bfc2':'#b8dad7',0,.738+j*.124,0,.525,.112,.417,.015)
  D('#f6f3d8',0,1.344,0,.186,.132,.289);D(jade,0,1.475,0,.149,.162,.044)
  group(k,l,x,z,r);return
 }
 let h=2.159,w=1.144
 B(oak,0,h/2,-.226,w,h,.087)
 for(let s of [-1,1])B('#ddb071',s*w*.46,h/2,0,.083,h,.54)
 for(let j=0;j<=4;j++){
 B('#ecbe84',0,h*j*.248+.039,0,w,.082,.549)
 if(j<4)for(let i=0;i<4;i++){
 let a=h*(.126+.043*rand())
 B(choose(['#7f543c','#3c7460','#eac875','#b0c3b4','#efdda1']),w*(-.298+i*.189),h*j*.248+.08+a/2,0,w*.159,a,.31)
 }}
 group(k,l,x,z,r)
}
for(let z of [6.293,7.16,8.03])shelf(16,2,1.928,z,PI/2)
for(let z of [15.312,18.613])shelf(24,1,18.254,z,-PI/2)
for(let z of [14.319,19.468])shelf(16,1,18.248,z,-PI/2)
function table(l,x,z,k=23){
 if(k===23){
 for(let s of [-1,1])for(let j of [-1,1])B(oak,s*.395,.412,j*.395,.127,.819,.126,.023)
 B('#d88842',0,.861,0,.978,.159,.978,.052)
 }else{
 let c=k===9?stone:'#808f38'
 D(c,0,.123,0,.249,.394,.222,8);D(c,0,.493,0,.133,.175,.634,8)
 D(k===9?stone:honey,0,.841,0,.491,.418,.181,10)
 }
 group(k,l,x,z)
}
table(2,8.035,8.138);table(2,8.035,9.14);table(1,16.096,17.18)
table(1,9.198,17.857,9);table(0,11.288,21.446,9);table(0,13.628,21.986,20)
for(let [x,l,z] of [[8.035,2,8.138],[8.035,2,9.14],[16.096,1,17.18],[13.628,0,21.986]]){
 D(cream,0,.984,0,.253,.168,.099)
 for(let j=0;j<4;j++)ball(j?gold:red,.117*S(j*1.57),1.068,.096*C(j*1.57),.092,.073,.082)
 group('food',l,x,z)
}
for(let [l,x,z] of [[1,10.721,17.42],[2,5.724,11.431]]){
 D('#8baf38',0,.07,0,.607,.607,.032,18)
 for(let i=0;i<9;i++)rod('#bcd457',0,.089,0,.574*S(i*.7),.089,.574*C(i*.7),.009)
 group(21,l,x,z)
}
for(let [k,x,z,l] of [[26,3.381,10.149,2],[26,7.959,13.064,2],[26,12.507,16.894,1],[27,6.121,7.293,2],[27,13.379,18.678,1],[28,5.578,14.99,1],[29,9.211,12.278,2]]){
 if(k===26){
 for(let j=0;j<16;j++){
 let X=rand()*.799-.4,Z=rand()*.72-.36,h=.411+rand()*.462
 grass(X,0,Z,.824,leaf);rod(leaf,X,0,Z,X,h,Z,.027);E('#ece97b',X,h,Z,.072,.22,.078,.111)
 }}else{
 const clay=k===29?'#b7dfdc':k===28?'#bf6943':'#8c4230'
 D(clay,0,.182,0,.232,.159,.361);grass(0,.309,0,.738)
 ring(k===29?'#428693':'#c78056',0,.349,0,.232,.02,0,PI/2)
 if(k===29)for(let j=0;j<8;j++){
  const t=j*TAU/8
  E('#5694ae',.207*S(t),.209,.207*C(t),.036,.052,.015,.54,t)
 }
 for(let j=0;j<(k===28?2:3);j++){
  const t=k===28?j*PI+PI/2:j*TAU/3,r=k===27 ? .16 : .124,y=k===28 ? .72 : .619
  rod('#55823d',0,.328,0,r*S(t),y,r*C(t),.019)
  blossom(r*S(t),y,r*C(t),k===27 ? .231 : .256,k===27?'#ffc3a0':k===28?'#fff3a8':'#fffdf0')
 }
 }
 group(k,l,x,z)
}
D(oak,0,.23,0,.104,.221,.449);D(wood,0,1.29,0,.039,.039,2.14)
D('#b2d4be',0,2.18,0,.145,1.113,.362,10)
D('#ffdc9a',0,2.269,0,.123,.602,.212,10)
for(let j=0;j<10;j++)rod('#996e48',0,2.384,0,1.12*S(j*TAU/10),2.009,1.12*C(j*TAU/10),.024)
ball(gold,0,2.411,0,.102)
group(12,1,8.318,15.866)
D(stone,0,.17,0,.509,.604,.313,8)
ring('#6e635c',-.12,.839,0,.412,.203,.24)
ring('#84736a',.15,1.526,0,.347,.193,-.561)
E('#75685f',.318,.671,0,.347,.574,.44,.078,0,0,1)
group(6,1,10.088,16.382)
boulder(0,.04,0,.762);ball('#90a542',0,.422,0,.314,.154,.281)
group(7,1,8.624,15.106)
for(let [k,l,x,z] of [[19,2,9.318,11.486],[34,1,15.864,15.625]]){
 if(k===19){
  D('#fff1b6',0,.527,0,.291,.268,.802,24)
  for(let i=0;i<3;i++){
   let t=i*TAU/3
   B('#466331',.276*S(t),.289,.276*C(t),.086,.571,.099,.018,0,t)
   for(let s=-1;s<=1;s++)E('#f9be41',.286*S(t+.23*s),.641,.286*C(t+.23*s),.064,.134,.019,.52*s,t+.23*s)
  }
  ring('#c89245',0,.929,0,.293,.013,0,PI/2)
  D('#4d6a3a',0,.145,0,.295,.293,.075,20)
  group(k,l,x,z);continue
 }
 if(k===34){
 D(gold,0,.111,0,.143,.311,.179);D(wood,0,.883,0,.045,.076,1.61)
 D('#c3e8e3',0,1.802,0,.135,.442,.471,9)
 for(let j=0;j<9;j++)rod('#917341',.453*S(j*TAU/9),1.567,.453*C(j*TAU/9),0,2.182,0,.016)
 }
 group(k,l,x,z)
}
D(stone,0,.287,0,.389,.415,.476);D('#9a9b99',0,.56,0,.582,.389,.211)
D('#67cacf',0,.665,0,.505,.503,.024);ball('#59616a',0,.936,0,.32,.28,.261)
rod('#424455',-.188,.983,.104,-.442,.922,.254,.134,.089)
rod('#93e8dc',-.442,.922,.254,-.588,.116,.409,.052)
for(let s of [-1,1])ball('#292334',s*.111,1.054,.238,.042)
group(32,2,5.969,10.701)
ring('#938275',0,.461,0,.246,.159)
for(let j=0;j<2;j++)D(j?gold:jade,0,.886+j*.267,0,.158,.266,.256,9)
blossom(.292,.243,.241,.184,'#fb8a96')
group(33,1,12.505,13.849)
for(let j=0;j<3;j++)E('#ae8b70',.239*j-.263,.542,0,.254,.603+j*.272,.332,.166,0,0,1)
rod(wood,.11,1.433,0,-.482,1.818,0,.052)
for(let j=0;j<4;j++)blossom(-.407+.148*j,1.802-j*.08,.082,.114,'#fc5373')
group(35,2,14.987,9.098)
ball('#395655',0,1.103,0,.292,.224,.292)
D(ink,0,1.269,0,.246,.232,.081,14)
ring(gold,0,1.316,0,.097,.024,0,PI/2)
group(37,0,11.288,21.446)
D(jade,0,.968,0,.422,.377,.081,14);ball(gold,0,1.152,-.046,.194,.158,.181)
ring(wood,0,1.292,-.04,.128,.021)
for(let s of [-1,1])D(cream,s*.212,1.081,.177,.086,.056,.134)
group(38,1,9.198,17.857)
B('#9cd7d1',0,.489,0,.571,.708,.582)
for(const [j,c] of ['#61432c','#b17648','#efd893','#b18454'].entries())B(c,0,.15+j*.089,0,.583,.089,.593)
for(let i=-2;i<=2;i++)E('#548249',i*.085,.519,.292,.054,.066,.015,i*.34)
for(let s of [-1,1])for(let t of [-1,1])B(gold,.295*s,.464,.297*t,.038,.91,.039)
for(let h of [.078,.891])B(honey,0,h,0,.664,.095,.669)
grass(0,.706,0,.41)
group(39,1,13.94,11.591)
assert.deepEqual(counts,bill.map(b=>b[1]))
for(const m of root.children){
 if(m.userData.tag==='food'||m.userData.code===37||m.userData.code===38){
 const host=root.children.find(h=>[20,9,23].includes(h.userData.code)&&h.position.distanceTo(m.position)<.08)
 if(host)m.userData.host=host.name
 }
}
const file=await new GLTFExporter().parseAsync(root,{binary:true})
fs.writeFileSync('models/heyu.glb',Buffer.from(file))
fs.writeFileSync('manifest.json',JSON.stringify({title:'Nhà của Heyu',design:'iiYaovo',guide:'syaorandesu',width:19,depth:26,heights,water:heights.map((row,j)=>row.map((v,i)=>water(i+1,j+1))),bill,places},null,1))
console.log(file.byteLength,places.length,root.children.length,bill.slice(0,13).reduce((n,b)=>n+b[1]*b[2],0),bill.slice(30).reduce((n,b)=>n+b[2],0))
