/* avtotest20 — 2–31-mavzular uchun eslab qolish qo'shimchalari. Kitob matni o'zgarmaydi.
   kartalar: [savol, javob, yo'l-yo'riq]; bandlar: band raqami -> qisqa sarlavha; guruhlar: yo'l xaritasi bo'limlari */
window.YODLA = window.YODLA || {};
var Y_ = window.YODLA;

Y_.haydovchi = {
  goya: [
    ['📄', 'HUJJATLAR yoningizda', 'Guvohnoma, roʻyxatdan oʻtkazish guvohnomasi, sugʻurta polisi. ID-karta yoki biometrik pasport boʻlsa, qolganini inspektor planshetda tekshiradi.'],
    ['🪪', 'TOIFA — transportga mos', 'A1, A, B, C, D va tirkamali BE, CE, DE. Guvohnomangiz qaysi toifada boʻlsa, faqat shuni boshqarasiz.'],
    ['🔒', 'KAMAR va SHLEM', 'Haydovchi va old oʻrindiq yoʻlovchisi kamar taqadi. Mototsikl, moped, skuterda — shlemni kiyib, qadab oladi.'],
    ['🚫', 'MAST, TELEFON, NOSOZ — taqiq', 'Mast yoki charchab boshqarish, telefonni qoʻlda ushlash, tormoz yoki rul nosoz mashinada yurish taqiqlanadi.'],
    ['🛴', 'Samokat — 14 yoshdan', 'Individual vosita: trotuarda 10 km/soatgacha, yoʻl chetida 20 km/soatgacha, piyodalar har doim ustun.'],
    ['🚑', 'YTH: TOʻXTA — YORDAM BER — XABAR QIL', 'Toʻxtash, avariya ishorasi va belgisi, jarohatlanganga yordam, IIOga xabar, guvohlarni yozib olish.']
  ],
  bandlar: { '7': 'Yoningizdagi hujjatlar', '8': 'Haydovchilik toifalari', '9': 'Xavfsizlik kamari va motoshlem', '10': 'Xorijiy haydovchilar', '11': 'Haydovchining majburiyatlari', '12': 'Haydovchiga taqiqlanadi', '12^{1}': 'Individual vositalar: taqiqlar', '12^{2}': 'Individual vositalar: qanday yuriladi', '12^{3}': 'Piyodalar bilan birga yurganda', '13': 'YTH boʻlganda nima qilinadi', '14': 'Xabarnoma bilan rasmiylashtirish' },
  guruhlar: [
    { ico: '📄', n: 'Hujjatlar va toifalar', b: ['7', '8', '10'] },
    { ico: '🔒', n: 'Kamar va shlem', b: ['9'] },
    { ico: '✅', n: 'Majburiyatlar va taqiqlar', b: ['11', '12'] },
    { ico: '🛴', n: 'Individual harakatlanish vositalari', b: ['12^{1}', '12^{2}', '12^{3}'] },
    { ico: '🚑', n: 'Yoʻl-transport hodisasi', b: ['13', '14'] }
  ],
  raqamlar: {
    eslatma: 'Toifani uchta raqam hal qiladi: 3 500 kg, 8 oʻrindiq va tirkama uchun 750 kg.',
    zina: [
      ['🛵', 'A1', 'moped, skuter, kichik mototransport', 'A1'],
      ['🏍️', 'A', 'mototsikl, elektromototsikl', 'A'],
      ['🚗', 'B', '≤ 3 500 kg va ≤ 8 oʻrindiq', 'B'],
      ['🚚', 'C', '3 500 kg dan ogʻir', 'C'],
      ['🚌', 'D', 'haydovchidan tashqari 8 tadan koʻp oʻrindiq', 'D'],
      ['🔗', 'BE · CE · DE', 'tirkama 750 kg dan ogʻir; DE — boʻgʻimli avtobus ham', 'E']
    ],
    boshqa: [
      ['12 yosh', 'Orqa oʻrindiqdagi bola', '12 yoshgacha boʻlsa, kamar taqmasligi mumkin (159-band boʻyicha)'],
      ['14 yosh', 'Individual vosita', '14 yoshdan kichiklarga yoʻlda boshqarish taqiqlanadi'],
      ['10 km/soat', 'Trotuar va yoʻlkalarda', 'individual vosita tezligi'],
      ['20 km/soat', 'Yoʻlning oʻng chetida', 'trotuar boʻlmaganda individual vosita tezligi'],
      ['0,5 m', 'Yuk chiqib turishi', 'individual vositada 0,5 m dan ortiq chiqadigan yuk taqiqlanadi']
    ]
  },
  juftlar: [
    ['B toifa', 'C toifa', '3 500 kg gacha — B, undan ogʻir — C.'],
    ['B toifa', 'D toifa', 'Haydovchidan tashqari 8 tagacha oʻrindiq — B, 8 tadan koʻp — D.'],
    ['tirkama 750 kg gacha', 'tirkama 750 kg dan ogʻir', '750 kg gacha tirkamaga oddiy toifa (B, C, D) yetadi; ogʻirroq tirkamaga BE, CE, DE kerak.'],
    ['telefon qoʻlda', 'quloqchin orqali', 'Qoʻlda ushlab gaplashish taqiqlanadi; quloqchin yoki qoʻlsiz qurilma bilan mumkin.'],
    ['trotuarda 10 km/soat', 'yoʻl chetida 20 km/soat', 'Samokat trotuar va yoʻlkalarda 10 gacha, ular boʻlmasa yoʻlning oʻng chetida 20 gacha.']
  ],
  kartalar: [
    ['Mototsikl uchun qaysi toifa kerak?', 'A', 'A — mototsikl va elektromototsikl; A1 — moped, skuter, kichik mototransport.'],
    ['Moped va skuter uchun qaysi toifa kerak?', 'A1', 'A1 — moped, skuter va kichik hajmdagi mototransport.'],
    ['Ruxsat etilgan toʻliq vazni 3 500 kg dan ortiq avtomobil — qaysi toifa?', 'C', 'B — 3 500 kg gacha, C — undan ogʻir.'],
    ['Haydovchidan tashqari 8 tadan koʻp oʻrindiqli avtobus — qaysi toifa?', 'D', 'D — yoʻlovchi tashish, 8 tadan koʻp oʻrindiq.'],
    ['Boʻgʻimli avtobus uchun qaysi toifa kerak?', 'DE', 'DE — 750 kg dan ogʻir tirkamali D toifa va boʻgʻimli avtobuslar.'],
    ['Kim xavfsizlik kamarini taqmasligi mumkin?', 'Orqadagi 12 yoshgacha bola, homilador, instruktor, maxsus xizmat mashinasidagilar', '9-band: shular va kasalligi tibbiy maʼlumotnoma bilan tasdiqlangan bemorlar.'],
    ['Boshqarayotganda telefondan qanday foydalanish mumkin?', 'Faqat quloqchin yoki qoʻlsiz qurilma orqali', '12-band: telefonni qoʻlda ushlab gaplashish taqiqlanadi.'],
    ['Qaysi nosozlikda mashina boshqarish taqiqlanadi?', 'Tormoz, rul yoki ulagich nosoz; qorongʻida faralar, yomgʻirda oyna tozalagich ishlamasa', '12-band.'],
    ['Qorongʻida majburiy toʻxtab, yoʻlga chiqishdan oldin nima kiyiladi?', 'Nur qaytargichli maxsus jilet', '11-band «e».'],
    ['Individual vositani (samokat) necha yoshdan yoʻlda boshqarish mumkin?', '14 yoshdan', '12¹-band: dahalar, bogʻlar, yopiq hududlarda bundan kichiklar ham mumkin.'],
    ['Individual vosita trotuarda qancha tezlikda yuradi?', '10 km/soatdan oshmay', 'Trotuar boʻlmasa — yoʻlning oʻng chetida 20 km/soatgacha.'],
    ['Samokat va piyoda birga harakatlansa, kim ustun?', 'Har doim piyoda', '12³-band.'],
    ['YTH boʻlganda birinchi nima qilinadi?', 'Toʻxtash, avariya ishorasini yoqish va belgini qoʻyish', '13-band; keyin yordam berish va IIOga xabar qilish.'],
    ['Jarohatlanganni kasalxonaga olib borgan haydovchi keyin nima qiladi?', 'Hodisa joyiga qaytib keladi', '13-band.'],
    ['Qachon YTH haqida IIOga xabar bermaslik mumkin?', 'Sugʻurta boʻyicha xabarnoma tuzilganda', '14-band.'],
    ['Haydovchi kimga transportini berishi shart?', 'Kechiktirib boʻlmaydigan xizmatdagi xavfsizlik xodimlariga va shoshilinch tibbiy yordam uchun', '11-band «z»; diplomatik mashinalar bundan mustasno.']
  ],
  hikoya: 'ALI ertalab B TOIFADAGI guvohnomasini oldi — ID-KARTASI bor, shuning uchun qolgan hujjatlarni inspektor PLANSHETDA tekshirdi. KAMARNI taqdi, yonidagi doʻstiga ham taqtirdi. Telefon jiringladi — QULOQCHIN orqali javob berdi. Yoʻlda SAMOKATDAGI 13 yoshli bolani koʻrdi: unga yoʻlda mumkin emas, 14 YOSHDAN. Oldinda ikki mashina urildi: haydovchilar TOʻXTADI, AVARIYA ISHORASINI yoqib, BELGINI qoʻydi, jarohatlanganga YORDAM berib, IIOGA qoʻngʻiroq qilishdi.',
  tushuntir: ['B, C va D toifalarining farqini', 'Kim kamar taqmasligi mumkinligini', 'YTH boʻlganda nima qilish kerakligini (4 qadam)']
};

Y_.piyoda = {
  goya: [
    ['🚶', 'Piyoda — TROTUARDAN', 'Trotuar, piyodalar yoʻlkasi, ular boʻlmasa yoʻl yoqasi. Qatnov qismi chetida yursa — mashinalarga QARSHI yoʻnalishda.'],
    ['🚸', 'Yoʻlni — OʻTISH JOYIDAN', 'Piyodalar oʻtish joyi, yer osti yoki usti oʻtish joyi; ular boʻlmasa chorrahada; koʻrinmasa — toʻgʻri burchak ostida.'],
    ['🚌', 'Avtobus ORQADAN, tramvay OLDDAN', 'Toʻxtab turgan avtobus va trolleybusni orqa tomondan, tramvayni oldi tomondan aylanib oʻtiladi.'],
    ['📵', 'Yoʻlda TELEFON — taqiq', 'Qatnov qismi va oʻtish joyida telefon, video, musiqa, kitob — eʼtiborni chalgʻitadigan hamma narsa taqiqlanadi.'],
    ['🚨', 'Mayoqchali mashina — YOʻL BERING', 'Koʻk yoki qizil mayoqcha va tovush yoqilgan mashina yaqinlashsa, yoʻlga chiqmang, chiqqan boʻlsangiz boʻshating.'],
    ['🧳', 'Yoʻlovchi — faqat TOʻLIQ TOʻXTAGANDA', 'Trotuar tomondan chiqib-tushiladi; harakatda eshik ochish, haydovchini chalgʻitish, qoʻldan boshqa tana qismini chiqarish taqiqlanadi.']
  ],
  bandlar: { '15': 'Piyoda qayerdan yuradi', '16': 'Piyodalar jamlanmasi va bolalar guruhi', '17': 'Yoʻlni qayerdan kesib oʻtish', '18': 'Svetofor va tartibga soluvchiga amal qilish', '19': 'Tartibga solinmagan oʻtish joyida', '20': 'Yoʻl oʻrtasida toʻxtamaslik', '21': 'Maxsus mashinaga yoʻl berish', '22': 'Bekatda kutish', '23': 'Yoʻlovchi qanday chiqib-tushadi', '24': 'Yoʻlovchiga taqiqlanadi' },
  guruhlar: [
    { ico: '🚶', n: 'Piyoda qayerdan yuradi', b: ['15', '16'] },
    { ico: '🚸', n: 'Yoʻlni kesib oʻtish', b: ['17', '18', '19', '20', '21'] },
    { ico: '🚏', n: 'Bekat va yoʻlovchilar', b: ['22', '23', '24'] }
  ],
  raqamlar: { boshqa: [
    ['4 kishi', 'Piyodalar jamlanmasi', 'qatnov qismida bir qatorda 4 kishidan koʻp emas, faqat oʻng tomondan'],
    ['90°', 'Oʻtish joyi boʻlmasa', 'yoʻlni toʻgʻri burchak ostida, ikki tomon yaxshi koʻrinadigan joydan kesib oʻtish'],
    ['Oq / qizil', 'Jamlanma kuzatuvchilari', 'kunduzi qizil bayroqcha; qorongʻida oldinda oq, orqada qizil chiroq']
  ] },
  juftlar: [
    ['piyoda yoʻl chetida', 'velosipedni yetaklagan', 'Oddiy piyoda — mashinalarga QARSHI yuradi. Velosiped, moped, aravacha yetaklagan — mashinalar BILAN bir yoʻnalishda.'],
    ['avtobus, trolleybus', 'tramvay', 'Avtobus va trolleybus — ORQASIDAN, tramvay — OLDIDAN aylanib oʻtiladi.'],
    ['koʻk yoki qizil mayoqcha', 'sariq mayoqcha', 'Koʻk yoki qizil (tovush bilan) — imtiyoz, yoʻl beriladi. Sariq yoki zargʻaldoq — faqat ogohlantiradi, imtiyoz bermaydi.']
  ],
  kartalar: [
    ['Trotuar boʻlmasa, piyoda qayerdan yuradi?', 'Yoʻl yoqasidan', 'Yoʻl yoqasi ham boʻlmasa — velosiped yoʻlkasi yoki qatnov qismi chetidan bir qator boʻlib.'],
    ['Qatnov qismi chetida piyoda qaysi yoʻnalishda yuradi?', 'Mashinalarga qarama-qarshi', 'Velosiped yoki aravacha yetaklagan — mashinalar bilan bir yoʻnalishda.'],
    ['Piyodalar jamlanmasi qatnov qismida bir qatorda necha kishigacha yuradi?', '4 kishigacha', '16-band: faqat oʻng tomondan, mashinalar yoʻnalishi boʻylab.'],
    ['Bolalar guruhini qachon olib yurish mumkin?', 'Faqat kunduzi, katta yoshdagilar kuzatuvida', 'Trotuardan; trotuar boʻlmasa — yoʻl yoqasidan.'],
    ['Oʻtish joyi koʻrinmasa, yoʻlni qanday kesib oʻtiladi?', 'Toʻgʻri burchak ostida, ikki tomoni koʻrinadigan joydan', '17-band: ajratuvchi mintaqa va toʻsiq boʻlmagan yoʻlda.'],
    ['Piyodalar svetofori boʻlmasa, piyoda nimaga amal qiladi?', 'Transport svetoforiga', '18-band: avval tartibga soluvchi, keyin piyodalar svetofori.'],
    ['Toʻxtab turgan avtobusni qaysi tomondan aylanib oʻtiladi?', 'Orqa tomondan', 'Tramvay esa oldi tomondan.'],
    ['Oʻtishga ulgurmagan piyoda qayerda toʻxtaydi?', 'Xavfsizlik orolchasida yoki qarama-qarshi oqimlarni ajratuvchi chiziqda', '20-band.'],
    ['Yoʻldan oʻtayotganda telefondan foydalanish mumkinmi?', 'Yoʻq, taqiqlanadi', '19-band: video, musiqa, kitob ham taqiqlanadi.'],
    ['Bekatda transportni qayerda kutiladi?', 'Baland kutish maydonchasida, u boʻlmasa trotuar yoki yoʻl yoqasida', '22-band.'],
    ['Yoʻlovchi qaysi tomondan chiqib-tushadi?', 'Trotuar yoki yoʻl yoqasi tomondan, toʻliq toʻxtagandan keyin', '23-band.'],
    ['Bortli yuk mashinasida yoʻlovchiga nima taqiqlanadi?', 'Tik turish va bort ustida oʻtirish', '24-band.']
  ],
  hikoya: 'MALIKA TROTUARDAN maktabga ketdi. Trotuar tugadi — YOʻL YOQASIGA oʻtdi, mashinalarga QARSHI yurdi. Akasi VELOSIPEDINI YETAKLAB, mashinalar BILAN bir yoʻnalishda yurdi. PIYODALAR OʻTISH JOYIDA TELEFONNI cho‘ntagiga soldi. Avtobusdan tushib, uni ORQASIDAN aylanib oʻtdi, tramvayni esa OLDIDAN. Yoʻl oʻrtasida svetofor qizil boʻldi — XAVFSIZLIK OROLCHASIDA kutdi. Sirena chalib TEZ YORDAM kelyapti — u yoʻlga chiqmadi.',
  tushuntir: ['Piyoda yoʻl chetida qaysi yoʻnalishda yurishini', 'Avtobus va tramvayni qaysi tomondan aylanib oʻtishni', 'Yoʻlovchiga nima taqiqlanganini']
};

