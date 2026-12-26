import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {inventory,summarize} from './map-counts.js'
import {placedKey,progressStore} from './tracking.js'
import {homes,readMap} from './housing.js'
import {sites} from './illusionn-sites.js'

const json=name=>JSON.parse(readFileSync(new URL(name+'.json',import.meta.url),'utf8'))
const data=new Map([...json('catalog'),...homes,...sites,{id:'shop'}].map(a=>[a.id,a]))
const db=new Map()
const storage={getItem:k=>db.get(k),setItem:(k,v)=>db.set(k,v),removeItem:k=>db.delete(k)}
let tested=0
for(const name of ['Ben-Hoa-Moc','illusionn','Pho-Hoa-Harumi','Thanh-Khe-Biet-Vien-Heyu','Tiem-ben-thac','Vuon-Thanh-Khe']){
 const map=json(name),items=readMap(map)
 const {all,ground}=inventory(items,data,map.levels,map.surface,map.width)
 const keys=items.map(p=>placedKey(p))
 assert.equal(new Set(keys).size,items.length,name+' has duplicate position keys')
 assert.equal(new Set(ground.map(p=>p.i)).size,map.width*map.depth)
 const rows=summarize(all)
 assert.deepEqual(rows.flatMap(r=>r.members.map(p=>p.i)).sort((a,b)=>a-b),items.map((_,i)=>i))
 for(const r of rows){
  assert.equal(r.members.length,r.count)
  assert.ok(r.members.every(p=>p.id===r.id))
 }
 tested+=all.length
 const store=progressStore(name,storage)
 const group=rows[0],one=items[group.i]
 assert.equal(store.count(keys),0)
 store.set([keys[group.i]],true)
 assert.equal(progressStore(name,storage).count(keys),1)
 assert.equal(progressStore(name+'-copy',storage).count(keys),0)
 assert.ok(store.has(placedKey({...one,x:one.x+4,z:one.z+6},{x:4,z:6})))
 assert.ok(store.has(placedKey({...one,x:one.x+1,checkId:keys[group.i]})))
 const filtered=summarize(all,String(group.h),group.group).find(r=>r.id===group.id)
 const selection=filtered.members.map(p=>keys[p.i])
 store.set(selection,true)
 assert.equal(store.count(keys),group.at.get(group.h))
 store.set(selection,false)
 assert.equal(progressStore(name,storage).count(keys),0)
}
const blocked=progressStore('test',{getItem(){throw Error()},setItem(){throw Error()}})
blocked.set(['a'],true)
assert.ok(blocked.has('a')&&!blocked.local)
console.log('Checklist OK · '+tested+' placements')
