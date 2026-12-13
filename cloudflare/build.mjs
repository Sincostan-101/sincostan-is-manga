import fs from 'node:fs'
import {applyCatalogQuality,priceFromNeighbors} from './catalog-quality.mjs'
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
const vampire={
 "series": "Chanto Suenai Kyuuketsuki-chan",
 "info": [
  "ちゃんと吸えない吸血鬼ちゃん",
  "Kyosuke Nishiki · 二式恭介",
  2021,
  "Monthly Dragon Age",
  "Hoàn thành · 9 tập",
  "Hài, học đường, lãng mạn, siêu nhiên",
  "Luna Ishikawa là ma cà rồng nổi tiếng ở trường nhưng lại vụng về khi hút máu. Khi phát hiện bí mật ấy, Tatsuta Ootori tình nguyện giúp cô luyện tập.",
  "Li’l Miss Vampire Can’t Suck Right Li'l Miss Vampire Can't Suck Right Vampires chan Can't Suck Properly Vampire-chan Can't Suck Properly Chanto Suenai Kyūketsuki-chan Chanto Suenai Kyuuketsuki chan Ma cà rồng",
  "https://dragonage-comic.com/product/kyuuketuki/",
  [
   [
    "Anime truyền hình",
    "12/10–28/12/2025 · 12 tập · feel. · Nếu đọc tiếp, có thể thử từ chương 36, tập 4 (ước tính, thứ tự chuyển thể có thay đổi).",
    "https://www.kyuketsuki-chan.com/onair/"
   ],
   [
    "Hộp đĩa kèm truyện",
    "27/02/2026 · Blu-ray hoặc DVD, mỗi hộp gồm 12 tập và truyện vẽ riêng.",
    "https://www.kyuketsuki-chan.com/bd/"
   ]
  ]
 ],
 "profile": {
  "en": "Li’l Miss Vampire Can’t Suck Right",
  "vn": "Chưa tìm thấy bản in tiếng Việt được NXB xác nhận.",
  "chap": "Đã kết thúc ở tập 9. Chưa xác nhận tổng số chương từ NXB.",
  "genre": "Hài, học đường, lãng mạn, siêu nhiên",
  "circulation": "Chưa xác minh",
  "source": "https://dragonage-comic.com/product/kyuuketuki/",
  "credit": "Dragon Age · Tra cứu 9 tập",
  "anime": "12/10–28/12/2025 · 12 tập · feel. · Nếu đọc tiếp, có thể thử từ chương 36, tập 4 (ước tính, thứ tự chuyển thể có thay đổi).",
  "collect": "Nhật · 9 tập B6. Yen Press · 3 tập đã ra, tập 4 dự kiến 27/04/2027. Hai hộp đĩa cùng nội dung chính, chọn theo định dạng.",
  "caveat": "Đã rà soát 13/12/2026 · Nhật, Anh, Mỹ, Việt Nam. Ảnh tra theo ISBN chỉ để tham khảo. Chưa xác minh đầy đủ phụ trương, tái bản, biến thể nhà sách và tình trạng tin cũ."
 },
 "books": [
  {
   "market": "JP",
   "publisher": "KADOKAWA",
   "kind": "Bản thường",
   "title": "ちゃんと吸えない吸血鬼ちゃん 1",
   "vol": 1,
   "date": "2021-10-08",
   "isbn": "9784040743141",
   "price": "792 JPY",
   "url": "https://www.kadokawa.co.jp/product/322107000743/",
   "note": "Dragon Comics Age · B6 · 164 trang.",
   "caption": "Ảnh tham khảo theo ISBN",
   "preorder": false
  },
  {
   "market": "JP",
   "publisher": "KADOKAWA",
   "kind": "Bản thường",
   "title": "ちゃんと吸えない吸血鬼ちゃん 2",
   "vol": 2,
   "date": "2022-03-09",
   "isbn": "9784040744643",
   "price": "792 JPY",
   "url": "https://www.kadokawa.co.jp/product/322111000707/",
   "note": "Dragon Comics Age · B6 · 162 trang.",
   "caption": "Ảnh tham khảo theo ISBN",
   "preorder": false
  },
  {
   "market": "JP",
   "publisher": "KADOKAWA",
   "kind": "Bản thường",
   "title": "ちゃんと吸えない吸血鬼ちゃん 3",
   "vol": 3,
   "date": "2022-09-09",
   "isbn": "9784040746715",
   "price": "792 JPY",
   "url": "https://www.kadokawa.co.jp/product/322205000395/",
   "note": "Dragon Comics Age · B6 · 162 trang.",
   "caption": "Ảnh tham khảo theo ISBN",
   "preorder": false
  },
  {
   "market": "JP",
   "publisher": "KADOKAWA",
   "kind": "Bản thường",
   "title": "ちゃんと吸えない吸血鬼ちゃん 4",
   "vol": 4,
   "date": "2023-04-07",
   "isbn": "9784040749389",
   "price": "792 JPY",
   "url": "https://www.kadokawa.co.jp/product/322212000712/",
   "note": "Dragon Comics Age · B6 · 162 trang.",
   "caption": "Ảnh tham khảo theo ISBN",
   "preorder": false
  },
  {
   "market": "JP",
   "publisher": "KADOKAWA",
   "kind": "Bản thường",
   "title": "ちゃんと吸えない吸血鬼ちゃん 5",
   "vol": 5,
   "date": "2023-10-06",
   "isbn": "9784040751719",
   "price": "792 JPY",
   "url": "https://www.kadokawa.co.jp/product/322306000831/",
   "note": "Dragon Comics Age · B6 · 162 trang.",
   "caption": "Ảnh tham khảo theo ISBN",
   "preorder": false
  },
  {
   "market": "JP",
   "publisher": "KADOKAWA",
   "kind": "Bản thường",
   "title": "ちゃんと吸えない吸血鬼ちゃん 6",
   "vol": 6,
   "date": "2024-05-09",
   "isbn": "9784040754413",
   "price": "792 JPY",
   "url": "https://www.kadokawa.co.jp/product/322401000425/",
   "note": "Dragon Comics Age · B6 · 162 trang.",
   "caption": "Ảnh tham khảo theo ISBN",
   "preorder": false
  },
  {
   "market": "JP",
   "publisher": "KADOKAWA",
   "kind": "Bản thường",
   "title": "ちゃんと吸えない吸血鬼ちゃん 7",
   "vol": 7,
   "date": "2024-10-09",
   "isbn": "9784040756455",
   "price": "792 JPY",
   "url": "https://www.kadokawa.co.jp/product/322407000277/",
   "note": "Dragon Comics Age · B6 · 162 trang.",
   "caption": "Ảnh tham khảo theo ISBN",
   "preorder": false
  },
  {
   "market": "JP",
   "publisher": "KADOKAWA",
   "kind": "Bản thường",
   "title": "ちゃんと吸えない吸血鬼ちゃん 8",
   "vol": 8,
   "date": "2025-04-09",
   "isbn": "9784040758688",
   "price": "792 JPY",
   "url": "https://www.kadokawa.co.jp/product/322412000058/",
   "note": "Dragon Comics Age · B6 · 162 trang.",
   "caption": "Ảnh tham khảo theo ISBN",
   "preorder": false
  },
  {
   "market": "JP",
   "publisher": "KADOKAWA",
   "kind": "Bản thường",
   "title": "ちゃんと吸えない吸血鬼ちゃん 9",
   "vol": 9,
   "date": "2025-10-09",
   "isbn": "9784040761220",
   "price": "792 JPY",
   "url": "https://www.kadokawa.co.jp/product/322506000621/",
   "note": "Dragon Comics Age · B6 · 162 trang.",
   "caption": "Ảnh tham khảo theo ISBN",
   "preorder": false
  },
  {
   "market": "US",
   "publisher": "Yen Press",
   "kind": "Bản thường",
   "title": "Li’l Miss Vampire Can’t Suck Right, Vol. 1",
   "vol": 1,
   "date": "2025-07-22",
   "isbn": "9798855409666",
   "price": "USD 13.00",
   "url": "https://yenpress.com/titles/9798855409666-li-l-miss-vampire-can-t-suck-right-vol-1",
   "note": "Bìa mềm · 5 × 7,5 inch · 164 trang.",
   "caption": "Ảnh tham khảo theo ISBN",
   "preorder": false
  },
  {
   "market": "US",
   "publisher": "Yen Press",
   "kind": "Bản thường",
   "title": "Li’l Miss Vampire Can’t Suck Right, Vol. 2",
   "vol": 2,
   "date": "2026-01-20",
   "isbn": "9798855409680",
   "price": "USD 13.00",
   "url": "https://yenpress.com/titles/9798855409680-li-l-miss-vampire-can-t-suck-right-vol-2",
   "note": "Bìa mềm · 5 × 7,5 inch · 162 trang.",
   "caption": "Ảnh tham khảo theo ISBN",
   "preorder": false
  },
  {
   "market": "US",
   "publisher": "Yen Press",
   "kind": "Bản thường",
   "title": "Li’l Miss Vampire Can’t Suck Right, Vol. 3",
   "vol": 3,
   "date": "2026-07-28",
   "isbn": "9798855409703",
   "price": "USD 13.00",
   "url": "https://yenpress.com/titles/9798855409703-li-l-miss-vampire-can-t-suck-right-vol-3",
   "note": "Bìa mềm · 5 × 7,5 inch · 162 trang.",
   "caption": "Ảnh tham khảo theo ISBN",
   "preorder": false
  },
  {
   "market": "US",
   "publisher": "Yen Press",
   "kind": "Bản thường",
   "title": "Li’l Miss Vampire Can’t Suck Right, Vol. 4",
   "vol": 4,
   "date": "2027-04-27",
   "isbn": "9798855409727",
   "price": "USD 13.00",
   "url": "https://yenpress.com/titles/9798855409727-li-l-miss-vampire-can-t-suck-right-vol-4",
   "note": "Bìa mềm · 5 × 7,5 inch · 162 trang.",
   "caption": "Ảnh tham khảo theo ISBN",
   "preorder": true
  },
  {
   "market": "JP",
   "publisher": "TVアニメ公式",
   "kind": "Boxset Blu-ray",
   "title": "ちゃんと吸えない吸血鬼ちゃん Blu-ray BOX",
   "date": "2026-02-27",
   "code": "KWXA-3468",
   "cover": "https://www.kyuketsuki-chan.com/assets/img/bd/bluray/bd_box.jpg",
   "caption": "Ảnh hộp Blu-ray chính thức",
   "url": "https://www.kyuketsuki-chan.com/bd/",
   "source2": "https://www.oricon.co.jp/prof/34386/products/1555099/1/",
   "bundleName": "KWXA-3468",
   "bundleSource": "https://www.kyuketsuki-chan.com/bd/",
   "bundlePrice": "33000 JPY",
   "price": "",
   "note": "Trọn 12 tập và truyện vẽ riêng kèm hộp. Ảnh hộp Blu-ray từ trang anime."
  },
  {
   "market": "JP",
   "publisher": "TVアニメ公式",
   "kind": "Boxset DVD",
   "title": "ちゃんと吸えない吸血鬼ちゃん DVD BOX",
   "date": "2026-02-27",
   "code": "KWBA-3469",
   "url": "https://www.kyuketsuki-chan.com/bd/",
   "source2": "https://www.animate-onlineshop.jp/pd/3292272/",
   "bundleName": "KWBA-3469",
   "bundleSource": "https://www.kyuketsuki-chan.com/bd/",
   "bundlePrice": "31900 JPY",
   "price": "",
   "note": "Trọn 12 tập và truyện vẽ riêng kèm hộp. Chưa xác minh bìa hộp."
  }
 ],
 "sale": {
  "series": "Chanto Suenai Kyuuketsuki-chan",
  "market": "JP",
  "lot": "Trọn bộ Nhật 1–9",
  "type": "rao",
  "price": "3900 JPY",
  "checked": "2026-12-13",
  "title": "Mercari",
  "url": "https://jp.mercari.com/item/m70254777052",
  "condition": "Sách cũ, có tập ố hoặc gấp nhẹ. Đã gồm vận chuyển nội địa.",
  "status": "Chưa xác nhận lại"
 }
}
for(const item of vampire.books){
 const d={series:vampire.series,format:'In',ref:0,...item}
 d.id=[d.series,d.market,d.kind,d.format,d.isbn||d.code,''].join('|')
 if(keys.has(d.id)||!d.url)throw Error(d.id)
 data.push(d)
 keys.add(d.id)
}
eva.sales.push(vampire.sale)
const additions=json('manga-collections').concat(...fs.readdirSync('.')
 .filter(x=>/^manga-drive-batch[1-6]\.json$/.test(x)).sort().map(x=>JSON.parse(read(x))))
