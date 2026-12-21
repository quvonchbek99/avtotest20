import json,sys
L=sys.argv[1];o=json.load(open(f'{L}-all.json'))
note={'ru':'Qoida, belgi, chiziq va jarimalar — lex.uz dagi ruscha matn (VM 172-son, MJtK); savol, eslab qolish va slaydlar — oʻz tarjimamiz'}.get(L,'oʻz tarjimamiz')
open(f'/home/claude/avtotest20/til/{L}-kurs.js','w').write(f'/* avtotest20 kurs matni: {L}. {note}; yigʻuvchi: tools/til/kurs */\nObject.assign(window.AT20_D=window.AT20_D||{{}},'+json.dumps(o,ensure_ascii=False,separators=(',',':'))+');\nif(window.AT20_TIL&&AT20_TIL.reindex)AT20_TIL.reindex();\n')
