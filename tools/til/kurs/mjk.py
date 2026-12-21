import re
from bs4 import BeautifulSoup
s=BeautifulSoup(open('/tmp/d/mjk.html',encoding='utf8'),'html.parser')
o=[]
for sup in s.find_all('sup'): sup.replace_with('^{'+sup.get_text().strip()+'}')
for d in s.find_all('div'):
    if d.find('div'): continue
    t=re.sub(r'\s+',' ',d.get_text(' ')).strip()
    if not t or re.search(r'Прослушать аудио|\d\d\.\d\d\.\d\d\.\d\d',t): continue
    c=' '.join(d.get('class') or [])
    o.append(c+'\t'+t)
a=[i for i,x in enumerate(o) if re.search(r'Статья 1(2[5-9]|3\d|4[0-7])\b',x)]
print(len(o),len(a)); 
i0=a[0] if a else 0
open('mjk.txt','w').write('\n'.join(o))
seen=set()
for i in a: print(i,o[i][:130])