Y_.maxsus = {
  goya: [
    ['🚨', 'KOʻK yoki QIZIL mayoqcha + TOVUSH = imtiyoz', 'Tezkor va maxsus xizmat mashinasi imtiyozga ega boʻlishi uchun mayoqcha va tovushli ishora birga yoqilgan boʻlishi shart.'],
    ['↪️', 'Ularga YOʻL BERING', 'Ularga va ular kuzatib kelayotgan (yaqin chiroqli) mashinalarga yoʻl beriladi; ularni quvib oʻtish taqiqlanadi.'],
    ['🛑', 'Toʻxtab turgan mayoqchali mashina', 'Yaqinlashganda tezlikni darhol toʻxtay oladigan darajada kamaytiring.'],
    ['👮', 'Faqat TARTIBGA SOLUVCHI — hammaga', 'Maxsus mashina koʻp qoidadan chetga chiqishi mumkin, lekin tartibga soluvchining ishorasiga amal qiladi.'],
    ['🟡', 'SARIQ mayoqcha — faqat OGOHLANTIRADI', 'Zargʻaldoq yoki sariq mayoqcha imtiyoz bermaydi: yoʻl taʼmiri, katta yuk, xavfli yuk, velosipedchilar jamlanmasi.']
  ],
  bandlar: { '25': 'Maxsus mashinaning imtiyozi', '26': 'Ularga yoʻl berish', '27': 'Toʻxtab turgan maxsus mashina', '28': 'Sariq mayoqcha qachon yoqiladi', '29': 'Sariq mayoqchali mashinaga nima ruxsat' },
  guruhlar: [
    { ico: '🚨', n: 'Koʻk va qizil mayoqcha', b: ['25', '26', '27'] },
    { ico: '🟡', n: 'Sariq va zargʻaldoq mayoqcha', b: ['28', '29'] }
  ],
  juftlar: [
    ['koʻk yoki qizil mayoqcha', 'sariq mayoqcha', 'Koʻk yoki qizil + tovush — imtiyoz, ularga yoʻl beriladi. Sariq yoki zargʻaldoq — imtiyoz bermaydi, faqat xavf haqida ogohlantiradi.'],
    ['mayoqcha yolgʻiz', 'mayoqcha + tovush', 'Imtiyoz uchun IKKALASI birga yoqilgan boʻlishi shart.']
  ],
  kartalar: [
    ['Maxsus mashina imtiyozga ega boʻlishi uchun nima yoqilgan boʻlishi shart?', 'Koʻk yoki qizil mayoqcha va maxsus tovushli ishora', '25-band: faqat mayoqchaning oʻzi yetmaydi.'],
    ['Maxsus mashina qaysi ishoraga baribir amal qiladi?', 'Tartibga soluvchining ishorasiga', '25-band: 7-bob talablaridan chetga chiqishi mumkin, tartibga soluvchidan tashqari.'],
    ['Maxsus mashina kuzatib kelayotgan mashinalarda nima yoqilgan boʻladi?', 'Yaqinni yorituvchi faralar', '25-band; ular ham imtiyozdan foydalanadi.'],
    ['Mayoqcha va tovush yoqilgan maxsus mashinani quvib oʻtish mumkinmi?', 'Yoʻq, taqiqlanadi', '26-band.'],
    ['Mayoqchasi yoqilgan holda toʻxtab turgan maxsus mashinaga yaqinlashganda nima qilinadi?', 'Tezlikni darhol toʻxtay oladigan darajada kamaytirish', '27-band.'],
    ['Sariq mayoqcha imtiyoz beradimi?', 'Yoʻq, faqat ogohlantiradi', '28-band.'],
    ['Sariq mayoqcha qachon yoqiladi?', 'Yoʻl taʼmiri, katta yoki xavfli yuk, nosoz mashinani tashishda', '28-band: velosipedchilar jamlanmasini kuzatishda ham.']
  ],
  hikoya: 'Chorrahada SIRENA eshitildi: KOʻK va QIZIL mayoqchali TEZ YORDAM keldi — hamma YOʻL BERDI, uni hech kim QUVIB OʻTMADI. Ortidan YAQIN CHIROQLARINI yoqqan mashina kelardi — unga ham yoʻl berildi. Biroz narida SARIQ mayoqchali yoʻl taʼmirlash mashinasi turardi — u faqat OGOHLANTIRADI, imtiyozi yoʻq. Chorrahadagi TARTIBGA SOLUVCHI qoʻl koʻtardi — tez yordam ham uning ishorasiga amal qildi.',
  tushuntir: ['Imtiyoz uchun nima yoqilishi shartligini', 'Koʻk va sariq mayoqchaning farqini']
};

Y_.svetofor = {
  goya: [
    ['🟢', 'YASHIL — mumkin, MILTILLOVCHI yashil — tez oʻchadi', 'Miltillovchi yashil ham ruxsat beradi, lekin koʻp oʻtmay taqiqlovchi ishora yonadi.'],
    ['🟡', 'SARIQ — taqiq (toʻxtay olmasangiz — davom)', 'Keskin tormozsiz toʻxtay olmaydigan haydovchi davom etadi (42-band). Miltillovchi sariq — ehtiyot boʻlib yuring, chorraha tartibga solinmagan.'],
    ['🔴', 'QIZIL va QIZIL+SARIQ — taqiq', 'Qizil+sariq birga — hali taqiq, lekin tez orada yashil yonadi.'],
    ['➡️', 'Yoʻnaltirgich — faqat oʻz yoʻnalishiga', 'Chapga yoʻnaltirgich qayrilib olishga ham ruxsat beradi (belgi taqiqlamasa). Qoʻshimcha tarmoq oʻchiq — shu tomonga yurish taqiq.'],
    ['👮', 'TARTIBGA SOLUVCHI hammadan ustun', 'Uning ishorasi svetofor, belgi va chiziqlardan ustun. Svetofor esa imtiyoz belgilaridan ustun.'],
    ['🙌', 'Qoʻl yon tomonga — yon tomonlar yuradi', 'Yonidan — toʻgʻriga va oʻngga (tramvay — toʻgʻriga), oldi va orqasidan — taqiq. Qoʻl yuqorida — hamma toʻxtaydi.']
  ],
  bandlar: { '30': 'Svetofor turlari va ranglari', '31': 'Doirasimon ishoralar maʼnosi', '32': 'Yoʻnaltirgichli ishoralar', '33': 'Yashil ishoradagi yoʻnaltirgich shakli', '34': 'Piyoda va velosiped svetofori', '35': 'Reversiv svetofor', '36': 'Tramvay uchun «T» svetofor', '37': 'Temir yoʻl kesishmasidagi svetofor', '38': 'Tartibga soluvchining ishoralari', '39': 'Toʻxtash talabi', '40': 'Hushtak', '41': 'Taqiqlovchi ishorada qayerda toʻxtash', '42': 'Sariqda toʻxtay olmasangiz', '43': 'Kimga amal qilinadi (ustunlik)' },
  guruhlar: [
    { ico: '🚦', n: 'Svetofor ishoralari', b: ['30', '31', '32', '33', '34'] },
    { ico: '🚋', n: 'Maxsus svetoforlar: reversiv, tramvay, temir yoʻl', b: ['35', '36', '37'] },
    { ico: '👮', n: 'Tartibga soluvchi', b: ['38', '39', '40'] },
    { ico: '🛑', n: 'Qayerda toʻxtash va kimga amal qilish', b: ['41', '42', '43'] }
  ],
  juftlar: [
    ['miltillovchi yashil', 'miltillovchi sariq', 'Miltillovchi yashil — yurish mumkin, tez orada taqiq yonadi. Miltillovchi sariq — ehtiyot boʻlib yuring, chorraha tartibga solinmagan.'],
    ['qizil + sariq', 'sariq', 'Ikkalasi ham taqiqlaydi. Qizil+sariq — tez orada YASHIL yonadi; yolgʻiz sariq — tez orada QIZIL yonadi.'],
    ['qoʻl yon tomonga', 'qoʻl yuqorida', 'Yon tomonga — yon tomonlar yuradi, old va orqa toʻxtaydi. Yuqorida — HAMMA toʻxtaydi.'],
    ['tartibga soluvchi', 'svetofor', 'Zid boʻlsa — TARTIBGA SOLUVCHIGA amal qilinadi. Svetofor va imtiyoz belgisi zid boʻlsa — SVETOFORGA.'],
    ['reversiv svetofor oʻchiq', 'qoʻshimcha tarmoq oʻchiq', 'Ikkalasida ham shu tasmaga yoki yoʻnalishga harakat TAQIQLANADI.']
  ],
  kartalar: [
    ['Miltillovchi yashil nimani bildiradi?', 'Yurish mumkin, tez orada taqiqlovchi ishora yonadi', '31-band.'],
    ['Miltillovchi sariq nimani bildiradi?', 'Ehtiyot boʻlib yurish mumkin — chorraha tartibga solinmagan', '31-band: xavf haqida ogohlantiradi.'],
    ['Qizil va sariq birga yonsa?', 'Harakat taqiqlanadi, tez orada yashil yonadi', '31-band.'],
    ['Sariq yondi, lekin keskin tormozsiz toʻxtay olmaysiz. Nima qilasiz?', 'Harakatni davom ettirasiz', '42-band.'],
    ['Chapga yoʻnaltirgich yonsa, qayrilib olish mumkinmi?', 'Ha, belgi taqiqlamagan boʻlsa', '32-band.'],
    ['Qoʻshimcha tarmoqdagi ishora oʻchiq boʻlsa?', 'Shu yoʻnalishda harakat taqiqlanadi', '32-band.'],
    ['Piyoda tasvirli svetofor kimga taʼsir qiladi?', 'Faqat piyodalarga', '34-band; velosiped tasviri — velosipedchi va samokatchilarga.'],
    ['Reversiv svetoforning X-simon qizil ishorasi nimani bildiradi?', 'Shu tasmada harakat taqiqlanadi', '35-band; pastga yashil strelka — ruxsat.'],
    ['Temir yoʻl kesishmasida miltillovchi oq ishora nimani bildiradi?', 'Harakatlanish mumkin', '37-band.'],
    ['Tartibga soluvchi qoʻllarini yon tomonga uzatdi. Uning chap yonidan relssiz transport qayerga yuradi?', 'Toʻgʻriga va oʻngga', '38-band: tramvay — faqat toʻgʻriga; old va orqasidan — taqiq.'],
    ['Tartibga soluvchi oʻng qoʻlini oldinga uzatdi. Uning old tomonidan kelayotgan mashina qayerga yuradi?', 'Faqat oʻngga', '38-band.'],
    ['Tartibga soluvchi oʻng qoʻlini oldinga uzatdi. Piyodalar qayerdan oʻtadi?', 'Uning orqa tomonidan', '38-band.'],
    ['Tartibga soluvchi qoʻlini yuqoriga koʻtardi. Bu nima?', 'Hamma yoʻnalishda harakat taqiqlanadi', '38-band; toʻxtay olmaganlar 42-band boʻyicha davom etadi.'],
    ['Toʻxtash chizigʻi boʻlsa, qizil ishorada qayerda toʻxtaladi?', 'Toʻxtash chizigʻi oldida (mashina burni chiziqdan chiqmaydi)', '41-band.'],
    ['Tartibga soluvchi ishorasi svetoforga zid boʻlsa, kimga amal qilinadi?', 'Tartibga soluvchiga', '43-band.'],
    ['Svetofor va imtiyoz belgisi zid boʻlsa?', 'Svetoforga amal qilinadi', '43-band.']
  ],
  hikoya: 'ALI chorrahaga yaqinlashdi: YASHIL MILTILLADI — tezlikni oshirmadi, chunki tez orada taqiq yonadi. SARIQ yondi, u TOʻXTASH CHIZIGʻI oldida bemalol toʻxtadi. Qarshi tomonda QIZIL+SARIQ yondi — u yerda hozir YASHIL yonadi. Ertasiga svetofor buzilgan edi, chorrahada TARTIBGA SOLUVCHI turardi: QOʻLLARI YON TOMONGA — Ali uning YONIDA edi, TOʻGʻRIGA yurdi. Keyin tartibga soluvchi QOʻLINI YUQORIGA koʻtardi — HAMMA toʻxtadi.',
  tushuntir: ['Svetoforning 4 xil yonishi (yashil, sariq, qizil, qizil+sariq) nimani bildirishini', 'Tartibga soluvchining 3 ta asosiy holatini', 'Kim kimdan ustunligini: tartibga soluvchi → svetofor → belgi']
};

Y_.ishora = {
  goya: [
    ['↔️', 'MANYOVRDAN OLDIN — ishora', 'Harakatni boshlash, qayta tizilish, burilish, qayrilib olish va toʻxtashdan oldin burilish chirogʻi yoki qoʻl ishorasi beriladi.'],
    ['✋', 'QOʻL ISHORASI', 'Chapga: chap qoʻl yonga YOKI oʻng qoʻl tirsakdan yuqoriga. Oʻngga: oʻng qoʻl yonga YOKI chap qoʻl tirsakdan yuqoriga. Toʻxtash: qoʻl yuqoriga.'],
    ['⚠️', 'Ishora — HUQUQ bermaydi', 'Ishora bergan haydovchi oldin oʻtish huquqini olmaydi va ehtiyot choralaridan ozod boʻlmaydi.'],
    ['📯', 'SIGNAL faqat 2 holatda', 'Aholi punktidan tashqarida quvib oʻtishni ogohlantirish va YTHning oldini olish uchun. Boshqa paytda taqiqlanadi.'],
    ['🔶', 'AVARIYA ISHORASI — hamma chiroq birga', 'YTH, majburiy toʻxtash (toʻxtash taqiqlangan joyda), koʻz qamashganda, shatakdagi mashinada, bolalar chiqib-tushayotganda.'],
    ['🔺', 'AVARIYA BELGISI: 15 m / 30 m', 'Aholi punktida mashinadan kamida 15 m, tashqarida kamida 30 m uzoqlikda qoʻyiladi.']
  ],
  bandlar: { '44': 'Ogohlantiruvchi ishoralar roʻyxati', '45': 'Qachon ishora beriladi va qoʻl ishoralari', '46': 'Ishora qachon beriladi va toʻxtatiladi', '47': 'Ishoradan oldin orqaga qarash', '48': 'Tovushli signal qachon mumkin', '49': 'Faralarni yoqib-oʻchirish', '50': 'Avariya ishorasi qachon yoqiladi', '51': 'Avariya sababli toʻxtash belgisi', '52': 'Shatakdagi mashinada belgi' },
  guruhlar: [
    { ico: '↔️', n: 'Ogohlantiruvchi ishoralar', b: ['44', '45', '46', '47'] },
    { ico: '📯', n: 'Tovush va faralar', b: ['48', '49'] },
    { ico: '🔶', n: 'Avariya ishorasi va belgisi', b: ['50', '51', '52'] }
  ],
  raqamlar: { boshqa: [
    ['15 m', 'Aholi punktida', 'avariya sababli toʻxtash belgisi mashinadan kamida 15 metrda'],
    ['30 m', 'Aholi punktidan tashqarida', 'belgi mashinadan kamida 30 metrda'],
    ['2 holat', 'Tovushli signal', 'tashqarida quvib oʻtishni ogohlantirish va YTHning oldini olish']
  ] },
  juftlar: [
    ['chapga qoʻl ishorasi', 'oʻngga qoʻl ishorasi', 'Chapga: CHAP qoʻl yonga yoki OʻNG qoʻl tirsakdan tepaga. Oʻngga: OʻNG qoʻl yonga yoki CHAP qoʻl tirsakdan tepaga.'],
    ['15 metr', '30 metr', 'Aholi punktida — 15 m, aholi punktidan tashqarida — 30 m (kamida).'],
    ['ogohlantiruvchi ishora', 'oldin oʻtish huquqi', 'Ishora berish yoʻl berish majburiyatidan ozod qilmaydi.']
  ],
  kartalar: [
    ['Chapga burilishni qoʻl bilan qanday koʻrsatiladi?', 'Chap qoʻl yonga yoki oʻng qoʻl tirsakdan bukilib yuqoriga', '45-band.'],
    ['Oʻngga burilishni qoʻl bilan qanday koʻrsatiladi?', 'Oʻng qoʻl yonga yoki chap qoʻl tirsakdan bukilib yuqoriga', '45-band.'],
    ['Toʻxtash ishorasi qoʻl bilan qanday beriladi?', 'Chap yoki oʻng qoʻl yuqoriga koʻtariladi', '45-band.'],
    ['Burilish ishorasi qachon toʻxtatiladi?', 'Manyovr tugashi bilan darhol', '46-band; qoʻl ishorasini manyovr oldidan tugatish mumkin.'],
    ['Ishora bergan haydovchi oldin oʻtish huquqini oladimi?', 'Yoʻq', '46-band.'],
    ['Tovushli signal qachon mumkin?', 'Aholi punktidan tashqarida quvib oʻtishni ogohlantirish va YTHning oldini olish uchun', '48-band.'],
    ['Signal oʻrniga quvib oʻtishni nima bilan ogohlantirish mumkin?', 'Faralarni yoqib-oʻchirish bilan', '49-band.'],
    ['Avariya ishorasi nima?', 'Hamma burilish chiroqlarining birga miltillashi', '50-band.'],
    ['Faralar koʻzni qamashtirganda nima yoqiladi?', 'Avariya ishorasi', '50-band.'],
    ['Shatakka olinganda avariya ishorasi qaysi mashinada yoqiladi?', 'Shatakka olingan mashinada', '50-band; ishlamasa — orqasiga avariya belgisi (52-band).'],
    ['Aholi punktida avariya belgisi mashinadan qancha uzoqda qoʻyiladi?', 'Kamida 15 metr', '51-band; tashqarida — kamida 30 metr.'],
    ['«Bolalarni tashish» belgili avtobusda qachon avariya ishorasi yoqiladi?', 'Bolalar chiqayotganda va tushayotganda', '50-band.']
  ],
  hikoya: 'ALI toʻxtash joyidan chiqishdan oldin CHAP BURILISH CHIROGʻINI yoqdi va orqaga qaradi. Chirogʻi kuyib qolgan doʻsti esa CHAP QOʻLINI YONGA chiqardi. Shahardan tashqarida yuk mashinasini quvib oʻtishdan oldin FARALARINI YOQIB-OʻCHIRDI. Shahar ichida signal chalmadi — mumkin emas. Yoʻlda mashinasi buzildi: AVARIYA ISHORASINI yoqdi, shahar tashqarisida boʻlgani uchun BELGINI 30 METRGA qoʻydi.',
  tushuntir: ['Qoʻl ishoralarini (chap, oʻng, toʻxtash)', 'Signalni qachon chalish mumkinligini', 'Avariya belgisini qayerga qoʻyishni']
};

