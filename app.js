
const allVariants = {
  1: [
    { q: "Kompyuter grafikasining asosiy ikki turi qaysilar?", opts: ["2D va 3D grafik","Rastrli va vektorli grafik","Tasvirli va matnli grafik","Animatsion va statik grafik"], ans: 1 },
    { q: "Rastrli tasvirni kattalashtirganda nima kuzatiladi?", opts: ["Sifati oshadi","Sifati o'zgarmaydi","Aniqligi yo'qoladi va piksellashadi","Chiziqlar tekislanadi"], ans: 2 },
    { q: "Adobe Photoshop dasturida asosiy ishchi qatlam qanday nomlanadi?", opts: ["Qatlam (Layer)","Sahifa (Page)","Freym (Frame)","Kontur (Stroke)"], ans: 0 },
    { q: "Photoshop dasturida tasvirning ranglarini to'g'irlash imkoniyati qayerda joylashgan?", opts: ["Filter menyusida","Layer menyusida","Image -> Adjustments bo'limida","Select menyusida"], ans: 2 },
    { q: "Corel Draw dasturida yaratilgan fayl qanday kengaytmaga ega?", opts: [".psd",".cdr",".mp3",".txt"], ans: 1 },
    { q: "Adobe Illustrator dasturida yangi hujjat yaratish uchun qaysi menyu bandi tanlanadi?", opts: ["File -> New","Edit -> New","Object -> New","View -> New"], ans: 0 },
    { q: "Photoshopda matn yozish uchun qaysi vosita ishlatiladi?", opts: ["Brush Tool","Type Tool (Matn vositasi)","Eraser Tool","Gradient Tool"], ans: 1 },
    { q: "Photoshopda \"Bevel and Emboss\" stillasi nima beradi?", opts: ["Matnni xira qiladi","Matnga hajm va bo'rtma effekt beradi","Matn rangini o'zgartiradi","Matnni aylantiradi"], ans: 1 },
    { q: "Photoshopda ob'ektni erkin o'lchamini o'zgartirish uchun qaysi buyruq ishlatiladi?", opts: ["Image Size","Free Transform (Erkin transformatsiya)","Canvas Size","Crop"], ans: 1 },
    { q: "\"Gaussian Blur\" filtri asosan nima uchun ishlatiladi?", opts: ["Tasvirni aniqroq qilish","Tasvirni xiralashtirish va mayinlashtirish","Tasvirga shovqin qo'shish","Tasvir ranglarini yorqinlashtirish"], ans: 1 },
    { q: "Corel Drawda to'rtburchak shakl yaratish uchun qaysi vosita ishlatiladi?", opts: ["Ellipse Tool","Rectangle Tool","Text Tool","Polygon Tool"], ans: 1 },
    { q: "Corel Drawda \"PowerClip\" funksiyasi nima uchun ishlatiladi?", opts: ["Matn yozish uchun","Bir ob'ektni boshqa ob'ekt ichiga joylashtirish uchun","Chiziq chizish uchun","Rang tanlash uchun"], ans: 1 },
    { q: "Adobe Illustratorda banner o'lchamini sozlash uchun qaysi panel ishlatiladi?", opts: ["Color Panel","Artboard Panel","Layers Panel","Brushes Panel"], ans: 1 },
    { q: "Adobe Illustratorda \"Pathfinder\" paneli nima uchun ishlatiladi?", opts: ["Matn yozish uchun","Bir nechta shakllarni birlashtirish yoki kesish uchun","Rang tanlash uchun","Masshtabni o'zgartirish uchun"], ans: 1 },
    { q: "Sun'iy intellekt (SI) nima?", opts: ["Odam tomonidan boshqariladigan dastur","Mashinalarning inson kabi fikrlash va o'rganish qobiliyati","Oddiy kalkulyator","Matn muharriri"], ans: 1 },
    { q: "Adobe dasturlarida sun'iy intellekt qanday nom bilan ataladi?", opts: ["Sensei","Adobe AI","Firefly","Corel AI"], ans: 2 },
    { q: "Photoshop interfeysida vositalar paneli qayerda joylashgan?", opts: ["Yuqori qismda (menyu ostida)","O'ng tomonda","Chap tomonda","Pastki qismda"], ans: 2 },
    { q: "Photoshopda \"Layers\" paneli qanday vazifani bajaradi?", opts: ["Ranglarni sozlash","Qatlamlarni boshqarish (yaratish, o'chirish, tartiblash)","Matn yozish","Filtrlarni qo'llash"], ans: 1 },
    { q: "Photoshopda yozilgan matnning shriftini qayerda o'zgartirish mumkin?", opts: ["Layers panelida","Yuqori qismdagi sozlamalar panelida (Options bar)","History panelida","Color panelida"], ans: 1 },
    { q: "Photoshopda matnni qiyshaytirish (egri chiziq bo'ylab yozish) uchun qaysi funksiya ishlatiladi?", opts: ["Warp Text (Matnni bukish)","Drop Shadow","Bevel and Emboss","Stroke"], ans: 0 },
    { q: "Corel Draw dasturida yangi hujjat yaratish uchun qaysi buyruq ishlatiladi?", opts: ["File -> New","File -> Open","File -> Close","File -> Save"], ans: 0 },
    { q: "Corel Draw interfeysida \"Toolbox\" qayerda joylashgan?", opts: ["Oynaning yuqori qismida","Oynaning pastki qismida","Oynaning chap tomonida","Oynaning o'rtasida"], ans: 2 },
    { q: "Corel Drawda yulduzcha shaklini yaratish uchun qaysi vosita qulay?", opts: ["Rectangle Tool","Ellipse Tool","Star Tool (Yulduz vositasi)","Table Tool"], ans: 2 },
    { q: "Corel Drawda \"Extrude\" effekti yordamida nima hosil qilinadi?", opts: ["Matnga soya berish","2D ob'ektga 3D ko'rinishi berish","Matnni aylantirish","Shakl rangini o'zgartirish"], ans: 1 },
    { q: "Illustratorda ish maydoni (sahifa) qanday nomlanadi?", opts: ["Layer","Stage","Artboard (Ish maydoni)","Canvas"], ans: 2 },
  ],
  2: [
    { q: "Rastrli grafika asosida nima yotadi?", opts: ["Matematik formulalar","Chiziqlar va egri chiziqlar","Piksellar (nuqtalar)","Ob'ektlar"], ans: 2 },
    { q: "Quyidagilardan qaysi biri vektorli grafika formati?", opts: ["JPEG","PNG","SVG","BMP"], ans: 2 },
    { q: "Adobe Photoshop qanday grafik muharriri hisoblanadi?", opts: ["Vektorli","Rastrli","3D","Matnli"], ans: 1 },
    { q: "Photoshopda \"Magic Wand\" vositasi nima uchun ishlatiladi?", opts: ["Matn yozish uchun","Bir xil rangdagi sohalarni tanlash uchun","Chiziq chizish uchun","Ob'ektni o'chirish uchun"], ans: 1 },
    { q: "Adobe Illustrator qanday grafik muharriri hisoblanadi?", opts: ["Rastrli","Vektorli","Video muharrir","Audio muharrir"], ans: 1 },
    { q: "Corel Draw dasturining asosiy xususiyati nimada?", opts: ["Fotosuratlarni qayta ishlash","Video tahrirlash","Vektorli shakllar va matnlar bilan ishlash","Ovoz yozish"], ans: 2 },
    { q: "Photoshopdagi filtrlar qanday vazifani bajaradi?", opts: ["Matnni o'chiradi","Hujjatni saqlaydi","Tasvirga turli xil maxsus effektlar beradi","Dasturni yopadi"], ans: 2 },
    { q: "Quyidagilardan qaysi biri Photoshopda matn uchun stil hisoblanadi?", opts: ["Gaussian Blur","Outer Glow (Tashqi nur)","Sharpen","Despeckle"], ans: 1 },
    { q: "Photoshopda \"Motion Blur\" filtri qanday effekt yaratadi?", opts: ["Ob'ektni o'tkirlashtiradi","Ob'ektni harakatdagi kabi xiralashtiradi","Ob'ektga rang qo'shadi","Ob'ektni nusxalaydi"], ans: 1 },
    { q: "Bir nechta qatlamlarni bitta qatlamga birlashtirish uchun qaysi buyruq ishlatiladi?", opts: ["Merge Layers","New Layer","Duplicate Layer","Delete Layer"], ans: 0 },
    { q: "Corel Drawda ob'ektga gradient to'ldirish berish uchun qaysi vosita ishlatiladi?", opts: ["Fountain Fill (Gradient to'ldirish)","Uniform Fill","Pattern Fill","Texture Fill"], ans: 0 },
    { q: "Corel Drawda \"Blend Tool\" yordamida nima qilish mumkin?", opts: ["Ikki ob'ekt o'rtasida silliq o'tish hosil qilish","Ob'ektni aylantirish","Ob'ektni kesish","Ob'ekt rangini o'zgartirish"], ans: 0 },
    { q: "Illustratorda banner uchun fon rangi berishda qaysi vosita qulay?", opts: ["Pen Tool","Rectangle Tool va Fill rangi","Type Tool","Eyedropper Tool"], ans: 1 },
    { q: "Adobe Illustratorda \"Align\" paneli yordamida nima qilinadi?", opts: ["Ob'ektlarni bir-biriga yoki artboardga nisbatan tekislash","Ranglarni aralashtirish","Matn o'lchamini o'zgartirish","Chiziq chizish"], ans: 0 },
    { q: "Quyidagilardan qaysi biri sun'iy intellekt misoli?", opts: ["Microsoft Word","Photoshop filtrlari","ChatGPT (matn yaratuvchi chatbot)","Windows kalkulyatori"], ans: 2 },
    { q: "\"Machine Learning\" deganda nima tushuniladi?", opts: ["Kompyuterga yangi dastur o'rnatish","Kompyuterning ma'lumotlardan o'rganib, o'zini yaxshilashi","Kompyuterni qo'lda boshqarish","Internetdan fayl yuklab olish"], ans: 1 },
    { q: "Photoshopda rasmni kesish (qirqish) uchun qaysi vosita ishlatiladi?", opts: ["Brush Tool","Crop Tool (Kesish vositasi)","Eraser Tool","Move Tool"], ans: 1 },
    { q: "Photoshopda asboblar ustida sichqoncha bilan bir necha soniya turilsa nima bo'ladi?", opts: ["Asbob ishga tushadi","Asbob o'chadi","Shu guruhdagi yashirin asboblar nomi chiqadi","Dastur yopiladi"], ans: 2 },
    { q: "Photoshopda matn yozishni boshlash uchun avval nima qilish kerak?", opts: ["Type Tool ni tanlash va rasm ustiga bosish","Brush Tool ni tanlash","Move Tool ni tanlash","Gradient Tool ni tanlash"], ans: 0 },
    { q: "Photoshopda matn rangini o'zgartirishda qaysi paneldan foydalaniladi?", opts: ["Swatches paneli yoki Color paneli","Layers paneli","Channels paneli","Paths paneli"], ans: 0 },
    { q: "Corel Drawda tayyor shablon asosida tashrif qog'ozi yaratish uchun qaysi buyruq tanlanadi?", opts: ["File -> Open Template","File -> New from Template","Tools -> Options","Window -> Templates"], ans: 1 },
    { q: "Corel Drawda ish maydonining o'lchamlarini sozlash qayerda amalga oshiriladi?", opts: ["Tools -> Options -> Document -> Page Size","View -> Page Size","Edit -> Page Size","Text -> Page Size"], ans: 0 },
    { q: "Corel Drawda \"Drop Shadow\" vositasi qanday ishlaydi?", opts: ["Matnni o'chiradi","Tanlangan ob'ektga soya qo'shadi","Yangi shakl yaratadi","Matnni formatlaydi"], ans: 1 },
    { q: "Corel Drawda \"Contour\" effekti nima beradi?", opts: ["Ob'ekt atrofiga bir necha qavatli kontur hoshiya qo'shadi","Ob'ektni aylantiradi","Ob'ektni oynaday qiladi","Matnni jadvalga aylantiradi"], ans: 0 },
    { q: "Adobe Illustrator ishga tushganda ochiladigan asosiy ekran qanday nomlanadi?", opts: ["Home Screen (Boshlang'ich ekran)","Drawing Board","Main Menu","Control Panel"], ans: 0 },
  ],
  3: [
    { q: "Vektorli grafika asosan qayerda ishlatiladi?", opts: ["Fon rasmlari uchun","Logotip va brend kitoblar yaratishda","Fotografiyada","Murakkab fotosuratlarni tahrirlashda"], ans: 1 },
    { q: "Vektorli tasvir negizida nima yotadi?", opts: ["Nuqtalar","Matematik chiziqlar va egri chiziqlar (yo'nalishlar)","Rangli kvadratlar","Piksellar massivi"], ans: 1 },
    { q: "Photoshop dasturida tasvirning ma'lum bir qismini ajratib olish uchun qaysi vosita ishlatiladi?", opts: ["Gradient","Tanlov vositalari (Marquee, Lasso)","Matn yozish","Cho'tka"], ans: 1 },
    { q: "Photoshop faylining asosiy (manba) kengaytmasi qaysi?", opts: [".cdr",".psd",".ai",".mp4"], ans: 1 },
    { q: "Quyidagilardan qaysi biri Adobe Illustrator vositalaridan biri emas?", opts: ["Pen (Qalam)","Shape (Shakl)","Type (Matn)","Healing Brush (Davo cho'tkasi)"], ans: 3 },
    { q: "Adobe Illustrator dasturida ob'ekt rangini o'zgartirish uchun qaysi panel ishlatiladi?", opts: ["Color panel (Ranglar paneli)","Stroke panel","Paragraph panel","Layers panel"], ans: 0 },
    { q: "Photoshopda matnga soya effekti berish uchun qaysi usul qo'llaniladi?", opts: ["Filter -> Blur","Layer Style -> Drop Shadow","Image -> Adjustments","Edit -> Transform"], ans: 1 },
    { q: "Photoshopda \"Stroke\" stillasi nima vazifani bajaradi?", opts: ["Matn ichiga rang to'ldiradi","Matn chetiga hoshiya (ramka) chizadi","Matnni yumaloqlaydi","Matnni qiyshaytiradi"], ans: 1 },
    { q: "Photoshopda ob'ektni fonidan ajratib olish uchun qaysi vosita eng qulay?", opts: ["Brush Tool","Quick Selection Tool","Paint Bucket Tool","Eyedropper Tool"], ans: 1 },
    { q: "Photoshopda \"Emboss\" filtri yordamida nima hosil qilinadi?", opts: ["Ob'ektni rangli qilish","Ob'ektni botiq-bo'rtma ko'rinishiga keltirish","Ob'ektni kesish","Ob'ektni yopishtirish"], ans: 1 },
    { q: "Tashrif qog'ozi yaratishda matn qo'shish uchun qaysi vosita kerak?", opts: ["Shape Tool","Text Tool (Matn vositasi)","Pick Tool","Bezier Tool"], ans: 1 },
    { q: "Corel Drawda ob'ektni nusxalash uchun qaysi tugmalar birikmasi ishlatiladi?", opts: ["Ctrl+X","Ctrl+C","Ctrl+V","Ctrl+Z"], ans: 1 },
    { q: "Banner matniga effekt berish uchun qaysi menyudan foydalaniladi?", opts: ["Filter menyusi","Effect menyusi (Effekt menyusi)","View menyusi","Select menyusi"], ans: 1 },
    { q: "Illustratorda tayyor bannerni web uchun saqlashda qaysi format eng maqbul?", opts: [".ai",".psd",".cdr",".jpg yoki .png"], ans: 3 },
    { q: "Sun'iy intellekt yordamida Photoshopda nima qilish mumkin?", opts: ["Faqat matn yozish","Bir necha soniyada tasvir yaratish yoki fondagi ob'ektni olib tashlash","Kompyuterni o'chirish","Dasturni yangilash"], ans: 1 },
    { q: "Adobe dasturlarida SI vositalari asosan qanday maqsadda ishlatiladi?", opts: ["Dizayn jarayonini tezlashtirish va soddalashtirish","Kompyuter xotirasini tozalash","Internet tezligini oshirish","Yangi shrift o'rnatish"], ans: 0 },
    { q: "Photoshopda rasm rangini qizil rangdan ko'k rangga o'zgartirish uchun qaysi buyruqdan foydalaniladi?", opts: ["Image -> Adjustments -> Hue/Saturation","Filter -> Blur","Edit -> Cut","Layer -> New"], ans: 0 },
    { q: "Photoshopda tasvirning yorqinligi va kontrastini sozlash buyrug'i qayerda joylashgan?", opts: ["Filter menyusida","Image -> Adjustments -> Brightness/Contrast","Layer menyusida","Select menyusida"], ans: 1 },
    { q: "Photoshopda matn qatlamiga \"Gradient Overlay\" stilini qo'llash uchun qayerdan boshlanadi?", opts: ["Filter -> Stylize","Layer -> Layer Style -> Gradient Overlay","Edit -> Fill","Image -> Mode"], ans: 1 },
    { q: "Photoshopda matnga \"Outer Glow\" effekti qo'llansa nima bo'ladi?", opts: ["Matn ichi nur bilan to'ladi","Matn chetlaridan nur taraladi","Matn xira bo'ladi","Matn ko'rinmay qoladi"], ans: 1 },
    { q: "Corel Draw dasturi ishga tushganda asosiy oyna qanday nomlanadi?", opts: ["Ish stoli","Grafika oynasi","Ish maydoni (Workspace)","Kontrol paneli"], ans: 2 },
    { q: "Corel Drawda sahifadagi barcha ob'ektlarni tanlash uchun qaysi tugmalar birikmasi ishlatiladi?", opts: ["Ctrl+A","Ctrl+C","Ctrl+V","Ctrl+Z"], ans: 0 },
    { q: "Corel Drawda oddiy matnni \"Artistic Text\" ga aylantirish uchun nima qilish kerak?", opts: ["Text -> Convert to Artistic Text","Arrange -> Convert to Curves","Effects -> Artistic Media","Bitmaps -> Convert to Bitmap"], ans: 0 },
    { q: "Corel Drawda matnni egri chiziq bo'ylab joylashtirish mumkinmi?", opts: ["Ha, \"Fit Text to Path\" buyrug'i bilan","Yo'q, bu imkoniyat yo'q","Faqat ingliz tilidagi matnlar uchun","Faqat 3D effekt bilan"], ans: 0 },
    { q: "Adobe Illustratorda ob'ekt rangini tanlash uchun qaysi paneldan foydalaniladi?", opts: ["Brushes paneli","Symbols paneli","Color paneli (Rang paneli)","Links paneli"], ans: 2 },
  ],
  4: [
    { q: "Quyidagilardan qaysi biri rastrli grafika formati?", opts: ["CDR","AI","JPEG","EPS"], ans: 2 },
    { q: "Kompyuter grafikasining asosiy ikki turi qaysilar?", opts: ["2D va 3D grafik","Rastrli va vektorli grafik","Tasvirli va matnli grafik","Animatsion va statik grafik"], ans: 1 },
    { q: "Photoshop dasturida xatoni qaytarish (bekor qilish) uchun qaysi tugmalar birikmasi ishlatiladi?", opts: ["Ctrl+S","Ctrl+C","Ctrl+Z","Ctrl+V"], ans: 2 },
    { q: "Adobe Photoshop dasturida asosiy ishchi qatlam qanday nomlanadi?", opts: ["Qatlam (Layer)","Sahifa (Page)","Freym (Frame)","Kontur (Stroke)"], ans: 0 },
    { q: "Corel Draw dasturida ob'ektni gruppalash uchun qaysi tugmalar birikmasi ishlatiladi?", opts: ["Ctrl+G","Ctrl+D","Ctrl+L","Ctrl+R"], ans: 0 },
    { q: "Corel Draw dasturida yaratilgan fayl qanday kengaytmaga ega?", opts: [".psd",".cdr",".mp3",".txt"], ans: 1 },
    { q: "Photoshopda \"Gradient Overlay\" stillasi yordamida nima qilish mumkin?", opts: ["Matnga bir rangdan ikkinchi rangga o'tuvchi to'ldirish berish","Matnni yoysimon qilish","Matn atrofiga ramka qo'shish","Matnni o'chirish"], ans: 0 },
    { q: "Photoshopda matn yozish uchun qaysi vosita ishlatiladi?", opts: ["Brush Tool","Type Tool (Matn vositasi)","Eraser Tool","Gradient Tool"], ans: 1 },
    { q: "Photoshopda \"Drop Shadow\" stillasi ob'ektga qanday effekt beradi?", opts: ["Ob'ektni yorqin qiladi","Ob'ekt orqasiga soya qo'shadi","Ob'ektni aylantiradi","Ob'ektni oynaday qiladi"], ans: 1 },
    { q: "Photoshopda ob'ektni erkin o'lchamini o'zgartirish uchun qaysi buyruq ishlatiladi?", opts: ["Image Size","Free Transform (Erkin transformatsiya)","Canvas Size","Crop"], ans: 1 },
    { q: "Corel Drawda ob'ektning kontur qalinligini qayerda o'zgartirish mumkin?", opts: ["Fill tool","Outline pen (Kontur qalami)","Text tool","Zoom tool"], ans: 1 },
    { q: "Corel Drawda to'rtburchak shakl yaratish uchun qaysi vosita ishlatiladi?", opts: ["Ellipse Tool","Rectangle Tool","Text Tool","Polygon Tool"], ans: 1 },
    { q: "Banner dizayniga tashqi rasmlarni qo'shish uchun qaysi buyruq ishlatiladi?", opts: ["File -> Open","File -> Place (Fayl -> Joylashtirish)","File -> Save","File -> Export"], ans: 1 },
    { q: "Adobe Illustratorda banner o'lchamini sozlash uchun qaysi panel ishlatiladi?", opts: ["Color Panel","Artboard Panel","Layers Panel","Brushes Panel"], ans: 1 },
    { q: "Sun'iy intellekt yordamida matnli tavsifdan rasm yaratish jarayoni qanday nomlanadi?", opts: ["Matn muharriri","Texnik rasm","Tahrirlash","Generativ tasvir yaratish (Text-to-Image)"], ans: 3 },
    { q: "Sun'iy intellekt (SI) nima?", opts: ["Odam tomonidan boshqariladigan dastur","Mashinalarning inson kabi fikrlash va o'rganish qobiliyati","Oddiy kalkulyator","Matn muharriri"], ans: 1 },
    { q: "Photoshopda \"History\" paneli nima uchun kerak?", opts: ["Rasm tarixini ko'rish va oldingi qadamlarga qaytish uchun","Yangi qatlam yaratish uchun","Rasmni saqlash uchun","Rasmni chop etish uchun"], ans: 0 },
    { q: "Photoshop interfeysida vositalar paneli qayerda joylashgan?", opts: ["Yuqori qismda (menyu ostida)","O'ng tomonda","Chap tomonda","Pastki qismda"], ans: 2 },
    { q: "Photoshopda matn o'lchamini oshirishning eng tez usuli qaysi?", opts: ["Filter -> Other -> Maximum","Matnni tanlab, Ctrl+T (Free Transform) va burchaklarini tortish","Image -> Image Size","Edit -> Scale"], ans: 1 },
    { q: "Photoshopda yozilgan matnning shriftini qayerda o'zgartirish mumkin?", opts: ["Layers panelida","Yuqori qismdagi sozlamalar panelida (Options bar)","History panelida","Color panelida"], ans: 1 },
    { q: "Corel Drawda masshtabni o'zgartirish uchun qaysi vosita ishlatiladi?", opts: ["Pick Tool","Zoom Tool (Masshtab vositasi)","Text Tool","Shape Tool"], ans: 1 },
    { q: "Corel Draw dasturida yangi hujjat yaratish uchun qaysi buyruq ishlatiladi?", opts: ["File -> New","File -> Open","File -> Close","File -> Save"], ans: 0 },
    { q: "Corel Drawda \"Envelope\" vositasi yordamida matnni qanday o'zgartirish mumkin?", opts: ["Rangini o'zgartirish","Matnni turli xil qoliplar bo'yicha burish va deformatsiyalash","O'lchamini oshirish","Nusxalash"], ans: 1 },
    { q: "Corel Drawda yulduzcha shaklini yaratish uchun qaysi vosita qulay?", opts: ["Rectangle Tool","Ellipse Tool","Star Tool (Yulduz vositasi)","Table Tool"], ans: 2 },
    { q: "Adobe Illustratorda \"Eyedropper Tool\" vositasi qanday vazifani bajaradi?", opts: ["Rasm chizadi","Bir ob'ekt rangidan boshqa ob'ektga rang ko'chiradi (nusxalaydi)","Ob'ektni o'chiradi","Yangi qatlam yaratadi"], ans: 1 },
  ],
  5: [
    { q: "Rastrli grafika asosida nima yotadi?", opts: ["Matematik formulalar","Chiziqlar va egri chiziqlar","Piksellar (nuqtalar)","Ob'ektlar"], ans: 2 },
    { q: "Rastrli tasvirni kattalashtirganda nima kuzatiladi?", opts: ["Sifati oshadi","Sifati o'zgarmaydi","Aniqligi yo'qoladi va piksellashadi","Chiziqlar tekislanadi"], ans: 2 },
    { q: "Photoshopda \"Magic Wand\" vositasi nima uchun ishlatiladi?", opts: ["Matn yozish uchun","Bir xil rangdagi sohalarni tanlash uchun","Chiziq chizish uchun","Ob'ektni o'chirish uchun"], ans: 1 },
    { q: "Photoshop dasturida tasvirning ranglarini to'g'irlash imkoniyati qayerda joylashgan?", opts: ["Filter menyusida","Layer menyusida","Image -> Adjustments bo'limida","Select menyusida"], ans: 2 },
    { q: "Adobe Illustrator qanday grafik muharriri hisoblanadi?", opts: ["Rastrli","Vektorli","Video muharrir","Audio muharrir"], ans: 1 },
    { q: "Adobe Illustrator dasturida ob'ekt rangini o'zgartirish uchun qaysi panel ishlatiladi?", opts: ["Color panel (Ranglar paneli)","Stroke panel","Paragraph panel","Layers panel"], ans: 0 },
    { q: "Photoshopda \"Bevel and Emboss\" stillasi nima beradi?", opts: ["Matnni xira qiladi","Matnga hajm va bo'rtma effekt beradi","Matn rangini o'zgartiradi","Matnni aylantiradi"], ans: 1 },
    { q: "Photoshopdagi filtrlar qanday vazifani bajaradi?", opts: ["Matnni o'chiradi","Hujjatni saqlaydi","Tasvirga turli xil maxsus effektlar beradi","Dasturni yopadi"], ans: 2 },
    { q: "\"Gaussian Blur\" filtri asosan nima uchun ishlatiladi?", opts: ["Tasvirni aniqroq qilish","Tasvirni xiralashtirish va mayinlashtirish","Tasvirga shovqin qo'shish","Tasvir ranglarini yorqinlashtirish"], ans: 1 },
    { q: "Photoshopda \"Motion Blur\" filtri qanday effekt yaratadi?", opts: ["Ob'ektni o'tkirlashtiradi","Ob'ektni harakatdagi kabi xiralashtiradi","Ob'ektga rang qo'shadi","Ob'ektni nusxalaydi"], ans: 1 },
    { q: "Corel Drawda ob'ektga gradient to'ldirish berish uchun qaysi vosita ishlatiladi?", opts: ["Fountain Fill (Gradient to'ldirish)","Uniform Fill","Pattern Fill","Texture Fill"], ans: 0 },
    { q: "Corel Drawda \"PowerClip\" funksiyasi nima uchun ishlatiladi?", opts: ["Matn yozish uchun","Bir ob'ektni boshqa ob'ekt ichiga joylashtirish uchun","Chiziq chizish uchun","Rang tanlash uchun"], ans: 1 },
    { q: "Adobe Illustratorda \"Pathfinder\" paneli nima uchun ishlatiladi?", opts: ["Matn yozish uchun","Bir nechta shakllarni birlashtirish yoki kesish uchun","Rang tanlash uchun","Masshtabni o'zgartirish uchun"], ans: 1 },
    { q: "Adobe Illustratorda \"Align\" paneli yordamida nima qilinadi?", opts: ["Ob'ektlarni bir-biriga yoki artboardga nisbatan tekislash","Ranglarni aralashtirish","Matn o'lchamini o'zgartirish","Chiziq chizish"], ans: 0 },
    { q: "Quyidagilardan qaysi biri sun'iy intellekt misoli?", opts: ["Microsoft Word","Photoshop filtrlari","ChatGPT (matn yaratuvchi chatbot)","Windows kalkulyatori"], ans: 2 },
    { q: "Adobe dasturlarida sun'iy intellekt qanday nom bilan ataladi?", opts: ["Sensei","Adobe AI","Firefly","Corel AI"], ans: 2 },
    { q: "Photoshopda rasmni kesish (qirqish) uchun qaysi vosita ishlatiladi?", opts: ["Brush Tool","Crop Tool (Kesish vositasi)","Eraser Tool","Move Tool"], ans: 1 },
    { q: "Photoshopda \"Layers\" paneli qanday vazifani bajaradi?", opts: ["Ranglarni sozlash","Qatlamlarni boshqarish (yaratish, o'chirish, tartiblash)","Matn yozish","Filtrlarni qo'llash"], ans: 1 },
    { q: "Photoshopda matn rangini o'zgartirishda qaysi paneldan foydalaniladi?", opts: ["Swatches paneli yoki Color paneli","Layers paneli","Channels paneli","Paths paneli"], ans: 0 },
    { q: "Photoshopda matnni qiyshaytirish (egri chiziq bo'ylab yozish) uchun qaysi funksiya ishlatiladi?", opts: ["Warp Text (Matnni bukish)","Drop Shadow","Bevel and Emboss","Stroke"], ans: 0 },
    { q: "Corel Draw interfeysida \"Toolbox\" qayerda joylashgan?", opts: ["Oynaning yuqori qismida","Oynaning pastki qismida","Oynaning chap tomonida","Oynaning o'rtasida"], ans: 2 },
    { q: "Corel Drawda tayyor shablon asosida tashrif qog'ozi yaratish uchun qaysi buyruq tanlanadi?", opts: ["File -> Open Template","File -> New from Template","Tools -> Options","Window -> Templates"], ans: 1 },
    { q: "Corel Drawda \"Extrude\" effekti yordamida nima hosil qilinadi?", opts: ["Matnga soya berish","2D ob'ektga 3D ko'rinishi berish","Matnni aylantirish","Shakl rangini o'zgartirish"], ans: 1 },
    { q: "Corel Drawda \"Drop Shadow\" vositasi qanday ishlaydi?", opts: ["Matnni o'chiradi","Tanlangan ob'ektga soya qo'shadi","Yangi shakl yaratadi","Matnni formatlaydi"], ans: 1 },
    { q: "Illustratorda \"Pen Tool\" asosan nima uchun ishlatiladi?", opts: ["Matn yozish uchun","Aniq va murakkab kontur chizish uchun","Rang to'ldirish uchun","O'chirish uchun"], ans: 1 },
  ],
  6: [
    { q: "Vektorli grafika asosan qayerda ishlatiladi?", opts: ["Fon rasmlari uchun","Logotip va brend kitoblar yaratishda","Fotografiyada","Murakkab fotosuratlarni tahrirlashda"], ans: 1 },
    { q: "Vektorli tasvir negizida nima yotadi?", opts: ["Nuqtalar","Matematik chiziqlar va egri chiziqlar (yo'nalishlar)","Rangli kvadratlar","Piksellar massivi"], ans: 1 },
    { q: "Adobe Photoshop qanday grafik muharriri hisoblanadi?", opts: ["Vektorli","Rastrli","3D","Matnli"], ans: 1 },
    { q: "Photoshop faylining asosiy (manba) kengaytmasi qaysi?", opts: [".cdr",".psd",".ai",".mp4"], ans: 1 },
    { q: "Quyidagilardan qaysi biri Adobe Illustrator vositalaridan biri emas?", opts: ["Pen (Qalam)","Shape (Shakl)","Type (Matn)","Healing Brush (Davo cho'tkasi)"], ans: 3 },
    { q: "Corel Draw dasturining asosiy xususiyati nimada?", opts: ["Fotosuratlarni qayta ishlash","Video tahrirlash","Vektorli shakllar va matnlar bilan ishlash","Ovoz yozish"], ans: 2 },
    { q: "Photoshopda \"Gradient Overlay\" stillasi yordamida nima qilish mumkin?", opts: ["Matnga bir rangdan ikkinchi rangga o'tuvchi to'ldirish berish","Matnni yoysimon qilish","Matn atrofiga ramka qo'shish","Matnni o'chirish"], ans: 0 },
    { q: "Photoshopda \"Stroke\" stillasi nima vazifani bajaradi?", opts: ["Matn ichiga rang to'ldiradi","Matn chetiga hoshiya (ramka) chizadi","Matnni yumaloqlaydi","Matnni qiyshaytiradi"], ans: 1 },
    { q: "Photoshopda ob'ektni fonidan ajratib olish uchun qaysi vosita eng qulay?", opts: ["Brush Tool","Quick Selection Tool (Tez tanlash vositasi)","Paint Bucket Tool","Eyedropper Tool"], ans: 1 },
    { q: "Photoshopda \"Emboss\" filtri yordamida nima hosil qilinadi?", opts: ["Ob'ektni rangli qilish","Ob'ektni botiq-bo'rtma ko'rinishiga keltirish","Ob'ektni kesish","Ob'ektni yopishtirish"], ans: 1 },
    { q: "Corel Drawda \"Blend Tool\" yordamida nima qilish mumkin?", opts: ["Ikki ob'ekt o'rtasida silliq o'tish hosil qilish","Ob'ektni aylantirish","Ob'ektni kesish","Ob'ekt rangini o'zgartirish"], ans: 0 },
    { q: "Corel Drawda ob'ektning kontur qalinligini qayerda o'zgartirish mumkin?", opts: ["Fill tool","Outline pen (Kontur qalami)","Text tool","Zoom tool"], ans: 1 },
    { q: "Banner matniga effekt berish uchun qaysi menyudan foydalaniladi?", opts: ["Filter menyusi","Effect menyusi (Effekt menyusi)","View menyusi","Select menyusi"], ans: 1 },
    { q: "Banner dizayniga tashqi rasmlarni qo'shish uchun qaysi buyruq ishlatiladi?", opts: ["File -> Open","File -> Place (Fayl -> Joylashtirish)","File -> Save","File -> Export"], ans: 1 },
    { q: "\"Machine Learning\" deganda nima tushuniladi?", opts: ["Kompyuterga yangi dastur o'rnatish","Kompyuterning ma'lumotlardan o'rganib, o'zini yaxshilashi","Kompyuterni qo'lda boshqarish","Internetdan fayl yuklab olish"], ans: 1 },
    { q: "Sun'iy intellekt yordamida matnli tavsifdan rasm yaratish jarayoni qanday nomlanadi?", opts: ["Matn muharriri","Texnik rasm","Tahrirlash","Generativ tasvir yaratish (Text-to-Image)"], ans: 3 },
    { q: "Photoshopda rasm rangini qizil rangdan ko'k rangga o'zgartirish uchun qaysi buyruqdan foydalaniladi?", opts: ["Image -> Adjustments -> Hue/Saturation","Filter -> Blur","Edit -> Cut","Layer -> New"], ans: 0 },
    { q: "Photoshopda \"History\" paneli nima uchun kerak?", opts: ["Rasm tarixini ko'rish va oldingi qadamlarga qaytish uchun","Yangi qatlam yaratish uchun","Rasmni saqlash uchun","Rasmni chop etish uchun"], ans: 0 },
    { q: "Photoshopda matn yozishni boshlash uchun avval nima qilish kerak?", opts: ["Type Tool ni tanlash va rasm ustiga bosish","Brush Tool ni tanlash","Move Tool ni tanlash","Gradient Tool ni tanlash"], ans: 0 },
    { q: "Photoshopda matn qatlamiga \"Gradient Overlay\" stilini qo'llash uchun qayerdan boshlanadi?", opts: ["Filter -> Stylize","Layer -> Layer Style -> Gradient Overlay","Edit -> Fill","Image -> Mode"], ans: 1 },
    { q: "Corel Draw dasturi ishga tushganda asosiy oyna qanday nomlanadi?", opts: ["Ish stoli","Grafika oynasi","Ish maydoni (Workspace)","Kontrol paneli"], ans: 2 },
    { q: "Corel Drawda ish maydonining o'lchamlarini sozlash qayerda amalga oshiriladi?", opts: ["Tools -> Options -> Document -> Page Size","View -> Page Size","Edit -> Page Size","Text -> Page Size"], ans: 0 },
    { q: "Corel Drawda oddiy matnni \"Artistic Text\" ga aylantirish uchun nima qilish kerak?", opts: ["Text -> Convert to Artistic Text","Arrange -> Convert to Curves","Effects -> Artistic Media","Bitmaps -> Convert to Bitmap"], ans: 0 },
    { q: "Corel Drawda \"Contour\" effekti nima beradi?", opts: ["Ob'ekt atrofiga bir necha qavatli kontur hoshiya qo'shadi","Ob'ektni aylantiradi","Ob'ektni oynaday qiladi","Matnni jadvalga aylantiradi"], ans: 0 },
    { q: "Adobe Illustrator ishga tushganda ochiladigan asosiy ekran qanday nomlanadi?", opts: ["Home Screen (Boshlang'ich ekran)","Drawing Board","Main Menu","Control Panel"], ans: 0 },
  ],
};