const slam=additions.find(p=>p.series==='Slam Dunk')
if(slam)slam.profile.vn='Việt Nam: 37 tập NXB Trẻ được xác minh ở cấp gáy; 11 tập có hồ sơ thư mục riêng. TVM Comics phát hành từ 2009; tái bản lần 1 (2013–2014) do NXB Hải Phòng xuất bản. Tách các dòng cũ với Deluxe 24 tập của NXB Kim Đồng. Giá bìa lịch sử không tính vào giá niêm yết hiện hành.'
const extraInfo=Object.fromEntries(additions.map(p=>[p.series,p.info]))
const extraProfiles=Object.fromEntries(additions.map(p=>[p.series,p.profile]))
const inline=x=>JSON.stringify(x).replace(/</g,'\\u003c')
const reviews={}
for(const p of additions){
 if(reviews[p.series]||!p.info?.[0]||!p.profile?.caveat||!p.books.length)throw Error('Invalid collection '+p.series)
 let entries=0
 for(const item of p.books){
  const d={series:p.series,format:'In',ref:0,...item}
  const validIsbn=!d.isbn||(/^978\d{10}$|^979\d{10}$/.test(d.isbn)&&[...d.isbn].reduce((s,x,i)=>s+Number(x)*(i%2?3:1),0)%10===0)
  if(!validIsbn||!d.isbn&&!d.code)throw Error('Invalid ISBN/code '+d.title)
  d.id=[d.series,d.market,d.kind,d.format,d.isbn||d.code,d.variant||''].join('|')
  // Preserve the original ID so existing collecting states and sale references remain linked.
  if(d.series==='Slam Dunk'&&d.market==='VN'&&d.kind==='Tái bản lần 1 · Hải Phòng'){
   d.kind='TVM Comics / NXB Hải Phòng · tái bản lần 1 (2013–2014)'
   d.publisher='NXB Hải Phòng · TVM Comics phát hành'
   if(d.vol===31)d.secondaryUrl='https://bookbuy.vn/truyen-tranh/slam-dunk-tap-31-p35336.html'
  }
  if(d.series==='Slam Dunk'&&d.market==='VN'&&/^s\d+$/.test(d.code||'')&&
     /^(Bản 2009–2010 · Thông tấn \/ Hải Phòng|TVM Comics \/ NXB Hải Phòng · tái bản lần 1 \(2013–2014\))$/.test(d.kind)&&
     /^https:\/\/nlv\.gov\.vn\//.test(d.url||'')&&/\bGiá lịch sử/i.test(d.note||'')&&
     /^\d+ VND$/.test(d.price||'')&&!d.bundlePrice&&!d.comparisonPrice){
   d.comparisonPrice={basis:'historical',price:d.price,source:d.url,note:'Giá bìa lịch sử theo Thư viện Quốc gia, không phải giá mua hiện tại.'}
   delete d.price
  }
  if(keys.has(d.id)||!d.url?.startsWith('https://')||d.cover&&!d.cover.startsWith('https://')||d.bundlePrice&&d.price)throw Error(d.id)
  data.push(d)
  entries++
  keys.add(d.id)
 }
 for(const item of p.sales||[]){
  if(!item.url?.startsWith('https://')||!item.lot&&!keys.has(item.record)||!item.price)throw Error('Invalid price '+item.url)
  eva.sales.push({...item,series:p.series})
 }
 reviews[p.series]={editions:entries}
}
const quality=fs.existsSync('catalog-quality.json')?JSON.parse(read('catalog-quality.json')):{patches:[],additions:[],audit:[]}
if(quality)for(const f of fs.readdirSync('.').filter(x=>/^catalog-quality-p[0-9][0-9]\.json$/.test(x)).sort()){
 const q=JSON.parse(read(f))
 if(!Array.isArray(q))throw Error('Invalid quality shard '+f)
 quality.patches=(quality.patches||[]).concat(q)
}
const deepSales=[]
const deepNames=new Set()
for(const f of fs.readdirSync('.').filter(x=>/^catalog-deep-[0-9]{2}\.json$/.test(x)).sort()){
 const q=JSON.parse(read(f))
 const n=q.series
 if(typeof n!=='string'||deepNames.has(n)||!data.some(d=>d.series===n))throw Error('Invalid deep audit '+f)
 for(const k of ['patches','additions','audit','sales']){
  if(!Array.isArray(q[k])||q[k].some(x=>x.series!==n))throw Error('Deep audit must cover just one title '+f+' '+k)
 }
 deepNames.add(n)
 quality.patches=(quality.patches||[]).concat(q.patches)
 quality.additions=(quality.additions||[]).concat(q.additions)
 quality.audit=(quality.audit||[]).concat(q.audit)
 deepSales.push(...q.sales)
}
const evidence=Object.fromEntries((quality.audit||[]).map(e=>[e.series,e]))
const client=read('client.js')
 .replace(/^const newSeries=new Set\([^\n]*\)$/m,()=> 'const newSeries=new Set('+inline(Object.keys(extraInfo))+')')
 .replace('let names=Object.keys(info)',()=> 'info['+JSON.stringify(vampire.series)+']='+JSON.stringify(vampire.info)+';\nObject.assign(info,'+inline(extraInfo)+');\nlet names=Object.keys(info)')
 .replace('Object.assign(profileNotes,',()=> 'profileNotes['+JSON.stringify(vampire.series)+']='+JSON.stringify(vampire.profile)+';\nObject.assign(profileNotes,'+inline(extraProfiles)+');\nObject.assign(profileNotes,')