Y_.manyovr = {
  goya: [
    ['🔄', 'Manyovr — XAVF TUGʻDIRMASIN', 'Harakatni boshlash, qayta tizilish, burilish, qayrilib olish, quvib va aylanib oʻtish, toʻxtash — boshqalarga xavf tugʻdirmay bajariladi.'],
    ['🏠', 'HOVLIDAN chiqsangiz — hammaga yoʻl', 'Yondosh hududdan chiqqan haydovchi yoʻldagi piyoda va mashinalarga yoʻl beradi.'],
    ['➡️', 'Qayta tizilishda — YOʻLAKAYGA yoʻl', 'Toʻgʻri ketayotganga yoʻl beriladi. Ikkalangiz birga tizilsangiz — OʻNGDAGIGA yoʻl berasiz.'],
    ['↩️', 'Burilishdan oldin — CHETKI HOLAT', 'Oʻngga — eng oʻng chetdan, chapga va qayrilishga — eng chap chetdan. Chorrahadan chiqqanda qarshi tomonga oʻtmang.'],
    ['🚫', 'Qayrilib olish TAQIQ: 5 joy', 'Piyodalar oʻtish joyi, tunnel, koʻprik (va osti), temir yoʻl kesishmasi, koʻrinish 100 m dan kam joy.'],
    ['⏪', 'Orqaga yurish — chorrahada TAQIQ', 'Shuningdek qayrilib olish taqiqlangan joylarda ham; kerak boʻlsa boshqa odam yordamidan foydalaning.']
  ],
  bandlar: { '53': 'Manyovr xavfsiz boʻlsin', '54': 'Yondosh hududdan chiqish', '55': 'Qayta tizilishda kimga yoʻl', '56': 'Burilishdan oldin chetki holat', '57': 'Burilish trayektoriyasi', '58': 'Katta gabaritli mashina burilishi', '59': 'Chorrahadan tashqarida chapga va qayrilish', '60': 'Oʻng tomondagiga yoʻl berish', '61': 'Sekinlashish va tezlashish boʻlagi', '62': 'Qayrilib olish taqiqlangan joylar', '63': 'Orqaga harakatlanish' },
  guruhlar: [
    { ico: '🔄', n: 'Harakatni boshlash va qayta tizilish', b: ['53', '54', '55', '61'] },
    { ico: '↩️', n: 'Burilish', b: ['56', '57', '58', '59', '60'] },
    { ico: '🚫', n: 'Qayrilib olish va orqaga yurish', b: ['62', '63'] }
  ],
  raqamlar: { boshqa: [['100 m', 'Koʻrinish chegarasi', 'biror yoʻnalishda koʻrinish 100 metrdan kam boʻlsa, qayrilib olish taqiqlanadi']] },
  juftlar: [
    ['qayta tizilish (bittasi)', 'ikkalasi birga tizilsa', 'Bir oʻzingiz tizilsangiz — toʻgʻri ketayotganlarga yoʻl berasiz. Ikkalangiz birga — OʻNG TOMONDAGIGA yoʻl berasiz.'],
    ['sekinlashish boʻlagi', 'tezlashish boʻlagi', 'Burilmoqchi boʻlsangiz — sekinlashish boʻlagiga oʻtib, tezlikni FAQAT unda kamaytirasiz. Yoʻlga chiqishda — tezlashish boʻlagida tezlashib, oqimga yoʻl berib qoʻshilasiz.'],
    ['qayrilib olish taqiq', 'orqaga yurish taqiq', 'Orqaga yurish qayrilib olish taqiqlangan joylarda VA CHORRAHALARDA taqiqlanadi.']
  ],
  kartalar: [
    ['Hovlidan yoʻlga chiqayotgan haydovchi kimga yoʻl beradi?', 'Yoʻldagi piyoda va transport vositalariga', '54-band.'],
    ['Qayta tizilishda kimga yoʻl beriladi?', 'Yoʻnalishini oʻzgartirmay ketayotgan transportga', '55-band.'],
    ['Ikki mashina bir vaqtda qayta tizilsa, kim yoʻl beradi?', 'Chapdagi — oʻngdagiga yoʻl beradi', '55-band.'],
    ['Chapga burilishdan oldin qanday holat egallanadi?', 'Shu yoʻnalish uchun qatnov qismining eng chap chetki holati', '56-band.'],
    ['Oʻrtadagi tramvay izidan chapga burilish mumkinmi?', 'Ha, belgi va chiziq boshqacha koʻrsatmasa, tramvayga xalaqit bermasdan', '56-band.'],
    ['Chorrahadan tashqarida chapga burilganda kimga yoʻl beriladi?', 'Qarama-qarshi transportga va bir yoʻnalishdagi tramvayga', '59-band.'],
    ['Yoʻl tor boʻlsa, chorrahadan tashqarida qayrilib olish qayerdan mumkin?', 'Qatnov qismining oʻng chetidan (yoʻl yoqasidan)', '59-band; ikki yoʻnalishdagilarga yoʻl beriladi.'],
    ['Navbat qoidada koʻrsatilmagan boʻlsa, kimga yoʻl beriladi?', 'Oʻng tomondan yaqinlashayotganga', '60-band.'],
    ['Qayerlarda qayrilib olish taqiqlanadi?', 'Piyoda oʻtish joyi, tunnel, koʻprik va osti, temir yoʻl kesishmasi, koʻrinish 100 m dan kam joy', '62-band.'],
    ['Orqaga yurish qayerda taqiqlanadi?', 'Chorrahalarda va qayrilib olish taqiqlangan joylarda', '63-band.']
  ],
  hikoya: 'ALI HOVLIDAN chiqdi — trotuardagi piyodaga va yoʻldagi mashinaga YOʻL BERDI. Chapga QAYTA TIZILDI — yonida toʻgʻri ketayotgan mashinani oʻtkazib yubordi. CHAPGA BURILISHDAN oldin ENG CHAP qatorni egalladi. KOʻPRIK ustida adashganini bildi, lekin QAYRILMADI — koʻprikda mumkin emas. Koʻprikdan keyin, koʻrinish 100 METRDAN yaxshi joyda qayrildi. CHORRAHADA ORQAGA yurmadi.',
  tushuntir: ['Qayta tizilishda kim kimga yoʻl berishini', 'Qayrilib olish taqiqlangan 5 joyni', 'Sekinlashish boʻlagidan qanday foydalanishni']
};

Y_.joylashuv = {
  goya: [
    ['🛣️', 'Ikki tomonlama yoʻl: CHAP YARMI — qarshi yoʻnalish', 'Chiziq boʻlmasa ham chap yarmi qarama-qarshi harakat uchun hisoblanadi.'],
    ['🚫', '4+ tasmali yoʻlda qarshi tasmaga — TAQIQ', 'Tramvay yoʻli, ajratuvchi tasma, 1.1, 1.3 chiziqlar bilan ajratilgan yoʻlda ham qarshi yoʻnalishga chiqilmaydi.'],
    ['➡️', 'Shahardan tashqarida — OʻNG CHETGA yaqin', 'Oʻng tasmalar boʻsh boʻlsa, chapni egallash taqiqlanadi. Shaharda — qulay tasmadan yurish mumkin.'],
    ['🚛', 'Yuk mashinasi chap chetda — faqat burilish uchun', '3+ tasmali yoʻlda chetki chap qatorni yuk avtomobili faqat chapga burilish yoki qayrilib olish uchun egallaydi.'],
    ['🐢', '40 km/soatdan sekin — CHETKI OʻNGDA', 'Tezligi 40 km/soatdan oshmaydigan mashina faqat chetki oʻng qatorda yuradi (manyovrdan tashqari).'],
    ['↔️', 'MASOFA va ORALIQ', 'Oldingi mashina keskin tormoz bersa urilmaydigan masofa va xavfsiz yonlama oraliq saqlanadi.']
  ],
  bandlar: { '64': 'Tasmalar sonini aniqlash', '65': '4 va undan ortiq tasmali yoʻl', '66': '3 tasmali yoʻlning oʻrta qatori', '67': 'Qaysi qatorda yurish', '68': '40 km/soatdan sekin mashinalar', '69': 'Tramvay yoʻlidan harakatlanish', '70': 'Tasmalarda qatʼiy harakat', '71': 'Reversiv yoʻlga burilish', '72': 'Trotuar, yoʻl yoqasida yurish taqiqi', '73': 'Oraliq masofa', '74': 'Uzun va sekin mashinalar masofasi', '75': 'Toʻsiq kim tomonda boʻlsa', '76': 'Orolcha va ustunlarni aylanib oʻtish' },
  guruhlar: [
    { ico: '🛣️', n: 'Tasmalar va qarama-qarshi yoʻnalish', b: ['64', '65', '66', '71'] },
    { ico: '➡️', n: 'Qaysi qatorda yuriladi', b: ['67', '68', '69', '70', '72'] },
    { ico: '↔️', n: 'Masofa, toʻsiq va aylanib oʻtish', b: ['73', '74', '75', '76'] }
  ],
  raqamlar: { boshqa: [
    ['4+ tasma', 'Ikki tomonlama yoʻl', 'qarama-qarshi tasmalarga chiqish taqiqlanadi'],
    ['3 tasma', 'Ikki tomonlama yoʻl', 'oʻrta qatorga faqat quvib, aylanib oʻtish, chapga burilish, qayrilish uchun'],
    ['40 km/soat', 'Sekin mashina', 'faqat chetki oʻng qatorda'],
    ['50 km/soat · 7 m', 'Shahardan tashqarida', 'sekin yoki 7 m dan uzun mashina quvib oʻtuvchiga joy qoldiradi']
  ] },
  juftlar: [
    ['aholi punktida', 'aholi punktidan tashqarida', 'Tashqarida — iloji boricha OʻNG chetga yaqin, oʻng boʻsh boʻlsa chapga chiqilmaydi. Shaharda — qulay tasmadan yurish mumkin.'],
    ['oʻz yoʻnalishidagi tramvay yoʻli', 'qarshi yoʻnalishdagi tramvay yoʻli', 'Oʻz yoʻnalishidagidan (chapda, bir sathda) — boshqa tasmalar band boʻlsa yurish mumkin. Qarshi yoʻnalishdagidan — TAQIQ.'],
    ['toʻsiq sizning tomonda', 'toʻsiq qarshi tomonda', 'Toʻsiq kimning tomonida boʻlsa, oʻsha yoʻl beradi.']
  ],
  kartalar: [
    ['Chiziq boʻlmagan ikki tomonlama yoʻlda qarshi yoʻnalish uchun qaysi qism?', 'Qatnov qismining chap yarmi', '64-band.'],
    ['4 va undan ortiq tasmali ikki tomonlama yoʻlda qarshi tasmaga chiqish mumkinmi?', 'Yoʻq, taqiqlanadi', '65-band.'],
    ['3 tasmali ikki tomonlama yoʻlda oʻrta qatorga nima uchun chiqiladi?', 'Faqat quvib oʻtish, aylanib oʻtish, chapga burilish va qayrilib olish uchun', '66-band.'],
    ['Shahardan tashqarida oʻng tasmalar boʻsh boʻlsa, chapdan yurish mumkinmi?', 'Yoʻq, taqiqlanadi', '67-band.'],
    ['Yuk avtomobili 3+ tasmali yoʻlda chetki chap qatorni qachon egallaydi?', 'Faqat chapga burilish yoki qayrilib olish uchun', '67-band.'],
    ['Tezligi 40 km/soatdan oshmaydigan mashina qaysi qatorda yuradi?', 'Chetki oʻng qatorda', '68-band.'],
    ['Qarshi yoʻnalishdagi tramvay yoʻlidan yurish mumkinmi?', 'Yoʻq', '69-band.'],
    ['Tasmalarga ajratilgan yoʻlda chiziqni qachon bosib oʻtish mumkin?', 'Faqat qayta tizilishda va faqat uzuq-uzuq chiziqni', '70-band.'],
    ['Reversiv yoʻlga burilganda qaysi qator egallanadi?', 'Chetki oʻng qator', '71-band.'],
    ['Toʻsiq tufayli qarama-qarshi mashinalar sigʻmasa, kim yoʻl beradi?', 'Toʻsiq oʻz tomonida boʻlgan haydovchi', '75-band.'],
    ['Xavfsizlik orolchasi va koʻprik ustunlarini qaysi tomondan aylanib oʻtiladi?', 'Oʻng tomondan', '76-band, belgi va chiziq boshqacha koʻrsatmasa.']
  ],
  hikoya: 'ALI shahardan chiqdi va OʻNG CHETGA yaqin yurdi — oʻng tasma boʻsh, chapga chiqish mumkin emas. Oldida 40 KM/SOATDA traktor CHETKI OʻNGDA ketardi. To‘rt tasmali yo‘lda QARSHI TASMAGA chiqmadi. Yoʻl taʼmiri TOʻSIG‘I uning tomonida edi — qarshidan kelayotgan mashinaga YOʻL BERDI. Xavfsizlik orolchasini OʻNG TOMONDAN aylanib oʻtdi.',
  tushuntir: ['Shaharda va shahardan tashqarida qaysi qatorda yurishni', 'Toʻsiq boʻlganda kim yoʻl berishini']
};

Y_.tezlik = {
  goya: [
    ['🌧️', 'Tezlik — SHAROITGA mos', 'Belgilangan chegaradan oshmasdan, serqatnovlik, yuk, yoʻl, ob-havo va koʻrinishga qarab xavfsiz tezlik tanlanadi.'],
    ['🛑', 'XAVF koʻrinsa — TOʻXTAGUNCHA sekinlang', 'Yoki toʻsiqni boshqalarga xavf tugʻdirmasdan aylanib oʻting.'],
    ['🏙️', 'Shaharda: 70 · 60 · 30 · 20', 'Aholi punkti — 70; Toshkent, Nukus, viloyat va tuman markazlari, shaharlar — 60; maktab oldi — 30; turar joy dahasi va hovli — 20.'],
    ['🛣️', 'Tashqarida: 100 · 90 · 80 · 70', 'Yengil avto — 100; shaharlararo avtobus — 90; boshqa avtobus, moto, ogʻir yuk, tirkamali yengil — 80; tirkamali yuk — 70.'],
    ['⚠️', 'Har qanday yoʻlda: 60 · 60 · 50', 'Yukxonada odam — 60; bolalar guruhi — 60; shatakka olgan — 50.'],
    ['🚫', 'Juda SEKIN va KESKIN TORMOZ — taqiq', 'Keraksiz juda past tezlik va YTHning oldini olishdan boshqa paytdagi keskin tormoz taqiqlanadi.']
  ],
  bandlar: { '77': 'Xavfsiz tezlik tanlash', '78': 'Aholi punktidagi tezlik', '79': 'Aholi punktidan tashqaridagi tezlik', '80': 'Har qanday yoʻldagi tezlik', '81': 'Tezlik boʻyicha taqiqlar' },
  guruhlar: [
    { ico: '🌧️', n: 'Xavfsiz tezlik', b: ['77'] },
    { ico: '🏙️', n: 'Tezlik chegaralari', b: ['78', '79', '80'] },
    { ico: '🚫', n: 'Taqiqlar', b: ['81'] }
  ],
  raqamlar: {
    eslatma: 'Yuqoridan pastga: 100 — yengil avto (tashqarida), 70 — aholi punkti, 20 — hovli. Har bir pogʻona — kimga tegishli.',
    zina: [
      ['🚗', 'Tashqarida: yengil avto, ≤ 3,5 t yuk', 'aholi punktidan tashqarida', '100'],
      ['🚌', 'Tashqarida: shaharlararo avtobus, mikroavtobus', 'aholi punktidan tashqarida', '90'],
      ['🏍️', 'Tashqarida: boshqa avtobus, moto, > 3,5 t yuk, tirkamali yengil', 'aholi punktidan tashqarida', '80'],
      ['🏘️', 'Aholi punkti (umumiy)', 'shahar va qishloqlar', '70'],
      ['🚛', 'Tashqarida: tirkamali yuk avtomobili', 'aholi punktidan tashqarida', '70'],
      ['🏙️', 'Toshkent, Nukus, viloyat va tuman markazlari, shaharlar', 'shahar hududi', '60'],
      ['👨‍👩‍👧', 'Yukxonada odam; bolalar guruhi', 'har qanday yoʻlda', '60'],
      ['🔗', 'Shatakka olgan mashina', 'har qanday yoʻlda', '50'],
      ['🏫', 'Maktab va bogʻcha oldi (300 m)', 'belgi oʻrnatilgan joyda', '30'],
      ['🏠', 'Turar joy dahasi va hovli', 'yondosh hudud', '20']
    ],
    boshqa: [['300 m', 'Maktab oldi', 'maktabga yetmasdan va oʻtib 300 metrdan kam masofada — 30 km/soat']]
  },
  juftlar: [
    ['aholi punkti 70', 'Toshkent shahri 60', 'Umumiy aholi punktida 70, lekin Toshkent, Nukus, viloyat va tuman markazlari va shaharlarda 60.'],
    ['shaharlararo avtobus 90', 'boshqa avtobus 80', 'Shahardan tashqarida shaharlararo avtobus va mikroavtobus — 90, qolgan avtobuslar — 80.'],
    ['tirkamali yengil 80', 'tirkamali yuk 70', 'Tashqarida tirkamali yengil avto — 80, tirkamali yuk avtomobili — 70.']
  ],
  kartalar: [
    ['Aholi punktida eng yuqori tezlik (umumiy)?', '70 km/soat', '78-band.'],
    ['Toshkent shahrida eng yuqori tezlik?', '60 km/soat', '78-band: Nukus, viloyat va tuman markazlari, shaharlarda ham.'],
    ['Belgili maktab oldida (300 m ichida) tezlik?', '30 km/soat', '78-band.'],
    ['Turar joy dahasi va hovlida tezlik?', '20 km/soat', '78-band.'],
    ['Shahardan tashqarida yengil avtomobil uchun eng yuqori tezlik?', '100 km/soat', '79-band: 3,5 t gacha yuk avtomobili ham.'],
    ['Shahardan tashqarida shaharlararo avtobus uchun?', '90 km/soat', '79-band.'],
    ['Shahardan tashqarida mototsikl uchun?', '80 km/soat', '79-band.'],
    ['Shahardan tashqarida tirkamali yuk avtomobili uchun?', '70 km/soat', '79-band.'],
    ['Yukxonasida odam tashiyotgan yuk avtomobili tezligi?', '60 km/soat', '80-band: har qanday yoʻlda.'],
    ['Shatakka olgan mashina tezligi?', '50 km/soat', '80-band.'],
    ['Keskin tormoz qachon mumkin?', 'Faqat YTHning oldini olish uchun', '81-band.']
  ],
  hikoya: 'ALI hovlidan 20 bilan chiqdi, MAKTAB oldidan 30 bilan oʻtdi. TOSHKENT koʻchalarida 60 dan oshmadi. Shahardan chiqdi — YENGIL avtomobilda 100 gacha mumkin. Oldida MOTOTSIKL 80, TIRKAMALI yuk mashinasi 70 bilan ketardi. Yoʻl chetida buzilgan mashinani SHATAKKA olishdi — endi 50 dan oshmaydi.',
  tushuntir: ['Shahardagi 4 ta tezlik chegarasini (70, 60, 30, 20)', 'Shahardan tashqarida kim qancha tezlikda yurishini']
};