let currentVariant = 1;
let questions = [];
let answered = {};
let correctCount = 0;
let wrongCount = 0;

function loadVariant(v) {
  currentVariant = v;
  questions = allVariants[v];
  answered = {};
  correctCount = 0;
  wrongCount = 0;

  document.querySelectorAll('.variant-btn').forEach(b => {
    b.classList.toggle('active', parseInt(b.dataset.v) === v);
  });

  document.getElementById('finishScreen').classList.remove('show');
  updateStats();
  renderQuiz();
}

function updateStats() {
  const total = questions.length;
  const done = correctCount + wrongCount;
  document.getElementById('statTotal').textContent = total;
  document.getElementById('statCorrect').textContent = correctCount;
  document.getElementById('statWrong').textContent = wrongCount;
  const pct = done > 0 ? Math.round(correctCount / total * 100) : 0;
  document.getElementById('statScore').textContent = pct + '%';
  document.getElementById('progressFill').style.width = (done / total * 100) + '%';

  if (done === total) showFinish();
}

function renderQuiz() {
  const container = document.getElementById('quizContainer');
  container.innerHTML = '';
  const labels = ['A', 'B', 'C', 'D'];
  questions.forEach((q, qi) => {
    const card = document.createElement('div');
    card.className = 'question-card';
    card.id = 'card-' + qi;

    const num = document.createElement('div');
    num.className = 'question-num';
    num.textContent = `Savol ${qi + 1} / ${questions.length}`;
    card.appendChild(num);

    const qText = document.createElement('div');
    qText.className = 'question-text';
    qText.textContent = q.q;
    card.appendChild(qText);

    const opts = document.createElement('div');
    opts.className = 'options';

    q.opts.forEach((opt, oi) => {
      const btn = document.createElement('button');
      btn.className = 'option-btn';
      btn.id = `opt-${qi}-${oi}`;
      btn.innerHTML = `<span class="option-label">${labels[oi]}</span><span>${opt}</span>`;
      btn.onclick = () => answer(qi, oi);
      opts.appendChild(btn);
    });
    card.appendChild(opts);

    const badge = document.createElement('div');
    badge.id = 'badge-' + qi;
    card.appendChild(badge);
    container.appendChild(card);
  });
}

