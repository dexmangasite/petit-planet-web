import {T,parts,reset,rand,shape,box,ball,tube,tau,co,si,wood,green,lime,gold,twig,leaves,bloom,cream,brown,pine,red,ring,route,relief} from './geometry.mjs'
const white='#fffaf0',ink='#26303d',gray='#84929d',blue='#4ba9db',aqua='#7ce0d5',rose='#f48ca0',orange='#ed8932',honey='#d99354',mint='#4aa596',sand='#dbbb83',wine='#812f41',navy='#345481',purple='#9977c9'
const pair=[-1,1],rep=(n,f)=>{for(let i=0;i<n;i++)f(i,i*tau/n)}
const slab=(c,y,w,d,h=.08)=>box(c,0,y,0,w,h,d,.02)
const disc=(c,y,r,h=.06,n=20)=>tube(c,0,y,0,r,r,h,n)
const dot=(c,x,y,z,r,d=.035,n=16)=>tube(c,x,y,z,r,r,d,n,0,0,Math.PI/2)
const pole=(c,x,y,z,r,h)=>tube(c,x,y,z,r,r,h)
function legs(c,y,w,d,r=.05){for(const x of pair)for(const z of pair)pole(c,x*w/2,y/2,z*d/2,r,y)}
function stand(h=1,c=ink){disc(c,.055,.34,.11);disc(gray,.12,.19);pole(c,0,h/2,0,.045,h)}
function star(x,y,z,r,c=gold,n=5){relief(c,Array.from({length:2*n},(_,i)=>[si(i*Math.PI/n)*r*(i%2?.52:1),co(i*Math.PI/n)*r*(i%2?.52:1)]),x,y,z,.024,.006)}
function heart(x,y,z,s,c=red){relief(c,[[0,-1],[-.9,-.1],[-1,.45],[-.72,.79],[-.31,.83],[0,.52],[.31,.83],[.72,.79],[1,.45],[.9,-.1]].map(p=>p.map(v=>v*s)),x,y,z,.05,.014)}
function frame(x,y,z,w,h,c=ink,b=aqua){
 box(c,x,y,z,w,h,.075,.035);box(b,x,y,z+.04,w*.86,h*.79,.022,.01)
}
function grille(x,y,z,w,h,n=5,c=gray){rep(n,i=>box(c,x,y+h*((i+.5)/n-.5),z,w,h*.45/n,.034))}
function can(x,y,z,r,h,c,cap=cream){
 pole(c,x,y+h*.39,z,r,h*.78);tube(c,x,y+h*.83,z,r*.48,r,h*.14)
 pole(cap,x,y+.95*h,z,r*.54,h*.12);pole(white,x,y+h*.4,z,r*1.02,h*.29)
}
function bucket(x,y,z,r,c,handle=true){
 tube(c,x,y+.53*r,z,r,.77*r,r*1.06);ring(cream,x,y+1.06*r,z,r,.055*r)
 pole(brown,x,y+1.065*r,z,r*.89,.012)
 if(handle)route(gray,[[x-r,y+r*.8,z],[x-r,y+1.6*r,z],[x,y+2*r,z],[x+r,y+1.6*r,z],[x+r,y+.8*r,z]],.06*r)
}
function crate(c=honey,b=wood,h=.49){
 slab(b,.04,1,.74);for(let t of pair){
 for(let u of pair)box(b,.45*t,h/2,.32*u,.1,h,.1)
 rep(3,i=>{box(c,0,h*(i+.5)/3,t*.35,1,h*.28,.06);box(c,t*.47,h*(i+.5)/3,0,.06,h*.28,.69)})
 }
}
function book(x,y,z,w,h,d,c,a=0){
 box(cream,x,y,z,w*.95,h*.79,d*.94,0,0,a);for(let t of pair)box(c,x,y+t*h*.43,z,w,h*.14,d,.006,0,a)
 box(c,x+si(a)*d*.48,y,z+co(a)*d*.48,w,h,.04,.015,0,a)
 box(gold,x+si(a)*d*.52,y,z+co(a)*d*.52,w*.48,h*.26,.012,0,0,a)
}
function fruit(x,y,z,r,c){ball(c,x,y,z,r,r*.95,r);twig(x,y+.75*r,z,x+.04,y+r*1.3,z,.02);ball(green,x-r*.38,y+r,z,r*.5,.03,r*.3,0)}
function pumpkin(x,y,z,r,c){rep(8,(_,a)=>ball(c,x+.51*r*si(a),y,z+.51*r*co(a),r*.46,r*.77,r*.46));twig(x,y+.5*r,z,x-.08,y+r,z,.047,pine)}
function prize(){disc(brown,.065,.49,.13,8);disc(gold,.14,.45,.045,8);disc(wood,.23,.38,.15,8);disc(sand,.32,.46,.05,8);box(gold,0,.23,.37,.29,.11,.03)}
function plant(x,y,z,r,c){twig(x,y,z,x,y+r,z,.024,pine);leaves(x,y,z,5,r*1.1);bloom(x,y+r,z,r*.42,c)}
export {white,ink,gray,blue,aqua,rose,orange,honey,mint,sand,wine,navy,purple,pair,rep,slab,disc,dot,pole,legs,stand,star,heart,frame,grille,can,bucket,crate,book,fruit,pumpkin,prize,plant}
