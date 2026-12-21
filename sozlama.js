/* avtotest20 — Firebase sozlamasi (avtotest20-8f339). Bu ochiq veb sozlama, maxfiy kalit emas: kirish huquqlarini firestore.rules boshqaradi. */
window.AT20_FIREBASE = window.AT20_FIREBASE || {
  apiKey: "AIzaSyCwVJilRRuv2oYFGP-wFQNpSOy8392iEhw",
  authDomain: "avtotest20-8f339.firebaseapp.com",
  projectId: "avtotest20-8f339",
  storageBucket: "avtotest20-8f339.firebasestorage.app",
  messagingSenderId: "514657050518",
  appId: "1:514657050518:web:060b40c999ac96671147b7"
};
/* Telegram orqali kirish: tools/tg-kirish/worker.js Cloudflare'ga joylangach, uning manzilini api ga yozing. Bo'sh bo'lsa, Telegram tugmasi ko'rinmaydi. */
window.AT20_TG = window.AT20_TG || { api: 'https://avtotest20-tg.quvonchmash12.workers.dev', bot: 'avtotest20uz_bot', link: false /* true — worker yangilangach: Telegram'ni mavjud hisobga bogʻlash */ };
/* ❤️ Qoʻllab-quvvatlash (donat). Faqat shu yerni toʻldiring — sahifa oʻzi yangilanadi.
   Boʻsh qolgan qator saytda koʻrinmaydi. Karta raqamini boʻsh joy bilan yozing: "8600 1234 5678 9012". */
window.AT20_DONAT = window.AT20_DONAT || {
  click: '',   /* Click toʻlov havolasi, masalan: https://my.click.uz/services/pay?... yoki https://indoor.click.uz/... */
  payme: '',   /* Payme havolasi, masalan: https://payme.uz/... */
  kartalar: [  /* { tur: 'Uzcard' | 'Humo' | 'Visa' | 'Mastercard', raqam: '', egasi: '' } */
    { tur: 'Uzcard', raqam: '', egasi: '' },
    { tur: 'Humo', raqam: '', egasi: '' },
    { tur: 'Visa', raqam: '', egasi: '' }
  ],
  izoh: 'Kurs hamma uchun bepul. Xohlasangiz, istalgan miqdorda qoʻllab-quvvatlashingiz mumkin — yangi videolar va testlar shu hisobdan tayyorlanadi.'
};
/* 📣 Ijtimoiy tarmoqlar. Boʻsh qolgani koʻrinmaydi. */
window.AT20_IJTIMOIY = window.AT20_IJTIMOIY || {
  telegram: '',            /* shaxsiy Telegram, masalan: https://t.me/username */
  kanal: '',               /* Telegram kanal, masalan: https://t.me/avtotest20 */
  bot: 'https://t.me/avtotest20uz_bot',
  instagram: '',
  youtube: '',
  tiktok: ''
};
