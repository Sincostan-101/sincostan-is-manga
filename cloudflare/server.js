const mal={'Neon Genesis Evangelion':'新世紀エヴァンゲリオン','Berserk':2,'Vinland Saga':642,'Vagabond':656,...{"Cheat Fuyo Majutsushi":"追放されたチート付与魔術師は気ままなセカンドライフを謳歌する。","Around 40 Otoko no Isekai Tsuuhan":"アラフォー男の異世界通販生活","Dungeon Meshi":"ダンジョン飯"}}
const asJSON=x=>Response.json(x,{headers:{'Cache-Control':'no-store'}})
const today=()=>new Date(Date.now()+25200000).toISOString().slice(0,10)
async function remote(url){
 const r=await fetch(url,{signal:AbortSignal.timeout(8000),headers:{Accept:'application/json'}})
 if(!r.ok)throw Error('HTTP '+r.status)
 return r.json()
}
export default {async fetch(req,env){

const headers={'Cache-Control':'private, no-store','Referrer-Policy':'no-referrer','X-Frame-Options':'DENY','X-Content-Type-Options':'nosniff'}
if(!env.OWNER_PASSWORD || env.OWNER_PASSWORD.length<20) return new Response('Private site',{status:503,headers})
const expected='Basic '+btoa('owner:'+env.OWNER_PASSWORD)
const provided=req.headers.get('authorization')||''
const digest=async v=>new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(v)))
const [a,b]=await Promise.all([digest(expected),digest(provided)])
let diff=0
for(let i=0;i<a.length;i++)diff|=a[i]^b[i]
if(diff)return new Response('Unauthorized',{status:401,headers:{...headers,'WWW-Authenticate':'Basic realm="MangaKe"'}})
if(req.method==='POST' && req.headers.has('origin') && req.headers.get('origin')!==new URL(req.url).origin)return new Response(null,{status:403})
let path=new URL(req.url).pathname
if(path==='/')return new Response(html,{headers:{...headers,'Content-Type':'text/html;charset=utf-8'}})
if(path!='/api')return new Response('',{status:404})
const db=env.DB, sql=(s,...args)=>args.length?db.prepare(s).bind(...args):db.prepare(s)
const now=new Date().toISOString()
const put=(id,v)=>sql('INSERT OR REPLACE INTO records VALUES (?,?)',id,JSON.stringify(v))
const log=(series,note,x)=>sql('INSERT INTO changes(at,series,note,data) VALUES(?,?,?,?)',now,series,note,JSON.stringify(x))
let state={}
try{

 await db.batch([
  sql('CREATE TABLE IF NOT EXISTS records (id TEXT PRIMARY KEY, value TEXT NOT NULL)'),
  sql('CREATE TABLE IF NOT EXISTS changes (id INTEGER PRIMARY KEY AUTOINCREMENT, at TEXT NOT NULL, series TEXT NOT NULL, note TEXT NOT NULL, data TEXT NOT NULL)')
 ])
 for(const row of (await sql('SELECT * FROM records').all()).results) state[row.id]=JSON.parse(row.value)
 for(const d of seed)if(d.legacyId && !Object.hasOwn(state,'s'+d.id) && state['s'+d.legacyId]){
  state['s'+d.id]=state['s'+d.legacyId]
 }
 state.catalog=seed
 state.sales=sales
 if(req.method==='POST'){
 if(req.headers.get('content-type')!=='application/json'||req.headers.get('sec-fetch-site')==='cross-site')return new Response('',{status:403})
 const {act,id,value}=await req.json()
 if(act==='save'&&state.catalog.some(x=>x.id===id)&&['','Đã có','Muốn mua','Đang tìm'].includes(value))await put('s'+id,value).run()
 else if(act==='follow'&&Object.hasOwn(mal,id)&&typeof value==='boolean')await put('f'+id,value).run()
 else if(act==='refresh'&&Object.hasOwn(mal,id)){
 const old=state['r'+id]||{}
 if(Date.now()-Date.parse(old.at)<60000)return asJSON({message:'Vừa kiểm tra. Thử lại sau một phút.'})
 const snap={...old,at:now}
 let notes=[]
 const nums=[...new Set(state.catalog.filter(x=>x.series===id&&x.market==='JP'&&x.isbn).map(x=>String(x.isbn).replace(/-/g,'')))]
 await Promise.all([ (async()=>{
 try{
 const jp=typeof mal[id]==='string'?mal[id]:''
 let key=mal[id]
 if(jp){
 const found=(await remote('https://api.jikan.moe/v4/manga?type=manga&q='+encodeURIComponent(jp)+'&limit=10')).data
 key=found.find(x=>x.type==='Manga'&&x.title_japanese?.startsWith(jp))?.mal_id
 if(!key)throw Error('Chưa khớp tên Nhật')
 }
 const a=(await remote('https://api.jikan.moe/v4/manga/'+key+'/full')).data
 if(jp?!a.title_japanese?.startsWith(jp):a.title.toLowerCase()!==id.toLowerCase())throw Error('Tên không khớp')
 snap.meta={status:a.status,chapters:a.chapters,volumes:a.volumes,url:a.url,related:a.relations,at:now}
 snap.jikan='Đã kiểm tra'
 if(old.meta&&['status','chapters','volumes'].some(k=>old.meta[k]!==snap.meta[k]))notes.push('Dữ liệu MyAnimeList thay đổi')
 }catch(e){snap.jikan='Chưa kiểm tra được nguồn · '+e.message}
 })(),(async()=>{
 try{
 const a=await remote('https://api.openbd.jp/v1/get?isbn='+nums.join(','))
 if(!Array.isArray(a))throw Error('Không có phản hồi hợp lệ')
 snap.books=Object.fromEntries(a.filter(x=>x?.summary?.isbn).map(({summary:b})=>[b.isbn,{title:b.title,date:b.pubdate}]))
 snap.open='Khớp '+Object.keys(snap.books).length+' / '+nums.length+' ISBN'
 for(const b of state.catalog.filter(x=>x.series===id&&x.market==='JP')){
 const n=String(b.isbn).replace(/-/g,''),d=snap.books[n]?.date
 if(d&&d.length===8&&b.date&&d!==b.date.replace(/-/g,'')&&old.books?.[n]?.date!==d)notes.push(n+' · Khác ngày '+b.date+' / '+d)
 }
 }catch(e){snap.open='Chưa kiểm tra được nguồn · '+e.message}
 })()])
 await db.batch([put('r'+id,snap),log(id,notes.concat(['Jikan · '+snap.jikan,'openBD · '+snap.open]).join(' • '),{previous:old,current:snap})])
 return asJSON({message:'Jikan · '+snap.jikan+' / openBD · '+snap.open})
 }else return new Response('',{status:400})
 return asJSON({ok:true})
 }
 const history=(await sql('SELECT id,at,series,note FROM changes ORDER BY id DESC LIMIT 200').all()).results
 return asJSON({state,images,history,today:today()})
}catch(e){return Response.json({error:'Không thể kết nối cơ sở dữ liệu',state:{catalog:seed,sales},images,history:[],today:today()},{status:503})}
}}
