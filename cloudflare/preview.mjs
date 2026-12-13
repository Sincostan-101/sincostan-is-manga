import {DatabaseSync} from 'node:sqlite'
import {readFileSync} from 'node:fs'

import worker from './dist/server/index.js'
import assert from 'node:assert/strict'
const db=new DatabaseSync(':memory:')
const DB={prepare(q){let stmt=db.prepare(q),args=[];return {bind(...x){args=x;return this},run(){return stmt.run(...args)},all(){return {results:stmt.all(...args)}}}},batch(a){return a.map(b=>b.run())}}
const OWNER_PASSWORD=crypto.randomUUID()
const auth='Basic '+btoa('owner:'+OWNER_PASSWORD)
for(const path of ['/','/api']){
 const req=new Request('https://localhost'+path)
 assert.equal((await worker.fetch(req,{DB})).status,503)
 assert.equal((await worker.fetch(req,{DB,OWNER_PASSWORD})).status,401)
 assert.equal((await worker.fetch(new Request(req,{headers:{authorization:'Basic invalid'}}),{DB,OWNER_PASSWORD})).status,401)
}
const page = await worker.fetch(new Request('https://localhost/',{headers:{authorization:auth}}),{DB,OWNER_PASSWORD})
assert.equal(page.status,200)
const builtClient = (await page.text()).match(/<script>([\s\S]+)<\/script>/)[1]
console.log('Private page and API tests passed')

const request=(body)=>worker.fetch(new Request('http://localhost/api',body?{method:'POST',headers:{authorization:auth,'Content-Type':'application/json'},body:JSON.stringify(body)}:{headers:{authorization:auth}}),{DB,OWNER_PASSWORD}).then(x=>x.json())
const {state}=await request()
let id=state.catalog[0].id
assert(state.catalog.length>300)
assert(state.sales.filter(x=>x.isbn==='9781593070205').length===6)
await request({act:'save',id,value:'Đã có'})
assert.equal((await request()).state['s'+id],'Đã có')
await request({act:'save',id,value:''})
await request({act:'follow',id:'Berserk',value:true})
assert.equal((await request()).state.fBerserk,true)
await request({act:'follow',id:'Berserk',value:false})
import vm from 'node:vm'
const elements={}
const ctx=vm.createContext({reference:JSON.parse(readFileSync("reference.json","utf8")).concat(JSON.parse(readFileSync("evangelion.json")).reference),console,setTimeout,clearTimeout,URL,fetch:()=>Promise.resolve({json:request}),window:{location:{hash:""},scrollTo(){}},document:{getElementById(id){return elements[id]??={setAttribute(){},close(){},showModal(){}}},querySelector(){return null},querySelectorAll(){return []}}})
vm.runInContext(builtClient,ctx)
await new Promise(res=>setTimeout(res,50))
assert(elements.app.innerHTML.includes('Mới cập nhật'))
vm.runInContext("for(let n of names){for(let t=0;t<10;t++)go('profile',n,t)};for(let k in nav)go(k);for(let i=0;i<all.length;i++)openItem(i);",ctx)
console.log(vm.runInContext("names.map(n=>[n,refSum(reference.filter(x=>x.series===n)),reference.filter(r=>r.count&&r.series===n&&!all.some(d=>referenceId(d)===r.id)).map(r=>r.id)])",ctx))
{
 const hidden=state.catalog.filter(d=>d.series==='Dungeon Meshi'&&d.containedIn)
 assert.equal(hidden.length,4)
 for(const d of hidden){
  const p=state.catalog.find(x=>x.id===d.containedIn)
  assert(p?.bundlePrice&&!d.price&&!d.bundlePrice&&!d.cover)
  assert.equal(vm.runInContext('all.some(d=>d.id==='+JSON.stringify(d.id)+')',ctx),false)
 }
}
console.log('SQLite and render tests passed')
for(const p of JSON.parse(readFileSync('manga-collections.json','utf8'))){
 const rows=state.catalog.filter(d=>d.series===p.series)
 const editionIds = new Set(rows.map(d=>d.id))
 assert.equal(rows.length, editionIds.size)
 for(const d of p.books)
  assert(editionIds.has([p.series,d.market,d.kind,'In',d.isbn||d.code,d.variant||''].join('|')), 'Missing original edition '+d.title)
 ctx.selectedSeries=p.series
 vm.runInContext("go('profile',selectedSeries,0)",ctx)
 assert(elements.app.innerHTML.includes(p.series))
 vm.runInContext("go('profile',selectedSeries,9)",ctx)
 assert(elements.app.innerHTML.includes('Đối chiếu ấn phẩm'))
 vm.runInContext("go('gallery',selectedSeries)",ctx)
 assert(elements.app.innerHTML.includes('Thư viện bìa'))
 assert(rows.every(d=>!d.noCover||!d.cover))
 await request({act:'follow',id:p.series,value:true})
 assert.equal((await request()).state['f'+p.series],true)
 await request({act:'follow',id:p.series,value:false})
}
documentTest()
function documentTest(){
ctx.document.querySelectorAll=s=>s==='#jackets .thumb'?[]:Array.from({length:10},()=>({setAttribute(){}}))
const check=s=>vm.runInContext(s,ctx)
check("go('profile','Berserk',1)")
assert(elements.app.innerHTML.includes('id="panel"'))
assert(elements.app.innerHTML.includes('id="bookQuery"'))
check("togglePanel()");assert.equal(elements.panel.hidden,true)
check("togglePanel()");assert.equal(elements.panel.hidden,false)
for(let s of ['tap 43','978-1-59307-020-5','Deluxe']){ctx.word=s;assert(!check("queryBooks=word;bookResults()").includes('Không tìm thấy'))}
assert(check("queryBooks='zzzzzzz';bookResults()").includes('Không tìm thấy'))
check("setTab(3);bookKind='Bản thường';bookMarket='Nhật Bản';updateBooks()")
assert(elements.bookResults.innerHTML.includes('43 cuốn'))
console.log('Search, filters, toggle OK')
}

const eva = state.catalog.filter(d => d.series === 'Neon Genesis Evangelion')
assert(eva.length >= 345)
assert(new Set(state.catalog.map(d=>d.id)).size === state.catalog.length)
await request({act:'follow',id:eva[0].series,value:true})
assert.equal((await request()).state['f'+eva[0].series],true)
await request({act:'save',id:eva[0].id,value:'Muốn mua'})
assert.equal((await request()).state['s'+eva[0].id],'Muốn mua')

const fresh = (await request()).state
const review=JSON.parse(readFileSync("price-audit.json"))
for(const q of review.quotes)assert(fresh.sales.some(s=>s.url===q.url&&s.price===q.price&&s.record===q.record))
for(const b of fresh.catalog.filter(d=>d.bundlePrice))assert(!b.price)
assert(fresh.sales.some(q=>q.record?.includes('9781595823212')&&q.price==='782882 VND'))
assert(fresh.sales.some(q=>q.record?.includes('Part One · Special')&&q.price==='69.96 USD'))
console.log('Prices by series')
for(const series of new Set(fresh.catalog.map(d=>d.series))){
 const rows=fresh.catalog.filter(d=>d.series===series&&d.format)
 const missing=rows.filter(d=>!d.price&&!fresh.sales.some(q=>q.type&&q.record===d.id))
 console.log(series,rows.length,missing.length,missing.filter(d=>d.bundlePrice).length)
}
