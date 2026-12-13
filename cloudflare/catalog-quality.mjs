const currencies={JP:'JPY',US:'USD',UK:'GBP',VN:'VND'}
const compact=x=>String(x??'').replace(/[-\s]/g,'')
const isin=x=>/^97[89]\d{10}$/.test(x)&&[...x].reduce((s,v,i)=>s+Number(v)*(i%2?3:1),0)%10===0
const priceRE=/^(\d+(?:,\d{3})*(?:\.\d{1,2})?)\s*(JPY|USD|GBP|VND)(?:\s*\(trước thuế\))?$/i
const knownOfficial=/(^|\.)(shueisha\.co\.jp|kodansha\.co\.jp|kodansha\.us|kadokawa\.co\.jp|akitashoten\.co\.jp|shogakukan\.co\.jp|hakusensha\.co\.jp|futabasha\.co\.jp|square-enix\.com|viz\.com|yenpress\.com|penguinrandomhouse\.com|simonandschuster\.(?:com|co\.uk|net|biz)|nxbkimdong\.com\.vn|nxbtre\.com\.vn|ipm\.vn|ppdvn\.gov\.vn|nhasachphuongnam\.com|fahasa\.com)$/
const text=x=>typeof x==='string'?x.trim().slice(0,1300):''
export function https(x){
 if(typeof x!=='string'||/[\x00-\x20<>"']/.test(x))return false;
 try{const u=new URL(x);return u.protocol==='https:'&&!u.username&&!u.password&&!!u.hostname}catch{return false}
}
const official=x=>https(x)&&knownOfficial.test(new URL(x).hostname)
const amount=x=>{const m=String(x??'').match(priceRE);return m?{number:Number(m[1].replaceAll(',','')),currency:m[2].toUpperCase()}:null}
const priceNoteKind=(n,src)=>/ước tính|ước lượng/i.test(n)?'estimate':/^(?:\W*giá\s+)?(?:tái bản|reprint)|^Theo giá tái bản/i.test(n)?'reprint':/^(?:\W*giá\s+)?(?:rao|đã bán|chợ cũ|market)|^(?:Suruga|Mandarake|Mercari|Rakuma|eBay|Amazon|BookBuy|Minh Khai)/i.test(n)||/(?:^|\.)(?:ebay\.[a-z.]+|mercari\.com|suruga-ya\.jp|mandarake\.co\.jp|amazon\.[a-z.]+)$/i.test(new URL(src).hostname)?'market':'catalog'
function priceInto(d,x){
 const estimate=!x.price&&x.priceEstimate,raw=x.price||x.priceEstimate
 const p=amount(raw)
 if(!p||p.number<=0||p.currency!==currencies[d.market]||!https(x.priceSource))return null;
 const note=text(x.priceNote),kind=estimate?'estimate':(['estimate','reprint','market','catalog','historical'].includes(x.priceType)?x.priceType:priceNoteKind(note,x.priceSource))
 if(kind==='estimate'||kind==='market'||kind==='reprint'||kind==='historical'){
  if(d.comparisonPrice?.price===raw&&d.comparisonPrice?.source===x.priceSource)return null;
  d.comparisonPrice={price:text(raw),source:x.priceSource,note,basis:kind}
  return kind
 }
 if(d.price && d.price!==raw){
  if(!d.comparisonPrice)d.comparisonPrice={price:text(raw),source:x.priceSource,note,basis:'catalog'}
  return null
 }
 if(d.price===raw&&d.priceSource===x.priceSource)return null;
 d.price=text(raw);d.priceSource=x.priceSource
 if(note)d.priceNote=note
 return 'exact'
}
function coverInto(d,x){
 if(d.noCover||!https(x.cover)||x.cover===d.cover||/placeholder|no[ _-]?image/i.test(x.cover))return false
 if(d.cover&&!https(x.artSource))return false
 d.cover=x.cover
 if(https(x.artSource))d.artSource=x.artSource
 else if(https(x.url))d.artSource=x.url
 if(x.caption)d.caption=text(x.caption)
 else delete d.caption
 return true
}
export function applyCatalogQuality(data, payload){
 const changed={added:0,covers:0,exact:0,estimate:0,reprint:0,market:0,historical:0,priceCorrected:0,unmatched:0,held:0,isbnCorrected:0,labelsCorrected:0}
 const index=new Map(),ids=new Set(data.map(d=>d.id)),series=new Set(data.map(d=>d.series))
 const signature=(n,m,k)=>JSON.stringify([n,m,compact(k)])
 function put(d){for(const k of new Set([d.isbn,d.code].filter(Boolean))){
  const i=signature(d.series,d.market,k),v=index.get(i)||[]
  if(!v.includes(d))v.push(d);index.set(i,v)
 }}
 data.forEach(put)
 for(const x of payload.additions||[]){
  const k=x.isbn||x.code,vol=Number(x.vol),m=x.market
  if(!series.has(x.series)||!k||!currencies[m]||!https(x.url)||!x.title||!x.kind||!x.publisher||(x.isbn&&!isin(compact(x.isbn)))){changed.held++;continue}
  const previous=index.get(signature(x.series,m,k))||[]
  if(previous.length&&(!x.variant||previous.some(d=>d.variant===x.variant))){changed.held++;continue}
  const d={series:x.series,market:m,format:'In',ref:0,title:text(x.title),publisher:text(x.publisher),kind:text(x.kind),url:x.url,vol:Number.isInteger(vol)&&vol>0?vol:null,note:text(x.note),preorder:!!x.preorder}
  if(x.isbn)d.isbn=compact(x.isbn)
  if(x.code)d.code=text(x.code)
  if(x.variant)d.variant=text(x.variant)
  if(/^\d{4}(?:-\d{2}){0,2}$/.test(x.date??''))d.date=x.date
  if(x.noCover)d.noCover=true
  if(x.noFallback===true)d.noFallback=true
  if(x.unverified)d.unverified=true
  if(Array.isArray(x.spans))d.spans=x.spans.filter(v=>Number.isInteger(v)&&v>=0)
  d.id=[d.series,d.market,d.kind,d.format,d.isbn||d.code,d.variant||''].join('|')
  if(ids.has(d.id)){changed.held++;continue}
  if(coverInto(d,x))changed.covers++
  const bc=amount(x.bundlePrice)
  if(bc&&bc.currency===currencies[m]&&https(x.bundleSource||x.url)){
   d.bundlePrice=text(x.bundlePrice);d.bundleSource=x.bundleSource||x.url;d.bundleName=text(x.bundleName)||d.code||d.title
  }
  const kind=d.bundlePrice?'exact':priceInto(d,{...x,priceSource:x.priceSource||x.url})
  if(kind)changed[kind]++
  changed.added++;ids.add(d.id);put(d);data.push(d)
 }
 for(const x of payload.patches||[]){
  const matches=x.recordId?data.filter(d=>d.id===x.recordId&&d.series===x.series&&d.market===x.market):(index.get(signature(x.series,x.market,x.isbn||x.code))||[])
  const possible=matches.filter(d=>(!x.kind||d.kind===x.kind)&&(!x.variant||d.variant===x.variant))
  if(possible.length!==1){changed.unmatched++;continue}
  const d=possible[0]
  const corrected=compact(x.correctIsbn||x.newIsbn)
  if(corrected&&corrected!==d.isbn){
   if(!isin(corrected)||!https(x.canonicalUrl)||((index.get(signature(d.series,d.market,corrected))||[]).some(q=>q.id!==d.id))){
    changed.held++;continue
   }
   const prior=d.isbn
   d.isbn=corrected;d.url=x.canonicalUrl
   if(d.code?.startsWith('Đầu mối'))delete d.code
   if(x.clearUnverified)d.unverified=false
   if(prior){delete d.price;delete d.priceSource;delete d.comparisonPrice;if(d.cover&&!x.cover){delete d.cover;delete d.artSource}}
   put(d);changed.isbnCorrected++
  }
  if(x.verifyCanonical===true&&https(x.canonicalUrl))d.url=x.canonicalUrl
  if(https(x.canonicalUrl)&&/^\d{4}-\d{2}-\d{2}$/.test(x.correctDate||'')){
   const actual=new Date(x.correctDate)
   if(!Number.isNaN(actual.valueOf())&&actual.toISOString().slice(0,10)===x.correctDate){
    if(d.date&&d.date!==x.correctDate){
     const oldDate='Ngày ghi nhận trước: '+d.date
     if(!String(d.note||'').includes(oldDate))d.note=[d.note,oldDate].filter(Boolean).join(' · ')
    }
    d.date=x.correctDate
    if(typeof x.correctPreorder==='boolean')d.preorder=x.correctPreorder
   }
  }
  if(typeof x.correctPreorder==='boolean'&&https(x.preorderSource))d.preorder=x.correctPreorder
  if(https(x.canonicalUrl)&&text(x.correctNote))d.note=text(x.correctNote)
  if(x.correctKind&&https(x.canonicalUrl)){
   d.kind=text(x.correctKind);d.url=x.canonicalUrl
   if(x.correctTitle)d.title=text(x.correctTitle)
   changed.labelsCorrected++
  }
  if(https(x.canonicalUrl)&&https(x.removeCoverIfEquals)&&d.cover===x.removeCoverIfEquals){
   delete d.cover;delete d.artSource;delete d.caption;d.noFallback=true
  }
  if(https(x.canonicalUrl)&&x.containedIn){
   const parent=data.find(p=>p.id===x.containedIn&&p.id!==d.id&&p.series===d.series&&p.market===d.market&&p.code===d.code&&p.bundlePrice)
   if(parent){d.containedIn=parent.id;delete d.bundlePrice;delete d.bundleSource;delete d.bundleName;delete d.price;delete d.priceSource;delete d.comparisonPrice;delete d.cover;delete d.artSource;d.noFallback=true}
  }
  const wasHeld=d.noCover===true
  if(wasHeld&&x.unholdCover===true&&https(x.artSource)&&https(x.cover))delete d.noCover
  if(coverInto(d,x))changed.covers++
  else if(wasHeld)d.noCover=true
  const packet=amount(x.bundlePrice)
  if(packet&&packet.currency===currencies[d.market]&&https(x.bundleSource||x.canonicalUrl)&&/boxset|box set|hộp/i.test(d.kind)){
   d.bundlePrice=text(x.bundlePrice);d.bundleSource=x.bundleSource||x.canonicalUrl;d.bundleName=text(x.bundleName)||d.code||d.title
   delete d.price;delete d.priceSource
  }
  if(x.replacePrice&&d.price===x.oldPriceMustEqual&&!d.bundlePrice&&https(x.canonicalUrl)&&https(x.priceSource)){
   const replacement=amount(x.replacePrice)
   if(replacement&&replacement.number>0&&replacement.currency===currencies[d.market]){
    d.price=text(x.replacePrice);d.priceSource=x.priceSource
    if(text(x.priceNote))d.priceNote=text(x.priceNote)
    changed.priceCorrected++
   }
  }
  const kind=packet&&d.bundlePrice?'exact':x.fallbackOnly&&(d.price||d.bundlePrice||d.comparisonPrice)?null:priceInto(d,x)
  if(kind)changed[kind]++
  if(x.noFallback===true)d.noFallback=true
  if(x.noteAppend&&!String(d.note||'').includes(text(x.noteAppend)))d.note=[d.note,text(x.noteAppend)].filter(Boolean).join(' · ')
 }
 return changed
}
const safeLine=/^(Bản thường|Bìa mềm|Paperback|Light novels?|Tank[oō]bon|Deluxe(?: Edition)?|Bìa cứng|Omnibus|3-in-1 Edition|Fullmetal Edition|Kanzenban)$/i
function comparable(d){
 return d.format==='In'&&Number.isInteger(+d.vol)&&+d.vol>0&&!d.variant&&!d.unverified&&!d.preorder&&!d.bundlePrice&&safeLine.test(d.kind)&&!/ngừng in|giá lịch sử|hết in|chợ cũ|đã bán|nội bộ/i.test(String(d.note??'')+' '+String(d.priceNote??''))
}
function lineKey(d){return JSON.stringify([d.series,d.market,d.publisher,d.kind])}
export function priceFromNeighbors(data){
 const groups=new Map();let count=0
 for(const d of data){
  if(!comparable(d)||!d.price||!official(d.priceSource||d.url))continue
  const a=amount(d.price)
  if(!a||a.number<=0||a.currency!==currencies[d.market])continue
  const k=lineKey(d),g=groups.get(k)||[]
  g.push({number:a.number,currency:a.currency,vol:+d.vol,url:d.priceSource||d.url,id:d.id,beforeTax:/trước thuế/i.test(d.price)});groups.set(k,g)
 }
 for(const d of data){
  if(d.price||d.comparisonPrice||!comparable(d))continue
  const unique=new Map()
  for(const p of (groups.get(lineKey(d))||[]).filter(p=>Math.abs(p.vol-+d.vol)<=5&&p.vol!==+d.vol).sort((a,b)=>Math.abs(a.vol-+d.vol)-Math.abs(b.vol-+d.vol))){
   if(!unique.has(p.vol)&&![...unique.values()].some(q=>q.url===p.url))unique.set(p.vol,p)
  }
  let picks=[...unique.values()].slice(0,5),flat=false
  if(picks.length<3&&d.market==='US'&&/^VIZ Media$/i.test(d.publisher)){
   const all=(groups.get(lineKey(d))||[]).filter(p=>/(^|\.)viz\.com$/.test(new URL(p.url).hostname))
   const values=[...new Map(all.map(p=>[p.vol,p])).values()].sort((a,b)=>a.vol-b.vol)
   if(values.length>=4&&d.vol>=values[0].vol&&d.vol<=values.at(-1).vol&&values.at(-1).vol-values[0].vol>=7&&new Set(values.map(p=>p.number)).size===1&&new Set(values.map(p=>p.beforeTax)).size===1){
    picks=[values[0],values[Math.floor(values.length/3)],values[Math.floor(values.length*2/3)],values.at(-1)]
    if(new Set(picks.map(p=>p.url)).size===4)flat=true
    else picks=[]
   }
  }
  if(picks.length<3||new Set(picks.map(p=>p.beforeTax)).size!==1)continue
  const prices=picks.map(p=>p.number).sort((a,b)=>a-b),lo=prices[0],hi=prices.at(-1)
  if(hi/lo>1.25)continue
  const mid=(prices[Math.floor((prices.length-1)/2)]+prices[Math.ceil((prices.length-1)/2)])/2
  const median=picks[0].currency==='JPY'||picks[0].currency==='VND'?Math.round(mid):Math.round(mid*100)/100
  d.comparisonPrice={price:median+' '+picks[0].currency+(picks[0].beforeTax?' (trước thuế)':''),source:picks[0].url,basis:'estimate',neighbors:picks.map(p=>({vol:p.vol,price:p.number+' '+p.currency,source:p.url})),note:(flat?'Bốn tập mẫu rải trong cùng dòng đều có cùng giá niêm yết VIZ.':'Trung vị giá của '+picks.length+' tập lân cận cùng dòng, cùng nhà xuất bản và thị trường.')+' Không phải giá xác nhận của tập này.'}
  count++
 }
 return count
}
