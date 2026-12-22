import json,re
v=json.load(open('vidx.json'));o=json.load(open('en-all.json'));low={k.lower().rstrip('.!;'):x.rstrip('.!;') for k,x in o.items()}
env={}
import glob
for f in glob.glob('env/*.txt'):
    for l in open(f):
        i,t=l.rstrip('\n').split('|',1);env[int(i)]=t
def body(s):
    s=s.strip()
    if not s:return ''
    if s in o:return o[s]
    c=[k for k in o if len(k)>12 and s.startswith(k) and s[len(k):len(k)+1] in ' .;']
    if s.endswith('…'):
        p=s[:-1].rstrip()
        z=[k for k in o if k.startswith(p)]
        if z: return o[min(z,key=len)]
    for k in sorted(c,key=len,reverse=True):
        r=s[len(k):].lstrip('.; ')
        b=body(r)
        if b is not None:return (o[k]+' '+b).strip()
    return None
nm={k:env[i] for i in range(2116,2132) for k in [v[i]]}
r=[];bad=[]
for i in range(2733,len(v)):
    s=v[i];t=None
    m=re.fullmatch(r'([\d.]+) — «(.*?)»\. (.*)',s)
    if m:
        a=nm.get(m[2]) or o.get(m[2]) or low.get(m[2].lower().rstrip('.!;'));b=body(m[3])
        if a and b is not None:t=f'{m[1]} — “{a}”. {b}'
    m=re.fullmatch(r"([\d.]+) chizig'i: (.*)",s)
    if m:
        b=body(m[2])
        if b:t=f'Line {m[1]}: {b}'
    m=re.fullmatch(r'(\d+)-band: (.*?)( taniqlik belgisi)?\.',s)
    if m and not t:
        w=m[2];j=next((env[k] for k in range(2168,2176) if v[k]==w),None)
        if j:t=f'Rule {m[1]}: '+(f'{j} (identification sign)' if m[3] else j)+'.'
    (r.append(f'{i}|{t}') if t else bad.append((i,s[:200])))
open('env/4.txt','w').write('\n'.join(r)+'\n');print(len(r),bad)
