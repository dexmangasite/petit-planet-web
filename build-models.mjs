import fs from 'node:fs'
import {T,parts,reset,rand,shape,box,ball,tube,tau,co,si,wood,green,lime,gold,twig,leaves,bloom,cream,brown,pine,red,ring,route,relief} from './geometry.mjs'
function sunflower(x,y,z,r){
 for(let i=0;i<11;i++){
 const a=i*tau/11
 shape(new T.IcosahedronGeometry(1,1).scale(.26*r,.46*r,.13*r),i%2?'#ffc323':'#ffdb27',x+.6*r*si(a),y+.6*r*co(a),z,-a)
 }
 ball('#ba5014',x,y,z+.026,r*.62,r*.62,.042,2)
 ball('#e57b1c',x,y,z+.047,r*.46,r*.46,.035,1)
 for(let j=0;j<8;j++)ball('#ab491b',x+r*.31*si(j*tau/8),y+r*.31*co(j*tau/8),z+.079,.008,.008,.006,0)
}
function arch(){
 // Main proportions in front elevation, including stepped ends, decorative pegs and curved braces.
 for(const s of [-1,1]){
 const x=s*1.04+.008
 box('#a65133',x,1.09,0,.284,2.16,.3,.017)
 box('#c66a43',x,1.69,.002,.285,.89,.307,.015)
 box('#883b26',x,.078,0,.34,.156,.39,.015)
 box('#ae5834',x,.89,0,.314,.124,.36,.012)
 for(const y of [.89,1.71])ball('#874427',x,y,.182,.022)
 for(const j of [-1,1]){
 const a=x+j*s*(j>0?.227:.319),h=j===1?.478:.399
 tube('#633226',a,.103,-.08,.117,.108,.043)
 tube('#563024',a,.049,-.133,.064,.071,.098)
 tube('#eddbb9',a,h*.588,-.08,.117,.123,h*.755,10)
 tube('#964124',a,h-.021,-.08,.108,.117,.054)
 tube('#743725',a,h+.012,-.08,.085,.094,.037)
 box('#fff9dd',a,h*.56,.045,.102,h*.52,.018,.009)
 }
 }
 relief('#d87d49',[[-1.48,2.37],[-1.45,2.31],[-1.35,2.27],[-1.34,2.22],[-1.23,2.18],[-1.22,2.13],[1.22,2.13],[1.23,2.18],[1.34,2.22],[1.35,2.27],[1.45,2.31],[1.48,2.37]],0,0,-.15,.33,.015)
 box('#f4a260',0,2.37,.01,2.96,.06,.36,.017)
 for(const x of [-1.062,-.327,.369,1.089]){
 box('#b15c36',x,2.356,0,.242,.268,.84,.018)
 box('#e18b4d',x,2.429,.008,.241,.12,.843,.013)
 }
 const rib=[]
 for(let i=0;i<=24;i++)rib.push([.962*co(i*Math.PI/24),1.34+.692*si(i*Math.PI/24)**1.42])
 relief('#80402b',rib.concat(rib.slice().reverse().map(([x,y])=>[x*1.046,y+.098])),0,0,-.08,.18)
 route('#543322',rib.map(([x,y])=>[x,y,.03]),.025)
 for(let [x,y] of [[-.637,1.672],[-.4,1.833],[.023,1.921],[.422,1.831],[.649,1.673]]){
 tube('#513329',x,y+.088,.04,.026,.039,.086)
 ball('#fff2c4',x,y,.04,.092,.092,.091)
 }
 for(let [x,y,r] of [[-.982,1.873,.195],[-.594,2.065,.142],[-.938,1.519,.141],[-1.108,1.213,.106],[.659,2.048,.231],[1.01,1.84,.155],[1.056,1.203,.132]]){
 for(let a of [-1.18,.98,2.5])shape(new T.IcosahedronGeometry(1,1).scale(r*.34,r*.531,.043),'#5d8436',x+r*.85*si(a),y+r*.82*co(a),.223,-a)
 sunflower(x,y,.288,r)
 }
}
function soda(){
 // Revolved bottle, separate cap ribs and sculpted twin lenses.
 const lathe=(c,profile)=>shape(new T.LatheGeometry(profile.map(q=>new T.Vector2(...q)),36),c,0,0,0)
 lathe('#ffe3b4',[[0,0],[.146,0],[.224,.028],[.288,.087]])
 lathe('#de3041',[[.288,.087],[.332,.145],[.368,.243],[.38,.35],[.377,.467],[.352,.557],[.31,.614]])
 lathe('#fff0cd',[[.31,.614],[.242,.674],[.15,.72],[.13,.78],[0,.78]])
 tube('#488365',0,.868,0,.15,.15,.198,32)
 for(let j=0;j<22;j++)tube('#77a076',.148*si(j*tau/22),.876,.148*co(j*tau/22),.011,.012,.116,6)
 tube('#8db888',0,.969,0,.14,.151,.021,32)
 ring('#ffdc85',0,.752,0,.151,.024);ring('#4b865b',0,.797,0,.146,.017)
 box(cream,0,.613,.341,.765,.07,.063,.022)
 for(const s of [-1,1]){
 box(gold,.365*s,.554,.064,.064,.15,.122,.028)
 box(cream,.343*s,.586,.231,.043,.067,.32,.014)
 const x=.22*s
 ball('#ffdd7c',x,.617-.027*s,.344,.196,.192,.086,2)
 ball('#ffefaf',x,.617-.027*s,.387,.192,.189,.067,2)
 ball('#fa3f43',x,.614-.027*s,.421,.144,.129,.052,2)
 box('#ffe89b',x+s*.136,.751-.024*s,.37,.097,.244,.09,.018,-.19)
 for(const j of [-1,1])box('#fff3ab',x,.614+.035*j-.027*s,.478,.121,.057,.029,.014,s*j*.688)
 }
 // Rounded label and four tiny hand-lettered glyphs on the front.
 for(const [x,y,r] of [[-.095,.258,.064],[0,.248,.081],[.09,.267,.062],[.037,.349,.042],[-.144,.231,.022]])
 ball('#4cbba6',x,y,.367-x*x*1.3,r,r,.017,1)
 for(const [i,points] of [
 [[.8,.91],[.14,.96],[.02,.6],[.81,.39],[.75,.04],[0,.08]],
 [[0,.36],[.44,.77],[.92,.36],[.41,.03],[0,.36]],
 [[0,0],[0,1],[.8,.64],[.79,.23],[0,0]],
 [[0,0],[.44,1],[.9,0]]
 ].entries())route('#fff5bf',points.map(([u,v])=>{const x=(i-1.91+u*.77)*.056;return [x,.222+v*.079,.397-x*x*1.1]}),.009)
}


