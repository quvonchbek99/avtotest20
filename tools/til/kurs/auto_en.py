import json,re
o=json.load(open('en-all.json'));c=json.load(open('cat.json'))
low={k.lower().rstrip('.!;'):v.rstrip('.!;') for k,v in o.items()}
def name(x):
    return o.get(x) or low.get(x.lower().rstrip('.!;'))
def comp(s):
    s=s.strip()
    if not s: return ''
    if s in o: return o[s]
    for q in (s+'.',s.rstrip('.'),s.rstrip('.')+';'):
        if q in o: return o[q].rstrip('.;')+('.' if s.endswith('.') else '')
    best=None
    for k in o:
        if len(k)>12 and s.startswith(k) and (best is None or len(k)>len(best)) and len(s)>len(k) and s[len(k)] in ' .;': best=k
    if best:
        r=s[len(best):];p=''
        if r[0] in '.;': p=r[0];r=r[1:]
        t=comp(r)
        if t is not None: return o[best].rstrip('.;' if p else '')+p+(' '+t if t else '')
    return None
Q=r'[“"«]([^”"»]+)[”"»]'
U={'metr':'metres','mm':'mm','yosh':'years','km':'km','ta':'','kg':'kg','sm':'cm'}
T=[(rf'{Q} belgisini toping','Find the “{}” sign'),(rf'Qaysi rasmda {Q} ko\'rsatilgan\?','Which picture shows “{}”?'),
(rf'{Q} deb nimaga aytiladi\?','What is “{}”?'),(rf'{Q} taniqlik belgisi qanday ko\'rinishda bo\'ladi\?','What does the “{}” identification sign look like?'),
(rf'(\S+)-band: {Q} taniqlik belgisi\.','Rule {}: the “{}” identification sign.'),(rf'{Q}','“{}”')]
P=[(r'(\S+) metr','{} metres'),(r'(\S+) metrdan','{} metres'),(r'Soatiga (\S+) km','{} km/h'),(r'(\S+) metrdan kam','Less than {} metres'),(r'(\S+) mm','{} mm'),(r'(\S+) va (\S+)','{} and {}'),(r'(\d+) ta','{}'),(r'(\S+) yosh','{} years'),(r'(\S+) yoshdan','From age {}'),(r'(\S+) — (\S+) metr','{} — {} metres'),(r'Kamida (\S+) foiz','At least {} percent'),(r'Soatiga (\S+) km dan oshmaydi','No more than {} km/h'),(r'Soatiga (\S+) km dan oshmaydigan','No more than {} km/h'),(r'([\d ]+) kg','{} kg'),(r'(\S+) yoshgacha','Up to age {}'),(r'(\S+) metrdan ortiq','More than {} metres'),(r'(\S+) metr yaqinida','Within {} metres'),(r'(\S+) km','{} km'),(r'(\S+) yildan','{} years each'),(r'(\S+) foizdan','{} percent'),(r'(\S+) ta bosish : (\S+) ta nafas','{} compressions : {} breaths'),(r'Daqiqasiga (\S+) — (\S+) marta','{} — {} times a minute'),(r'Soatiga (\S+) km tezlikda harakatlanish','Driving at {} km/h'),(r'(\S+) — (\S+) sm','{} — {} cm'),(r"Ma'muriy javobgarlik to'g'risidagi kodeks, (\S+)-modda\.",'Administrative Liability Code, article {}.'),(r'(\S+)-band\.','Rule {}.')]
r={}
for k in('savol','javob','izoh'):
    for s in c[k]:
        if s in o: continue
        t=None
        for p,f in T:
            m=re.fullmatch(p,s)
            if m:
                g=list(m.groups());g[-1]=name(g[-1])
                if g[-1]: t=f.format(*g)
        if t is None:
            for p,f in P:
                m=re.fullmatch(p,s)
                if m and all(re.match(r'[\d(]',x) for x in m.groups()): t=f.format(*m.groups());break
        if t is None:
            m=re.fullmatch(rf'([\d.]+) — {Q}\.\s*(.*)',s)
            if m:
                a=name(m[2]);b=comp(m[3])
                if a and b is not None: t=f'{m[1]} — “{a}”. {b}'.strip()
        if t is None: t=comp(s)
        if t: r[s]=t
json.dump(r,open('en-auto.json','w'),ensure_ascii=False)
v=[(k,s) for k in('savol','javob','izoh') for s in c[k] if s not in o and s not in r]
json.dump([s for _,s in v],open('vidx.json','w'),ensure_ascii=False)
open('vdump.txt','w').write('\n'.join(f'{i} {s}' for i,(k,s) in enumerate(v)))
import collections;print(len(r),collections.Counter(k for k,_ in v),sum(len(s) for _,s in v))
