import re
def load(f):
    o=[]
    for l in open(f'/tmp/d/{f}.txt',encoding='utf8'):
        t=l.rstrip('\n').split('\t',1)[1]
        if re.search(r'Прослушать аудио|Аудиони тинглаш|Audioni tinglash|\d\d\.\d\d\.\d\d\.\d\d',t): continue
        if re.match(r'^(См\.|Қаранг|\(.{0,60}(в редакции|таҳририда))',t): continue
        o.append(t)
    return o
if __name__=='__main__':
    for f in('lex_ru','lex_uz2'):
        p=load(f); open(f+'.p.txt','w').write('\n'.join(p)); print(f,len(p),sum(len(x.split()) for x in p))