Y_.quvish = {
  goya: [
    ['👀', 'Quvib oʻtishdan oldin — 4 tekshiruv', 'Chap ishora yoqiladi; oldingi tasma boʻshmi, orqadagi quvib oʻtishni boshlamaganmi, oldingi chapga ishora bermayaptimi, qaytishga joy bormi.'],
    ['↔️', 'Oʻzib ketish — ikki tomondan', 'Bir yoʻnalishdagi relssiz transportni ikki tomondan oʻzib ketish mumkin; chapga burilayotganni — faqat oʻngdan.'],
    ['🙅', 'Quvib oʻtilayotgan — TEZLASHMAYDI', 'Quvib oʻtilayotgan haydovchi tezlikni oshirib yoki boshqacha toʻsqinlik qilishi taqiqlanadi.'],
    ['🚫', 'Quvib oʻtish TAQIQ: 8 joy', 'Tartibga solingan chorraha, asosiy boʻlmagan yoʻldagi tartibga solinmagan chorraha, koʻprik va osti, piyoda oʻtish joyi, temir yoʻl va undan 100 m oldin, quvib oʻtayotganni, tepalik va koʻrinish cheklangan joy, 3.20 va 3.22 belgi taʼsirida.'],
    ['🐢', 'Sekin mashina — oʻngga olib, oʻtkazib yuboradi', 'Shahardan tashqarida quvib oʻtish qiyin boʻlsa, orqasida toʻplanganlarni oʻtkazish uchun oʻngga oladi yoki toʻxtaydi.']
  ],
  bandlar: { '82': 'Quvib oʻtishdan oldin tekshirish', '83': 'Oʻzib ketish ikki tomondan', '84': 'Quvib oʻtilayotgan toʻsqinlik qilmaydi', '85': 'Oʻz qatoriga qaytish', '86': 'Quvib oʻtish taqiqlangan joylar', '87': 'Sekin mashina oʻtkazib yuboradi' },
  guruhlar: [
    { ico: '👀', n: 'Qanday quvib oʻtiladi', b: ['82', '83', '84', '85'] },
    { ico: '🚫', n: 'Qayerda taqiqlanadi', b: ['86', '87'] }
  ],
  raqamlar: { boshqa: [['100 m', 'Temir yoʻl kesishmasi', 'kesishmada va unga 100 metrdan kam qolganda quvib oʻtish taqiqlanadi']] },
  juftlar: [
    ['tartibga solingan chorraha', 'tartibga solinmagan chorraha', 'Tartibga solinganda — har doim TAQIQ. Tartibga solinmaganda — faqat ASOSIY boʻlmagan yoʻlda ketayotganingizda taqiq.'],
    ['quvib oʻtish', 'oʻzib ketish', 'Quvib oʻtish — qarshi tasmaga chiqib qaytish. Oʻzib ketish — oddiy tezroq yurish; bir yoʻnalishdagilarni ikki tomondan mumkin.']
  ],
  kartalar: [
    ['Quvib oʻtishdan oldin qaysi ishora yoqiladi?', 'Chapga burilish ishorasi', '82-band.'],
    ['Oldingi mashina chapga burilish ishorasini bersa, uni qaysi tomondan oʻzib ketiladi?', 'Oʻng tomondan', '83-band.'],
    ['Sizni quvib oʻtishayotganda tezlikni oshirish mumkinmi?', 'Yoʻq, taqiqlanadi', '84-band.'],
    ['Tartibga solingan chorrahada quvib oʻtish mumkinmi?', 'Yoʻq', '86-band.'],
    ['Tartibga solinmagan chorrahada qachon quvib oʻtish taqiqlanadi?', 'Asosiy boʻlmagan yoʻlda ketayotganda', '86-band.'],
    ['Temir yoʻl kesishmasiga qancha qolganda quvib oʻtish taqiqlanadi?', '100 metrdan kam qolganda', '86-band.'],
    ['Quvib oʻtayotgan mashinani quvib oʻtish mumkinmi?', 'Yoʻq', '86-band.'],
    ['Koʻprik ostida quvib oʻtish mumkinmi?', 'Yoʻq', '86-band: koʻprik, yoʻl oʻtkazgich, estakada ustida va ostida.'],
    ['Sekin, katta mashina orqasida tirbandlik boʻlsa, uning haydovchisi nima qiladi?', 'Oʻngga oladi, kerak boʻlsa toʻxtab oʻtkazib yuboradi', '87-band.']
  ],
  hikoya: 'ALI shahardan tashqarida yuk mashinasini QUVIB OʻTMOQCHI boʻldi: CHAP ISHORANI yoqdi, oldingi tasma BOʻSH, orqadagi QUVIB OʻTMAYAPTI, oldingi mashina CHAPGA ishora bermayapti, QAYTISHGA joy bor — oʻtdi va oʻz QATORIGA QAYTDI. Keyin KOʻPRIK, TEMIR YOʻLGA 100 METR va TEPALIK keldi — u erda quvib oʻtmadi. Yuk mashinasi haydovchisi esa uni oʻtkazish uchun TEZLASHMADI.',
  tushuntir: ['Quvib oʻtishdan oldingi 4 tekshiruvni', 'Quvib oʻtish taqiqlangan joylarni']
};

Y_.toxtash = {
  goya: [
    ['➡️', 'Toʻxtash — OʻNG TOMONDA', 'Yoʻl yoqasida, u boʻlmasa qatnov qismi chetida, parallel va bir qatorda. Shaharda bir tasmali yoki bir tomonlama yoʻlda chap tomonda ham mumkin.'],
    ['🚫', 'TOʻXTASH taqiq — 3 m, 10 m, 15 m, 30 m', 'Chiziqqacha 3 m dan kam; piyoda va velosiped oʻtish joyi oldida 10 m; bekat oldidan va keyin 15 m; chorraha va qayrilish joyidan 30 m.'],
    ['⛔', 'TOʻXTAB TURISH taqiq — 50 m', 'Temir yoʻl kesishmasidan 50 m; tashqarida 2.1 belgili yoʻlda; toʻxtash taqiqlangan hamma joyda.'],
    ['🚇', 'Tunnel, koʻprik, temir yoʻl, tramvay yoʻli', 'Bu joylarda toʻxtash taqiqlanadi (koʻprikda bir yoʻnalishda 3 dan kam tasma boʻlsa).'],
    ['🚪', 'Eshik va qoldirib ketish', 'Xalaqit beradigan boʻlsa eshik ochilmaydi; mashinani oʻz-oʻzidan yurib ketmaydigan va begona foydalana olmaydigan qilib qoldiring.']
  ],
  bandlar: { '88': 'Qayerda toʻxtash mumkin', '89': 'Qanday qoʻyiladi', '90': 'Shahardan tashqarida uzoq toʻxtab turish', '91': 'Toʻxtash taqiqlangan joylar', '92': 'Toʻxtab turish taqiqlangan joylar', '93': 'Taqiqlangan joyda majburiy toʻxtash', '94': 'Eshik ochish', '95': 'Mashinani qoldirib ketish' },
  guruhlar: [
    { ico: '➡️', n: 'Qayerda va qanday toʻxtaladi', b: ['88', '89', '90'] },
    { ico: '🚫', n: 'Toʻxtash va toʻxtab turish taqiqlari', b: ['91', '92', '93'] },
    { ico: '🚪', n: 'Eshik va mashinani qoldirish', b: ['94', '95'] }
  ],
  raqamlar: {
    eslatma: 'Taqiq masofalari: 3 — 10 — 15 — 30 — 50 metr. Kichigidan kattasiga yodlang.',
    zina: [
      ['↔️', 'Chiziq yoki qarshi chetgacha', 'toʻxtagan mashina bilan oraliq', '3 m'],
      ['🚸', 'Piyoda va velosiped oʻtish joyi oldidan', 'toʻxtash taqiq', '10 m'],
      ['🚏', 'Bekatdan oldin va keyin', 'toʻxtash taqiq (yoʻlovchi tushirish mumkin)', '15 m'],
      ['✖️', 'Chorraha va qayrilib olish joyidan', 'toʻxtash taqiq', '30 m'],
      ['🚆', 'Temir yoʻl kesishmasidan (ikki tomonda)', 'toʻxtab turish taqiq', '50 m'],
      ['⛰️', 'Doʻnglik va xavfli burilish', 'koʻrinish 100 m dan kam boʻlsa — toʻxtash taqiq', '100 m']
    ],
    boshqa: [['3,5 t', 'Ogʻir yuk mashinasi', 'bir tomonlama yoʻlning chap tomonida faqat yuk ortish-tushirish uchun toʻxtaydi'], ['3 tasma', 'Koʻprik ustida', 'bir yoʻnalishda 3 dan kam tasma boʻlsa, toʻxtash taqiqlanadi']]
  },
  juftlar: [
    ['toʻxtash taqiqlangan', 'toʻxtab turish taqiqlangan', 'Toʻxtash taqiqlangan joyda toʻxtab turish ham taqiq. Toʻxtab turish taqiqlangan joyda esa qisqa toʻxtash (10 daqiqagacha) mumkin.'],
    ['piyoda oʻtish joyi 10 m', 'bekat 15 m', 'Piyoda oʻtish joyidan OLDIN 10 m; bekatdan OLDIN VA KEYIN 15 m.'],
    ['chorraha 30 m', 'temir yoʻl 50 m', 'Chorraha va qayrilish joyi — 30 m (toʻxtash taqiq). Temir yoʻl — 50 m (toʻxtab turish taqiq), kesishmaning oʻzida toʻxtash ham taqiq.']
  ],
  kartalar: [
    ['Odatda qayerda toʻxtaladi?', 'Yoʻlning oʻng tomonida, yoʻl yoqasida yoki qatnov qismi chetida', '88-band.'],
    ['Shaharda qachon chap tomonda toʻxtash mumkin?', 'Har yoʻnalishda bitta tasmali (tramvaysiz) va bir tomonlama yoʻllarda', '88-band.'],
    ['Qatnov qismida mashina qanday qoʻyiladi?', 'Bir qator, chetiga parallel', '89-band; kajavasiz ikki gʻildiraklilar — ikki qator.'],
    ['Piyoda oʻtish joyidan oldin qancha masofada toʻxtash taqiqlanadi?', '10 metrdan kam', '91-band.'],
    ['Bekatdan qancha masofada toʻxtash taqiqlanadi?', 'Oldin va keyin 15 metrdan kam', '91-band; xalaqit bermasa yoʻlovchi tushirish mumkin.'],
    ['Chorrahadan qancha masofada toʻxtash taqiqlanadi?', '30 metrdan kam', '91-band.'],
    ['Toʻxtagan mashina va chiziq orasida kamida qancha joy qolishi kerak?', '3 metr', '91-band.'],
    ['Temir yoʻl kesishmasidan qancha masofada toʻxtab turish taqiqlanadi?', '50 metr', '92-band: har ikki tomonda.'],
    ['Koʻprik ustida qachon toʻxtash taqiqlanadi?', 'Bir yoʻnalishda 3 dan kam tasma boʻlsa', '91-band.'],
    ['Taqiqlangan joyda majburiy toʻxtasangiz nima qilasiz?', 'Yoʻl chetiga olib chiqib, olib ketish choralarini koʻrasiz', '93-band.'],
    ['Mashinani qachon qoldirib ketish mumkin?', 'Oʻz-oʻzidan yurib ketmaydigan va begona foydalana olmaydigan qilib', '95-band.']
  ],
  hikoya: 'ALI doʻkon oldida toʻxtamoqchi boʻldi: PIYODA OʻTISH JOYIGA 10 METR ham yoʻq — boʻlmaydi. BEKATGA 15 METR — boʻlmaydi. CHORRAHAGA 30 METR — boʻlmaydi. Nihoyat OʻNG CHETDA, PARALLEL qilib toʻxtadi. Eshikni ochishdan oldin orqaga qaradi — VELOSIPEDCHI kelyapti, kutdi. Ketishda QOʻL TORMOZINI tortib, KALITNI oldi. Kechqurun temir yoʻl yonida 50 METRDAN yaqin TOʻXTAB TURMADI.',
  tushuntir: ['3, 10, 15, 30, 50 metr qoidalarini', 'Toʻxtash va toʻxtab turish taqiqlarining farqini']
};

