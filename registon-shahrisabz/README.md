# Registon Shahrisabz — lid sahifa

Fayllar:
- `index.html` — sahifaning o'zi
- `google-apps-script.js` — lidlarni Google Sheets'ga (va xohlasangiz Telegram guruhga) yozadigan kod
- `logo.png` — logotipni shu nom bilan qo'shing
- `banners/` — yuqoridagi banner karusel rasmlari (hammasi 1280×720, 16:9, WEBP). Yangi banner qo'shsangiz, `CONFIG.BANNERS` ro'yxatiga nomini yozing

## 1. Google Sheets
1. Yangi Google Sheets oching, nomi: "Registon Shahrisabz lidlar".
2. Kengaytmalar → Apps Script. `google-apps-script.js` ichidagi kodni qo'yib, saqlang.
3. `testLead` funksiyasini bir marta ishga tushiring (ruxsat so'raydi, bering). Jadvalda "Lidlar" varag'i va test qatori paydo bo'ladi.
4. Joylashtirish (Deploy) → Yangi joylashtirish → Turi: Web app.
   - Kim nomidan: **Men**
   - Kimlar kira oladi: **Hamma (Anyone)**
5. Berilgan `https://script.google.com/macros/s/.../exec` havolani nusxalang.

## 2. Sahifani sozlash
`index.html` ning yuqorisidagi `CONFIG` ni to'ldiring:
- `SCRIPT_URL` — 1-bosqichdagi havola
- `PIXEL_ID` — Meta Events Manager'dagi piksel ID
- `BANNERS` — banner fayllar ro'yxati (kerak bo'lsa ko'paytiring/kamaytiring)
- `COURSES` — formadagi kurslar ro'yxati

## 3. Vercel'ga joylash
1. vercel.com da GitHub bilan ro'yxatdan o'ting.
2. Eng oson yo'l: GitHub'da yangi repo oching, shu papkadagi fayllarni yuklang, keyin Vercel → Add New → Project → shu repo → Deploy.
3. Manzil `registon-shahrisabz.vercel.app` ko'rinishida bo'ladi. Keyin o'z domeningizni ulash mumkin.
4. Har safar GitHub'da fayl o'zgarsa, Vercel sahifani o'zi yangilaydi.

## 4. Reklamada havolalar
Har video uchun alohida havola bering, shunda jadvaldagi "manba" ustunida qaysi video lid olib kelgani ko'rinadi:

| Video | Havola |
|---|---|
| Kids | `.../?kurs=kids&src=kids_video` |
| Ona tili sertifikat | `.../?kurs=abt&src=onatili_video` |
| General English | `.../?kurs=general&src=english_video` |
| Umumiy qabul | `.../?src=umumiy_video` |
| Rus tilidagi reklama | `.../?lang=ru&src=ru_video` |
| Instagram bio | `.../?src=insta_bio` |
| Telegram kanal | `.../?src=telegram` |

`kurs=` forma ichida yo'nalishni oldindan tanlab qo'yadi.

## 5. Menejer uchun
Jadvaldagi "holat" ustuniga yozib boring: Yangi → Qo'ng'iroq qilindi → Sinovga yozildi → Keldi → To'ladi / Rad etdi. "izoh" ustuniga sababni yozing. Shu ma'lumot oylik hisobot uchun kerak bo'ladi.
