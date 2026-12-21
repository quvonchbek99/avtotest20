import json,re,subprocess
n=lambda s:re.sub(r'\s+',' ',re.sub("[ʻʼ‘’`']","'",s)).strip()
f=json.loads(subprocess.check_output(['node','-e','global.window={};eval(require("fs").readFileSync("/tmp/d/yhq_data_data.js","utf8"));console.log(JSON.stringify(window.APPDATA.fines))']))
ru={}
for l in open('mjk.txt'):
    m=re.match(r'\s*Статья\s+(\d+)(?:\s*\^?\{?(\d+)\s*\.?\}?)?\s*\.?\s*([А-Я].*)',l)
    if m and m[1]+(f'^{{{m[2]}}}' if m[2] else '') not in ru: ru[m[1]+(f'^{{{m[2]}}}' if m[2] else '')]=m[3].strip()
o={}
for x in f:
    if x['n'] not in ru: print('YOQ',x['n']);continue
    o[n(x['title'])]=ru[x['n']]
    o[n(f"{x['n']}-modda. {x['title']}")]=f"Статья {x['n']}. {ru[x['n']]}"
    o[n(f"{x['n']}-modda · Qancha jarima?")]=f"Статья {x['n']} · Какой штраф?"
o.update({"Imtihonda eng ko'p chalkashtiriladigan juftliklar.":"Пары, которые чаще всего путают на экзамене.","Savol":"Вопрос","Kitob matni":"Текст книги","📜 Kitob matni":"📜 Текст книги","📜 Kitob matni (davomi)":"📜 Текст книги (продолжение)","📜 Kitob matni: 1–6-bandlar":"📜 Текст книги: пункты 1–6","Asosiy qoidalar":"Основные правила","📜 Asosiy qoidalar":"📜 Основные правила","Bu mavzuning asosiy qoidalari:":"Основные правила этой темы:",
"Bazaviy hisoblash miqdori (BHM): 440 000 so'm (2026-yil 1-sentabrdan).":"Базовая расчетная величина (БРВ): 440 000 сумов (с 1 сентября 2026 года)."})
o.update({'# – # BHM':'# – # БРВ','# BHM / # BHM':'# БРВ / # БРВ'})
json.dump(o,open('ru-extra.json','w'),ensure_ascii=False);print(len(o))