import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {heyuParts} from './housing.js'
const houseScene=(await new GLTFLoader().parseAsync(Uint8Array.from(fs.readFileSync('models/heyu.glb')).buffer,'')).scene
function specific(a){
 const k=a.key,w=a.dims[0]
 if(heyuParts[k]!==undefined){
 const raw=houseScene.children[0].children.find(m=>m.userData.code===heyuParts[k])
 if(raw){
 const g=raw.geometry.index?raw.geometry.toNonIndexed():raw.geometry.clone()
 parts.push(g);return true
 }
 }
 if(k==='f3661'){
 for(let i=-2;i<=2;i++)box(i%2?'#94542e':'#a96434',0,.418,.151*i,1.957,.089,.143,.009)
 for(let s of [-1,1]){
 box('#322d30',s*.815,.387,0,.184,.157,.852,.021)
 for(let j of [-1,1]){
 box('#393535',s*.807,.203,j*.295,.097,.394,.096,.02,.127*s)
 box('#272326',s*.818,.039,j*.319,.19,.074,.186,.018)
 }
 }
 return true
 }
 if(k==='f4154'){
 for(let i=0;i<8;i++){
 const b=tau*i/8
 for(let j=0;j<3;j++){
 const t=b+j*.3927,R=j===2?.835:.8
 box(j===2?'#c7bfb6':j===1?'#807e74':'#65655c',si(t)*R,.165+j*.312,co(t)*R,.688,.303,.246,.021,0,t)
 }
 }
 tube('#2c7974',0,.32,0,.725,.701,.069,16)
 box('#5b382b',0,.972,-.856,1.078,.598,.153,.064)
 for(let s of [-1,1])box('#6a453a',.262*s,1.329,-.855,.663,.123,.278,.014,-s*.261)
 return true
 }
 if(k==='f5380'||k==='f5383'||k==='f3876'){
 const bamboo=k==='f3876',c=bamboo?'#668026':'#254637',table=k==='f5380'
 const y=table?.808:.491
 if(!bamboo)tube(c,0,y,0,.44,.461,.089,24)
 else box(c,0,y,0,.769,.146,.737,.042)
 for(let s of [-1,1])for(let j of [-1,1]){
 route(c,[[.313*s,.029,.316*j],[.263*s,y*.7,.274*j],[.29*s,y,.25*j]],bamboo?.061:.042)
 }
 if(!table){
 route(c,[[-.347,.51,-.301],[-.383,.918,-.341],[-.24,1.256,-.365],[0,1.31,-.362],[.24,1.256,-.365],[.383,.918,-.341],[.347,.51,-.301]],.059)
 for(let s of [-1,1]){
 if(bamboo)route(c,[[.37*s,.5,.327],[.39*s,.782,.224],[.387*s,.816,-.267]],.052)
 route(c,[[0,.608,-.331],[.18*s,.947,-.355],[0,1.239,-.377]],.026)
 twig(.034*s,.89,-.338,.29*s,1.15,-.338,.032,c)
 }
 if(bamboo)box('#bccc70',0,.582,0,.609,.061,.614,.033)
 }else ring('#97aa7b',0,y+.052,0,.384,.015)
 return true
 }
 if(k==='f4839'){
 const outline=[]
 for(let i=0;i<=36;i++){let t=2.28-i*4.63/36;outline.push([co(t)*.813,si(t)*.841])}
 for(let i=0;i<=32;i++){let t=-1.87+i*3.75/32;outline.push([co(t)*.648-.372,si(t)*.671])}
 relief('#ffd637',outline,0,.891,-.244,.498,.035)
 ball('#20746b',-.176,.23,.025,.462,.155,.339)
 box('#9aba6d',-.146,.342,.026,.57,.062,.432,.022)
 return true
 }
 if(k==='f5160'){
 tube(brown,0,.064,0,.186,.221,.085)
 tube(wood,0,.616,0,.035,.045,1.116)
 tube('#254c24',0,1.16,0,.053,.527,.221,18)
 for(let j=0;j<18;j++)ball('#224224',.474*si(j*tau/18),1.043,.474*co(j*tau/18),.09,.081,.092,0)
 ball(gold,0,1.291,0,.027);return true
 }
 if(k==='f3460'){
 for(let s of [-1,1]){
 const x=s*1.39
 for(let [r,h,y] of [[.144,.092,.046],[.105,.44,.301],[.118,.065,.547],[.063,1.477,1.27]])tube('#30635e',x,y,0,r,r,h,10)
 ball('#498878',x,2.041,0,.097)
 ring('#cfab63',x,1.94,0,.063,.015)
 }
 for(let j=0;j<2;j++)route('#69544b',Array.from({length:11},(_,i)=>{const x=(i-5)*.276;return [x,1.455+j*.26+(.24-j*.14)*x*x,0]}),.016)
 for(let i=-2;i<=2;i++){
 const x=i*.434,y=1.455+.24*x*x,r=i?.109:.215,pts=[]
 for(let j=0;j<10;j++)pts.push([si(j*.628)*(j%2?.51:1)*r,co(j*.628)*(j%2?.51:1)*r])
 relief('#fff2af',pts,x,y-.135,-.031,.062,.011)
 tube(wood,x,y-.042,0,.013,.013,.102)
 }
 return true
 }
 if(a.id.startsWith('music-tile')||k==='f5315'||k==='f5450'){
 const music=a.id.startsWith('music-tile'),c=music?['#67c6b2','#9ea7ed','#fa8180','#f1a15d','#c18de0','#69bbd2','#f1c14b','#ff7f9d'][+k.slice(1)-5498]:k==='f5315'?'#7faeb3':'#d6aa69'
 box(cream,0,.028,0,.993,.054,.993)
 box(c,0,.06,0,.925,.025,.925)
 box('#f9f1df',0,.079,0,.826,.018,.826)
 for(let i=0;i<(music?10:4);i++){
 const t=i*tau/(music?10:4)
 shape(new T.IcosahedronGeometry(1,1).scale(.093,.016,.194),i%2?new T.Color(c).multiplyScalar(.72):c,.182*si(t),.095,.182*co(t),0,t)
 }
 if(music){tube(c,0,.102,0,.164,.165,.038,18);ball(cream,-.06,.13,.016,.052,.01,.039);box(cream,-.022,.132,-.057,.026,.016,.143)}
 return true
 }
 if(k==='f4172'){
 ball('#44789b',0,.255,0,.467,.29,.464)
 tube('#19556c',0,.503,0,.306,.321,.011)
 ring('#90d8cc',0,.485,0,.321,.027)
 for(let i=-1;i<=1;i++){
 const y=i===0?1.265:.956
 twig(0,.487,0,i*.221,y,0,.017,green)
 if(i)ball('#75a636',.209*i,y,0,.227,.046,.19)
 else ball('#efa6b0',0,1.273,0,.07,.152,.071)
 }
 return true
 }
 if(['f4744','f4255','f4798'].includes(k)){
 if(k==='f4798'){
 box('#35703f',0,.338,0,.979,.638,.596,.069)
 for(let j=0;j<22;j++)ball(j%3?'#549630':'#79ab3f',si(j*2.4)*.35,.532+.094*co(j),co(j*2.4)*.192,.148,.139,.14,0)
 }else{
 const col=k==='f4744'?'#56362c':'#c98c44'
 for(let j of [-1,1])box(col,j*.423,.436,0,.121,.872,.137,.013)
 for(let j of [.214,.669])box(col,0,j,.022,.997,.126,.113,.016)
 if(k==='f4255')for(let j=-2;j<=2;j++){twig(0,.124,.089,.133*j,.786,.089,.014,gold);ball(gold,.133*j,.698,.091,.04,.148,.039,0)}
 }
 return true
 }
 if(['f5042','f5040','f4140','f5305'].includes(k)){
 const bridge=k==='f5042',stone=k==='f5305',c=stone?'#4fc9db':k==='f4140'?'#b56737':'#cb9754'
 for(let i=0;i<12;i++){
 const h=bridge?.168:(i+1)*.09,z=(i-5.5)/3
 box(i%2?c:new T.Color(c).multiplyScalar(.89),0,bridge?.114:h*.5,z,w,bridge?.102:h,.324,.011)
 for(let j of [-1,1])box(stone?'#e2f7fb':'#775136',j*(w*.5-.053),h+.009,z,.087,.029,.319)
 }
 if(bridge)for(let s of [-1,1])box(brown,.398*s,.044,0,.116,.086,3.959)
 return true
 }
 return false
}

