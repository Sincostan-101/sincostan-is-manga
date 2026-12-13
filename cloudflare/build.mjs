import fs from 'node:fs'
const read=p=>fs.readFileSync(p,'utf8').replace(/^\uFEFF/,'')
const json=p=>JSON.parse(read(p+'.json'))
const data=[...json('jp'),...json('jpExtra'),...json('enExtra'),...json('en'),...json('vn'),...json('news'),...json('supplement'),...json('expansion').books].filter(x=>!x.format||x.format==='In')
const jackets=new Map(read('covers.txt').trim().split(/\s+/).map(p=>[p.split('/')[0],'https://dvs-cover.kodansha.co.jp/'+p]))
for(const d of data.filter(x=>x.series==='Vinland Saga'||x.series==='Vagabond'&&x.market==='JP')){
 const cover=jackets.get(d.url.split('/').pop())
 if(cover)d.cover=cover
 if(d.market==='US'&&d.isbn&&!d.cover)d.cover='https://images.penguinrandomhouse.com/cover/700jpg/'+d.isbn
}
const art=json('jackets')
const keys=new Set()
for (const d of data){
 if(!['Berserk','Vinland Saga','Vagabond',"Cheat Fuyo Majutsushi","Around 40 Otoko no Isekai Tsuuhan","Dungeon Meshi"].includes(d.series)||!d.url)throw Error(JSON.stringify(d))
 d.id=[d.series,d.market,d.kind,d.format,d.isbn||d.code||d.title,d.variant].join('|')
 if(keys.has(d.id))throw Error(d.id)
 Object.assign(d,art[d.id]||{})
 keys.add(d.id)
}
const eva=json('evangelion'), rt=json('retake')
eva.seed.push(...rt.seed)
eva.sales.push(...rt.sales)
for(const d of eva.seed){if(d.series!=='Neon Genesis Evangelion'||!d.url||!d.id||keys.has(d.id))throw Error(d.id);keys.add(d.id);data.push(d)}
const html=read('page.html').replace('STYLE_HERE',()=>read('style.css').replace('GUTS_IMAGE',fs.readFileSync('guts.jpg').toString('base64'))).replace('SCRIPT_HERE',()=> 'const reference='+JSON.stringify(json('reference').concat(eva.reference))+';'+read('client.js'))
const constants={html,seed:data,images:json('assets'),sales:json('listings').concat(json('expansion').sales)}
;((data,sales,market)=>{const ids=new Set(data.map(x=>x.id))
 for(const key of Object.keys(market.corrections))if(!ids.has(key))throw Error('Unknown edition '+key)
 for(const d of data)Object.assign(d,market.corrections[d.id]||{})
 for(const q of sales)if(market.unconfirmed.includes(q.url))q.status='Chưa xác nhận lại'
 for(const q of market.quotes){if(q.record&&!ids.has(q.record)||!q.record&&!q.lot||!q.url.startsWith('https://'))throw Error(q.url);sales.push(q)}
})(data,constants.sales,json('market'))
constants.sales.push(...eva.sales)
for(const sale of constants.sales)if(sale.record&&!keys.has(sale.record))throw Error(sale.record)
Object.assign(constants.images,eva.images)
const audit=json('price-audit')
for(const [key,change] of Object.entries(audit.fix)){
 const book=data.find(d=>d.id===key)
 if(!book)throw Error('Unknown price record '+key)
 if(change.price && book.price)continue
 Object.assign(book,change)
}
for(const q of audit.quotes){
 if(!q.url.startsWith('https://') || !q.price || !(q.lot || keys.has(q.record)))throw Error(q.url)
 if(!constants.sales.some(s=>s.record===q.record&&s.url===q.url))constants.sales.push(q)
}
constants.images.vinland1=jackets.get('0000029270')
constants.images.berserk1=data[0].cover
constants.images.vagabond1=jackets.get('0000007491')
fs.mkdirSync('dist/server',{recursive:true})
fs.writeFileSync('dist/server/index.js','const {html,seed,images,sales}='+JSON.stringify(constants)+';\n'+read('server.js'))
console.log(data.length,'records')


