const $=s=>document.getElementById(s), esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;'),icon=(n,z=18)=>`<svg width="${z}" height="${z}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="${({price:'M3 4H13L22 13L13 22L3 12ZM8 8H8.1V8.1H8Z',home:'M3 10L12 3L21 10V21H15V14H9V21H3Z',calendar:'M3 6Q3 4 5 4H19Q21 4 21 6V21H3ZM7 2V6M17 2V6M3 10H21M7 14H9M14 14H16M7 17H9',collection:'M4 4V20M9 4V20M14 5L20 20',history:'M3 11A9 9 0 1 1 5 18M3 4V11H10M12 7V12L16 14',search:'M17 10A7 7 0 1 1 3 10A7 7 0 1 1 17 10M15 15L21 21',filter:'M3 7H8M12 7H21M3 17H13M17 17H21M12 7A2 2 0 1 1 8 7A2 2 0 1 1 12 7M17 17A2 2 0 1 1 13 17A2 2 0 1 1 17 17',add:'M12 5V19M5 12H19',yes:'M4 12L10 18L20 6',save:'M6 3H18V21L12 17L6 21Z',close:'M5 5L19 19M5 19L19 5'})[n]}"/></svg>`
let info={
'Berserk':['ベルセルク','Kentaro Miura',1989,'Young Animal','Đang sáng tác · Studio Gaga vẽ tiếp dưới sự giám sát của Kouji Mori','Kỳ ảo đen tối, phiêu lưu','Cuộc hành trình của Guts sau khi gia nhập Đội Chim Ưng và gặp Griffith.','Beruseruku Berserk kiếm sĩ đen hắc kiếm sĩ 三浦建太郎','https://www.hakusensha.co.jp/information/63802/',[
['Berserk (1997)','07/10/1997 · 25 tập · OLM · Thời đại Hoàng Kim','https://myanimelist.net/anime/33'],
['Golden Age Arc I, II, III','04/02/2012, 23/06/2012, 01/02/2013 · 3 phim · Studio 4°C · Thời đại Hoàng Kim','https://berserk-me.com/story/intro.html'],
['Berserk (2016)','01/07/2016 · 12 tập · GEMBA, Millepensee · Phán quyết','https://myanimelist.net/anime/32379'],
['Berserk (2017)','07/04/2017 · 12 tập · GEMBA, Millepensee · Đế quốc Thiên Niên Kỷ','https://myanimelist.net/anime/34055'],
['Memorial Edition','02/10/2022 · 13 tập · Studio 4°C · Dựng lại từ bộ ba phim','https://berserk-me.com/']]],
'Vinland Saga':['ヴィンランド・サガ','Makoto Yukimura',2005,'Weekly Shōnen Magazine, sau đó là Afternoon','Hoàn thành · 220 chương','Lịch sử, phiêu lưu','Từ những trận chiến thời Viking, Thorfinn đi tìm một miền đất nơi con người có thể sống trong hòa bình.','vinrando saga vs 幸村誠 chiến binh hải tặc','https://afternoon.kodansha.co.jp/c/vinlandsaga/',[
['Vinland Saga · Mùa 1','08/07/2019 · 24 tập · WIT Studio · Thời niên thiếu của Thorfinn','https://myanimelist.net/anime/37521'],
['Vinland Saga · Mùa 2','10/01/2023 · 24 tập · MAPPA · Nông trại của Ketil','https://vinlandsaga.jp/'],
['Phim ngắn mùa 2','6.5 và 12.5 · Nội dung bổ sung · Cần xác minh lịch chiếu','https://vinlandsaga.jp/movie/']]],
'Vagabond':['バガボンド','Takehiko Inoue',1998,'Morning','Tạm ngừng · Chưa rõ ngày trở lại','Lịch sử, võ thuật','Hành trình của Miyamoto Musashi, phóng tác từ tiểu thuyết Musashi của Eiji Yoshikawa.','Bagabondo lãng khách Musashi vagabond 井上雄彦 宮本武蔵','https://morning.kodansha.co.jp/c/vagabond.html',[]]}
Object.assign(info,{"Cheat Fuyo Majutsushi":["追放されたチート付与魔術師は気ままなセカンドライフを謳歌する。","Asa Rokushima · Gyōmuyō Mochi",2021,"Gekkan Shōnen Magazine R / Getsumaga Kichi","Đang ra · 22 tập Nhật","Kỳ ảo, hài, phiêu lưu","Bị đuổi khỏi hội, Rain thu hồi số điểm cường hóa đã trao cho đồng đội và bắt đầu cuộc sống mới.","Chī Fuyo チー付与 Tsuihou sareta Cheat Fuyo Majutsushi wa Kimama na Second Life wo Ouka suru Banished Enchanter 六志麻あさ 業務用餅 kisui","https://gmaga.co/magazine-r/2021/11.html",[["チー付与 · TV","Từ đêm 06/10/2026 · P.A.WORKS · 12 tập theo lịch Blu-ray. Chưa xác minh điểm dừng trong manga.","https://sh-anime.shochiku.co.jp/chiifuyo-anime/onair"],["Blu-ray BOX","Dự kiến 24/03/2027 · Sách phỏng vấn 50 trang.","https://sh-anime.shochiku.co.jp/chiifuyo-anime/blu-ray/bdbox"]]],"Around 40 Otoko no Isekai Tsuuhan":["アラフォー男の異世界通販生活","Hifumi Asakura · Umiharu",2019,"Monthly G Fantasy","Hoàn thành · 8 tập","Isekai, đời thường, kinh doanh","Kenichi đến thế giới khác với khả năng đặt hàng trực tuyến. Những món đồ quen thuộc giúp anh mưu sinh và gây dựng quan hệ với cư dân địa phương.","The Daily Life of a Middle-Aged Online Shopper in Another World Arafo Otoko no Isekai Tsuhan Seikatsu アラフォー男の異世界通販 朝倉一二三 うみハル","https://magazine.jp.square-enix.com/gfantasy/story/arafo_isekaitsuhan/",[["アラフォー男の異世界通販 · TV","09/01–27/03/2025 · 12 tập · EAST FISH STUDIO · Từ lúc Kenichi xuất hiện đến giai đoạn ổn định cuộc sống. Chưa đối chiếu từng chương.","https://arafo-tsuhan.com/onair.html"],["Hai hộp Blu-ray","Mỗi hộp 6 tập và một booklet trong đợt đầu.","https://arafo-tsuhan.com/package.html"]]],"Dungeon Meshi":["ダンジョン飯","Ryoko Kui",2014,"Harta","Hoàn thành · 14 tập","Phiêu lưu, kỳ ảo, ẩm thực","Để cứu Falin, nhóm Laios quay lại hầm ngục với rất ít lương thực. Senshi chỉ cho họ cách biến quái vật thành bữa ăn và hiểu hệ sinh thái dưới lòng đất.","Delicious in Dungeon Mỹ Vị Hầm Ngục Dungeon Food DunMeshi 九井諒子 Kui Ryōko","https://www.harta.jp/articles/100156.html",[["Chiếu sớm tại Nhật","08/12/2023 · Ba tập mở đầu được chiếu rạp trước lịch TV.","https://delicious-in-dungeon.com/theater.html"],["Mùa 1","04/01–13/06/2024 · 24 tập · TRIGGER · Khoảng chương 1–52, tới tập 8.","https://delicious-in-dungeon.com/?v=1.0.24"],["Mùa 2","Dự kiến tháng 10/2027 · Chưa xác minh tổng số tập và chương kết thúc.","https://delicious-in-dungeon.com/news.html"]]]})
Object.assign(info,{"Neon Genesis Evangelion":["新世紀エヴァンゲリオン","Yoshiyuki Sadamoto · khara",1994,"Monthly Shōnen Ace → Young Ace","Hoàn thành · 14 tập","Khoa học viễn tưởng, tâm lý, mecha","Mười lăm năm sau Second Impact, Shinji đến Tokyo-3 theo lời gọi của cha. Cậu phải lái Eva-01 để chống lại các Angel, trong khi dần hiểu cái giá của việc được người khác công nhận.","Evangelion EVA NGE Eva-01 Shin Seiki Evangelion Shinseiki Evangerion 新世紀エヴァ エヴァ evagelion evangelon Tân thế kỷ Phúc Âm chiến sĩ 貞本義行 Sadamoto Yoshiyuki","https://en.wikipedia.org/wiki/Neon_Genesis_Evangelion_%28manga%29",[["Neon Genesis Evangelion · TV","04/10/1995–27/03/1996 · 26 tập · Gainax và Tatsunoko Production. Cốt truyện gốc của Hideaki Anno, manga có diễn biến riêng.","https://www.evangelion.jp/news/eva25th1004/"],["Death & Rebirth","15/03/1997 · Gainax / Production I.G · Tóm lược TV và giới thiệu phần kết điện ảnh.","https://en.wikipedia.org/wiki/List_of_Neon_Genesis_Evangelion_films"],["The End of Evangelion","19/07/1997 · Gainax / Production I.G · Air và まごころを、君に, một cách kể khác cho đoạn kết TV.","https://en.wikipedia.org/wiki/List_of_Neon_Genesis_Evangelion_films"],["Revival of Evangelion","03/1998 · Ghép Death(true)² với The End of Evangelion.","https://www.evangelion.jp/news/roe21/"],["ぷちえゔぁ · Petit Eva: Evangelion@School","20/03/2007–11/03/2009 · 24 tập ngắn ONA · Xebec, Kanaban Graphics. Ngoại truyện hài học đường.","https://theanimelist.net/anime/petit-eva-evangelionschool"],["Evangelion: 1.0 You Are (Not) Alone","01/09/2007 · Studio khara · Rebuild 1/4 · Kể lại phần mở đầu TV","https://en.wikipedia.org/wiki/List_of_Neon_Genesis_Evangelion_films"],["Evangelion: 2.0 You Can (Not) Advance","27/06/2009 · Studio khara · Rebuild 2/4 · Rẽ sang mạch truyện mới","https://en.wikipedia.org/wiki/List_of_Neon_Genesis_Evangelion_films"],["Evangelion: 3.0 You Can (Not) Redo","17/11/2012 · Studio khara · Rebuild 3/4 · Sau bước nhảy 14 năm","https://en.wikipedia.org/wiki/List_of_Neon_Genesis_Evangelion_films"],["Evangelion: 3.0+1.0 Thrice Upon a Time","08/03/2021 · Studio khara · Rebuild 4/4 · Kết thúc Rebuild","https://en.wikipedia.org/wiki/List_of_Neon_Genesis_Evangelion_films"],["EVANGELION:3.0 (-46h) và (-120min.)","08/03/2023 · Hai phần ngắn kèm đĩa 3.0+1.11 · khara. Phần (-120min.) dựa trên manga trong EVA-EXTRA-EXTRA.","https://www.evangelion.jp/final_bd_dvd.html"],["Phim ngắn kỷ niệm 30 năm","21–23/02/2026 · EVANGELION:30+； · Khoảng 13 phút. Bản trực tuyến công bố 08/03/2026.","https://www.evangelion.jp/news/260307-2/"],["Dự án anime mới","Công bố 23/02/2026 · Studio khara × CloverWorks · Yoko Taro viết kịch bản, Kazuya Tsurumaki và Toko Yatabe đạo diễn. Chưa xác minh ngày chiếu và số tập.","https://www.evangelion.jp/news/260223-1/"],["EVA-EXTRA 05 · Video quảng bá","27/06/2009 · Video trình chiếu tại sự kiện.","https://www.evangelion.jp/2_0/blog/cal200906.html"]]]})
const newSeries=new Set(["Grand Blue","Slam Dunk","Chainsaw Man"])
let names=Object.keys(info),markets={JP:'Nhật Bản',US:'Mỹ',UK:'Anh',VN:'Việt Nam'},lang=m=>m==='JP'?'Nhật':m==='VN'?'Việt':'Anh',nav={home:'Trang chủ',calendar:'Lịch phát hành',collection:'Bộ sưu tập',price:'Tổng giá',history:'Xem thay đổi'},groups=['Tất cả','Chương mới','Tập mới','Sắp phát hành','Mở đặt trước','Tin chính thức'],tabs=['Tổng quan','Manga','Anime','Ấn phẩm Nhật','Ấn phẩm Anh','Ấn phẩm Việt','Lịch phát hành','Nguồn','Tổng giá','Đối chiếu'],states=['Đã có','Muốn mua','Đang tìm']
let mode=window.location?.hash==='#cho-sach-cu'?'resale':'home',name='',tab=0,group=0,f={},filters=false,limit=10,data={},S={},all=[],today='',timer
if(window.location?.hash==="#retake"){mode="retake";name="Neon Genesis Evangelion"}
if(window.location?.hash==="#evangelion"){mode="profile";name="Neon Genesis Evangelion"}
const date=d=>d?d.slice(0,10).split('-').reverse().join('/'):'Chưa rõ',time=t=>new Date(t).toLocaleString('vi-VN',{timeZone:'Asia/Ho_Chi_Minh'}),link=(u,t)=>`<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(t)}</a>`,unique=a=>[...new Set(a)],normalize=s=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replaceAll('đ','d').replace(/[\s.-]/g,''),idx=d=>all.indexOf(d),isbn=d=>String(d.isbn||'').replace(/-/g,''),sale=d=>S.sales.filter(x=>x.record?x.record===d.id:!x.lot&&d.kind!=='Gáy DMP'&&x.isbn&&x.isbn===isbn(d)&&d.market===x.market),active=x=>x.status==='Đang bán'&&today<=new Date(Date.parse(x.checked)+7*86400000).toISOString().slice(0,10),future=d=>d.date>today,status=d=>d.unverified?'Cần xác minh':!d.date?(d.released?'Đã phát hành · chưa rõ ngày':'Chưa rõ ngày'):future(d)?d.preorder?groups[4]:'Đã công bố':d.format?'Đã phát hành':'Đã đăng'
function binding(n,d){
if(d?.noCover)return [[],d.caption||'']
if(d?.noFallback)return [[d.cover].filter(Boolean),d.caption||'']
let k=n.split(' ')[0].toLowerCase()
if(!d?.format&&profileNotes[n]?.en){let v=all.find(x=>x.series===n&&x.vol===1&&x.market==='JP'&&x.kind==='Bản thường');if(v)return binding(n,v)}
if(!d?.format)return [[data.images[k+1]].filter(Boolean),'']
let ref=d.kind==='Gáy DMP', label=ref?'Bìa Mỹ · chưa rõ gáy':d.caption||''
if(ref)d=all.find(x=>x.series===n&&x.market==='US'&&x.kind==='Bản thường'&&+x.vol===+d.vol)||d
let s=isbn(d), urls=[d.cover]
if(newSeries.has(n))return [urls.filter(Boolean),label]
if(d.kind==='Bìa biến thể')return [urls.filter(Boolean),label]
if(s&&/^97[89]\d{10}$/.test(s)){
let m=s.slice(3,12),ch=(11-[...m].reduce((a,v,i)=>a+v*(10-i),0)%11)%11,ten=m+(ch===10?'X':ch)
urls.push(data.images[s])
if(profileNotes[n]?.en){
 label=label||'Tra theo ISBN'
 if(d.market==='US')urls.push('https://images.hachettebookgroup.com/cover/'+s)
 if(d.market==='UK')urls.push('https://m.media-amazon.com/images/P/'+ten+'.01.L.jpg')
 if(d.market==='JP')urls.push('https://thumbnail.image.rakuten.co.jp/@0_mall/book/cabinet/'+s.slice(-4)+'/'+s+'_1_2.jpg')
}
if(d.market==='JP')urls.push('https://tshop.r10s.jp/book/cabinet/'+s.slice(-4)+'/'+s+'_1_2.jpg')
else if(profileNotes[n]?.en)urls.push('https://covers.openlibrary.org/b/isbn/'+s+'-L.jpg?default=false')
else if(n==='Vagabond')urls.push('https://dw9to29mmj727.cloudfront.net/products/'+ten+'.jpg')
else urls.push('https://images.penguinrandomhouse.com/cover/700jpg/'+s,'https://images1.penguinrandomhouse.com/cover/'+s,'https://cdn2.penguin.com.au/covers/original/'+s+'.jpg')
if(s.startsWith('978'))urls.push('https://m.media-amazon.com/images/P/'+ten+'.'+(d.market==='JP'?'09':'01')+'.L.jpg')
urls.push('https://covers.openlibrary.org/b/isbn/'+s+'-M.jpg?default=false')
}
return [Array.from(new Set(urls.filter(Boolean))),label]
}
let jacketCountTimer
function jacketCheck(img,ok){
let p=img.parentNode
if(!ok||img.naturalWidth<45||img.naturalHeight<60||img.src.includes("noimage")){
let q=JSON.parse(img.dataset.more)
if(q.length){img.src=q.shift();img.dataset.more=JSON.stringify(q);return}
img.remove();p.dataset.state='missing';p.title='Chưa có bìa xác minh được';p.querySelector('span').textContent='Chưa có bìa'
}else{
p.dataset.state=p.querySelector('em')?'ref':'ok';p.querySelector('span').hidden=true
}
if(p.closest('#jackets')&&!jacketCountTimer)jacketCountTimer=setTimeout(()=>{jacketCountTimer=null;countJackets()},60)
}
function thumb(n,d,big=false,eager=false){
if(d?.rtIndex!=null&&!d.cover)return '<div class="thumb" style="display:grid;place-content:center;text-align:center;background:#24252b;color:#ffaf90;font-size:10px">RE-TAKE<br>'+esc(['1','2','3','0','4','After','1.5','改 1','改 2','改 3','','','','TAKEN…','読本'][d.rtIndex])+'</div>'
let [urls,cap]=binding(n,d),url=urls.shift(),title=esc(d?.title||n)
return `<div class="thumb ${n==='Berserk'?'B':n.slice(0,2)} ${big?'big':''}" data-state="${url?'wait':'missing'}" title="${esc(cap||d?.title||n)}"><span style="font:600 11px/1.4 system-ui;padding:4px;text-align:center">${url?'Đang tải…':d?.noCover?'Không hiển thị bìa':'Chưa có bìa'}</span>${url?`<img loading="${eager?'eager':'lazy'}" decoding="async" referrerpolicy="no-referrer" data-more="${esc(JSON.stringify(urls))}" src="${esc(url)}" alt="${title}" onerror="jacketCheck(this,false)" onload="jacketCheck(this,true)">${cap?`<em style="position:absolute;bottom:0;text-align:center;background:#17191de6;color:white;font:600 10px/1.3 system-ui;padding:3px;width:100%">${esc(cap)}</em>`:''}`:''}</div>`
}
function countJackets(){if(!$('jfilter'))return;
let a=[...document.querySelectorAll('#jackets .thumb')], stats={ok:0,ref:0,missing:0,wait:0},f=$('jfilter').value
for(let p of a){let s=p.dataset.state;stats[s]++;p.parentNode.style.display=f&&s!==f&&!(s==='wait'&&(f==='ok'&&!p.querySelector('em')||f==='ref'&&p.querySelector('em')))?'none':''}
$('jcount').textContent=a.length+' mục · '+stats.ok+' ảnh bìa tải được · '+stats.ref+' ảnh tham khảo · '+stats.missing+' thiếu ảnh · '+stats.wait+(a.length>400?' chưa kiểm tra tải':' đang tải')
}
function gallery(){
let a=all.filter(d=>d.format&&(!name||d.series===name)).sort((a,b)=>a.series.localeCompare(b.series)||a.market.localeCompare(b.market)||a.kind.localeCompare(b.kind)||a.vol-b.vol)
setTimeout(countJackets,0)
return `<button class="text" onclick="go('home')">← Trang chủ</button><h2>Thư viện bìa</h2><div class="actions">${['',...names].map(n=>`<button class="btn" onclick="go('gallery','${n}')">${n||'Tất cả'}</button>`).join('')}<select id="jfilter" aria-label="Lọc ảnh" onchange="countJackets()"><option value="">Mọi trạng thái</option><option value="missing">Thiếu ảnh</option><option value="ref">Ảnh tham khảo</option><option value="ok">Có ảnh bìa</option></select></div><p id="jcount"></p><p>Chọn một cuốn để xem nguồn. Ảnh tra theo ISBN có thể khác lần in. Với bản DMP, ảnh bản Mỹ cùng tập chỉ dùng để đối chiếu tranh bìa.</p><div class="volumes" id="jackets">${a.map(d=>`<button class="volume" onclick="openItem(${idx(d)})">${thumb(d.series,d,false,a.length<=400)}<b>${esc(d.title)}</b><small>${d.market} · ${esc(d.kind)}</small></button>`).join('')}</div>`
}
function toast(t){clearTimeout(timer);$('toast').textContent=t;$('toast').hidden=false;timer=setTimeout(()=>$('toast').hidden=true,5500)}
async function load(){
try{data=await(await fetch('/api')).json();S=data.state;all=S.catalog.filter(d=>!d.containedIn);for(const d of S.catalog){if(d.containedIn&&!Object.hasOwn(S,'s'+d.containedIn)&&S['s'+d.id])S['s'+d.containedIn]=S['s'+d.id]}today=data.today;drawCatalog();if(data.error)toast(data.error)}catch(e){$('app').innerHTML='<button onclick="load()">Tải lại danh mục</button>';console.error(e)}
}
async function action(act,id,value){
try{let r=await fetch('/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({act,id,value})});if(!r.ok)throw Error();let a=await r.json();await load();toast(a.message||'Đã lưu thay đổi')}catch{toast('Chưa lưu được. Vui lòng thử lại.')}
}
function go(m,n='',t=0){const changed=m!==mode||n!==name||tab!==t||layer;saveView();layer=null;resetBooks();mode=m;name=n;tab=t;excluded.clear();group=0;limit=10;f={};filters=m==='calendar';$('suggest').hidden=true;$('query').value='';$('modal').close();render();window.scrollTo(0,0);if(m==='profile')waveInfo();if(changed)pushView();else saveView()}
function search(){
let q=normalize($('query').value),a=names.filter(n=>normalize(n+' '+info[n].slice(0,3).join(' ')+' '+info[n][7]).includes(q)),b=q?all.filter(d=>normalize([d.title,d.code,d.isbn,d.kind,d.note,d.publisher,reference.find(x=>x.id===referenceId(d))?.title].join(' ')).includes(q)):[]
$('suggest').innerHTML=(/retake|リテイク|kimigabuchi|きみまる/.test(q)?'<button class="suggestion" onclick="goRetake()">Evangelion RE-TAKE · Tất cả ấn bản</button>':'')+a.map(n=>`<button class="suggestion" onclick="go('profile','${n}')">${thumb(n)}<div>${n} · ${info[n][0]}<small>${info[n][1]} · ${info[n][2]}</small></div></button>`).join('')+sets(b).slice(0,12).map(v=>v.length>1?`<button class="suggestion" onclick="showLine(${idx(v[0])})">${esc(groupLabel(v[0]))} · ${v[0].market} · ${v.length} tập</button>`:`<button class="suggestion" onclick="openItem(${idx(v[0])})">${esc(v[0].title)} · ${v[0].market} · ${v[0].format||v[0].kind}</button>`).join('')||'Chưa tìm thấy trong danh mục.'
$('suggest').hidden=false
}
$('lens').innerHTML=icon('search',23)
$('query').oninput=$('query').onfocus=search
$('query').onkeydown=e=>{if(e.key==='Enter')$('suggest').querySelector('button')?.click();if(e.key==='Escape')$('suggest').hidden=true}
document.onclick=e=>{if(!e.target.closest('#finder'))$('suggest').hidden=true}
document.onkeydown=e=>{if(e.key==='/'&&!$('modal').open&&e.target.tagName!=='INPUT'){e.preventDefault();if($('bookQuery')&&!folded)$('bookQuery').focus();else{window.scrollTo(0,0);setFinder(true)}}}
$('quick')?.remove?.()
function follow(n,long=false){let yes=S['f'+n];return `<button class="${long?'btn':'square'} ${yes?'yes':''}" title="${yes?'Bỏ theo dõi':'Theo dõi bộ truyện'} ${n}" onclick="action('follow','${n}',${!yes})">${icon(yes?'yes':'add')}${long?yes?'Đang theo dõi':'Theo dõi bộ truyện':''}</button>`}
function shelf(a){return a.map(n=>`<div class="row">${thumb(n)}<div class="copy"><button onclick="go('profile','${n}')">${n}</button><small>${info[n][1]}</small></div>${follow(n)}</div>`).join('')}
function row(d){
let i=idx(d),n=d.series
return `<div class="row">${thumb(n,d)}<div class="copy"><button onclick="openItem(${i})">${esc(d.format?d.title:n+' · '+d.title)}</button><small>${d.kind} ${d.kind==='Boxset Blu-ray'?'· '+priceText(d):d.format?'· '+d.format:''} · ${markets[d.market]} · Tiếng ${lang(d.market)}</small><small>${link(d.url,d.publisher)}${S['s'+d.id]?' · '+S['s'+d.id]:''}</small></div><div class="when"><span class="badge ${future(d)?'pre':''}">${status(d)}</span><small>${date(d.date)}</small></div>${d.format?`<button class="square ${S['s'+d.id]?'yes':''}" onclick="openItem(${i})" title="Lưu vào bộ sưu tập">${icon(S['s'+d.id]?'yes':'save')}</button>`:''}</div>`
}
function switcher(list,sel,fn){return `<div class="tabs">${list.map((x,i)=>`<button class="${sel===i?'on':''}" onclick="${fn}(${i})">${x}</button>`).join('')}</div>`}
function setGroup(i){group=i;limit=10;render()}
function select(k,t,a){return `<select aria-label="${t}" onchange="f['${k}']=this.value;limit=10;render()"><option value="">${t}</option>${a.map(v=>`<option ${f[k]===v?'selected':''}>${esc(v)}</option>`).join('')}</select>`}
function controls(){return `<div class="filters">${name?'':select('series','Bộ truyện',names)}${select('language','Ngôn ngữ',['Nhật','Anh','Việt'])}${select('country','Thị trường',Object.values(markets))}${select('publisher','Nhà xuất bản',unique(all.map(d=>d.publisher).filter(Boolean)))}${select('kind','Loại ấn phẩm',unique(all.map(d=>d.kind)))}${select('state','Trạng thái',unique(all.map(status)))}<input type="date" aria-label="Ngày phát hành" value="${f.date||''}" onchange="f.date=this.value;render()">${select('watch','Theo dõi',['Đang theo dõi'])}${mode==='collection'?select('save','Sưu tầm',states):''}<button class="text" onclick="f={};render()">Xóa lọc</button></div>`}
function filtered(a){return a.filter(d=>Object.entries(f).every(([k,v])=>!v||({...d,language:lang(d.market),country:markets[d.market],state:status(d),watch:S['f'+d.series]?'Đang theo dõi':'',save:S['s'+d.id]})[k]===v))}

function groupKey(d){
 if(d.rtIndex!=null&&d.retake===0)return d.kind
 if(!d.format)return d.id
 let line=d.kind
 if(d.kind==='Booklet'&&d.series==='Vinland Saga')line+=d.title.includes('SEASON 2')?' · Mùa 2':' · Mùa 1'
 else if(!d.vol&&!['My Best Remix','Young Animal Remix','Kodansha Platinum Comics','Ngoại truyện','Bessatsu Berserk','Sách kèm đĩa','Young Animal đặc san'].includes(line))return d.id
 return [d.series,d.market,d.publisher,line].join('|')
}
function volumes(a){
 if(a[0]?.rtIndex!=null)return a.slice().sort((a,b)=>a.rtIndex-b.rtIndex)
 return a.slice().sort((x,y)=>x.vol&&y.vol?x.vol-y.vol:(x.title.match(/Remix (\d+)/)?.[1]||0)-(y.title.match(/Remix (\d+)/)?.[1]||0)||(x.date||'').localeCompare(y.date||'')||x.title.localeCompare(y.title,'ja',{numeric:true}))
}
function sets(a){return Object.values(Object.groupBy(a,groupKey)).map(volumes)}
function groupLabel(d){return d.series+' · '+(d.kind==='Ngoại truyện'&&d.series==='Vinland Saga'?'Ngoại truyện Ylva':d.kind==='Booklet'?groupKey(d).split('|').at(-1):d.kind)}
function cards(v){
 return `<div class="volumes">${v.map((x,j)=>`<button class="volume" title="${esc(x.title)}" onclick="openItem(${idx(x)})">${thumb(x.series,x)}<b>${x.vol?'Tập '+x.vol:esc(x.title)}</b><small>${S['s'+x.id]||status(x)}</small><small>${priceText(x)}</small></button>`).join('')}</div>`
}
function groupedRow(v){
 let d=v[0],owned=v.filter(x=>S['s'+x.id]==='Đã có').length,uncertain=v.filter(x=>x.unverified).length,soon=v.filter(future).length
 if(!d.format||v.length===1&&!d.vol)return row(d)
 return `<details class="edition"><summary>${thumb(d.series,d)}<div class="copy"><b>${esc(groupLabel(d))}</b><small>${markets[d.market]} · ${esc(d.publisher)} · ${moneyHTML(sumCost(v).label,sumCost(v).by)}${sumCost(v).known<v.length&&sumCost(v).known?` (${sumCost(v).known}/${v.length} có giá)`:""}</small><small>${[owned?owned+' đã có':'',soon?soon+' sắp ra':'',uncertain?uncertain+' cần xác minh':''].filter(Boolean).join(' · ')}</small></div><span class="badge">${v.length} tập</span><i></i></summary>${cards(v)}</details>`
}
function catalogue(a,paged=false){
 if(!a.length)return '<p class="empty">Chưa tìm thấy mục phù hợp.</p>'
 let items=sets(a).sort((v,w)=>Number(!!w[0].vol)-Number(!!v[0].vol)||w.length-v.length)
 return `<div class="summaryCount">${items.length} ấn phẩm · ${a.length} cuốn trong danh mục</div>`+items.slice(0,paged?limit:items.length).map(groupedRow).join('')+(paged&&items.length>limit?'<button class="btn" onclick="limit+=25;render()">Xem thêm ấn phẩm</button>':'')
}
function showLine(i){rememberBook(i,true);
 const d=all[i],v=volumes(all.filter(x=>groupKey(x)===groupKey(d)))
 $('suggest').hidden=true
 $('modal').innerHTML=`<div class="line"><h3>${esc(groupLabel(d))} · ${v.length} tập</h3><button aria-label="Đóng" onclick="dismissBook()">${icon('close')}</button></div><small>${esc(d.publisher)} · ${markets[d.market]}</small>${cards(v)}`
 $('modal').showModal();$('modal').scrollTop=0
}
if(document.addEventListener)document.addEventListener('pointerdown',e=>{
 if(e.button!==0||!e.isPrimary||matchMedia('(prefers-reduced-motion: reduce)').matches)return
 const fx=document.createElement('span')
 fx.className='clickInk'
 fx.style.left=e.clientX+'px';fx.style.top=e.clientY+'px'
 const host=document.querySelector('dialog[open]')||document.body
 host.append(fx)
 fx.addEventListener('animationend',()=>fx.remove(),{once:true})
 setTimeout(()=>fx.remove(),650)
},{capture:true,passive:true})

function list(a,feed=false){
a=filtered(a).filter(d=>!feed||(d.date?.length===10||d.date?.length===7)&&!d.unverified).filter(d=>!feed||[true,d.kind===groups[1],d.format&&!future(d),future(d),future(d)&&d.preorder,d.kind===groups[5]][group])
a.sort((x,y)=>!x.date||!y.date?Number(!!y.date)-Number(!!x.date):future(x)!==future(y)?future(x)?-1:1:future(x)?x.date.localeCompare(y.date):y.date.localeCompare(x.date))
if(!feed)return catalogue(a,true)
if(mode==='home'&&group===0&&!Object.values(f).some(Boolean)){
 let rows=Object.values(Object.groupBy(a,groupKey))
 return rows.slice(0,limit).map(items=>{
 let x=items[0],line=all.filter(y=>groupKey(y)===groupKey(x))
 if(line.length===1)return row(x)
 return `<details class="edition"><summary>${thumb(x.series,x)}<div class="copy"><b>${esc(groupLabel(x))}</b><small>${markets[x.market]} · Tiếng ${lang(x.market)} · ${esc(x.publisher)}</small><small>${x.vol?'Tập '+x.vol:esc(x.title)} · ${status(x)} · ${date(x.date)}</small></div><span class="badge">${line.length} tập</span><i></i></summary>${cards(volumes(line))}</details>`
 }).join('')+(rows.length>limit?'<button class="btn" onclick="limit+=25;render()">Xem thêm</button>':'')||'<p class="empty">Chưa tìm thấy mục phù hợp.</p>'
}
return a.length?a.slice(0,limit).map(row).join('')+(a.length>limit?`<button class="btn" onclick="limit+=25;render()">Xem thêm (${a.length-limit})</button>`:''):'<p class="empty">Chưa tìm thấy mục phù hợp.</p>'
}
function feed(a){return `<section class="feed"><div class="line"><h2>${mode==='home'?'Mới cập nhật':'Lịch phát hành'}</h2><button class="btn" onclick="filters=!filters;render()">${icon('filter')}Bộ lọc ${Object.values(f).filter(Boolean).length||''}</button></div>${switcher(groups,group,'setGroup')}${filters?controls():''}${list(a,true)}</section>`}
function openItem(i){rememberBook(i,false);
$('suggest').hidden=true
let d=all[i],n=d.series,offers=sale(d).filter(x=>!x.type),used=sale(d).filter(x=>x.type),b=S['r'+n]?.books?.[isbn(d)]?.date
let ad=x=>`<p>${link(x.url,x.title)} · Giá rao ${priceText(x)}<small>${x.condition} · ${x.status} · ${date(x.checked)}</small></p>`
let other=all.filter(x=>x!==d&&x.series===n&&((d.vol&&covers(x).some(v=>covers(d).includes(v)))||(d.isbn&&d.isbn===x.isbn)))
$('modal').innerHTML=`<div class="line"><button class="text" onclick="go('profile','${n}')">${n} · ${info[n][0]}</button><button aria-label="Đóng" onclick="dismissBook()">${icon('close')}</button></div><div class="profile">${thumb(n,d,true)}<div><h3>${esc(d.title)}</h3><small>${d.kind} · ${markets[d.market]} · Tiếng ${lang(d.market)}</small><small>${status(d)} · ${date(d.date)}</small>${link(d.url,d.publisher)}${d.artSource?' · '+link(d.artSource,'Đối chiếu bìa'):d.cover?' · '+link(d.cover,'Ảnh nguồn'):''}</div></div>${d.format?`<div class="detail">${d.unverified?'<b>Cần xác minh · Chưa tính vào tổng tập</b>':''}<p>${d.kind==='Boxset Blu-ray'?'Mã hộp':d.format} · ${d.isbn?'ISBN '+d.isbn+(d.code?' · Mã '+d.code:''):d.code||'Chưa rõ mã'}</p>${esc(d.note).replace(/USD 18\.99/g,()=>priceText({price:"USD 18.99"}))}${d.market==="VN"?vietnam(n):""}${d.source2?link(d.source2,' · Nguồn bổ sung'):''}<p>${d.price?"Giá bìa / niêm yết · ":""}${priceText(d)} ${d.priceNote?esc(d.priceNote):""}${d.bundlePrice?`<small>${link(d.bundleSource,d.bundleName)} · Giá hộp kèm sách, không cộng vào tổng sách.</small>`:""} ${d.priceSource?link(d.priceSource,"Đối chiếu giá"):""}<small>Đối chiếu 12–13/12/2026 · Tồn kho NXB chưa xác minh</small></p>${comparisonPriceDetail(d)}${comparison(d)}${d.secondaryUrl?link(d.secondaryUrl,'Đối chiếu nguồn thứ hai'):''}${b&&b!==(d.date||'').replaceAll('-','')?`<p>openBD ghi ${esc(b)}. Ưu tiên ngày trên trang nhà xuất bản.</p>`:''}<label>Bộ sưu tập<select onchange="dismissBook();action('save',all[${i}].id,this.value)">${['',...states].map(x=>`<option value="${x}" ${S['s'+d.id]===x?'selected':''}>${x||'Chưa lưu'}</option>`).join('')}</select></label><hr><small>Đối chiếu theo ISBN. Cần kiểm tra ảnh gáy khi nhiều biến thể dùng chung mã.</small>${used.length?"<h3>Giá thị trường · "+used.length+" tin</h3>"+used.map(shopQuote).join("")+"<small>Giá tham khảo riêng, chưa cộng vào tổng giá niêm yết.</small>":""}<div class="pad">${resaleLink(n)} ${marketLinks(d)}</div><b>Tin bán sách khác · ${offers.filter(active).length} đang bán</b>${offers.filter(active).map(ad).join('')||'<small>Chưa có tin còn hiệu lực được xác minh.</small>'}${offers.some(x=>!active(x))?`<details><summary>Lịch sử và tin chưa xác nhận lại</summary>${offers.filter(x=>!active(x)).map(ad).join('')}</details>`:''}${other.length?`<details><summary>Các bản cùng nội dung hoặc ISBN</summary>${other.map(row).join('')}</details>`:''}</div>`:''}`
$('modal').showModal();$('modal').scrollTop=0
}

function covers(d){if(Array.isArray(d.spans))return d.spans;if(newSeries.has(d.series))return d.vol&&d.kind==='Bản thường'?[d.vol]:[];if(d.series==="Neon Genesis Evangelion")return d.spans||[];if(profileNotes[d.series]?.en)return ['Box set','Combo'].includes(d.kind)?Array.from({length:14},(_,i)=>i+1):['Bản thường','Bản đặc biệt','Tái bản'].includes(d.kind)?[d.vol]:[];
if(!d.vol||d.kind==='Truyện kỳ Mỹ')return []
let size=['Deluxe','VIZBIG','Definitive Edition'].includes(d.kind)?3:d.series==='Vinland Saga'&&lang(d.market)==='Anh'?2:1
return Array.from({length:size},(_,i)=>(d.vol-1)*size+i+1).filter(v=>v<=(d.series==='Vinland Saga'?29:d.series==='Berserk'&&size===3?41:99))
}
function manga(a){
let books=a.filter(d=>d.vol&&(!profileNotes[d.series]?.en||covers(d).length)),by=Object.groupBy(books,d=>[d.market,d.kind,d.format].join(' · '))
return `<h3>Lịch sử xuất bản</h3><p class="muted">Chọn một dòng để xem cả các bản cũ. Chỉ ghi ngừng in khi có nguồn xác nhận.</p>${bookList()}<details class="more"><summary>Thống kê theo dòng ấn bản</summary><p class="muted">Tính theo số cuốn của từng dòng. Bản đang đặt trước nằm trong số đã công bố chưa ra mắt. Loại các đầu mối cần xác minh.</p><div class="scroll"><table><tr><th>Dòng</th><th>Đã ra</th><th>Đã công bố, chưa ra</th><th>Đặt trước</th></tr>${Object.entries(by).map(([k,v])=>`<tr><td>${k}</td>${[x=>!future(x),future,x=>future(x)&&x.preorder].map(fn=>`<td>${unique(v.filter(x=>!x.unverified&&(x.date||x.released)&&fn(x)).map(x=>x.vol)).length}</td>`).join('')}</tr>`).join('')}</table></div>
</details><details class="more"><summary>Đối chiếu theo tập Nhật</summary><small>Quy đổi bản gộp theo thứ tự tập, có thể chênh lệch phụ lục. Dấu — chỉ phần chưa có dữ liệu.</small><div class="scroll"><table><tr><th>Tập</th><th>Nhật</th><th>Anh</th><th>Việt</th></tr>${Array.from({length:Math.max(...books.filter(x=>x.market==='JP').map(x=>x.vol))},(_,i)=>`<tr><td>${i+1}</td>${['Nhật','Anh','Việt'].map(l=>`<td>${books.filter(x=>lang(x.market)===l&&covers(x).includes(i+1)).map(x=>`<button onclick="openItem(${idx(x)})">${x.market} · ${x.kind} ${x.vol}${x.unverified?' (?)':''}</button>`).join('')||'—'}</td>`).join('')}</tr>`).join('')}</table></div></details>`
}
function setTab(i){if(i===tab)return;saveView();resetBooks();tab=i;excluded.clear();group=0;limit=10;filters=false;f={};render();waveInfo();pushView();document.querySelector('.sections [aria-expanded=true]')?.scrollIntoView({block:'nearest',inline:'center'})}
function source(a){
let r=S['r'+name]||{},m=r.meta,e=catalogEvidence[name]
return `<h3>Đã rà soát</h3>${e?`<section class="box detail"><b>Đối chiếu danh mục ${esc(e.date||'13/12/2026')}</b><p>${esc(e.gaps)}</p><p>${(e.checked||[]).map(u=>link(u,new URL(u).hostname)).join(' · ')}</p><small>Các nguồn đối chiếu không chứng minh đã bao phủ hết mọi lần in, biến thể và sách kèm.</small></section>`:''}${profileNotes[name]?.en?esc(profileNotes[name].caveat):""}<p>Danh mục gốc · ${(newSeries.has(name)||["Neon Genesis Evangelion","Chanto Suenai Kyuuketsuki-chan"].includes(name))?"13":"12"}/12/2026. Lần thử cập nhật API gần nhất · ${r.at?time(r.at):'Chưa chạy'}.</p>${['JP','US','UK','VN'].map(k=>{let b=a.filter(x=>x.market===k);return `<details><summary>${markets[k]} · ${sets(b.filter(x=>x.format)).length} ấn phẩm</summary>${unique(b.map(x=>new URL(x.url).hostname)).join(', ')}<p>${unique(b.map(x=>x.kind)).join(', ')||'Chưa tìm thấy · '+link('https://inori.live/manga','Inori')}</p>${b.map(x=>`<p>${link(x.url,x.title)} ${x.unverified?' · Cần xác minh':''} ${x.secondaryUrl?link(x.secondaryUrl,'Đối chiếu'):''}</p>`).join('')}</details>`}).join('')}
<p>Jikan / MyAnimeList · ${esc(r.jikan||'Chưa chạy')}. openBD · ${esc(r.open||'Chưa chạy')}.</p>${m?`<p>${link(m.url,'MyAnimeList')} · ${time(m.at)} · ${esc(m.status)} · ${m.chapters??'Chưa rõ số'} chương · ${m.volumes??'Chưa rõ số'} tập</p>${m.related.map(x=>`<p>${esc(x.relation)} · ${x.entry.map(y=>link(y.url,y.name)).join(', ')}</p>`).join('')}`:''}
<p>Ưu tiên nhà xuất bản khi ngày khác cơ sở dữ liệu. Đối chiếu trong chi tiết mỗi cuốn.</p>
<p>Chưa kiểm tra được nguồn tự động cho tin tạp chí, giá, tồn kho và chợ cũ. Tin AbeBooks được ghi nhận thủ công. Chưa kết nối NDL, BookWalker, Amazon, Rakuten, Animate, Mercari, Mandarake, Suruga-ya, Yahoo! Auctions, WorldCat, eBay, Fahasa, Tiki, Shopee và Chợ Tốt.</p>
<p>Còn thiếu dữ liệu về các thị trường Anh ngữ khác, tái bản, bìa biến thể, sách tặng, box set, sự kiện và ấn bản ngừng in. “Chưa tìm thấy” không xác nhận rằng tác phẩm chưa từng được xuất bản.</p>`
}

const fileRates={JPY:172,USD:26400,GBP:35000,VND:1}
const profileNotes={
 'Berserk':{
  facts:'43 tập Nhật • Tập 43 ra ngày 29/08/2025 • Lịch đăng không đều',
  team:'Kentaro Miura sáng tác và minh họa đến tập 41. Từ tập 42, Studio Gaga phụ trách phần vẽ dưới sự giám sát của Kouji Mori. Hakusensha đăng truyện trên Young Animal.',
  genre:'Kỳ ảo đen tối, hành động, phiêu lưu',
  circulation:'Theo thông cáo ngày 03/03/2026, có 70 triệu bản lưu hành trên toàn thế giới. Riêng bản Anh đã vượt 10 triệu bản. Đây là số bản lưu hành, không phải doanh thu.',
  source:'https://prtimes.jp/main/html/rd/p/000002273.000046848.html',credit:'Thông cáo của Hakusensha',
  anime:'Kenpū Denki Berserk (1997), ba phim Golden Age (2012–2013), hai mùa truyền hình (2016–2017) và Memorial Edition (2022).',
  collect:'Nếu chỉ muốn đọc đủ nội dung, bản lẻ tiếng Anh đã tới tập 43. Deluxe 14 dừng ở tập 41 và kèm guidebook. Mua thêm tập lẻ 42–43 giúp tránh mua trùng phần đầu. Các bản đặc biệt và bìa thay thế phù hợp khi muốn sưu tầm biến thể.',
  caveat:'Bảng tính gồm cả Giganto Maxia, một truyện độc lập của Miura. Giá các phụ trương bán lại và số booklet kèm đĩa vẫn có phần ước tính.'},
 'Vinland Saga':{
  facts:'Hoàn thành • 220 chương • 29 tập Nhật',
  team:'Makoto Yukimura viết và vẽ. Bộ truyện khởi đăng năm 2005 trên Weekly Shōnen Magazine rồi chuyển sang Monthly Afternoon. Chương cuối đăng ngày 25/07/2025, tập cuối ra ngày 22/09/2025.',
  genre:'Lịch sử, hành động, chính kịch, phiêu lưu',
  circulation:'Trang anime công bố mốc hơn 7 triệu bản lưu hành. Đây là mốc lịch sử, chưa cập nhật theo lần in cuối.',
  source:'https://vinlandsaga.jp/original/',credit:'Trang nguyên tác của anime',
  anime:'WIT Studio thực hiện mùa 1 năm 2019. MAPPA thực hiện mùa 2 năm 2023. Mỗi mùa gồm 24 tập, ngoài ra còn có phim ngắn bổ sung.',
  collect:'Bản Afternoon KC gồm đủ 29 tập. Hai tập Shōnen Magazine năm 2005 là dòng in trước, không phải phần tiếp theo. Bản tiếng Anh bìa cứng gộp thành 15 cuốn. Deluxe gộp theo nhóm ba tập và vẫn đang được phát hành.',
  caveat:'Bộ chính đã kết thúc. Khi đối chiếu sách ăn theo, cần phân biệt Staff Book, Animation Works và các booklet của từng mùa.'},
 'Vagabond':{
  facts:'Tạm ngừng từ năm 2015 • 37 tập Nhật • Chưa có lịch trở lại được xác nhận',
  team:'Takehiko Inoue viết và vẽ từ năm 1998 cho tạp chí Morning. Câu chuyện dựa trên tiểu thuyết Miyamoto Musashi của Eiji Yoshikawa.',
  genre:'Lịch sử, võ thuật, chính kịch • Độc giả seinen',
  circulation:'Hơn 82 triệu bản in toàn cầu theo số liệu công bố năm 2015. Chưa dùng con số này làm tổng hiện tại.',
  source:'https://www.crunchyroll.com/pl/news/latest/2015/1/29/takehiko-inoues-vagabond-manga-returns-after-one-year-hiatus',credit:'Crunchyroll News · 2015',
  anime:'Chưa tìm thấy anime chính thức chuyển thể trực tiếp từ manga của Inoue. Các phim khác về Miyamoto Musashi không mặc nhiên là chuyển thể của Vagabond.',
  collect:'VIZBIG 1–12 tương ứng các tập Nhật 1–36. Để đọc tới hết phần đã đóng tập, cần thêm tập lẻ 37. Dòng Definitive Edition là một cách đóng quyển khác. Sumi tập trung vào tranh mực, Water tập trung vào tranh màu.',
  caveat:'Bản Lãng Khách được nhắc trong nguồn Việt chưa trọn bộ. Giá tập lẻ đời đầu và artbook tiếng Anh trong dự toán là ước tính, chưa phản ánh tình trạng từng cuốn.'}
}
Object.assign(profileNotes,{"Cheat Fuyo Majutsushi":{"en":"Chưa xác minh tên bản in","vn":"Chưa tìm thấy bản in chính thức","chap":"Đã xác nhận chương 100 và truyện ngắn ngày 11/12/2026","facts":"Đang ra · 22 tập Nhật","team":"Asa Rokushima viết nguyên tác, kisui thiết kế nhân vật. Gyōmuyō Mochi chuyển thể và vẽ manga với nhiều tình tiết riêng.","genre":"Kỳ ảo, hài, phiêu lưu","circulation":"Chưa đối chiếu được số bản lưu hành mới nhất.","source":"https://manga.watch.impress.co.jp/docs/news/2164037.html","credit":"Đối chiếu chương truyện","anime":"チー付与 · TV · Từ đêm 06/10/2026 · P.A.WORKS · 12 tập theo lịch Blu-ray. Chưa xác minh điểm dừng trong manga. Blu-ray BOX · Dự kiến 24/03/2027 · Sách phỏng vấn 50 trang.","collect":"Tách 2 light novel khỏi manga. Tập 23 dự kiến ngày 07/01/2027. Chưa tìm thấy bản in tiếng Anh và Việt.","caveat":"Đã rà soát 12/12/2026 · Nhật, Mỹ, Anh, Việt Nam. Đã đối chiếu sách in, phụ trương và anime. Chưa kiểm tra đủ tin đồ cũ, biến thể nhà sách, phụ kiện và mọi lần tái bản. Ảnh tra theo ISBN chỉ dùng tham khảo."},"Around 40 Otoko no Isekai Tsuuhan":{"en":"The Daily Life of a Middle-Aged Online Shopper in Another World","vn":"Chưa tìm thấy bản in chính thức","chap":"Manga UP! kết thúc tại phần 60.2","facts":"Hoàn thành · 8 tập","team":"Hifumi Asakura viết tiểu thuyết, Yamakawa minh họa và Umiharu vẽ manga. Manga kết thúc năm 2024.","genre":"Isekai, đời thường, kinh doanh","circulation":"Chưa đối chiếu được số bản lưu hành mới nhất.","source":"https://global.manga-up.com/manga/36","credit":"Đối chiếu chương truyện","anime":"アラフォー男の異世界通販 · TV · 09/01–27/03/2025 · 12 tập · EAST FISH STUDIO · Từ lúc Kenichi xuất hiện đến giai đoạn ổn định cuộc sống. Chưa đối chiếu từng chương. Hai hộp Blu-ray · Mỗi hộp 6 tập và một booklet trong đợt đầu.","collect":"Có đủ 8 tập tiếng Nhật hoặc 8 tập Panini UK. Ba light novel là dòng riêng. Manga UP! chỉ dùng đối chiếu chương.","caveat":"Đã rà soát 12/12/2026 · Nhật, Mỹ, Anh, Việt Nam. Đã đối chiếu sách in, phụ trương và anime. Chưa kiểm tra đủ tin đồ cũ, biến thể nhà sách, phụ kiện và mọi lần tái bản. Ảnh tra theo ISBN chỉ dùng tham khảo."},"Dungeon Meshi":{"en":"Delicious in Dungeon","vn":"Mỹ Vị Hầm Ngục","chap":"97 chương chính, tách phụ truyện","facts":"Hoàn thành · 14 tập","team":"Ryoko Kui viết và vẽ manga cho Harta từ 2014 tới 2023. Daydream Hour còn có tranh ngoài thế giới Dungeon Meshi.","genre":"Phiêu lưu, kỳ ảo, ẩm thực","circulation":"Chưa đối chiếu được số bản lưu hành mới nhất.","source":"https://en.wikipedia.org/wiki/List_of_Delicious_in_Dungeon_chapters","credit":"Đối chiếu chương truyện","anime":"Chiếu sớm tại Nhật · 08/12/2023 · Ba tập mở đầu được chiếu rạp trước lịch TV. Mùa 1 · 04/01–13/06/2024 · 24 tập · TRIGGER · Khoảng chương 1–52, tới tập 8. Mùa 2 · Dự kiến tháng 10/2027 · Chưa xác minh tổng số tập và chương kết thúc.","collect":"Có thể chọn 14 tập Yen Press hoặc hộp Mimic. Guidebook Complete bổ sung cho bản cũ. Bộ tiếng Việt có bản thường, đặc biệt và một số tập tái bản.","caveat":"Đã rà soát 12/12/2026 · Nhật, Mỹ, Anh, Việt Nam. Đã đối chiếu sách in, phụ trương và anime. Chưa kiểm tra đủ tin đồ cũ, biến thể nhà sách, phụ kiện và mọi lần tái bản. Ảnh tra theo ISBN chỉ dùng tham khảo."}})
Object.assign(profileNotes,{"Neon Genesis Evangelion":{"en":"Neon Genesis Evangelion","vn":"Neon Genesis Evangelion (Collector’s Edition)","chap":"95 Stage đánh số + Final Stage · Tập 14 có thêm Extra Stage “The Summer Colors of Eden”.","facts":"Hoàn thành · 1994–2013 đăng tạp chí · 14 tập Nhật, 1995–2014","team":"Yoshiyuki Sadamoto (貞本義行) viết và vẽ manga, đồng thời thiết kế nhân vật cho anime. Bản truyện khởi đăng trước khi TV lên sóng. Tập cuối có đoạn kết riêng.","genre":"Khoa học viễn tưởng, tâm lý, mecha. Angelic Days, Campus Apocalypse và Raising Project là các nhánh độc lập. ANIMA là tiểu thuyết theo một giả định khác về đoạn kết.","circulation":"KADOKAWA từng công bố hơn 25 triệu bản cho bộ 14 tập. Đây là mốc lịch sử.","source":"https://store.kadokawa.co.jp/shop/g/g321912000621/","credit":"KADOKAWA","anime":"Có thể xem TV rồi The End of Evangelion. Rebuild là bốn phim kể lại và phát triển một hướng khác. Không có đối chiếu từng chương tương ứng từng tập phim.","collect":"Chọn một dòng để đọc trọn bộ: 14 tập đơn, 7 cuốn 愛蔵版, 7 cuốn IPM hoặc 5 omnibus VIZ. Cuốn VIZ cuối gộp tập 13–14. Khi mua cũ, kiểm tra phụ kiện theo từng bản Nhật.","caveat":"Rà soát ngày 13/12/2026 · 356 mục in, gồm 82 số truyện kỳ VIZ và 15 mục RE-TAKE ngoài chính truyện. Trong 115 mục cần kiểm tra, đã đối chiếu được tên hoặc số tập của 114 ấn phẩm và chuyển EVA-EXTRA 05 sang video. Cả 68 dòng dự toán đều có mục liên quan. Một số biến thể, lần tái bản, ISBN, ngày bán, giá và ảnh bìa vẫn thiếu hoặc có nguồn ghi khác nhau. Ảnh theo ISBN chỉ để tham khảo."}})
const codeRef={'9784757206472':84,'9784592144809':85,'9784592731382':88,'9784592731528':88,'9784592731696':88,'9784592161011':89,'9784904835777':91,'9784904835784':91,'9784592731573':92,'9784592105039':94,'9781506707068':97,'9781506709390':98,'9784065163849':184,'9784063646726':194,'9784063646733':195,'9781421520575':199,'9781421520582':199}
function referenceId(d){if(profileNotes[d.series]?.en)return d.ref||0;
 if(!d.format)return 0
 if(d.code==='WO6128')return 101
 if(codeRef[d.isbn])return codeRef[d.isbn]
 let k=d.kind,j=d.market==='JP'
 if(d.market==='VN')return d.series==='Berserk'?100:200
 if(d.series==='Berserk'){
 if(k==='Bản đặc biệt')return 40+d.vol
 if(k==='Bản thường')return j?80:95
 if(k==='Cùng tác giả')return j?87:99
 if(d.title.includes('THE ARTWORK OF BERSERK'))return 86
 return ({'Young Animal Remix':90,'My Best Remix':93,'Deluxe':96,'Bessatsu Berserk':102,'Sách nhân vật':103,'Young Animal đặc san':104,'Sách kèm đĩa':105})[k]||0
 }
 if(d.series==='Vinland Saga')return k==='Bản thường'?(j?183:189):({'Kodansha Comics':185,'Ngoại truyện':186,'Staff Book':187,'Kodansha Platinum Comics':188,'Deluxe':190,'Booklet':192})[k]||0
 return k==='Bản thường'?(j?193:198):({'VIZBIG':196,'Definitive Edition':197})[k]||0
}
const fileVnd=r=>Math.round(r.count*r.amount*fileRates[r.currency])
const vndText=x=>Math.round(x).toLocaleString('vi-VN')+' ₫'
const refSum=rows=>rows.filter(r=>r.id!==10018||!rows.some(x=>x.id===10017)).reduce((s,r)=>s+fileVnd(r),0)
const sourcePrice=(amt,cur)=>amt.toLocaleString('vi-VN',{maximumFractionDigits:2})+' '+cur
function refPrice(r){
 let unitLabel=r.basis==='Giá cả dòng'?'trọn dòng':r.basis||'mục'
 return !r.count?'Chưa tính chi phí':(r.count>1?r.count+' × ':'')+sourcePrice(r.amount,r.currency)+' '+unitLabel+(r.gbp?' · Anh quốc '+r.gbp+' GBP/tập':'')
}
function budgetSnapshot(n){
 const rows=reference.filter(x=>!n||x.series===n)
 return `<div class="snapshot"><small>Dự toán ngày 10/12/2026 · ${rows.length} dòng đối chiếu</small><h2>${vndText(refSum(rows))}</h2><div class="parts">${['Nhật','Anh','Việt'].map(l=>`<div><small>Bản ${l}</small><b>${vndText(refSum(rows.filter(x=>x.language===l)))}</b></div>`).join('')}</div><small>Tỷ giá cố định trong bảng tính · 1 JPY = 172 ₫ · 1 USD = 26.400 ₫ · 1 GBP = 35.000 ₫. Giá Anh quốc chỉ để so sánh. Dự toán có cả giá ước tính và giá sách cũ, chưa tính vận chuyển hay thuế nhập khẩu.</small></div>`
}
function guide(n){
 let x=profileNotes[n]
 if(newSeries.has(n))return `<b>${esc(x.chap)}</b><details class="guide"><summary>Hồ sơ tác phẩm</summary><p>${esc(info[n][1])}</p><p>${esc(x.genre)}</p><h4>Lượng phát hành</h4><p>${esc(x.circulation)} ${link(x.source,x.credit)}</p><h4>Anime</h4><p>${esc(x.anime)}</p><h4>Gợi ý sưu tầm</h4><p>${esc(x.collect)}</p><p class="muted">${esc(x.caveat)}</p><button class="btn solid" onclick="setTab(9)">Đối chiếu ấn phẩm và chi phí</button></details>`
 return `<b>${x.facts}</b><details class="guide"><summary>Hồ sơ tác phẩm</summary><p>${x.team}</p><p>${x.genre}</p><h4>Lượng phát hành</h4><p>${x.circulation} ${link(x.source,x.credit)}</p><h4>Anime</h4><p>${x.anime}</p><h4>Gợi ý sưu tầm</h4><p>${x.collect}</p><p class="muted">${x.caveat}</p><button class="btn solid" onclick="setTab(9)">Đối chiếu ấn phẩm và chi phí</button></details>`
}
function refEntry(r){
 const matches=all.filter(x=>referenceId(x)===r.id)
 let amounts=sumCost(dedup(matches))
 return `<details class="refentry"><summary><div class="copy"><b>${esc(r.title)}</b><small>${esc(r.publisher)} · ${esc(r.status)}</small></div><div class="costright"><b>${vndText(fileVnd(r))}</b><small>${esc(r.confidence)}</small></div></summary>
 <div class="refbody"><b>Dự toán gốc</b><p>${esc(refPrice(r))}</p>${r.note?`<p>${esc(r.note)}</p>`:''}
 ${r.delta?`<p class="delta">${esc(r.delta)}</p>`:''}
 ${matches.length?`<b>Đối chiếu với danh mục</b><small>${matches.length} mục liên quan · ${moneyHTML(amounts.label,amounts.by)}${amounts.known?' theo giá có sẵn':''}. Bấm từng cuốn để xem nguồn.</small>${cards(volumes(matches))}`:'<p>Chưa tìm thấy bản in có nguồn xác nhận.</p>'}</div></details>`
}
function audit(n){
 if(newSeries.has(n))return '<h3>Đối chiếu ấn phẩm · '+esc(n)+'</h3><p>'+esc(profileNotes[n].caveat)+'</p>'+costPanel(n)
 let a=reference.filter(r=>r.series===n)
 return `<h3>Đối chiếu ấn phẩm · ${n}</h3><p>Chọn từng dòng để xem số lượng, đơn giá, tình trạng trong tài liệu và nguồn của từng cuốn. Mức độ xác minh ở cột phải là đánh giá trong bảng tính ngày 10/12/2026.</p>${budgetSnapshot(n)}
 <p class="muted">Bản đối chiếu giữ nguyên số liệu gốc để kiểm tra. Nút VNĐ dùng tỷ giá hiện tại cho giá trong danh mục. Hai phần không cộng vào nhau.</p>
 ${['Nhật','Anh','Việt'].map(l=>{let a1=a.filter(r=>r.language===l);return `<div class="refheading"><h3>Bản ${l}</h3><b>${vndText(refSum(a1))}</b></div>${a1.map(refEntry).join('')}`}).join('')}
 <details class="more"><summary>Các mục ngoài bảng chi phí</summary>${catalogue(all.filter(d=>d.format&&d.series===n&&!referenceId(d)))}</details>`
}
function comparison(d){
 const r=reference.find(x=>x.id===referenceId(d))
 if(!r)return ''
 return `<details class="itemcompare"><summary>Đối chiếu dự toán ngày 10/12/2026</summary><p>${esc(r.title)}</p><p>${esc(refPrice(r))} · ${esc(r.confidence)}</p><small>${esc(r.status)} · Tổng cả dòng ${vndText(fileVnd(r))}</small>${r.delta?`<p>${esc(r.delta)}</p>`:''}</details>`
}

let queryBooks='', bookKind='', bookMarket='',bookOrder='',folded=false,bookLimit=10
function resetBooks(){queryBooks=bookKind=bookMarket=bookOrder='';bookLimit=10;folded=false}
function profileNav(){
 return '<div class="sections">'+tabs.map((t,i)=>`<button aria-controls="panel" aria-expanded="${i===tab&&!folded}" onclick="if(tab===${i})togglePanel();else setTab(${i})">${t}<i></i></button>`).join('')+'</div>'
}
function togglePanel(){
 folded=!folded
 $('panel').hidden=folded
 if(!folded)waveInfo()
 document.querySelectorAll('.sections button')[tab].setAttribute('aria-expanded',String(!folded))
}
function bookSource(){
 return all.filter(d=>d.series===name&&d.format&&(tab===0?!d.vol:tab===1||lang(d.market)===['Nhật','Anh','Việt'][tab-3]))
}
function bookList(){
 const a=bookSource()
 const options=(arr,v)=>unique(arr).filter(Boolean).sort((a,b)=>a.localeCompare(b,'vi')).map(x=>`<option ${x===v?'selected':''}>${esc(x)}</option>`).join('')
 return `<div class="filters bookTools"><label>${icon('search')}<input type="search" id="bookQuery" placeholder="Tên, số tập, ISBN, NXB…" aria-label="Tìm ấn phẩm" value="${esc(queryBooks)}" oninput="queryBooks=this.value;updateBooks()"></label>
 <select aria-label="Loại ấn phẩm" onchange="bookKind=this.value;updateBooks()"><option value="">Mọi loại</option>${options(a.map(d=>d.kind),bookKind)}</select>
 ${unique(a.map(d=>d.market)).length>1?`<select aria-label="Thị trường" onchange="bookMarket=this.value;updateBooks()"><option value="">Mọi thị trường</option>${options(a.map(d=>markets[d.market]),bookMarket)}</select>`:''}
 <select aria-label="Sắp xếp" onchange="bookOrder=this.value;updateBooks()"><option value="">Theo bộ</option><option value="new" ${bookOrder==='new'?'selected':''}>Mới nhất</option><option value="az" ${bookOrder==='az'?'selected':''}>Tên A–Z</option></select>
 <button class="text" onclick="resetBooks();render()">Xóa lọc</button></div><div id="bookResults">${bookResults()}</div>`
}
function updateBooks(){bookLimit=10;$('bookResults').innerHTML=bookResults()}
function bookResults(){
 const q=normalize(queryBooks),num=q.match(/^(?:tap|vol|#)?0*(\d{1,3})$/)
 let a=bookSource().filter(d=>(!bookKind||bookKind===d.kind)&&(!bookMarket||bookMarket===markets[d.market])&&
 (num?Number(d.vol)===Number(num[1]):normalize([d.title,d.kind,d.publisher,d.isbn,d.code,d.vol?'Tập '+d.vol:'',markets[d.market],S['s'+d.id],status(d)].join(' ')).includes(q)))
 if(!a.length)return '<p class="empty">Không tìm thấy ấn phẩm phù hợp. Thử đổi từ khóa hoặc xóa bộ lọc.</p>'
 let v=sets(a).sort((x,y)=>Number(!!y[0].vol)-Number(!!x[0].vol)||y.length-x.length)
 const newest=x=>x.map(d=>d.date||'').sort().at(-1)
 if(bookOrder==='new')v.sort((x,y)=>newest(y).localeCompare(newest(x)))
 if(bookOrder==='az')v.sort((x,y)=>groupLabel(x[0]).localeCompare(groupLabel(y[0]),'vi',{numeric:true}))
 return `<div class="summaryCount" role="status">${a.every(d=>d.kind==='Boxset Blu-ray')?a.length+' hộp':a.length+(a.some(d=>d.kind==='Boxset Blu-ray')?' ấn phẩm · ':' cuốn · ')+v.length+' nhóm'}</div>`+v.slice(0,bookLimit).map(x=>x.length===1?row(x[0]):groupedRow(x)).join('')+(v.length>bookLimit?`<button class="btn pad" onclick="bookLimit+=10;$('bookResults').innerHTML=bookResults()">Xem thêm (${v.length-bookLimit})</button>`:'')
}

function profile(){
let n=name,[jp,author,year,mag,st,genre,bio,,url,films]=info[n],a=all.filter(x=>x.series===n),r=S['r'+n],b=a.filter(d=>d.format&&lang(d.market)===['Nhật','Anh','Việt'][tab-3])
return `<button class="text" onclick="go('home')">Trang chủ</button> / ${n}<div class="profile">${thumb(n,null,true)}<div><h2>${n} · ${jp}</h2><p>${author} · ${year} · ${mag}</p><div class="actions">${follow(n,true)}${n==="Neon Genesis Evangelion"?`<button class="btn" onclick="goRetake()">RE-TAKE · 15 mục</button>`:""}<button class="btn" onclick="go('gallery','${n}')">Thư viện bìa</button>${resaleLink(n)}<button class="btn" onclick="setTab(9)">Đối chiếu chi phí</button><button class="btn" onclick="this.disabled=true;this.textContent='Đang kiểm tra…';action('refresh','${n}')">${icon('history')}Cập nhật bộ này</button></div></div></div>${profileNav()}<div class="detail box" id="panel" ${folded?"hidden":""}>${tab===0?`<p>${bio}</p>${guide(n)}<p>Tên Nhật · ${jp} · Tên Anh · ${profileNotes[n].en||n}<br>Tên Việt chính thức · ${profileNotes[n].vn||"Chưa tìm thấy"}</p>${link(url,mag)} ${profileNotes[n].chap?' · '+profileNotes[n].chap:n==='Vinland Saga'?link('https://www.crunchyroll.com/hi/news/latest/2025/6/21/vinland-saga-manga-end-chapter-220-makoto-yukimura',' · Chương 220'):r?.meta?.chapters?' · '+r.meta.chapters+' chương theo MyAnimeList':' · Chưa xác minh tổng số chương'}<hr><h3>Tác phẩm và sách liên quan</h3>${bookList()}`:tab===1?manga(a):tab===2?`<h3>Chuyển thể anime</h3>${films.map(([t,v,u])=>`<div class="row"><div>${link(u,t)}<p>${v}</p></div></div>`).join('')||'<p>Chưa tìm thấy bản chuyển thể anime chính thức.</p>'}<small>Phạm vi chuyển thể là ước tính. Danh sách OVA, ONA và tập đặc biệt còn cần đối chiếu.</small>`:tab===6?feed(a):tab===7?source(a)+vietnam(n):tab===8?referenceBudget(n)+costPanel(n):tab===9?audit(n):tab===5&&!b.length?`${vietnam(n)}<p>${link('https://inori.live/manga','Inori')} chưa xác định bản quyền. Chưa kiểm tra được đầy đủ danh mục các nhà xuất bản Việt Nam.</p>`:bookList()+(tab===5?vietnam(n):'')}</div>`
}
function csv(){
let records=filtered(all.filter(x=>x.format&&S['s'+x.id]))
let a=[['Tác phẩm','Tên','Tập','Thị trường','Dòng','Dạng','ISBN / mã','Ngày','Trạng thái','Giá gốc','Quy đổi VNĐ','Tỷ giá cập nhật','Nguồn'],...records.map(x=>[x.series,x.title,x.vol,x.market,x.kind,x.format,x.isbn||x.code,x.date,S['s'+x.id],x.price||'',unit(x)?Math.round(unit(x).cents*rates[unit(x).cur]/100):'',custom?'Tự nhập':time(fx.day),x.url])]
let el=document.createElement('a');el.href=URL.createObjectURL(new Blob(['\uFEFF'+a.map(r=>r.map(x=>'"'+String(x??'').replaceAll('"','""')+'"').join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}));el.download='sincostan-is-manga.csv';el.click();setTimeout(()=>URL.revokeObjectURL(el.href),5000)
}
async function periodic(){
if(!S.catalog||document.hidden)return
for(let n of names.filter(n=>S['f'+n]||n==='Berserk').sort((x,y)=>Number(!!S['f'+y])-Number(!!S['f'+x]))){
if(!S['r'+n]?.at||Date.now()-Date.parse(S['r'+n].at)>86400000){
try{await fetch('/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({act:'refresh',id:n})})}catch{}
}
}
}
if(typeof window.setInterval==='function'){window.setInterval(periodic,3600000);setTimeout(periodic,5000)}

let costSeries='Berserk',costMarket='',scope='',includeTentative=true,includeFuture=true,excluded=new Set(),rates={}

const pref=(k,f)=>{try{return JSON.parse(localStorage.getItem('sim-'+k))??f}catch{return f}}
function remember(k,v){try{localStorage.setItem('sim-'+k,JSON.stringify(v))}catch{}}
const initialFX={day:1797033752000,USD:26085.884254,JPY:26085.884254/161.324358,GBP:26085.884254/.77391}
let fx=pref('auto',initialFX),custom=pref('manual',null),dong=pref('dong',false),dark=pref('dark',false),fxWarning=''
const validFX=x=>x&&['USD','JPY','GBP'].every(k=>Number.isFinite(x[k])&&x[k]>0)
if(!validFX(fx)||fx.day<initialFX.day)fx=initialFX
if(!validFX(custom))custom=null
rates=custom||fx
function applyPrefs(){
 if(!document.documentElement)return
 document.documentElement.classList.toggle('night',dark)
 document.documentElement.classList.toggle('dong',dong)
 $('night').setAttribute('aria-pressed',String(dark))
 $('night').title=dark?'Chuyển sang ban ngày':'Chuyển sang ban đêm'
 $('night').setAttribute('aria-label',$('night').title)
 $('night').innerHTML=dark?'<svg viewBox="0 0 24 24" width="21" height="21" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" fill="none"><circle cx="12" cy="12" r="4"/><path d="M12 2V5M12 19V22M2 12H5M19 12H22M5 5L7 7M17 17L19 19M5 19L7 17M17 7L19 5"/></svg>':'<svg viewBox="0 0 24 24" width="21" height="21" stroke="currentColor" stroke-width="1.8" fill="none"><path d="M21 14A9 9 0 0 1 10 3A9 9 0 1 0 21 14Z"/></svg>'
 $('currency').textContent=dong?'VNĐ ✓':'VNĐ'
 $('currency').title=dong?'Hiện giá gốc':'Đổi toàn bộ giá sang VNĐ'
 $('currency').setAttribute('aria-pressed',String(dong))
 $('fxNote').innerHTML=`${custom?'Tỷ giá tự nhập':'Tỷ giá tham khảo · '+time(fx.day)} · ${link('https://www.exchangerate-api.com','Rates By Exchange Rate API')} ${esc(fxWarning)}`
}
function toggleNight(){dark=!dark;remember('dark',dark);applyPrefs()}
function toggleMoney(){dong=!dong;remember('dong',dong);applyPrefs()}
function changeRates(next){
 custom=next;remember('manual',next);rates=next||fx
 if(next){dong=true;remember('dong',true)}
 applyPrefs();render()
}
function applyManual(e){
 e.preventDefault()
 const values=Object.fromEntries(['JPY','USD','GBP'].map(k=>[k,$('rate'+k).valueAsNumber]))
 if(!validFX(values))return toast('Hãy nhập đủ ba tỷ giá lớn hơn 0.')
 changeRates(values);toast('Đã áp dụng tỷ giá cho toàn trang')
}
async function syncFx(){
 if(!document.documentElement||Date.now()-fx.day<86400000||Date.now()-pref('lastCheck',0)<3600000)return
 remember('lastCheck',Date.now())
 try{
 const res=await fetch('https://open.er-api.com/v6/latest/USD',{signal:AbortSignal.timeout(7500),referrerPolicy:'no-referrer'})
 const j=await res.json(),r=j.rates,next={day:j.time_last_update_unix*1000,USD:r.VND,JPY:r.VND/r.JPY,GBP:r.VND/r.GBP}
 if(!res.ok||j.base_code!=='USD'||!validFX(next)||!(next.day>=fx.day))throw Error()
 fx=next;remember('auto',next)
 if(!custom){rates=fx;refreshMoney()}
 }catch{fxWarning='· Chưa tải được tỷ giá mới, đang dùng bản đã lưu.'}
 applyPrefs()
}
function refreshMoney(){
 for(const el of document.querySelectorAll('[data-amounts]'))el.textContent=asVnd(JSON.parse(el.dataset.amounts))
}
function moneyHTML(original,by){
 if(!Object.keys(by).length)return esc(original)
 return `<span class="nativePrice">${esc(original)}</span><span class="converted" title="${esc(original)}" data-amounts="${esc(JSON.stringify(by))}">${asVnd(by)}</span>`
}
function comparisonPriceText(q){
 const label={estimate:'Ước tính',reprint:'Giá tái bản đối chiếu',market:'Giá thị trường tham khảo',historical:'Giá bìa lịch sử',catalog:'Giá đối chiếu'}[q.basis]||'Giá tham khảo'
 return label+' · '+priceText({price:q.price})
}
function comparisonPriceDetail(d){
 const q=d.comparisonPrice
 if(!q)return ''
 return `<details class="itemcompare"><summary>${comparisonPriceText(q)}</summary><p>${esc(q.note)}</p>${q.neighbors?.length?q.neighbors.map(b=>'<p>'+link(b.source,'Tập '+b.vol)+' · '+esc(b.price)+'</p>').join(''):link(q.source,'Nguồn giá đối chiếu')}<small>Không cộng con số này vào tổng giá niêm yết.</small></details>`
}
function priceText(d){
 if(!d.price){
  if(d.id){
   const q=sale(d).filter(x=>x.price)
   const offer=q.find(x=>x.type==='rao')||q[0]
   if(offer)return (offer.type==='sold'?'Đã bán · ':'Giá rao · ')+priceText(offer)+(q.length>1?' · '+q.length+' tin':'')
   if(d.bundlePrice)return 'Cả hộp · '+priceText({price:d.bundlePrice})
  }
  if(d.comparisonPrice)return comparisonPriceText(d.comparisonPrice)
  return 'Chưa xác minh giá riêng'
 }
 const value=unit(d)
 if(!value)return esc(d.price)
 return moneyHTML(d.price.replace(' (trước thuế)',''),{[value.cur]:value.cents})+(d.price.includes('trước thuế')?' (trước thuế)':'')
}
function ratePanel(){
 return `<details class="fxPanel"><summary>Tỷ giá VNĐ · ${custom?'Tự nhập':date(new Date(fx.day).toISOString())}</summary><form onsubmit="applyManual(event)"><div class="filters">${['JPY','USD','GBP'].map(k=>`<label>1 ${k} = <input id="rate${k}" required type="number" step="any" min="0.000001" value="${+rates[k].toFixed(6)}"> ₫</label>`).join('')}</div><div class="actions"><button class="btn solid">Áp dụng toàn trang</button><button type="button" class="btn" onclick="changeRates(null)">Dùng tỷ giá tự động</button></div></form><small>Tổng được làm tròn sau khi quy đổi. ${link('https://www.exchangerate-api.com','Rates By Exchange Rate API')} · ${esc(fxWarning)}</small></details>`
}
function vietnam(n){
 if(catalogEvidence[n]?.vn)return '<p>'+esc(catalogEvidence[n].vn)+'</p>'
 if(newSeries.has(n))return '<p>'+esc(profileNotes[n]?.vn||'Chưa xác minh thông tin bản in tiếng Việt.')+'</p>'
 if(n==="Neon Genesis Evangelion")return "\u003csection class=\"viet\"\u003e\u003ch3\u003eCollector’s Edition · IPM / NXB Hà Nội\u003c/h3\u003e\u003cp\u003e7 tập bìa cứng, 14,5 × 20,5 cm, 2023–2024. Mỗi cuốn gộp hai tập truyện. Giá bìa 200.000 ₫/cuốn. Giá combo được so sánh riêng. Chưa xác minh đủ mã hàng, ngày phát hành và ảnh bìa từng cuốn.\u003c/p\u003e\u003c/section\u003e";
 if(profileNotes[n]?.en)return n==='Dungeon Meshi'?'<section class="viet"><h3>Mỹ Vị Hầm Ngục</h3><p>IPM và NXB Hồng Đức · 14 tập. Tách mã tái bản ở tập 1, 2, 4, 7, 8, 9, 13 và 14. Chưa xác minh đủ ảnh gáy và phụ kiện từng đợt in.</p></section>':'<p>Chưa tìm thấy bản in tiếng Việt được nhà xuất bản xác nhận.</p>'
 return `<section class="viet"><h3>Thông tin bản in cũ tại Việt Nam</h3>${n==='Vagabond'?`<p>${link('https://xuanlocshop.wordpress.com/danh-sach-truyen/page/56/','Xuanlocshop')} ghi bộ Lãng Khách Musashi 30 tập, giá rao cũ 210.000 ₫ cho cả bộ. ${link('https://thuvienlulu.wordpress.com/2015/11/15/danhsach/2/','Thư viện LuLu')} ghi 32 tập. Có thể hai nơi lưu số tập khác nhau. Chưa có ảnh trang bản quyền để kết luận.</p><small>Không rõ ngày rao và tình trạng hàng. Không tính vào giá bìa hoặc danh sách đang bán.</small>`:n==='Berserk'?`<p>${link('https://thuvienlulu.wordpress.com/2015/11/15/danhsach/2/','LuLu')} ghi Kiếm sĩ đen ở mốc 29 tập. ${link('https://f.gvn.co/threads/berserk-da-duoc-xb-o-vn-d.492202/','Thảo luận GVN')} nhắc tới Thanh Hóa và A.M. Chưa xác minh được giá hoặc tổng số tập của bản in này.</p>`:'<p>Chưa tìm thấy tin có bằng chứng về bản in tiếng Việt. Sách nhập khẩu được ghi theo ngôn ngữ xuất bản.</p>'}<small>Rà soát ngày 12/12/2026 · Chưa tìm thấy tin phù hợp trong các kết quả công khai từ Chợ Tốt và Oreka. Chưa kiểm tra được bài đăng trong nhóm Facebook.</small></section>`
}
applyPrefs()
syncFx()

function unit(d){
 const cur=d.price?.match(/JPY|USD|GBP|VND/)?.[0],num=d.price?.replaceAll(',','').match(/\d+(?:\.\d+)?/)?.[0]
 return cur&&num?{cur,cents:Math.round(Number(num)*100)}:null
}
function sumCost(a){
 let by={},known=0
 for(let d of a){let p=unit(d);if(!p)continue;known++;by[p.cur]=(by[p.cur]||0)+p.cents}
 let label=Object.entries(by).map(([k,v])=>(v/100).toLocaleString('vi-VN',{maximumFractionDigits:2})+' '+k).join(' + ')||'Chưa có giá'
 return {by,known,label}
}
function dedup(a){
 a=a.filter(x=>!(/^(?:Box set|Boxset|Boxset theo mùa anime|Combo)$/i.test(x.kind)&&covers(x).length&&a.some(y=>y.series===x.series&&y.market===x.market&&y.kind==='Bản thường'&&covers(x).includes(y.vol))))
 a=a.filter(x=>!(x.series==='Dungeon Meshi'&&['Box set','Combo'].includes(x.kind)&&a.some(y=>y.series===x.series&&x.market===y.market&&y.kind==='Bản thường')))
 a=a.filter(x=>!(x.series==="Neon Genesis Evangelion"&&x.kind==="Combo"&&a.some(y=>y.series===x.series&&y.market===x.market&&y.vol)))
 const us=new Set(a.filter(x=>x.market==='US'&&x.isbn).map(x=>isbn(x)+x.kind))
 return a.filter(x=>x.market!=='UK'||!us.has(isbn(x)+x.kind))
}
function budgetBooks(n){
 return all.filter(d=>d.format&&(!n||d.series===n)&&(!costMarket||d.market===costMarket)&&(!scope||(scope==='Thiếu'?S['s'+d.id]!=='Đã có':scope==='Chính'?d.kind==='Bản thường':S['s'+d.id]===scope))&&(includeTentative||!d.unverified)&&(includeFuture||!future(d)))
}
function asVnd(by){
 let keys=Object.keys(by)
 return keys.length&&keys.every(k=>k==='VND'||rates[k]>0)?'≈ '+Math.round(keys.reduce((t,k)=>t+by[k]*(k==='VND'?1:rates[k])/100,0)).toLocaleString('vi-VN')+' ₫':''
}
function changeBudget(){excluded.clear();render()}
function costPanel(n){
 let a=budgetBooks(n),lines=sets(a),selected=a.filter(d=>!excluded.has(groupKey(d))),books=dedup(selected),total=sumCost(books),rough=books.filter(d=>!unit(d)&&!d.bundlePrice&&d.comparisonPrice?.basis==='estimate'),roughTotal=sumCost(rough.map(d=>({price:d.comparisonPrice.price})))
 return `${resaleLink(n)}<div class="filters">
 <select aria-label="Thị trường tính giá" onchange="costMarket=this.value;changeBudget()"><option value="">Mọi thị trường</option>${Object.entries(markets).map(([k,v])=>`<option value="${k}" ${costMarket===k?'selected':''}>${v}</option>`).join('')}</select>
 <select aria-label="Phạm vi tính giá" onchange="scope=this.value;changeBudget()">${Object.entries({'':'Mọi ấn phẩm','Chính':'Chỉ bản thường','Thiếu':'Chưa sở hữu','Đã có':'Đã có','Muốn mua':'Muốn mua','Đang tìm':'Đang tìm'}).map(([k,v])=>`<option value="${k}" ${scope===k?'selected':''}>${v}</option>`).join('')}</select>
 <label><input type="checkbox" ${includeFuture?'checked':''} onchange="includeFuture=this.checked;changeBudget()"> Tính cả tập sắp ra</label>
 <label><input type="checkbox" ${includeTentative?'checked':''} onchange="includeTentative=this.checked;changeBudget()"> Tính cả mục cần xác minh</label></div>
 <section class="money"><small>${esc(n||'Tất cả các bộ')} · ${books.length-total.known?'Tạm tính theo giá đã biết':'Tổng giá niêm yết'}</small>
 <h2>${moneyHTML(total.label,total.by)}</h2><button class="text" onclick="toggleMoney()">Chuyển giá gốc / VNĐ</button>
 <p>${total.known}/${books.length} cuốn có giá bìa hoặc niêm yết · ${books.length-total.known} chưa có giá bìa hoặc niêm yết · ${books.filter(d=>unit(d)&&d.unverified).length} giá cần xác minh</p>
 <small>Giá ghi nhận trong đợt rà tháng 12/2026. Giá lưu theo thư mục không đồng nghĩa với giá đang bán. Không cộng tin rao, phí vận chuyển hoặc thuế bổ sung.${selected.length>books.length?' Đã loại '+(selected.length-books.length)+' mục trùng. Ưu tiên tập lẻ khi chọn cả hộp hoặc combo cùng thị trường, ưu tiên Mỹ với ISBN trùng bản Anh.':''}${books.some(d=>d.price?.includes('trước thuế'))?' Có giá trước thuế.':''}</small>
 ${rough.length?`<p><b>Ước tính riêng ${rough.length} cuốn chưa có giá niêm yết:</b> ${moneyHTML(roughTotal.label,roughTotal.by)}. Không cộng vào tổng trên.</p>`:''}
 ${ratePanel()}</section>
 <div class="line pad"><h3>${lines.length} ấn phẩm</h3><div class="actions"><button class="text" onclick="changeBudget()">Chọn hết</button><button class="text" onclick="excluded=new Set(budgetBooks('${n}').map(groupKey));render()">Bỏ chọn hết</button></div></div>
 ${lines.map(v=>{
 let d=v[0],k=groupKey(d),sum=sumCost(v),yes=!excluded.has(k)
 return `<div class="costrow"><input type="checkbox" aria-label="Tính ${esc(d.title)}" ${yes?'checked':''} onchange="excluded[this.checked?'delete':'add'](groupKey(all[${idx(d)}]));render()"><div class="copy"><button onclick="${v.length>1?'showLine':'openItem'}(${idx(d)})">${esc(v.length>1?groupLabel(d):d.title)}</button><small>${markets[d.market]} · ${d.publisher} · ${v.length} ${v.length===1&&!d.vol?'cuốn':'tập'}</small></div><div class="costright"><b>${moneyHTML(sum.label,sum.by)}</b><small>${sum.known}/${v.length} có giá${yes&&v.every(x=>!books.includes(x))?' · Đã loại trùng':''}</small></div></div>`
 }).join('')||'<p class="empty">Chưa có ấn phẩm phù hợp.</p>'}`
}
function referenceBudget(n){
if(newSeries.has(n))return ''
return '<details class="more"><summary>So sánh với dự toán ngày 10/12/2026 · '+vndText(refSum(reference.filter(x=>!n||x.series===n)))+'</summary>'+budgetSnapshot(n)+'<div class="actions">'+(n?[n]:names).map(x=>`<button class="btn" onclick="go('profile','${x}',9)">Đối chiếu ${x}</button>`).join('')+'</div></details>'
}
function marketLinks(d){
 const key=d.kind==='Gáy DMP'?d.title+' spine':isbn(d)||d.title
 const phrase=encodeURIComponent(key)
 return '<small>Tra cứu thêm · '+link((d.market==='JP'?'https://www.amazon.co.jp/s?k=':'https://www.amazon.com/s?k=')+phrase,'Amazon')+' · '+link('https://www.ebay.com/sch/i.html?_nkw='+phrase,'eBay')+' · '+link('https://jp.mercari.com/search?keyword='+phrase,'Mercari')+'</small>'
}
function shopQuote(q){
 const d=all.find(b=>b.id===q.record)
 return '<div class="row"><div class="copy">'+(d?'<button onclick="openItem('+idx(d)+')">'+esc(d.title)+'</button>':'<b>'+esc(q.lot)+'</b>')+'<small>'+esc(q.condition)+'</small><small>'+link(q.url,q.title)+' · '+esc(q.status)+' · '+date(q.checked)+'</small></div><div class="costright"><b>'+priceText(q)+'</b>'+(dong?'<small>'+esc(q.price)+'</small>':'')+'</div></div>'
}
function resaleLink(n){
 return '<button class="btn" onclick="go(\'resale\',\''+(n||'')+'\')">Chợ sách cũ</button>'
}
function pickResale(i){go('resale',names[i]||'')}
function resale(){
 const items=all.filter(d=>d.format&&(!name||d.series===name))
 const deals=S.sales.filter(x=>x.type&&(!name||x.series===name))
 const missing=items.filter(d=>!unit(d)), withUsed=missing.filter(d=>deals.some(x=>x.record===d.id))
 const none=missing.filter(d=>!withUsed.includes(d))
 function section(label,a){return a.length?'<h3>'+label+' · '+a.length+'</h3>'+a.map(shopQuote).join(''):''}
 return '<button class="text" onclick="go(\'home\')">← Trang chủ</button><h2>Chợ sách cũ</h2>'+switcher([...names,'Tất cả'],name?names.indexOf(name):names.length,'pickResale')+
 '<section class="box detail"><h3>'+esc(name||'Cả '+names.length+' bộ')+'</h3><p>'+items.length+' mục sách · '+(items.length-missing.length)+' có giá bìa hoặc niêm yết · '+withUsed.length+' chỉ có giá thị trường · '+none.length+' chưa có giá riêng.</p><p class="muted">Nguồn gồm eBay, AbeBooks, Mercari, Suruga-ya và Alibris. Một số giá Amazon và eBay do chủ kệ cung cấp qua ảnh, chưa xác nhận lại trực tiếp. Liên kết tìm kiếm được ghi riêng. Giá rao có thể đã thay đổi hoặc hết hàng. Giá đã bán là dữ liệu lịch sử. Phí gửi và thuế nhập khẩu chưa được cộng. Dùng nút VNĐ để quy đổi.</p><p>Không cộng giá chợ cũ vào tổng giá niêm yết. Mỗi tin trọn bộ được giữ nguyên, không chia bình quân cho từng tập. Số liệu gồm cả đầu mối cần xác minh và sách sắp ra.</p>'+
 (name?[name]:names).map(n=>{
 const a=deals.filter(q=>q.series===n)
 return '<h2>'+esc(n)+'</h2>'+section('Tin trọn bộ và theo lô',a.filter(q=>q.lot))+section('Giá rao từng cuốn',a.filter(q=>!q.lot&&q.type==='rao'))+section('Lịch sử bán lẻ',a.filter(q=>!q.lot&&q.type!=='rao'))
 }).join('')+
 (none.length?'<details class="more"><summary>Chưa tìm được giá riêng · '+none.length+'</summary><p>Với sách kèm đĩa, giá cả hộp được ghi riêng khi có nguồn. Bản DMP cần đối chiếu gáy vì có thể dùng chung ISBN. Chưa xác nhận giá hai bản in cũ tại Việt Nam.</p>'+catalogue(none)+'</details>':'')+'</section>'
}

function pricePage(){
 return `<h2>Tổng giá ấn phẩm</h2>${switcher([...names,'Tất cả'],costSeries?names.indexOf(costSeries):names.length,'chooseSeries')}<section class="box detail">${referenceBudget(costSeries)}${costPanel(costSeries)}</section>`
}
function chooseSeries(i){costSeries=names[i]||'';changeBudget()}

function render(){
setFinder(false)
$('nav').innerHTML=Object.entries(nav).map(([k,v])=>`<button onclick="go('${k}')" class="${mode===k?'on':''}">${icon(k)}${v}</button>`).join('')
let watched=names.filter(n=>S['f'+n])
$('app').innerHTML=mode==='retake'?rtView():mode==='gallery'?gallery():mode==='home'?`<div class="grid">${feed(all)}<aside><div class="box"><h3>${icon('collection',21)}Bộ truyện</h3>${shelf(names)}<div class="pad">${resaleLink("")}</div><button class="text" onclick="go('gallery')">Thư viện bìa</button></div><div class="box"><h3>${icon('history',21)}Thay đổi gần đây</h3><p class="pad">${esc(data.history[0]?.note||'Đã cập nhật 7 bộ, gồm 356 mục in của Neon Genesis Evangelion.')}</p><button class="text" onclick="go('history')">Xem thay đổi</button></div></aside></div>`:mode==='resale'?resale():mode==='price'?pricePage():mode==='profile'?profile():mode==='calendar'?feed(all):mode==='collection'?`<div class="grid"><section><div class="line"><h2>Bộ sưu tập</h2><button class="btn solid" onclick="csv()">Xuất CSV</button></div>${controls()}${list(all.filter(x=>S['s'+x.id]))}</section><aside class="box"><h3>Đang theo dõi</h3>${shelf(watched)||'<p class="pad">Nhấn dấu + cạnh bộ truyện để theo dõi.</p>'}</aside></div>`:`<h2>Xem thay đổi</h2><div class="box detail"><button class="btn" onclick="goRetake()">RE-TAKE · 15 mục sách và tư liệu</button><h3>13/12/2026 · Đối chiếu giá 7 bộ</h3><p>Thêm 58 giá bìa hoặc niêm yết, 44 tin thị trường và giá hộp cho 17 phụ phẩm. Giá rao, tin đã bán và giá hộp không cộng vào tổng sách.</p><h3>13/12/2026 · Neon Genesis Evangelion</h3><p>Evangelion · 341 mục in, gồm 82 số truyện kỳ VIZ. Đã bổ sung 27 số và chuyển EVA-EXTRA 05 sang video.</p><h3>12/12/2026 · Giá sách cũ của 6 bộ</h3><p>Đối chiếu lại giá niêm yết và tách tin từng cuốn, giá theo lô và lịch sử giao dịch.</p>${resaleLink("")}<h3>12/12/2026 · Ba bộ mới</h3><p>Cheat Fuyo, Around 40 và Dungeon Meshi · 138 mục sách, 6 mốc lịch, 14 giá bán IPM. Đã khớp 24 dòng dự toán sau khi gộp mô tả trùng. Phạm vi này chưa bao quát toàn thị trường.</p><h3>12/12/2026 · Đối chiếu 44 dòng chi phí</h3><p>Thêm 24 mục cho Berserk và 2 mục cho Vinland Saga. Bổ sung dự toán bản Lãng Khách 32 tập, giữ riêng mức giá rao cũ của bộ 30 tập.</p><div class="actions">${names.map(n=>`<button class="btn" onclick="go('profile','${n}',9)">${n.startsWith('Around 40')?'Around 40':n}</button>`).join('')}</div></div>${data.history.map(x=>`<div class="row"><div><b>${esc(x.series)}</b> · ${time(x.at)}<p>${esc(x.note)}</p></div></div>`).join('')}<div class="pad"><b>13/12/2026 · Danh mục sau đối chiếu</b>${names.map(n=>`<details><summary>${n} · ${sets(all.filter(d=>d.series===n&&d.format)).length} ấn phẩm</summary>${catalogue(all.filter(d=>d.series===n&&d.format))}${all.filter(d=>d.series===n&&!d.format).map(row).join('')}</details>`).join('')}</div>`
}
const routes=window.history
let layer=null,restoring=false
function viewState(){
 return {mangaView:1,mode,name,tab,group,filters,f,limit,queryBooks,bookKind,bookMarket,bookOrder,bookLimit,folded,excluded:[...excluded],layer,y:window.scrollY||0,query:$('query').value}
}
function saveView(){
 if(routes?.pushState&&!restoring)routes.replaceState(viewState(),'')
}
function pushView(){
 if(!routes?.pushState||restoring)return
 const hash=mode==='retake'?'#retake':mode==='resale'?'#cho-sach-cu':mode==='profile'&&name==='Neon Genesis Evangelion'?'#evangelion':''
 routes.pushState(viewState(),'',window.location.pathname+window.location.search+hash)
}
function restoreView(s){
 if(!s?.mangaView)return
 restoring=true
 try{
  $('modal').close()
  ;({mode,name,tab,group,filters,f,limit,queryBooks,bookKind,bookMarket,bookOrder,bookLimit,folded,layer}=s)
  excluded=new Set(s.excluded)
  $('query').value=s.query
  $('suggest').hidden=true
  render()
  if(mode==='profile'&&!layer)waveInfo()
  window.scrollTo({top:s.y,behavior:'instant'})
  if(layer){
   const i=all.findIndex(d=>d.id===layer.id)
   if(i>=0)(layer.line?showLine:openItem)(i)
  }
 }finally{restoring=false}
}
function rememberBook(i,line){
 setFinder(false)
 if(restoring)return
 saveView()
 layer={id:all[i].id,line}
 pushView()
}
function dismissBook(){
 if(layer&&routes?.state?.layer)routes.back()
 else $('modal').close()
}
if(routes?.pushState){
 routes.scrollRestoration='manual'
 window.addEventListener('popstate',event=>restoreView(event.state))
 $('modal').addEventListener('cancel',e=>{e.preventDefault();dismissBook()})
}
let firstVisit=true
function drawCatalog(){
 if(firstVisit&&routes?.pushState){
  firstVisit=false
  if(routes.state?.mangaView)return restoreView(routes.state)
  if(mode!=='home'){
   routes.replaceState({...viewState(),mode:'home',name:'',y:0},'',window.location.pathname+window.location.search)
   pushView()
  }else saveView()
 }
 render()
}
load()


function setFinder(open,focusBack=false){
 const box=$('finderBox'),btn=$('finderBtn')
 if(!box)return
 box.hidden=!open
 btn.setAttribute('aria-expanded',String(open))
 if(open){
  const left=Math.min(btn.getBoundingClientRect().left,window.innerWidth-box.offsetWidth-18)
  box.style.left=Math.max(16,left)-btn.getBoundingClientRect().left+'px'
  $('query').focus()
 }else{
  $('suggest').hidden=true
  if(focusBack)btn.focus()
 }
}
function setupFinder(){
 const brand=document.querySelector('header .brand')
 if(!brand)return
 const holder=document.createElement('div'),box=document.querySelector('#hero .search')
 holder.id='finder'
 holder.innerHTML='<button id="finderBtn" type="button" title="Tìm kiếm (/)" aria-label="Tìm kiếm" aria-controls="finderBox" aria-expanded="false">'+icon('search',21)+'</button>'
 brand.after(holder)
 box.id='finderBox'
 box.hidden=true
 holder.append(box)
 $('hero').remove()
 const style=document.createElement('style')
 style.textContent=`
 #finder{position:relative;flex:none;z-index:30;margin-left:clamp(-18px,-1vw,-6px)}
 #finderBtn{display:grid;place-items:center;width:38px;height:38px;border-radius:11px;border:1px solid var(--edge,#dedbd7);color:inherit;background:transparent}
 #finderBtn:hover,#finderBtn[aria-expanded=true]{color:var(--warm,#c63829);background:var(--soft,#fff1ed)}
 #finderBox[hidden]{display:none}
 #finderBox{position:absolute;top:calc(100% + 10px);width:min(500px,calc(100vw - 36px));height:52px;box-sizing:border-box;box-shadow:0 10px 28px #0002}
 #finderBox input{min-width:0;font:inherit}
 #finderBox #suggest{max-height:min(410px,65vh)}
 `
 document.head.append(style)
 $('finderBtn').onclick=()=>setFinder(box.hidden)
 document.addEventListener('click',e=>{if(!box.hidden&&!holder.contains(e.target))setFinder(false)})
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!box.hidden)setFinder(false,true)})
 holder.addEventListener('focusout',e=>{if(e.relatedTarget&&!holder.contains(e.relatedTarget))setFinder(false)})
}
function waveInfo(){
 if(!window.matchMedia||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return
 const panel=$('panel')
 if(!panel||panel.hidden)return
 const items=[...panel.children].flatMap(el=>el.id==='bookResults'?[...el.children]:[el])
 items.slice(0,20).forEach((el,i)=>{
  const sway=i%2===0?-5:5
  el.animate([
   {opacity:0,transform:'translate('+sway+'px,-13px)'},
   {opacity:1,transform:'translate('+(-sway*.35)+'px,2px)',offset:.72},
   {opacity:1,transform:'translate(0,0)'}
  ],{duration:390,delay:Math.min(i,12)*44,easing:'cubic-bezier(.22,.67,.24,1)',fill:'backwards'})
 })
}
setupFinder()
function goRetake(){go('retake','Neon Genesis Evangelion')}
function rtView(){
 const books=all.filter(d=>d.rtIndex!=null).sort((a,b)=>a.rtIndex-b.rtIndex)
 const parts=[['Bản gốc · 18+','Đọc theo thứ tự 1 → 2 → 3 → 0 → 4 → After. Tập 0 đứng sau tập 3.'],['Phụ bản · 18+','Tập 1.5 phát hành sau After, ngoài mạch sáu cuốn.'],['RE-TAKE 改 · Kai · 18+','Nhánh dựa trên Rebuild of Evangelion. Đã đối chiếu Kai 1–3, chưa xác nhận Kai 4.'],['Tổng hợp mọi lứa tuổi · A5','Ba tập biên tập lại từ bản gốc, đã lược nội dung người lớn.'],['Sách kèm và tư liệu','TAKEN… là quà kèm After. Sách đọc thêm 読本 có trong danh mục cũ nhưng chưa rõ giá lẻ.']]
 return `<button class="text" onclick="go('profile','Neon Genesis Evangelion')">← Neon Genesis Evangelion</button>
 <h2>RE-TAKE <small>· リテイク</small></h2>
 <section class="box detail"><b>Studio KIMIGABUCHI · きみまる (Kimimaru) · Nhật Bản</b>
 <p>Dōjinshi do người hâm mộ sáng tác. Từ tập 16 của anime truyền hình, Shinji nhìn thấy một tương lai có thể xảy ra. Liệu cậu có thay đổi được những lựa chọn của mình và mối quan hệ với Asuka?</p>
 <p>${books.length} mục in · 5 nhóm · 13/12/2026. Chưa xác minh được bản in Anh, Việt có phép hoặc anime chuyển thể riêng. Chọn tựa sách để xem nguồn, giá và lưu vào bộ sưu tập.</p>
 <div class="actions">${parts.map(([label],i)=>`<button class="btn" onclick="document.getElementById('rt${i}').scrollIntoView({block:'center'})">${label.split(' ·')[0]}</button>`).join('')}</div></section>
 ${parts.map(([label,desc],i)=>`<section class="box detail" id="rt${i}" style="margin-top:18px"><h3>${label}</h3><p>${desc}</p>${books.filter(d=>d.retake===i).map(d=>`<div class="row">${thumb(d.series,d)}<div class="copy"><button onclick="openItem(${idx(d)})">${esc(d.title)}</button><small>${date(d.date)} · ${esc(d.note.split('. ').slice(2).join('. ')||d.kind)}</small></div><div class="costright"><b>${priceText(d)}</b><small>${esc(S['s'+d.id]||'')} · ${sale(d).length} tin</small></div></div>`).join('')}</section>`).join('')}
 <section class="box detail" style="margin-top:18px"><h3>Giá theo bộ và lịch sử giao dịch</h3>${S.sales.filter(x=>x.lot?.startsWith('RE-TAKE')).map(shopQuote).join('')}
 <h3>Bản điện tử · mọi lứa tuổi</h3><p>${link('https://ecs.toranoana.jp/tora_d/digi/ebk/circle/3UPAFE6Q8U7MdD6Rd687/all/','Toranoana')} · 1.100 JPY/tập hoặc 2.750 JPY cho ba tập. Không cộng vào tổng sách in.</p>
 <h3>Phạm vi đối chiếu</h3><p>${link('https://manga.fandom.com/wiki/Neon_Genesis_Evangelion_RE-TAKE','Manga Wiki')} · ${link('https://www.mandarake.co.jp/information/2010/08/04/21sby01/index.html','Mandarake')} · ${link('https://auctions.yahoo.co.jp/jp/auction/d1131083423','Yahoo! Auctions')} · ${link('https://noncky.net/item/u1230492011','Lô tư liệu sự kiện')} · ${link('https://ec.toranoana.jp/tora_r/ec/app/catalog/list?charaId=CHAR000000018652&currentPage=1','Toranoana · Kai')}</p>
 <p>Bốn sách phát miễn phí tại sự kiện chưa xác định được tựa và quan hệ với RE-TAKE. Không tính CD, tấm lót, sách khác cùng nhóm tác giả hoặc bản in lại chưa phân biệt được. Giá rao có thể thay đổi. Không chia giá lô cho từng cuốn.</p></section>`
}