function decor(a){
 const k=a.key
 if(k==='f3848'){arch();return}
 if(k==='f4674'){soda();return}
 if(k==='f3973'||/scarecrow/i.test(a.en)){
 const cloth=k==='f3973'?'#497e87':'#de8546'
 tube(wood,0,.785,0,.049,.077,1.57)
 box(brown,0,1.18,0,.978,.06,.069)
 tube(cloth,0,.987,0,.162,.245,.517,8)
 for(const s of [-1,1]){
 box(cloth,.292*s,1.16,0,.3,.193,.18,.035,-.149*s)
 ball('#372525',.079*s,1.45,.192,.023)
 for(let j=-1;j<=1;j++)twig(.4*s,1.125,0,.483*s,1.11+j*.045,0,.017,'#eeca6b')
 }
 ball('#edc480',0,1.453,0,.221,.212,.203,2)
 ring('#d45431',0,1.268,0,.156,.052)
 tube('#e8ac4b',0,1.603,0,.354,.368,.04)
 tube('#e8ac4b',0,1.708,0,.115,.221,.19)
 tube(brown,0,1.647,0,.191,.205,.046)
 ball('#da5e27',0,1.415,.215,.034)
 sunflower(.161,1.67,.127,.089);return
 }
 if(k==='f5113'){
 box(red,0,1,0,1.358,1.96,.757,.088)
 box('#732c29',0,.093,0,1.397,.15,.77,.027)
 box('#ffecbc',0,1.382,.381,1.24,.93,.061,.023)
 box('#b3dada',0,1.386,.413,1.147,.824,.033)
 for(let j=0;j<3;j++){
 for(let i=0;i<7;i++){
 const x=(i-3)*.153,y=1.106+j*.274
 tube(['#df3037','#46948e','#eea139','#476699'][(i+2*j)%4],x,y,.459,.053,.053,.171)
 tube(cream,x,y+.09,.459,.046,.048,.015)
 }
 box(cream,0,1.003+j*.274,.451,1.13,.043,.125)
 }
 box('#3c3940',0,.32,.383,.886,.26,.055,.022)
 box('#3c3940',.393,.727,.394,.317,.165,.052)
 box('#92e7c8',.398,.737,.428,.207,.056,.028)
 for(let i=0;i<4;i++)ball(cream,-.452+.17*i,.715,.407,.041)
 return
 }
 if(['f5373','f5107','f4612','f5232'].includes(k)){
 const sign=k==='f5232',mail=k==='f5373'||k==='f5107',c=sign?wood:k==='f5107'?red:'#2c547e'
 box(c,0,.08,0,.84,.121,.436,.03)
 if(mail){
 tube(c,0,.568,0,.085,.121,1)
 box(c,0,1.244,0,.756,.766,.54,.088)
 box('#182531',0,1.38,.267,.503,.089,.042)
 box(cream,0,1.122,.277,.333,.213,.023)
 for(const s of [-1,1])box(c,.078*s,1.173,.294,.179,.014,.015,0,s*.53)
 }else{
 box(c,0,.819,0,.771,1.57,.163,.047)
 box('#fff5d9',0,.89,.09,.655,1.24,.044)
 if(sign){sunflower(0,1.2,.144,.2)}
 for(let i=0;i<(sign?3:7);i++)box([red,gold,'#469677','#5d91c4'][i%4],0,.499+i*.137,.124,.589,.086,.032)
 }
 return
 }
 if(['f4275','f4279','f4011','f4160'].includes(k)){
 const cart=k==='f4275',drink=k==='f4011',w=cart?1.51:.86,y=cart?.43:.052
 if(k==='f4160'){
 tube(wood,0,.302,0,.369,.29,.596)
 for(let h of [.12,.491])ring('#5f564a',0,h,0,.299+h*.132,.023)
 tube('#5c3d24',0,.6,0,.32,.32,.012);return
 }
 box(wood,0,y,0,w,.091,.679)
 for(let s of [-1,1]){
 for(let j=0;j<2;j++){
 box(drink?pine:wood,0,y+.104+j*.173,s*.347,w,.128,.059)
 box(drink?pine:brown,s*(w/2-.03),y+.104+j*.173,0,.06,.128,.676)
 }
 if(cart){ring(brown,-.33,.266,.39*s,.222,.038,true);ball(gold,-.33,.268,.4*s,.061);for(let j=0;j<4;j++)box(wood,-.33,.266,.391*s,.448,.033,.036,0,j*.785)}
 }
 if(cart)for(let j of [-1,1])box(wood,.762,y,.25*j,.69,.063,.065,0,.239)
 for(let i=0;i<(cart?6:3);i++)for(let j=0;j<2;j++){
 const x=(i-(cart?2.5:1))*.241,z=(j-.5)*.285
 if(drink){
 tube('#d2e6cf',x,y+.254,z,.089,.11,.432);tube('#4578a1',x,y+.505,z,.063,.065,.087)
 }else{
 ball([red,'#ef9728','#9bc650'][(i+j)%3],x,y+.282,z,.136,.143,.14)
 leaves(x,y+.381,z,4,.19)
 }
 }
 return
 }
 return false
}

