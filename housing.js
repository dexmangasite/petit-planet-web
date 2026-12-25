import {N,D} from './grid.js'
import {slots,wet} from './terrain.js'

/** @type {Record<string,[string,string,number,string,number,string]>} */
export const grades={
 small:['Nhà tranh nhỏ','Small Cottage',5,'8 × 8 ô',1200,'Hoàn thành nhiệm vụ Ngôi nhà mới'],
 charming:['Nhà tranh quyến rũ','Charming Cottage',7,'10 × 10 ô',5000,'Hoàn thành nhiệm vụ Ngôi nhà lớn hơn'],
 bright:['Bright Cottage','Bright Cottage',7,'2 phòng',50000,'Đạt 600 điểm nhà ở Loomix Decor']
}
export const designs={

 Yunguo:['Nhà Thu Hoạch Tre','Bamboo Harvest',646220,'#237544','#81c94d','#9d3920','#875129',0],
 Heyu:['Nhà Thông Vĩnh Cửu','Timeless Pine',649925,'#394a2f','#cec279','#a7221d','#693425',1],
 Isaki:['Nhà Khúc Ca Côn Trùng','Bugsong',646221,'#b36320','#ffc94a','#216762','#d18546',2],
 Msafiri:['Nhà Hoàng Hôn Xavan','Savanna Sunset',647720,'#d67539','#ffe6aa','#cb5e29','#ebe1bc',3],
 Manna:['Nhà Tua Đào','Peach Tassel',648093,'#62963c','#bfdc56','#a43426','#da8551',0],
 Tika:['Nhà Mầm Vườn Quả','Orchard Sprout',648192,'#87ad19','#dfeb4a','#dfac24','#b59651',2],
 Harpeno:['Nhà Bến Sao','Starhaven',648191,'#b67b2a','#ffd758','#294594','#e79637',4],
 Dorjelang:['Nhà Yakraft','Yakraft',649014,'#b3733a','#ffe1ac','#6e412e','#f6dbab',3],
 Rebella:['Nhà Hoang Dã Fluorite','Fluorite Wilds',651676,'#0d72aa','#64ebfa','#164790','#4190be',5]
}
const info={mtype:'Công trình nhà ở',size:[5,4,4],level:'hand',layer:1,preview:'heyu-icon.svg'}
const link='https://game8.co/games/Petit-Planet/archives/'
export const homes=[
 ...Object.entries(grades).map(([grade,[style,en,w,inside,price,req]])=>({...info,id:'house-'+grade,resident:'Nhà chính',grade,vi:style,style:'Nhà người chơi',en,dims:[w,4],size:[w,4,4],foot:[w,4],inside,price,req,page:link+641243})),
 ...Object.entries(designs).map(([resident,[style,en,article]])=>({...info,id:'house-'+resident.toLowerCase(),resident,vi:'Nhà của '+resident,style,en:en+' House',dims:[5,4],foot:[5,4],inside:'8 × 8 ô',page:link+article}))
]
export const houseById=new Map(homes.map(a=>[a.id,a]))
export const isHome=p=>houseById.has(p?.id)
export const residents=['Nhà chính','Yunguo','Manna','Heyu','Tika']
export function entry(p){
 const {x,z,turn}=p,b=(houseById.get(p.id).dims[0]-2)/2
 return [{x:x+b,z:z+4,w:2,d:1},{x:x+4,z:z+b,w:1,d:2},{x:x+b,z:z-1,w:2,d:1},{x:x-1,z:z+b,w:1,d:2}][turn]
}
export const entryCells=p=>{const e=entry(p);return slots(e,[e.w,e.d])}
export function doorOK(p,H,S){
 const e=entry(p)
 return houseById.get(p.id)?.resident===p.resident&&e.x>=0&&e.z>=0&&e.x+e.w<=N&&e.z+e.d<=D&&entryCells(p).every(i=>!wet(S[i])&&H[i]===H[Math.floor(p.z)*N+Math.floor(p.x)])
}
export function blocksDoor(p,q,dims){
 const {x,z,w,d}=entry(p),[a,b]=dims(q)
 return q.x<x+w&&q.x+a>x&&q.z<z+d&&q.z+b>z
}
export const splitMap=(items,levels,surface,width=N,depth=D)=>({width,depth,levels,surface,items:items.filter(p=>!isHome(p)),houses:items.filter(isHome)})
export function readMap(state){
 if(!Array.isArray(state.items)||state.items.some(isHome))throw Error('Danh sách vật phẩm không hợp lệ')
 if(!state.houses)return state.items
 if(!Array.isArray(state.houses)||!state.houses.every(isHome))throw Error('Danh sách nhà không hợp lệ')
 return state.items.concat(state.houses)
}
// Match only pieces already represented in the Heyu layout and MuMu catalogue.
export const heyuParts={f4973:0,f4975:1,f4983:2,f5253:3,f4904:5,f4965:6,f4985:7,f4987:8,f4979:9,f4176:12,f5399:15,f5396:16,f5395:17,f5394:18,f5392:19,f5397:20,f3672:22,f4485:23,f4437:26,f3665:27,f4551:28,f4951:29,f4505:30,f5509:31,f5516:32,f4152:34,f3493:35,f4503:36}