Y_.chorraha = {
  goya: [
    ['🚶', 'Burilganda — PIYODAGA yoʻl', 'Chapga yoki oʻngga burilganda, kesishgan yoʻldan oʻtayotgan piyoda va velosipedchiga yoʻl beriladi.'],
    ['🚧', 'Tirbandlik boʻlsa — KIRMANG', 'Chorrahada qolib, koʻndalang harakatga xalaqit beradigan boʻlsangiz, chorrahaga kirish taqiqlanadi.'],
    ['🚦', 'Tartibga solingan: CHAPGA — qarshidagiga yoʻl', 'Yashilda chapga burilayotgan yoki qayrilayotgan haydovchi qarshidan toʻgʻriga va oʻngga ketayotganga yoʻl beradi.'],
    ['🚋', 'TRAMVAY — oldin oʻtadi', 'Bir vaqtda ruxsat boʻlsa yoki teng yoʻllarda tramvay relssiz transportdan oldin oʻtadi (qoʻshimcha strelkada yurganda — u yoʻl beradi).'],
    ['🔶', 'Tartibga solinmagan: ASOSIY YOʻL ustun', 'Ikkinchi darajali yoʻldagi haydovchi asosiy yoʻldagiga yoʻl beradi, u qayerga ketishidan qatʼi nazar.'],
    ['➡️', 'Teng yoʻllar: OʻNGDAGIGA yoʻl', '«Oʻng qoʻl qoidasi»: oʻngdan kelayotganga yoʻl beriladi. Qoplama aniqlanmasa — oʻzingizni ikkinchi darajali yoʻlda deb hisoblang.']
  ],
  bandlar: { '96': 'Burilganda piyodaga yoʻl', '97': 'Tirbandlikda chorrahaga kirmaslik', '98': 'Tartibga solingan va solinmagan chorraha', '99': 'Yashilda chapga burilish', '100': 'Qoʻshimcha strelka boʻyicha yurish', '101': 'Tramvay ustunligi', '102': 'Chorrahadan chiqish', '103': 'Yashil yonganda yoʻl berish', '104': 'Asosiy va ikkinchi darajali yoʻl', '105': 'Teng yoʻllar — oʻng qoʻl qoidasi', '106': 'Asosiy yoʻl burilganda', '107': 'Teng yoʻlda chapga burilish', '108': 'Qoplama aniqlanmasa' },
  guruhlar: [
    { ico: '✖️', n: 'Umumiy qoidalar', b: ['96', '97', '98'] },
    { ico: '🚦', n: 'Tartibga solingan chorraha', b: ['99', '100', '101', '102', '103'] },
    { ico: '🔶', n: 'Tartibga solinmagan chorraha', b: ['104', '105', '106', '107', '108'] }
  ],
  juftlar: [
    ['asosiy yoʻl', 'teng ahamiyatli yoʻllar', 'Asosiy yoʻl bor — ikkinchi darajali yoʻldagi YOʻL BERADI. Teng yoʻllar — OʻNGDAN kelayotganga yoʻl beriladi.'],
    ['tramvay oddiy holatda', 'tramvay qoʻshimcha strelkada', 'Oddiy holatda tramvay OLDIN oʻtadi. Qizil yoki sariq bilan birga yongan qoʻshimcha strelka boʻyicha yursa — tramvay YOʻL BERADI.'],
    ['aylanma harakatda aylanadagi', 'aylanaga kirayotgan', 'Aylana ichida harakatlanayotgan IMTIYOZGA ega; kirayotgan yoʻl beradi.']
  ],
  kartalar: [
    ['Oʻngga burilayotganda kesishgan yoʻldan oʻtayotgan piyodaga yoʻl berasizmi?', 'Ha, berish shart', '96-band.'],
    ['Chorrahadan keyin tirbandlik boʻlsa, yashilda kirish mumkinmi?', 'Yoʻq, koʻndalang harakatga xalaqit beradigan boʻlsa — taqiq', '97-band.'],
    ['Miltillovchi sariq yonayotgan chorraha qanday chorraha?', 'Tartibga solinmagan', '98-band.'],
    ['Aylanma harakatli chorrahada kim ustun?', 'Aylana ichida harakatlanayotgan', '98-band.'],
    ['Yashilda chapga burilayotgan haydovchi kimga yoʻl beradi?', 'Qarshidan toʻgʻriga va oʻngga ketayotganlarga', '99-band.'],
    ['Qizil bilan birga yongan qoʻshimcha strelka boʻyicha yurganda kimga yoʻl beriladi?', 'Boshqa yoʻnalishlardagi hammaga', '100-band.'],
    ['Svetofor tramvay va mashinaga birga ruxsat bersa, kim oldin oʻtadi?', 'Tramvay', '101-band.'],
    ['Ikkinchi darajali yoʻldagi haydovchi kimga yoʻl beradi?', 'Asosiy yoʻldagilarga, ular qayerga ketishidan qatʼi nazar', '104-band.'],
    ['Teng ahamiyatli yoʻllar chorrahasida kimga yoʻl beriladi?', 'Oʻngdan yaqinlashayotganga', '105-band; tramvay baribir oldin oʻtadi.'],
    ['Asosiy yoʻl chorrahada burilsa, asosiy yoʻldagilar oʻzaro qanday oʻtadi?', 'Teng yoʻllar qoidasi boʻyicha (oʻngdagiga yoʻl)', '106-band.'],
    ['Teng yoʻlda chapga burilganda kimga yoʻl beriladi?', 'Qarshidan toʻgʻriga va oʻngga ketayotganlarga', '107-band.'],
    ['Qorongʻida yoʻl qoplamasi aniqlanmasa va belgi boʻlmasa?', 'Oʻzingizni ikkinchi darajali yoʻlda deb hisoblang', '108-band.']
  ],
  hikoya: 'ALI YASHILDA chapga burilmoqchi edi — QARSHIDAN TOʻGʻRIGA kelayotgan mashinani oʻtkazdi, keyin oʻtish joyidagi PIYODANI kutdi. Keyingi chorrahada svetofor MILTILLOVCHI SARIQ — demak, tartibga solinmagan. U IKKINCHI DARAJALI yoʻlda edi — ASOSIY YOʻLDAGI mashinaga yoʻl berdi. Qishloqda ikki teng yoʻl kesishdi — OʻNGDAN kelayotgan aravaga yoʻl berdi. TRAMVAY esa hammadan oldin oʻtdi.',
  tushuntir: ['Asosiy yoʻl va teng yoʻllardagi qoidani', 'Yashilda chapga burilganda kimga yoʻl berishni', 'Tramvay qachon oldin oʻtishini']
};

Y_.piyodaotish = {
  goya: [
    ['🚸', 'Tartibga solinmagan oʻtish joyi — PIYODA ustun', 'Oʻtayotgan piyodani oʻtkazish uchun sekinlang yoki toʻxtang.'],
    ['🚗', 'Qoʻshni tasmadagi mashina toʻxtadi — SIZ HAM ehtiyot', 'Uning oldida piyoda yoʻqligiga ishonch hosil qilmaguncha davom etmang.'],
    ['🟢', 'Yashil yonsa ham — piyoda oʻtib olsin', 'Tartibga solingan oʻtish joyida piyodaga yoʻlni kesib oʻtishni tugatishga imkon bering.'],
    ['🦯', 'OQ HASSALI piyoda — har joyda ustun', 'Koʻzi ojiz piyodani oʻtish joyidan tashqarida ham oʻtkazib yuborasiz.'],
    ['🚌', 'Bekat va bolalar avtobusi', 'Bekatdagi avtobusga borayotgan yoki kelayotgan piyodaga va «Bolalar» belgili, avariya ishorali avtobusdagi bolalarga yoʻl beriladi.'],
    ['🚍', 'AVTOBUS TASMASI — faqat jamoat transporti', 'Boshqalar faqat hovliga kirish yoki chiqish uchun 50 m gacha kirishi mumkin.']
  ],
  bandlar: { '109': 'Tartibga solinmagan oʻtish joyi', '110': 'Qoʻshni tasmadagi mashina toʻxtasa', '111': 'Tartibga solingan oʻtish joyi', '112': 'Tirbandlikda oʻtish joyiga kirmaslik', '113': 'Koʻzi ojiz piyoda', '114': 'Bekatdagi yoʻlovchilar', '115': 'Bolalar avtobusi', '115^{1}': 'Alohida avtobus tasmasi', '115^{2}': 'Avtobus tasmasiga qachon kirish mumkin' },
  guruhlar: [
    { ico: '🚸', n: 'Piyodalar oʻtish joyi', b: ['109', '110', '111', '112', '113'] },
    { ico: '🚌', n: 'Bekat va bolalar', b: ['114', '115'] },
    { ico: '🚍', n: 'Avtobus tasmasi', b: ['115^{1}', '115^{2}'] }
  ],
  raqamlar: { boshqa: [['50 m', 'Avtobus tasmasi', 'hovliga kirish yoki chiqish uchun 50 m gacha kirish mumkin']] },
  kartalar: [
    ['Tartibga solinmagan oʻtish joyida piyoda oʻtyapti. Nima qilasiz?', 'Sekinlayman yoki toʻxtab oʻtkazaman', '109-band.'],
    ['Qoʻshni tasmadagi mashina oʻtish joyi oldida toʻxtadi. Nima qilasiz?', 'Uning oldida piyoda yoʻqligiga ishonch hosil qilib, keyin davom etaman', '110-band.'],
    ['Yashil yondi, lekin piyoda hali oʻtib boʻlmadi. Nima qilasiz?', 'Piyodaga oʻtib olishga imkon beraman', '111-band.'],
    ['Oʻtish joyidan keyin tirbandlik boʻlsa, oʻtish joyiga kirish mumkinmi?', 'Yoʻq', '112-band.'],
    ['Oq hassali piyoda oʻtish joyidan tashqarida oʻtyapti. Nima qilasiz?', 'Oʻtkazib yuboraman', '113-band.'],
    ['«Bolalarni tashish» belgili avtobus avariya ishorasi bilan toʻxtadi. Nima qilasiz?', 'Sekinlayman, kerak boʻlsa toʻxtab bolalarni oʻtkazaman', '115-band.'],
    ['Avtobus tasmasida kim harakatlanishi mumkin?', 'Yoʻnalishli jamoat transporti va maxsus xizmat mashinalari', '115¹-band.'],
    ['Oddiy mashina avtobus tasmasiga qachon kirishi mumkin?', 'Faqat hovliga kirish yoki chiqish uchun, 50 m gacha', '115²-band.']
  ],
  hikoya: 'ALI PIYODALAR OʻTISH JOYIGA yaqinlashdi: QOʻSHNI TASMADAGI mashina toʻxtab turardi — Ali ham sekinladi va uning oldidan bir bola chiqib keldi. Keyingi svetoforda YASHIL yondi, lekin bir buvi hali OʻTIB BOʻLMAGAN edi — Ali kutdi. Yoʻlda OQ HASSALI odamni koʻrdi — oʻtish joyi boʻlmasa ham toʻxtadi. AVTOBUS TASMASIGA kirmadi — faqat uyiga burilish uchun 50 METR qolganda kirdi.',
  tushuntir: ['Qoʻshni tasmadagi mashina toʻxtasa nima qilishni', 'Kimga har doim yoʻl berilishini (oq hassa, bolalar)']
};

Y_.temiryol = {
  goya: [
    ['🚆', 'Temir yoʻl — faqat KESISHMADAN, POYEZDGA yoʻl', 'Poyezd, lokomotiv, drezinaga har doim yoʻl beriladi.'],
    ['⛔', 'Kesishmaga KIRISH taqiq', 'Shlagbaum yopiq yoki yopilyapti; svetofor taqiqlaydi; navbatchi taqiqlaydi; kesishmadan keyin tirbandlik; poyezd koʻrinib turibdi.'],
    ['🔵', 'Qayerda toʻxtash: 5 m / 10 m', 'Toʻxtash chizigʻi, 2.5 belgi yoki svetofor oldida; ular boʻlmasa shlagbaumdan 5 m, shlagbaum boʻlmasa birinchi izdan 10 m.'],
    ['🆘', 'Kesishmada qolib ketsangiz', 'Odamlarni tushiring, kesishmani boʻshating; ikki kishini 1000 m ga ikki tomonga yuboring; poyezdga qoʻl aylantirib toʻxtash ishorasi.'],
    ['📯', '1 uzun + 3 qisqa = umumiy xatar', 'Bu tovushli ishora umumiy xatar ishorasi hisoblanadi.']
  ],
  bandlar: { '116': 'Faqat kesishmadan va poyezdga yoʻl berib', '117': 'Kimga amal qilinadi', '118': 'Kesishmaga kirish taqiqlangan hollar', '119': 'Qayerda toʻxtash', '120': 'Kesishmada qolib ketganda' },
  guruhlar: [
    { ico: '🚆', n: 'Kesishmadan oʻtish', b: ['116', '117', '118'] },
    { ico: '🛑', n: 'Toʻxtash va favqulodda holat', b: ['119', '120'] }
  ],
  raqamlar: { boshqa: [
    ['5 m', 'Shlagbaumgacha', 'toʻxtash chizigʻi, belgi, svetofor boʻlmasa'],
    ['10 m', 'Birinchi izgacha', 'shlagbaum ham boʻlmasa'],
    ['1000 m', 'Ogohlantiruvchilar', 'ikki kishini ikki tomonga 1000 metrga yuborish'],
    ['8 km/soat', 'Sekin mashina', 'tezligi 8 km/soatdan kam mashina ruxsatsiz oʻta olmaydi'],
    ['1 + 3', 'Umumiy xatar ishorasi', 'bitta uzun va uchta qisqa tovush']
  ] },
  juftlar: [
    ['shlagbaum bor — 5 m', 'shlagbaum yoʻq — 10 m', 'Shlagbaumgacha kamida 5 m, shlagbaum boʻlmasa birinchi temir yoʻl izigacha kamida 10 m.'],
    ['oq miltillovchi', 'qizil miltillovchi', 'Oq — yurish mumkin. Qizil — taqiq (tovush ham berilishi mumkin).']
  ],
  kartalar: [
    ['Shlagbaum koʻtarilgan, lekin svetofor qizil. Kirish mumkinmi?', 'Yoʻq', '118-band: shlagbaumdan qatʼi nazar svetofor taqiqlaydi.'],
    ['Navbatchi jezlni yuqoriga koʻtarib turibdi. Bu nima?', 'Kesishmaga kirish taqiqlanadi', '118-band; qoʻllarini yonga uzatsa ham taqiq.'],
    ['Kesishmadan keyin tirbandlik boʻlsa, kirish mumkinmi?', 'Yoʻq', '118-band.'],
    ['Kesishma oldida turgan mashinalarni qarshi tasmadan aylanib oʻtish mumkinmi?', 'Yoʻq, taqiqlanadi', '118-band.'],
    ['Shlagbaum boʻlsa, belgisiz joyda undan qancha masofada toʻxtaladi?', 'Kamida 5 metr', '119-band.'],
    ['Shlagbaum yoʻq boʻlsa, birinchi izdan qancha masofada toʻxtaladi?', 'Kamida 10 metr', '119-band.'],
    ['Kesishmada qolib ketsangiz, odamlarni qancha masofaga yuborasiz?', 'Ikki tomonga 1000 metrga', '120-band.'],
    ['Poyezdga toʻxtash ishorasi qanday beriladi?', 'Qoʻlni gir aylantirib (kunduzi mato, tunda chiroq bilan)', '120-band.'],
    ['Umumiy xatar tovushli ishorasi qanday?', 'Bitta uzun va uchta qisqa', '120-band.']
  ],
  hikoya: 'ALI TEMIR YOʻL KESISHMASIGA yaqinlashdi: SHLAGBAUM endi YOPILA BOSHLADI — kirmadi, SHLAGBAUMDAN 5 METR oldin toʻxtadi. Oldidagi mashinalarni QARSHI TASMADAN aylanib oʻtmadi. Doʻstining mashinasi esa bir kuni kesishmada OʻCHIB QOLDI: u yoʻlovchilarni TUSHIRDI, ikki kishini 1000 METRGA ikki tomonga yubordi, oʻzi 1 UZUN, 3 QISQA signal berdi va poyezd koʻringach QOʻLINI AYLANTIRIB yugurdi.',
  tushuntir: ['Kesishmaga kirish taqiqlangan 5 holatni', 'Kesishmada qolib ketganda nima qilishni']
};

Y_.magistral = {
  goya: [
    ['🛣️', 'AVTOMAGISTRAL — faqat tez transportga', 'Piyoda, hayvon, arava, velosiped, samokat, moped, skuter, traktor va 40 km/soatdan sekin mashinalar taqiqlanadi.'],
    ['🚫', 'Magistralda TAQIQ', 'Yuk mashinasi chetki chapda; maxsus maydonchadan boshqa joyda toʻxtash; ajratuvchi boʻlak uzilishidan qayrilish; orqaga yurish; haydashni oʻrganish.'],
    ['🏠', 'TURAR JOY DAHASI — piyoda ustun', 'Piyoda qatnov qismida ham yuradi va imtiyozga ega; dvigatelni oʻchirmasdan turish, oʻrgatish taqiqlanadi; chiqishda hammaga yoʻl beriladi.'],
    ['⛰️', 'NISHABLIK — pastga tushayotgan yoʻl beradi', 'Toʻsiq boʻlsa, pastga ketayotgan haydovchi yoʻl beradi; tormoz ishlamasa — 5.40 avariya yoʻliga; uzatmasiz (neytralda) yurish taqiqlanadi.']
  ],
  bandlar: { '121': 'Avtomagistralda taqiqlanadi', '122': 'Magistralda majburiy toʻxtash', '123': 'Dahada piyoda imtiyozi', '124': 'Dahada taqiqlanadi', '125': 'Dahada ehtiyotkorlik', '126': 'Dahadan chiqishda yoʻl berish', '127': 'Hovlilarga ham tegishli', '128': 'Qiyalikda kim yoʻl beradi', '129': 'Tormoz ishlamay qolsa', '130': 'Nishablikda neytral taqiqi' },
  guruhlar: [
    { ico: '🛣️', n: 'Avtomagistral', b: ['121', '122'] },
    { ico: '🏠', n: 'Turar joy dahasi', b: ['123', '124', '125', '126', '127'] },
    { ico: '⛰️', n: 'Balandlik va nishablik', b: ['128', '129', '130'] }
  ],
  raqamlar: { boshqa: [['40 km/soat', 'Avtomagistral', 'tezligi undan kam transport magistralga chiqmaydi'], ['3,5 t', 'Dahada', 'ogʻir yuk mashinasi faqat maxsus joyda toʻxtab turadi']] },
  juftlar: [
    ['qiyalikda tepaga chiqayotgan', 'pastga tushayotgan', 'Toʻsiq boʻlsa — PASTGA (nishablikka) tushayotgan yoʻl beradi.'],
    ['dahaga kirish', 'dahadan chiqish', 'Dahada piyoda ustun; dahadan CHIQAYOTGANDA hammaga yoʻl berasiz.']
  ],
  kartalar: [
    ['Avtomagistralda kimlarga harakatlanish taqiqlanadi?', 'Piyoda, velosiped, moped, skuter, traktor va 40 km/soatdan sekin mashinalarga', '121-band.'],
    ['Avtomagistralda qayerda toʻxtash mumkin?', 'Faqat 5.15 yoki 6.11 belgili maxsus maydonchalarda', '121-band.'],
    ['Avtomagistralda orqaga yurish mumkinmi?', 'Yoʻq', '121-band.'],
    ['Turar joy dahasida kim imtiyozga ega?', 'Piyodalar', '123-band.'],
    ['Dahada dvigatelni oʻchirmasdan toʻxtab turish mumkinmi?', 'Yoʻq', '124-band.'],
    ['Dahadan chiqayotganda kimga yoʻl beriladi?', 'Boshqa hamma harakat ishtirokchilariga', '126-band.'],
    ['Qiyalikda toʻsiq boʻlsa, kim yoʻl beradi?', 'Pastga tushayotgan haydovchi', '128-band.'],
    ['Nishablikda tormoz ishlamay qolsa nima qilinadi?', '5.40 belgili avariya yoʻliga burilinadi', '129-band.'],
    ['1.13 belgili tik nishablikda nima taqiqlanadi?', 'Uzatma yoki ilashish ajratilgan holda (neytralda) yurish', '130-band.']
  ],
  hikoya: 'ALI AVTOMAGISTRALGA chiqdi — u yerda VELOSIPED va TRAKTOR yoʻq, chunki taqiqlangan. Charchadi, lekin faqat MAXSUS MAYDONCHADA toʻxtadi. Togʻ yoʻlida PASTGA tushayotgan edi — yoʻlda toʻsiq bor, TEPAGA chiqayotgan mashinaga YOʻL BERDI va NEYTRALGA qoʻymadi. Uyiga, TURAR JOY DAHASIGA kirganda PIYODALARGA yoʻl berdi, DVIGATELNI OʻCHIRIB qoʻydi.',
  tushuntir: ['Magistralda nima taqiqlanganini', 'Nishablikda kim yoʻl berishini']
};

