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
import {mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js'
const B=box,D=tube,PI=Math.PI,S=Math.sin,C=Math.cos,Tau=PI*2,choose=a=>a[Math.floor(rand()*a.length)]
const cream='#fff0b9',gold='#e0a14a',paper='#fff3d1',wood='#8c502b',oak='#bf7437',honey='#dfa15c',dark='#432919',green='#166239',mint='#8fc6b2',red='#ca4336',blue='#318f98',ink='#233437',black='#211b19',edge='#422619'
const root=new T.Group(),mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.85})
root.name='PhoCu'
let n=0
function part(tag,x,z,y=0,key='',kind='Nội thất',parent='',turn=0){
 const m=new T.Mesh(mergeVertices(mergeGeometries(parts),.00003),mat);parts=[]
 m.name='shop'+(++n)
 m.userData={key,tag,kind,parent}
 m.position.set(x-2,y,z-2);m.rotation.y=turn
 root.add(m);return m.name
}
function oval(c,x,y,z,a,b,d,r=0,t=0,u=0,s=1){
 shape(new T.IcosahedronGeometry(1,s).scale(a,b,d),c,x,y,z,r,t,u)
}
function rod(c,x,y,z,X,Y,Z,r,R=r,n=8){
 let v=new T.Vector3(X-x,Y-y,Z-z),g=new T.CylinderGeometry(R,r,v.length(),n)
 g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),v.normalize()))
 shape(g,c,(x+X)/2,(y+Y)/2,(z+Z)/2)
}
function disc(c,x,y,z,r,h=.012,n=24){D(c,x,y,z,r,r,h,n,0,0,PI/2)}
function ring(c,x,y,z,r,t){shape(new T.TorusGeometry(r,t,6,32),c,x,y,z)}
function dot(c,x,y,z,s){ball(c,x,y,z,s,s,s,0)}
function label(x,y,z,w,c=cream){for(let i=0;i<4;i++)B(c,x+w*(i-1.5)*.226,y,z,w*.152,.021+rand()*.03,.008)}
B('#63823c',0,-.121,0,4.02,.159,4.013,.054)
for(let j=0;j<5;j++)for(let i=0;i<4;i++){
 const x=i-1.5,z=j*.8-1.6
 B(choose(['#837562','#90816b','#807461','#a8987f','#8f806b']),x,-.062,z,.996,.117,.797,.039)
 for(let k=0;k<4;k++)oval('#ad9e87',x+rand()*.84-.42,0,z+rand()*.66-.33,.015+rand()*.035,.002,.012,0,rand()*PI,0,0)
}
for(let j=0;j<85;j++)oval('#608439',rand()*4-2,-.024,1.986,.031,.045,.027,.5,0,0,0)
part('Nền đá phố cũ',2,2,0,'','Địa hình')
for(let i of [-1,1]){
 B(oak,i*1.329,.99,0,.137,2.19,.133,.018)
 B(honey,i*1.328,.462,0,.181,.934,.185,.021)
 B(dark,i*1.329,2.051,0,.237,.089,.689,.016)
}
B(oak,0,.585,0,2.77,.967,.093)
for(let j=0;j<13;j++)B(j%2?'#aa5c32':'#b56936',-1.21+.2*j,.568,.057,.185,.921,.047)
B(honey,0,1.064,0,2.81,.083,.318,.01)
B('#70412a',0,2.106,0,2.821,.104,.196)
for(let i=0;i<15;i++){
 let x=(i-7)*.201
 for(let s of [-1,1]){
 B(choose(['#b57954','#bb8464','#c88b68','#c98e6d']),x,2.206,.209*s,.205,.052,.518,.022,0,0,.377*s)
 rod('#986448',x-.097,2.303,0,x-.097,2.107,.45*s,.015)
 }}
B('#e3ab82',0,2.327,0,3.031,.072,.073,.021)
part('Mái sạp gỗ',2.46,.414,0,'','Kiến trúc')
function foliage(x,y,z,r,index){
 let a=choose(['#296b18','#1c621c','#387b15','#358120'])
 oval(a,x,y,z,r,r*.681,r,0,.25,0,2)
 for(let j=0;j<34;j++){
 let t=j*2.399,d=Math.sqrt((j+.5)/34),e=Math.acos(d),X=x+r*d*S(t),Y=y+r*(.616*S(e)+.007*rand()),Z=z+r*d*C(t)
 let shade=(.59+S(e)*.4)*(.93+rand()*.27)
 let col=new T.Color(choose(index>3?['#77be16','#6bb613','#7abf28','#4aa116']:['#449915','#4eab1e','#358a18','#5a9f0e'])).multiplyScalar(shade)
 for(let k=-2;k<=2;k++){
 let b=t+k*.49,s=.105*r
 oval(col,X+s*S(b),Y+.002-r*.056*d,Z+s*C(b),.084*r,.047*r,.214*r,0,b,d*.852-.29,0)
 }
 }}
