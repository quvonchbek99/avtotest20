# avtotest20

YHQ 2026 avtotest kursi (`kurs/`) va jonli onlayn dars xonasi (`dars/`) — alohida loyiha, alohida hisoblar.

- Sayt: https://quvonchbek99.github.io/avtotest20/
- Hisoblar: alohida Firebase loyihasi (`sozlama.js` → `hisob.js`). Login + parol; kuvonch.uz hisobi bu yerda ishlamaydi.
- Kurs ma'lumotlari (qoidalar, belgilar, savollar bazasi) texnikum1son.uz dan olinadi — u yerda yangilansa, kurs ham yangilanadi.

## Birinchi sozlash
1. Firebase konsol → yangi loyiha → **Authentication** → Email/Password yoqiladi.
2. **Firestore Database** yaratiladi → **Rules** ga `firestore.rules` matni qo'yiladi → Publish.
3. Project settings → Web ilova → `firebaseConfig` → `sozlama.js` ga yoziladi.
4. Authentication → Settings → Authorized domains: `quvonchbek99.github.io`, `texnikum1son.uz`.
5. Administrator: saytda o'z hisobingizni oching, Firestore'da `admins` to'plamiga hujjat qo'shing — hujjat ID si sizning UID (Authentication → Users). Keyin `admin.html` da o'qituvchilarni tasdiqlaysiz.

## Dars xonasini yig'ish
`tools/dars/src/` dagi manba o'zgartiriladi, keyin:
`cd tools/dars && npm i --no-save peerjs jszip@3.10.1 lucide-static && python3 build.py` → `dars/index.html`.
200 kishilik rejim uchun: `tools/dars/SOZLASH.md`.