Y_.yonalishli = {
  goya: [
    ['🚋', 'Chorrahadan tashqarida TRAMVAY ustun', 'Tramvay yoʻli qatnov qismini kesib oʻtadigan joyda tramvay imtiyozga ega (depodan chiqishdan tashqari).'],
    ['🚌', 'AVTOBUS TASMASI — begonaga taqiq', '5.9, 5.10 belgili tasmada boshqa transport yurmaydi va toʻxtamaydi. Uzuq-uzuq chiziq bilan ajratilgan boʻlsa — burilish uchun unga tiziladi.'],
    ['🚏', 'Bekatdan chiqayotgan AVTOBUSGA yoʻl', 'Aholi punktida bekatdan chiqayotgan avtobus va trolleybusga yoʻl beriladi; ular ham yoʻl berilganiga ishonch hosil qiladi.'],
    ['🚐', 'Yoʻlovchi faqat BEKATDA', 'Yoʻnalishli transport bekatdan tashqarida yoʻlovchi olmaydi va tushirmaydi (yoʻnalishli taksidan tashqari).']
  ],
  bandlar: { '131': 'Tramvay imtiyozi', '132': 'Avtobus tasmasi', '133': 'Bekatdan chiqayotgan avtobus' },
  kartalar: [
    ['Chorrahadan tashqarida tramvay yoʻli kesib oʻtadigan joyda kim ustun?', 'Tramvay', '131-band; depodan chiqishdan tashqari.'],
    ['5.9 belgili tasmada oddiy mashina toʻxtashi mumkinmi?', 'Yoʻq', '132-band.'],
    ['Avtobus tasmasi uzuq-uzuq chiziq bilan ajratilgan. Oʻngga burilmoqchisiz. Nima qilasiz?', 'Shu tasmaga qayta tizilaman', '132-band.'],
    ['Shaharda bekatdan chiqayotgan avtobusga yoʻl berish shartmi?', 'Ha', '133-band.'],
    ['Avtobus bekatdan tashqarida yoʻlovchi tushirishi mumkinmi?', 'Yoʻq (yoʻnalishli taksi bundan mustasno)', '133-band.']
  ],
  hikoya: 'ALI shahar ichida ketayotgan edi: BEKATDAN AVTOBUS chiqmoqchi — Ali YOʻL BERDI. Oʻngga burilish uchun UZUQ-UZUQ chiziqli AVTOBUS TASMASIGA tizildi, lekin unda TOʻXTAMADI. Chorrahadan tashqarida TRAMVAY yoʻlni kesib oʻtayotgan edi — TRAMVAY USTUN, Ali kutdi.',
  tushuntir: ['Avtobus tasmasiga qachon kirish mumkinligini', 'Bekatdan chiqayotgan avtobusga nima uchun yoʻl berilishini']
};

Y_.chiroqlar = {
  goya: [
    ['🌙', 'QORONGʻIDA va TUNNELDA — faralar', 'Mexanik transportda uzoq yoki yaqin chiroq; velosipedda chiroq; tirkama va shatakdagi mashinada gabarit chiroq.'],
    ['🔅', 'YAQIN chiroqqa oʻting: 150 m', 'Yoʻl yoritilgan boʻlsa; qarshidagi mashinaga 150 m qolganda; koʻzni qamashtirishi mumkin boʻlsa.'],
    ['😵', 'KOʻZ QAMASHSA', 'Avariya ishorasini yoqing, tasmani oʻzgartirmasdan sekinlang va toʻxtang.'],
    ['☀️', 'KUNDUZI ham yaqin chiroq: 7 holat', 'Jamlanma, yoʻlovchili avtobus, bolalar guruhi, xavfli yoki katta yuk, shatakka olgan mashina, kuchli yogʻingarchilik, mototsikl va moped.'],
    ['🌫️', 'TUMAN chiroqlari', 'Oldingi — koʻrinmaslikda yoki qorongʻi yoritilmagan yoʻlda; orqa tuman chirogʻi — faqat koʻrinmaslikda; stop-signalga ulash taqiq.']
  ],
  bandlar: { '134': 'Qorongʻida va tunnelda qaysi chiroq', '135': 'Yaqin chiroqqa qachon oʻtiladi', '136': 'Toʻxtaganda gabarit chiroq', '137': 'Oldingi tuman chiroqlari', '138': 'Kunduzi yaqin chiroq', '139': 'Projektor va izlovchi chiroq', '140': 'Orqa tuman chirogʻi', '141': '«Avtopoyezd» belgisi' },
  guruhlar: [
    { ico: '🌙', n: 'Qorongʻida', b: ['134', '135', '136'] },
    { ico: '🌫️', n: 'Tuman va maxsus chiroqlar', b: ['137', '139', '140', '141'] },
    { ico: '☀️', n: 'Kunduzi', b: ['138'] }
  ],
  raqamlar: { boshqa: [['150 m', 'Qarshidagi mashinagacha', 'uzoq chiroqdan yaqin chiroqqa oʻtish']] },
  juftlar: [
    ['oldingi tuman chirogʻi', 'orqa tuman chirogʻi', 'Oldingisi — koʻrinmaslikda, qorongʻi yoritilmagan yoʻlda ham (uzoq yoki yaqin bilan). Orqa tuman chirogʻi — FAQAT koʻrinmaslikda.'],
    ['uzoq chiroq', 'yaqin chiroq', 'Yoʻl yoritilgan boʻlsa yoki qarshidagiga 150 m qolsa — YAQIN.']
  ],
  kartalar: [
    ['Tunnelda kunduzi qaysi chiroq yoqiladi?', 'Uzoq yoki yaqin chiroq', '134-band: yoʻlning yoritilganligidan qatʼi nazar.'],
    ['Qarshidagi mashinaga qancha qolganda yaqin chiroqqa oʻtiladi?', 'Kamida 150 metr', '135-band.'],
    ['Koʻzingiz qamashsa nima qilasiz?', 'Avariya ishorasini yoqib, tasmani oʻzgartirmay sekinlab toʻxtayman', '135-band.'],
    ['Qorongʻida yoritilmagan joyda toʻxtaganda qaysi chiroq yoqiladi?', 'Gabarit chiroqlari', '136-band.'],
    ['Mototsiklda kunduzi qaysi chiroq yoqiladi?', 'Yaqinni yorituvchi chiroq', '138-band.'],
    ['Kunduzi shatakka olib ketayotgan mashinada qaysi chiroq yoqiladi?', 'Yaqinni yorituvchi chiroq', '138-band.'],
    ['Orqa tuman chirogʻini qachon yoqish mumkin?', 'Faqat yetarlicha koʻrinmaydigan sharoitda', '140-band.'],
    ['Projektor chiroqni aholi punktidan tashqarida qachon yoqish mumkin?', 'Qarshidan mashina kelmayotganda', '139-band.']
  ],
  hikoya: 'Kechqurun ALI shahardan chiqdi va UZOQ CHIROQNI yoqdi. Qarshidan mashina keldi — 150 METR qolganda YAQIN CHIROQQA oʻtdi. Qarshidagi haydovchi chirogʻini oʻchirmadi — Ali KOʻZI QAMASHDI, AVARIYA ISHORASINI yoqib, tasmasini oʻzgartirmay sekinladi. Tuman tushdi — TUMAN CHIROQLARINI yoqdi. Ertasiga kunduzi MOTOTSIKLDA yurganda ham YAQIN CHIROQ yoniq edi.',
  tushuntir: ['Yaqin chiroqqa qachon oʻtilishini', 'Kunduzi qachon yaqin chiroq yoqilishini']
};

Y_.shatak = {
  goya: [
    ['🧑‍✈️', 'Shatakdagi mashinada — HAYDOVCHI', 'Rulda haydovchi boʻlishi shart (qattiq ulagich izma-iz yurgizsa bundan mustasno).'],
    ['📏', 'Egiluvchan: 4–6 m, qattiq: ≤ 4 m', 'Mashinalar orasidagi masofa shunday boʻladi; egiluvchan ulagich belgilanadi.'],
    ['🚫', 'Odam tashish taqiq', 'Shatakdagi avtobus, trolleybus, yuk yukxonasida; qisman ortishda — shatakdagi kabina va yukxonada hamda shatakka olgan mashina yukxonasida.'],
    ['⛔', 'Shatakka olish TAQIQ', 'Rul ishlamasa (qisman ortishdan tashqari); 2 va undan ortiq mashina; umumiy uzunlik 20 m dan ortiq; tormozsiz va ogʻir; moto bilan; yaxmalakda egiluvchan ulagichda.']
  ],
  bandlar: { '142': 'Rulda haydovchi boʻlishi', '143': 'Odam tashish taqiqi', '144': 'Ulagich uzunligi', '145': 'Shatakka olish taqiqlangan hollar' },
  raqamlar: { boshqa: [
    ['4–6 m', 'Egiluvchan ulagich', 'mashinalar orasidagi masofa'],
    ['≤ 4 m', 'Qattiq ulagich', 'mashinalar orasidagi masofa'],
    ['20 m', 'Umumiy uzunlik', 'ulagich bilan birga 20 m dan oshsa — taqiq'],
    ['1/2', 'Tormozsiz mashina vazni', 'shatakka olgan mashina vaznining yarmidan ogʻir boʻlsa — taqiq (yengili — faqat qattiq yoki qisman ortish)'],
    ['50 km/soat', 'Tezlik', 'shatakka olgan mashina tezligi (80-band)']
  ] },
  juftlar: [['egiluvchan ulagich', 'qattiq ulagich', 'Egiluvchan — 4 dan 6 metrgacha; yaxmalakda TAQIQ. Qattiq — 4 metrdan koʻp emas.']],
  kartalar: [
    ['Egiluvchan ulagichda mashinalar orasidagi masofa?', '4–6 metr', '144-band.'],
    ['Qattiq ulagichda masofa?', '4 metrdan koʻp emas', '144-band.'],
    ['Yaxmalak yoʻlda qaysi ulagich bilan shatakka olish taqiqlanadi?', 'Egiluvchan ulagich bilan', '145-band.'],
    ['Bir vaqtda nechta mashinani shatakka olish mumkin?', 'Faqat bittasini', '145-band: ikki va undan koʻp — taqiq.'],
    ['Shatak tarkibining umumiy uzunligi qancha boʻlishi mumkin?', '20 metrdan oshmasligi kerak', '145-band.'],
    ['Rul ishlamayotgan mashinani qanday shatakka olish mumkin?', 'Faqat qisman ortish usulida', '145-band.'],
    ['Shatakdagi avtobusda yoʻlovchi tashish mumkinmi?', 'Yoʻq', '143-band.']
  ],
  hikoya: 'ALIning mashinasi buzildi. Doʻsti ARQON (egiluvchan ulagich) bilan shatakka oldi: orasi 5 METR, Ali RULDA oʻtirdi, oʻrtaga BAYROQCHA ilindi. Yoʻlovchilar boshqa mashinaga oʻtdi. Ertasiga yoʻl YAXMALAK edi — arqon emas, QATTIQ ulagich (4 METRGACHA) olib kelishdi.',
  tushuntir: ['Egiluvchan va qattiq ulagich masofasini', 'Shatakka olish taqiqlangan hollarni']
};

Y_.tashish = {
  goya: [
    ['🎓', 'Oʻrgatish — avval YOPIQ MAYDONDA', 'Yoʻlda faqat oʻrgatuvchi bilan; oʻrgatuvchida oʻrgatish huquqi va guvohnoma boʻladi; yoʻnalish DYHXX bilan kelishiladi.'],
    ['🎂', 'Yosh: 16 · 18 · 19 · 21', 'A — 16; B va C — 18; BE va CE — 19; D, DE, tramvay, trolleybus — 21.'],
    ['🧍', 'Yuk mashinasida odam: C toifa + 3 yil', 'Kabina bilan 8 kishigacha; koʻproq boʻlsa D toifa ham kerak. Bort ≥ 1,3 m, oʻrindiq 0,3–0,5 m balandlikda.'],
    ['👶', 'Bolalar: yukxonada TAQIQ', '12 yoshgacha — mototsikl orqasida va maxsus qurilmasiz old oʻrindiqda taqiq; bolalar guruhida katta kuzatuvchi va belgi.'],
    ['📦', 'Yuk: koʻrinish va boshqaruvga xalaqit bermasin', 'Sochiluvchan yuk tent bilan yopiladi; tomdagi yuk 1 m dan baland va 0,5 m dan uzun boʻlmaydi.'],
    ['🚩', 'Chiqib turgan yuk: 1 m / 0,4 m', 'Oldi yoki orqaga 1 m dan, yonga 0,4 m dan koʻp chiqsa — «Katta oʻlchamli yuk» belgisi; qorongʻida oldi oq, orqasi qizil chiroq.']
  ],
  bandlar: { '146': 'Dastlabki oʻrgatish joyi', '147': 'Yoʻlda oʻrgatish sharti', '148': 'Oʻrgatuvchining hujjatlari', '149': 'Guvohnoma uchun yosh', '150': 'Oʻquv mashinasining jihozlari', '151': 'Oʻquv yoʻnalishlari', '152': 'Yuk mashinasida odam tashish: haydovchi', '153': 'Yukxona bort va oʻrindiqlari', '154': 'Moslashtirilmagan yukxonada', '155': 'Avtobusda tashish talablari', '156': 'Bolalar guruhini tashish', '157': 'Yoʻlovchilarga tushuntirish', '158': 'Eshiklar va xavfsizlik', '159': 'Odam tashish taqiqlangan hollar', '160': 'Yuk vazni', '161': 'Yukni mahkamlash va kuzatish', '162': 'Yuk tashish shartlari', '163': 'Chiqib turgan yukni belgilash', '164': 'Katta va ogʻir yuklar' },
  guruhlar: [
    { ico: '🎓', n: 'Boshqarishni oʻrgatish', b: ['146', '147', '148', '149', '150', '151'] },
    { ico: '🧍', n: 'Odam tashish', b: ['152', '153', '154', '155', '156', '157', '158', '159'] },
    { ico: '📦', n: 'Yuk tashish', b: ['160', '161', '162', '163', '164'] }
  ],
  raqamlar: {
    zina: [['🏍️', 'A toifa', 'oʻqish oxirida', '16 yosh'], ['🚗', 'B va C toifa', 'oʻqish oxirida', '18 yosh'], ['🔗', 'BE va CE toifa', 'oʻqish oxirida', '19 yosh'], ['🚌', 'D, DE, tramvay, trolleybus', 'oʻqish oxirida', '21 yosh']],
    boshqa: [
      ['8 kishi', 'Yuk mashinasida', 'kabina bilan birga 8 kishigacha — C toifa; koʻproq — D toifa ham'],
      ['3 yil', 'Haydovchi tajribasi', 'yukxonada odam tashish uchun C toifada kamida 3 yil'],
      ['1,3 m', 'Yukxona borti', 'odam tashish uchun kamida'],
      ['0,3–0,5 m', 'Oʻrindiq balandligi', 'yukxona tagidan'],
      ['12 yosh', 'Bola', 'mototsikl orqa oʻrindigʻida va maxsus qurilmasiz old oʻrindiqda taqiq'],
      ['1 m / 0,5 m', 'Tomdagi yuk', 'balandligi 1 m dan, avtomobildan chiqishi 0,5 m dan oshmaydi'],
      ['1 m / 0,4 m', 'Chiqib turgan yuk', 'oldi-orqa 1 m, yon 0,4 m dan koʻp boʻlsa — belgi'],
      ['2,55 · 4 · 12 · 20 m', 'Katta gabarit', 'eni, balandligi, yakka va avtopoyezd uzunligi — oshsa DYHXX bilan kelishiladi']
    ]
  },
  juftlar: [
    ['B toifa yoshi 18', 'D toifa yoshi 21', 'Yengil va yuk — 18, tirkamali BE va CE — 19, avtobus D va DE — 21.'],
    ['tomdagi yuk: 0,5 m', 'chiqib turgan yuk: 1 m', 'Yengil avtomobil tomidagi yuk avtomobildan 0,5 m dan chiqmaydi. Boshqa yuk oldi-orqaga 1 m dan chiqsa — maxsus belgi kerak.']
  ],
  kartalar: [
    ['Dastlabki oʻrgatish qayerda oʻtkaziladi?', 'Yopiq maydonchada yoki avtodromda', '146-band.'],
    ['A toifa uchun oʻqish oxirida necha yosh boʻlishi kerak?', '16 yosh', '149-band.'],
    ['B toifa uchun?', '18 yosh', '149-band; C ham 18.'],
    ['D toifa uchun?', '21 yosh', '149-band; DE, tramvay va trolleybus ham 21.'],
    ['Yuk mashinasida 8 kishigacha odam tashish uchun haydovchiga nima kerak?', 'C toifa va kamida 3 yil tajriba', '152-band.'],
    ['Odam tashiydigan yukxona borti qancha boʻladi?', 'Kamida 1,3 metr', '153-band.'],
    ['Bolalarni yuk mashinasi yukxonasida tashish mumkinmi?', 'Yoʻq', '159-band.'],
    ['12 yoshgacha bolani mototsikl orqa oʻrindigʻida olib yurish mumkinmi?', 'Yoʻq', '159-band.'],
    ['Yengil avtomobil tomidagi yuk balandligi qancha boʻlishi mumkin?', '1 metrgacha', '162-band; uzunligi avtomobildan 0,5 m dan chiqmaydi.'],
    ['Yuk orqaga qancha chiqsa «Katta oʻlchamli yuk» belgisi kerak?', '1 metrdan koʻp', '163-band; yonga 0,4 m dan koʻp.'],
    ['Qorongʻida chiqib turgan yukning orqasi nima bilan belgilanadi?', 'Qizil chiroq yoki yorugʻlik qaytargich', '163-band; oldi — oq.']
  ],
  hikoya: 'ALI 18 YOSHDA B toifani oldi: avval AVTODROMDA, keyin OʻRGATUVCHI bilan shaharda oʻqidi. Akasi 21 YOSHDA avtobus (D) haydovchisi boʻldi. Dalada yuk mashinasida 8 ISHCHINI tashishdi — bort 1,3 METR, oʻrindiqlar bor. Kichik ukasi 10 yoshda — uni MOTOTSIKL orqasiga mindirmadi. Qaytishda tomga gilam ortishdi — 1 METRDAN baland emas, quvur orqaga 1 METRDAN koʻp chiqdi — QIZIL bayroqcha ildi.',
  tushuntir: ['Toifalar boʻyicha yoshlarni (16, 18, 19, 21)', 'Yukxonada odam tashish shartlarini', 'Chiqib turgan yukni qanday belgilashni']
};

