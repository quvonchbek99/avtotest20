import glob,json,re,os,sys
R=os.path.dirname(os.path.abspath(__file__))+'/../../til'
D={'ru':{},'en':{},'kk':{}};bad=0
for f in sorted(glob.glob(R+'/src/*.txt')):
  for i,l in enumerate(open(f,encoding='utf8'),1):
    l=l.rstrip('\n')
    if not l.strip() or l.startswith('//'):continue
    p=l.split('|')
    if len(p)!=4: print('FIELDS',f,i,len(p),l[:80]);bad+=1;continue
    p=[x.replace('¦','|') for x in p];k=p[0].strip()
    for j,L in enumerate(['ru','en','kk'],1):
      v=p[j].strip()
      if k.count('#')!=v.count('#')+0 and k.count('#')!=len(re.findall(r'#\{\d\}',v)) or k.count('@')!=v.count('@'): print('PH',L,f,i,k[:60]);bad+=1
      D[L][k]=v
for L,d in D.items():
  open(f'{R}/{L}.js','w',encoding='utf8').write('/* avtotest20 tarjima: %s (norasmiy). Manba: til/src */\nObject.assign(window.AT20_D=window.AT20_D||{},%s);\n'%(L,json.dumps(d,ensure_ascii=False,separators=(',',':'))))
  print(L,len(d))
sys.exit(1 if bad else 0)