D('#673619',0,1,0,.16,.281,2,12)
for(let i=0;i<7;i++){
 let t=i*2.398,r=.188*Math.sqrt(i)
 rod('#844421',0,.358,0,.189*S(t),1.57,.189*C(t),.067,.036)
 rod('#65341e',0,1.117,0,r*S(t),2.204,r*C(t),.139,.071)
 rod('#64371c',0,.421,0,.42*S(t),.025,.42*C(t),.14,.04)
}
for(const [i,[x,y,z,r]] of [[-.607,1.937,.593,.539],[-.571,2.132,-.14,.655],[.561,1.966,.541,.512],[.842,2.284,-.083,.639],[.084,2.348,.349,.831],[.037,2.538,-.504,.775],[.091,2.916,-.023,.836]].entries()){
 rod('#60321a',0,1.375,0,x,y,z,.123,.04);foliage(x,y,z,r,i)
}
part('Cây tán rộng',.531,.67,0,'','Cây xanh')
D('#a86226',0,1.085,0,.154,.19,2.17,12)
for(let [h,r,c] of [[.171,.2,dark],[.433,.206,gold],[1.32,.185,honey],[1.501,.19,'#806245'],[1.648,.174,honey],[2.062,.185,dark],[2.252,.206,cream]])D(c,0,h,0,r,r,.081,12)
B('#a57842',0,1.08,.138,1.011,.102,.146,.031)
for(let s of [-1,1]){
 dot('#fcc65f',s*.384,1.163,.153,.074)
 rod(dark,.31*s,1.065,.109,.214*s,.812,.219,.015)
}
for(let [z,r,c] of [[.205,.32,dark],[.239,.293,gold],[.26,.26,'#163835']])disc(c,0,.728,z,r,.053)
D('#97bf43',.081,.687,.292,.067,.067,.019,14,0,0,PI/2)
B(gold,-.041,.685,.296,.251,.076,.024,.01)
for(let i of [-1,1])disc(ink,-.048+i*.084,.642,.309,.037)
label(0,.814,.289,.251)
part('Biển hiệu tròn',.51,1.447,0,'','Trang trí')
function cans(x,y,z,c){
 D(c,x,y+.085,z,.078,.079,.166,12)
 for(let h of [.012,.15])D(paper,x,y+h,z,.079,.079,.021,12)
 disc(gold,x,y+.083,z+.078,.036)
}
function vending(x){
 B('#e6cea1',0,.844,0,.944,1.668,.722,.061)
 B('#635544',0,.052,0,.952,.105,.738,.029)
 B(cream,0,1.56,.014,.962,.319,.762,.043)
 B('#432f21',0,1.56,.402,.86,.216,.025,.01)
 B('#37a8b4',0,1.561,.422,.807,.16,.017,.008)
 for(let i=0;i<5;i++){
 let X=(i-2)*.124
 B(paper,X,1.568,.439,.084,.113,.012,.006)
 B(blue,X+(i%2?.021:-.011),1.55,.451,.027,.051,.009)
 }
 B('#463929',0,.852,.371,.869,1.114,.067,.013)
 B('#686957',0,.87,.407,.769,.987,.02)
 for(let i=0;i<3;i++){
 let y=.425+i*.311
 for(let j=0;j<4;j++)cans(-.268+j*.178,y+.052,.456,[red,'#e8b542','#558c49',cream,'#9a4938'][(i*3+j)%5])
 B('#cbb68c',0,y,.454,.786,.061,.178)
 B(cream,0,y+.015,.556,.795,.032,.014)
 for(let j=0;j<4;j++)B('#79593a',-.268+j*.178,y+.01,.567,.094,.009,.007)
 }
 for(let s of [-1,1])B('#7d6a48',s*.414,.886,.475,.038,1.045,.118)
 B('#a9d2bf',-.321,.903,.55,.017,.959,.008)
 B('#82735b',-.117,.182,.374,.492,.115,.037)
 for(let i=0;i<10;i++)B('#373c34',-.322+.044*i,.182,.402,.018,.094,.014)
 B(dark,.263,.182,.38,.211,.112,.034);B(red,.263,.192,.405,.117,.041,.018)
 B('#3796a2',0,.805,0,.964,.727,.69,.037)
 part('Máy bán hàng',x,1.154,0,'f5371','Thiết bị')
}
vending(1.501);vending(2.5)
B('#885127',0,.731,0,.882,1.416,.628,.026)
for(let i=0;i<8;i++)B(i%2?'#167039':cream,-.348+i*.099,.396,.335,.101,.671,.037,.009)
for(let i=0;i<4;i++)B('#158649',0,.164+i*.15,.364,.786,.049,.019)
for(let i of [-1,1])B('#e7ac55',i*.44,.831,0,.072,1.567,.729,.023)
for(let h of [.077,.817,1.38])B(honey,0,h,.013,.963,.107,.811,.017)
for(let j=0;j<3;j++){
 B(wood,-.129,.947+j*.144,.228,.552,.122,.307,.011)
 for(let s of [-1,1])dot(gold,-.129+s*.157,.948+j*.144,.382,.021)
}
for(let j=0;j<4;j++){
 let x=j%2?.274:.037,z=j<2?.217:-.146
 D(red,x,1.568,z,.091,.073,.279,14)
 for(let i=0;i<9;i++)rod(paper,x+.074*S(i*.697),1.443,z+.074*C(i*.697),x+.091*S(i*.697),1.696,z+.091*C(i*.697),.015)
 for(let k=0;k<6;k++)dot(cream,x+.064*S(k*1.048),1.713+rand()*.031,z+.064*C(k*1.048),.034)
}
for(let j=0;j<2;j++){D(white(),-.247,1.51+.164*j,.129,.117,.089,.166,14);D(red,-.247,1.531+.163*j,.129,.12,.109,.041)}
function white(){return '#fff7da'}
part('Kệ đồ ăn vặt',3.488,1.101,0,'f4010','Nội thất')
B('#18532d',0,.441,0,.929,.861,.892,.082)
B('#285f33',0,.554,.017,.961,.377,.894,.044)
B('#999170',0,.893,0,.983,.131,.946,.049)
for(let s of [-1,1]){
 B('#646346',.224*s,.966,0,.42,.03,.833,.014)
 B('#9bcebd',.224*s,.981,0,.376,.028,.786,.013)
 B('#e1efce',.224*s,.999,.111,.301,.008,.042,0,0,.848)
 B('#635942',.416*s,1.019,0,.023,.033,.181)
}
part('Tủ đông',.505,2.508,0,'f3990','Thiết bị')
B('#9e251d',0,.385,0,.718,.769,.562,.124)
B('#cf4126',0,.787,0,.748,.141,.603,.052)
D('#763626',0,.856,0,.101,.101,.021)
part('Ghế thấp',2.494,1.969,0,'f4000')

