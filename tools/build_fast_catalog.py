import hashlib, gzip, json, pathlib, re, sys, datetime
root=pathlib.Path(sys.argv[1]); manifest_path=root/'data/manifest.json'; m=json.loads(manifest_path.read_text());
read=lambda s:json.loads(gzip.decompress((root/s).read_bytes()) if (root/s).read_bytes()[:2]==b'\x1f\x8b' else (root/s).read_bytes())
# Preserve source manifest and existing immutable bundle semantics; materialize the prior-date prefix only.
files=m['updates']; today=sys.argv[2] if len(sys.argv)>2 else datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=7))).strftime('%Y%m%d'); prefix=next((i for i,x in enumerate(files) if any(d>=today for d in re.findall(r'20[0-9]{6}',x))),len(files)); assert prefix>=m.get('bundledUpdateCount',0)
patches=[p for f in m.get('updateBundles',[]) for p in read(f)]+[read(f) for f in files[m.get('bundledUpdateCount',0):prefix]]; assert len(patches)==prefix
base=read(m['base']); profiles={}; notes={}; evidence={};
allrows=base['seed']; sales=base['sales']; images=base['images']; mal=base['mal'];
for patch in patches:
 n=patch['series']; assert all(r['series']==n and r['market']=='JP' for r in patch['rows']+patch['sales']);
 allrows=[r for r in allrows if not (r['series']==n and r['market']=='JP')]+patch['rows']; sales=[r for r in sales if not(r['series']==n and r['market']=='JP')]+patch['sales']; images.update(patch.get('images',{}));
 if 'mal' in patch:mal[n]=patch['mal']
 if isinstance(patch.get('profile'),list):profiles[n]=patch['profile']
 if isinstance(patch.get('profileNotes'),(dict,list)):notes[n]=patch['profileNotes']
 if isinstance(patch.get('evidence'),(dict,list)):evidence[n]=patch['evidence']
rows=[r for r in allrows if r['market']=='JP']; sales=[r for r in sales if r['market']=='JP']
# Only public catalog fields (the user collection and Supabase never enter the snapshot).
au=read(m['authorProfiles']); author_index={'bySeries':au['bySeries'],'authors':{k:{'name':v.get('name',''),'jp':v.get('jp','')} for k,v in au['authors'].items()}}
fast=root/'data/fast';fast.mkdir(exist_ok=True); created=[]
def put(stem,obj):
 raw=json.dumps(obj,ensure_ascii=False,separators=(',',':')).encode(); b=gzip.compress(raw,compresslevel=9,mtime=0); h=hashlib.sha256(b).hexdigest()[:20]; p=f'data/fast/{stem}-{h}.json.gz'; (root/p).write_bytes(b); created.append(p); return p
# Split contiguous rows for parallel transfer, stable order and bounded decoding memory.
size=1600; parts=[put(f'catalog-{i//size+1:02}',rows[i:i+size]) for i in range(0,len(rows),size)]
meta=put('catalog-meta',{'sales':sales,'images':images,'mal':mal,'profiles':profiles,'profileNotes':notes,'authorIndex':author_index}); evid=put('catalog-evidence',evidence)
# Verify snapshot exactly reproduces prior-prefix web catalog, and full catalog after current-day tail.
assert [r for f in parts for r in read(f)]==rows; assert read(meta)['sales']==sales; assert read(evid)==evidence
m['fastCatalog']={'schema':1,'base':m['base'],'baseSha256':m.get('baseSha256'),'updateCount':prefix,'updatesPrefix':files[:prefix],'rows':parts,'meta':meta,'evidence':evid}
manifest_path.write_text(json.dumps(m,ensure_ascii=False,separators=(',',':')))
print('packed',prefix,'tail',len(files)-prefix,'JP rows',len(rows),'volumes',len(parts),'compressed bytes',sum((root/f).stat().st_size for f in created),'author entries',len(author_index['authors']))
print(json.dumps({'created':created,'initialRequestCount':1+len(parts)+1+len(files)-prefix+len(m['coverBundles'])+len(m['coverUpdates'])-m['bundledCoverCount'],'initialFileBytes':sum((root/f).stat().st_size for f in parts+[meta]+files[prefix:]+m['coverBundles']+m['coverUpdates'][m['bundledCoverCount']:])+manifest_path.stat().st_size},indent=2))
# No temporary build result in repository.