Y_.velosiped = {
  goya: [
    ['🎂', 'Yosh: 14 va 16', 'Velosiped, samokat (individual vosita), arava, hayvon haydash — 14 yoshdan; moped, skuter — 16 yoshdan.'],
    ['➡️', 'Chetki OʻNG tasmada, BIR QATOR', 'Iloji boricha oʻng chetda bir qator; piyodaga xalaqit bermasa yoʻl yoqasida ham.'],
    ['🔔', 'Jihoz: qoʻngʻiroq + tormoz + nur qaytargich', 'Qorongʻida old — oq, orqa — qizil, yon — zargʻaldoq yoki qizil; yoʻlda nur qaytargichli kamzul.'],
    ['🚫', 'Velosipedchiga TAQIQ', 'Rulni ushlamay yurish; odam tashish (7 yoshgacha bola — maxsus oʻrindiqda mumkin); 0,5 m dan chiqqan yuk; velosiped yoʻlkasi bor joyda yoʻlda yurish; tramvayli yoki koʻp tasmali yoʻlda chapga burilish; piyodalar oʻtish joyidan minib oʻtish.'],
    ['🐄', 'Hayvonlar: KUNDUZI, yoʻl yoqasidan', 'Nazoratsiz qoldirish, qorongʻida yoki belgilanmagan joyda haydab oʻtish, yaxshi qoplamali yoʻlda haydash taqiqlanadi.']
  ],
  bandlar: { '165': 'Yosh chegaralari', '166': 'Qayerda harakatlanish', '167': 'Velosiped jihozlari', '168': 'Velosipedchiga taqiqlar', '169': 'Velosiped yoʻlkasi kesishmasida', '170': 'Ot-arava talablari', '171': 'Hayvonlarni haydash', '172': 'Hayvonlar temir yoʻldan', '173': 'Arava va podachiga taqiqlar' },
  guruhlar: [
    { ico: '🚲', n: 'Velosiped va moped', b: ['165', '166', '167', '168', '169'] },
    { ico: '🐎', n: 'Aravalar va hayvonlar', b: ['170', '171', '172', '173'] }
  ],
  raqamlar: {
    zina: [['🚲', 'Velosiped, samokat, arava, hayvon', 'boshqarish', '14 yosh'], ['🛵', 'Moped, skuter, kichik moto', 'boshqarish', '16 yosh']],
    boshqa: [['7 yosh', 'Bola', 'velosipedda faqat maxsus oʻrindiq va oyoq tayanchi bilan'], ['0,5 m', 'Yuk', 'velosipeddan boʻyiga va eniga 0,5 m dan chiqmasin']]
  },
  juftlar: [
    ['velosiped yoʻlkasi bor', 'velosiped yoʻlkasi yoʻq', 'Yoʻlka bor — faqat yoʻlkadan. Yoʻq — qatnov qismining oʻng chetidan, bir qator.'],
    ['velosiped yoʻlkasi × yoʻl', 'velosiped yoʻlkasi × trotuar', 'Yoʻl bilan kesishganda velosipedchi mashinaga yoʻl beradi; trotuar bilan — piyodaga.']
  ],
  kartalar: [
    ['Velosipedni yoʻlda necha yoshdan boshqarish mumkin?', '14 yoshdan', '165-band.'],
    ['Mopedni necha yoshdan boshqarish mumkin?', '16 yoshdan', '165-band.'],
    ['Velosipedchilar qayerda harakatlanadi?', 'Chetki oʻng tasmada, imkon boricha oʻng tomonda, bir qator', '166-band.'],
    ['Qorongʻida velosiped orqasida qanday nur qaytargich boʻladi?', 'Qizil', '167-band; oldida — oq.'],
    ['Velosipedda bolani olib yurish mumkinmi?', 'Faqat 7 yoshgacha, maxsus oʻrindiq va oyoq tayanchi bilan', '168-band.'],
    ['Tramvay yoʻli bor joyda velosipedchi chapga burilishi mumkinmi?', 'Yoʻq', '168-band.'],
    ['Piyodalar oʻtish joyidan velosipedni minib oʻtish mumkinmi?', 'Yoʻq, tushib, yetaklab oʻtiladi', '168-band.'],
    ['Chorrahadan tashqarida velosiped yoʻlkasi yoʻl bilan kesishsa, kim yoʻl beradi?', 'Velosipedchi', '169-band.'],
    ['Hayvonlarni qachon haydash kerak?', 'Asosan kunduzi, yoʻl yoqasidan', '171-band.']
  ],
  hikoya: '14 YOSHLI Vali VELOSIPEDDA ketdi: QOʻNGʻIROQ, TORMOZ soz, orqada QIZIL nur qaytargich. U OʻNG CHETDA, BIR QATOR yurdi, ukasini olmadi — u 9 yoshda. Tramvay yoʻli bor chorrahada CHAPGA BURILMADI — tushib, piyodalar oʻtish joyidan YETAKLAB oʻtdi. Akasi esa 16 YOSHDA MOPED haydaydi. Qishloqda bobosi sigirlarni KUNDUZI, YOʻL YOQASIDAN haydab bordi.',
  tushuntir: ['Velosiped va moped uchun yoshlarni', 'Velosipedchiga nimalar taqiqlanganini']
};

Y_.texnik = {
  goya: [
    ['🛠️', 'Texnik holat QONUNGA mos boʻlsin', 'Roʻyxatdan oʻtkazish va fuqarolik javobgarligini sugʻurtalash muddatida; tashuvchi yoʻlovchi oldidagi javobgarligini ham sugʻurtalaydi.'],
    ['🔢', 'Davlat raqami — majburiy', 'Yuk mashinasi, tirkama va avtobus orqa devoriga raqam yoziladi: balandligi 300 mm, eni 120 mm, chizigʻi 30 mm.'],
    ['🔺', 'Taniqlik belgilari', '«Avtopoyezd», «Turumlangan» (T), «Bolalar guruhini tashish», «Kar haydovchi», «Oʻ» (oʻrgatish), «Tezlik cheklangan», «Xavfli yuk», «Katta oʻlchamli yuk», «Uzun oʻlchamli», «Avariya sababli toʻxtash», ixtiyoriy «Shifokor».'],
    ['⛔', 'Foydalanish TAQIQ', 'Nosozlik (3-ilova); texnik koʻrikdan oʻtmagan; ruxsatsiz qayta jihozlangan; ruxsatsiz mayoqcha yoki tovushli ishora.'],
    ['🧯', '3-ilova: eng koʻp soʻraladigan sonlar', 'Protektor: yengil — 1,6 mm, avtobus — 2,0 mm, yuk — 1,0 mm, moto — 0,8 mm; oldingi oynalar yorugʻlik oʻtkazishi ≥ 70%; aptechka, oʻt oʻchirgich, avariya belgisi, nur qaytargichli kamzul.'],
    ['🟠', 'Mayoqchalar', 'Zargʻaldoq yoki sariq — yoʻl ishi, katta yuk va h.k.; koʻk va qizil — tezkor va maxsus xizmatlar; hammasi guvohnomada koʻrsatiladi.']
  ],
  bandlar: { '174': 'Texnik holat va sugʻurta', '175': 'Davlat raqam belgilari', '176': 'Taniqlik belgilari', '177': 'Egiluvchan ulagich belgisi', '178': 'Qattiq ulagich', '179': 'Foydalanish taqiqlangan hollar', '180': 'Mansabdor shaxslarga taqiqlar', '181': 'Yoʻl holatiga javobgarlar', '182': 'Taʼmirlash joylari', '183': 'DYHXX bilan kelishiladi', '184': 'Sariq va zargʻaldoq mayoqcha', '185': 'Koʻk va qizil mayoqcha', '186': 'Guvohnomada qayd etish' },
  guruhlar: [
    { ico: '🔢', n: 'Hujjat, raqam va belgilar', b: ['174', '175', '176', '177', '178'] },
    { ico: '⛔', n: 'Taqiqlar va masʼullar', b: ['179', '180', '181', '182', '183'] },
    { ico: '🟠', n: 'Chiroq-mayoqchalar', b: ['184', '185', '186'] }
  ],
  raqamlar: {
    zina: [['🏍️', 'Mototsikl, moped', 'protektor kamida', '0,8 mm'], ['🚚', 'N2, N3 yuk, O3, O4 tirkama', 'protektor kamida', '1,0 mm'], ['🚗', 'M1 yengil, N1', 'protektor kamida', '1,6 mm'], ['🚌', 'M2, M3 avtobus', 'protektor kamida', '2,0 mm']],
    boshqa: [
      ['300 × 120 × 30 mm', 'Orqa devordagi raqam', 'balandlik, eni, chiziq yoʻgʻonligi'],
      ['70 %', 'Oldingi va yon oynalar', 'yorugʻlik oʻtkazishi bundan kam boʻlsa — taqiq'],
      ['16 · 25 · 31 %', 'Qoʻl tormozi', 'umumiy · yengil va avtobus · yuk va avtopoyezd qiyalikda ushlab turishi'],
      ['200 × 200 mm', 'Egiluvchan ulagich belgisi', 'qizil-oq diagonal chiziqli bayroqcha'],
      ['1,4 t', '«Avtopoyezd»', 'tirkamali yuk mashinasi va gʻildirakli traktor']
    ]
  },
  juftlar: [
    ['«T» — turumlangan', '«Oʻ» — oʻrgatish', 'Ikkalasi ham qizil hoshiyali oq uchburchak: «T» — shipli shina (orqada), «Oʻ» — oʻquv mashinasi (oldi va orqada).'],
    ['sariq / zargʻaldoq mayoqcha', 'koʻk / qizil mayoqcha', 'Sariq — ogohlantiradi, imtiyoz bermaydi. Koʻk va qizil — tezkor va maxsus xizmat.']
  ],
  kartalar: [
    ['Yengil avtomobil shinasi protektori qancha qolsa foydalanish taqiqlanadi?', '1,6 mm dan kam boʻlsa', '3-ilova 5.1.'],
    ['Avtobus (M2, M3) protektori?', '2,0 mm dan kam boʻlsa — taqiq', '3-ilova 5.1.'],
    ['Mototsikl protektori?', '0,8 mm dan kam boʻlsa — taqiq', '3-ilova 5.1.'],
    ['Oldingi oynaning yorugʻlik oʻtkazishi qanchadan kam boʻlmasligi kerak?', '70 foiz', '3-ilova 7.4.'],
    ['Yengil avtomobilda qanday jihozlar boʻlishi shart?', 'Aptechka, oʻt oʻchirgich, avariya belgisi, nur qaytargichli kamzul', '3-ilova 7.'],
    ['«T» belgisi nimani bildiradi?', 'Turumlangan (shipli) shinalar', '176-band; mashina orqasiga qoʻyiladi.'],
    ['Kar haydovchi belgisi qanday?', 'Sariq doira ichida uchta qora nuqta', '176-band.'],
    ['Texnik koʻrikdan oʻtmagan mashinada yurish mumkinmi?', 'Yoʻq', '179-band.'],
    ['Koʻk va qizil yalt-yalt etuvchi mayoqcha kimga oʻrnatiladi?', 'Tezkor va maxsus xizmat mashinalariga', '185-band.'],
    ['Mayoqcha va tovushli ishora haqidagi maʼlumot qayerda koʻrsatiladi?', 'Roʻyxatdan oʻtkazish guvohnomasida', '186-band.']
  ],
  hikoya: 'ALI mashinasini tekshirdi: SHINADA 1,6 MM dan koʻp naqsh bor, OYNALAR qoraytirilmagan (70 %). Bagajda APTECHKA, OʻT OʻCHIRGICH, AVARIYA BELGISI va SARIQ KAMZUL. Qishda SHIPLI shina qoʻydi — orqaga «T» belgisini yopishtirdi. Avtobusda ishlaydigan akasi shinasiga qaradi — 2 MM kerak! Yoʻlda SARIQ MAYOQCHALI yoʻl mashinasi ketayotgan edi — u ogohlantiradi, lekin imtiyoz bermaydi.',
  tushuntir: ['Protektor chegaralarini toifalar boʻyicha', 'Qaysi hollarda mashinadan foydalanish taqiqlanishini', 'Taniqlik belgilarini']
};