function understory(a){
 const k=a.key
 if(k==='wildgrass'||k==='agave-plant'){for(let i=0;i<3;i++)leaves(0,0,0,12-i*3,1-i*.12,i?'#83bf39':k==='agave-plant'?'#278c73':green,1.2-i*.4);return}
 if(k.includes('mushroom')){
 const thin=k.startsWith('enoki'),flat=k.startsWith('oyster')
 for(let i=0;i<(thin?12:5);i++){
 let t=i*2.4,x=.088*Math.sqrt(i)*si(t),z=.088*Math.sqrt(i)*co(t),h=(thin?.544:.335)-.016*i+rand()*.087,r=thin?.066:flat?.19:.14
 tube('#ffe7b0',x,h*.5,z,r*.34,r*.5,h,7);ball(thin?'#fff3da':flat?'#dca67e':'#a65936',x,h,z,r,thin?.053:flat?.066:.124,r)
 if(!thin)for(let j=0;j<3;j++)ball('#fff2c7',x+.065*si(j*2),h+(flat?.059:.108),z+.054*co(j*2),.022,.012,.022,0)
 }return}
 if(a.group==='Bụi'){
 if(k==='bird-of-paradise-bush'){
 leaves(0,0,0,10,1.1,'#2e9358');for(let i=-1;i<=1;i++){
 let h=i?.61:.84;twig(0,0,0,i*.23,h,0,.023,green)
 for(let j=0;j<4;j++)shape(new T.OctahedronGeometry(1).scale(.06,.19,.056),j==3?'#544ac6':'#ff9b1c',i*.23+j*.035,h+.06,0,-.43*j)
 }return}
 for(let i=0;i<9;i++){
 let t=2.4*i,x=.089*Math.sqrt(i)*si(t),z=.089*Math.sqrt(i)*co(t),y=.48-.034*i
 twig(0,0,0,x,y,z,.04)
 ball(i<4?'#89c745':'#50a23a',x,y,z,.217,.222,.217)
 if(k==='heavenly-bamboo-shrub'){for(let j=0;j<4;j++)ball('#f74124',x+.052*si(j*2),y+.11+.043*co(j*2),z+.146,.053,.053,.053,0)}
 else if(k!=='shrub')bloom(x,y+.162,z+.101,.104,k==='gardenia-bush'?'#fffdf1':k==='azalea-bush'?'#fb659a':'#ee3855',5,gold,.77,2)
 }return}
 if(k==='bamboo'){
 for(let i=-1;i<=1;i++)for(let j=0;j<(i?5:7);j++){
 let x=i*.36,z=i*i*.23
 tube('#83b738',x,.22+j*.44,z,.089,.097,.44,8);tube('#46783e',x,j*.44,z,.105,.105,.06,8)
 if(j>1)leaves(x,j*.44,z,5,.94,green,.86)
 }return}
 if(k==='cactus'){
 for(let i=-1;i<=1;i++){
 let h=i===0?2.1:i===1?1.3:1.61,x=i*.56,y=i?.69:0
 if(i)twig(0,.57,0,x,.86,0,.22,'#338356')
 tube('#57a54f',x,(h+y)/2,0,.184,.216,h-y,10);ball('#66b954',x,h,0,.184,.22,.184)
 for(let j=0;j<9;j++)tube('#89ca59',x+.181*si(j*.698),(h+y)/2,.181*co(j*.698),.023,.038,h-y,6)
 bloom(x,h+.208,0,.16,'#fb4d84')
 }return}
}
const palette=['fffcf0 a35fdb ffda43 b7395e ff7430 ffbba3 ff8e70 ff72ab','f885b1 a356bd 669dfb b12156 ffe588 955cc9 343369 d0b6f5','fffaf0 ad60dc 417aff ffa597 8caeff 83d4ff 43324d','ff9132 fff8e8 f33d35 ffb38f ffe484 8bc5ff bdf1ff','fffbee 60b1fe ffdd44 8cc1fe ffa8cf ff9593 595cb9','ff7f24 ea3733 ffc024 ffb693 ffe738 ddd94f ffe1b7','ff9136 599bec ffd33c ffe590 ffb3ce ffa883 883a9c','fff7e1 f93947 8b4dcd f58c7b bc97e8 9dc5ff','fffaf1 65bdee ffdf38 ffac0f c49cec 432e46','fffcee 5cbdff ffd83a ffb9cc 39d7cb 9b62e2','fffbe6 f85252 ab6edb ffb68b eb849b f86048','ff752e fffcec ff453b ffb593 ffe499 41d5d4','e43f2b 9dd833 ffd21e ffe697 ff8b1d ffb9cf','fc799a 578aff 65cdcb ffe68a b486ee 412638']
function flowers(a){
 let k=+a.ref.slice(1)-5847,c='#'+palette[k].split(' ')[a.var],h=[.31,.84,.85,.36,.63,.78,.515,.4,.76,.49,.71,.68,1.05,.61][k]
 let n=[6,5,5,9,5,5,10,5,6,10,9,6,14,7][k],layers=[2,1,1,1,1,2,3,1,1,1,3,1,1,3][k]
 leaves(0,0,0,8,.81,green,k===5?.46:1.1)
 for(let i=-1;i<=1;i++){
 let x=i*.218,z=i*i*.142,y=i?h*(.746+i*.06):h
 twig(0,0,0,x,y,z,.026,green)
 leaves(x*.54,y*.46,z*.54,3,.45,'#399049',1.27)
 if(k===1||k===2)for(let j=0;j<7;j++)bloom(x+.084*si(j*2.4),y+(k===1?j*.052:.075*co(j*3)),z+.079*co(j*2.4),.09,c,5)
 else if(k===4){tube(c,x,y,z,.076,.145,.185,7);bloom(x,y-.067,z+.056,.117,c,5,gold,-.68)}
 else bloom(x,y,z,(i?.156:.217)*(k===12?1.31:1),c,n,k===12?'#783c23':k===13?c:gold,i?.87:.51,layers)
 }
}

