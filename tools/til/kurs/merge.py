import json,glob,re
n=lambda s:re.sub(r'\s+',' ',re.sub("[ʻʼ‘’`']","'",s)).strip()
o=json.load(open('ru-kurs.json'));o.update(json.load(open('ru-expl.json')));o.update(json.load(open('ru-auto.json')))
ix=json.load(open('qidx.json'))
for f in sorted(glob.glob('tr/*.txt')):
    for l in open(f,encoding='utf8'):
        if '|' in l:
            i,t=l.rstrip('\n').split('|',1);o[ix[int(i)]]=t
y=json.load(open('yidx.json'))
for i,t in json.load(open('ty-all.json')).items():
    s=y[int(i)];o[n(s)]=t
    if ' | ' in s:
        a,b=s.split(' | ',1);c,d=t.split(' | ',1);o[n(a)]=c.strip();o[n(b)]=d.strip()
o.update(json.load(open('ru-extra.json')))
json.dump(o,open('ru-all.json','w'),ensure_ascii=False);print(len(o))
