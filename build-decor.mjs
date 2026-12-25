import fs from 'node:fs'
import {T,parts,reset,rand,shape,box,ball,tube,tau,co,si,wood,green,lime,gold,twig,leaves,bloom,cream,brown,pine,red,ring,route,relief} from './geometry.mjs'
import {bake} from './bake-assets.mjs'

import {white,ink,gray,blue,aqua,rose,orange,honey,mint,sand,wine,navy,purple,pair,rep,slab,disc,dot,pole,legs,stand,star,heart,frame,grille,can,bucket,crate,book,fruit,pumpkin,prize,plant} from './pieces.mjs'
function model(a){
 const k=Number(a.key.slice(1)),is=(...ids)=>ids.includes(k),C=a.colors?.[0]||mint,D=a.colors?.[1]||cream
 switch(k){
 case 3824:case 4107:case 4269:case 4955:case 5005:case 5007:case 5008:case 5010:case 5278:case 5362:case 5404:{
 const y=1.24,z=.062
 stand(1.33,is(5278,5404)?wood:gray)
 if(is(5278,5404)){
 for(let t of k===5278?[1,-1]:[1]){
 const w=t*.49
 relief(k===5404?honey:t===1?rose:mint,[[-w,-.128],[w*.65,-.128],[w,0],[w*.65,.128],[-w,.128]],0,y+.15*t,-.024,.085)
 box(white,0,y+.15*t,.078,.453,.041,.023)
 if(k===5278)bloom(-.34*t,y+.15*t,.09,.091,white,6,gold,0)
 else for(let j of pair)box(white,.244,y+.15+.047*j,.08,.163,.038,.024,0,-j*.629)
 }
 }else if(k===5362){
 frame(0,y,0,.913,.762,navy,white)
 dot(blue,-.22,y+.078,.064,.123);dot(white,-.22,y+.135,.087,.024);box(white,-.22,y+.045,.085,.036,.094,.015)
 grille(.139,y+.078,.068,.343,.224,4,gray);grille(0,y-.16,.067,.644,.112,2,gray)
 }else if(k<5000){
 dot(white,0,y,0,.414,.064,32);dot('#256cc5',0,y,.036,.38,.019,32)
 if(k===4955)relief(white,[[-.047,-.236],[.047,-.236],[.047,.071],[.172,.071],[0,.266],[-.172,.071],[-.047,.071]],0,y,z)
 else if(k===4269){
 route(white,[[-.148,y-.218,z],[-.148,y+.111,z],[0,y+.217,z],[.148,y+.111,z],[.148,y-.051,z]],.044)
 relief(white,[[.018,-.045],[.282,-.045],[.15,-.225]],0,y,z,.031)
 }else{
 let t=k===3824?1:-1
 relief(white,[[-.14,-.221],[-.041,-.221],[-.041,.028],[.087,.028],[.087,-.066],[.259,.081],[.087,.221],[.087,.124],[-.14,.124]].map(([x,v])=>[t*x,v]),0,y,z)
 }
 }else{
 dot(red,0,y,0,.413,.068,32);dot(white,0,y,.039,.343,.018,32)
 const line=(x,v,u,w)=>twig(x,y+v,z,u,y+w,z,.032,ink)
 if(k===5005){dot(ink,0,y+.194,z,.051);line(0,.141,0,-.047);for(let t of pair){line(0,-.034,.12*t,-.199);line(0,.08,.125*t,.076*t)}}
 if(k===5007){relief(ink,[[-.167,-.21],[-.113,.152],[-.039,.053],[.081,.159],[.164,.132],[.106,.008],[.01,-.051],[.081,-.207]],0,y,z,.012);for(let t of pair)line(.178,.141,.218+.03*t,.197-.023*t)}
 if(k===5008){relief(ink,[[-.229,-.028],[.227,-.028],[.142,-.146],[-.153,-.146]],0,y,z,.014);line(0,-.05,0,.209);relief(navy,[[.044,.191],[.044,.017],[.172,.017]],0,y,z,.016)}
 if(k===5010){bloom(.048,y+.079,z,.125,ink,6,white,0);line(.047,.047,0,-.207);line(.019,-.088,-.143,-.03)}
 box(red,0,y,.141,.739,.059,.016,0,-.785)
 }
 return .861}
 case 5186:case 5184:case 3386:case 3690:case 3838:case 4089:case 4127:case 4391:case 5280:case 5427:{
 const c=({3386:red,3690:blue,3838:rose,4089:wine,4127:mint,4391:navy,5427:gold})[k]||cream
 tube(c,0,.152,0,.294,.204,.292,8);ring(gold,0,.283,0,.29,.021);disc(brown,.299,.258,.036)
 pole(wood,0,.61,0,.069,.741)
 if(k===5184){
 ball(pine,0,.799,0,.274,.311,.231);ball(green,0,1.212,0,.403,.362,.349)
 for(let t of pair){ball(pine,.273*t,1.484,0,.128,.154,.121);dot(cream,.16*t,1.24,.302,.092);dot(ink,.16*t,1.24,.332,.048);ball(lime,.239*t,.774,0,.14,.195,.158)}
 star(0,.87,.251,.083);tube(gold,0,1.122,.345,.015,.062,.123,5,0,0,1.571)
 }else if(k===4391){
 for(let i=0;i<3;i++)tube(i%2?green:pine,0,.807+.268*i,0,.032,.527-i*.092,.665,12)
 rep(24,(i,t)=>{let r=.431-.089*(i%3);ball([red,gold,aqua][i%3],r*si(t),.601+.269*(i%3),r*co(t),.061)})
 star(0,1.681,0,.154)
 }else if(k===5280||k===5186){
 ball(pine,0,.718,0,.346,.223,.346)
 ball(green,0,1.099,0,.409,.403,.419)
 rep(15,(i,t)=>{const h=.236*si(4*t),r=Math.sqrt(.173-h*h)
 const x=r*si(t),z=r*co(t)
 if(k===5280)ball(i%2?rose:white,x,1.099+h,z,.086,.091,.099)
 else{leaves(x,.983+h,z,4,.244);if(i%3===0)bloom(x,1.13+h,z,.11,gold,6,cream,.34)}
 })
 if(k===5280){bloom(0,1.512,0,.205,rose);ring(rose,0,.681,0,.366,.03)}
 else bloom(0,1.486,0,.224,white,9,gold,.951)
 }else{
 const r=k===3690?.359:.417
 rep(7,(i,t)=>{let x=r*.664*si(t),z=r*.664*co(t),h=.918+.293*rand();twig(0,.476,0,x,h,z,.049);ball(i%2?pine:green,x,h,z,.254,.229,.251)})
 ball(k===5427?gold:green,0,1.28,0,.343,.269,.323)
 rep(12,(i,t)=>{let x=.513*si(t),z=.513*co(t),h=.734+rand()*.337
 twig(.67*x,1.073,.67*z,x,h,z,.011,gold)
 if(k===3838)heart(x,h,z,.078,rose)
 else if(k===4089||i%2){box(c,x,h,z,.104,.188,.043,.011);box(gold,x,h,z+.027,.05,.05,.013,0,.785)}
 else{dot(gold,x,h,z,.083);box(wood,x,h,z+.021,.048,.048,.012)}
 })
 if(k===3690)star(0,1.538,.143,.104)
 if(k===4127)bloom(0,1.422,.244,.136,white)
 }
 return ({5184:.638,5186:.80,4391:.75,5280:.76})[k]||.839}

 case 4277:case 4259:case 4261:{
 if(k===4277){crate();rep(9,(i,t)=>fruit(.32*si(t),.53,.225*co(t),.135,[red,gold,lime][i%3]));pumpkin(0,.68,0,.25,orange);leaves(-.25,.59,.09,5,.49)}
 if(k===4259){for(let j of [-1,1,0]){let y=j?.23:.64;box(sand,.26*j,y,0,.5,.43,.76,.07);for(let z of [-.23,.23])box(wood,.26*j,y,z,.516,.45,.039,.016);rep(15,i=>box(i%2?gold:cream,.26*j+rand()*.4-.2,y+.17*si(i*5),.38,.038,.023,.03,0,i))}}
 if(k===4261){bucket(0,0,0,.43,honey,false);for(let y of [.12,.41])ring(brown,0,y,0,.35+y*.2,.03);rep(19,(i,t)=>{let x=si(t)*.47*rand(),z=co(t)*.47*rand(),y=1+rand()*.29;twig(0,.38,0,x,y,z,.018,sand);ball(i%2?gold:cream,x,y,z,.047,.145,.047,0)})}
 return .9}
 case 3961:case 4110:case 4148:prize()
 if(k===4110) pumpkin(0,.68,0,.45,gold)
 else if(k===4148){for(let t of pair)ball(purple,t*.135,.68,0,.23,.36,.29);leaves(0,.98,0,6,.79)}
 else{ball(rose,0,.73,0,.34,.41,.34);leaves(0,1.07,0,4,.53);for(let t of pair)dot(ink,t*.126,.78,.31,.041);star(0,.57,.31,.095)}
 return .91
 case 5531:case 4547:case 5445:case 5447:case 5448:{
 const c=({5531:gold,4547:honey,5445:gray,5447:'#b57242',5448:'#d1e2e5'})[k]
 prize();ball(c,0,.69,0,.32,.37,.27);ball(c,0,1,.06,.213,.217,.2)
 for(let t of pair){ball(c,.14*t,.67,.14,.17,.3,.15);for(let j of [0,1,2])route(c,[[t*.18,.54+.14*j,0],[t*(.35+.04*j),.55+.14*j,.01],[t*.46,.37+.22*j,.14]],.038)
 twig(0,1.37,.2,t*.12,1.5,.25,.055,c);dot(ink,t*.12,1.03,.233,.035)}
 twig(0,1.07,.2,0,1.4,.2,.076,c);return .77}
 case 3702:case 3703:case 3704:case 3705:case 3706:case 3707:case 3708:case 3709:case 3764:case 3766:case 5330:{
 const rough=k<=3706,c=[rose,red,'#1dd393',blue,gold][[3702,3703,3704,3705,3706,3707,3708,3709,3764,3766,5330].indexOf(k)%5]
 if(rough)rep(6,(i,t)=>ball(i%2?gray:ink,.28*si(t),.14,.26*co(t),.2,.16,.21,0))
 else{disc(k===5330?blue:wine,.055,.48,.1,8);ring(cream,0,.1,0,.435,.025)}
 rep(6,(i,t)=>{const x=i?.265*si(t):0,z=i?.265*co(t):0,r=i?.13:.19,h=(i?.23+.3*rand():.64)*(rough||k===5330?1:.55),color=new T.Color(k===5330?i%2?aqua:blue:c).lerp(new T.Color(white),rand()*.32)
 tube(color,x,.13+h/2,z,r,rough?r*.74:r*.24,h,6);tube(color.clone().lerp(new T.Color(white),.32),x,.13+h+.07,z,rough?0:r*.58,r,.14,6)})
 return .69}
 case 3871:case 4577:case 4764:case 4767:case 4771:case 5517:case 5182:case 5348:{
 let h=k===4771?.94:.35,w=k===4771?2:1,b=k===5517?blue:is(4764,4767,4771)?mint:k===4577?lime:honey
 if(k===4771)legs(wood,.7,1.8,.68)
 slab(b,h-.14,w,.82,.28);slab(cream,h-.03,w+.04,.85,.075);slab(k===5517?aqua:brown,h+.015,w-.09,.73,.05)
 if(k===5517)frame(0,.19,.39,.86,.215,navy,aqua)
 rep(3*w,(i)=>{let x=(i-(3*w-1)/2)*.295
 for(let z of [-.16,.16]){
 if(k===5182)plant(x,h,z,.32+rand()*.12,[rose,white,gold][i])
 else if(k===4577){ball(pine,x,h+.13,z,.123,.16,.11);ball(lime,x,h+.14,z+.036,.116,.152,.1);ball(brown,x,h+.11,z+.11,.069)}
 else{if(k===4771)bucket(x,h,z,.129,i%2?orange:wood,false)
 if(k===3871)fruit(x,h+.11,z,.127,orange)
 leaves(x,h+(k===4771?.156:k===3871?.18:0),z,k===5348?2:6,(k===5348?.25:.39)+.12*rand(),i%2?green:pine)}
 }})
 if(k===4764||k===5517){for(let t of pair)pole(b,t*.46,.74,0,.027,.9);slab(b,1.17,1.04,.32);slab(white,1.115,.8,.23,.025)}
 return .95}
 case 5269:legs(wood,.22,.68,.5);slab(brown,.22,.92,.72)
 rep(3,i=>{slab(i%2?orange:sand,.36+i*.23,.83,.64,.217);box(brown,0,.36+i*.23,.325,.23,.047,.045,.014)})
 slab(wood,.96,1,.78);tube(honey,0,1.11,0,.25,.69,.26,4,0,.785);bloom(.26,.75,.34,.123,white,6,gold,0);return .87
 case 5284:case 4760:case 5356:case 5511:{
 if(k===5356){rep(16,i=>{let x=.22*si(i*.55),y=.105*i;twig(x,y,0,.22*si((i+1)*.55),y+.11,0,.023,pine);ball(i%2?green:lime,x+.097*(i%2?1:-1),y,.05,.14,.08,.054,0);if(i%6===1)bloom(x,y,.14,.096,white)})}
 if(k===5284){bucket(0,0,0,.34,rose,false);rep(7,(i,t)=>plant(.23*si(t),.36,.23*co(t),.39+.35*rand(),i%2?white:rose))}
 if(k===4760){bucket(0,0,0,.36,mint);twig(.25,.12,0,.74,.52,0,.079,mint);tube(gold,.74,.52,0,.14,.066,.1,12,-.86);ring(mint,-.36,.27,0,.224,.045,true)}
 if(k===5511){ball(purple,0,.26,0,.32,.27,.32);pole(gold,0,.51,0,.13,.106);rep(6,(i,t)=>twig(0,.48,0,.28*si(t),1+.21*rand(),.2*co(t),.015,brown));bloom(0,.29,.3,.151,white,6,gold,0)}
 return k===5356?.69:.72}
 case 4773:case 5259:case 4661:case 4558:case 5370:{
 if(k===5370){rep(34,(i,t)=>shape(new T.OctahedronGeometry(1).scale(.12,.034,.212),[sand,orange,red,honey][i%4],.4*si(t)*rand(),.16*rand(),.4*co(t)*rand(),0,i,.17));return .86}
 rep(k===4558?5:3,i=>{let c=k===4661?[blue,white,aqua][i]:k===4773?i%2?green:sand:[rose,gold,orange,mint,purple][i]
 box(c,.04*si(i*4),.116+.192*i,0,1,.255,.73,.12,0,.21*si(i*4))
 if(k===4773)box(cream,0,.112+.192*i,.359,.39,.126,.024)
 if(k===5259)bloom(.18,.17+i*.192,.35,.102,white,6,gold,.12)})
 if(k===4661)rep(4,i=>ball(white,.15*i-.22,.68,.11,.145,i%2?.11:.15,.108))
 if(k===5259)rep(5,(i,t)=>bloom(.25*si(t),.65,.19*co(t),.09,i%2?red:cream,6,gold,1.55))
 return .88}

 case 5361:case 5364:case 4837:case 3559:case 3573:case 5349:case 3959:{
 if(k===5361){box(navy,0,.85,0,2.91,1.7,1.78,.05)
 for(let t of pair){rep(13,i=>box(blue,i*.22-1.32,.84,.9*t,.118,1.62,.041));for(let u of pair){box(navy,t*1.47,.85,u*.45,.066,1.65,.84);box(gray,t*1.52,.85,u*.42,.05,1.6,.05);box(cream,t*1.52,.75,u*.42,.07,.05,.29)}}
 box(white,-.87,1.29,.934,.77,.32,.025);grille(-.87,1.29,.956,.59,.19,3,navy);return .98}
 if(k===5364){for(let t of pair)dot(ink,t*.38,.106,.23,.104,.104)
 box(pine,0,.51,0,.98,.72,.71,.05);slab(green,.86,1.06,.81,.104);slab(ink,.947,1,.79,.09);frame(0,.53,.36,.41,.23,cream,green);star(0,.53,.42,.089,white);return .97}
 if(k===3959){rep(3,i=>{const x=.068*si(5*i);box([orange,mint,honey][i],x,i*.42+.22,0,1-.08*i,.42,.64,.032);box(cream,x,.42*i+.393,0,1.03-.08*i,.07,.67,.02);frame(x,.42*i+.19,.32,.35,.135,wood,white);grille(x,.42*i+.19,.38,.22,.064,2)})}
 else{crate(k===4837?navy:honey,k===5349?pine:wood)
 if(k===4837){slab(blue,.5,1.06,.79,.102);for(let t of pair)box(cream,t*.33,.28,0,.08,.55,.8,.018);star(0,.29,.385,.16)}
 if(k===3559||k===5349)rep(6,i=>{let x=.137*i-.34,h=.5+.29*rand();box([red,navy,cream,pine][i%4],x,h*.5+.1,0,.124,h,k===3559?.45:.24,.012,.065*si(i));if(k===3559)box(gold,x,.49,.23,.111,.029,.01);else bloom(x,.57,.137,.052,gold,5,brown,0)})
 if(k===3573)rep(4,i=>{const z=.43-i*.29;ball(i%2?blue:aqua,0,.48,z*.58,.285,.082,.081);dot(ink,.164,.56,z*.58,.027);tube(mint,-.31,.48,z*.58,.09,.012,.144,3,1.57)})}
 return .9}
 case 5109:disc(ink,.05,.35,.1);disc(red,.49,.227,.87)
 for(let t of pair){tube(red,.269*t,.6,0,.123,.123,.24,10,1.57);tube(wine,.398*t,.6,0,.144,.144,.072,8,1.57)}
 for(let y of [.18,.841])disc(wine,y,.27,.085)
 ball(red,0,.921,0,.265,.173,.265);disc(red,1.11,.083,.1,6);dot(cream,0,.58,.219,.144,.08);dot(red,0,.58,.27,.09,.09,6);return .73
 case 5105:slab(ink,.05,.83,.83,.1);tube(orange,0,.58,0,.07,.344,1)
 for(let y of [.46,.79])tube(white,0,y,0,.218-.275*(y-.58),.265-.275*(y-.58),.153);disc(ink,1.082,.054,.012);return .69
 case 4333:case 5169:case 5173:case 3591:case 4341:case 4602:case 4352:{
 if(k===4602){rep(6,(i,t)=>{let h=.45+.095*i,x=i?.366*si(t*1.2):0,z=i?.366*co(t*1.2):0;pole(wood,x,h/2,z,.117,h);pole(honey,x,h,z,.125,.043);pole(red,x,h-.086,z,.121,.065)});return .99}
 if(k===4341){rep(4,i=>{for(let t of pair)box(i%2?sand:honey,0,.053+i*.104,t*.15,1,.098,.293,.009,0,i*.033)});for(let t of pair)box(brown,t*.31,.22,0,.047,.47,.71);return .94}
 if(k===4352){legs(honey,.51,.69,.36);slab(wood,.55,.88,.56);box(sand,0,.23,.274,.84,.084,.33);for(let t of pair)box(wood,t*.33,.11,.366,.06,.23,.08);return .76}
 let net=is(5173,3591),c=k===4333?orange:k===3591?wood:white,h=net?1.02:.65
 for(let t of pair){box(c,.69*t,h/2,0,.075,h,.076);box(c,.69*t,.043,-.117,.11,.086,.47);if(net)twig(.69*t,.04,-.34,.69*t,h,0,.029,c)}
 box(c,0,h,0,1.46,.074,.074)
 if(net){rep(10,i=>twig(.139*i-.625,.04,-.28,.139*i-.625,h,0,.012,cream));rep(7,i=>box(cream,0,.138*i+.04,-.28+.04*i,1.38,.012,.012));if(k===3591){ring(wood,-.23,.58,.12,.26,.034,true);twig(-.09,.4,.12,.29,.01,.16,.03)}}
 else{box(k===4333?ink:green,0,.42,0,1.42,.34,.1);rep(6,i=>box(k===4333?gold:lime,i*.223-.555,.42,.057,.093,.313,.017,0,-.42));if(k===4333)for(let t of pair)ball(red,.69*t,.76,0,.074)}
 return .99}
 case 4335:case 4339:case 4343:{
 if(k!==4335)rep(10,(i,t)=>ball(i%2?sand:cream,.31*si(t),.12,.21*co(t),.21,.17,.207,0))
 if(k===4343){tube(sand,0,.29,0,.064,.51,.57,9);twig(.21,.17,0,.42,1,0,.034);box(gray,.221,.14,0,.231,.3,.043,.019,-.23)}
 else{rep(k===4335?4:2,i=>{for(let t of pair)for(let z of pair)box(i%2?wood:'#cc6242',.23*t+.047*(i%2),.075+i*.151,.119*z,.451,.14,.23,.009)})
 if(k===4339)rep(3,i=>box(wood,0,.353+.103*i,0,.96,.085,.302,.01,0,i*.052))}
 return .88}
 case 4345:case 4347:case 4354:case 4632:case 4720:case 3580:case 4941:case 4792:case 4228:{
 if(k===4941){tube(red,0,.12,0,.09,.31,.22);disc(wine,.034,.326);pole(honey,0,.69,0,.048,1);return .58}
 if(k===4792||k===4345){tube(k===4792?white:cream,0,.85,0,.127,.127,.61,16,1.57)
 route(gray,[[-.312,.85,0],[-.41,.85,0],[-.41,.6,0],[0,.47,0],[0,.15,0]],.024);pole(k===4792?rose:blue,0,.194,0,.062,.382);if(k===4345)box(blue,0,.042,0,.85,.084,.5,.04);return .75}
 if(k===4228){pole(honey,-.159,.84,0,.032,1.5);tube(sand,-.159,.2,0,.055,.271,.39,9);pole(red,-.159,.33,0,.126,.084);box(mint,.214,.034,0,.47,.057,.52,.023);box(mint,.214,.116,-.22,.47,.2,.057);pole(mint,.214,.625,-.22,.035,1.12);return .85}
 if(k===4720){tube(blue,0,.17,0,.51,.366,.34);disc(aqua,.34,.47,.018);ring(white,0,.35,0,.505,.031);rep(11,i=>ball(white,rand()*.48-.24,.39,rand()*.51-.25,rand()*.083+.035,undefined,undefined,0))}
 else{bucket(0,0,0,.371,k===3580?blue:k===4632?mint:gray);if(k===4632||k===3580)rep(5,i=>box(i%2?white:rose,.055*i-.11,.313,.345,.057,.244,.198,.021));if(k===4347){box(gray,.357,.125,.27,.29,.323,.035,.021,-.42);twig(.382,.23,.26,.62,.7,.26,.047)}if(k===4354)disc(orange,.407,.334,.018)}
 return .77}
 case 4509:case 5360:case 5440:case 3941:case 5332:case 5275:case 4419:{
 const h=k===5360?1.7:k===5332?.92:1.26
 stand(h,k===5332?wood:gray)
 if(k===5360){box(ink,0,1.72,0,.52,1.27,.38,.1);rep(3,i=>{let y=2.1-.385*i;dot(gray,0,y,.195,.178);dot([red,gold,green][i],0,y,.226,.136);box(ink,0,y+.161,.26,.36,.05,.19,.019)})}
 if(k===4509){box(white,0,.86,0,.72,1.56,.47,.087);frame(0,1.3,.24,.57,.43,navy,aqua);star(0,.69,.25,.198,blue);route(ink,[[.32,.79,0],[.55,.23,0],[.671,.38,0],[.48,1.31,0]],.037);box(blue,.454,1.24,0,.105,.28,.12,.021,.31)}
 if(k===5440){frame(0,1.02,0,.85,.94,gray,cream);star(0,1,.065,.29,white)}
 if(k===3941){box(wood,.29,1.8,0,.821,.052,.052);box(red,.347,1.2,0,.508,1.195,.057);for(let j of pair)box(gold,.347,1.2+j*.526,.03,.5,.025,.02);bloom(.347,1.23,.04,.18,white,6,gold,0)}
 if(k===5332){frame(0,1.16,0,1.71,1.08,wood,sand);rep(8,i=>ball(i%2?green:lime,.54*si(i),1.14+.31*co(3*i),.035,.147,.106,.036,0));route(blue,[[-.52,1.5,.075],[-.17,1.07,.078],[.36,1.18,.078],[.53,.83,.076]],.033);star(.49,1.3,.096,.092,red);for(let t of pair)pole(wood,.74*t,.76,0,.055,1.52)}
 if(k===5275){box(rose,0,1.23,0,.763,.64,.56,.124);box(wine,0,1.34,.284,.53,.075,.03);bloom(0,1.117,.29,.121,white,6,gold,0);slab(white,.892,.86,.635)}
 if(k===4419){box(mint,0,1.27,0,1.38,.6,.23,.074);for(let t of pair){dot(ink,t*.47,1.264,.126,.163);dot(gold,t*.47,1.264,.157,.106)}box(white,.04,1.32,.135,.047,.268,.057);dot(white,-.023,1.2,.14,.086)}
 return k===5360?.66:.94}
 case 5180:case 4499:{
 let c=k===4499?rose:green
 box(c,0,1,0,.96,2,.94,.077);slab(white,2.03,1.07,1.04,.137);slab(ink,.061,1,1)
 if(k===4499)rep(9,i=>pole(i%2?purple:rose,i*.099-.39,1.054,.474,.068,1.861))
 else{frame(0,1,.49,.808,1.82,pine,mint);grille(0,1.584,.55,.59,.25);dot(white,.259,.933,.554,.051);frame(0,1.238,.549,.306,.257,white,blue)}
 return .97}
 case 3818:case 4564:case 4680:case 4684:case 3671:case 3699:case 5028:{
 if(k===3818){box(cream,0,.063,0,.94,.131,1.2,.05);route(wood,[[0,.08,-.51],[0,1.89,-.51],[0,2.15,-.26],[0,2.04,.188]],.043);tube(honey,0,1.975,.19,.075,.243,.15);pole(brown,0,1.896,.19,.237,.02);for(let t of pair)dot(t>0?blue:red,.13*t,.93,-.459,.081,.16)}
 if(k===4564){tube(wood,0,.226,0,.218,.29,.42);ball(white,0,.428,.082,.37,.197,.44);tube(aqua,0,.594,.094,.224,.224,.015);ring(honey,0,.593,.091,.286,.059);box(white,0,.742,-.35,.66,.77,.214,.056);box(wood,0,1.133,-.35,.701,.057,.261,.019);dot(gold,.178,1,-.23,.044)}
 if(k===4680){frame(0,.44,-.241,.707,.75,wood,honey);tube(white,0,.4,0,.239,.239,.49,18,1.571);tube(gold,0,.4,0,.085,.085,.68,12,1.57);box(white,0,.194,.229,.473,.42,.022);return .51}
 if(k===4684){for(let t of pair)dot(honey,t*.425,.829,0,.08,.287);box(gold,0,.83,.113,.961,.044,.054);for(let t of pair){box(t>0?orange:cream,t*.18,.484,.14,.343,.779,.12,.041);box(white,t*.18,.192,.2,.328,.037,.014)}}
 if(k===3671)rep(6,i=>{let x=[-.33,0,.33,-.166,.166,0][i],y=i<3?.179:i<5?.539:.899;pole(white,x,y,0,.162,.356);pole(sand,x,y+.18,0,.069,.009);pole(brown,x,y+.19,0,.052,.009)})
 if(k===3699){stand(1.97,gray);box(gray,0,1.948,0,.724,.045,.04);box(aqua,.24,1.652,0,.244,.44,.112,.049);frame(.24,1.66,.051,.149,.127,white,blue);route(blue,[[.24,1.48,0],[.29,.61,0],[.134,.341,0],[0,.69,0]],.014);for(let t of pair)dot(ink,t*.28,.054,.16,.068);return .84}
 if(k===5028){box(mint,0,.061,0,.72,.117,.524,.054);box(rose,0,.166,0,.532,.16,.373,.078);return .48}
 return .936}

 case 4676:case 5368:case 5525:case 5044:case 5046:case 4475:case 4847:case 3984:case 5410:case 3241:case 3478:case 3246:{
 const lens=(x,y,z,r)=>{dot(ink,x,y,z,r,.139);dot(gray,x,y,z+.079,r*.84);dot(navy,x,y,z+.104,r*.69);dot(aqua,x-.19*r,y+.21*r,z+.127,r*.25)}
 if(k===4676){box(white,0,.26,0,1,.496,.36,.071);box(ink,0,.116,.176,.88,.125,.023);grille(0,.108,.197,.87,.113,3,gray);dot(mint,.372,.284,.184,.022)}
 if(k===5368){box(gray,0,.36,0,1,.702,.494,.046);dot(ink,-.124,.36,.251,.296);rep(6,(i,t)=>box(white,-.124,.36,.288,.017,.58,.021,0,t/2));for(let r of [.1,.17,.243,.295])ring(white,-.124,.36,.291,r,.01,true);dot(gray,-.124,.36,.302,.074);grille(.323,.43,.252,.17,.34,9,ink)}
 if(k===5525){box(white,0,.59,0,.61,1.174,.857,.044);frame(0,.59,.43,.548,1.104,gold,ink);for(let y of [.34,.798]){ring(gold,0,y,.488,.18,.018,true);rep(6,(i,t)=>box(orange,si(t)*.091,y+co(t)*.091,.489,.067,.153,.026,.012,-t+.4));dot(cream,0,y,.505,.056)}dot(green,.171,1.09,.491,.025)}
 if(k===5044){box(white,0,.338,0,1,.657,.677,.045);frame(-.104,.331,.339,.73,.566,ink,navy);box(gray,.187,.341,.432,.039,.408,.071,.019);for(let y of [.19,.37])dot(gray,.377,y,.36,.072);frame(.37,.533,.362,.19,.081,ink,mint);grille(0,.3,-.338,.68,.33,8)}
 if(k===5046){slab(gray,.058,.92,.64);box(white,0,.349,0,.938,.58,.654,.103);for(let t of pair){box(ink,0,.64,.14*t,.698,.018,.116,.008);box(honey,0,.684,.14*t,.588,.205,.092,.041);box(cream,0,.698,.14*t+.041,.533,.143,.012,.005)}dot(ink,.293,.293,.327,.068);box(ink,-.214,.35,.327,.029,.256,.02);box(gray,-.214,.421,.362,.158,.044,.111,.017);return .7}
 if(k===4475){box(gold,0,.34,0,1,.68,.45,.095);dot(brown,-.174,.342,.225,.254);grille(-.174,.342,.253,.36,.361,7,sand);frame(.253,.483,.24,.324,.164,honey,cream);for(let x of [.17,.34])dot(white,x,.231,.246,.07);twig(-.251,.651,0,-.49,1.12,0,.021,gray);route(brown,[[-.23,.65,0],[-.194,.816,0],[.192,.816,0],[.24,.65,0]],.029);return .74}
 if(k===4847){box(cream,0,.46,0,.938,.88,.503,.067);frame(0,.413,.252,.82,.59,brown,orange);rep(7,i=>box(cream,.091*i-.27,.419,.316,.023,.484,.037));for(let x of [.344,.15])dot(wood,x,.79,.253,.055)}
 if(k===3984){stand(.62);frame(0,.734,0,1,.613,ink,blue);dot(red,-.347,.89,.054,.056);rep(7,i=>box(aqua,.082*i-.24,.65,.064,.049,.12+.092*si(i*2),.012))}
 if(k===5410){slab(gray,.098,1,.78,.195);box(white,0,.284,-.066,.932,.22,.621,.037);rep(15,i=>box(i%4?ink:red,.116*(i%5)-.287,.414,.11-.088*Math.floor(i/5),.092,.049,.069,.011));box(ink,0,.514,-.27,.73,.354,.16,.026);frame(0,.552,-.17,.54,.146,gray,aqua);box(ink,0,.127,.39,.521,.044,.028)}
 if(k===3241){box(ink,0,.346,0,.88,.586,.363,.054);box(gray,.034,.644,0,.414,.134,.297,.024);box(ink,-.296,.331,.135,.237,.585,.313,.047);dot(ink,.085,.35,.299,.254,.402);lens(.085,.35,.512,.226);box(white,.023,.652,.157,.218,.065,.027);dot(red,.344,.531,.184,.039);return .69}
 if(is(3478,3246)){box(k===3478?wood:gray,0,.29,0,.928,.487,.594,.04);grille(-.235,.29,.31,.304,.254,6,ink);lens(.185,.295,.326,.209);legs(ink,.095,.774,.44)
 if(k===3478)for(let x of pair){dot(ink,x*.244,.734,0,.242,.156);rep(5,(i,t)=>dot(sand,x*.244+.141*si(t),.733+.141*co(t),.084,.052));dot(gray,x*.244,.734,.086,.041)}
 else{slab(ink,.529,.91,.586,.041);box(aqua,0,.558,0,.38,.02,.136)}}
 return .91}
 case 4532:case 4800:case 4524:case 4359:case 4162:case 3933:case 4957:case 4150:{
 if(is(4532,4800)){let c=k===4532?orange:rose;box(c,0,.45,-.13,.453,.68,.32,.031);tube(c,0,.193,0,.327,.691,.287,4,0,.785);slab(cream,.068,1.036,.893,.132);grille(0,.067,.447,.61,.09,2);for(let x of [.36,.434])dot(ink,x,.073,.456,.023)}
 if(k===4524){box(honey,0,.843,0,1,.081,.094);rep(4,i=>{let x=i*.235-.352;ring(gold,x,.79,.041,.065,.016,true);pole(wood,x,.55,.041,.023,.413);if(i<2)ball(i?gray:gold,x,.261,.04,.087,.124,.042);else{box(gray,x,.25,.044,.145,.216,.027,.012);if(i===3)rep(3,j=>box(ink,x+.04*j-.04,.224,.059,.016,.112,.01))}})}
 if(k===4359){box(orange,0,.338,0,.935,.68,.701,.043);frame(0,.287,.347,.8,.438,brown,navy);slab(cream,.689,1,.76);for(let x of pair){ring(ink,x*.24,.738,0,.176,.026);dot(cream,x*.295,.597,.361,.058)}box(honey,0,.423,.436,.69,.052,.069)}
 if(k===4162){tube(wood,0,.29,0,.33,.4,.577);disc(ink,.582,.385,.068);frame(0,.24,.35,.309,.266,brown,orange);ball(ink,0,.81,0,.325,.221,.325);disc(gray,1,.231);ring(brown,0,1.078,0,.163,.032,true);twig(.22,.738,0,.483,1,0,.083,ink)}
 if(k===3933){box(blue,0,.589,0,.676,1.11,.676,.242);disc(navy,.055,.319,.108);ring(blue,0,.642,0,.339,.021);disc(gold,1.197,.066,.14);disc(red,1.277,.142);frame(0,.83,.34,.233,.147,white,red)}
 if(k===4957){disc(ink,.112,.49,.22,28);disc(white,.224,.481,.071,28);pole(white,0,.298,-.159,.139,.091);pole(blue,0,.339,-.159,.122,.03);dot(blue,0,.129,.477,.056);return .79}
 if(k===4150){disc(ink,.105,.378,.204);tube(red,0,.563,0,.31,.354,.749);disc(ink,.954,.34,.16);for(let t of pair)dot(gray,t*.268,.193,.227,.118,.11);route(ink,[[.202,.781,.232],[.53,1.105,.271],[.665,.701,.294],[.56,.104,.321]],.047);box(gray,.546,.062,.34,.401,.094,.186)}
 return .91}
 case 5401:case 4738:case 3884:case 3914:case 4445:case 5283:case 5512:{
 if(k===5401){rep(3,(i,t)=>twig(.454*si(t),0,.454*co(t),0,.966,0,.041));ball(gold,0,1,0,.117);tube(navy,0,1.184,0,.154,.083,1.06,16,-1.037);tube(gold,.43,1.438,0,.18,.18,.132,16,-1.037);tube(aqua,.5,1.479,0,.159,.159,.04,16,-1.037);tube(ink,-.491,.894,0,.062,.062,.199,12,-1.037)}
 if(k===4738){stand(1.171,gray);for(let t of pair){tube(cream,t*.27,1.16,0,.274,.069,.468,14,-t*1.571);tube(ink,t*.507,1.16,0,.241,.241,.018,14,-t*1.571);tube(gray,t*.51,1.16,0,.08,.11,.129,12,-t*1.571)}}
 if(k===3884){stand(1.22);box(gold,0,1.38,0,.369,.543,.276,.122);grille(0,1.388,.143,.274,.324,7,ink);route(ink,[[-.227,1.43,0],[-.179,1.093,0],[.177,1.093,0],[.227,1.43,0]],.026)}
 if(k===3914){stand(1.1);dot(ink,0,1.29,0,.43,.44);dot(cream,0,1.29,.237,.367);dot(white,0,1.29,.257,.29);for(let t of pair)box(ink,t*.424,1.29,.356,.226,.586,.032,0,0,-.72*t)}
 if(is(4445,5283,5512)){let c=k===5283?rose:k===5512?mint:wood
 slab(brown,.055,1,.776);slab(c,.195,.935,.718,.214);slab(honey,.318,1,.753);pole(ink,-.107,.373,.033,.313,.039);pole(red,-.107,.402,.033,.101,.024);twig(.346,.403,-.228,.096,.43,.129,.025,cream)
 if(k===4445)box(wood,0,.68,-.416,1,.76,.084,.024,0,0,-.156)
 else{route(gold,[[.338,.364,-.251],[.338,.777,-.251],[.216,1,-.237],[.075,1.041,-.107]],.05);tube(k===5283?rose:gold,.027,1.151,.053,.38,.044,.37,12,0,0,1.043);tube(orange,.027,1.251,.218,.331,.331,.027,12,0,0,1.043);tube(brown,.027,1.261,.232,.102,.102,.018,12,0,0,1.043)
 shape(new T.TorusGeometry(.373,.021,6,24),gold,.027,1.246,.216,0,0,-.528);if(k===5283)bloom(-.23,.503,.23,.148,white)}
 for(let t of pair)dot(gold,.32*t,.205,.372,.043)}
 return .897}
 case 4415:case 4894:case 5329:case 4381:case 5324:case 4640:{
 if(k===4415){slab(red,.152,.823,.671,.293);slab(gold,.314,.86,.708);legs(red,1.107,.728,.553,.031);slab(red,1.13,.903,.756,.138);slab(gold,1.236,.817,.658)
 rep(53,i=>ball(i%3?cream:gold,rand()*.567-.283,.397+rand()*.29,rand()*.421-.211,.084,.09,.084,0));rep(7,i=>box(i%2?red:white,.116*i-.349,1.067,.371,.108,.19,.058,.029));star(0,.166,.337,.108)}
 if(k===4894){slab(wood,.067,1,.722,.132);slab(honey,.179,.97,.692,.104);slab(brown,.259,.957,.663);legs(gray,.876,.922,.642,.025);frame(0,.525,-.305,.934,.655,gray,aqua);slab(gray,.863,1,.736);leaves(-.175,.292,0,6,.643);ball(sand,.183,.392,.065,.182,.147,.116,0);leaves(.235,.308,-.105,4,.53)}
 if(is(5329,4381)){let c=k===5329?blue:wine,b=k===5329?aqua:green
 slab(c,.077,1.689,.72,.143);box(ink,0,.642,-.22,1.39,1.186,.152)
 for(let t of pair){box(c,t*.577,.657,0,.308,1.12,.567);rep(5,i=>box(b,t*.577,.218+i*.213,0,.33,.039,.59));if(k===5329)tube(aqua,t*.577,1.582,0,0,.167,.48,6);else bloom(t*.58,1.361,.29,.142,red,6,gold,0)}
 slab(c,1.182,1.435,.583,.209);slab(cream,1.339,1.743,.771,.104);star(0,1.186,.308,.135)
 for(let t of pair){box(wood,0,.251,.123,.811,.126,.138,.033,t*.163);tube(orange,.158*t,.492,0,.017,.154,.505,7,t*.164)}tube(gold,0,.547,.084,0,.174,.603,7)}
 if(k===5324){legs(navy,.602,.763,.563);slab(blue,.612,.969,.712,.136);dot(gray,-.116,.936,0,.292,.263);dot(blue,-.116,.936,.15,.07);rep(4,i=>tube(aqua,.179+.104*si(i*2),.806,.171*co(i*2),0,.108,.31,5))}
 if(k===4640){box(cream,0,.729,0,1.881,1.132,.886,.199);box(rose,0,.391,0,1.883,.335,.896,.086);box(gold,0,1.284,0,1.684,.079,.731,.032);frame(.421,.792,.45,.682,.544,white,aqua);frame(-.394,.686,.45,.492,.896,honey,rose);frame(-.394,.844,.5,.369,.392,white,blue);dot(gold,-.253,.581,.52,.04);for(let t of pair){
 for(let z of pair){dot(ink,.489*t,.25,.422*z,.226,.151);dot(white,.489*t,.25,.51*z,.129);dot(honey,.489*t,.25,.534*z,.053)}
 frame(.38*t,.797,-.447,.567,.385,honey,blue)
 box(white,.421+.185*t,.792,.507,.024,.431,.026)
 dot(t<0?red:cream,.932*t,.416,.212,.066)
 }
 box(white,.421,.792,.51,.602,.025,.028)
 box(white,0,1.248,0,1.724,.063,.786,.028)
 box(cream,-.359,.345,.513,.431,.043,.125,.017)
 box(rose,-.403,1.112,.507,.284,.058,.036,.017)
 box(white,0,1.358,-.063,.527,.11,.404,.046)
 grille(0,1.36,.139,.441,.086,3)
 for(let t of pair)box(cream,.91*t,.743,0,.057,.407,.469,.028)
 star(.146,.357,.469,.074,white)}
 return .956}

 case 4408:case 4409:case 5419:case 5493:case 3526:case 5266:{
 if(k===4408||k===4409){slab(green,.042,1,.742);box(cream,0,.41,0,.715,.67,.543);frame(0,.287,.28,.267,.397,wood,honey);dot(wood,0,.476,.289,.136);dot(gold,.072,.29,.342,.024)
 if(k===4408){for(let t of [-1,1,0]){let h=t?.696:1.031,x=t*.371;pole(sand,x,h/2,0,.148,h);tube(purple,x,h+.163,0,.007,.2,.36,9);frame(x,h-.142,.147,.094,.161,wood,blue)}twig(0,1.359,0,0,1.571,0,.017);box(red,.077,1.493,0,.142,.091,.016)}
 else{for(let t of pair){box(purple,t*.216,.888,0,.557,.103,.753,.024,-t*.572);frame(t*.253,.425,.273,.129,.203,honey,aqua)}dot(honey,0,.768,.283,.099);dot(blue,0,.768,.306,.069)}
 return .76}
 if(k===5419){rep(3,i=>box([red,green,blue][i],i*.316-.316,.147,0,.311,.31,.311,.031));tube(gold,0,.489,0,.209,.209,.369,12);tube(red,0,.881,0,.012,.256,.443,12);for(let t of pair)ball(orange,.335*t,.458,0,.143);return .76}
 if(k===5493){slab(pine,.069,1.923,.447,.138);box(mint,0,.94,0,1.584,1.769,.247,.107);dot(mint,0,1.688,0,.79,.247);dot(lime,0,1.688,.015,.67,.264);rep(8,i=>box(i%2?green:lime,i*.159-.557,.998,.145,.153,1.781,.063));for(let t of pair){box(pine,.749*t,.898,0,.145,1.78,.333);dot(gold,.129*t,.924,.187,.068)}star(0,1.692,.181,.424,cream);return .96}
 if(k===5266){for(let y of [.08,1.73]){pole(cream,0,y,0,.42,.153);pole(gold,0,y<1?.187:1.619,0,.327,.072)}pole(white,0,.929,0,.234,1.404);rep(13,i=>{let x=.277*si(i*.56),z=.277*co(i*.56),y=.25+.099*i;ball(i%2?green:lime,x,y,z,.113,.072,.081,0);if(i%4===0)bloom(x,y,z+.046,.114,rose)});return .913}
 if(k===3526){prize();tube(wood,0,.769,0,.25,.36,.932,9);leaves(0,1.124,0,8,.955,pine);for(let t of pair){dot(cream,t*.126,.892,.259,.082);dot(ink,t*.126,.892,.281,.039);twig(t*.21,.683,0,t*.455,.89,.12,.092)}star(0,.586,.318,.131);bloom(0,1.276,.29,.119,white);return .88}}
 case 4423:case 3897:case 4586:case 4243:case 4845:case 4945:case 5408:{
 if(k===4945){box(wood,0,1.19,0,1.92,.047,.047);rep(13,i=>{let x=.123*(i-6),h=.02+.054*Math.abs(i-6);twig(x,1.19,0,x,h,0,.019,white);if(i<12)for(let t of pair)rep(3,j=>twig(x,.698+j*.167,.027,x+.123,.704+j*.167+.14*t,.028,.014,cream));tube(cream,x,h,0,.017,.049,.135,8)});return .93}
 if(k===5408){for(let t of pair)pole(gray,.423*t,.814,0,.013,.424);frame(0,.362,0,1,.57,red,cream);rep(3,i=>star(.224*i-.224,.359,.062,i===1?.17:.104,i===1?red:orange));return .98}
 if(is(4243,4845)){ring(k===4243?wood:gold,0,.991,0,.17,.028,true);if(k===4243){heart(0,.516,0,.444,red);heart(0,.516,.074,.292,gold);bloom(0,.56,.147,.157,white,6,gold,0)}else{star(0,.47,0,.468,gold,8);star(0,.47,.047,.32,cream,8);dot(aqua,0,.47,.109,.105)}return .579}
 let c=k===4423?red:k===4586?lime:green
 ring(wood,0,1.351,0,.125,.021,true);tube(c,0,1.138,0,.124,.406,.248,10);ring(gold,0,1.02,0,.409,.03)
 rep(6,(i,t)=>{let x=.287*si(t),z=.287*co(t);pole(brown,x,.849,z,.012,.408);pole(i%2?gold:cream,x,.503+.088*co(t),z,.041,.423);ball(c,x,.27+.088*co(t),z,.052)})
 pole(wood,0,.529,0,.014,1.03);if(k===4586){ball(lime,0,.211,0,.145,.181,.129);dot(brown,0,.18,.127,.072)}else if(k===3897)rep(4,i=>leaves(0,.187*i,0,3,.295));else star(0,.134,0,.166)
 return .64}
 case 3249:case 3947:case 4014:case 4784:case 3376:case 3688:case 3834:case 4123:case 5425:case 4937:case 5068:{
 if(is(3249,3947,4014)){let n=k===3947?4:k===3249?3:2;legs(wood,.412*n,.959,.438,.034);rep(n,i=>{slab(honey,.41*i+.075,1.069,.583);rep(4,j=>can(j*.235-.353,.41*i+.115,0,.091,.272,[red,green,orange,blue][(i+j)%4]))});slab(wood,n*.41,1.07,.59);return .94}
 if(k===5068){frame(0,.424,0,.93,.803,rose,white);rep(28,i=>box(i%7?navy:red,.1*(i%7)-.3,.43-.082*Math.floor(i/7),.058,.037,.046,.018));for(let x of pair)ring(ink,.271*x,.792,0,.063,.016,true);heart(0,.636,.06,.103,rose);return .641}
 const c=({3376:red,3688:blue,3834:rose,4123:mint,5425:gold,4937:wood,4784:honey})[k]
 if(k===4937){for(let t of pair)twig(t*.42,0,.083,t*.068,1.411,.083,.046);twig(0,0,-.497,0,1.381,.074,.049);frame(0,.827,.152,1,.791,honey,blue);box(wood,0,.42,.141,1.102,.062,.241)}
 else{for(let t of pair){box(wood,t*.797,.031,0,.274,.068,.486);pole(c,t*.797,.651,0,.049,1.29);ball(gold,t*.797,1.326,0,.074)}
 frame(0,.689,0,1.586,1.187,c,k===4784?cream:c);box(gold,0,1.259,.043,1.693,.041,.043)}
 if(is(4937,4784,4123)){let s=k===4937?.621:1
 dot(k===4784?red:cream,.294*s,k===4937?.989:.918,.212*s+.076,.147*s)
 rep(4,i=>tube(i%2?green:pine,(.337*i-.501)*s,(k===4937?.558:.303)+.063*si(i),k===4937?.24:.142,.016,.283*s,(.321+.261*rand())*s,4))
 if(k===4784)rep(6,i=>box(wood,i*.254-.631,.68,.162,.031,1.127,.037))}
 else{if(k===3834)heart(0,.743,.074,.377,red)
 else if(k===5425){dot(orange,0,.674,.063,.419);dot(gold,0,.674,.093,.354);box(red,0,.674,.116,.185,.185,.016)}
 else if(k===3376){box(gold,0,.71,.058,.581,.581,.045,0,.785);bloom(0,.71,.101,.265,red,8,cream,0)}
 else{star(0,.726,.062,.345,white);rep(4,i=>box(cream,i*.34-.52,.34,.071,.23,.032,.026))}
 for(let t of pair)rep(4,i=>bloom(t*(.629+.05*si(i)),.262+i*.246,.079,.109,i%2?white:gold,6,orange,.097))}
 return .976}
 case 5467:case 5468:case 3565:case 5293:case 5286:case 5496:case 5022:case 5032:case 4855:{
 if(k===5467){disc(wood,.061,.362,.114,8);tube(honey,0,.371,0,.185,.112,.538,8);disc(wood,.69,.514,.111,8);disc(cream,.752,.441,.027,8);ring(gold,0,.768,0,.319,.016);return .966}
 if(k===5468||k===3565){let c=k===5468?wine:sand;legs(wood,.42,.526,.43,.042);slab(honey,.431,.706,.608);box(c,0,.543,0,.692,.164,.583,.064);for(let t of pair){pole(wood,t*.301,.742,-.247,.039,.644);box(wood,t*.346,.701,0,.061,.078,.604);pole(wood,t*.346,.568,.212,.031,.27)}
 if(k===5468){frame(0,.881,-.268,.62,.489,wood,c);dot(wood,0,1.071,-.269,.249,.1);star(0,1.089,-.206,.121)}
 else rep(3,i=>box(honey,0,.777+.118*i,-.254,.599,.081,.077))
 return .72}
 if(k===5293){tube(mint,0,.249,0,.071,.261,.482,4);box(rose,0,.477,0,1.615,.084,.331,.023,-.212);for(let t of pair){box(gold,t*.638,.557-t*.137,0,.308,.058,.387,.017,-.212);ring(white,t*.42,.705-t*.091,0,.106,.021,true)}return .98}
 if(k===5032){rep(5,i=>box(i%2?honey:sand,.202*i-.404,.146,0,.194,.076,1));for(let t of pair)box(wood,0,.066,.388*t,1,.127,.147,.028);return 1}
 if(k===4855){disc(blue,.121,.461,.206,18);disc(aqua,.228,.434,.025);rep(13,(i,t)=>ball(i%2?gray:ink,.439*si(t),.139,.439*co(t),.13,.129+.056*co(t),.13,0));twig(-.361,.21,-.176,-.238,.72,-.175,.049);rep(4,i=>bloom(-.322+.179*si(i*3),.466+i*.082,-.142,.083,rose));return .98}
 if(k===5286){stand(1.13,wood);tube(rose,0,1.209,0,.048,.533,.368,12);rep(10,(i,t)=>ball(i%2?white:rose,.457*si(t),1.034,.457*co(t),.156,.06,.159));ball(gold,0,1.387,0,.081);return .977}
 legs(pine,1.19,.88,.801,.032);rep(8,i=>tube(i%2?green:lime,i*.139-.486,1.184,0,.069,.069,1.129,8,0,0,1.57))
 for(let t of pair)box(pine,0,1.1,t*.44,1.118,.101,.087)
 if(k===5022){crate();rep(9,(i,t)=>fruit(.371*si(t),.51,.209*co(t),.139,i%2?red:orange))}
 else for(let t of pair)leaves(.368*t,1.24,0,5,.49)
 return .97}
 case 5454:case 5464:case 5317:case 3154:case 5238:case 5519:case 5386:case 4931:case 5422:{
 if(k===5454)rep(4,i=>book(.025*si(i),.069+i*.142,0,.768,.138,.538,[mint,red,honey,navy][i],.177*si(i*5)))
 if(k===5464||k===3154){book(0,.103,0,.783,.201,.945,k===3154?navy:rose);for(let t of pair)box(gold,0,.211,t*.353,.723,.015,.028)
 if(k===3154){ring(gold,0,.219,0,.189,.017);ball(aqua,0,.229,0,.093,.047,.086)}else box(cream,0,.214,0,.384,.019,.167)}
 if(is(5317,5238,5519)){for(let t of pair){let y=k===5317?.133:.064;box(k===5519?wood:navy,t*.255,y,0,.531,.067,.74,.012,t*(k===5317?.171:0));box(cream,.252*t,y+.052,0,.469,.079,.663,.012,t*(k===5317?.171:0));rep(6,i=>box(brown,.262*t,y+.097,.09*i-.208,.277,.012,.012,0,t*(k===5317?.171:0)))}
 if(k===5317){star(0,.491,0,.226);for(let t of pair)bloom(.281*t,.352,.032,.104,rose)}
 else{pole(ink,.373,.219,-.212,.098,.184);twig(.378,.276,-.211,.195,.791,0,.018,brown);if(k===5238)shape(new T.OctahedronGeometry(1,1).scale(.082,.264,.035),purple,.19,.769,.012,.4);else{twig(-.463,.179,.205,.18,.179,.251,.018,wood);twig(-.059,.174,.301,.159,.174,.247,.022,ink)}}}
 if(k===5386){rep(4,i=>book(.067*i,.027*i+.01,0,.397,.031,.531,i%2?mint:red,.19*i));ball(white,.211,.144,0,.095,.031,.095);for(let t of pair)ball(white,.211+.047*t,.146,-.084,.027,.015,.08)}
 if(k===4931){ball(honey,0,.078,0,.456,.074,.293);rep(6,(i,t)=>ball([gold,red,green,navy,white,purple][i],.316*si(t),.139,.192*co(t),.059,.024,.054));twig(-.326,.152,0,.401,.161,.233,.019);twig(.366,.157,.23,.469,.163,.258,.038,rose)}
 if(k===5422){box(cream,0,.179,0,.788,.349,.507,.054);box(brown,0,.357,0,.435,.012,.077);for(let t of pair)box(white,t*.087,.479,0,.205,.254,.052,.013,t*.39);bloom(.183,.178,.25,.125,gold,5,orange,0)}
 return k===5386?.476:.721}

 case 5515:case 4599:case 4540:case 4103:case 4606:{
 if(k===5515){stand(.49);ball(red,0,.917,0,.299,.519,.299);ball(cream,0,.927,.111,.239,.413,.227);for(let t of pair){dot(ink,t*.122,.664,.261,.039);tube(red,t*.105,1.461,0,.145,.038,.306,5,-t*.392);ball(orange,t*.27,1,.021,.154,.085,.085)}ring(red,0,.736,.312,.059,.016,true)}
 if(is(4599,4540)){disc(brown,.066,.387,.131);pole(wood,0,.838,0,.174,1.433);for(let y of [.324,1.404])pole(k===4599?red:ink,0,y,0,.187,.103);for(let t of pair)twig(0,1.124,0,.487*t,1.137+.084*t,.289,.067,honey);twig(0,.693,0,-.214,.522,.477,.07,honey);if(k===4599)bloom(0,.907,.173,.122,rose,5,gold,0)}
 if(k===4103){legs(wood,.442,.527,.471);slab(brown,.356,.731,.664);ball(red,0,.737,0,.472,.521,.472);for(let y of [.461,1.036]){pole(cream,0,y,0,.423,.067);rep(17,(i,t)=>ball(gold,.42*si(t),y,.42*co(t),.029,.029,.029,0))}for(let t of pair)twig(.264*t,1.102,.24,.129*t,1.102,-.246,.026);star(0,.754,.463,.111)}
 if(k===4606){tube(wood,0,.298,0,.446,.374,.595,16);disc(aqua,.599,.423,.019);for(let y of [.128,.479,.601])ring(brown,0,y,0,.376+y*.125,.023);bloom(-.158,.649,.04,.118,rose,5,gold,1.5)}
 return .884}
 case 5336:case 3780:case 4371:case 3470:case 5451:{
 if(k===5336){box(honey,0,.492,0,.713,.941,.46,.117);box(wood,0,.526,.208,.643,.721,.171,.079);box(sand,0,.713,.302,.608,.259,.086,.031)
 for(let t of pair){bucket(.394*t,.124,0,.128,pine,false);box(brown,.194*t,.571,.331,.062,.357,.067);box(gold,.194*t,.52,.382,.084,.084,.024)}tube(green,0,.993,0,.129,.129,.862,14,1.571);ring(brown,0,1.071,0,.113,.027,true)}
 if(k===3470){rep(6,i=>{let w=.889-i*.104;box(i%2?red:wine,0,.088+i*.159,0,w,.155,w,.03);box(gold,0,.091+i*.159,w/2,.103,.088,.024,0,.784)});dot(gold,0,1.127,0,.155);box(red,0,1.127,.023,.088,.088,.024)}
 if(k===5451){ball(orange,0,.414,0,.412,.334,.307);for(let t of pair){dot(ink,.175*t,.472,.285,.039);ball(cream,t*.386,.326,0,.096,.087,.078);ball(orange,.149*t,.102,0,.069,.121,.071)}ring(red,0,.352,.303,.054,.019,true);box(ink,0,.749,0,.284,.022,.046);dot(gold,0,.825,0,.133)}
 if(is(3780,4371)){box(k===3780?mint:purple,0,.314,0,.751,.625,.715,.038);slab(k===3780?rose:navy,.63,.834,.799,.114);box(gold,0,.359,0,.109,.711,.811);box(gold,0,.359,0,.847,.711,.106);for(let t of pair)ring(red,t*.113,.801,0,.116,.032,true);if(k===4371)star(0,.347,.422,.197);else heart(0,.34,.427,.154,rose)}
 return .757}
 case 3225:case 3553:case 4614:case 5430:case 4999:case 5003:case 3918:{
 if(k===5430){disc(cream,.264,.331,.524);for(let y of [.064,.512])ring(gold,0,y,0,.324,.023);disc(white,.546,.295,.044);ball(orange,0,.696,0,.073,.138,.067);tube(gold,0,.829,0,0,.058,.139);star(0,.276,.334,.121)}
 else if(k===4999){rep(9,(i,t)=>ball(i%2?purple:navy,.335*si(t),.115,.281*co(t),.179,.121,.186));ball(purple,0,.24,0,.349,.313,.29);rep(5,i=>ball(aqua,rand()*.36-.18,.351+.14*rand(),.212,.051))}
 else if(k===5003){can(0,0,0,.292,.864,brown,red);box(red,0,.351,.296,.051,.159,.023);box(red,0,.351,.296,.164,.05,.024)}
 else if(k===3918){ball(blue,0,.396,0,.391,.396,.391);pole(aqua,0,.801,0,.118,.239);pole(wood,0,.946,0,.087,.083);for(let i of [0,1,2])tube([honey,cream,orange][i],0,.129+.095*i,0,[.34,.385,.398][i],[.229,.34,.385][i],.096,20);dot(gold,.12,.516,.336,.097)}
 else{const c=k===3225?blue:k===3553?pine:rose
 legs(brown,.208,.31,.274,.051);ball(c,0,.334,0,.373,.249,.371);disc(gold,.528,.306);ball(c,0,.559,0,.286,.129,.286);ball(gold,0,.702,0,.058);for(let t of pair)ring(gold,.38*t,.447,0,.104,.026,true)
 if(k===3553)star(0,.342,.372,.091)
 else{bloom(0,.356,.362,.109,k===4614?white:rose,5,gold,0);route(gold,[[.254,.423,0],[.393,.64,0],[.287,.917,0],[.159,.921,0]],.033);twig(.157,.92,0,.049,.863,0,.022,orange);ball(cream,.223,.924,0,.076)}}
 return is(5430,5003)?.507:.688}
 case 3569:case 3600:case 3604:case 3922:case 3935:case 3937:case 3945:case 5282:{
 if(k===3569){tube(aqua,0,.385,0,.253,.334,.757,16);ring(white,0,.758,0,.258,.029);ring(blue,.294,.428,0,.178,.042,true);tube(white,-.237,.714,0,.114,.04,.182,7,.848);bloom(0,.382,.298,.123,white,6,gold,0)}
 if(k===3600){tube(wood,0,.318,0,.43,.344,.636);tube(wood,0,.929,0,.344,.43,.586);for(let y of [.127,.534,.683,1.116])ring(ink,0,y,0,y<.2||y>1?.365:.424,.027);dot(cream,0,.869,.398,.154);star(0,.868,.42,.098,orange);dot(gold,0,.32,.418,.059,.184);pole(gold,0,.269,.511,.037,.116)}
 if(k===3604||k===3945||k===3935){slab(k===3935?wood:cream,.057,1,.596,.113)
 rep(3,i=>{let x=i*.302-.302;if(k===3935)can(x,.113,0,.124,.41+.197*si(i*2),[red,gold,brown][i],white)
 else if(k===3604){pole(white,x,.146,0,.144,.046);fruit(x,.284,0,.123,[red,green,orange][i])}
 else{tube([rose,orange,mint][i],x,.341,0,.136,.098,.46);pole(white,x,.583,0,.141,.033);twig(x,.585,0,x+.063,.788,0,.015,red)}})}
 if(k===3937)rep(5,i=>{tube(white,0,.134+.073*i,0,.379,.199,.26);ring(red,0,.267+.073*i,0,.374,.012)})
 if(k===3922){box(cream,0,.243,0,.674,.483,.584,.046);slab(white,.494,.739,.631);box(red,0,.264,0,.133,.549,.643);dot(gold,0,.289,.335,.119);route(wood,[[-.275,.513,0],[-.22,.773,0],[.22,.773,0],[.275,.513,0]],.018)}
 if(k===5282){disc(gold,.045,.193);pole(gold,0,.503,0,.023,.962);ring(gold,0,1.023,0,.076,.016,true);rep(3,j=>{let r=.432-.087*j,y=.133+j*.322;disc(rose,y,r,.037);ring(gold,0,y,0,r,.012);rep(6-j,(i,t)=>{let x=(r-.125)*si(t),z=(r-.125)*co(t);pole(honey,x,y+.066,z,.087,.101);ball(white,x,y+.133,z,.086,.063,.087);ball(red,x,y+.2,z,.034)})})}
 return k===3600?.813:.677}
 case 3594:case 4156:{
 const c=k===3594?blue:wood
 for(let t of pair){
 route(c,[[-.808,.426,0],[-.526,.303,.25*t],[0,.276,.316*t],[.526,.303,.258*t],[.808,.435,0]],.062)
 for(let j=0;j<3;j++)route(j===2?c:honey,[[-.768,.35-j*.062,0],[-.459,.23-j*.065,(.24-.021*j)*t],[0,.21-.062*j,(.306-.019*j)*t],[.459,.23-j*.065,(.24-.021*j)*t],[.768,.35-j*.062,0]],.052)
 box(honey,t*.352,.226,0,.168,.049,.479)
 }
 ball(wood,0,.082,0,.671,.094,.265);twig(-.646,.434,-.288,.625,.418,.397,.025,sand);box(sand,.588,.411,.389,.294,.028,.099,.011,0,-.489);for(let t of pair)box(honey,-.66*t,.365,0,.19,.05,.317,.018,-.17*t);rep(5,i=>box(honey,.217*i-.43,.158,0,.209,.037,.471))
 if(k===3594){pole(wood,-.248,.61,0,.024,.973);box(red,-.144,.968,0,.187,.146,.013);ring(orange,.319,.27,.319,.142,.037,true)}
 else{tube(lime,0,.302,0,.052,.181,.135,12);pole(pine,0,.237,0,.184,.028);pole(wood,0,.202,0,.156,.049);pole(brown,0,.374,0,.047,.026)}
 return .971}
 case 4188:case 4190:case 4192:case 4194:case 4196:case 5162:case 5164:case 5166:{
 if(k===4196){box(white,0,.373,0,.746,.746,.746,.109)
 for(let t of pair){for(let j of pair){dot(red,t*.199,.373+j*.199,.376,.054);tube(ink,t*.374,.373+j*.194,j*.186,.056,.056,.02,12,1.57);pole(ink,.199*t,.754,.179*j,.052,.02)}pole(ink,.196*t,.754,0,.051,.02)}
 dot(red,0,.373,.376,.054);return .704}
 if(k<5000){const c=[red,blue,gold,green][(k-4188)/2];disc(c,.084,.359,.168);ring(white,0,.149,0,.354,.014);tube(c,0,.379,0,.135,.311,.454);ball(c,0,.746,0,.242);star(0,.742,.233,.103,white);return .663}
 const j=(k-5162)/2,h=.837-.187*j,c=[gold,gray,honey][j]
 box(green,0,h/2,0,1,h,.813,.046);slab(lime,h,1.033,.869);dot(c,0,h*.51,.412,.179)
 for(let i=0;i<=j;i++)box(white,(i-j/2)*.073,h*.51,.444,.04,.16,.017)
 return .911}
 case 4087:case 3768:case 4778:case 5142:case 5140:case 5138:case 4283:{
 if(k===4087){disc(gray,.077,.448,.147,8);box(sand,0,.654,0,.576,1.089,.411,.112);rep(3,i=>star(0,.362+.283*i,.207,.109,red,4));ring(red,0,1.09,0,.306,.027);return .809}
 if(k===3768){ball(gray,0,.351,0,.437,.363,.398);for(let t of pair){ball(gray,t*.337,.137,.144,.145);dot(ink,.123*t,.393,.369,.042)}tube(rose,0,.778,0,.036,.128,.273,6);return .671}
 if(k===5140||k===5138){for(let t of k===5140?[0]:pair){let x=t*.319
 ball(white,x,.22,0,.269,.209,.278);ball(white,x,.431,.114,.197);for(let j of pair){dot(ink,x+.088*j,.461,.278,.024);ball(aqua,x+j*.206,.23,0,.071,.106,.126)}
 ball(orange,x,.399,.333,k===5140?.123:.058,.045,.087);if(k===5140)star(x,.658,.141,.091)}return k===5140?.631:.872}
 if(k===4283){legs(wood,.331,.523,.394);rep(12,(i,t)=>ball(cream,.281*si(t),.497+.056*si(3*t),.196*co(t),.213));ball(honey,0,.684,.322,.266);for(let t of pair){ring(gold,t*.243,.809,.448,.154,.058,true);dot(ink,t*.09,.7,.563,.032)}star(0,.947,.378,.098,red);return .939}
 ball(white,0,.429,0,.427,.432,.424);ball(white,0,.992,0,.346);disc(red,.761,.311,.091)
 for(let t of pair){dot(ink,t*.126,1.033,.312,.037);if(k===4778)twig(.29*t,.563,0,.614*t,.829,0,.042);else{ball(aqua,t*.332,.783,0,.153,.299,.177);tube(blue,.216*t,1.317,0,0,.112,.302,7,-.351*t)}}
 if(k===4778){tube(orange,0,.991,.426,.008,.066,.241,9,0,0,1.571);disc(ink,1.287,.337);disc(ink,1.425,.218,.254);disc(red,1.355,.224,.071);for(let y of [.31,.532])dot(ink,0,y,.406,.042)}
 else{ball(aqua,0,.937,.293,.136,.063,.06);disc(blue,.044,.48)}
 return .937}

 }
}
const keys=new Set(JSON.parse(fs.readFileSync('decor-keys.json')))
function build(a){
 if(!keys.has(a.key))return null
 reset(Number(a.key.slice(1))*711)
 let ratio=model(a)
 if(!ratio||!parts.length)return null
 return {parts,ratio,type:'concept',revision:8}
}
const list=JSON.parse(fs.readFileSync('catalog.json')).filter(a=>keys.has(a.key))
const missing=[]
for(const a of list){
 const m=build(a);if(!m){missing.push(a.key);continue}
 const b=new T.Box3()
 for(const g of m.parts){
 if(!g.attributes.position.array.every(Number.isFinite)||!g.attributes.color.array.every(Number.isFinite))throw Error(a.key)
 g.computeBoundingBox();b.union(g.boundingBox)
 }
 const size=b.getSize(new T.Vector3())
 const height=size.y*m.ratio*Math.min(a.dims[0]/size.x,a.dims[1]/size.z)
 if(height>2.65)console.log(a.key,'tall',height)
}
console.log('valid',list.length-missing.length,'missing',missing.length)
if(!process.argv.includes('--test')){
 if(missing.length||list.length!==222)throw Error(missing)
 await bake(build)
}