function answer(qi, selected) {
  if (answered[qi] !== undefined) return;
  answered[qi] = selected;
  const q = questions[qi];
  const correct = q.ans;
  const card = document.getElementById('card-' + qi);
  const labels = ['A','B','C','D'];

  for (let i = 0; i < 4; i++) {
    const btn = document.getElementById(`opt-${qi}-${i}`);
    btn.disabled = true;
    if (i === correct) {
      btn.classList.add(selected === correct ? 'correct' : 'show-correct');
    }
    if (i === selected && selected !== correct) {
      btn.classList.add('wrong');
    }
  }

  const badge = document.getElementById('badge-' + qi);
  if (selected === correct) {
    correctCount++;
    card.classList.add('answered-correct');
    badge.innerHTML = '<span class="result-badge correct-badge">✅ To\'g\'ri!</span>';
  } else {
    wrongCount++;
    card.classList.add('answered-wrong');
    badge.innerHTML = `<span class="result-badge wrong-badge">❌ Noto'g'ri! To'g'ri javob: ${labels[correct]}</span>`;
  }
  updateStats();
}

function showFinish() {
  const pct = Math.round(correctCount / questions.length * 100);
  const circle = document.getElementById('scoreCircle');
  const title = document.getElementById('finishTitle');
  const details = document.getElementById('finishDetails');

  circle.textContent = '';
  circle.innerHTML = `<span>${pct}%</span><small style="font-size:14px">${correctCount}/${questions.length}</small>`;

  if (pct >= 90) {
    circle.className = 'score-circle excellent';
    title.textContent = '🏆 Ajoyib natija!';
    details.textContent = 'Siz testni a\'lo darajada yakunladingiz!';
  } else if (pct >= 70) {
    circle.className = 'score-circle good';
    title.textContent = '👍 Yaxshi natija!';
    details.textContent = 'Siz testni yaxshi yakunladingiz!';
  } else if (pct >= 50) {
    circle.className = 'score-circle average';
    title.textContent = '📚 O\'rtacha natija';
    details.textContent = 'Mavzuni yana bir bor o\'tkazsangiz yaxshi bo\'ladi.';
  } else {
    circle.className = 'score-circle poor';
    title.textContent = '📖 Qayta o\'rganing';
    details.textContent = 'Mavzuni chuqurroq o\'rganish tavsiya etiladi.';
  }
  details.innerHTML += `<br><br>To'g'ri: <b style="color:#4caf50">${correctCount}</b> | Xato: <b style="color:#f44336">${wrongCount}</b>`;

  document.getElementById('finishScreen').classList.add('show');
  document.getElementById('finishScreen').scrollIntoView({ behavior: 'smooth' });
}

function resetQuiz() {
  loadVariant(currentVariant);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Init variant buttons
const sel = document.getElementById('variantSelector');
for (let v = 1; v <= 6; v++) {
  const btn = document.createElement('button');
  btn.className = 'variant-btn';
  btn.dataset.v = v;
  btn.textContent = `${v}-Variant`;
  btn.onclick = () => loadVariant(v);
  sel.appendChild(btn);
}

loadVariant(1);