Y_.belgi1 = {
  goya: [
    ['🔺', 'Shakli: UCHBURCHAK, qizil hoshiya', 'Oq (vaqtinchalikda sariq) uchburchak — oldinda xavf bor, sekinlang va ehtiyot boʻling.'],
    ['📏', 'Oldindan ogohlantiradi', 'Belgi xavfli joydan oldinroq turadi — uni koʻrishingiz bilan tezlikni pasaytirib, sharoitga qarab chora koʻrasiz.'],
    ['🧠', 'Rasm nimani koʻrsatsa — xavf shu', 'Belgi ichidagi rasmni «oldinda shu narsa bor» deb oʻqing: bolalar, hayvon, toshlar, burilish.']
  ],
  juftlar: [
    ['1.1 shlagbaumli kesishma', '1.2 shlagbaumsiz kesishma', 'Rasmda TOʻSIQ (panjara) — shlagbaumli; PAROVOZ — shlagbaumsiz.'],
    ['1.13 tik nishablik', '1.14 tik balandlik', 'Uchburchak ichida pastga tushayotgan qiyalik — nishablik; yuqoriga chiqayotgan — balandlik (koʻtarilish).']
  ],
  tushuntir: ['Ogohlantiruvchi belgilar qanday shaklda boʻlishini', 'Ular haydovchidan nimani talab qilishini']
};
Y_.belgi2 = {
  goya: [
    ['🔶', 'ASOSIY YOʻL — sariq romb', '2.1 «Asosiy yoʻl»: siz ustunsiz. 2.2 — asosiy yoʻl tugadi.'],
    ['🛑', 'STOP — toʻxtamasdan oʻtish taqiq', '2.5: toʻxtash chizigʻi oldida (yoʻq boʻlsa — kesishgan qatnov qismi chetida) toʻxtab, yoʻl berasiz.'],
    ['🔻', 'Toʻnkarilgan uchburchak — YOʻL BERING', '2.4: kesishgan yoʻldagilarga yoʻl berasiz.'],
    ['⬆️', 'Tor joyda: QIZIL strelka — siz yoʻl berasiz', '2.6 — qarshidagi ustun; 2.7 — siz ustunsiz (oq strelka katta).']
  ],
  juftlar: [
    ['2.4 «Yoʻl bering»', '2.5 «Toʻxtamasdan harakatlanish taqiqlanadi»', 'Ikkalasida ham yoʻl berasiz. Farqi: STOPda albatta TOʻXTAYSIZ, hatto yoʻl boʻsh boʻlsa ham.'],
    ['2.6 qarshi harakat ustunligi', '2.7 qarshi harakatdan ustunlik', 'Qizil strelka sizniki boʻlsa — siz yoʻl berasiz (2.6). Sizning strelkangiz oq — siz ustunsiz (2.7).']
  ],
  tushuntir: ['Asosiy yoʻl va «Yoʻl bering» farqini', 'STOP belgisida qayerda toʻxtashni']
};
Y_.belgi3 = {
  goya: [
    ['⭕', 'Shakli: DOIRA, qizil hoshiya', 'Taqiqlovchi belgi biror harakatni man qiladi yoki cheklaydi.'],
    ['📍', 'Amal qilish: ENG YAQIN CHORRAHAGACHA', '3.16, 3.20, 3.22, 3.24, 3.26–3.30 belgilaridan keyingi eng yaqin chorrahagacha, chorraha boʻlmasa — aholi punkti oxirigacha. Hovli va dala yoʻllaridan chiqish joyi amalni toʻxtatmaydi.'],
        ['🔚', '«…OXIRI» belgilari — CHEKLOV TUGADI', '3.21, 3.23, 3.25 — tegishli taqiq tugadi; 3.31 — barcha cheklovlarning oxiri.']
  ],
  juftlar: [
    ['3.27 toʻxtash taqiqlangan', '3.28 toʻxtab turish taqiqlangan', 'Ikki qiyshiq chiziq (X) — TOʻXTASH ham taqiq. Bitta chiziq — faqat toʻxtab turish taqiq, qisqa toʻxtash mumkin.'],
    ['3.1 kirish taqiqlangan', '3.2 harakatlanish taqiqlangan', 'Oq chiziqli qizil «gʻisht» — bu tomondan KIRISH taqiq. Oq doira — barcha transportga HARAKAT taqiq.']
  ],
  tushuntir: ['Taqiqlovchi belgi qayergacha amal qilishini', '3.27 va 3.28 farqini']
};
Y_.belgi4 = {
  goya: [
    ['🔵', 'Shakli: KOʻK DOIRA', 'Buyuruvchi belgi nima qilish SHARTLIGINI aytadi.'],
    ['➡️', 'Yoʻnalish belgilari — faqat shu tomonga', '4.1.1 – 4.1.6: ko‘rsatilgan yoʻnalishlardagina harakat.'],
    ['🚲', 'Maxsus yoʻlkalar', '4.5 velosiped yoʻlkasi, 4.6.x piyoda va velosipedchilarning birgalikdagi yoki alohida yoʻlagi.'],
    ['🔢', 'Eng KAM tezlik', '4.7: belgida koʻrsatilgan tezlikdan sekin yurish taqiqlanadi; 4.8 — shu talab tugadi.']
  ],
  juftlar: [
    ['4.7 eng kam tezlik (koʻk doira)', '3.24 yuqori tezlik cheklangan (qizil doira)', 'Koʻk — «kamida shuncha tez». Qizil — «ko‘pi bilan shuncha».'],
    ['4.3 aylanma harakat', '2.1 asosiy yoʻl', '4.3 — aylanma boʻylab yurish shart; ustunlik esa alohida belgilanadi.']
  ],
  tushuntir: ['Buyuruvchi va taqiqlovchi belgi farqini', '4.7 va 3.24 farqini']
};
Y_.belgi5 = {
  goya: [
    ['🟦', 'Shakli: KOʻK TOʻRTBURCHAK', 'Axborot-koʻrsatkich belgilari harakat rejimini oʻrnatadi yoki bekor qiladi, aholi punkti, yoʻnalish haqida xabar beradi.'],
    ['🛣️', 'Yoʻl turlari: boshlanishi / tugashi', '5.1 avtomagistral, 5.3 avtomobillar yoʻli, 5.38 turar joy dahasi — tugashi qizil chiziq bilan ustidan chizilgan.'],
    ['🏙️', 'Aholi punkti: 5.22 OQ fon — shahar qoidalari', '5.22 — aholi punkti qoidalari (70 km/soat va boshqalar) boshlanadi, 5.23 — tugaydi. 5.24 koʻk fonda — faqat nomi, shahar qoidalari amal qilmaydi.'],
    ['🚸', 'Piyodalar oʻtish joyi — 5.16.1, 5.16.2', 'Koʻk kvadrat ichida oq uchburchak va piyoda; 5.48 — baland piyodalar oʻtish joyi.']
  ],
  juftlar: [
    ['5.22 oq fon', '5.24 koʻk fon', 'Oq — aholi punkti talablari amal qiladi (70 km/soat va boshqalar). Koʻk — faqat joy nomi, shahar talablari amal qilmaydi.'],
    ['5.1 avtomagistral', '5.3 avtomobillar uchun moʻljallangan yoʻl', 'Ikkalasi ham tez harakat uchun; avtomagistralda qatʼiyroq taqiqlar bor (121-band: piyoda, velosiped, 40 km/soatdan sekin transport, orqaga yurish).']
  ],
  tushuntir: ['Aholi punkti belgisining oq va koʻk fon farqini', 'Axborot belgilar nimani bildirishini']
};
Y_.belgi6 = {
  goya: [
    ['ℹ️', 'Shakli: KOʻK toʻrtburchak ichida OQ maydon', 'Servis belgilari yoʻl yaqinidagi xizmat obyektlarini koʻrsatadi.'],
    ['⛽', 'Rasm — obyektning oʻzi', 'Kasalxona, yoqilgʻi quyish, telefon, ovqatlanish, mehmonxona, YHX posti va boshqalar.'],
    ['🧭', 'Taqiq ham, buyruq ham emas', 'Bu belgilar faqat axborot beradi — hech narsani majburlamaydi.']
  ],
  juftlar: [['servis belgisi', 'axborot-koʻrsatkich belgisi', 'Ikkalasi ham koʻk. Servis — ichida oq kvadrat va xizmat rasmi; axborot — harakat rejimi haqida.']],
  tushuntir: ['Servis belgilari nimaga xizmat qilishini']
};
Y_.belgi7 = {
  goya: [
    ['➕', 'QOʻSHIMCHA AXBOROT — taxtacha', 'Oq toʻrtburchak taxtacha boshqa belgining amalini aniqlashtiradi yoki cheklaydi.'],
    ['📏', 'Masofa va taʼsir oraligʻi', '7.1 — obyektgacha masofa, 7.2 — taʼsir oraligʻi (qancha davom etadi), 7.3 — taʼsir yoʻnalishi.'],
    ['🚛', 'Kimga va qachon', '7.4 — transport turi; 7.5 — kunlar va vaqt (ish kunlari, dam olish, soatlar): belgi faqat shularga amal qiladi. 7.6 — toʻxtab turish usuli.'],
    ['⚠️', 'Taxtacha alohida turmaydi', 'Doim asosiy belgining ostida — asosiy belgi bilan birga oʻqiladi.']
  ],
  juftlar: [['7.1 obyektgacha masofa', '7.2 taʼsir oraligʻi', '7.1 — «shuncha metrdan keyin boshlanadi». 7.2 — «shuncha metr davom etadi».']],
  tushuntir: ['Qoʻshimcha axborot taxtachasi asosiy belgini qanday oʻzgartirishini']
};

Y_.chiziq = {
  goya: [
    ['➖', 'YOTIQ chiziqlar — oq, yoʻl ustida', 'Tutash chiziqni kesib oʻtish taqiq; uzuq-uzuq — mumkin.'],
    ['🟡', 'SARIQ chiziq — vaqtinchalik yoki taqiq', 'Vaqtinchalik sariq chiziq doimiy oqdan ustun; 1.4 sariq — toʻxtash taqiq, 1.10 — toʻxtab turish taqiq.'],
    ['🦓', '«Zebra» 1.14.1 — piyodalar oʻtish joyi', 'Qatnov qismida oq-qora (yoki oq-sariq) yoʻllar.'],
    ['🔺', '«Akula tishlari» 1.13 — yoʻl bering', 'Uchburchaklar — «Yoʻl bering» belgisi bilan birga chiziq.'],
    ['🏁', 'TIK chiziqlar — inshootlarda', 'Oq-qora (2.x) chiziqlar toʻsiq, ustun, bordyurni koʻrinadigan qiladi.']
  ],
  juftlar: [
    ['1.1 tutash', '1.5 uzuq-uzuq', 'Ikkalasi ham qarshi oqimlarni ajratadi. Tutash — kesib oʻtish taqiq. Uzuq-uzuq — kesib oʻtish mumkin.'],
    ['1.11 qoʻsh: tutash + uzuq', '1.3 qoʻsh tutash', '1.11 — faqat UZUQ tomondan kesish mumkin. 1.3 — hech qaysi tomondan.'],
    ['1.12 toʻxtash chizigʻi', '1.13 «akula tishlari»', '1.12 — svetofor yoki STOPda shu yerda toʻxtaysiz. 1.13 — yoʻl berish kerak boʻlsa, shu yerda toʻxtaysiz.']
  ],
  tushuntir: ['Tutash va uzuq-uzuq chiziq farqini', '1.11 chiziqni qaysi tomondan kesish mumkinligini']
};

Y_.jarima = {
  goya: [
    ['💰', 'BHM — bazaviy hisoblash miqdori', 'Jarimalar BHM ga karrali. Hozir 1 BHM = 440 000 soʻm (2026-yil 1-sentabrdan).'],
    ['🧮', 'Hisoblash: BHM × koeffitsiyent', 'Masalan, 0,5 BHM = 220 000 soʻm; 5 BHM = 2 200 000 soʻm.'],
    ['🚫', 'Eng ogʻiri — mast holatda haydash', 'Katta jarima va haydovchilik huquqidan mahrum qilish.'],
    ['🔁', 'Takrorlansa — ogʻirlashadi', 'Bir yil ichida takror qoidabuzarlik uchun jarima koʻproq, huquqdan mahrum qilish ham mumkin.']
  ],
  raqamlar: { eslatma: '1 BHM = 440 000 soʻm', boshqa: [['0,5 BHM', '220 000 soʻm', 'masalan, xavfsizlik kamari, motoshlem (125-modda)'], ['1 BHM', '440 000 soʻm', ''], ['5 BHM', '2 200 000 soʻm', ''], ['10 BHM', '4 400 000 soʻm', '']] },
  juftlar: [['maʼmuriy ogohlantirish', 'jarima', 'Ayrim yengil qoidabuzarliklarda ogohlantirish yoki jarima — tanlov inspektorda; ogʻirlarida faqat jarima va mahrum qilish.']],
  tushuntir: ['BHM nima ekanini va jarimani qanday hisoblashni']
};

Y_.tibbiy = {
  goya: [
    ['🦺', '1. XAVFSIZLIK — avval', 'Avariya ishorasi, belgi, dvigatelni oʻchirish; oʻzingiz xavfsiz boʻlmasangiz yordam bera olmaysiz.'],
    ['📞', '2. CHAQIRING: 103 · 102 · 101 · 104', '103 — tez yordam, 102 — politsiya, 101 — yongʻin, 104 — gaz.'],
    ['🫁', '3. HUSH va NAFAS', 'Baland chaqirib, yelkadan silkiting; nafasni 10 soniya «koʻr, eshit, his qil». Nafas bor — barqaror yon holat.'],
    ['❤️', '4. Nafas yoʻq — 30 : 2', 'Toʻsh suyagining pastki yarmiga 5–6 sm chuqurlikda, daqiqasiga 100–120 marta; 30 bosish, 2 nafas.'],
    ['🩸', '5. QON — bosim, kerak boʻlsa jgut', 'Avval yaraga bosim; arterial (och qizil, otilib) — jgut yaradan yuqoriga, vaqtini yozing.'],
    ['🦴', '6. SINISH, KUYISH, UMURTQA', 'Shina ikki boʻgʻimni qamrasin; kuyishni 15–20 daqiqa suvda sovuting, pufakni yormang; umurtqa shikastida qimirlatmang.']
  ],
  raqamlar: {
    eslatma: '30 : 2 · 5–6 sm · 100–120 marta',
    boshqa: [
      ['10 soniya', 'Nafasni tekshirish', '«koʻr, eshit, his qil»'],
      ['30 : 2', 'Reanimatsiya', '30 bosish va 2 nafas'],
      ['5–6 sm', 'Bosish chuqurligi', 'kattalarda'],
      ['100–120', 'Bosish tezligi', 'daqiqasiga'],
      ['15–20 daqiqa', 'Kuyish', 'salqin oqar suvda sovutish'],
      ['5 + 5', 'Boʻgʻilish', 'kuraklar orasiga 5 zarba va 5 qorin bosimi']
    ]
  },
  juftlar: [
    ['arterial qon ketish', 'venoz qon ketish', 'Arterial — OCH qizil, OTILIB chiqadi → jgut yaradan yuqoriga. Venoz — TOʻQ qizil, bir tekis → bosuvchi bogʻlam.'],
    ['burundan qon: boshni oldinga', 'boshni orqaga — XATO', 'Boshni orqaga tashlasa qon tomoqqa oqadi.'],
    ['kuyishga: salqin suv', 'yogʻ, muz — XATO', 'Yogʻ va muz qoʻllanmaydi, pufak yorilmaydi, yopishgan kiyim yulinmaydi.']
  ],
  kartalar: [
    ['Avariyada birinchi qadam nima?', 'Hodisa joyida xavfsizlikni taʼminlash', 'Keyin jabrlanganlar holatini baholash va 103 ga qoʻngʻiroq.'],
    ['Tez tibbiy yordam raqami?', '103', '102 — politsiya, 101 — yongʻin, 104 — gaz.'],
    ['Nafas necha soniya tekshiriladi?', '10 soniyagacha', '«Koʻrish, eshitish, his qilish».'],
    ['Hushsiz, lekin nafas olayotgan odamni qanday yotqiziladi?', 'Barqaror yon holatda', 'Nafas yoʻli ochiq qoladi, qusuq tushmaydi.'],
    ['Kattalarda bosish va nafas nisbati?', '30 : 2', 'Xalqaro tavsiya.'],
    ['Koʻkrak qafasi qancha chuqurlikka bosiladi?', '5–6 sm', 'Daqiqasiga 100–120 marta.'],
    ['Kaftlar qayerga qoʻyiladi?', 'Koʻkrak markaziga — toʻsh suyagining pastki yarmiga', ''],
    ['Arterial qon ketishning belgisi?', 'Och qizil qon otilib chiqadi', 'Venoz — toʻq qizil, bir tekis oqadi.'],
    ['Jgut qayerga qoʻyiladi va nima yoziladi?', 'Yaradan yuqoriroqqa, ostiga mato; qoʻyilgan vaqt yoziladi', 'Jgut koʻrinib turishi kerak.'],
    ['Burundan qon ketsa bosh qanday tutiladi?', 'Oldinga egiladi, burunning yumshoq qismi siqiladi', 'Orqaga tashlash — xato.'],
    ['Kuyishda nima qilinadi?', '15–20 daqiqa salqin oqar suv bilan sovutiladi', 'Yogʻ va muz qoʻllanmaydi, pufak yorilmaydi.'],
    ['Umurtqa shikasti gumon qilinsa?', 'Jabrlangan siljitilmaydi, bosh-boʻyin qimirlatilmaydi', 'Faqat yongʻin, portlash kabi bevosita xavfda chiqariladi.'],
    ['Ochiq sinishda suyakni joyiga solish kerakmi?', 'Yoʻq', 'Qon toʻxtatiladi, toza bogʻlam, harakatsizlantirish.'],
    ['Hushsiz odamga suv berish mumkinmi?', 'Yoʻq', 'Nafas yoʻliga tushib boʻgʻiladi.'],
    ['Tok urgan odamga qanday yordam boshlanadi?', 'Oʻz xavfsizligini taʼminlab, tokni uzish yoki quruq dielektrik narsa bilan ajratish', ''],
    ['Boʻgʻilayotgan kattaga yordam?', 'Kuraklar orasiga 5 zarba va 5 qorin bosimi navbatma-navbat', '']
  ],
  hikoya: 'ALI yoʻlda avariyani koʻrdi. Avval AVARIYA ISHORASINI yoqib, BELGI qoʻydi (XAVFSIZLIK). 103 ga qoʻngʻiroq qildi. Jabrlanganni BALAND CHAQIRDI — javob yoʻq; 10 SONIYA nafasini tekshirdi — nafas bor, YON HOLATGA yotqizdi. Ikkinchi odamning oyogʻidan OCH QIZIL qon OTILIB chiqyapti — yaradan YUQORIGA JGUT qoʻyib, VAQTINI yozdi. Haydovchi BOʻYNIDAN shikoyat qildi — uni QIMIRLATMADI.',
  tushuntir: ['Birinchi yordamning tartibini (xavfsizlik → chaqirish → hush → nafas)', 'Reanimatsiya sonlarini (30:2, 5–6 sm, 100–120)', 'Arterial va venoz qon ketish farqini']
};

window.TVID = {umumiy: 1, haydovchi: 1, piyoda: 1, maxsus: 1, svetofor: 1, ishora: 1, manyovr: 1, joylashuv: 1, tezlik: 1, quvish: 1, toxtash: 1, chorraha: 1, piyodaotish: 1, temiryol: 1, magistral: 1, yonalishli: 1, chiroqlar: 1, shatak: 1, tashish: 1, velosiped: 1, texnik: 1, belgi1: 1, belgi2: 1, belgi3: 1, belgi4: 1, belgi5: 1, belgi6: 1, belgi7: 1, chiziq: 1, jarima: 1, tibbiy: 1};
