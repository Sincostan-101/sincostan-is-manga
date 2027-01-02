/* MangaKệ static catalog + Supabase account-scoped collections. */
(() => {
'use strict';
const baseURL=new URL('./',document.baseURI);
const config={url:'https://soglypvtbspvdutyqqis.supabase.co',key:'sb_publishable_UKK06Ved3kqAA40-0yuWUw_M-Z5AWrk'};
const el=id=>document.getElementById(id);
const db=window.supabase.createClient(config.url,config.key,{auth:{autoRefreshToken:true,persistSession:true,detectSessionInUrl:true}});
let session=null, catalogPromise=null, lastUser=null, claimChecked=false, catalogManifest=null, authorPromise=null, evidencePromise=null;
const checked=async p=>{const r=await p;if(r.error)throw new Error(r.error.message);return r.data;};
const fetchJSON=async file=>{const r=await fetch(new URL(file,baseURL),{cache:/^data\/fast\/[a-z0-9-]+-[0-9a-f]{20}\.json\.gz$/.test(file)?'force-cache':'no-cache'});if(!r.ok)throw new Error('Cannot load '+file);const buf=new Uint8Array(await r.arrayBuffer());if(buf[0]===31&&buf[1]===139){return JSON.parse(await new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).text());}return JSON.parse(new TextDecoder().decode(buf));};
const fetchJSONBatch=async files=>{const results=new Array(files.length);let next=0;await Promise.all(Array.from({length:Math.min(6,files.length)},async()=>{while(next<files.length){const index=next++;results[index]=await fetchJSON(files[index]);}}));return results;};
const viewRows=rows=>rows.filter(r=>r.market==='JP').map(r=>typeof r.price==='number'?{...r,price:Number.isFinite(r.price)&&/^(JPY|USD|GBP|VND|CAD|AUD|NZD|EUR)$/.test(String(r.currency||r.priceCurrency||'').toUpperCase())?r.price+' '+String(r.currency||r.priceCurrency||'').toUpperCase():''}:r);
async function loadCatalog(){
 if(catalogPromise)return catalogPromise;
 catalogPromise=(async()=>{
  const manifest=await fetchJSON('data/manifest.json');catalogManifest=manifest;
  const loadOverlayGroup=async (files,bundles,count)=>{files=files||[];bundles=bundles||[];if(!bundles.length)return fetchJSONBatch(files);if(!Number.isInteger(count)||count<0||count>files.length)throw Error('Invalid overlay bundle count');const [packed,tail]=await Promise.all([fetchJSONBatch(bundles),fetchJSONBatch(files.slice(count))]);const prefix=packed.flat();if(prefix.length!==count)throw Error('Incomplete overlay bundle');return prefix.concat(tail);};
  const coverPromise=loadOverlayGroup(manifest.coverUpdates,manifest.coverBundles,manifest.bundledCoverCount);
  const fast=manifest.fastCatalog;
  const validFast=fast?.schema===1&&fast.base===manifest.base&&fast.baseSha256===manifest.baseSha256&&Number.isInteger(fast.updateCount)&&fast.updateCount>=0&&fast.updateCount<=manifest.updates.length&&Array.isArray(fast.updatesPrefix)&&fast.updatesPrefix.length===fast.updateCount&&fast.updatesPrefix.every((p,i)=>p===manifest.updates[i])&&Array.isArray(fast.rows)&&fast.rows.length&&fast.meta&&fast.evidence;
  let all,patches,profiles={},profileNotes={},evidence={},authorData={},evidenceFile=null,authorReady=false;
  if(validFast){
   try{
    const [parts,meta,tail]=await Promise.all([fetchJSONBatch(fast.rows),fetchJSON(fast.meta),fetchJSONBatch(manifest.updates.slice(fast.updateCount))]);
    if(parts.some(x=>!Array.isArray(x))||!Array.isArray(meta.sales)||!meta.images||!meta.mal||!meta.authorIndex)throw Error('Invalid fast catalog');
    all={seed:parts.flat(),sales:meta.sales,images:meta.images,mal:meta.mal};patches=tail;profiles=meta.profiles||{};profileNotes=meta.profileNotes||{};authorData=meta.authorIndex;evidenceFile=fast.evidence;
   }catch(e){console.warn('Fast catalog unavailable; loading original catalog.',e);all=null;}
  }
  if(!all){
   [all,patches,authorData]=await Promise.all([fetchJSON(manifest.base),loadOverlayGroup(manifest.updates,manifest.updateBundles,manifest.bundledUpdateCount),manifest.authorProfiles?fetchJSON(manifest.authorProfiles).catch(()=>({authors:{},bySeries:{}})):Promise.resolve({authors:{},bySeries:{}})]);profiles={};profileNotes={};evidence={};evidenceFile=null;authorReady=true;
  }
  if(!Array.isArray(all.seed)||!Array.isArray(all.sales)||!all.images||!all.mal)throw Error('Invalid base catalog');
  for(const patch of patches){
   if(!patch.series||!Array.isArray(patch.rows)||!Array.isArray(patch.sales)||patch.rows.some(r=>r.series!==patch.series||r.market!=='JP')||patch.sales.some(r=>r.series!==patch.series||r.market!=='JP'))throw Error('Invalid title patch');
   all.seed=all.seed.filter(x=>!(x.series===patch.series&&x.market==='JP')).concat(patch.rows);
   all.sales=all.sales.filter(x=>!(x.series===patch.series&&x.market==='JP')).concat(patch.sales);
   Object.assign(all.images,patch.images||{});
   if(patch.mal!==undefined)all.mal[patch.series]=patch.mal;
   if(Array.isArray(patch.profile))profiles[patch.series]=patch.profile;
   if(patch.profileNotes&&typeof patch.profileNotes==='object')profileNotes[patch.series]=patch.profileNotes;
   if(patch.evidence&&typeof patch.evidence==='object')evidence[patch.series]=patch.evidence;
  }
  const coverPatches=await coverPromise;
  // Cover-only overlays retain catalogue IDs, prices and collection history.
  for(const patch of coverPatches){
   if(!Array.isArray(patch.covers)||patch.covers.some(r=>!r.id||!(r.isbn||(r.expectedTitle&&r.expectedKind&&r.expectedUrl))||!/^https:\/\//.test(r.cover)||!/^https:\/\//.test(r.artSource)))throw Error('Invalid cover patch');
   const byId=new Map(all.seed.filter(r=>r.market==='JP').map(r=>[r.id,r]));
   for(const item of patch.covers){
    const row=byId.get(item.id);
    if(!row||row.cover&&!row.noCover)continue;
    const exactISBN=item.isbn&&String(row.isbn??'').replace(/-/g,'')===String(item.isbn).replace(/-/g,'');
    const exactUntitledISBN=!item.isbn&&!String(row.isbn??'').trim()&&row.title===item.expectedTitle&&row.kind===item.expectedKind&&row.url===item.expectedUrl;
    if(!exactISBN&&!exactUntitledISBN)continue;
    row.cover=item.cover;row.artSource=item.artSource;row.noCover=false;row.noFallback=true;
   }
  }
  return {catalog:viewRows(all.seed),sales:viewRows(all.sales),images:all.images,mal:all.mal,profiles,profileNotes,evidence,authorData,evidenceFile,authorReady};
 })().catch(e=>{catalogPromise=null;throw e});
 return catalogPromise;
}
window.mkLoadAuthors=async function(){
 const d=await loadCatalog();if(d.authorReady)return d.authorData;
 if(!authorPromise)authorPromise=(async()=>{const a=catalogManifest.authorProfiles?await fetchJSON(catalogManifest.authorProfiles):{authors:{},bySeries:{}};if(!a.authors||!a.bySeries)throw Error('Invalid author data');d.authorData=a;d.authorReady=true;return a;})().catch(e=>{authorPromise=null;throw e});
 return authorPromise;
};
window.mkLoadEvidence=async function(){
 const d=await loadCatalog();if(!d.evidenceFile)return d.evidence;
 if(!evidencePromise)evidencePromise=(async()=>{const e=await fetchJSON(d.evidenceFile);d.evidence={...e,...d.evidence};d.evidenceFile=null;return d.evidence;})().catch(e=>{evidencePromise=null;throw e});
 return evidencePromise;
};
window.mkHasSession=()=>!!session?.user;
function status(t){const s=el('mk-sync-status');if(s)s.textContent=t;}
function show(){el('mk-sync-modal').showModal()}
function syncUI(){const connected=!!session?.user;el('mk-sync-open').textContent=connected?'✓ Đồng bộ':'Đăng nhập đồng bộ';el('mk-sync-signout').hidden=!connected;el('mk-sync-login').hidden=connected;status(connected?'Đang dùng tài khoản '+session.user.email:'Đăng nhập email để lưu và đồng bộ bộ sưu tập.');}
const initial=db.auth.getSession().then(r=>{if(r.error)throw r.error;session=r.data.session;lastUser=session?.user?.id||null;syncUI();}).catch(()=>status('Chưa kết nối được Supabase. Danh mục vẫn có thể xem.'));
db.auth.onAuthStateChange((event,next)=>{session=next;const uid=next?.user?.id||null;if(uid!==lastUser){lastUser=uid;claimChecked=false;setTimeout(()=>{syncUI();if(typeof window.load==='function')window.load();},0);}});
el('mk-sync-open').addEventListener('click',show);el('mk-sync-close').addEventListener('click',()=>el('mk-sync-modal').close());
el('mk-sync-login').addEventListener('submit',async e=>{e.preventDefault();const email=el('mk-sync-email').value.trim();el('mk-sync-send').disabled=true;try{await checked(db.auth.signInWithOtp({email,options:{emailRedirectTo:baseURL.href}}));status('Đã gửi liên kết đăng nhập. Mở email và bấm vào liên kết để đồng bộ.');}catch(e){status('Không gửi được liên kết: '+e.message);}finally{el('mk-sync-send').disabled=false;}});
el('mk-sync-signout').addEventListener('click',async()=>{try{await checked(db.auth.signOut());syncUI();if(typeof window.load==='function')window.load();}catch(e){status(e.message);}});
async function ensureLegacy(){if(!session?.user||claimChecked)return;await checked(db.rpc('claim_mangake_legacy'));claimChecked=true;}
async function recordRead(){await ensureLegacy();const data=await checked(db.from('mangake_records').select('record_id,value').eq('owner_id',session.user.id));return Object.fromEntries(data.map(r=>[r.record_id,r.value]));}
async function readAllRecords(){await ensureLegacy();let rows=[];for(let i=0;;i+=500){let part=await checked(db.from('mangake_records').select('record_id,value').eq('owner_id',session.user.id).order('record_id').range(i,i+499));rows.push(...part);if(part.length<500)break;}return Object.fromEntries(rows.map(r=>[r.record_id,r.value]));}
async function writeRecord(id,value){await checked(db.from('mangake_records').upsert({owner_id:session.user.id,record_id:id,value,updated_at:new Date().toISOString()},{onConflict:'owner_id,record_id'}));}
async function currentHistory(){return await checked(db.from('mangake_changes').select('id,at,series,note').eq('owner_id',session.user.id).order('id',{ascending:false}).limit(200));}
async function refreshSeries(id,d,old){
 if(Date.now()-Date.parse(old.at)<60000)return 'Vừa kiểm tra. Thử lại sau một phút.';
 const ref=d.mal[id];if(ref===undefined)return 'Chưa có mã nguồn theo dõi cho bộ này.';
 const snap={...old,at:new Date().toISOString()},notes=[];
 const read=async url=>{const r=await fetch(url,{signal:AbortSignal.timeout(12000),referrerPolicy:'no-referrer'});if(!r.ok)throw Error('HTTP '+r.status);return await r.json()};
 const nums=[...new Set(d.catalog.filter(x=>x.series===id&&x.isbn).map(x=>String(x.isbn).replace(/-/g,'')))];
 await Promise.allSettled([(async()=>{try{let key=ref,jp=typeof ref==='string'?ref:'';if(jp){const f=(await read('https://api.jikan.moe/v4/manga?type=manga&q='+encodeURIComponent(jp)+'&limit=10')).data;key=f.find(x=>x.type==='Manga'&&x.title_japanese?.startsWith(jp))?.mal_id;}if(!key)throw Error('Chưa khớp tên Nhật');const a=(await read('https://api.jikan.moe/v4/manga/'+key+'/full')).data;if(jp?!a.title_japanese?.startsWith(jp):a.title.toLowerCase()!==id.toLowerCase())throw Error('Tên không khớp');snap.meta={status:a.status,chapters:a.chapters,volumes:a.volumes,url:a.url,related:a.relations,at:snap.at};snap.jikan='Đã kiểm tra';if(old.meta&&['status','chapters','volumes'].some(k=>old.meta[k]!==snap.meta[k]))notes.push('Dữ liệu MyAnimeList thay đổi');}catch(e){snap.jikan='Chưa kiểm tra được nguồn · '+e.message;}})(),(async()=>{try{if(!nums.length)throw Error('Không có ISBN');const a=await read('https://api.openbd.jp/v1/get?isbn='+nums.join(','));if(!Array.isArray(a))throw Error('Không có phản hồi hợp lệ');snap.books=Object.fromEntries(a.filter(x=>x?.summary?.isbn).map(({summary:b})=>[b.isbn,{title:b.title,date:b.pubdate}]));snap.open='Khớp '+Object.keys(snap.books).length+' / '+nums.length+' ISBN';}catch(e){snap.open='Chưa kiểm tra được nguồn · '+e.message;}})()]);
 await writeRecord('r'+id,snap);await checked(db.from('mangake_changes').insert({owner_id:session.user.id,series:id,note:[...notes,'Jikan · '+snap.jikan,'openBD · '+snap.open].join(' • '),data:{previous:old,current:snap}}));return 'Jikan · '+snap.jikan+' / openBD · '+snap.open;
}
const json=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{'Content-Type':'application/json'}});
window.mkApi=async function(options={}){
 try{const data=await loadCatalog();const date=new Date().toISOString().slice(0,10);if(!options.publicOnly||options.method==='POST')await initial;
 if(options.method==='POST'){if(!session?.user){show();return json({error:'Đăng nhập để lưu đồng bộ.'},401)}await ensureLegacy();const {act,id,value}=JSON.parse(options.body||'{}');if(typeof id!=='string'||id.length>2047)return json({error:'ID không hợp lệ'},400);
  if(act==='save'&&data.catalog.some(r=>r.id===id)&&['','Đã có','Muốn mua','Đang tìm'].includes(value)){await writeRecord('s'+id,value);return json({ok:true,message:'Đã lưu và đồng bộ'})}
  if(act==='follow'&&typeof value==='boolean'&&data.catalog.some(r=>r.series===id)){await writeRecord('f'+id,value);return json({ok:true,message:'Đã lưu và đồng bộ'})}
  if(act==='refresh'&&Object.hasOwn(data.mal,id)){const old=await checked(db.from('mangake_records').select('value').eq('owner_id',session.user.id).eq('record_id','r'+id).maybeSingle());return json({message:await refreshSeries(id,data,old?.value||{})})}
  return json({error:'Thao tác không hợp lệ'},400);
 }
 if(options.publicOnly)return json({state:{catalog:data.catalog,sales:data.sales},images:data.images,profiles:data.profiles,profileNotes:data.profileNotes,evidence:data.evidence,authorData:data.authorData,authorReady:data.authorReady,evidenceReady:!data.evidenceFile,history:[],today:date});
 let saved={},history=[],syncError='';
 if(session?.user){try{await ensureLegacy();[saved,history]=await Promise.all([readAllRecords(),currentHistory()]);for(const d of data.catalog)if(d.legacyId&&!Object.hasOwn(saved,'s'+d.id)&&saved['s'+d.legacyId])saved['s'+d.id]=saved['s'+d.legacyId];}catch(e){syncError='Chưa kết nối được cơ sở dữ liệu đồng bộ.';status(syncError);}}
 if(options.personalOnly)return json({state:saved,history,today:date,...(syncError?{error:syncError}:{})});
 return json({state:{...saved,catalog:data.catalog,sales:data.sales},images:data.images,profiles:data.profiles,profileNotes:data.profileNotes,evidence:data.evidence,authorData:data.authorData,history,today:date,...(syncError?{error:syncError}:{})});
 }catch(e){return json({error:e.message},503)}
};
el('mk-sync-backup').addEventListener('click',async()=>{if(!session?.user){status('Đăng nhập để xuất sao lưu.');return;}try{const records=await readAllRecords(),history=await currentHistory();const blob=new Blob([JSON.stringify({records,history,exportedAt:new Date().toISOString()},null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='MangaKe-suu-tam.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);}catch(e){status(e.message);}});
})();
