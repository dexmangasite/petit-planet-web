import {N,D} from './grid.js'
import {slots,wet,STEP,floorY} from './terrain.js'

export function levelAt(a,p,H,width=N){
 const shift=planFit(a,p)&&a.key==='f3911'
 return H[Math.floor(p.z+(shift&&p.turn===2 ? .5 : 0))*width+Math.floor(p.x+(shift&&p.turn===3 ? .5 : 0))]
}
export const assetSize=(a,p)=>planFit(a,p)?a.planSize:a.size
export const modelFile=(a,p)=>(planFit(a,p)?'heyu-'+a.key:a.id)+'.glb'
// Width/depth in the unrotated local frame. The long axis of a crossing is Z.
// The original catalog footprints remain available for compact and saved layouts.
export const planSizes={f4138:[2,7],f3911:[2,3],f4505:[4,4],f5509:[3,3],f4156:[2,1]}
export const planFit=(a,p)=>p.fit==='heyu'&&planSizes[a.key]
/** @returns {[number,number]} */
export function footprint(a,p){
 const [w,d]=planFit(a,p)||a.dims
 return p.turn%2?[d,w]:[w,d]
}
export const crossing=a=>a.mtype==='Cầu'||a.mtype==='Đường Dốc'

// For a staircase the high end is local +Z. The plan embeds 0.5 in the upper
// terrace, while stock 4-cell stairways meet the cliff at the footprint edge.
export function landing(a,p,H,S){
 const [w,d]=footprint(a,p),axis=p.turn%2,sign=p.turn>=2?-1:1
 const length=axis?w:d,across=axis?d:w,start=axis?p.x:p.z,side=axis?p.z:p.x
 const inset=planFit(a,p) ? .5 : 0
 const edge=(sign===1?start+length:start)-sign*inset
 const low=edge-sign*(length-2*inset)
 const row=x=>{
  const r=[]
  for(let t=Math.floor(side);t<side+across;t++){
   const i=axis?Math.floor(x):t,j=axis?t:Math.floor(x)
   if(i<0||j<0||i>=N||j>=D)return []
   r.push(i+j*N)
  }
  return r
 }
 const top=row(edge+sign*.25),bottom=row(low+(a.mtype==='Cầu'?-sign:sign)*.25)
 const base=H[bottom[0]]??0,delta=(H[top[0]]??base)-base
 const solid=(r,h)=>r.length>0&&r.every(i=>!wet(S[i])&&H[i]===h)
 const inside=slots(p,[w,d])
 const aligned=Number.isInteger(edge)&&Number.isInteger(side)
 if(a.mtype==='Cầu'){
  const span=inside.filter(i=>!inset||(!top.includes(i)&&!bottom.includes(i)))
  const ok=aligned&&solid(top,base)&&solid(bottom,base)&&span.every(i=>wet(S[i])&&H[i]===base)
  return {ok,base,top,bottom,span,delta:0,hint:'Cần hai bờ ngang nhau và nước ở giữa'}
 }
 const span=inside.filter(i=>!inset||!top.includes(i))
 const ok=aligned&&solid(top,base+delta)&&solid(span,base)&&delta>0&&(!inset||delta===2)
 return {ok,base,top,bottom,span,delta,hint:inset?'Đầu cao lấn ½ ô vào tầng cao hơn 1 ô':'Xoay đầu cao sát vách đất'}
}
// Table and accessory share a cell only when their centers match exactly.
const tables=new Set(['f4485','f4979','f5397'])
const accessories=new Set(['f4056','f3553','f3665','f4551','f4951','f5070'])
export const isTable=a=>tables.has(a.key)
export const isAccessory=a=>accessories.has(a.key)
export function onTable(p,q,data){
 return p.x===q.x&&p.z===q.z&&isAccessory(data.get(p.id))&&isTable(data.get(q.id))
}
export function support(a,p,H,S){
 if(a.mtype==='Đường Dốc'){
  const r=landing(a,p,H,S)
  return {y:r.base*STEP,scaleY:r.ok?r.delta*STEP:1}
 }
 const i=Math.floor(p.z)*N+Math.floor(p.x)
 return {y:floorY(H[i]||0,a.mtype==='Cầu'?0:S[i]),scaleY:1}
}
