# Onlayn kurs (quvonchbek99.github.io/avtotest20/dars/) — sozlash

## 1. Kichik dars (taxminan 12–20 kishi) — server kerak emas
1. https://quvonchbek99.github.io/avtotest20/dars/ ni oching.
2. «Dars ochish» → o'quvchilarga 6 harfli kod yoki havolani yuboring.

## 2. Katta dars (200 kishigacha) — media-server kerak

**A. Media-server.** Bittasini tanlang:
- LiveKit Cloud (livekit.com) — loyiha ochasiz, URL, API Key va API Secret olasiz.
- O'z serveringiz — LiveKit dasturi bepul. 200 kishilik video uchun kuchli protsessor va 1 Gbit/s kanal kerak.

**B. Kirish serveri (Cloudflare Worker).**
1. Cloudflare → Workers → Create Worker → `worker.js` kodini joylang → Deploy.
2. Settings → Variables and Secrets:

| Nomi | Qiymati |
|---|---|
| LIVEKIT_URL | wss://... |
| LIVEKIT_KEY | API Key |
| LIVEKIT_SECRET | API Secret (Secret turida) |
| HOST_PASS | ustozlar paroli, kamida 12 belgi (Secret turida) |
| ORIGINS | https://quvonchbek99.github.io,https://texnikum1son.uz |

**C. Ulash.** `src/index.html` ichidan `window.KD_CONFIG=window.KD_CONFIG||{};` qatorini toping va almashtiring, keyin `build.py` ni ishga tushiring:

    window.KD_CONFIG={big:{api:'https://SIZNING-WORKER.workers.dev'}};

Maxfiy kalitlarni (API Secret, ustoz paroli) hech qachon sahifa ichiga yoki GitHub'ga yozmang.

**D. Sinov.** Avval 5 kishi, keyin 30 kishi, keyin butun guruh bilan sinang.

## 200 kishida qotmasligi uchun
- O'quvchilar mikrofoni o'chiq tursin; gapiradigan kishi yoqadi.
- Telefonda bir sahifada 4–6 kishi, kompyuterda 25 kishi qoldiring.
- Ustoz kabelli internetdan kirsin.

## Login
- Kirish avtotest20 hisobi (`hisob.js`, alohida Firebase) orqali. Parolsiz mahalliy hisob qabul qilinmaydi.
- Darsni faqat `teachers/{uid}` yoki `admins/{uid}` da bor odam ochadi (`src/6login.js`).
- Tekshiruv brauzerda bajariladi; 200 kishilik rejimda ustozdan qo'shimcha HOST_PASS so'raladi.
