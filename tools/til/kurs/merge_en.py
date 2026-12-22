import json,re,sys
L=sys.argv[1]; n=lambda s:re.sub(r'\s+',' ',re.sub("[ʻʼ‘’`']","'",s)).strip()
o={}
y=json.load(open('yidx.json'))
for i,t in json.load(open(L+'-all-y.json')).items():
    s=y[int(i)];o[n(s)]=t
    if ' | ' in s:
        a,b=s.split(' | ',1);c,d=t.split(' | ',1);o[n(a)]=c.strip();o[n(b)]=d.strip()
N=lambda s:sorted(re.findall(r'\d+',s))
import glob,os
for src,dr in (('sidx.json',L+'s'),('vidx.json',L+'v'),('fidx.json',L+'f'),('ridx.json',L+'r')):
    if not os.path.exists(src) or not glob.glob(dr+'/*.txt'): continue
    ix=json.load(open(src));got=set()
    for f in sorted(glob.glob(dr+'/*.txt')):
        for l in open(f):
            if '|' in l:
                i,t=l.rstrip('\n').split('|',1);i=int(i);got.add(i);o[n(ix[i])]=t
                if N(ix[i])!=N(t): print('NUM',i,ix[i][:150],'=>',t[:150])
    print(src,len(got),'/',len(ix),[i for i in range(len(ix)) if i not in got][:20])
if os.path.exists(L+'-auto.json'): o.update(json.load(open(L+'-auto.json')))
if os.path.exists(L+'-extra.json'): o.update(json.load(open(L+'-extra.json')))
json.dump(o,open(L+'-all.json','w'),ensure_ascii=False);print(len(o))