function counter(x,right=false){
 B('#68381e',0,.441,0,.995,.811,.909,.041)
 B('#39251b',0,.083,0,.952,.164,.889,.023)
 B('#8d542c',0,.467,.45,.922,.674,.043,.018)
 B('#4f3322',0,.467,.477,.86,.614,.024,.014)
 B('#8fbebe',0,.472,.495,.814,.544,.014,.006)
 for(let i of [-1,1]){
 let xx=i*.194
 B(right===(i>0)?'#d99a47':'#e8ce8f',xx,.403,.51,.346,.389,.023)
 disc(i<0?blue:red,xx,.418,.533,.107)
 disc(cream,xx,.418,.54,.064)
 label(xx,.274,.546,.282,wood)
 }
 B('#ceebe2',-.281,.541,.554,.027,.227,.009,0,-.45)
 B('#965f33',0,.811,0,.996,.114,.942,.037)
 B(dark,0,.874,0,.915,.041,.856,.014)
 B('#769b92',0,.901,0,.847,.031,.798,.014)
 for(let j=0;j<2;j++){
 const X=.271-j*.063,Z=-.223+j*.175
 D(paper,X,.921,Z,.106,.106,.01)
 D(j?red:blue,X,.931,Z,.079,.079,.01)
 B(cream,X,.939,Z,.112,.008,.032,0,0,.53)
 }
 return part('Quầy kính',x,2.531,0,'f3998')
}
const c1=counter(1.498),c2=counter(2.5,true)
B(wood,-.219,.424,0,.539,.824,.862,.027)
B('#553220',-.014,.439,-.21,.945,.835,.456,.035)
for(let j=0;j<4;j++)B('#94522b',-.424+.116*j,.391,.438,.106,.669,.019)
for(let h of [.072,.463,.848]){
 D('#8e522f',.058,h,0,.438,.438,.094,30)
 B('#8e522f',-.207,h,0,.584,.092,.877,.031)
}
B('#deb267',.226,.223,.155,.256,.156,.261,.021)
B('#764320',0,.865,0,.927,.086,.776,.042)
const c3=part('Quầy góc',3.5,2.531,0,'f4008')
B('#513019',0,.257,0,.758,.53,.548,.076)
B('#372318',0,.259,.269,.719,.462,.068,.031)
B('#dfb571',-.066,.266,.303,.479,.367,.05,.023)
B('#57c3cc',-.066,.264,.334,.435,.33,.034,.016)
B('#7fb04c',-.066,.175,.356,.397,.098,.016)
for(let i=0;i<3;i++){
 let x=-.216+i*.144
 disc(i===1?red:green,x,.203,.368,.049)
 disc(cream,x,.207,.379,.025)
 disc(paper,x+.018,.339+i%2*.024,.361,.038)
}
for(let i=0;i<2;i++){
 disc('#d7ad63',.251,.366-.104*i,.313,.043)
 disc('#59452e',.251,.368-.104*i,.325,.023)
}
for(let i=0;i<5;i++)B('#e2c887',.243,.104+.021*i,.317,.127,.009,.017)
part('Ti vi hộp',3.529,2.522,.91,'f4616','Thiết bị',c3)
B('#8f4225',0,.017,0,.68,.035,.503,.012)
for(let s of [-1,1]){
 B(cream,.163*s,.051,0,.323,.045,.487,0,0,0)
 B(paper,.165*s,.087,0,.326,.022,.483,0,-.089*s)
 for(let k=0;k<5;k++)B(k===0?red:'#967766',.167*s,.117,-.166+k*.076,k===0?.111:.207,.007,.015)
}
rod(black,-.061,.138,-.158,.045,.151,.136,.017)
part('Sổ tay và bút',2.522,2.552,.919,'f5464','Trang trí',c2,.173)
D('#97532c',0,.068,0,.219,.204,.127,20);D(gold,0,.128,0,.211,.211,.021,20)
for(let i=0;i<3;i++)D(['#20934a','#59b453','#91cf62'][i],-.071,.211+i*.082,0,.026,.121-i*.021,.127,12)
B('#bbe7d2',.101,.239,.064,.127,.198,.134,.013);dot(ink,.085,.25,.136,.009);dot(ink,.131,.25,.136,.009)
part('Khay hương cây thông',1.313,2.525,.922,'','Trang trí',c1)
for(let j=0;j<2;j++){
 let z=j*.214-.121,h=.375-j*.149
 for(let s of [-1,1]){
 B(green,s*.288,h+.064,z,.044,.331,.067)
 const X=s*.136
 B(paper,X,h+.083,z,.231,.337,.053,.012)
 label(X,h+.214,z+.034,.177,red)
 disc(j?gold:green,X,h+.103,z+.041,.069)
 ring('#205e31',X,h-.006,z+.059,.08,.018)
 }
 B('#17582c',0,h-.104,z,.61,.051,.121)
}
for(let s of [-1,1]){
 rod('#164c27',s*.298,.04,.219,s*.298,.54,-.137,.021)
 B('#303526',.287*s,.053,0,.079,.068,.49)
}
shape(new T.TorusGeometry(.29,.027,7,24,PI),green,0,.555,-.137)
part('Kệ báo',.461,3.527,0,'f3994')
B('#19532f',0,.078,0,.688,.143,.598,.021)
for(let s of [-1,1]){
 for(let h of [.137,.361]){
 B('#256b3b',0,h,.275*s,.704,.072,.054,.012)
 B('#206739',.324*s,h,0,.057,.072,.6,.012)}
 for(let j of [-1,1]){
 B(green,.306*s,.236,.278*j,.064,.283,.044)
 const X=s*.149,Z=j*.131
 D('#dedfbb',X,.291,Z,.096,.094,.289,14)
 D('#bbd2be',X,.476,Z,.059,.093,.099,14)
 D('#194465',X,.546,Z,.066,.067,.063,12)
 }
 B('#418047',0,.233,.286*s,.515,.176,.031)
}
B('#fff0bc',-.092,.23,.317,.128,.091,.019)
part('Thùng đồ uống',3.541,3.531,0,'f4011')
B('#89612b',0,.127,0,.487,.234,.442,.041)
B('#ceb472',0,.066,0,.544,.073,.498,.026)
B('#e0c482',0,.249,0,.625,.078,.546,.021)
B('#58391e',0,.292,0,.491,.021,.431)
rod('#733917',-.074,.291,.015,.049,.607,0,.102,.076)
rod(wood,.053,.551,0,-.064,.874,0,.069,.047)
for(let i=0;i<8;i++){
 let t=i*2.399,x=.292*S(t),z=.229*C(t),h=.814+rand()*.321
 rod(wood,0,.59,0,x,h,z,.041,.019)
 for(let k=0;k<7;k++){
 let a=k*.898+t
 oval(choose(['#447d24','#64852a','#799432','#97ae47']),x+.099*S(a),h,z+.099*C(a),.056,.026,.149,0,a,.292,1)
 }
 if(i%3===0){
 ball('#f27a52',x,h-.139,z,.113,.126,.107)
 ball('#ffb265',x-.014,h-.162,z+.025,.096,.102,.09)
 }
}
part('Bonsai đào',1.466,3.554,0,'f4608','Cây xanh')
fs.writeFileSync('models/shop.glb',Buffer.from(await new GLTFExporter().parseAsync(root,{binary:true})))
console.log(root.children.length,fs.statSync('models/shop.glb').size)