function tree(a){
 const k=a.key,ba=k==='baobab-tree',fir=k==='fir',fan=k==='welcoming-pine'||k==='dragon-blood-tree',bamboo=k==='bamboo'
 if(k==='cactus'){understory(a);return}
 const bark=bamboo?'#84a534':ba?'#a86e3b':k==='dragon-blood-tree'?'#837c5a':'#73402a'
 if(bamboo)for(let i=0;i<7;i++){
 tube(i%2?'#819830':'#9eb349',0,i*.292+.145,0,.21-i*.007,.222-i*.007,.296)
 tube('#5c741e',0,i*.292+.017,0,.236-i*.007,.23-i*.007,.038)
 }
 else{
 tube(bark,0,.85,0,ba?.326:fan?.196:.137,ba?.488:.245,1.7,10)
 for(let i=0;i<7;i++)twig(0,.5,0,.381*si(i*.897),.059,.382*co(i*.897),.14,bark)
 }
 const palette=({'ginkgo':['#a96612','#d99215','#ecb41f','#ffda45'],'plum-tree':['#173f20','#195424','#286623','#347932'],fir:['#113c32','#125342','#1b644d','#257654'],'welcoming-pine':['#194523','#285c1a','#3f7a19','#71a51e'],'taffean-flower-tree':['#22561e','#3d761f','#4b8f22','#76a425'],bamboo:['#33621b','#558522','#83a22a','#93c039']})[k]||['#134722','#1b6027','#287e31','#439132']
 const fruit={'apple-tree':'#e33627','mango-tree':'#ffb62a','plum-tree':'#922047','avocado-tree':'#729526'}[k]
 const flat=fan||ba||bamboo
 const count=fir?5:flat?12:14
 for(let i=0;i<count;i++){
 let t=i*2.4,r=flat?.414:.49,d=fir?0:(flat?.23:.167)*Math.sqrt(i)
 let x=d*si(t),z=d*co(t),h=fir?3.31-i*.465:flat?(bamboo?2.26:2.68)-i*(fan?.071:.042):2.52-.079*i
 if(!fir)twig(0,Math.min(h*.69,1.63),0,x,h,z,.101,bark)
 if(fir)r=.242+i*.165
 const c=palette[Math.max(0,3-Math.floor(i*3.8/count))]
 if(fir)tube(c,0,h,0,.047,r,1.13,11)
 else ball(c,x,h,z,r,flat?.279:.46,r)
 // Overlapping wreaths of folded leaves give each canopy its own silhouette.
 for(let j=0;j<(fir?25:14);j++){
 const b=j*2.4+t,y=(j%4)/4,dist=r*(.91-y*y*.55),px=x+dist*si(b),pz=z+dist*co(b)
 const py=h+(flat?.32:.51)*y-(fir?.44:.06)
 const g=new T.IcosahedronGeometry(1,0).scale(fir?.135:.142,flat?.226:.181,.073)
 shape(g,palette[Math.min(3,Math.max(0,Math.floor((h-1.45)*1.74+y+(j%3-1)*.52)))],px,py,pz,0,b,-.58-y*.93)
 }
 if(i>1&&(fruit||k.includes('flower-tree'))){
 for(let j=0;j<(fruit?1:2);j++){
 let b=t+j*.82,X=x+r*.97*si(b),Z=z+r*.97*co(b),Y=h-.02+j*.175
 if(fruit){ball(fruit,X,Y,Z,.093,k==='apple-tree'?.093:.122,.087);twig(X,Y+.09,Z,X+.017,Y+.157,Z,.013);ball('#72a53c',X+.041,Y+.125,Z,.058,.029,.032,0)}
 else bloom(X,Y+.067,Z,.114,k==='hexian-flower-tree'?'#ffafd0':'#ffcf3e',5,'#ef8837',.73)
 }
 }
 }
}
function harvest(a){
 const k=a.ref,v=a.var
 let color=({p453:'fff1d6',p424:'f9ca48',p454:'ffd982',p455:'ec3471',p465:'e52b1d',p466:'439339',p456:'ffbd20',p457:'abcb4b',p458:'ed3825',p459:'8e476b',p460:'ff7e16',p461:'633589',p462:'ef2340',p464:'5452a9',p452:'d49c5d',p451:'72b633',p463:'f1a02b'})[k]
 const colors=['9bd42c','46cad4','9963e3','eee398','ff809d','6fd3ef','4bbcf6','bd95ee','a4e1e2','ffbf21','ffa017','81eca9']
 const mix=colors[['Xuân Xanh','Hồ Xanh','Tím Sen','Vàng Khói','Hồng Đào','Mây Xanh','Thiên Thanh','Cầu Vồng','Sương Xanh','Vàng Óng','Ánh Dương','Xanh Ngọc'].indexOf(a.vi.split(' ').slice(-2).join(' '))]
 const c='#'+(mix||color),hi=new T.Color(c).lerp(new T.Color('#fffaac'),.23),lo=new T.Color(c).multiplyScalar(.57)
 const giant=v>=4,odd=v===2
 const stem=giant?lo:'#4f972e'
 if(['p424','p454'].includes(k)){
 for(let j=0;j<(giant?5:10);j++){
 const x=si(j*2.4)*Math.sqrt(j)*.083,z=co(j*2.4)*Math.sqrt(j)*.083,h=.52+.252*rand(),b=(k==='p454'?.273:.082)*si(j+1)
 twig(x,.03,z,x+b,h,z,.021,stem)
 for(let n=0;n<9;n++)ball(n%2?hi:c,x+b+(n%2?1:-1)*.038+b*n*.097,h+n*.042,z,.045,.078,.049,0)
 }
 leaves(0,0,0,9,1,stem,.43);return
 }
 function fruit(x,y,z,r){
 const e=k==='p461',slender=k==='p465'||k==='p466',straw=k==='p462'
 if(straw||k==='p465'){
 shape(new T.LatheGeometry([[0,-1.12],[.31,-.86],[.79,.018],[.84,.44],[.66,.73],[0,.83]].map(([a,b])=>new T.Vector2(a*r,b*r*(slender?1.72:1))),12),c,x,y,z)
 if(straw)for(let n=0;n<20;n++){const u=n/20,h=.5-u*1.23,R=r*(.838-.44*u*u);ball('#ffe595',x+si(n*2.4)*R,y+h*r,z+co(n*2.4)*R,r*.054,r*.081,r*.061,0)}
 }else{
 ball(c,x,y,z,r,(e||slender?1.6:.92)*r,r,giant?2:1)
 if(k==='p464')ring(lo,x,y+.85*r,z,.26*r,r*.072)
 if(slender)for(let n=0;n<10;n++)ball(hi,x+r*.91*si(n*2.4),y+r*co(n*1.44),z+r*.91*co(n*2.4),r*.09)
 }
 if(k!=='p464')leaves(x,y+r*(e||k==='p466'?1.46:slender?1.24:.775),z,5,r*1.54,stem,1.81)
 }
 if(k==='p456'){
 let h=giant?.144:1.06
 if(!giant){twig(0,0,0,0,1.42,0,.039,green);leaves(0,.1,0,8,1.14,green,.59);leaves(0,.52,0,6,.91,green,.99)}
 for(let j=0;j<(giant?1:2);j++){
 const x=giant?0:(j?-.156:.15),s=giant?2.3:1,y=giant?.05:.41+.217*j
 for(let n=0;n<8;n++)for(let m=0;m<8;m++)ball(n%3===1?hi:c,x+.068*s*si(m*.785),y+.046*s*n,.068*s*co(m*.785),.036*s,.032*s,.036*s,0)
 leaves(x,y-.063*s,0,5,.392*s,stem,.33)
 }
 if(!giant)for(let i=-1;i<=1;i++)twig(0,1.36,0,i*.092,1.62-.058*Math.abs(i),0,.016,'#d69938')
 return
 }
 if(['p453','p460','p452'].includes(k)){
 for(let i=0;i<(giant?1:3);i++){
 const x=giant?0:si(i*2.094)*.237,z=giant?0:co(i*2.094)*.237,r=giant?.374:.158
 if(k==='p460')tube(c,x,1.46*r,z,r,.072*r,2.89*r,12)
 else if(k==='p453')for(let j=0;j<7;j++)ball(j%2?c:hi,x+.49*r*si(j*.896),r,z+.49*r*co(j*.896),.558*r,.846*r,.551*r)
 else {ball(c,x,r,z,1.1*r,.849*r,r);for(let j=0;j<7;j++)ball(lo,x+.934*r*si(j*2.4),r*(1+.38*co(j*1.13)),z+.898*r*co(j*2.4),r*.09,r*.07,r*.068,0)}
 if(k!=='p452')leaves(x,k==='p460'?2.71*r:1.53*r,z,7,(giant?1.38:3)*r,stem,.39)
 }
 return
 }
 if(k==='p451'||k==='p457'||k==='p463'||k==='p455'){
 if(!giant)leaves(0,0,0,9,1.04,green,1.29)
 ball(c,0,.383,0,.34,k==='p463'?.435:.351,.34,2)
 if(k==='p451')for(let i=0;i<20;i++){
 let b=2.4*i,t=.31*i/20
 shape(new T.IcosahedronGeometry(1,1).scale(.221,.237,.079),i%3===0?hi:c,(.34-t*.64)*si(b),.247+t*1.33,(.34-t*.64)*co(b),0,b,.29-i*.073)
 }
 if(k==='p457')for(let i=0;i<10;i++)shape(new T.IcosahedronGeometry(1,1).scale(.016,.311,.092),hi,.27*si(i*.628),.4,.27*co(i*.628),0,i*.628)
 if(k==='p463'||k==='p455'){
 for(let j=0;j<7;j++)for(let i=0;i<9;i++){
 const t=i*tau/9+j*.34,R=.318*Math.sqrt(1-((j-3)*.249)**2)
 shape(new T.IcosahedronGeometry(1,0).scale(.077,k==='p455'?.14:.083,.062),k==='p455'?lime:hi,R*si(t),.399+.103*(j-3),R*co(t),0,t,.433)
 }
 leaves(0,.72,0,10,.85,stem,.39)
 }
 return
 }
 if(giant){fruit(0,.55,0,.369);if(odd)fruit(.262,.368,.14,.164);return}
 const h=k==='p462'?.397:k==='p464'?.643:1.087
 twig(0,0,0,0,h,0,.037,green)
 leaves(0,0,0,8,.845,green,.92)
 for(let i=0;i<(v===0?3:v===3?7:5);i++){
 const b=i*2.4,x=.222*si(b),y=h-.051*i,z=.222*co(b),r=k==='p464'?.071:k==='p466'?.082:.121
 twig(0,y-.135,0,x,y+.125,z,.02,green);leaves(x*.71,y+.07,z*.71,4,.424,green,1.16)
 fruit(x,y,z,odd&&i===1?r*1.47:r)
 }
}
function nature(a){
 if(a.group==='Cây'&&a.key!=='cactus'){tree(a);return {parts,type:'bot',ratio:.968}}
 if(a.group==='Cây trồng'||a.group==='Vua'){
 harvest(a)
 return {parts,type:'bot',ratio:[.615,.811,.864,.962][a.var]||.892}
 }
 if(a.group==='Bụi'||a.group==='Cỏ và nấm'||a.key==='cactus'){
 understory(a)
 if(a.group==='Bụi'&&!/agave|bird-of/.test(a.key))for(let j=0;j<32;j++){
 const theta=2.4*j,R=.403*Math.sqrt(1-(j/32)**2)
 shape(new T.IcosahedronGeometry(1,0).scale(.078,.127,.035),j%3?'#659d2a':'#99bc47',R*si(theta),.211+.434*j/32,R*co(theta),0,theta,-.615)
 }
 return {parts,type:'bot',ratio:.923}
 }
 if(a.group==='Hoa'){
 flowers(a)
 return {parts,type:'bot',ratio:.827}
 }
 return null
}


