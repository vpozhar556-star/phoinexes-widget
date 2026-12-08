/* PHOINEXES — «Обучение» (tutorials) tab, 07.12.2026.
   Adds a «Обучение» item to the site menu (right after «Главная»), the cabinet header menu and the cabinet side menu
   (after «Мой офис»). It opens a panel with 5 step-by-step video lessons in 14 languages, desktop and phone versions.
   English plays from the company YouTube channel (so views count); other languages play from the video CDN.
   Opens with #learn in the address too. Only reads, changes nothing on the site. */
(function () {
  if (window.__phxLearn) return; window.__phxLearn = true;
  var CDN = 'https://d2ol7oe51mr4n9.cloudfront.net/user_3Ix2XMxLLPn4NjIcpR41SIqQtWk/';
  var CH = 'https://t.me/phoinexesofficial', GR = 'https://t.me/phoinexesgroup';
  /* order of lessons: registration, wallet, top up, withdraw, deposit */
  var YT = { d: ['lnJqf2LLtZQ', 'nOeKZUGlT8U', 'aWD0VvpS3Ww', 'Tm32RvfSlew', '19-4R4TzfmQ'], m: ['KLwv7nKs3Pk', 'anWgST_yjkI', 'T7fJgIIcCqg', 'eA6y11jVI38', '__U9MU11YI4'] };
  var V = {"en":{"d":["5607bb99-5416-43c1-a086-a772a2553081","3fce8ea8-7eed-484e-a1fd-a6eb2bcdf439","e0a3fd4e-0a93-4dca-b86b-2d9c670f6147","6c834d5f-7d60-400c-a123-3bc0db7a1207","0b3d1b7d-c8b1-4484-9ccf-cc5b937ece62"],"m":["46214819-e03d-442f-95d0-da0936758ce1","c25b8a70-bd0f-46b1-96e2-5aaace96b9aa","dc1b4bb1-8418-4a85-b224-cabdad0d0d3a","526a9813-3f6c-461c-939c-0b3df461cfc4","5d9d6004-6e67-4489-9d60-58d25549b312"]},"ar":{"d":["288dcc13-e765-4b45-8ab8-5d6b519dc1fe","1f141e2a-d609-4d53-af09-e9287538ecdd","43dd584c-9700-476c-b58a-ae32770963de","2ff2eae0-8974-4431-942f-3bbdb324efde","e1f93d29-8733-4a77-a198-427376544ef5"],"m":["ca7cf464-a2e1-4b82-b1c6-2f316c675f33","79f6ca9c-c0d1-41cd-b807-11ce58613995","1dbac016-72f6-4305-a048-2d6082fdb802","0657a886-6088-45d4-8576-211875278cea","d8124b46-2fbc-4a10-b016-26c63aae43bf"]},"de":{"d":["716207ef-d9c5-4436-87fb-bfe2f29b7fde","1adccefe-6d7a-4c52-b010-3ae3716446e9","ec03dd89-8ee7-4b84-a419-e0a8a8214d11","280fa603-86af-4d8c-8fbc-2ef61e0298ad","8ff4de9d-6f9a-4b7d-aa58-fd0d4ac2aebf"],"m":["197210e4-2844-46da-ad27-b33a24335de0","2d90e327-9578-4089-8574-1b661fbc1292","7833eb51-31c3-4e14-87c0-bf808d104687","bdca7891-85cf-4ec0-9146-4e48719c519a","21fae225-ac32-4d1d-8d50-d228e45ee2c7"]},"es":{"d":["78dfa053-7433-4779-a2a5-a00742efff2d","fb9221c0-215c-4f82-9cc1-6b27eab7829e","250b1bd2-8fcc-4339-bd5b-fb0cb61cd5bd","5bce1129-b1dc-427e-9de5-170913a0a127","f1e656ab-212c-46cc-9c2e-413acbecd8fd"],"m":["79a7f404-bd5b-4d52-a5cb-e1f2fd24091e","4385be72-0374-4f27-bffc-a619dff13024","e203e5c7-0965-4c2f-92a3-3e1cd992f314","206dbfed-e0ce-4594-a6f7-c0df103178bc","9cfb54f8-3846-47d1-8051-b9c65b28c9d4"]},"fil":{"d":["f5081879-6979-4046-a84a-c4a7e0744f47","e2609854-026f-4a0e-8a72-f0ef2715cc6d","08b7c2f9-5a7f-48b5-bd62-17440845e1e5","b2f6bab2-a6b5-4d3c-896b-1bd5cd3faf88","fc72ab9f-25c3-424f-8c3c-ea94a8565a84"],"m":["b6de07ef-0f9d-4368-8278-f06c85d13794","f26ee6d2-a464-4880-aba4-bbdec63fd7dd","0a2cc10f-a3dd-4dbc-a501-dbe606885ad1","9f12d37f-e4e6-4d92-8f9e-7cf9b17d92f1","b1509e6c-4b8b-42ee-962f-aecd999b7e66"]},"fr":{"d":["5c92dfb4-74d6-44b7-9a80-2b316b7fdba8","a73b009b-4734-4c46-95b5-d4414b025bf0","94bf0b3b-883f-4226-9ced-f2c4d975e9f9","54eab526-c815-45d1-bfba-5b577f7f8fd7","88674620-42a9-44f7-9822-2639af7c3d44"],"m":["048c16d8-cc7f-4fd0-b024-771f02de2809","00982278-2af5-4ea4-9f99-0600cb89b263","dba530d1-c7e4-47c5-8953-c442ec0b61d3","661b887a-96e1-40a1-998a-f93b0822bfae","46b988f4-212e-4792-8318-762db183110d"]},"hi":{"d":["31218a29-4b83-49b7-a062-03034a7a5e39","0940ce14-f5b7-4adb-825d-ff87967e63bb","b908c0cb-6209-4fbc-98ef-90bf9edc860d","b3435bc2-3666-4395-b405-d3c16912b944","35e02906-1f74-440e-b732-b7e5670a1356"],"m":["416d9117-c7d4-45bb-84fa-9246ec55625f","2e3e8a73-87e5-47fb-ad99-25e605a42a1f","40783c79-7b3e-46ea-a2d7-8a40bd1f2a08","51fcc8a2-b836-4522-9932-6bf22bcb95b0","bf45e9af-6eea-4651-af4d-b7b1484a6796"]},"it":{"d":["bf4660ac-ef27-41c9-bb6d-9ccca35554c1","02c80c25-45e8-4568-a5df-57e38b4826f2","506e0a0b-73a1-4db5-ba98-4e1b0270ccc4","60831c82-2e32-49fe-aa14-9d0c6f1b28e4","5ae16d1b-d761-4d7e-9767-0b1cc9d9a18f"],"m":["9c44e599-a680-42f4-b206-a9e434c0395b","67b8e161-1eb3-46aa-815f-0d2bf5ad9f5f","e854ed9e-ea42-4311-a539-1a401114345b","7e973629-d7e8-4aa3-b230-facf1f9b48e4","e17fe09f-44d9-40fd-8803-eafb67b3cca6"]},"ko":{"d":["2128f66d-e6b8-4645-9206-aa8f3f2711fa","f0e037d6-8d65-47f1-9936-046c86c30389","76efa896-b6a8-407b-87f7-809c66b450c3","dc944591-7ee5-4c85-937a-f5d09ac35515","e0ca1983-10e0-42a2-a7d3-9ed156fa5a5b"],"m":["8c126efa-c663-4e94-87a7-bf5f1ca93080","cc36b54e-b675-4bba-88df-12b76fd09fc3","91682cc3-dc28-4920-9e2e-86c595d099a8","ea651456-526b-4e6d-abea-a30fc08ef8ed","f315b5d8-95a1-4174-a0c8-7a9e7f444398"]},"pl":{"d":["c35e05a8-c897-4399-935a-9a54cd538e71","a185bdd7-a282-47ff-9ee0-b40bbff23550","4f5f474c-f437-4dcf-ab6f-0d88f49f9d06","7874e8bb-f9af-479c-b2f7-705c66c63262","253d5eb6-d17d-4b9a-b671-59de2bc7eb81"],"m":["c2719d1e-21b5-484e-88b6-5cba67042bfc","fab87c2f-d7e4-42dc-a365-71ac6027f7fe","07c8030c-0cca-477f-9c9d-c2e2b6114eec","d604e45c-a7d8-410c-a3d1-56fe1240518f","fdcbeb05-0a07-4471-94b1-c86330cefd03"]},"pt":{"d":["1c0bb839-8b80-4a4f-9abf-908f23de5da2","0b2c822e-2ee4-4956-9dd5-ad7652cdf7e4","045a9dda-adc9-4e49-88a4-b218e3e2392a","6aa00e07-6492-4ba4-be53-bc3cab79058b","90cc631d-8de1-4185-82b4-be77f17d452b"],"m":["033f7fd4-ab04-4dfa-8e74-8e449f4b6a16","9aaa1075-a375-49e9-a5a0-088222512cbf","103be9cb-7e9b-46a6-b792-e0e27c927a7f","4f007911-a4e0-4af5-9209-9b151e3c5b5e","d47db424-5678-402c-b03f-90b226807673"]},"ru":{"d":["7324c4ed-f093-4400-a5f4-ca680bd0d921","e077cc5a-991e-4a5d-9612-6b5580e92792","da0e2017-57d7-4e1f-8341-d9ec63f06d28","c3ddcd81-2939-4fcb-b0df-7e494304863a","cb9bb429-6f77-4d9a-a770-674cd3b05ef6"],"m":["a5002f58-b4c0-4cda-b96e-8ac496032bf3","c6624e11-75e9-456b-b255-e01b970f2d3a","ce878d6c-5d2c-4e3e-8504-549a8098dffa","27877f57-f289-4524-b3bf-ac2d77451306","2b5b67cb-4577-42c2-a76f-fa625bc339ae"]},"th":{"d":["d6e5f4bc-dbbb-4fc6-b4b4-345c0fe67502","6468b84c-4d69-4a2e-a9cd-58fae891d78f","3169ac17-eea4-41f9-abfd-d3384adb748a","9882c2bb-4d8f-406c-a913-10afe9f40fc6","953e9d98-52d4-4e9c-903f-59faa270252a"],"m":["5dec589a-b3e8-45ee-96ab-95f979a97f9c","5ac8df5b-d007-4360-9fd8-1ca2314fb8f6","033d111e-76ff-4e96-82ab-1b71f8fb5727","8af0cf7d-990c-4d2c-a267-6c05f01cf88b","894d744c-8749-4eae-8a56-7436f6dfd6f4"]},"vi":{"d":["c8b6d773-1b62-48f6-947e-f0f3326bde59","d15f88ad-b389-4d70-95b1-a4f81ff217ac","cf8d9502-25e5-4d12-a386-e04609d1ceb7","2d92158a-b59a-487e-8fc5-f6999565d65d","fc36fa61-2aa6-4c2d-95cc-41c221436b49"],"m":["94c898ac-4ece-4bd9-9768-20644967ad74","3f446f25-4b73-4e46-aa85-942729e7f8bb","fb9a2757-b7fd-41da-8eee-1013cfbcb4b6","37e71c59-cb13-4142-9393-679f16eab8de","777998b9-0473-43d6-8f9f-dfade87d6e47"]}};
  /* video languages shown in the picker */
  var VL = [['en', 'English'], ['ru', 'Русский'], ['es', 'Español'], ['pt', 'Português'], ['fr', 'Français'], ['de', 'Deutsch'], ['it', 'Italiano'], ['pl', 'Polski'], ['ar', 'العربية'], ['hi', 'हिन्दी'], ['ko', '한국어'], ['th', 'ไทย'], ['vi', 'Tiếng Việt'], ['fil', 'Filipino']];

  var FL = {"es":"<svg viewBox=\"0 0 30 20\"><rect width=\"30\" height=\"20\" fill=\"#AA151B\"/><rect y=\"5\" width=\"30\" height=\"10\" fill=\"#F1BF00\"/></svg>","pt":"<svg viewBox=\"0 0 30 20\"><rect width=\"30\" height=\"20\" fill=\"#009C3B\"/><path d=\"M15 2.5L27.5 10L15 17.5L2.5 10Z\" fill=\"#FFDF00\"/><circle cx=\"15\" cy=\"10\" r=\"4.6\" fill=\"#002776\"/><path d=\"M10.6 9.2Q15 8 19.4 11\" stroke=\"#fff\" stroke-width=\".9\" fill=\"none\"/></svg>","fr":"<svg viewBox=\"0 0 30 20\"><rect width=\"30\" height=\"20\" fill=\"#fff\"/><rect width=\"10\" height=\"20\" fill=\"#002395\"/><rect x=\"20\" width=\"10\" height=\"20\" fill=\"#ED2939\"/></svg>","de":"<svg viewBox=\"0 0 30 20\"><rect width=\"30\" height=\"20\" fill=\"#000\"/><rect y=\"6.67\" width=\"30\" height=\"6.67\" fill=\"#DD0000\"/><rect y=\"13.33\" width=\"30\" height=\"6.67\" fill=\"#FFCE00\"/></svg>","it":"<svg viewBox=\"0 0 30 20\"><rect width=\"30\" height=\"20\" fill=\"#fff\"/><rect width=\"10\" height=\"20\" fill=\"#009246\"/><rect x=\"20\" width=\"10\" height=\"20\" fill=\"#CE2B37\"/></svg>","pl":"<svg viewBox=\"0 0 30 20\"><rect width=\"30\" height=\"20\" fill=\"#fff\"/><rect y=\"10\" width=\"30\" height=\"10\" fill=\"#DC143C\"/></svg>","ar":"<svg viewBox=\"0 0 30 20\"><rect width=\"30\" height=\"20\" fill=\"#006C35\"/><path d=\"M8 8.5H22M9 10.5H21\" stroke=\"#fff\" stroke-width=\".9\"/><path d=\"M9 13.5H21\" stroke=\"#fff\" stroke-width=\"1.1\"/></svg>","hi":"<svg viewBox=\"0 0 30 20\"><rect width=\"30\" height=\"20\" fill=\"#fff\"/><rect width=\"30\" height=\"6.67\" fill=\"#FF9933\"/><rect y=\"13.33\" width=\"30\" height=\"6.67\" fill=\"#138808\"/><circle cx=\"15\" cy=\"10\" r=\"2.6\" fill=\"none\" stroke=\"#000080\" stroke-width=\".8\"/><circle cx=\"15\" cy=\"10\" r=\".6\" fill=\"#000080\"/></svg>","ko":"<svg viewBox=\"0 0 30 20\"><rect width=\"30\" height=\"20\" fill=\"#fff\"/><circle cx=\"15\" cy=\"10\" r=\"5\" fill=\"#0047A0\"/><path d=\"M10 10A5 5 0 0 1 20 10A2.5 2.5 0 0 1 15 10A2.5 2.5 0 0 0 10 10Z\" fill=\"#CD2E3A\"/><path d=\"M4 4.5L7 2.5M4.8 5.7L7.8 3.7M5.6 6.9L8.6 4.9M22.2 15.1L25.2 13.1M23 16.3L26 14.3M23.8 17.5L26.8 15.5M4 15.5L7 17.5M4.8 14.3L7.8 16.3M5.6 13.1L8.6 15.1M22.2 4.9L25.2 6.9M23 3.7L26 5.7M23.8 2.5L26.8 4.5\" stroke=\"#000\" stroke-width=\".8\"/></svg>","fil":"<svg viewBox=\"0 0 30 20\"><rect width=\"30\" height=\"10\" fill=\"#0038A8\"/><rect y=\"10\" width=\"30\" height=\"10\" fill=\"#CE1126\"/><path d=\"M0 0L17.3 10L0 20Z\" fill=\"#fff\"/><circle cx=\"5.8\" cy=\"10\" r=\"2\" fill=\"#FCD116\"/></svg>","ru":"<svg viewBox=\"0 0 30 20\"><rect width=\"30\" height=\"20\" fill=\"#fff\"/><rect y=\"6.67\" width=\"30\" height=\"6.67\" fill=\"#0039A6\"/><rect y=\"13.33\" width=\"30\" height=\"6.67\" fill=\"#D52B1E\"/></svg>","th":"<svg viewBox=\"0 0 30 20\"><rect width=\"30\" height=\"20\" fill=\"#A51931\"/><rect y=\"3.33\" width=\"30\" height=\"13.34\" fill=\"#F4F5F8\"/><rect y=\"6.67\" width=\"30\" height=\"6.66\" fill=\"#2D2A4A\"/></svg>","vi":"<svg viewBox=\"0 0 30 20\"><rect width=\"30\" height=\"20\" fill=\"#DA251D\"/><polygon fill=\"#FF0\" points=\"15,4 16.76,9.43 22.47,9.43 17.85,12.79 19.61,18.21 15,14.86 10.39,18.21 12.15,12.79 7.53,9.43 13.24,9.43\"/></svg>","en":"<svg viewBox=\"0 0 60 40\" preserveAspectRatio=\"none\"><rect width=\"60\" height=\"40\" fill=\"#012169\"/><path d=\"M0 0L60 40M60 0L0 40\" stroke=\"#fff\" stroke-width=\"8\"/><path d=\"M0 0L60 40M60 0L0 40\" stroke=\"#C8102E\" stroke-width=\"3\"/><path d=\"M30 0V40M0 20H60\" stroke=\"#fff\" stroke-width=\"12\"/><path d=\"M30 0V40M0 20H60\" stroke=\"#C8102E\" stroke-width=\"7\"/></svg>"};
  var flag = function (c) { return '<i class="fl">' + (FL[c] || '') + '</i>'; };
  /* interface text: nav, sub, desktop, phone, video language, lessons x5, close, lesson, note (language without video) */
  var TT = {
    mn: ['Сургалт', 'PHOINEXES сайтын алхам алхмаар видео заавар', 'Компьютер', 'Утас', 'Видеоны хэл', ['Бүртгэл', 'Хэтэвч нэмэх', 'Үлдэгдэл цэнэглэх', 'Татан авалт', 'Хадгаламж нээх'], 'Хаах', 'Хичээл', 'YouTube-ээс үзэх', 'Хичээл татах', 'Ачаалахгүй байна уу? YouTube-гүйгээр үзэх'],
    en: ['Tutorials', 'Step-by-step video guides to the PHOINEXES website', 'Computer', 'Phone', 'Video language', ['Registration', 'Adding a wallet', 'Top up balance', 'Withdrawal', 'Opening a deposit'], 'Close', 'Lesson', 'Watch on YouTube', 'Download lesson', 'Not loading? Play without YouTube'],
    ru: ['Обучение', 'Пошаговые видеоинструкции по сайту PHOINEXES', 'Компьютер', 'Телефон', 'Язык видео', ['Регистрация', 'Добавление кошелька', 'Пополнение баланса', 'Вывод средств', 'Открытие депозита'], 'Закрыть', 'Урок', 'Смотреть на YouTube', 'Скачать урок', 'Не загружается? Смотреть без YouTube'],
    pl: ['Poradniki', 'Instrukcje wideo krok po kroku do strony PHOINEXES', 'Komputer', 'Telefon', 'Język wideo', ['Rejestracja', 'Dodanie portfela', 'Doładowanie salda', 'Wypłata', 'Otwarcie depozytu'], 'Zamknij', 'Lekcja', 'Oglądaj na YouTube', 'Pobierz lekcję', 'Nie działa? Oglądaj bez YouTube'],
    de: ['Anleitungen', 'Schritt-für-Schritt-Videoanleitungen zur PHOINEXES-Website', 'Computer', 'Handy', 'Videosprache', ['Registrierung', 'Wallet hinzufügen', 'Guthaben aufladen', 'Auszahlung', 'Einlage eröffnen'], 'Schließen', 'Lektion', 'Auf YouTube ansehen', 'Lektion herunterladen', 'Lädt nicht? Ohne YouTube ansehen'],
    es: ['Tutoriales', 'Guías en video paso a paso del sitio PHOINEXES', 'Computadora', 'Teléfono', 'Idioma del video', ['Registro', 'Añadir billetera', 'Recargar saldo', 'Retiro', 'Abrir un depósito'], 'Cerrar', 'Lección', 'Ver en YouTube', 'Descargar lección', '¿No carga? Ver sin YouTube'],
    fr: ['Tutoriels', 'Guides vidéo pas à pas du site PHOINEXES', 'Ordinateur', 'Téléphone', 'Langue de la vidéo', ['Inscription', 'Ajouter un portefeuille', 'Recharger le solde', 'Retrait', 'Ouvrir un dépôt'], 'Fermer', 'Leçon', 'Voir sur YouTube', 'Télécharger la leçon', 'Ça ne charge pas ? Regarder sans YouTube'],
    it: ['Tutorial', 'Guide video passo passo del sito PHOINEXES', 'Computer', 'Telefono', 'Lingua del video', ['Registrazione', 'Aggiungere un wallet', 'Ricaricare il saldo', 'Prelievo', 'Aprire un deposito'], 'Chiudi', 'Lezione', 'Guarda su YouTube', 'Scarica la lezione', 'Non si carica? Guarda senza YouTube'],
    pt: ['Tutoriais', 'Guias em vídeo passo a passo do site PHOINEXES', 'Computador', 'Celular', 'Idioma do vídeo', ['Cadastro', 'Adicionar carteira', 'Recarregar saldo', 'Saque', 'Abrir um depósito'], 'Fechar', 'Aula', 'Assistir no YouTube', 'Baixar aula', 'Não carrega? Assistir sem o YouTube'],
    ar: ['الدروس', 'شروحات فيديو خطوة بخطوة لموقع PHOINEXES', 'الكمبيوتر', 'الهاتف', 'لغة الفيديو', ['التسجيل', 'إضافة محفظة', 'شحن الرصيد', 'السحب', 'فتح وديعة'], 'إغلاق', 'الدرس', 'شاهد على YouTube', 'تنزيل الدرس', 'لا يعمل؟ شاهد بدون YouTube'],
    fa: ['آموزش', 'راهنمای ویدیویی گام‌به‌گام سایت PHOINEXES', 'کامپیوتر', 'تلفن', 'زبان ویدیو', ['ثبت‌نام', 'افزودن کیف پول', 'شارژ موجودی', 'برداشت', 'باز کردن سپرده'], 'بستن', 'درس', 'تماشا در YouTube', 'دانلود درس', 'بارگذاری نمی‌شود؟ تماشا بدون YouTube'],
    hi: ['ट्यूटोरियल', 'PHOINEXES वेबसाइट के लिए चरण-दर-चरण वीडियो गाइड', 'कंप्यूटर', 'फ़ोन', 'वीडियो की भाषा', ['पंजीकरण', 'वॉलेट जोड़ना', 'बैलेंस टॉप-अप', 'निकासी', 'डिपॉज़िट खोलना'], 'बंद करें', 'पाठ', 'YouTube पर देखें', 'पाठ डाउनलोड करें', 'लोड नहीं हो रहा? YouTube के बिना देखें'],
    ja: ['使い方', 'PHOINEXESサイトのステップ別動画ガイド', 'パソコン', 'スマホ', '動画の言語', ['登録', 'ウォレットの追加', '残高のチャージ', '出金', 'デポジットの開設'], '閉じる', 'レッスン', 'YouTubeで見る', 'レッスンをダウンロード', '再生できない場合：YouTubeなしで見る'],
    ko: ['튜토리얼', 'PHOINEXES 사이트 단계별 영상 가이드', '컴퓨터', '휴대폰', '영상 언어', ['회원가입', '지갑 추가', '잔액 충전', '출금', '예치 개설'], '닫기', '레슨', 'YouTube에서 보기', '레슨 다운로드', '재생이 안 되나요? YouTube 없이 보기'],
    fil: ['Tutorial', 'Mga step-by-step na video gabay sa PHOINEXES website', 'Computer', 'Telepono', 'Wika ng video', ['Pagrehistro', 'Pagdagdag ng wallet', 'Pag-top up ng balanse', 'Pag-withdraw', 'Pagbukas ng deposito'], 'Isara', 'Aralin', 'Panoorin sa YouTube', 'I-download ang aralin', 'Hindi nagloload? Panoorin nang walang YouTube'],
    ka: ['სწავლება', 'PHOINEXES-ის საიტის ნაბიჯ-ნაბიჯ ვიდეო ინსტრუქციები', 'კომპიუტერი', 'ტელეფონი', 'ვიდეოს ენა', ['რეგისტრაცია', 'საფულის დამატება', 'ბალანსის შევსება', 'გატანა', 'დეპოზიტის გახსნა'], 'დახურვა', 'გაკვეთილი', 'ნახვა YouTube-ზე', 'გაკვეთილის ჩამოტვირთვა', 'არ იტვირთება? ნახეთ YouTube-ის გარეშე'],
    am: ['ትምህርት', 'ለPHOINEXES ድረ-ገጽ ደረጃ በደረጃ የቪዲዮ መመሪያዎች', 'ኮምፒውተር', 'ስልክ', 'የቪዲዮ ቋንቋ', ['ምዝገባ', 'ዋሌት ማከል', 'ቀሪ ሂሳብ መሙላት', 'ገንዘብ ማውጣት', 'ተቀማጭ መክፈት'], 'ዝጋ', 'ትምህርት', 'በYouTube ይመልከቱ', 'ትምህርቱን ያውርዱ', 'አይጫንም? ያለ YouTube ይመልከቱ'],
    ms: ['Tutorial', 'Panduan video langkah demi langkah laman PHOINEXES', 'Komputer', 'Telefon', 'Bahasa video', ['Pendaftaran', 'Tambah dompet', 'Tambah nilai baki', 'Pengeluaran', 'Buka deposit'], 'Tutup', 'Pelajaran', 'Tonton di YouTube', 'Muat turun pelajaran', 'Tidak dimuatkan? Tonton tanpa YouTube'],
    th: ['สอนใช้งาน', 'วิดีโอสอนใช้งานเว็บไซต์ PHOINEXES ทีละขั้นตอน', 'คอมพิวเตอร์', 'โทรศัพท์', 'ภาษาของวิดีโอ', ['การลงทะเบียน', 'เพิ่มกระเป๋าเงิน', 'เติมยอดเงิน', 'การถอนเงิน', 'การเปิดเงินฝาก'], 'ปิด', 'บทเรียน', 'ดูบน YouTube', 'ดาวน์โหลดบทเรียน', 'โหลดไม่ขึ้น? ดูโดยไม่ใช้ YouTube'],
    vi: ['Hướng dẫn', 'Video hướng dẫn từng bước trang PHOINEXES', 'Máy tính', 'Điện thoại', 'Ngôn ngữ video', ['Đăng ký', 'Thêm ví', 'Nạp số dư', 'Rút tiền', 'Mở khoản gửi'], 'Đóng', 'Bài', 'Xem trên YouTube', 'Tải bài học', 'Không tải được? Xem không qua YouTube']
  };
  /* the site language right now: our language layer (window.__phxLang) first, then the page language; read again every time the panel opens */
  var pickL = function () {
    var w = window.__phxLang; if (w && TT[w]) return w;
    var h = (document.documentElement.lang || '').toLowerCase(); if (/^fil/.test(h)) return 'fil';
    var h2 = h.slice(0, 2);
    if (h2 === 'en' || !h2) { var c = null; try { c = localStorage.getItem('phxLang'); } catch (e) {} if (c && TT[c]) return c; }
    return TT[h2] ? h2 : 'en';
  };
  var LG = pickL(), T = TT[LG], RTL = LG === 'ar' || LG === 'fa';
  var ls = function (k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } };
  var vlang = V[LG] ? LG : 'en';
  var syncLang = function (vid) { var n = pickL(); if (n !== LG) { LG = n; T = TT[LG]; RTL = LG === 'ar' || LG === 'fa'; } if (vid) vlang = V[LG] ? LG : 'en'; [].forEach.call(document.querySelectorAll('.phx-lnl'), function (a) { var sp = a.querySelector('span:not(.cabIcon)'); if (sp && sp.textContent !== T[0]) sp.textContent = T[0]; }); };
  var dev = ls('phxLearnD'); if (dev !== 'd' && dev !== 'm') dev = (window.innerWidth || 1200) < 760 ? 'm' : 'd';
  var cur = 0, noYt = false, ytDown = null;
  var EN = ['Registration', 'Wallet', 'Top-up', 'Withdrawal', 'Deposit'];
  var DLI = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12M7 10l5 5 5-5"/><path d="M4 20h16"/></svg>';
  var cls = function (c) { return String(c || '').split(/\s+/).filter(function (k) { return k && !/^(active|current|phx-on|is-active|selected)$/.test(k); }).join(' '); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  var CAP = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c2.2 2 9.8 2 12 0v-5"/><path d="M22 9v6"/></svg>';
  var PC = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>';
  var PH = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/></svg>';
  var TG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21.4 3.6 2.9 10.8c-1.3.5-1.2 1.3-.2 1.6l4.7 1.5 1.8 5.6c.2.6.4.8.9.8.4 0 .6-.2.9-.4l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8l3.1-14.6c.3-1.3-.5-1.9-1.4-1.2zM8.4 13.6l9.2-5.8c.4-.3.8-.1.5.2l-7.6 6.9-.3 3.3-1.8-4.6z"/></svg>';
  var ICO = [
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="10" cy="8" r="4"/><path d="M3 20c.8-3.6 3.6-6 7-6"/><path d="M18 14v6M15 17h6"/></svg>',
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><rect x="3" y="6" width="18" height="13" rx="2.5"/><path d="M3 10h18M16 14.5h2"/></svg>',
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7.5v9M7.5 12h9"/></svg>',
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7.5 10.5 12 15l4.5-4.5"/><path d="M4 20h16"/></svg>',
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19V9M10 19V5M16 19v-7M22 19H2"/></svg>'
  ];

  var css = '' +
  '#phx-ln{position:fixed;inset:0;z-index:2147483600;display:flex;justify-content:center;overflow-y:auto;padding:24px 14px;box-sizing:border-box;background:radial-gradient(ellipse at 50% 0%,rgba(80,26,0,.55),rgba(0,0,0,0) 60%),rgba(5,3,2,.97);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);font-family:Arial,sans-serif;color:#e8e8ee;animation:phxLnF .3s ease both}' +
  '#phx-ln *{box-sizing:border-box}html.phx-ln-on,html.phx-ln-on body{overflow:hidden!important}html.phx-ln-on jdiv{visibility:hidden!important}' +
  '#phx-ln .w{position:relative;width:min(1080px,100%);margin:auto 0}' +
  '#phx-ln .hd{display:flex;align-items:center;gap:14px;margin:0 50px 16px 0}#phx-ln .hd .lg{flex:none;width:46px;height:46px;border-radius:12px;display:flex;align-items:center;justify-content:center;background:linear-gradient(180deg,#ff8b40,#c83400);color:#fff;box-shadow:0 0 22px rgba(255,90,0,.5)}#phx-ln .hd .lg svg{width:26px;height:26px}' +
  '#phx-ln .hd h2{margin:0;font:700 22px/1.1 "Nasalization Rg",Arial,sans-serif;letter-spacing:1px;color:#fff;text-transform:uppercase}#phx-ln .hd p{margin:4px 0 0;color:#a3a3ad;font-size:13px}' +
  '#phx-ln .x{position:absolute;top:0;right:0;width:40px;height:40px;border-radius:50%;border:1px solid rgba(255,140,60,.6);background:rgba(0,0,0,.5);color:#fff;font:400 24px/1 Arial,sans-serif;cursor:pointer}#phx-ln .x:hover{background:rgba(255,90,0,.55)}' +
  '#phx-ln .bar{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin-bottom:14px}' +
  '#phx-ln .sw{display:inline-flex;padding:4px;border-radius:13px;border:1px solid rgba(255,140,60,.35);background:rgba(15,8,4,.85)}' +
  '#phx-ln .sw{gap:4px}#phx-ln .sw button{display:inline-flex;align-items:center;gap:10px;height:54px;padding:0 22px;border:0;border-radius:11px;background:transparent;color:#d9d9e0;font:700 15.5px/1 Arial,sans-serif;cursor:pointer;transition:background .2s,color .2s}#phx-ln .sw button:hover{background:rgba(255,122,46,.12);color:#fff}#phx-ln .sw button svg{width:30px;height:30px;flex:none}' +
  '#phx-ln .sw button.on{color:#fff;background:linear-gradient(180deg,#ff8b40,#e8420a 60%,#a82200);box-shadow:0 0 16px rgba(255,90,0,.45)}' +
  '#phx-ln .lgs{display:inline-flex;align-items:center;gap:8px;height:64px;padding:0 6px 0 14px;border-radius:13px;border:1px solid rgba(255,140,60,.35);background:rgba(15,8,4,.85);color:#ffb27a;font:700 12px/1 Arial,sans-serif;letter-spacing:.5px;text-transform:uppercase;white-space:nowrap}' +
  '#phx-ln .dd{position:relative;text-transform:none;letter-spacing:0}#phx-ln .ddb{display:flex;align-items:center;gap:10px;height:44px;min-width:200px;padding:0 12px;border-radius:9px;border:1px solid rgba(255,140,60,.45);background:#140a05;color:#fff;font:700 14px/1 Arial,sans-serif;cursor:pointer}#phx-ln .ddb b{flex:1;text-align:start;font-weight:700}#phx-ln .ddb .cv{width:16px;height:16px;color:#ffb27a;flex:none}#phx-ln .ddb[aria-expanded=true] .cv{transform:rotate(180deg)}' +
  '#phx-ln .ddl{position:absolute;top:calc(100% + 6px);left:0;z-index:5;min-width:100%;max-height:min(60vh,430px);overflow-y:auto;padding:6px;border-radius:12px;border:1px solid rgba(255,140,60,.45);background:rgba(14,8,5,.98);box-shadow:0 18px 50px rgba(0,0,0,.65);scrollbar-width:thin;scrollbar-color:rgba(253,75,3,.7) transparent}#phx-ln[dir=rtl] .ddl{left:auto;right:0}#phx-ln .ddl[hidden]{display:none}' +
  '#phx-ln .ddl button{display:flex;align-items:center;gap:11px;width:100%;height:40px;padding:0 12px;border:0;border-radius:8px;background:transparent;color:#e8e8ee;font:600 14.5px/1 Arial,sans-serif;cursor:pointer;text-align:start;white-space:nowrap}#phx-ln .ddl button:hover{background:rgba(255,122,46,.15);color:#fff}#phx-ln .ddl button.on{background:linear-gradient(90deg,rgba(253,75,3,.3),rgba(253,75,3,.08));color:#fff;box-shadow:inset 0 0 0 1px rgba(253,75,3,.6)}' +
  '#phx-ln .fl{display:block;width:26px;height:17px;flex:none;border-radius:3px;overflow:hidden;box-shadow:0 0 0 1px rgba(255,255,255,.22)}#phx-ln .fl svg{display:block;width:100%;height:100%}' +
  '#phx-ln .pl{border-radius:18px;border:1px solid rgba(255,140,60,.28);background:linear-gradient(180deg,rgba(28,14,8,.92),rgba(12,8,6,.92));padding:14px;margin-bottom:14px;box-shadow:0 18px 50px rgba(0,0,0,.45)}' +
  '#phx-ln .pt{display:flex;align-items:center;gap:10px;margin:2px 2px 12px;font:700 15px/1.25 "Nasalization Rg",Arial,sans-serif;color:#fff}#phx-ln .pt b{flex:none;padding:5px 9px;border-radius:8px;background:rgba(255,122,46,.15);border:1px solid rgba(255,140,60,.5);color:#ffb27a;font:800 11px/1 Arial,sans-serif;letter-spacing:1px;text-transform:uppercase}' +
  '#phx-ln .pt .tt{flex:1;min-width:0}#phx-ln .dl{flex:none;display:inline-flex;align-items:center;gap:8px;height:38px;padding:0 14px;border-radius:11px;border:1px solid rgba(255,140,60,.6);background:rgba(255,122,46,.12);color:#ffd9bf;font:700 13px/1 Arial,sans-serif;cursor:pointer;transition:background .2s}#phx-ln .dl:hover{background:rgba(255,90,0,.35);color:#fff}#phx-ln .dl svg{width:18px;height:18px}#phx-ln .dl:disabled{opacity:.8;cursor:progress}@media (max-width:520px){#phx-ln .pt{flex-wrap:wrap}#phx-ln .dl{width:100%;justify-content:center}}' +
  '#phx-ln .vb{position:relative;width:100%;aspect-ratio:16/9;border-radius:14px;overflow:hidden;background:#000;box-shadow:0 0 0 1px rgba(255,140,60,.35),0 0 40px rgba(255,90,0,.2)}' +
  '#phx-ln .vb.d{width:min(100%,calc((100vh - 330px) * 16 / 9));min-width:min(100%,520px);margin:0 auto}#phx-ln .vb.m{aspect-ratio:9/16;height:min(72vh,640px);width:calc(min(72vh,640px) * 9 / 16);max-width:100%;margin:0 auto}@supports not (aspect-ratio:1/1){#phx-ln .vb.d{height:0;padding-top:56.25%;width:100%}}' +
  '#phx-ln .vb iframe,#phx-ln .vb video{position:absolute;inset:0;width:100%;height:100%;border:0;background:#000}' +
  '#phx-ln .yl{display:flex;flex-wrap:wrap;justify-content:center;gap:8px 22px;margin-top:10px}#phx-ln .yl a{display:inline-flex;align-items:center;gap:7px;color:#ffb27a;font:700 12.5px/1 Arial,sans-serif;text-decoration:none;opacity:.85}#phx-ln .yl a:hover{opacity:1;text-decoration:underline}' +
  '#phx-ln .ls{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px;margin-bottom:14px}' +
  '#phx-ln .ls button{position:relative;display:flex;flex-direction:column;align-items:flex-start;gap:9px;min-height:104px;padding:13px;border-radius:14px;border:1px solid rgba(255,140,60,.25);background:linear-gradient(180deg,rgba(28,14,8,.92),rgba(12,8,6,.92));color:#e8e8ee;text-align:start;cursor:pointer;transition:transform .2s,border-color .2s,box-shadow .2s}' +
  '#phx-ln .ls button:hover{transform:translateY(-2px);border-color:rgba(255,140,60,.6)}' +
  '#phx-ln .ls button.on{border-color:#ff7a2e;box-shadow:0 0 0 1px #ff7a2e,0 0 26px rgba(255,90,0,.35);background:linear-gradient(180deg,rgba(70,26,6,.95),rgba(20,9,4,.95))}' +
  '#phx-ln .ls i{display:flex;align-items:center;justify-content:center;width:34px;height:34px;border-radius:10px;background:rgba(255,122,46,.14);color:#ff8b40}#phx-ln .ls i svg{width:20px;height:20px}#phx-ln .ls button.on i{background:linear-gradient(180deg,#ff8b40,#c83400);color:#fff}' +
  '#phx-ln .ls em{position:absolute;top:12px;right:13px;font:800 22px/1 "Nasalization Rg",Arial,sans-serif;font-style:normal;color:transparent;-webkit-text-stroke:1px rgba(255,140,60,.55)}#phx-ln[dir=rtl] .ls em{right:auto;left:13px}' +
  '#phx-ln .ls span{font:700 13.5px/1.3 Arial,sans-serif;color:#fff}' +
  '#phx-ln .ft{display:flex;flex-wrap:wrap;gap:10px}#phx-ln .ft a{display:inline-flex;align-items:center;gap:8px;height:42px;padding:0 16px;border-radius:12px;border:1px solid rgba(255,140,60,.55);background:rgba(15,8,4,.85);color:#fff;text-decoration:none;font:700 13.5px/1 Arial,sans-serif}#phx-ln .ft a svg{width:18px;height:18px;color:#36aef0}#phx-ln .ft a:hover{background:rgba(253,75,3,.18)}' +
  '.phx-lnl .phx-ni svg,.phx-lnc svg{width:100%;height:100%}.phx-lnc{display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;flex:none}.phx-lnc svg{width:20px;height:20px}' +
  '@media (min-width:900px){#phx-ln .gm{display:grid;grid-template-columns:minmax(0,1fr) 290px;gap:14px;align-items:start;margin-bottom:14px}#phx-ln .gm .pl,#phx-ln .gm .ls{margin:0}#phx-ln .gm .ls{grid-template-columns:1fr}#phx-ln .gm .ls button{min-height:0;flex-direction:row;align-items:center;padding:12px 44px 12px 12px}[dir=rtl] #phx-ln .gm .ls button,#phx-ln[dir=rtl] .gm .ls button{padding:12px 12px 12px 44px}}' +
  '@keyframes phxLnF{from{opacity:0}to{opacity:1}}' +
  '@media (max-width:860px){#phx-ln .ls{grid-template-columns:repeat(2,minmax(0,1fr))}#phx-ln .ls button{min-height:84px}}' +
  '@media (max-width:720px){#phx-ln{padding:14px 10px}#phx-ln .hd h2{font-size:18px}#phx-ln .bar>*{flex:1 1 100%}#phx-ln .sw button{flex:1;justify-content:center}#phx-ln .dd{flex:1}#phx-ln .ddb{width:100%;min-width:0}#phx-ln .ddl{width:100%}#phx-ln .vb.m{height:min(68vh,600px);width:calc(min(68vh,600px) * 9 / 16)}#phx-ln .ft a{flex:1 1 100%;justify-content:center}}' +
  '@media (prefers-reduced-motion:reduce){#phx-ln,#phx-ln *{animation:none!important;transition:none!important}}';
  var st = document.createElement('style'); st.id = 'phx-ln-css'; st.textContent = css; document.head.appendChild(st);

  /* menu items: site / cabinet header right after «Главная» (before «О нас»), cabinet side menu after «Мой офис» */
  var addNav = function () {
    [].forEach.call(document.querySelectorAll('ul.menuList'), function (ul) {
      if (ul.querySelector(':scope > li > .phx-lnl')) return;
      var ab = ul.querySelector(':scope > li > a[href="/about/"]'), ref = ab || ul.querySelector(':scope > li > a[href="/contacts/"]'); if (!ref) return;
      var li = document.createElement('li'), a = document.createElement('a');
      a.href = '#learn'; a.className = (cls(ref.className) + ' phx-lnl').trim();
      a.innerHTML = (ref.querySelector('.phx-ni') ? '<i class="phx-ni">' + CAP + '</i>' : '') + '<span>' + esc(T[0]) + '</span>';
      a.addEventListener('click', function (e) { e.preventDefault(); open(); });
      li.appendChild(a); var rl = ref.closest('li');
      if (ab && rl && rl.parentNode === ul) ul.insertBefore(li, rl); else ul.insertBefore(li, ul.firstChild);
    });
    /* «Zoom» goes right after «Обучение» */
    [].forEach.call(document.querySelectorAll('ul.menuList'), function (ul) {
      var me = ul.querySelector(':scope > li > .phx-lnl'), zm = ul.querySelector(':scope > li > .phx-zhl');
      if (!me || !zm) return; var ml = me.parentNode, zl = zm.parentNode;
      if (ml.nextElementSibling !== zl) ul.insertBefore(zl, ml.nextSibling);
    });
    [].forEach.call(document.querySelectorAll('ul.cabMenuList'), function (ul) {
      if (ul.querySelector('.phx-lnl')) return;
      var of = ul.querySelector('a[href="/account/"]'), ol = of && of.closest('li'); if (!ol) return;
      var li = document.createElement('li'), a = document.createElement('a');
      a.href = '#learn'; a.className = 'phx-lnl';
      a.innerHTML = '<span class="cabIcon phx-lnc">' + CAP + '</span> <span>' + esc(T[0]) + '</span>';
      a.addEventListener('click', function (e) { e.preventDefault(); open(); });
      li.appendChild(a); ul.insertBefore(li, ol.nextSibling);
    });
  };
  var fixIcons = function () {
    [].forEach.call(document.querySelectorAll('ul.menuList .phx-lnl'), function (a) {
      if (a.querySelector('.phx-ni')) return; var ul = a.closest('ul'), c = ul && ul.querySelector('a[href="/about/"],a[href="/contacts/"]');
      if (c && c.querySelector('.phx-ni')) { var i = document.createElement('i'); i.className = 'phx-ni'; i.innerHTML = CAP; a.insertBefore(i, a.firstChild); cls(c.className).split(' ').forEach(function (k) { if (k) a.classList.add(k); }); }
    });
  };

  var ov = null;
  var stopMedia = function () { if (!ov) return; [].forEach.call(ov.querySelectorAll('video'), function (v) { try { v.pause(); } catch (e) {} }); };
  var close = function () {
    if (!ov) return; stopMedia(); ov.remove(); ov = null;
    document.documentElement.classList.remove('phx-ln-on');
    if (location.hash === '#learn') try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
    document.removeEventListener('keydown', onKey);
  };
  var onKey = function (e) { if (e.key === 'Escape') close(); };
  var open = function () {
    if (ov) return; syncLang(true); noYt = ytDown === true;
    if (ytDown === null) { /* YouTube blocked or offline for this visitor: play our own copy of the English video */
      var im = new Image(), fin = function (ok) { if (ytDown !== null) return; ytDown = !ok; if (!ok && ov && vlang === 'en' && !noYt) { noYt = true; render(false); } };
      im.onload = function () { fin(true); }; im.onerror = function () { fin(false); }; setTimeout(function () { fin(false); }, 4000);
      im.src = 'https://www.youtube.com/favicon.ico?phx=' + Date.now(); }
    ov = document.createElement('div'); ov.id = 'phx-ln'; ov.className = 'phx-xl'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', T[0]); if (RTL) ov.setAttribute('dir', 'rtl');
    ov.innerHTML = '<div class="w"><button type="button" class="x" aria-label="' + esc(T[6]) + '">×</button>' +
      '<div class="hd"><div class="lg">' + CAP + '</div><div><h2>' + esc(T[0]) + '</h2><p>' + esc(T[1]) + '</p></div></div><div class="bd"></div></div>';
    document.body.appendChild(ov); document.documentElement.classList.add('phx-ln-on');
    ov.querySelector('.x').addEventListener('click', close);
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
    document.addEventListener('keydown', onKey);
    if (location.hash !== '#learn') try { history.replaceState(null, '', location.pathname + location.search + '#learn'); } catch (e) {}
    render(false);
  };

  var render = function (auto) {
    if (!ov) return; stopMedia();
    var bd = ov.querySelector('.bd'), yt = vlang === 'en' && !noYt, h = '';
    h += '<div class="bar"><div class="sw" role="tablist">' +
      '<button type="button" data-d="d" class="' + (dev === 'd' ? 'on' : '') + '">' + PC + esc(T[2]) + '</button>' +
      '<button type="button" data-d="m" class="' + (dev === 'm' ? 'on' : '') + '">' + PH + esc(T[3]) + '</button></div>' +
      '<div class="lgs"><span>' + esc(T[4]) + '</span><div class="dd"><button type="button" class="ddb" aria-haspopup="listbox" aria-expanded="false">' + flag(vlang) + '<b>' + (VL.filter(function (l) { return l[0] === vlang; })[0] || VL[0])[1] + '</b><svg class="cv" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>' +
      '<div class="ddl" role="listbox" hidden>' + VL.map(function (l) { return '<button type="button" role="option" data-l="' + l[0] + '" class="' + (l[0] === vlang ? 'on' : '') + '">' + flag(l[0]) + '<span>' + l[1] + '</span></button>'; }).join('') + '</div></div></div></div>';
    var title = T[5][cur], src;
    if (yt) src = '<iframe src="https://www.youtube.com/embed/' + YT[dev][cur] + '?rel=0&modestbranding=1&playsinline=1&hl=' + LG + '&cc_lang_pref=' + LG + (auto ? '&autoplay=1' : '') + '" title="' + esc(title) + '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>';
    else src = '<video controls playsinline preload="metadata"' + (auto ? ' autoplay' : '') + ' src="' + CDN + V[vlang][dev][cur] + '.mp4"></video>';
    h += '<div class="mn' + (dev === 'm' ? ' gm' : '') + '"><div class="pl"><div class="pt"><b>' + esc(T[7]) + ' ' + (cur + 1) + '</b><span class="tt">' + esc(title) + '</span><button type="button" class="dl">' + DLI + '<span>' + esc(T[9]) + '</span></button></div><div class="vb ' + dev + '">' + src + '</div>' +
      (vlang === 'en' ? '<div class="yl"><a href="https://youtu.be/' + YT[dev][cur] + '" target="_blank" rel="noopener">▶ ' + esc(T[8]) + '</a>' + (yt ? '<a href="#" class="nyt">' + esc(T[10]) + '</a>' : '') + '</div>' : '') + '</div>';
    h += '<div class="ls">' + T[5].map(function (n, i) { return '<button type="button" data-i="' + i + '" class="' + (i === cur ? 'on' : '') + '"><i>' + ICO[i] + '</i><em>0' + (i + 1) + '</em><span>' + esc(n) + '</span></button>'; }).join('') + '</div></div>';
    h += '<div class="ft"><a href="' + CH + '" target="_blank" rel="noopener">' + TG + (LG === 'ru' ? 'Telegram-канал' : 'Telegram Channel') + '</a><a href="' + GR + '" target="_blank" rel="noopener">' + TG + (LG === 'ru' ? 'Telegram-группа' : 'Telegram Group') + '</a></div>';
    bd.innerHTML = h;
    var ny = bd.querySelector('.nyt'); if (ny) ny.addEventListener('click', function (e) { e.preventDefault(); noYt = true; render(true); });
    var db = bd.querySelector('.dl');
    if (db) db.addEventListener('click', function () {
      if (db.disabled) return; var url = CDN + V[vlang][dev][cur] + '.mp4', name = 'PHOINEXES_Lesson-' + (cur + 1) + '_' + EN[cur] + '_' + vlang.toUpperCase() + '_' + (dev === 'm' ? 'Mobile' : 'Desktop') + '.mp4';
      var lb = db.querySelector('span'), t0 = lb.textContent; db.disabled = true;
      var done = function () { db.disabled = false; lb.textContent = t0; };
      var save = function (blob) { var u = URL.createObjectURL(blob), a = document.createElement('a'); a.href = u; a.download = name; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(u); a.remove(); }, 4000); done(); };
      fetch(url, { mode: 'cors' }).then(function (r) {
        if (!r.ok) throw 0; var total = +r.headers.get('content-length') || 0;
        if (!r.body || !total || !window.ReadableStream) return r.blob().then(save);
        var rd = r.body.getReader(), got = 0, parts = [];
        var pump = function () { return rd.read().then(function (x) { if (x.done) { save(new Blob(parts, { type: 'video/mp4' })); return; } parts.push(x.value); got += x.value.length; lb.textContent = Math.floor(got * 100 / total) + '%'; return pump(); }); };
        return pump();
      }).catch(function () { done(); try { window.open(url, '_blank', 'noopener'); } catch (e) {} });
    });
    var vd = bd.querySelector('video');
    if (vd && !auto) { /* show a bright frame instead of the dark first second, start from 0 on play */
      vd.addEventListener('loadedmetadata', function () { try { if (vd.paused && vd.currentTime < 1) vd.currentTime = Math.min(2.2, (vd.duration || 4) / 3); } catch (e) {} }, { once: true });
      vd.addEventListener('play', function () { try { if (!vd.__phx0) { vd.__phx0 = 1; vd.currentTime = 0; } } catch (e) {} });
    }
    [].forEach.call(bd.querySelectorAll('.sw button'), function (b) { b.addEventListener('click', function () { if (dev === b.dataset.d) return; dev = b.dataset.d; ls('phxLearnD', dev); render(false); }); });
    var ddb = bd.querySelector('.ddb'), ddl = bd.querySelector('.ddl');
    var ddSet = function (on) { ddl.hidden = !on; ddb.setAttribute('aria-expanded', on ? 'true' : 'false'); };
    ddb.addEventListener('click', function (e) { e.stopPropagation(); ddSet(ddl.hidden); if (!ddl.hidden) { var o = ddl.querySelector('.on'); if (o && o.scrollIntoView) try { o.scrollIntoView({ block: 'nearest' }); } catch (x) {} } });
    [].forEach.call(ddl.querySelectorAll('button'), function (b) { b.addEventListener('click', function (e) { e.stopPropagation(); ddSet(false); if (vlang !== b.dataset.l) { vlang = b.dataset.l; render(false); } }); });
    bd.addEventListener('click', function (e) { if (!ddl.hidden && !e.target.closest('.dd')) ddSet(false); });
    [].forEach.call(bd.querySelectorAll('.ls button'), function (b) { b.addEventListener('click', function () { cur = +b.dataset.i; render(true); var p = bd.querySelector('.pl'); if (p && p.scrollIntoView) try { p.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) {} }); });
  };

  var boot = function () {
    addNav(); fixIcons(); setTimeout(fixIcons, 1500); setTimeout(fixIcons, 4000);
    var dt = 0; new MutationObserver(function () { clearTimeout(dt); dt = setTimeout(function () { addNav(); fixIcons(); syncLang(); }, 400); }).observe(document.body, { childList: true, subtree: true });
    if (location.hash === '#learn') setTimeout(open, 600);
    window.addEventListener('hashchange', function () { if (location.hash === '#learn') open(); });
    window.phxLearnOpen = open;
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