const html=read('page.html').replace('STYLE_HERE',()=>read('style.css').replace('GUTS_IMAGE',fs.readFileSync('guts.jpg').toString('base64'))).replace('SCRIPT_HERE',()=> 'const reference='+JSON.stringify(json('reference').concat(eva.reference))+';const catalogEvidence='+inline(evidence)+';'+client)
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
for(const q of deepSales){
 if(!q.lot||q.record||!/^https:\/\//.test(q.url||'')||!q.price||!/^\d{4}-\d{2}-\d{2}$/.test(q.checked||'')||!['rao','sold','historical'].includes(q.type))throw Error('Invalid deep resale evidence '+q.url)
 const prior=constants.sales.find(s=>s.series===q.series&&s.url===q.url)
 if(!prior)constants.sales.push(q)
 else if(q.checked>=String(prior.checked||'')&&(prior.type!=='sold'||q.type==='sold')){
  const priorPrice=prior.price, priorDay=prior.checked
  Object.assign(prior,q)
  if(priorPrice!==q.price&&priorDay)prior.condition=[q.condition,'Lần kiểm '+priorDay+': '+priorPrice].filter(Boolean).join(' · ')
 }
}
const qualityChanges=applyCatalogQuality(data,quality)
// Preserve the labelled historical cover observation without treating it as a current cost.
let migratedHistorical=0
for(const d of data){
 const source=d.priceSource||d.url
 if(!d.price||d.bundlePrice||d.comparisonPrice||!source?.startsWith('https://'))continue
 if(!/^Giá (?:bìa )?lịch sử(?=$|[\s;,.])/i.test(d.priceNote||'')&&!/(?:^|[.!?] )Giá (?:bìa )?lịch sử(?=$|[\s;,.])/i.test(d.note||''))continue
 if(!/^\d+(?:,\d{3})*(?:\.\d{1,2})? (?:JPY|USD|GBP|VND)(?: \(trước thuế\))?$/.test(d.price))continue
 d.comparisonPrice={basis:'historical',price:d.price,source,note:d.priceNote||'Giá bìa tại kỳ phát hành, không phải giá mua hiện tại.'}
 delete d.price
 delete d.priceSource
 migratedHistorical++
}
const nearbyEstimates=priceFromNeighbors(data)
console.log('Catalog quality',JSON.stringify({...qualityChanges,nearbyEstimates,migratedHistorical,titles:Object.keys(evidence).length,withDirectCover:data.filter(d=>d.cover).length,withExactPrice:data.filter(d=>d.price||d.bundlePrice).length,withComparisonPrice:data.filter(d=>d.comparisonPrice).length}))
constants.images.vinland1=jackets.get('0000029270')
constants.images.berserk1=data[0].cover
constants.images.vagabond1=jackets.get('0000007491')
fs.mkdirSync('dist/server',{recursive:true})
fs.writeFileSync('dist/server/index.js','const {html,seed,images,sales}='+JSON.stringify(constants)+';\n'+read('server.js').replace('const mal={',()=> 'const mal={'+JSON.stringify(vampire.series)+':'+JSON.stringify(vampire.info[0])+','+Object.entries(extraInfo).map(([k,v])=>JSON.stringify(k)+':'+JSON.stringify(v[0])+',').join('')))
console.log(data.length,'records',reviews)