function furnish(a){
 if(a.level==='hand'&&!a.revision)return false
 let [w,d]=a.dims,t=a.mtype,id=a.en.toLowerCase(),k=a.key
 const check=re=>re.test(id),c=check(/pink|peach|floral|blossom/)?'#f08298':check(/lavender/)?'#b79cdb':check(/mint|green|leaf/)?'#6fc493':check(/orange/)?'#f28c29':check(/sky|blue/)?'#749ed3':check(/bamboo/)?'#819a32':check(/ink-gray|black/)?'#424351':check(/winter|snow|white/)?'#f6ecda':check(/red|cherry/)?'#ca4344':check(/sunflower|grain|maize|daisy/)?'#faba48':a.colors?.[0]||'#ae7551'
 const frame=check(/iron|laneway/)?'#355353':check(/bamboo/)?'#737e27':check(/stone|marble/)?'#bbac94':check(/peach|mahogany/)?'#773725':wood
 function vase(pot){
 const col=k==='f3844'?'#ad4320':'#ab6a38'
 shape(new T.LatheGeometry([[0,0],[.22,0],[.25,.04],[.25,.12],[.38,.68],[.38,.87],[.23,1.07],[.24,1.14],[.17,1.14],[.15,1],[0,.95]].map(q=>new T.Vector2(...q)),28),col,0,0,0)
 for(let h of [.12,.19,.93,1.12])ring(h===.19||h===1.12?'#64813b':'#ffbd51',0,h,0,h<.2?.26:h===.93?.339:.237,.024)
 if(k==='f3844')for(let s of [-1,1])ring(brown,.356*s,.858,0,.099,.034,true)
 sunflower(0,.57,.361,.196)
 }
 if(k==='f3844'||k==='f3846'){vase();return true}
 if(k==='f3854'||k==='f3851'){
 const fireplace=k==='f3854',r=w*.416,H=fireplace?1.65:1.46
 box('#f3cd98',0,H*.5,-.21,w*.9,H,.371,.05)
 ball('#eac38b',0,H,-.21,r,r,.198,2)
 for(let j=0;j<13;j++){const b=(j-6)*.222;box('#c7663d',r*.786*si(b),H+r*.786*co(b),-.01,.156*w,.106*w,.126,.009,-b)}
 box('#a34c30',0,.436,0,w,.14,d,.021)
 if(fireplace){
 for(let s of [-1,1])for(let j=0;j<4;j++)for(let i=0;i<2;i++)box((i+j)%2?'#c95733':'#ae4429',s*(.572+i*.24),.118+j*.227,.03,.23,.213,.797,.01)
 box('#652f21',0,.526,.044,.96,1.018,.16)
 for(let j=0;j<5;j++)tube('#fb7131',.159*(j-2),.244,.295,.01,.112,.536-.072*Math.abs(j-2),9)
 box(wood,0,1.025,0,w,.136,d,.04);sunflower(0,1.658,.128,.271)
 }else{
 tube('#ce8962',0,.5,.14,.464,.281,.41);tube('#6cd4e2',0,.715,.14,.414,.408,.023)
 sunflower(0,1.396,.102,.207);route('#4cbfcf',[[0,1.136,.04],[0,1.09,.263],[0,.705,.348]],.025)
 }
 return true
 }
 if(k==='f3849'){
 const R=w*.452
 for(let i=0;i<8;i++){
 const b=tau*i/8
 for(let j=0;j<3;j++)box(j===2?'#ceb693':'#ae8668',si(b)*R*.84,(.173+j*.319)*R,co(b)*R*.84,.657*R,.307*R,.265*R,.017,0,b)
 }
 tube('#329dab',0,.59*R,0,.738*R,.738*R,.115,12)
 for(let s of [-1,1]){
 box(wood,.815*R*s,1.55*R,0,.149*R,2.083*R,.164*R)
 box('#a95429',s*.501*R,2.685*R,0,1.327*R,.142*R,1.666*R,.019,-s*.495)
 }
 box(brown,0,1.956*R,0,1.91*R,.114*R,.116*R)
 tube(brown,0,1.676*R,0,.016,.016,.56*R)
 tube(wood,0,1.246*R,0,.326*R,.238*R,.503*R)
 if(k==='f3849')sunflower(0,.518*R,R,.224*R)
 return true
 }
 if(k==='f3867'){
 tube(brown,0,.077,0,.214,.297,.14);tube(wood,0,.97,0,.032,.051,1.89)
 tube('#b55228',0,1.884,0,.05,.498,.267,12)
 for(let j=0;j<12;j++)tube(gold,si(j*.524)*.478,1.708,co(j*.524)*.478,.021,.04,.149,7)
 return true
 }
 if(k==='f3858'){
 box('#c08258',0,.139,0,w,.27,d,.08);box('#51cedc',0,.281,0,w*.925,.045,d*.9)
 for(let j of [-1,1]){
 for(let i=0;i<7;i++)box('#e6b592',(i-3)*w/7,.337,j*d*.454,w/7-.012,.159,.197,.016)
 for(let i=0;i<5;i++)box('#f1c795',j*w*.464,.337,(i-2)*.312,.174,.159,.302,.01)
 }
 return true
 }
 if(k==='f3856'){
 tube(brown,0,.089,0,.622,.722,.161)
 route(wood,[[0,.121,-.551],[0,1.6,-.483],[0,2.166,-.318],[0,2.217,.036]],.071)
 tube(brown,0,2.037,0,.023,.023,.373)
 for(let i=-4;i<=4;i++)route('#b36a31',[[0,1.914,0],[i*.13,1.6,-.32],[i*.143,.876,-.351],[0,.454,0]],.038)
 ball('#efa545',0,.585,0,.697,.141,.551);sunflower(0,.984,-.216,.183)
 return true
 }
 if(k==='f3865'){
 for(let s of [-1,1]){
 box(wood,s*.405,.327,0,.09,.156,1.935)
 for(let j of [-1,1])box(brown,s*.407,.167,j*.72,.104,.324,.117)
 }
 box('#f5ad51',0,.443,.24,.961,.163,1.39,.044)
 box('#fad074',0,.732,-.65,.96,.179,.954,.044,0,0,.72)
 sunflower(0,.735,-.482,.196)
 return true
 }
 if(t==='Đèn Đường'&&!check(/floodlight|pagoda/)){
 tube(frame,0,.114,0,.172,.263,.226);tube(frame,0,1.084,0,.053,.095,1.942)
 for(let h of [.25,1.856,2.004])tube(gold,0,h,0,.106,.124,.061)
 if(check(/star/)){
 const pts=[];for(let i=0;i<10;i++){const b=i*Math.PI/5,r=i%2?.207:.423;pts.push([si(b)*r,co(b)*r])}
 relief('#ffe275',pts,0,2.328,-.084,.16,.028)
 }else{
 ball('#ffecae',0,2.27,0,.286,.334,.286,2)
 for(let j=0;j<4;j++)shape(new T.TorusGeometry(.316,.019,5,20),frame,0,2.27,0,0,j*Math.PI/4)
 tube(frame,0,2.592,0,.084,.26,.103)
 ball(gold,0,2.703,0,.086)
 }
 return true
 }
 if(t==='Chậu Cây'&&!check(/waggle|wobble|wiggle|cactus|cacti|sycee|lotus|plum miniature|tree|basket|monstera/)){
 const tray=check(/box/),two=check(/two-tone|toned/),rose=check(/rose|dahlia|protea/),lily=check(/lily|lilies|amary|canna/),sun=check(/sunflower/)
 const pot=check(/lily|lilies|winter|stock/)?'#d0e6db':check(/black/)?'#334749':'#bb693e'
 if(tray){box(wood,0,.164,0,w*.954,.287,d*.583,.03);box(brown,0,.312,0,w*.894,.036,d*.517)}
 else{
 tube(pot,0,.212,0,.319,.229,.411);tube(brown,0,.42,0,.299,.293,.024)
 ring('#ffdb87',0,.393,0,.312,.025);ring('#995232',0,.059,0,.245,.024)
 }
 for(let i=-1;i<=1;i++){
 const x=i*(tray?w*.29:.213),y=tray?.304:.419,h=y+(i?.294:.517),z=i*i*.102
 const col=two&&i<0?'#ffcc55':/daisy|adonis|lil|amary/.test(id)?'#fff9df':/petunia|dahlia|rose|protea/.test(id)?'#fd8cab':/bell|agapanthus|stock/.test(id)?'#967ae0':c
 twig(x*.684,y,0,x,h,z,.019,green);leaves(x*.71,y+.03,z,5,.514,green,.991)
 if(sun)sunflower(x,h,z,.186)
 else if(check(/potted plant|shrub|ivy|sprout|planter/))leaves(x,h-.186,z,7,.676,'#53953a',.94)
 else bloom(x,h,z,.181,col,lily?6:rose?9:10,gold,.532,rose?3:1)
 }
 return true
 }
 if(t==='Gấu Bông'&&check(/cat|capybara|puppy|sheep/)){
 const fur=check(/black/)?'#39323c':check(/gray|tabby/)?'#8e8179':check(/blue|pink/)?c:check(/ginger|capybara/)?'#c88855':'#ffeac6'
 ball(fur,0,.299,0,.345,.34,.296,2);ball(fur,0,.753,0,.474,.409,.395,2)
 ball('#fff0dc',0,.629,.371,.169,.089,.055)
 for(let s of [-1,1]){
 if(check(/cat/))tube(fur,s*.256,1.088,0,.014,.188,.34,5,0,0,.056)
 else ball(fur,s*.353,1.023,.018,.103,.125,.089)
 ball('#3b2724',s*.184,.754,.354,.047,.056,.051);ball(cream,s*.172,.775,.399,.014)
 ball(fur,s*.272,.127,.195,.137,.146,.177)
 if(check(/bow|gentle|sheep/))ball(red,s*.081,.43,.312,.095,.072,.056)
 }
 ball('#66322b',0,.674,.426,.047,.035,.027)
 return true
 }
 if(t==='Giường Đơn'){
 box(frame,0,.217,0,w,.327,d,.048);box('#fff6e9',0,.421,0,w*.98,.178,d*.97,.074)
 box(c,0,.526,.163*d,w,.16,d*.62,.067);box('#fff7db',0,.593,-.292*d,w*.76,.174,d*.227,.068)
 box(frame,0,.496,-.465*d,w,.972,.123,.045)
 for(const s of [-1,1])box(cream,s*w*.406,.618,d*.149,.044,.017,d*.578)
 return true
 }
 if(t==='Ghế Dài'&&check(/bench|sofa|loveseat/)&&!check(/stone|sprouting/)){
 const sofa=check(/sofa|loveseat/)
 for(let s of [-1,1]){
 for(let j of [-1,1])box(frame,s*w*.417,.212,j*d*.32,.09,.424,.094,.017)
 box(frame,s*w*.445,.615,0,.105,.125,d*.844,.026)
 box(frame,s*w*.445,.464,d*.365,.086,.363,.075)
 if(sofa)box(c,s*w*.432,.552,0,.21,.468,d*.972,.079)
 }
 if(sofa){
 box(c,0,.718,-d*.348,w,.871,.297,.122)
 for(let s of [-1,1]){
 box(cream,s*w*.196,.441,.056,w*.382,.198,d*.713,.076)
 box(c,s*w*.277,.763,-.086,.369,.381,.151,.062,.16*s)
 if(check(/sunflower/))sunflower(s*w*.277,.765,0,.124)
 }
 }else{
 for(let j=0;j<4;j++)box(frame,0,.407,(j-1.5)*d*.221,w,.071,d*.202,.014)
 for(let j=0;j<3;j++)box(frame,0,.611+j*.167,-d*.392,w,.144,.078,.013)
 for(let s of [-1,1])box(frame,s*w*.414,.67,-d*.416,.087,.716,.104)
 }
 return true
 }
 if(t==='Bàn Trà'&&!check(/stone|nelumbra|folding/)){
 if(check(/round/)){
 tube(frame,0,.68,0,.488,.488,.086,24);tube(frame,0,.333,0,.074,.122,.638)
 tube(frame,0,.054,0,.272,.327,.098);ring(gold,0,.711,0,.443,.014)
 }else{
 box(frame,0,.61,0,w,.114,d,.031)
 for(const s of [-1,1])for(const j of [-1,1])box(frame,s*w*.403,.297,j*d*.397,.099,.61,.101,.016)
 box(c,0,.674,0,w*.39,.035,d*.951)
 if(k==='f3860'){
 for(const s of [-1,1])for(const y of [.51,.534])box(gold,s*.324,y,.422,.214,.024,.041)
 for(let i=0;i<10;i++)shape(new T.IcosahedronGeometry(1,0).scale(.056,.016,.108),gold,.105*si(i*.628),.702,.105*co(i*.628),0,i*.628)
 ball(brown,0,.715,0,.066,.022,.066)
 }
 }
 return true
 }
 return false
}


import {bake} from './bake-assets.mjs'
await bake(a=>{
 reset(7389)
 if(['f3854','f3851','f4160'].includes(a.key))a.layer=1
 if(specific(a))return {parts,type:'hand',ratio:a.key==='f4839'?.813:a.layer===0?1:.998}
 if(decor(a)!==false)return {parts,type:'hand',ratio:a.key==='f3848'?.998:a.key==='f4674'?.955:.98}
 if(a.status==='nature')return nature(a)
 if(furnish(a))return {parts,type:a.style==='Bộ Hoa Hướng Dương'?'hand':'concept',ratio:a.mtype==='Đèn Đường'?.68:a.mtype==='Chậu Cây'?.858:.971}
 return null
})
