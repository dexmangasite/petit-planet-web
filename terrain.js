import {N,D} from './grid.js'
import * as T from 'three'
// Additional map surfaces, indexed from 4. Existing ground and water retain their codes.
const winter=[['#f3f8f4','#f1f7f2'],['#ffdfb6','#ffe2bb'],['#7b888c','#7d898e'],
 ['#d48762','#e8a278'],['#d2c4b6','#e0d3c3'],['#bb813e','#ca9246'],['#a46e50','#ab7659'],
 ['#d9aa78','#edc494'],['#f8d9ba','#f2d0ad'],['#ebe1cd','#e8ddc7'],['#c0d6d6','#d6eeed'],['#b98353','#bd8858'],['#902e42','#992f42']]
export const STEP=.54,MAX=8,MIN=-4
export const flat=()=>Array(N*D).fill(0)
export const hills=()=>flat().map((_,i)=>{
 let x=i%N,z=Math.floor(i/N)
 if(x>=16||z>=16)return 0
 if(x<8&&z<6)return x<6&&z<2?2:1
 if(x>=8&&z<6)return (z<3&&x>=10||x>=14&&z<4)?2:1
 if(x>=12&&z>=11&&z<14)return 1
 return 0
})
export function slots(p,[w,d]){
 let cells=[]
 for(let z=Math.floor(p.z);z<p.z+d;z++)for(let x=Math.floor(p.x);x<p.x+w;x++)cells.push(z*N+x)
 return cells
}
export function joinCells(items,dims){
 let groups=flat().map((_,i)=>[i])
 for(let p of items){
 const idx=slots(p,dims(p))
 if(idx.length<2)continue
 const set=[...new Set(idx.flatMap(i=>groups[i]))]
 for(let j of set)groups[j]=set
 }
 return groups
}
export function brushCells(i,width,mode=''){
 const x=i%N,z=Math.floor(i/N),round=['hill','lake'].includes(mode)
 if(round)width=Math.max(3,width)
 let left=x-(width>>1),back=z-(width>>1)
 if(!round){
 left=Math.max(0,Math.min(N-width,left));back=Math.max(0,Math.min(D-width,back))
 return slots({x:left,z:back},[width,width])
 }
 const result=[]
 for(let a=left;a<left+width;a++)for(let b=back;b<back+width;b++){
 if(a>=0&&b>=0&&a<N&&b<D&&Math.hypot(a-x,b-z)<width/2-.05)result.push(b*N+a)
 }
 return result
}
export const wet=k=>k===2||k===3
export const floorY=(h,k)=>h*STEP-(wet(k)?.165:0)
export function buildRelief(stage,land){
 const box=new T.BoxGeometry(),mat=new T.Matrix4(),color=new T.Color()
 const blocks=(size,material=new T.MeshLambertMaterial())=>{
 const m=new T.InstancedMesh(box,material,size);m.count=0;m.receiveShadow=true;m.frustumCulled=false
 stage.add(m);return m
 }
 let limit=N*D
 let soil=blocks(limit),caps=blocks(limit),detail=blocks(limit*2,new T.MeshBasicMaterial()),probe=blocks(limit,new T.MeshBasicMaterial())
 const lines=blocks(81,new T.MeshBasicMaterial({transparent:true,opacity:.48,depthWrite:false,color:0xfffaca}))
 probe.removeFromParent();soil.castShadow=caps.castShadow=true
 const edges=new T.LineSegments(new T.BufferGeometry(),new T.LineBasicMaterial({color:0xfcffe8,opacity:.43,transparent:true}))
 stage.add(edges);land.grid=edges
 function put(m,x,y,z,w,h,d,c){
 if(m===detail&&m.count===m.instanceMatrix.count){
 // Grow only when the visible detail count needs it, not the theoretical water maximum.
 const next=blocks(Math.ceil(m.count*1.5),m.material)
 next.count=m.count
 next.instanceMatrix.array.set(m.instanceMatrix.array)
 next.setColorAt(0,color)
 next.instanceColor.array.set(m.instanceColor.array)
 m.removeFromParent();m.dispose();detail=m=next
 }
 m.setMatrixAt(m.count,mat.makeScale(w,h,d).setPosition(x,y,z))
 if(c)m.setColorAt(m.count,color.set(c))
 m.count++
 }
 function update(m){
 m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true;m.boundingSphere=null
 }
 function fill(levels,surface=flat(),half=false){
 if(N*D>limit){
 for(const m of [soil,caps,detail,probe]){m.removeFromParent();m.dispose();m.material.dispose()}
 limit=N*D
 soil=blocks(limit);caps=blocks(limit);probe=blocks(limit,new T.MeshBasicMaterial())
 detail=blocks(limit*2,new T.MeshBasicMaterial())
 probe.removeFromParent();soil.castShadow=caps.castShadow=true
 }
 const verts=[],base=levels.reduce((a,b)=>Math.min(a,b),0)*STEP-1.32
 for(const m of [soil,caps,detail,probe])m.count=0
 for(let i=0;i<N*D;i++){
 const u=i%N,v=Math.floor(i/N),x=u-(N-1)/2,z=v-(D-1)/2,k=surface[i],water=wet(k)
 const y=floorY(levels[i],k)+.016,r=((i*119+v*73+u*v*31)%109)/109
 put(probe,x,(y+base)/2,z,1,y-base,1)
 put(soil,x,(base+y-.18)/2,z,.9999,y-base-.18,.9999,['#c37841','#db9253','#d78b4f','#c27b46'][i%4])
 const colors=[['#9dd452','#98cf4c','#a6da5b','#a1d954'],['#e4b575','#e6ae69','#dda968','#e7b16c'],['#2cbecd','#2cbacb','#28b9c6','#2dbccb'],['#3fcbbd','#3bcac1','#3ec6b8','#36cabb']]
 put(caps,x,y-.092,z,1,.184,1,k>=4?winter[k-4][r<.5?0:1]:colors[k][Math.floor(r*4)])
 if(water){
 put(detail,x+r*.4-.2,y+.006,z+.27-r*.54,.16+r*.17,.008,.022,'#a9f6ed')
 if(r>.48)put(detail,x+.17,y+.006,z+.33-r*.54,.14,.008,.018,'#74e3ef')
 for(const [dx,dz] of [[1,0],[0,1],[-1,0],[0,-1]]){
 const j=i+dx+dz*N
 if(u+dx<0||u+dx>=N||v+dz<0||v+dz>=D)continue
 const diff=y-.016-floorY(levels[j],surface[j])
 if(wet(surface[j])&&diff>.01){
 put(detail,x+.502*dx,y-diff/2,z+.502*dz,dx?.014:1,diff,dz?.014:1,'#3ebbd1')
 put(detail,x+.55*dx,y-diff+.016,z+.55*dz,dx?.15:1,.033,dz?.15:1,'#cbfffc')
 for(let n=-1;n<2;n++)put(detail,x+.516*dx+n*.3*dz,y-diff/2,z+.516*dz+n*.3*dx,dx?.016:.043,diff,dz?.016:.043,'#9bf2fa')
 }else if(diff<-.01)put(detail,x+.472*dx,y+.004,z+.472*dz,dx?.055:1,.013,dz?.055:1,'#b0f9e7')
 }
 }else if(k>=4){
 const stripe=(dx,dz,w,d,c,h=.01)=>put(detail,x+dx,y+.004+h/2,z+dz,w,h,d,c)
 if(k===16){
 if((u+v)%3===0){stripe(0,0,.26,.045,'#dc7781');stripe(0,0,.045,.26,'#dc7781')}
 }else if(k===6){
 for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]])if(surface[i+a+b*N]!==k)stripe(.39*a,.39*b,a?.055:1,b?.055:1,'#fffcdf')
 if(surface[i-N]!==6&&surface[i+N]===6&&surface[i+2*N]!==6&&u%2===0)stripe(0,.49,.78,.09,'#fffce9')
 if(surface[i+1]===6&&v%2===0&&((surface[i-1]!==6&&surface[i+2]!==6)||(surface[i-1]===6&&surface[i+2]===6&&surface[i-2]!==6&&surface[i+3]!==6)))stripe(.49,0,.09,.78,'#fffce9')
 }else if(k===7||k===11||k===15){
 const c=k===7?'#ba7756':'#b88255'
 stripe(0,-.485,1,.03,c);stripe(0,0,1,.03,c)
 stripe(-.48,.25,.04,.5,c);stripe(0,-.25,.04,.5,c)
 if(k===15&&(surface[i-1]!==15||surface[i+1]!==15)&&!(v%2))stripe(0,0,.26,.28,'#875538',.54)
 }else if(k===8||k===12||k===13||k===14){
 const c=k===12?'#d79b82':'#c6bca9'
 stripe(0,-.48,1,.032,c);stripe(-.48,0,.032,1,c)
 }else if(k===9||k===10){
 stripe(0,0,.87,.85,k===9?'#dfaa55':'#bb8565',.045)
 }else if(r>.88)stripe(.1,-.12,.11,.06,k===4?'#daebed':'#efcfa1')
 }else{
 put(detail,x+r*.68-.35,y+.003,z+.18-r*.5,.08+r*.086,.006,.048,k?'#f8cc8f':'#b8e366')
 put(detail,x+.18-r*.52,y+.003,z+.33-r*.15,.064,.006,.04,k?'#ce9658':'#91c447')
 }
 for(let s of (half?[-.5,0,.5]:[-.5,.5]))verts.push(x+s,y+.06,z-.5,x+s,y+.06,z+.5,x-.5,y+.06,z+s,x+.5,y+.06,z+s)
 }
 for(const m of [soil,caps,detail,probe])update(m)
 edges.geometry.dispose();edges.geometry=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(verts,3))
 }
 function hover(idx,levels,surface){
 lines.count=0
 for(let i of idx)put(lines,i%N-(N-1)/2,floorY(levels[i],surface[i])+.084,Math.floor(i/N)-(D-1)/2,.97,.012,.97)
 update(lines)
 }
 return {fill,hover,get probe(){return probe}}
}

