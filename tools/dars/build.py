import re,json,pathlib
# Yig'ish: cd tools/dars && npm i --no-save peerjs jszip@3.10.1 lucide-static && python3 build.py  -> dars/index.html
r=pathlib.Path(__file__).resolve().parent;s=r/'src'
app='\n'.join((s/f).read_text() for f in['1core.js','2scene.js','3office.js','4room.js','5big.js','6login.js','7nazorat.js','8app.js','9guest.js','9audio.js','9sifat.js','9soz.js','9ulash.js','9stat.js'])+'\nlobby();'
names={p.stem for p in (r/'node_modules/lucide-static/icons').glob('*.svg')}
used=sorted({m for m in re.findall(r"'([a-z][a-z0-9-]+)'",app) if m in names}|{'align-left','align-center','align-right'})
ic={}
for n in used:
    t=(r/f'node_modules/lucide-static/icons/{n}.svg').read_text()
    inner=re.sub(r'\s+',' ',re.sub(r'<!--.*?-->','',t,flags=re.S)); inner=re.search(r'<svg[^>]*>(.*)</svg>',inner).group(1).strip()
    ic[n]='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+inner+'</svg>'
app=app.replace('/*ICONS*/{}',json.dumps(ic))
safe=lambda t:re.sub(r'\n//# sourceMappingURL.*','',t).replace('</script','<\\/script')
h=(s/'index.html').read_text()
for k,v in {'/*CSS*/':(s/'style.css').read_text(),'/*PEER*/':safe((r/'node_modules/peerjs/dist/peerjs.min.js').read_text()),'/*ZIP*/':safe((r/'node_modules/jszip/dist/jszip.min.js').read_text()),'/*APP*/':safe(app)}.items(): h=h.replace(k,v,1)
(r.parent.parent/'dars/index.html').write_text(h);print(len(h),len(used))
