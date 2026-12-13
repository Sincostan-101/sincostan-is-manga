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
// King Records sells these as complete packages. Keep the legacy collection
// keys on their corresponding editions and price each package only once.
const packaged=eva.seed.filter(d=>d.kind==='Sách kèm đĩa')
function box(match,title,code,date,amount,cover,url,note,artSource=url){
 const d=packaged.find(x=>x.title.includes(match))
 if(!d)throw Error('Missing package '+match)
 Object.assign(d,{title,code,date,kind:'Boxset Blu-ray',vol:null,cover,url,artSource,
  bundleSource:url,bundleName:code,bundlePrice:amount+' JPY',price:'',
  note:code+' · '+note,preorder:date==='2027-02-24'})
 return d
}
const movie='EVANGELION 30th Anniversary Movie Collection · '
const movieURL='https://www.evangelion.jp/30th_anniversary_movie_collection.html'
box('TV · Tái bản',movie+'Full Complete · 28 đĩa','KIZX-90683～90710','2025-12-10',110000,
 'https://www.evangelion.jp/img_rn/30th/item2_1.jpg',movieURL,'Bản giới hạn gồm TV và Rebuild. 24 Blu-ray + 4 UHD 4K, hộp acrylic. Kèm sách Rebuild 232 trang và sách TV 176 trang tái bản từ hộp 2015.')
const complete=box('Collection · Rebuild',movie+'Complete · 18 đĩa','KIZX-90711～90728','2025-12-10',77000,
 'https://www.evangelion.jp/img_rn/30th/item1_1.jpg',movieURL,'Bản giới hạn Rebuild. 14 Blu-ray + 4 UHD 4K, hộp acrylic và sách 232 trang.')
const standard={...complete,id:'Neon Genesis Evangelion|JP|Boxset Blu-ray|In|KIXA-1007|',title:'Standard KIXA-1007',ref:0}
packaged.push(standard)
eva.seed.push(standard)
box('Standard KIXA-1007',movie+'Blu-ray · 6 đĩa','KIXA-1007～1012','2025-12-10',27500,
 'https://www.evangelion.jp/img_rn/30th/item3_1.jpg',movieURL,'Bản thường Rebuild. 6 Blu-ray, hộp ngoài và sách 24 trang có nội dung riêng.')
box('BOX · 2015','Neon Genesis Evangelion Blu-ray BOX · 2015','KIXA-90501','2015-08-26',41800,
 'https://cdn.suruga-ya.jp/database/pics_webp/game/428049253.jpg.webp','https://www.suruga-ya.jp/product/detail/428049253','10 Blu-ray và sách gốc 176 trang. Giá niêm yết theo Suruga-ya.')
const shin='EVANGELION:3.0+1.11 · '
const shinArt='https://jbox.com/media/cache/sylius_shop_product_original/34/81/c32405eea95b2bc438486a1fd1f9.jpg'
const shinSource='https://jbox.com/shop/product/EVANGELION3010-THRICE-UPON-A-TIME----First-Limited-Edition--Blu-ray4K-Ultra-HD-Blu-ray'
box('Booklet giải thích',shin+'Giới hạn 4K','KIZX-90548～90550','2023-03-08',10780,shinArt,
 'https://www.evangelion.jp/final_bd_dvd.html','2 Blu-ray + 1 UHD 4K, hộp digipak và sách giải thích 28 trang.',shinSource)
box('AVANT1',shin+'Giới hạn 4K · EVANGELION STORE','KIZX-90548～90550 · STORE','2023-03-08',12100,shinArt,
 'https://news.kingrecords.co.jp/2022/12/9936/','Cùng hộp 4K và sách 28 trang. Gói riêng của EVANGELION STORE có thêm bản sao kịch bản AVANT1 / AVANT2 / A PART. Giá đã gồm toàn bộ hộp.',shinSource)
const script=packaged.find(d=>d.title.includes('Kịch bản lồng tiếng'))
const eventBox=box('Booklet phỏng vấn','EVANGELION:30+； Blu-ray BOX · 4 đĩa','KIXA-1030～1033','2027-02-24',27500,
 'https://www.kingrecords.co.jp/img/goods/L/KIXA-1030_53cbecd0cefb434e964794e0624ae32d.jpg','https://www.kingrecords.co.jp/cs/g/gKIXA-1030/','Hộp sự kiện kỷ niệm 30 năm. Kèm bản sao kịch bản lồng tiếng và sách phỏng vấn diễn viên cùng ê-kíp.')
eventBox.caption='Hình sản phẩm đặt trước · King Records'
eventBox.legacyId=script.id
eva.seed=eva.seed.filter(d=>d!==script)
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