// A stroke uses its starting heights so that crossing the same tile twice is stable.
export function paintStroke(levels,surface,groups,blocked,start,mode,width,target){
 const H=levels.slice(),S=surface.slice(),base=levels[start]
 let previous,skipped=false
 function paint(i){
 let changed=false
 const x=i%N,z=Math.floor(i/N)
 function set(j,h,k){
 h=Math.max(MIN,Math.min(MAX,h))
 if(H[j]!==h||S[j]!==k){H[j]=h;S[j]=k;changed=true}
 }
 for(const j of brushCells(i,width,mode)){
 if(['river','lake','dirt','grass','unknown','snow','sand','road','brick','stone','field','bed','wood','border','plaza','frost','pier'].includes(mode)){
 const k={river:2,lake:3,dirt:1,grass:0,snow:4,sand:5,road:6,brick:7,stone:8,field:9,bed:10,wood:11,border:12,plaza:13,frost:14,pier:15,unknown:16}[mode]
 if(wet(k)&&blocked.has(j)){skipped=true;continue}
 set(j,H[j],k)
 if(mode==='lake')for(const t of groups[j])set(t,base,S[t])
 continue
 }
 let n=mode==='level'?target:mode==='flat'?base:levels[j]+(mode==='up'?1:-1)
 if(mode==='hill'){
 const r=Math.max(3,width)/2
 n=levels[j]+Math.max(1,Math.ceil((r-Math.hypot(j%N-x,Math.floor(j/N)-z))*.85))
 }
 for(const t of groups[j])set(t,mode==='hill'?Math.max(H[t],n):n,S[t])
 }
 return changed
 }
 function line(i){
 let changed=false,prev=previous??i
 const x=prev%N,z=Math.floor(prev/N),dx=i%N-x,dz=Math.floor(i/N)-z,count=Math.max(1,Math.abs(dx),Math.abs(dz))
 for(let a=1;a<=count;a++){
 const u=x+Math.round(a*dx/count),v=z+Math.round(a*dz/count)
 if(mode==='river'&&u!==prev%N&&v!==Math.floor(prev/N))changed=paint(v*N+prev%N)||changed
 prev=v*N+u;changed=paint(prev)||changed
 }
 previous=i
 return changed
 }
 return {H,S,line,get skipped(){return skipped}}
}
