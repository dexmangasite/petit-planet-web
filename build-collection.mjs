import {T,parts,reset,rand,shape,box,ball,tube,tau,co,si,wood,green,lime,gold,twig,leaves,bloom,cream,brown,pine,red,ring,route,relief} from './geometry.mjs'
import {white,ink,gray,blue,aqua,rose,orange,honey,mint,sand,wine,navy,purple,pair,rep,slab,disc,dot,pole,legs,stand,star,heart,frame,grille,can,bucket,crate,book,fruit,pumpkin,prize,plant} from './pieces.mjs'
import {bake} from './bake-assets.mjs'

// Coordinates in tiles, front faces +Z. Use actual spans for the large furniture.
const stone='#cfa88c',dark='#493736',jade='#216955',leaf='#6aa240',pink='#ffb7c3',sky='#96d9ed',lav='#c497de',oak='#cb8855',bone='#fff1cf',steel='#56575d',tan='#e4ba8c',water='#53c8d0'
const shade=(c,f=.64)=>new T.Color(c).multiplyScalar(f)
const mix=(a,b,t=.45)=>new T.Color(a).lerp(new T.Color(b),t)
const along=(n,w,fn)=>rep(n,i=>fn(w*((i+.5)/n-.5),i))
const pi=Math.PI
function arc(c,x,y,z,r,w,from=0,to=pi){
 route(c,Array.from({length:13},(_,i)=>[x+r*co(from+(to-from)*i/12),y+r*si(from+(to-from)*i/12),z]),w)
}
function slant(c,x,y,z,X,Y,Z,r=.04){twig(x,y,z,X,Y,Z,r,c)}
function wheels(y,z,r,c=ink){
 for(let i of pair){dot(c,i*.34,y,z,r,.1);dot(gray,i*.34,y,z+.054,r*.52)}
}
function spokes(c,x,y,z,r,n=8){rep(n,(_,a)=>slant(c,x,y,z,x+si(a)*r,y+co(a)*r,z,.023))}
function louvers(c,y,z,w,h,n){along(n,w,x=>box(c,x,y,z,w*.68/n,h,.035))}
function bunting(y,w,n=6){along(n,w,(x,i)=>relief(i%2?cream:mint,[[-w*.42/n,0],[w*.42/n,0],[0,-.15]],x,y,.39,.016,.003))}
function sprig(x,y,z,c,r=.15){leaves(x,y,z,5,r*1.9);bloom(x,y+r*.49,z,r,c,6,gold,.56)}
function flowerSeat(y,r,c,b){
 rep(10,(_,a)=>shape(new T.IcosahedronGeometry(1,1).scale(.32*r,.54*r,.19*r),c,si(a)*r*.69,y,co(a)*r*.69,0,a,.69))
 ball(b,0,y,0,r*.58,r*.28,r*.58)
}
function peak(c,y,w,d,h){
 for(const s of pair)box(c,s*w/4,y+h*.5,0,Math.hypot(w/2,h),.07,d,0,-s*Math.atan2(h,w/2))
}
function scene(a){
 const k=+a.key.slice(1),[W,D]=a.dims,w=W*.95,d=D*.93,t=a.mtype,name=a.en
 const is=(...ids)=>ids.includes(k),has=re=>re.test(name)
 let [c=oak,b=cream]=a.colors
 const paint=(v,...ids)=>{if(is(...ids))c=v}
 paint(red,3687,3689,3686,4383,3926,4000,3836,3832,4072,4082,4099,5111,5085,5095,5101,5093,5079,5083,5081,4241,4287,5012,4186)
 paint(jade,3371,3380,3365,3990,3994,4006,4756,4762,4769,5378,4746,5443,5382,5374,5338,5285,5228)
 paint(blue,4121,4125,4119,5144,5345,5417,5171,5306,5277,5132,5126,4786)
 paint(gold,5424,5423,5426,5527,4835,4112,4566,4526,3770,4628,4520,4245,5270,5273,4413,4404,5261,3812,4253,5290)
 paint(rose,5274,5054,5058,3700,5062,4724,4184,4665,5267)
 paint(purple,5276,4327,4329,4457)
 paint(ink,4295,4297,4355,4748,5365,3235)
 paint(white,4433,4435,3931,4947,5456,5134,5146,4921,4694,4908,4734,5136,5123,5363,5387,4373)
 paint(mint,4323,4004,4583,5407,4728,4906,5331,3094)
 paint(sky,4303,4301)
 paint(orange,4307,3969,4285,3608,4867,4132,5097,5291)
 paint(tan,4443,3892,5465,4977,4971,4967,4981,4493,4487,4479,4481,4489,4995,5030,5353,5354,5355,5352,4722,4170,5455,5461)
 paint(brown,4863,4033,3998,4008,4002,3822,3830,3585,4097,5103,4704,4700,4920,3202,3814,4678,4311,4742,5469,4536,5433)
 paint('#eed1c3',4046,3836,3832,4309)
 paint('#977656',4843,4471)
 paint('#9b835b',5252)
 paint('#9bbb9a',3883,4694)
 paint('#f0efe9',3955,4554)
 paint('#8faed4',4917,4912)
 paint('#9a9c62',4495)
 paint('#3c302c',5381)
 paint('#ae3f37',4287,4235)
 paint('#efc857',4289)
 paint('#3c4a39',4704)
 paint('#3e7c5a',5389,4581)
 paint('#bf8042',4782)
 paint('#e5bd77',4449)
 const trim=shade(c,.52)
 if(is(3822,4526,4006,5465,4756,4226,5455,4769,4762)){
  const H=k===5455?1.44:k===4769?1.268:k===5465?.814:k===4006?1.334:k===4762?.803:.898
  const x=k===4769?1.548:w,z=Math.min(d,k===5455?.47:.789)
  if(is(4769,4762,5455,4006)){
   let store=k===4006,back=k===5455?tan:store?oak:jade
   if(k===5455)box(tan,0,H/2,-z*.43,x*.698,H,.072)
   else for(let i of pair)box(back,i*x*.452,H/2,-z*.366,.076,H,.104)
   for(let h of [.071,H*.482]){
    box(is(5455)?bone:tan,0,h,0,x,.101,z,.017)
    if(k===5455){
     along(6,.838,(u,j)=>{let height=.381+rand()*.139
      box([sky,cream,pink,jade,lav,gold][j],u,h+height/2+.056,0,.116,height,.346,0,j===5?-.22:0)
      box(white,u,h+.161,.177,.092,.022,.014)})
    }else if(store){
     if(h<.1)along(8,x*.845,(u,j)=>box(j%2?jade:green,u,.361,.236,x*.103,.482,.071))
     else {box(wood,-.321,h+.191,0,.879,.29,.515);grille(-.322,h+.184,.276,.808,.249,3,honey);for(let i of pair)can(.389+i*.132,h+.057,0,.123,.444,red)}
    }else if(k===4769){
     if(h<.1){bucket(-.378,.136,0,.219,wood,false);box(cream,.329,.344,0,.356,.433,.319);bloom(.336,.39,.169,.074,leaf)}
     else{bucket(.356,h+.053,-.05,.227,white,false);leaves(.356,h+.285,-.05,7,.716);box(tan,-.267,h+.101,0,.473,.083,.341)}
    }
   }
   if(store)box(oak,0,H,-z*.36,x,.076,.074)
   if(k===4762)for(let i of pair){bucket(i*.204,.13,.144,.199,wood,false);leaves(i*.204,.304,.158,7,.82,i<0?jade:green);leaves(i*.204,.462,-.187,5,.576)}
   if(is(4769,4762))for(let i of pair)box(jade,i*x*.452,H*.291,z*.407,.073,H*.584,.076)
  }else if(k===5465){
   for(let s of pair)box(tan,s*.422,H/2,0,.104,H,z,.021)
   box(shade(tan),0,H*.45,-z*.362,.786,H*.764,.089);box(tan,0,H*.72,0,.807,.102,z)
  }else{
   const first=is(4226,4756),body=k===4526?gold:k===3822?brown:k===4756?pine:wood
   const top=k===3822?gray:k===4526?bone:tan
   for(let s of pair)box(body,s*w*.438,.398,0,w*.092,.796,z*.921)
   box(body,0,.445,-z*.35,w*.81,.716,.105);box(top,0,.843,0,w,.151,z,.036)
   if(first){
    box(tan,0,.134,0,w*.816,.078,z*.881)
    box(body,.312,.477,0,.073,.663,z*.853)
    for(let j of pair){
     box(k===4756?tan:oak,.58,.461+j*.143,0,.449,.258,.615)
     box(cream,.58,.457+j*.143,.326,.148,.052,.042)
    }
    along(6,.891,(u,i)=>box([purple,pink,jade,gold,blue,bone][i],u-.278,.338,0,.128,.314,.41))
    if(k===4756){
     frame(0,1.379,-.322,1.898,1.081,pine,leaf);frame(.277,1.523,-.236,.397,.414,lav,bone)
     for(let i of pair){pole(oak,-.56+i*.185,1.527,-.208,.046,.41);ball(gray,-.56+i*.185,1.246,-.198,.081,.152,.029)}
    }else{
     box(lime,0,.923,0,1.094,.021,.562)
     for(let i of pair)can(-.694+i*.091,.917,-.11,.083,.26,i>0?red:blue)
     bucket(.682,.918,0,.118,rose,false);along(4,.173,(x,i)=>pole(i%2?ink:gold,.682+x,1.17,0,.016,.341+rand()*.152))
     route(ink,[[.737,.92,-.263],[.751,1.584,-.246],[.523,1.847,-.229],[.304,1.661,-.229]],.032);tube(steel,.304,1.632,-.229,.055,.149,.163)
     box(gray,-.602,.957,.313,.429,.076,.068)
    }
   }else{
    for(let i of pair){
     let height=k===4526?.303:.643
     box(k===3822?oak:gold,i*w*.205,.772-height/2,0,w*.389,height,z*.894,.026)
     dot(k===3822?orange:wood,i*w*.113,.65,z*.46,.039)
    }
    if(k===4526){box(tan,0,.128,0,w*.832,.08,.716);box(bone,0,1.131,-.34,w,.46,.073);box(oak,.348,.969,0,w*.399,.061,.407);box(gray,.425,1.019,0,.347,.037,.071)}
    else {box(gold,0,.455,.374,.047,.649,.037);box(trim,-w*.206,.434,.36,w*.391,.034,.038)}
   }
  }
 }else if(is(4967,4977)){
  if(k===4967){
   for(let s of pair){tube(stone,s*.61,.29,0,.22,.197,.53,7);tube('#899449',s*.61,.055,0,.194,.21,.11,7)}
   box(stone,0,.596,0,1.88,.31,.82,.14);box(tan,0,.73,0,1.75,.07,.72,.035)
  }else{
   tube(stone,0,.19,0,.42,.33,.34,16);tube(tan,0,.49,0,.36,.42,.29,16)
   disc(stone,.65,.36,.08);ring(tan,0,.637,0,.36,.022)
  }
 }else if(is(5270,5236)){
  disc(trim,.059,.46,.11);arc(c,0,.72,0,.432,.045)
  for(let s of pair)pole(c,s*.432,.406,0,.045,.66)
  pole(gold,0,1.06,0,.027,.17)
  if(k===5270){
   route(mint,[[.43,.08,0],[.44,.9,0],[.35,1.13,0],[0,1.16,0]],.055)
   ball(gold,0,.66,-.13,.38,.4,.2);leaves(0,.38,0,6,.54)
  }else{
   arc(oak,0,.62,-.04,.392,.035,0,tau);along(5,.63,x=>pole(oak,x,.62,-.18,.021,.58))
   grille(.01,.684,-.16,.61,.489,4,tan)
  }
  for(let i of pair)slant(brown,.32*i,.35,0,.4*i,.71,0,.019)
  ball(is(5270)?orange:sky,0,.378,.03,.37,.133,.31)
 }else if(is(4267,4373)){
  for(let s of pair){
   for(let z of pair)slant(k===4373?leaf:oak,s*.81,0,z*.39,s*.81,1.37,0,.1)
   box(k===4373?mint:brown,s*.81,.09,0,.2,.16,.91)
   for(let z of pair)slant(brown,s*.54,.47,z*.24,s*.72,1.3,0,.029)
  }
  box(k===4373?mint:oak,0,1.34,0,1.86,.13,.13)
  if(k===4373){slab(white,.44,1.17,.55);box(bone,0,.698,-.26,1.15,.52,.09,.04,0,0,-.16)}
  else along(11,1.16,x=>box(tan,x,.35+x*x*.52,0,.092,.06,.52,0,x))
 }else if(is(5387,5477,5363,4083)){
  if(is(5363)){
   along(3,.99,x=>{box(white,x,.455,.04,.3,.09,.47,.04);box(white,x,.69,-.19,.29,.5,.1,.04,0,0,-.16)})
   legs(steel,.42,.74,.32,.03)
  }else if(is(5477)){
   for(let s of pair)box(wood,s*1.04,.73,0,.14,1.46,.72,.07)
   slab(leaf,.53,2.4,.86,.18)
   for(let i=0;i<4;i++)ball([cream,lime,green,jade][i],0,1.42+i*.22,0,1.42-i*.14,.41,.47)
   leaves(0,2.3,0,4,.63)
  }else if(is(5387)){
   for(let s of pair)box(steel,s*.83,1,0,.11,2,.11)
   frame(0,1.14,-.22,1.52,1.37,gray,white);grille(0,1.13,-.14,1.17,.76,6,navy)
   box(navy,0,2,0,1.98,.1,.95);slab(oak,.52,1.84,.45)
  }else{legs(oak,.38,.82,.62);slab(cream,.43,.98,.7,.17);frame(0,.78,-.291,.91,.65,red,gold);heart(0,.8,-.22,.19)}
 }else if(is(4080,5144,5267)||t==='Ghế Nằm'){
  for(let s of pair){
   if(is(4080,5144,5267,5279))route(is(5144)?blue:brown,[[s*.27,.24,-.45*d],[s*.27,.06,0],[s*.27,.24,.45*d]],.048)
   else for(let i of pair)slant(oak,s*.36,0,i*.32*d,s*.36,.42,i*.23*d,.052)
  }
  if(is(4080)){
   ball(white,0,.45,0,.23,.21,.37);box(red,0,.61,0,.38,.106,.33,.04)
   ball(bone,0,.74,.29,.18,.26,.17);ball(white,0,.69,.41,.16,.1,.1)
   for(let s of pair){ball(ink,s*.15,.78,.37,.023);tube(tan,s*.104,.994,.26,.012,.058,.15)}
  }else{
   const f=is(4592)?lime:is(4560)?sky:is(3622)?red:is(5279)?mint:c,width=Math.min(w,1.12)
   box(trim,0,.319,0,width,.1,d)
   along(10,d,(z,i)=>box(i%2&&is(4560,4592,5144)?bone:f,0,.41,z,width*.971,.085,d*.098))
   if(!is(5144)){
    box(f,0,.65,-d*.34,width,.67,.14,.06,0,0,-.43)
    box(bone,0,.81,-d*.33,width*.7,.23,.22,.09,0,0,-.43)
    if(is(5279,5267,3622))bloom(0,.93,-d*.305,.223,pink)
   }
  }
 }else if(t==='Ghế Đơn'){
  const seat=is(4054,3926,4487,5456,4033,4835,5103,4947,4433,4443,4863,4706,4921,4435,3931,5527,5353)
  if(is(4581,4198,4665,5263,4507,5054,5261,5331,5476)){
   const shell=k===4581?'#7ba521':is(4198,5476)?'#89b835':is(4507)?orange:c
   ball(shell,0,.38,0,.48,.36,.459);ball(shell,0,.65,-.22,.459,.45,.265)
   for(const s of pair){
    ball(shell,.362*s,.493,0,.136,.254,.356)
    if(is(4665,5263,5054)){tube(is(5263)?brown:pink,s*.24,1,-.21,.028,.116,is(5054)?.46:.24);dot(brown,.13*s,.406,.44,.032)}
   }
   ball(is(4507)?navy:is(4581,4198)?gold:bone,0,.536,.107,.37,.165,.31)
   if(is(5261,5331,4507))star(0,.86,.04,.115)
   if(k===4581)rep(9,i=>dot(cream,.354*si(i*.34-1.36),.41,.459*co(i*.34-1.36),.019))
   if(is(5476))leaves(.06,1,-.22,4,.37)
  }else if(is(3219,5030)){
   ball(c,0,.159,0,.47,.163,.47)
   rep(5,i=>ring(i%2?cream:tan,0,.3-i*i*.003,0,.092*(i+1),.023))
   if(is(3219))bloom(0,.32,0,.21,rose,5,gold,pi/2)
  }else if(is(5085,5314,5290,4072)){
   tube(is(5314)?tan:is(5290)?jade:orange,0,.25,0,.21,.259,.49)
   if(k===5290)flowerSeat(.56,.47,orange,gold)
   else {tube(is(5314)?oak:c,0,.54,0,.45,.47,.211,18);disc(is(5314)?tan:is(4072)?cream:red,.66,.441)
    if(!is(5314))bloom(0,.7,0,.18,gold,6,cream,pi/2)}
  }else if(is(4404,3094)){
   ball(is(4404)?blue:mint,0,.326,0,.43,.175,.44);ball(cream,0,.36,.305,.268,.255,.178)
   for(let s of pair){ball(ink,s*.115,.383,.463,.02);ball(cream,s*.106,.68,.235,.075,.27,.073)}
   legs(tan,.24,.52,.54)
  }else{
   const leg=is(3926)?gray:is(5456,4995,4443)?tan:is(5527,5103,4863)?brown:trim
   const fabric=is(5456)?gray:is(5103,4921,5353)?bone:is(4443,4487)?gold:c
   if(is(3926,4921)){
    for(let s of pair)for(let j of pair)slant(leg,s*.376,.018,j*.38,s*.376,j===1?1.035:.49,j===1?-.36:.342,.051)
   }else if(is(4706)){disc(ink,.048,.39);pole(steel,0,.28,0,.063,.49)}
   else legs(leg,.47,.633,.564,seat?.054:.082)
   if(is(4995,4443,4433,4947,5020,3776,4054))disc(fabric,.518,.458,.157)
   else box(fabric,0,.514,0,.87,.174,.761,.061)
   if(is(4112,4295,4327,4323,4307,4301,4479))for(let s of pair)for(let j of pair)pole(trim,s*.208,.603,j*.15,.025,.018)
   if(k===4000)for(let s of pair)arc(red,0,.128,s*.298,.316,.069)
   if(k===5353)ring(oak,0,.069,0,.439,.041)
   if(k===5527)for(let s of pair)box(cream,0,.973,-.27,.657,.021,.024,0,s*.602)
   if(k===4443)for(let s of pair)ball(tan,.413*s,1.145,-.364,.086)
   if(is(3371,3687,3832,4121,5424)){
    box(trim,0,.367,0,.736,.097,.697);box(c,0,.476,.372,.429,.069,.058)
   }
   if(seat){
    for(let s of pair){
     if(is(3926,5456))box(leg,s*.327,.795,-.329,.067,.602,.075,.021,0,0,-.132)
     if(!is(3926,4706,5456))slant(leg,s*.313,.47,-.297,s*.411,1.122,-.36,.061)
     if(is(5527,4921,5353,4435)){pole(leg,s*.397,.654,.253,.038,.317);box(leg,s*.397,.813,0,.103,.079,.68,.03)}
    }
    if(is(4947,5353,4435)){
     arc(leg,0,.834,-.348,.39,.044)
     if(k===4947)rep(3,i=>ring(leg,(i-1)*.2,.879,-.341,.127,.026,true))
     else {grille(0,.851,-.374,.629,.47,6,leg);louvers(leg,.86,-.344,.57,.56,6)}
    }else if(is(5456,3926,5527,4706,4054,4921))box(c,0,.941,-.341,.806,is(3926,4054)?.252:.514,.131,.054,0,0,-.181)
    else {box(leg,0,1.08,-.341,.878,.145,.116,.04);louvers(leg,.797,-.338,.632,.49,3)}
   }else if(is(4247))box(tan,0,.774,-.327,.88,.51,.145,.07)
   if(is(3776,4995,4033,4863,4054))bloom(0,.608,0,.209,is(4033)?red:bone,7,gold,pi/2)
  }

 }else if(is(4411,5230,3585,3608,3939,4091,4093,4740,4833)){
  const cart=is(3939,4740,4091,4093),x=w*.449,h=is(4411,4833)?1.83:1.58
  if(cart)wheels(.156,.327,.17)
  box(is(4411)?blue:c,0,.49,0,w,.503,.64,.03)
  box(is(4411)?sky:trim,0,.74,0,w,.114,.729)
  if(is(3585,3608)){
   box(k===3585?blue:tan,0,.718,.378,.81,.25,.052)
   frame(0,.371,.339,.782,.34,trim,dark)
   for(let i of pair){box(trim,i*.377,.359,.387,.073,.696,.093);frame(i*.151,.391,.406,.264,.143,i>0?sky:green,cream)}
  }
  else louvers(tan,.475,.327,w,.412,9)
  for(let s of pair)box(is(3939)?gray:wood,s*x,h/2,-.189,.092,h,.093)
  peak(is(4411)?mint:k===3585?wine:k===3608?sand:c,h,w,.81,.149)
  if(is(3585,3608))along(11,w,u=>box(k===3585?'#ad626b':sand,u,h+.067,0,w*.077,.122,.84,.028))
  if(is(4411,4833))bunting(h,w)
  if(cart||k===5230)along(4,w*.76,(u,i)=>{can(u,.808,0,.083,.24,i%2?mint:red);ball(cream,u,h-.115,.21,.065)})
 }else if(is(3924,5469)||t==='Bàn Sách'||t==='Bàn Ăn'||t==='Bàn Để Đồ'||t==='Bàn Trà'){
  let h=is(4431,3892)?.61:.86
  if(has(/Round|Faceted|Cloudstone|Wooden Stand/)||is(3892,4245)){
   const r=Math.min(w,d)*.5
   tube(is(3666)?blue:is(5095)?orange:trim,0,h*.48,0,r*.27,r*(k===3892?1:.49),h*.94)
   disc(c,h-.067,r,.153,24)
   if(is(4429,4471,4431,4245)){
    tube(is(4471)?gold:bone,0,h*.601,0,r*.91,r,h*.626,24)
    rep(24,(_,u)=>ball(c,r*.958*si(u),h*.71,r*.958*co(u),r*.112,.17,r*.112,0))
    disc(is(4471)?pink:white,h+.02,r,.036,24)
   }else if(k===5095)bloom(0,h+.02,0,r*.398,gold,8,cream,pi/2)
   else ring(tan,0,h+.011,0,r*.801,.025)
  }else{
   const depth=Math.min(d,.97)
   if(is(3924,5469))for(let s of pair)for(let i of pair)slant(steel,s*w*.39,0,depth*.41*i,-s*w*.39,h,depth*.41*i,.066)
   else legs(trim,h,w*.861,depth*.79,.068)
   slab(is(3924)?gray:c,h-.065,w,depth,.13)
   if(k===3924)slab(tan,h-.002,w*.866,depth*.85,.017)
   if(is(4867,4481,5001)){
    frame(0,1.146,-depth*.434,w,.68,c,tan)
    along(5,.69,(x,i)=>box(i%2?bone:oak,x,1.081,-.285,.113,.399,.151))
   }else if(is(4618,4704,4920,4355))for(let i of pair){
    box(trim,i*w*.342,.384,0,w*.304,.759,depth*.886)
    for(let j of pair){box(c,i*w*.342,.398+j*.17,depth*.449,w*.256,.321,.028);box(tan,i*w*.342,.398+j*.17,depth*.479,.145,.032,.05)}
   }
  }
 }else if(is(4971)){
  box(stone,0,.088,0,.585,.176,.585)
  tube(stone,0,.327,0,.297,.35,.37,4,0,pi/4)
  box(stone,0,.561,0,.79,.168,.79,.031)
  box(cream,0,.811,0,.501,.39,.501);frame(0,.441,.309,.399,.17,stone,tan);frame(0,.811,.26,.263,.183,wood,bone)
  for(let s of pair)for(let j of pair)box(tan,s*.266,.808,j*.266,.106,.379,.108)
  for(let i of pair)box(stone,i*.239,.815,0,.085,.369,.038)
  tube(stone,0,1.074,0,.254,.685,.247,4,0,pi/4);ball(tan,0,1.239,0,.101)
 }else if(k===5024){
  tube(gray,-.052,.178,.08,.408,.298,.354);pole(water,-.052,.353,.08,.361,.01)
  pole(pine,.276,.538,-.241,.115,1.076)
  for(let h of [.47,.778,1.05])pole(lime,.276,h,-.241,.126,.047)
  slant(leaf,.276,.799,-.24,0,.686,.148,.089);pole(aqua,0,.53,.15,.016,.352)
  sprig(-.188,.341,.233,rose,.077)
 }else if(is(5479,5276,5097,4095,5126,5377,4604)){
  const r=Math.min(w,d)/2
  disc(trim,.077,r*.67,.142)
  tube(trim,0,.268,0,r*.233,r*.533,.336)
  if(k===5097){
   tube(wood,0,.248,0,.418,.498,.371,10);disc(water,.443,.367)
   rep(9,i=>{let u=1.119+i*.506
    tube(i%2?oak:honey,.375*si(u),.846,.375*co(u),.094,.118,1.411+.108*co(u),8)})
   for(let j of pair){
    const y=.917+j*.23
    pole(orange,j*.174,y,0,.169,.106);pole(water,j*.174,y+.057,0,.149,.014)
    pole(aqua,j*.174,y-.214,.102,.023,.441)
   }
  }else if(k===5479){
   rep(5,(_,a)=>shape(new T.CylinderGeometry(r*.382,r*.262,.268,5),cream,r*.6*si(a),.374,r*.6*co(a),0,a))
   disc(aqua,.512,r*.742);pole(leaf,0,.728,0,.256,.506);ball(mint,0,1.094,0,.389);leaves(0,1.433,0,4,.427)
   rep(5,(_,a)=>route(water,[[0,1,0],[.38*si(a),1,.38*co(a)],[.56*si(a),.501,.56*co(a)]],.021))
  }else{
   tube(k===5377?'#544523':c,0,.461,0,r,r*.501,.259,22)
   disc(k===5377?'#776343':water,.591,r*.93,.014)
   ring(trim,0,.594,0,r*.958,.031)
   if(k===5276){disc(navy,.621,.783,.094);flowerSeat(.844,.948,purple,lav);flowerSeat(1.034,.565,lav,water);rep(6,(_,a)=>ball(cream,.39*si(a),1.205,.39*co(a),.048))}
   if(is(4095,5126,5097)){
    pole(trim,0,.958,-.176,.089,.744)
    if(k===5126){star(0,1.689,-.176,.18,white,6);flowerSeat(.705,.638,sky,blue)}
    if(k===4095)bloom(-.361,.56,.179,.279,rose,9,gold,1.26,2)
    for(let i=1;i<=2;i++){let y=.582+.369*i
     tube(c,0,y,-.176,r*.596,r*.23,.185);pole(aqua,0,y+.095,-.176,r*.54,.013)
     pole(water,0,y-.163,r*.49-.177,.035,.411)}
    ball(b,0,1.548,-.176,.157)
   }
   if(k===4604)rep(5,i=>ball(steel,0,.677+i*.072,0,.183-i*.023,.095,.144))
  }
 }else if(is(5285,4417,5188,5490,5478,5190,5132,5277,5306)){
  const r=w*.425,h=is(5285,5478)?1.191:2.064
  if(is(5285,4417)){
   tube(trim,0,.09,0,r*1.16,r*1.16,.179,20);disc(k===5285?mint:tan,.186,r*1.1,.035)
   ball(k===5285?jade:blue,0,h*.547,-.28,r*1.143,h*.536,.186)
   ball(k===5285?mint:sky,0,h*.548,-.131,r*.993,h*.47,.064)
   arc(k===5285?leaf:wine,0,h*.56,-.08,r*1.017,.043)
   rep(7,i=>ball(cream,r*.919*co(i*pi/6),h*.555+r*.839*si(i*pi/6),0,.055))
   for(let s of pair){if(k===4417)ball(wine,s*r,.702,.022,.268,.774,.194);else leaves(s*.344,.214,.028,5,.329)}
  }else if(is(5188,5490)){
   for(let s of pair)for(let j of pair){
    const x=s*r*.734,z=j*r*.734
    tube(k===5188?brown:bone,x,.768,z,.087,.139,1.527,8)
    for(let y of [.108,.386,1.424])pole(k===5188?wood:cream,x,y,z,.159,.109)
   }
   if(k===5188){
    ball(green,0,1.595,0,.873,.382,.873);rep(8,(_,u)=>ball(leaf,.631*si(u),1.721,.631*co(u),.319,.23,.319))
    rep(10,(_,u)=>{leaves(.755*si(u),1.583,.755*co(u),5,.826);if(co(u)>.21)bloom(.851*si(u),1.715,.851*co(u),.113,rose)})
   }else{
    for(let s of pair){
     arc(bone,0,.816,s*.621,.622,.112)
     shape(new T.TorusGeometry(.62,.097,6,16,pi),bone,s*.621,.81,0,0,pi/2)
    }
    for(let s of pair)for(let j of pair){
     ball(cream,s*.596,1.077,j*.602,.304,.573,.287)
     ball(cream,s*.635,.552,j*.649,.232,.546,.241)
     ball(leaf,s*.637,.122,j*.649,.169,.088,.171)
    }
    ball(cream,0,1.463,0,.953,.527,.931);disc(wood,1.908,.638,.134)
    for(let j of pair)star(j*.589,1.166,.88,.144,gold)
    rep(3,i=>{const x=(i-1)*.391;pole(leaf,x,2.061,0,.029,.513);leaves(x,2.284,0,3,.334)})
    rep(5,(_,u)=>{leaves(.432*si(u),1.931,.432*co(u),5,.47);star(.48*si(u),1.611,.844*co(u),.074)})
   }
   leaves(0,2,0,5,.888)
  }else{
   const hue=is(5190)?wood:k===5306?sky:is(5277,5132)?white:green
   for(let s of pair){
    if(k===5306)rep(5,i=>box(mix(jade,sky,i/4),s*r,(i+.5)*.272,0,.292,.286,.493,.043))
    else pole(hue,s*r,h*.319,0,.111,h*.645)
    tube(trim,s*r,.105,0,.16,.195,.199,8)
    if(k!==5306)leaves(s*r,.166,0,6,.47)
    if(k===5190)for(let y of [.289,.963,1.282])pole(brown,s*r,y,0,.178,.088)
    if(k===5277)slant(bone,s*r,.43,0,s*r*.841,1.463,0,.053)
   }
   if(k===5306)rep(10,i=>{let u=pi*(i+.5)/10;box(mix(blue,sky,.57+co(u)*.307),co(u)*r,1.338+si(u)*r,0,.31,.28,.48,.023,u)})
   else{arc(hue,0,h*.622,0,r,.113)
    rep(11,i=>{let u=i*pi/10,x=r*co(u),y=h*.628+r*si(u)
     if(k===5190){
      ball(wood,x,y,0,.189,.126,.172)
      if(i%2===0)leaves(x,y,.034,5,.539)
     }else if(k===5132){if(i%2)star(x,y,.128,.118,sky);else ball(white,x,y,0,.165)}
     else{ball(is(5277)?blue:leaf,x,y,0,.209,.223,.237);if(i%2)sprig(x,y,.224,is(5277)?sky:cream,.118);if(k===5277)ball(mix(blue,sky),x,y+.149,.01,.219,.184,.207)}
    })}
  }

 }else if(is(5274,5309,4821,5335,5433)){
  if(k===5274){
   rep(10,(_,u)=>{if(co(u)<.79)shape(new T.SphereGeometry(.5,9,6).scale(.376,1.307,.124),mix(pink,rose,si(u)*.3+.31),.254*si(u),.518,.254*co(u),0,u,-.43)})
   tube(mint,0,1.003,0,.025,.326,.293,10);ball(gold,0,1.211,0,.076);bloom(0,.926,.283,.078,white)
  }else if(k===5433){
   box(leaf,0,.408,-.17,.847,.7,.535)
   for(let s of pair)box(pine,s*.299,.39,.287,.221,.623,.3)
   arc(oak,0,.464,.416,.241,.054);peak(brown,.682,.993,.968,.397);slab(oak,.049,.94,.958)
  }else{
   const f=is(4821)?navy:is(5335)?green:sand
   let h=w*.684
   peak(f,0,w,d,h);slab(tan,.032,w,d)
   for(let s of pair){
    slant(oak,s*w/2,0,d/2,-s*w*.051,h*1.1,d/2,.05)
    box(is(4821)?gold:orange,s*w*.251,h*.36,d*.486,w*.17,h*.869,.035,0,-s*.594)
   }
   if(k===4821)star(0,h*.794,d*.509,.149)
   else box(tan,0,h*.465,-.419*d,w*.494,h*.935,.048)
  }
 }else if(is(4168)){
  disc(stone,.066,.359,.118);pole(tan,0,.228,0,.313,.322);disc(bone,.399,.366,.107)
  ball(dark,0,.572,0,.33,.201,.316);disc(ink,.763,.226,.065);ball(steel,0,.825,0,.076)
  slant(ink,-.2,.532,0,-.481,.714,0,.072);arc(dark,0,.7,0,.261,.035)
 }else if(is(5034,5337,4831,4827,5431)){
  if(k===4831){
   crate(tan,brown,.421);wheels(.142,.382,.145)
   pole(oak,0,.784,-.313,.032,.813);box(wood,0,1.183,-.313,.426,.086,.086)
   box(blue,0,.487,0,.631,.154,.472)
  }else{
   if(k===5034){for(let s of pair)box(honey,0,.35,0,.074,.897,.097,.021,s*.69);tube(dark,0,.822,0,.376,.131,.391)}
   else {
    rep(6,(_,u)=>slant(brown,.405*si(u),.067,.405*co(u),-.216*si(u),.252,-.216*co(u),.119))
    if(k===4827)rep(8,(_,u)=>box(sand,.444*si(u),.119,.444*co(u),.365,.236,.155,0,0,u))
    if(k===5337){for(let s of pair)pole(wood,.41*s,.436,0,.044,.872)
     box(wood,0,.723,0,.988,.049,.05);ball(orange,0,.733,0,.234,.119,.077);dot(ink,.123,.763,.065,.016)}
   }
   rep(4,(_,u)=>tube(si(u)>.01?gold:orange,.081*si(u),k===5034?1.072:.419,.086*co(u),.008,.109,.354,6,0,u,.26))
  }
 }else if(t==='Hàng Rào'||is(4097,4099,3530)){
  const H=is(4097,4099)?2.061:.949
  if(k===5480){
   const pts=Array.from({length:11},(_,i)=>[si(i*tau/10)*(i%2?.282:.469),.482+co(i*tau/10)*(i%2?.282:.469),0]);route(mint,pts,.038)
  }else if(k===4365){along(3,w,(x,i)=>tube(dark,x,.399,0,.113,.09,.832+i*.072,7))}
  else if(k===5128)rep(3,i=>along(2,w,x=>box(sky,x,.139+i*.278,0,.466,.279,.341,.042)))
  else{
   for(let s of pair){
    pole(trim,s*w*.429,H*.46,0,.064,H*.925)
    tube(is(5272)?cream:trim,s*w*.429,.091,0,.088,.097,.182,8)
    ball(is(5272)?orange:c,s*w*.429,H*.917,0,.083)
   }
   if(is(5376,5272))route(k===5272?leaf:steel,[[-w*.447,.793,0],[0,k===5272?.947:.406,0],[w*.447,.793,0]],.033)
   else if(is(4097,4099)){
    box(k===4099?red:bone,0,.919,0,w,1.816,.234)
    box(navy,0,1.893,0,W,.191,.509)
    along(9,W,x=>box(steel,x,1.991,0,.062,.064,.609,.023))
    if(k===4099)for(let s of pair){ring(gold,s*.158,.868,.152,.068,.016,true);box(cream,s*.384,.946,.143,.125,1.806,.151);box(gold,s*.301,1.644,.148,.057,.236,.031)}
   }else if(k===3977){box(gold,0,.673,0,w,.315,.128);along(5,w*.9,x=>box(ink,x,.673,.071,.087,.312,.025,0,.24))}
   else{
    for(let i of pair)box(c,0,.499+.313*i,0,w,.116,.125)
    if(is(4746,4817,4076)){ring(trim,0,.475,0,.261,.045,true);if(k!==4746)star(0,.529,.041,.231,k===4076?red:gold)}
    else if(is(5446,5382,4421,3530))louvers(c,.511,0,w*.804,.568,k===5382?5:2)
    else{box(c,0,.52,0,w*.621,.363,.098);frame(0,.51,.053,w*.474,.236,trim,cream)}
   }
  }
 }else if(is(5206,5208,5210,5273)){
  disc(k===5273?tan:rose,.059,.323,.113)
  if(k===5273){pole(tan,0,.51,0,.059,.944);ball(leaf,0,.993,0,.43,.104,.441);ball(gold,0,1.338,0,.465,.349,.454);for(let s of pair)bloom(s*.147,1.137,.364,.103,white)}
  else rep(3,i=>{let x=(i-1)*.268,z=i===1?-.169:.041,y=1.22+i*.127
   slant(gray,0,0,0,x,y,z,.011);ball([sky,pink,purple,cream,rose,white,blue][(k-5206+i)%7],x,y,z,.201,.256,.201)})
 }else if(is(4943,4241)){
  tube(k===4241?orange:white,0,.899,0,.157,.321,1.798)
  if(k===4241){tube(red,0,1.85,0,.09,.417,.519);frame(0,.361,.26,.339,.696,wood,brown)}
  rep(k===4241?4:3,(_,u)=>{u+=.731;box(k===4241?cream:gray,-.429*si(u),1.565+.429*co(u),.334,.145,.822,.077,.029,u)})
  dot(k===4241?red:steel,0,1.565,.371,.115,.132)
 }else if(is(4253,3626)){
  stand(1.978,oak);tube(k===3626?leaf:sand,0,1.936,0,.093,w*.495,.415,10)
  rep(10,(_,u)=>slant(k===3626?green:brown,0,2.153,0,w*.498*si(u),1.733,w*.498*co(u),.022))
  if(k===3626)leaves(0,2.142,0,3,.399)
 }else if(is(4981)){
  box(stone,-.118,.137,0,.709,.274,.737,.034)
  rep(9,i=>{box(wood,-.424+i*.076,.276,0,.005,.006,.609);box(wood,-.118,.276,-.304+i*.076,.609,.006,.005)})
  rep(6,i=>pole(i%2?ink:white,-.27+i%3*.076,.296,.076*Math.floor(i/2),.035,.03))
  for(let s of pair){pole(wood,.361,.115,s*.141,.117,.23);pole(s>0?ink:white,.361,.232,s*.141,.094,.014)}
 }else if(is(5171,4672,4363)){
  stand(2.158,k===4363?wood:gray)
  if(k===5171){
   frame(0,2.214,0,.917,.591,steel,gray)
   rep(3,i=>along(4,.797,x=>dot(bone,x,2.058+i*.165,.052,.062)))
  }else rep(3,i=>{box(steel,0,1.766+i*.196,0,.967,.064,.083);for(let s of pair)pole(cream,s*.415,1.847+i*.196,0,.059,.097)})
 }else if(is(5111,4748,5371)){
  const h=k===5371?1.684:2.091
  box(c,0,h/2,0,.847,h,.739,.051)
  if(k===5371){
   frame(-.103,1.035,.39,.539,.972,ink,gray)
   rep(3,i=>along(4,.486,(x,j)=>can(x-.1,.65+i*.268,.462,.051,.185,[sky,red,lime,gold][(i+j)%4])))
   frame(.282,.803,.382,.184,.433,steel,blue);frame(0,.271,.398,.654,.189,gray,ink)
  }else{
   slab(trim,h,.984,.884,.173)
   frame(0,1.082,.392,.703,1.396,trim,steel)
   grille(0,1.082,.449,.709,1.385,6,c);louvers(c,1.082,.465,.722,1.391,4)
   for(let s of pair){box(steel,s*.425,1.072,0,.03,1.292,.521);along(3,.539,z=>box(c,s*.443,1.072,z,.031,1.364,.036))}
   frame(0,1.926,.401,.651,.201,trim,cream)
  }
 }else if(is(5378)){
  stand(.793,jade);box(jade,0,1.168,0,.701,.887,.527,.08)
  frame(0,1.343,.273,.544,.139,gray,ink);box(gold,0,1.073,.28,.23,.066,.02)
 }else if(t==='Trang Trí Đường Phố'&&!is(5234,5486)){
  if(is(5374,4549,3615)){
   stand(1.675,k===4549?oak:steel)
   for(let i of pair)relief(k===3615?blue:oak,[[-.36,-.087],[.348,-.087],[.46,0],[.348,.087],[-.36,.087]].map(([x,y])=>[x*i,y]),0,1.35+i*.116,.07,.073)
  }else if(is(4024,4026,4028,4030,5403)){
   stand(.698)
   for(let r of [.48,.399])relief(r>.41?dark:gold,[[-r,0],[0,1.33*r],[r,0]],0,.516+(r>.41?0:.04),r>.41?0:.061)
   if(k===4026){box(ink,0,.759,.137,.318,.084,.034);for(let i of pair)dot(ink,i*.105,.711,.139,.047)}
   else if(k===4024)relief(ink,[[-.124,0],[.106,0],[.137,.185],[.075,.13],[0,.298],[-.091,.159],[-.162,.183]],0,.683,.132)
   else if(k===4030)relief(ink,[[0,0],[.194,.181],[.064,.187],[.128,.31],[-.07,.309],[-.139,.112],[-.036,.122]],0,.672,.128)
   else if(k===5403){dot(ink,0,.68,.133,.043);box(ink,0,.835,.132,.067,.192,.037)}
   else {dot(ink,0,.79,.124,.123);for(let s of pair)box(ink,s*.144,.703,.137,.137,.046,.036,0,s*.516)}
  }else if(is(4186,5012)){
   stand(1.141);dot(red,0,1.186,0,.451,.082);dot(k===5012?white:gray,0,1.186,.042,.396)
   if(k===5012){dot(red,0,1.186,.066,.229);box(red,0,1.186,.094,.812,.062,.029,0,.441)}
   else spokes(white,0,1.186,.064,.324,11)
  }else{
   if(k===5228){
    for(let s of pair){pole(jade,s*.312,.259,0,.048,.518);slant(gray,s*.269,.705,0,s*.456,1.119,0,.049)}
    ball(bone,0,.891,0,.36,.295,.09);frame(0,.467,0,.889,.433,jade,cream);along(3,.501,x=>bloom(x,.465,.079,.112,orange))
   }else{
    const billboard=is(5372,3145)
    if(billboard||k===3929)stand(billboard?1.446:.215)
    const y=billboard?1.411:.703
    frame(0,y,0,w,is(5372)?.231:1.072,k===4543?wood:gray,k===4543?jade:sky)
    if(k===4543)for(let s of pair)slant(wood,s*.396,0,-.387,s*.396,1.204,0,.069)
    if(k!==5372){dot(gold,-.198,y+.204,.064,.139);star(.092,y,.088,.19,k===3929?white:rose)}
    grille(0,y-(k===5372?0:.309),.073,w*.55,.112,2,white)
   }
  }
 }else if(is(3990,5407,4520,4628,5418,5371)){
  const low=is(3990,5407),h=low?.964:1.971
  box(c,0,h/2,0,w,h,d,.074)
  if(low){
   for(let i of pair)box(steel,i*w*.235,h,0,w*.47,.046,d*.916,.021)
   for(let i of pair)box(sky,i*w*.235,h+.026,0,w*.395,.021,d*.801)
   if(k===3990){box(white,-.071,.36,d/2,.785,.082,.033,0,-.342);box(red,.281,.225,d/2,.273,.127,.064)}
   else star(.196,.328,d/2,.154,white,6)
  }else if(k===5418){
   frame(0,1.013,d/2,w*.941,1.57,ink,steel)
   rep(4,j=>along(5,w*.829,(x,i)=>can(x,.318+.339*j,d*.53,.067,.276,[sky,red,jade,pink][(i+j)%4])))
   frame(0,1.861,d*.5,w*.821,.165,blue,white)
  }else if(k===4520){
   box(trim,0,1,d*.504,.017,1.88,.015);for(let i of pair)box(oak,i*.095,1.16,d*.531,.04,.764,.063)
   frame(-w*.281,.856,d*.508,.291,.43,trim,ink)
  }else{box(steel,0,1.297,d/2,w,.037,.02);for(let i of pair)box(gray,-.264,1.289+i*.129,d*.532,.274,.047,.072)}
 }else if(is(3994,4010)){
  arc(jade,0,.781,0,.417,.044);legs(steel,.135,.839,.433)
  for(let j=0;j<2;j++){
   const z=j*.234,y=.523-j*.378
   box(c,0,y,z,.914,.066,.234)
   along(2,.801,(x,i)=>{
    frame(x,y+.242,z,.376,.461,bone,k===3994?cream:rose)
    grille(x,y+.382,z+.064,.279,.138,3,red)
    dot(i===j?gold:jade,x,y+.17,z+.074,.108)
   })
   box(jade,0,y+.085,z+.114,.926,.052,.053)
  }
  for(let i of pair)pole(jade,i*.416,.473,.017,.042,.687)
 }else if(is(4170,4052,5443,5473,4728,4726,4732,4724,4906,4902,4900,4722)){
  let count=k===5443?4:k===5473?3:1
  const p=w/count,clr=k===5443?jade:k===4170?tan:c
  along(count,w,(x,i)=>{
   let h=k===5443?1.409+i%2*.312:1.892
   if(is(5443,4052,5473)){
    box(clr,x,h*.412,0,p*.98,h*.812,.106)
    box(k===5443?leaf:cream,x,h*.418,.06,p*.828,h*.756,.029)
    dot(clr,x,h*.804,0,p*.49,.11)
    if(k===5443)rep(4,j=>slant(lime,x-p*.362,.209+j*.261,.084,x+p*.302,.489+j*.261,.091,.026))
    else if(k===4052){slant(green,0,.13,.094,0,.984,.094);bloom(0,1.136,.107,.312,white,9,gold,.15)}
    else grille(x,.799,.079,p*.786,1.304,5,tan)
   }else if(k===4170){
    for(let s of pair)box(wood,s*.391,.916,0,.081,1.83,.088)
    slab(wood,.057,.975,.369,.094);box(oak,0,1.691,0,.979,.072,.077)
    frame(0,.946,0,.581,1.398,pine,bone)
    slant(leaf,0,.422,.083,.049,1.086,.083,.014);bloom(.049,1.109,.093,.127,pink,7,gold,.09);heart(0,1.603,.09,.077)
   }else{
    frame(x,h*.5,0,p,h,trim,c)
    if(has(/Pegboard/))rep(9,j=>along(6,p*.768,u=>box(trim,u,.352+.152*j,.053,.026,.026,.009)))
    else if(is(4732))louvers(trim,.927,.068,w*.828,1.481,8)
    else for(let s of pair)box(trim,0,1.619,.057,p*.863,.029,.033,0,s*.297)
   }
  })
 }else if(is(4002,4004,3998,4008)){
  if(k===4002){
   slab(wood,.062,w,.883,.12);for(let s of pair)box(brown,s*w*.47,.46,-.093,.113,.862,.654)
   along(2,1.623,x=>{pole(red,x,.567,0,.358,.893)
    for(let i of pair)pole(steel,x,.564+.429*i,0,.36,.049)
    pole(cream,x,.566,0,.36,.187);star(x,.589,.357,.139,red)})
  }else if(k===4004){
   legs(jade,.618,.702,.43);slab(mint,.661,.949,.71,.142)
   for(let i of pair)frame(.219*i,.898,-.078,.404,.351,i===1?tan:sky,bone)
  }else{
   box(brown,0,.496,0,w,.92,.874,k===4008?.143:.031);slab(wood,.93,w,.898,.113)
   if(k===3998){
    frame(0,.515,.438,.877,.801,wood,steel)
    for(let s of pair){box(s>0?tan:blue,s*.179,.474,.501,.321,.519,.079);star(s*.179,.435,.546,.089,cream)}
   }else{louvers(wood,.472,.441,.793,.719,6);frame(.219,.471,.457,.388,.472,brown,dark);box(gold,.22,.373,.524,.273,.141,.061)}
  }
 }else if(['Tủ Để Đồ','Kệ Trưng Bày','Tủ Trưng Bày','Tủ Bếp & Phòng Tắm','Tủ Đầu Giường','Tủ Sách','Kệ Sách','Kệ','Hộp Đựng Đồ','Bếp','Bồn Rửa Tay'].includes(t)){
  const bedside=t==='Tủ Đầu Giường',shelf=has(/Shelf|Books|Bookcase|Locker|Stand|Rack|Organizer|Cabinet|Cupboard|Terrarium/)&&!bedside
  const H=bedside?.813:is(4762,4465,5462,4058,4048,4923,5417,3700,4859,3546)?.849:shelf?1.832:.927
  const X=bedside?.864:w,Z=bedside?.727:shelf?.528:.815
  const garden=is(4058,4048,5437)
  if(k===5093){
   for(let s of pair){pole(bone,s*.26,.242+s*.095,0,.059,.314);pole(red,s*.26,.108+s*.095,0,.216,.078);ball(red,s*.26,.403+s*.095,0,.151,.093,.147)}
  }else if(k===4694){
   box(cream,0,.68,0,.87,1.361,.329,.028)
   frame(0,.796,.177,.482,.838,oak,mix(sky,bone))
   box(tan,0,.221,.201,.77,.194,.312)
   for(let s of pair)pole(wood,s*.367,.769,.177,.022,.295)
  }else if(is(5101,4583)){
   disc(oak,.16,.402,.312);disc(c,.361,.474,.093)
   for(let i of pair){pole(bone,i*.296,.563,0,.076,.374);ball(c,i*.296,.743,0,.165,.136,.161)}
   disc(c,.941,.468,.116)
  }else if(is(3700,3546,4923,3207)){
   frame(0,.59,-.117,w,1.16,c,tan)
   along(4,.778,(x,i)=>{pole(i%2?wood:steel,x,.604,0,.031,.735);box(is(3207)?red:i%2?gray:cream,x,.839,0,.163,.273,.111,.018)})
  }else if(is(4859,5417)){
   crate(k===5417?blue:brown,trim,.671);frame(0,.429,.395,.404,.23,trim,gold)
   if(k===5417)legs(ink,.354,.804,.619)
   else arc(oak,0,.667,0,.209,.033)
  }else if(shelf||garden||is(5462,4465,5415,4064,4528,5083,4925,4457)){
   const n=H>1.6?3:k===5462?1:2
   if(k!==4349)box(trim,0,H/2,-Z*.463,X,H,.059)
   for(let s of pair)box(c,s*X*.469,H/2,0,X*.056,H,Z)
   rep(n+1,i=>box(c,0,.054+i*(H-.081)/n,0,X,.092,Z))
   rep(n,i=>{
    const y=.101+i*(H-.081)/n
    if(garden){
     along(2,X*.823,(x,j)=>{
      const r=Math.min(.244,X*.196)
      bucket(x,y,0,r,bone,false)
      leaves(x,y+r,0,6,r*2.145);bloom(x,y+r*1.856,.059,r*.433,j?gold:white)
     })
    }else if(has(/Book|Reading|Snowmelt/))along(Math.max(5,Math.round(X*5)),X*.798,(x,j)=>{
     const h=(H/n-.156)*(.711+rand()*.264)
     box([navy,cream,tan,mint,white,wood][(i+j)%6],x,y+h/2,0,.119,h,.414)
     box(gold,x,y+h*.734,.213,.094,.038,.018)
    })
    else if(is(4349,5532))for(let s of pair)slant(steel,-X*.45,y,-.19,X*.45,y+.42,-.19,.024)
    else if(is(5415,4457,4064,5258,4657,4692,3814,4077,4569))along(4,X*.817,(x,j)=>can(x,y,0,.078,Math.min(.311,H/n-.159),[red,sky,mint,gold][(i+j)%4]))
    else along(2,X*.872,(x,j)=>{box(j?c:mix(c,b),x,y+H/n*.404,Z/2,X*.423,H/n-.124,.058);box(trim,x,y+H/n*.46,Z/2+.053,.153,.034,.047)})
   })
   if(k===5083){box(bone,0,1.103,-.333,w,.389,.091);box(oak,0,.994,0,.477,.041,.386);can(.332,1,0,.078,.176,red)}
   if(k===5079)peak(wood,H,w,.676,.336)
  }else{
   box(trim,0,H/2,0,X*.946,H*.917,Z*.92,.036);slab(is(3822,3670,4908,3782)?gray:c,H-.051,X,Z,.12)
   const n=bedside||is(4678,3916)?2:1
   rep(n,i=>along(bedside?1:k===3916?4:2,X*.871,(x,j)=>{
    let y=(i+.5)*(H-.105)/n
    box(j?mix(c,b,.28):c,x,y,Z*.466,bedside?X*.828:X*.864/(k===3916?4:2)-.023,(H-.126)/n-.031,.074,.019)
    box(is(3822)?gold:trim,x,y+.041,Z*.543,.142,.053,.054)
   }))
   if(t==='Bồn Rửa Tay'||k===4851){tube(white,0,H+.024,0,.308,.229,.123);disc(gray,H+.091,.266,.012);route(steel,[[0,H,-.312],[0,H+.317,-.312],[0,H+.323,-.018],[0,H+.244,-.018]],.027)}
  }
 }else if(t==='Mở khóa đường'||t==='Sàn'||t==='Thảm'){
  const rug=t==='Thảm'
  const set=(v,...ids)=>{if(is(...ids))c=v}
  set('#986e62',3659,5308,4291,4841,5316,4146,4718,4562)
  set('#afb5b2',4134,3886,4806,4710,4916)
  set('#c17b5e',3465,4556,5036,4716,3474,4590,3912)
  set('#83c8d8',4202,4136,5321,5326,5130,4650)
  set('#3f659b',5343,4788,4819,5072)
  set('#7ba246',5158,5432,5168,5340,5087,5152,4571,5483)
  set('#e4bb81',4459,4491,3880,4865,4257,5528,4538,3778)
  set('#ead9ba',5117,5255,5411,4453,5458,4690)
  set('#ebacb7',4439,3907,5066,3156)
  set('#434c52',3901,4802);set('#3aa298',4825,5287,4636,5390)
  if(k===5089){
   pole(bone,.31,.019,.279,.441,.038);pole(red,-.138,.011,-.149,.739,.022)
   rep(7,(_,u)=>pole(white,-.138+.52*si(u),.023,-.149+.52*co(u),.061,.011))
  }else if(rug&&!is(5529,5400,3156,4969,5441,5016,5014,3905,3903,4961,5089)){
   const r=Math.min(w,d)*.499
   disc(trim,.014,r,.028,32);disc(k===4819?navy:c,.03,r*.887,.011,32)
   rep(12,(_,u)=>pole(is(5256)?orange:is(4652)?sky:cream,si(u)*r*.789,.039,co(u)*r*.789,r*.114,.009,8))
   if(k===4819||k===5327)rep(5,(_,u)=>box(k===4819?cream:aqua,0,.041,0,.043,.009,r*1.14,0,0,u))
   else disc(mix(c,cream),.042,r*.443,.009,10)
  }else if(rug&&is(5016,5014,3905,3903,4961,5089)){
   const r=Math.min(w,d)/6.4
   rep(3,i=>rep(3,j=>{
    const x=(i-1)*r*2,z=(j-1)*r*2
    let hue=is(4961)?gold:is(5089)?red:[pink,gold,white,rose,lav,orange,mint][(i*3+j+k)%7]
    rep(is(3903)?9:6,(_,u)=>pole(hue,x+r*.605*si(u),.018,z+r*.605*co(u),r*.457,.036,7))
    pole(cream,x,.024,z,r*.432,.038,8)
   }))
  }else{
   const x= rug?w:W,z=rug?d:D
   const level=rug?.031:.057
   const tile=(u,v,p,q,hue,round=0,angle=0)=>box(hue,(u-.5)*x,level-.011,(v-.5)*z,p*x,.022,q*z,round,0,angle)
   box(is(3659)?'#c69987':shade(c,.71),0,(level-.014)/2,0,x,level-.014,z)
   if(is(3659,4146)){
    // Rounded, staggered flagstones without gaps at cell boundaries.
    for(const [u,v,p,q] of [[.235,.236,.451,.443],[.741,.278,.482,.514],[.26,.733,.483,.503],[.765,.771,.432,.419]]){
     box(mix(c,is(4146)?tan:bone,.035+rand()*.083),u-.5,.035,v-.5,p,.046,q,.022)
     box(shade(c,.88+rand()*.234),u-.5,.045,v-.5,p*.926,.031,q*.919,.015)
    }
   }else if(is(5343,5158,5066,5528,4825,3901,3912,5036,3465,5168,5340,5287,4136,3778,5432,4106)){
    tile(.5,.5,.998,.998,c)
    if(is(5343,5158,5066,5528,4825)){disc(trim,.058,.302,.012);disc(k===4825?gold:'#dedede',.067,.273,.011)}
    else if(is(3901,3912,5168,5036)){
     for(let i of pair){box(bone,i*.397,.058,0,.024,.01,.82);box(bone,0,.058,i*.397,.811,.01,.024)}
     if(k===5036)for(let s of pair)along(5,.687,x=>pole(leaf,x,.061,s*.334,.049,.012,6))
     if(k===5168){box(white,0,.059,0,.031,.009,1);box(white,0,.059,0,1,.009,.031)}
    }else if(is(5287,5340,5432))rep(10,()=>{const u=rand()*.812-.406,v=rand()*.812-.406
     rep(5,(_,a)=>pole(k===5432?green:white,u+si(a)*.031,.059,v+co(a)*.031,.027,.007,6));pole(gold,u,.06,v,.018,.008)})
    else if(is(4136,3778))rep(6,()=>pole(mix(c,white,.22),rand()*.763-.38,.059,rand()*.763-.38,.021+rand()*.069,.006,8))
    else if(k===4106)rep(4,i=>tile(.25+.5*(i%2),.25+.5*Math.floor(i/2),.49,.49,[red,gold,sky,mint][i]))
    else box(brown,0,.063,0,.44,.011,.44,0,0,.785)
   }else if(is(5121,3474,4459,4718,4590)){
    rep(4,i=>rep(3,j=>{const a=i%2,b=i>>1,z=(a+b)%2
     tile(.5*a+(z?.25:(j+.5)/6),.5*b+(z?(j+.5)/6:.25),z?.491:.157,z?.157:.491,mix(c,cream,.23*rand()))}))
   }else{
    const n=is(4134,3886,4806,5346,4291)?3:is(4516,5255)?4:2
    rep(n,j=>{
     const count=n+(j%2&&n===3?1:0)
     rep(count,i=>tile((i+.5)/count,(j+.5)/n,1/count-.009,1/n-.009,
      k===4516?(i+j)%2?ink:white:is(5255,4439)?[rose,cream,lime,gold][(i+j)%4]:mix(c,bone,rand()*.214),.005))
    })
    if(rug||is(4636,5483,3907,4439,5117,5390,5308,5072,5316,5265)){
     rep(8,(_,u)=>pole(is(5117,5316)?wood:cream,x*.211*si(u),level+.003,z*.211*co(u),x*.097,.008,6))
     disc(gold,level+.005,x*.119,.01,8)
    }
   }
  }
 }else if(t==='Tường'){
  const hue=k===3883?jade:is(4379,5484,5412)?navy:is(5074,4441,5257)?pink:is(4804,4712,5459,5119)?gray:is(3196,5388,3883,5154,4573,5393)?leaf:is(5322,4654,5328,5436,4597)?sky:is(5334,4265,4461)?gold:c
  box(hue,0,1.185,0,W,2.37,.128)
  for(let i of pair)box(trim,0,1.185+i*1.139,0,W,.086,.17)
  if(has(/Tile|Brick|Steel|Panel|Checkered/))rep(6,i=>along(3,1,(x,j)=>box(mix(hue,white,(i+j)%2?.234:.067),x,.278+i*.362,.067,.322,.352,.027)))
  else if(is(4379,5484,5334,4265,4654,5436,4597,4573,4638)){
   rep(8,i=>box(mix(hue,is(5334,4265)?orange:aqua,1-i/8),0,.227+i*.275,.067,1,.276,.014))
   dot(bone,.219,1.733,.079,.153)
   if(is(5484,4379))rep(8,()=>star(rand()*.769-.385,rand()*1.233+.851,.075,.041,cream))
   else{for(let s of pair)dot(mix(hue,green),s*.244,.481,.084,.251)
    box(wood,-.159,.729,.113,.086,1.18,.026);dot(is(5334)?orange:leaf,-.159,1.288,.112,.311)}
  }else{
   box(mix(hue,tan),0,.376,.083,W,.552,.057);box(trim,0,.669,.093,W,.067,.057)
   if(is(5154,5471,3883,5459,4712))louvers(trim,1.491,.082,.951,1.496,5)
   else rep(3,i=>along(3,.895,(x,j)=>{if((i+j)%2)bloom(x,1+i*.429,.084,.117,mix(hue,bone),5,gold,.061);else dot(bone,x,1+i*.429,.082,.036)}))
  }
 }else if(t==='Đồng Hồ'){
  const tall=is(4060,5489,4387),h=tall?1.792:.461
  if(tall){box(k===4387?red:k===4060?pine:mint,0,.868,0,is(5489)?.182:.757,1.726,.373,.047);slab(trim,.094,.847,.619,.176)
   if(k===4387)peak(pine,2.074,1.16,.68,.344)
   else if(k===4060){frame(0,.821,.194,.549,.762,brown,steel);pole(gold,0,.898,.265,.019,.48);dot(gold,0,.652,.257,.097)}
   else leaves(0,2.167,0,3,.403)
  }
  if(is(4357,5463))frame(0,h,.159,.899,.892,c,white)
  else {dot(is(5250)?brown:c,0,h,.116,.451,.266);dot(is(4630,3656)?lime:bone,0,h,.264,.382)}
  const z=is(4357,5463)?.22:.291
  rep(12,(_,u)=>box(dark,.309*si(u),h+.309*co(u),z,.018,.066,.016,0,-u))
  for(let u of [0,(k%9+1)*.507])box(ink,.113*si(u),h+.113*co(u),z+.009,.031,.246,.017,0,-u)
  dot(gold,0,h,z+.027,.036)
  if(is(4630,3656))rep(8,(_,u)=>ball(gold,.447*si(u),h+.447*co(u),.144,.061))
 }else if(/^Đèn |^Nến$/.test(t)){
  const wall=t==='Đèn Tường',top=t==='Đèn Treo',short=t==='Đèn Bàn'||t==='Nến',festival=has(/Fortune|Blessing|Everfortune|Bright Future|Harmony|Prosperity/)
  const H=wall?.454:short?.442:top?.367:is(5492,3235,4413)?1.429:.751
  if(k===5452){
   arc(ink,0,.121,0,.364,.099);arc(orange,0,.119,.092,.358,.064)
   for(let i of [-1,0,1])dot(i===0?gold:rose,i*.137,i===0?.216:.109,.027,.061)
   rep(12,i=>box(steel,.452*co(i*pi/11),.122+.452*si(i*pi/11),0,.031,.053,.146,0,i*pi/11))
  }else if(k===4101){
   tube(jade,0,.115,0,.473,.308,.192,8);disc(gold,.208,.462,.032)
   for(let i of pair){pole(oak,i*.228,.461,0,.026,.507);ball(orange,i*.228,.718,0,.183,.131,.119);dot(cream,i*.228,.721,.103,.049)}
   pole(wood,0,.677,0,.033,.883)
   ball(red,0,1.237,0,.289,.201,.149);dot(cream,-.156,1.263,.13,.068);dot(ink,-.156,1.263,.15,.032)
   relief(orange,[[0,0],[.172,.166],[.202,-.138]],.247,1.239,0)
  }else if(is(5338,5381,5320,4222,4758)){
   const r=k===5320?.373:.249,metal=k===4758?gray:k===4222?wood:k===5320?brown:k===5381?ink:jade
   disc(metal,.064,r*1.147,.116,8);disc(tan,.138,r,.077,8);pole(cream,0,.312,0,r*.767,.362)
   for(let i of pair)for(let j of pair)pole(metal,i*r*.694,.327,j*r*.599,.018,.421)
   tube(metal,0,.555,0,r*.697,r*1.398,.141,12);disc(metal,.674,r*.467,.098)
   if(k!==5320)arc(metal,0,.601,0,r*1.028,.024)
  }else if(k===3235){
   stand(1.405);frame(0,1.509,0,.716,.452,ink,steel);dot(white,0,1.509,.065,.193,.117)
   for(let i of pair)box(ink,.397*i,1.51,.087,.154,.417,.033,0,0,-i*.63)
  }else if(k===5492){
   ball(mint,0,.435,0,.564,.445,.558);ring(lime,0,.49,0,.551,.058);star(0,.508,.545,.167)
   for(let i of pair){route(green,[[0,.683,0],[i*.318,1.308,0],[i*.631,1.192,0]],.042);tube(cream,i*.631,1.05,0,.13,.195,.261);leaves(i*.282,1.207,0,3,.488)}
  }else if(is(3828,3969,5136)){
   rep(3,i=>{let r=.438-i*.084
    tube(k===5136?sky:i%2?cream:c,0,.211+i*.411,0,r*.861,r,.387,12)
    disc(k===5136?white:gold,.395+i*.411,r*.89,.052)
    if(k===5136)star(0,.194+i*.411,r*.937,.096,white,6)})
  }else if(festival||is(4285,4287,4289)){
   const f=c
   if(wall){box(oak,0,1,-.27,.122,.24,.104);box(wood,0,1,-.06,.063,.063,.439);pole(gold,0,.871,0,.019,.284)}
   else {disc(trim,.09,.308,.153,8);pole(trim,0,.213,0,.093,.328)}
   tube(cream,0,H,0,.371,.371,.533,8)
   for(let s of pair){tube(f,0,H+s*.291,0,s>0?.279:.438,s>0?.438:.279,.143,8)
    if(!wall)for(let j of pair)pole(c,s*.289,H,j*.241,.044,.766)}
   if(wall)tube(red,0,.086,0,.033,.074,.173)
   else bloom(0,H,.365,.149,f,6,gold,.09)
  }else if(t==='Nến'){
   disc(trim,.041,.333,.072);pole(oak,0,.124,0,.076,.167);disc(gold,.215,.317)
   along(k===4393?2:1,.58,(x,i)=>{pole(k===5402?red:bone,x,.379,0,.144,.263+i*.146);ball(gold,x,.586+i*.146,0,.057,.133,.057)})
   if(k===4040)arc(brown,-.138,.231,0,.213,.043,0,tau)
  }else{
   if(top){pole(steel,0,.783,0,.028,.872);disc(trim,1.224,.168)}
   else if(wall){dot(wood,0,H,-.201,.153,.09);box(wood,0,H,-.103,.054,.056,.227)}
   else {disc(trim,.062,.311,.11);pole(oak,0,H/2,0,.061,H)}
   if(k===4933)box(ink,0,.367,0,1.283,.173,.272)
   else if(k===4178)heart(0,H,0,.271,pink)
   else if(is(4038,5099,5018,5311)){
    tube(cream,0,H*.561,0,.112,.181,H);ball(k===5099?red:is(5018)?pink:gold,0,H,0,.381,.242,.381)
    rep(6,(_,u)=>ball(white,si(u)*.282,H+.145,co(u)*.282,.045))
   }else if(is(5421,5452,4702)){
    ball(cream,0,H,0,.336,.398,.334);ring(k===5452?ink:gold,0,H,0,.379,.067,k===5452)
   }else{
    const hue=is(4469,4780,4395,5319)?gold:is(4413)?navy:k===4887?lav:c
    tube(hue,0,H,0,is(4469,5474)?.299:.124,.438,.416,12)
    ball(bone,0,H-.173,0,.208,.164,.204)
    ring(trim,0,H-.205,0,.431,.018)
    if(is(4413,4887,4469,5474))rep(6,(_,u)=>bloom(.337*si(u),H-.069,.338*co(u),.059,white))
    if(is(4050,4062))for(let s of pair){slant(pine,0,H,0,s*.342,H-.136,0);tube(bone,s*.342,H-.222,0,.072,.139,.161)}
   }
  }
 }else if(t==='Tranh Ảnh'||is(4367)){
  const bug=is(4233,4889,4912,5494,5520),flower=is(5056,5497,4949,3073,5522)
  const hues=[sky,lav,gold,mint,rose,navy,orange,cream,red,leaf,pink]
  if(bug||flower){
   const h=is(4889,4912)?blue:c
   frame(0,.51,0,.894,.978,bug?(k===4912?ink:navy):h,bug?ink:mix(c,bone))
   if(bug){for(let s of pair)for(let j of pair){
    shape(new T.IcosahedronGeometry(1,1).scale(.139,j>0?.196:.113,.037),j===1?h:mix(h,white),s*.139,.586+j*.076,.084,0,0,0)
    dot(bone,s*.169,.597+j*.108,.125,.031)
   }pole(dark,0,.553,.116,.022,.358)}
   else bloom(0,.617,.093,.24,k===4949?white:k===5497?sky:k===5522?gold:pink,8,gold,.083,2)
   box(cream,0,.245,.069,.446,.076,.021)
  }else if(is(5299,5439,4929,4367)){
   along(k===4367?2:3,w,(x,i)=>{frame(x,.461+i%2*.271,0,w*.291,.673,i%2?oak:trim,bone)
    if(k===4367)star(x,.479+i*.271,.058,.112)
    else bloom(x,.467+i%2*.277,.069,.122,hues[k%9+i],7,gold,0)})
  }else{
   frame(0,.469,0,.976,.936,is(4896)?sky:brown,hues[k%11])
   dot(hues[(k+1)%11],-.208,.685,.059,.119)
   for(let j=0;j<3;j++)dot(hues[(k+j+4)%11],-.225+j*.213,.309,.064,.176)
   // Small framed vignettes are original reliefs, not photographic decals.
   const x=rand()*.234-.117
   if(has(/Sunset|Moment|Starlight|Star/)){star(x,.537,.089,.166,white);star(.272,.681,.087,.073)}
   else{
    dot(hues[(k+5)%11],x,.491,.083,.193)
    for(let s of pair){dot(cream,x+s*.144,.623,.087,.069);dot(ink,x+s*.073,.5,.109,.026)}
    dot(bone,x,.431,.111,.053)
   }
  }
 }else if(t==='Trang Trí Treo Tường'){
  if(is(3996)){frame(0,.512,0,.828,1,red,white);rep(3,i=>along(5,.617,x=>box(jade,x,.277+i*.164,.069,.079,.066,.034)))}
  else if(k===4383){box(red,0,.457,0,.383,.537,.141,.052,.31);box(red,-.13,.219,0,.521,.27,.166,.085);box(cream,.074,.758,0,.468,.142,.164,.021,.31);star(-.041,.442,.088,.116)}
  else if(is(4594,4892,5453)){
   along(4,.834,(x,i)=>{
    let h=.487+i%2*.22
    if(k===4892){dot(wood,x,h,0,.159,.099,6);dot(cream,x,h,.052,.131,.027,6)}
    else {box(wood,0,.956,0,.956,.04,.047);pole(oak,x,h/2+.478,0,.007,.956-h);star(x,h,0,.123,k===5453?gold:i%2?rose:sky)}
   })
  }else{
   const fabric=is(3842)?purple:k===3967?green:k===4132?blue:red
   arc(fabric,0,1.004,0,.129,.024,0,tau);ball(fabric,0,.676,0,.424,.248,.21)
   for(let s of pair)box(gold,0,.682+s*.111,.172,.547,.04,.026,0,.137*s)
   if(k===4235){bloom(0,.676,.219,.102,gold,5,cream,.03);for(let s of pair)dot(gold,s*.212,.683,.197,.033)}
   if(has(/Festive/))bloom(0,.709,.234,.137,k===5242?pink:k===4518?gold:cream,6,orange,.132)
   tube(fabric,0,.21,0,.038,.097,.363);ball(gold,0,.412,0,.072)
  }
 }else if(t==='Cửa Sổ'||t==='Gương'||is(4997,3872,4871,3455)){
  const mirror=t==='Gương',veil=has(/Curtain|Drapery|Blinds|Veil|Leaves|Fastened|Clouds/),h=mirror?1.489:Math.min(2.142,Math.max(1.142,d))
  if(mirror){
   for(let i of pair){box(trim,i*.425,.696,0,.084,1.369,.094);box(c,i*.424,.056,0,.159,.11,.663)}
   box(c,0,h*.608,0,.746,h,.149,.071,0,0,-.133)
   box(k===5513?lav:mix(sky,white),0,h*.611,.073,.639,h*.895,.039,.017,0,0,-.133)
   if(k===5513)for(let i of pair)sprig(i*.333,.436,.159,pink)
  }else if(veil){
   const clr=is(4997,4885,4659)?white:k===4534?gold:is(3868,3872)?leaf:k===4315?pink:c
   for(let i of pair)box(oak,w*i*.47,h/2,0,.051,h,.057)
   box(wood,0,h,0,w,.071,.096)
   if(is(3455,4871))route(clr,[[-w*.47,h,0],[0,h*.818,0],[w*.47,h,0]],.047)
   else if(has(/Blinds/))grille(0,h*.498,0,w*.912,h,16,clr)
   else along(12,w*.904,(x,i)=>{
    box(i%2?clr:shade(clr,.81),x,h*.51,.034*co(i*pi),w*.079,h*.963,.087,.017)
    if(is(3868,3872)&&i%2)leaves(x,.587,0,3,.387)
   })
  }else if(is(5388,5482)){
   dot(trim,0,.508,0,.478,.116,k===5388?8:24);dot(k===5388?jade:sky,0,.508,.063,.388,.05,k===5388?8:24)
   for(let s of pair)box(tan,0,.506,.103,.792,.059,.054,0,s<0?pi/2:0)
   if(k===5482)leaves(0,.93,0,5,.469)
  }else{
   const r=w*.452
   frame(0,h*.338,0,w,h*.669,trim,sky);dot(trim,0,h*.667,0,r,.089);dot(sky,0,h*.667,.041,r*.897)
   arc(trim,0,h*.665,.067,r,.043)
   louvers(trim,h*.364,.082,w*.791,h*.617,3);grille(0,h*.367,.079,w*.919,h*.645,3,trim)
   spokes(trim,0,h*.66,.092,r,8)
   if(k===4041)bloom(0,h*.712,.109,.123,white)
  }
 }else if(is(5345,4451,4626,5070,4808,5060,5518,4891,4361,3943)){
  if(k===3943){for(let s of pair){pole(gray,s*.126,.221,0,.119,.442);pole(s>0?navy:red,s*.126,.209,0,.123,.144);ring(cream,s*.126,.412,0,.122,.011)}}
  else if(is(4451,4626,5070)){
   const color=k===4451?gold:k===4626?orange:bone
   box(k===4626?gray:wood,0,.04,0,.883,.08,.681,.035)
   ball(color,0,.283,-.074,.194,.177,.193);pole(color,0,.461,-.074,.118,.032)
   ball(gold,0,.507,-.074,.043)
   slant(color,-.129,.253,-.074,-.32,.403,-.074,.064);arc(brown,0,.396,-.074,.156,.016)
   for(let s of pair){tube(color,s*.216,.164,.17,.102,.076,.15);pole(dark,s*.216,.238,.17,.09,.01)}
  }else if(is(5345,4361)){
   const f=k===5345?blue:gold
   tube(f,0,.226,0,.31,.259,.362,18);ring(bone,0,.389,0,.311,.019)
   ball(f,0,.427,0,.286,.089,.289);ball(cream,0,.534,0,.067)
   if(k===5345){
    slant(blue,-.214,.208,0,-.529,.463,0,.076);arc(wood,0,.39,0,.322,.024);box(white,0,.702,0,.267,.075,.088,.027)
    rep(9,(_,u)=>bloom(.299*si(u),.244,.299*co(u),.052,white,7,gold,.031))
   }else for(let i of pair)ring(oak,.305*i,.313,0,.082,.023,true)
  }else{
   let f=k===4808?steel:k===5060?pink:k===5518?gold:navy
   tube(f,0,.127,0,.152,.105,.254,18);ring(k===4891?gold:bone,0,.25,0,.149,.012)
   disc(wood,.254,.139,.007);ring(f,.157,.146,0,.066,.021,true)
   if(k===4891)disc(blue,.023,.239,.042)
   if(k===5518)for(let s of pair)dot(ink,s*.069,.149,.137,.02)
  }
 }else if(is(4263,5442,5339,3966,5134)){
  if(k===5134){
   pole(wood,0,.383,0,.105,.764)
   rep(4,i=>tube(mix(sky,white,.54+i*.1),0,.758+i*.381,0,.092,.891-i*.167,.74,14))
  }else if(is(5339,3966)){
   rep(13,(_,u)=>shape(new T.TorusGeometry(.319+rand()*.122,.025,4,9),k===5339?oak:gold,0,.426,0,u,rand()*pi,u))
  }else{
   rep(22,(_,u)=>{let x=si(u)*rand()*.398,z=co(u)*rand()*.398,y=.49+rand()*.375
    slant(honey,k===4263?0:x,0,k===4263?0:z,x,y,z,.025);ball(k===4263?gold:sand,x,y,z,.056,.149,.056,0)})
   if(k===4263)ring(red,0,.306,0,.17,.031)
  }
 }else if(t==='Chậu Cây'||t==='Cây Treo'||is(5485,5300,3964,4875)){
  if(k===4754)for(let s of pair)leaves(s*.292,.259,.091,5,.64)
  if(is(4752,4754)){frame(0,.572,-.177,.883,1.102,wood,tan);louvers(wood,.565,-.108,.821,.991,5)}
  const r=k===5485?.724:k===5300?.186:.334,y=1.094*r
  const pot=is(4271,4273,4447,5530)?wood:k===5485?gold:k===5291?bone:c
  if(k===5366){box(wood,0,.412,0,w,.82,.69);louvers(oak,.374,.352,w,.689,8);along(5,.796,x=>ball(leaf,x,.916,0,.166,.232,.289))}
  else{
   bucket(0,0,0,r,pot,is(5291,5302))
   if(is(4271,4273,4447)){ball(k===4271?gold:k===4273?lime:green,0,.621,0,.439,.257,.263);ball(c,0,.805,0,.209)}
   else if(is(3489,5530)){pumpkin(0,.51,0,.291,green);bloom(0,.744,0,.136,k===5530?gold:white);if(k===3489)slant(tan,-.249,.142,0,-.47,.36,0,.077)}
   else if(k===3214){ball(steel,.123,.578,0,.147,.313,.153);plant(-.145,y,0,.4,red)}
   else if(k===3964)rep(9,(_,u)=>fruit(.22*si(u),y+rand()*.141,.204*co(u),.099,gold))
   else if(is(5485,4875)){
    if(k===5485){
     frame(0,.389,.617,.586,.642,oak,jade);dot(gold,.101,.409,.673,.032)
     ring(leaf,0,.811,0,.707,.089);disc(water,.842,.661)
     for(let j of pair)leaves(j*.521,.653,.26,4,.646)
    }
    route(mint,[[0,y,0],[.124,y+.439,0],[-.292,y+.726,0]],.046);flowerSeat(y+.794,r*.819,k===5485?sky:rose,cream);leaves(.337,y,0,4,r)}
   else{
    leaves(0,y,0,7,k===4776?1.33:.91)
    if(is(5291,5300))rep(6,(_,u)=>plant(.226*si(u),y,.226*co(u),.296+rand()*.161,[gold,pink,white][Math.floor(rand()*3)]))
    if(k===5291)ball(sky,0,.843,-.209,.153)
    if(k===4776)leaves(0,.611,0,6,.994,jade)
    if(k===5302)for(let i of pair)slant(wood,i*.342,.349,0,0,1.288,0,.02)
   }
  }
 }else if(t==='Bể Sinh Thái'){
  const sea=has(/Aquarium/),h=has(/Large/)?1.304:has(/Medium/)?.971:.724
  const z=Math.min(.823,d),tank=has(/Terrarium/)?oak:steel
  slab(tank,.067,w,z,.129);slab(tank,h,w,z,.066)
  box(sea?water:'#97b994',0,h/2,-z*.452,w,h,.048)
  for(let i of pair)for(let j of pair)box(tank,i*w*.479,h/2,j*z*.443,.043,h,.043)
  along(6,w*.773,(x,i)=>{ball(is(3951,4017)?stone:sand,x,.163,.074,.149,.109,.181);if(i%2)leaves(x,.202,0,4,h*.521)})
  if(sea)for(let i of pair){ball(k===4017||k===3951?red:gold,i*w*.204,h*(.59+.132*i),0,.126,.072,.041);dot(ink,i*w*.204+.065,h*(.59+.132*i),.038,.013)}
  else slant(wood,0,.216,.012,.217,h*.68,0,.056)
 }else if(t==='Gấu Bông'||is(5123,5146,5262,4642,4670)){
  if(k===5146){for(let i of pair){pole(white,i*.176,.17,0,.099,.34);ball(sky,i*.176,i>.1?.367:.494,0,.218,.146,.22)}}
  else if(k===5262){ball(wood,0,.423,0,.456,.437,.41);dot(dark,0,.333,.338,.282,.117);box(tan,0,.168,.378,.449,.108,.234,.052);for(let i of pair)tube(brown,i*.257,.798,0,.009,.119,.24)}
  else if(is(4642,4670,4425)){
   disc(k===4425?red:sky,.102,.43,.201);pole(gold,0,.414,0,.044,.648);disc(k===4670?rose:gold,.449,.334)
   rep(5,(_,u)=>ball([rose,sky,gold,red,mint][Math.floor(rand()*5)],.247*si(u),.557,.247*co(u),.081))
   if(k===4425)star(0,.849,0,.246);else dot(k===4642?orange:rose,0,.884,0,.167)
  }else{
   const f=k===5123?sky:k===4667?blue:k===5148?pink:k===5488?leaf:k===4239?green:bone
   ball(f,0,.28,0,.28,.296,.24);ball(f,0,.592,0,.379,.284,.253)
   for(let i of pair){
    ball(shade(f,.81),i*.284,.747,0,.133,.134,.084);ball(ink,i*.134,.616,.234,.029)
    ball(f,i*.214,.104,0,.101,.096,.124)
   }
   ball(white,0,.51,.224,.102,.069,.044);dot(dark,0,.539,.269,.029)
   if(k===4066)for(let i of pair)ball(mint,i*.284,.864,-.052,.121,.221,.057)
   if(is(5488,4239))leaves(0,.846,0,3,.491)
  }
 }else if(is(5354,5352,5355,4643,4696,4467,4579,5062,4622,4823,4389,4182,4184,5369,4465)){
  if(is(5354,5352,5355,4643,4696,4467)){
   bucket(0,0,0,.376,k===5355?white:tan,false)
   rep(6,i=>ring(k===5355?leaf:oak,0,.071+i*.056,0,.306+i*.013,.015))
   if(k===4467)for(let s of pair){pole(wood,s*.139,.712,0,.023,.689);tube(k===4467&&s===1?sky:pink,s*.139,.561,0,.123,.058,.324);arc(wood,s*.13,1.044,0,.081,.018)}
   else if(k===4696)for(let i of pair)can(i*.123,.324,0,.101,.358,i>0?jade:bone)
   else if(is(5354,5355))box(k===5354?orange:bone,0,.444,0,.459,.226,.331,.074,.198)
   else if(k===4643)rep(4,(_,u)=>ball(si(u)>.02?rose:sky,si(u)*.21,.437,co(u)*.21,.149))
  }else if(is(4579,5062,4622,4823)){
   box(c,0,.186,0,.849,.372,.517,.058);box(bone,0,.337,0,.88,.051,.528)
   if(k===5062){arc(pink,0,.447,0,.19,.057);box(pink,0,.422,0,.884,.143,.527,.049);box(cream,0,.347,.274,.121,.146,.041)}
   else if(k===4823)along(3,.591,(x,i)=>{pole(wood,x,.583,0,.012,.481);star(x,.833+i%2*.171,0,.144,[gold,blue,mint][i])})
   else{box(oak,0,.588,-.225,.849,.46,.086);along(4,.681,(x,i)=>can(x,.344,0,.065,.188+rand()*.214,[mint,red,leaf,gold][i]))}
  }else{
   const f=k===4182?blue:k===4184?purple:k===4389?red:tan
   box(f,0,.308,0,.657,.615,.643,.029);box(shade(f,.815),0,.594,0,.713,.131,.694,.021)
   if(k!==5369){box(gold,0,.338,0,.111,.678,.699);for(let s of pair)ring(k===4184?sky:cream,.106*s,.733,0,.093,.029,true)}
   else frame(-.109,.308,.321,.324,.188,brown,bone)
   if(k===4389)star(0,.931,.003,.329)
  }
 }else if(is(3150,3482,3812,4790,4898,5365)){
  if(is(3150,3482)){
   rep(3,i=>along(3-i,.311*(3-i),x=>{for(let j of pair)box(k===3150?red:wine,x+j*.082,i*.339+.186,0,.345,.365,.034,0,0,j*.384)}))
   star(0,.472,.188,.097)
  }else rep(3,i=>{
   let x=(i-1)*.266,y=.259+i%2*.212,f=k===5365?gray:k===4898?wine:k===4790?orange:red
   ball(f,x,y,0,.209,y,.213);tube(f,x,2*y,0,.107,.041,.131);pole(tan,x,1.883*y,0,.082,.042)
   if(k!==5365)dot(gold,x,y,.208,.071)
  })
 }else if(is(5416,4337,5486,5234,5178)){
  const f=k===5234?oak:k===5486?brown:k===4337?red:k===5178?blue:gray
  box(f,0,.354,0,.796,.097,.674)
  wheels(.15,.294,.157);wheels(.15,-.294,.157)
  for(let j of pair){
   box(f,j*.37,.552,0,.069,.429,.667)
   if(k===5416||k===5178)louvers(k===5178?gold:steel,.542,j*.321,.731,.446,7)
   else box(f,0,.504,j*.312,.711,.343,.051)
   slant(f,-.299,.604,j*.278,-.465,.971,j*.278,.04)
  }
  box(trim,-.465,.971,0,.047,.048,.612)
  if(is(5234,5178,5486))along(3,.561,x=>{ball(k===5178?white:k===5486?wood:orange,x,.747,0,.147,.167,.246);if(k===5178)dot(ink,x,.839,.177,.057,.034,5)})
 }else if(t==='Bồn Tắm'){
  let X=w,Z=Math.min(d,1.244)
  slab(trim,.073,X*.873,Z*.833,.139)
  box(water,0,.403,0,X*.899,.505,Z*.904,.085)
  for(let s of pair){
   box(k===5281?blue:c,s*X*.45,.466,0,X*.099,.724,Z,.047)
   box(is(5341)?blue:c,0,.466,s*Z*.447,X,.724,Z*.108,.051)
   box(bone,0,.826,s*Z*.445,X,.091,Z*.137,.042)
  }
  route(gray,[[0,.768,-Z*.429],[0,1.062,-Z*.429],[0,1.091,0],[0,.953,0]],.029)
  if(k===5281)leaves(.353,.811,-.32,5,.44)
 }else if(t==='Thùng Rác'){
  const f=is(4734)?cream:k===5379?steel:k===3899?orange:brown
  tube(f,0,.438,0,.332,.288,.876,k===4734?4:14);disc(shade(f),.833,.396,.107)
  if(k===4542)louvers(oak,.436,.294,.426,.726,7)
  else {disc(bone,.712,.339,.094);box(ink,0,.881,0,.321,.016,.171)}
  if(k===4734)frame(0,.439,.316,.217,.21,green,white)
  if(k===4853)ball(cream,0,.961,0,.292,.133,.292)
 }else if(is(5342,4032,5487,4708,4398,5325,5304)){
  disc(k===4398?red:wood,.082,.351,.161)
  if(k===5325||k===5304){
   rep(3,i=>{let h=i===1?.751:.402
    tube(k===5304?steel:i===1?lav:mint,(i-1)*.269,h*.5,0,.157,.199,h,6)
    tube(k===5304?gray:i===1?purple:aqua,(i-1)*.269,h+.091,0,.016,.158,.183,6)})
   if(k===5304){box(oak,0,.927,0,.059,.89,.072,0,-.5);box(blue,.205,1.275,0,.466,.113,.087,0,-.5)}
  }else{
   pole(trim,0,.227,0,.068,.293)
   ball(k===4398?sky:k===5487?green:blue,0,.618,0,.314,.311,.317)
   if(k===4398){ball(white,.111,.514,.193,.139);ball(white,.111,.676,.19,.095);dot(red,.107,.667,.286,.024)}
   else{ring(k===5342?gold:wood,0,.611,0,.376,.026,true);ring(tan,0,.591,0,.337,.021)
    rep(3,i=>ball(k===4032?navy:lime,(i-1)*.167,.562+rand()*.154,.245,.115,.067,.049))}
   if(k===5487)leaves(0,.91,0,3,.389)
  }
 }else if(is(3308,4616,4402,5026,5524,4927,5174,3986)){
  const tv=is(3308,4616),screen=is(4402,4927,5174),width=screen?w*.94:.858,h=screen?1.313:.619,y=screen?1.033:tv?.46:.404
  if(tv){box(k===3308?brown:steel,0,.457,0,.942,.781,.494,.072);legs(dark,.15,.735,.335)}
  if(screen){for(let s of pair)box(oak,s*width*.432,y/2,-.045,.068,y,.079);if(k===4402)peak(blue,1.69,width,.298,.391)}
  frame(tv?-.081:0,y,tv?.251:0,tv?.651:width,h,ink,k===5174?white:screen?bone:steel)
  if(tv){for(let i of pair)dot(gray,.33,.559+i*.09,.266,.059);grille(.336,.257,.266,.151,.138,4,ink)
   if(k===3308)along(5,.492,(x,i)=>box([mint,red,blue,gold,green][i],x-.079,.466,.306,.097,.366,.027))}
  else if(screen){
   if(k===5174)box(red,0,y,.067,.078,.437,.034)
   else {bunting(y+h*.5,width);if(k===4927)star(0,y,.079,.251,blue)}
  }else{
   box(k===3986?oak:gray,0,.034,.18,width,.064,.477,.015);rep(4,i=>along(9,.676,x=>box(k===5524?white:ink,x,.072,.109+i*.078,.068,.016,.062)))
   if(k===3986){frame(0,.393,.04,.657,.468,wood,cream);grille(0,.423,.106,.427,.212,4,brown)}
  }
 }else if(is(4427,4714,5048,4634,4406,5414)){
  let f=k===4406?gold:k===4634?gray:k===5414?white:bone
  box(f,0,.347,0,.654,.694,.566,.044);frame(0,.348,.298,.524,.367,steel,gray)
  slab(trim,.131,.667,.773,.067)
  if(k===4406){peak(gold,.736,.846,.69,.348);dot(white,0,.866,.337,.127);pole(white,0,.231,.372,.069,.147)}
  else if(k===5414){frame(0,1.119,0,.766,.887,gray,sky);grille(0,1.131,.071,.591,.533,5,white)}
  else if(k===5048){tube(white,0,.802,0,.205,.218,.373);dot(rose,0,.816,.211,.081)}
  else{tube(k===4427?sky:blue,0,.983,0,.361,.333,.566,16);for(let i of pair)dot(i>0?red:navy,i*.11,.459,.345,.049);frame(0,.971,.352,.339,.114,cream,k===4634?pink:tan)}
 }else if(is(4022,5409,4646,4546,4989,5050,3992)){
  if(is(4546,4646)){
   slab(k===4546?gold:tan,.797,w,.56,.126)
   for(let s of pair)box(wood,0,.387,s*.19,.077,1.034,.059,0,s*.74)
   if(k===4646){box(pink,.282,1.124,0,.231,.531,.232,.034);box(rose,0,1.314,0,.792,.165,.247,.041);pole(steel,-.324,1.106,0,.014,.332)}
   else arc(gray,0,.911,0,.137,.034)
  }else if(is(4989,5050)){
   rep(3,(_,u)=>slant(oak,.394*si(u),0,.391*co(u),0,1.034,0,.042))
   if(k===5050)rep(5,i=>dot(i%2?white:red,0,1.323,.026*i,.62-i*.124))
   else{tube(cream,0,1.188,0,.144,.064,.824,12,-1.127);dot(blue,.357,1.361,.073,.059)}
  }else if(k===3992){pole(jade,0,.414,0,.029,.686);disc(mint,.118,.138,.153);rep(4,(_,u)=>box(wood,.289*si(u),.091,.289*co(u),.147,.036,.387,.017,0,u))}
  else {for(let j of pair)box(k===4022?gold:gray,0,.553,j*.134,.711,1.136,.093,.024,0,0,-j*.255)
   if(k===4022)star(0,.429,.244,.129,ink,3);else grille(0,.51,.216,.576,.317,3,steel)}
 }else if(is(4786,4883,5115,5176,4935)){
  if(k===4786){for(let j of [-1,0,1])dot(blue,j*.248,j?.211:.338,0,j?.191:.264,.126)}
  if(k===4883)star(0,.464,0,.461,gold,7)
  if(k===5115)relief(sky,[[-.467,.357],[0,0],[.466,.357],[.169,.299],[0,.567],[-.171,.298]],0,0,-.184,.348)
  if(k===5176){ball(white,0,.333,0,.334,.334,.334,2);rep(8,(_,u)=>shape(new T.CylinderGeometry(.091,.09,.016,5),ink,.322*si(u),.333,.322*co(u),0,u,pi/2));disc(ink,.664,.085,.011,5)}
  if(k===4935)for(let i of [-1,0,1])can(.241*i,0,0,.117,.251+.218*(i===0),[green,red,gold][i+1])
 }else throw Error(a.key+' '+name)
}

const only=new Set(process.argv.slice(2).filter(s=>/^f\d+$/.test(s)))
const selected=a=>(!only.size||only.has(a.key))&&a.level==='concept'&&(!a.revision||a.revision===10)
function build(a){
 if(!selected(a))return
 reset(+a.key.slice(1))
 scene(a)
 const bounds=new T.Box3()
 for(const part of parts){part.computeBoundingBox();bounds.union(part.boundingBox)}
 const s=bounds.getSize(new T.Vector3())
 if(![s.x,s.y,s.z].every(v=>Number.isFinite(v)&&v>0))throw Error(a.id)
 // Never inflate a small tabletop object just because its reserved cell is larger.
 const ratio=Math.min(1,Math.max(s.x/a.dims[0],s.z/a.dims[1]))
 if(a.mtype==='Trang Trí Sàn')a.layer=1
 return {parts,type:'concept',ratio,revision:10}
}
if(process.argv.includes('--dry')){
 const {readFileSync}=await import('node:fs')
 for(const a of JSON.parse(readFileSync('catalog.json'))){
  try{build(a)}catch(e){console.error(a.key,e.message);process.exitCode=1}
 }
}else await bake(build)
