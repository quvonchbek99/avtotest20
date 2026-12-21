import json,re,glob,sys
L=sys.argv[1]; D={'ru':'ty','en':'en','kk':'kk'}[L]; hi=int(sys.argv[2]) if len(sys.argv)>2 else 10**9
idx=json.load(open('yidx.json')); 
RB={'en':'Rule {}.','ru':'Пункт {}.','kk':'{}-тармақ.'}[L];KM={'en':'{} km/h','ru':'{} км/ч','kk':'{} км/сағ'}[L]
tr={}
for f in glob.glob(D+'/*.txt'):
    for l in open(f):
        l=l.rstrip('\n')
        if '|' in l:
            i,t=l.split('|',1); assert int(i) not in tr or tr[int(i)]==t,i; tr[int(i)]=t
        elif l: print('BAD',l[:50])
miss=[]
N=lambda s:sorted(re.findall(r'\d+',re.sub(r'(?<=\d)[ ,](?=000\b|500\b|200\b)','',s)))
for i,s in enumerate(idx):
    if i>hi:break
    if i not in tr:
        g=re.fullmatch(r"(\S+)-band\.",s);k=re.fullmatch(r"(\d+) km/soat",s)
        if g: tr[i]=RB.format(g[1])
        elif k: tr[i]=KM.format(k[1])
        else: miss.append((i,s)); continue
    if N(s)!=N(tr[i]): print('NUM',i,s[:110],'=>',tr[i][:110])
    if s.count(' | ')!=tr[i].count(' | '): print('PIPE',i)
print(len(tr),'miss',miss)
json.dump({str(k):v for k,v in tr.items()},open(D+'-all-y.json','w'),ensure_ascii=False)
