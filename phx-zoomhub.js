/* PHOINEXES — «Zoom» tab (test build, 04.12.2026).
   Adds a «Zoom» item to the site / cabinet menu (after «Контакты»). It opens a panel with:
   the next meeting (poster, countdown, time in the visitor's zone, Join Zoom / Join from browser, meeting ID),
   a live YouTube player when a live stream is set, the meeting time by country, recordings of past meetings
   (YouTube) and how to join. Data: zoom.json in this repo. Opens with #zoom in the address too. Only reads. */
(function () {
  if (window.__phxZh) return; window.__phxZh = true;
  var B = 'https://vpozhar556-star.github.io/phoinexes-widget/';
  var CH = 'https://t.me/phoinexesofficial', GR = 'https://t.me/phoinexesgroup';
  var RU = /^ru/i.test(document.documentElement.lang || '');
  var TT = {"en": {"nav": "Zoom", "title": "PHOINEXES ZOOM", "sub": "Meetings, live streams and recordings", "next": "Next meeting", "live": "LIVE NOW", "starts": "Starts in", "yours": "Your time", "join": "Join Zoom", "web": "Join from browser — no app", "id": "Meeting ID", "copy": "Copy", "copied": "Copied ✓", "none": "A new meeting is coming soon — follow the announcements in the company channel.", "zones": "Meeting time by country", "rec": "Meeting recordings", "recNone": "Recordings of past meetings will appear here.", "how": "How to join", "h1": "Press «Join Zoom» — the Zoom app opens (if you do not have it, Zoom offers to install it).", "h2": "No app or do not want to install it — «Join from browser», type your name and press «Join».", "h3": "Put your PHOINEXES login in your name — so people know who you are.", "h4": "Keep your microphone off and write questions in the meeting chat.", "ch": "Company channel", "gr": "Company group", "close": "Close", "ended": "The meeting is over", "watch": "Watch", "d": "d", "lt": "Live stream", "open": "Entry is open", "recSoon": "Recording coming soon", "watchRec": "Watch recording", "past": "Past meeting"}, "ru": {"nav": "Zoom", "title": "PHOINEXES ZOOM", "sub": "Встречи, прямые трансляции и записи", "next": "Ближайшая встреча", "live": "СЕЙЧАС В ЭФИРЕ", "starts": "Начало через", "yours": "Ваше время", "join": "Войти в Zoom", "web": "Войти через браузер — без приложения", "id": "ID встречи", "copy": "Копировать", "copied": "Скопировано ✓", "none": "Новая встреча скоро — следите за анонсами в канале компании.", "zones": "Время встречи по странам", "rec": "Записи встреч", "recNone": "Записи прошлых встреч появятся здесь.", "how": "Как подключиться", "h1": "Нажмите «Войти в Zoom» — откроется приложение Zoom (если его нет, Zoom предложит установить).", "h2": "Нет приложения или не хотите ставить — «Войти через браузер», введите имя и нажмите «Войти».", "h3": "В имени укажите свой логин PHOINEXES — так вас узнают на встрече.", "h4": "Микрофон держите выключенным, вопросы пишите в чат встречи.", "ch": "Канал компании", "gr": "Группа компании", "close": "Закрыть", "ended": "Встреча прошла", "watch": "Смотреть", "d": "д", "lt": "Прямая трансляция", "open": "Вход открыт", "recSoon": "Запись скоро появится", "watchRec": "Смотреть запись", "past": "Прошедшая встреча"}, "de": {"nav": "Zoom", "title": "PHOINEXES ZOOM", "sub": "Meetings, Livestreams und Aufzeichnungen", "next": "Nächstes Meeting", "live": "JETZT LIVE", "starts": "Beginn in", "yours": "Deine Zeit", "join": "Zoom beitreten", "web": "Im Browser beitreten — ohne App", "id": "Meeting-ID", "copy": "Kopieren", "copied": "Kopiert ✓", "none": "Ein neues Meeting kommt bald — folge den Ankündigungen im Kanal des Unternehmens.", "zones": "Meeting-Zeit nach Land", "rec": "Aufzeichnungen", "recNone": "Aufzeichnungen vergangener Meetings erscheinen hier.", "how": "So nimmst du teil", "h1": "Drücke «Zoom beitreten» — die Zoom-App öffnet sich (falls nicht installiert, bietet Zoom die Installation an).", "h2": "Keine App oder keine Installation gewünscht — «Im Browser beitreten», Namen eingeben und «Beitreten» drücken.", "h3": "Gib deinen PHOINEXES-Login als Namen an — so erkennt man dich.", "h4": "Lass dein Mikrofon aus und stelle Fragen im Meeting-Chat.", "ch": "Kanal des Unternehmens", "gr": "Gruppe des Unternehmens", "close": "Schließen", "ended": "Das Meeting ist vorbei", "watch": "Ansehen", "d": "T", "lt": "Livestream", "open": "Eintritt offen", "recSoon": "Aufzeichnung folgt in Kürze", "watchRec": "Aufzeichnung ansehen", "past": "Vergangenes Meeting"}, "es": {"nav": "Zoom", "title": "PHOINEXES ZOOM", "sub": "Reuniones, transmisiones en vivo y grabaciones", "next": "Próxima reunión", "live": "EN VIVO", "starts": "Empieza en", "yours": "Tu hora", "join": "Entrar a Zoom", "web": "Entrar desde el navegador — sin app", "id": "ID de la reunión", "copy": "Copiar", "copied": "Copiado ✓", "none": "Pronto habrá una nueva reunión: sigue los anuncios en el canal de la empresa.", "zones": "Hora de la reunión por país", "rec": "Grabaciones", "recNone": "Aquí aparecerán las grabaciones de reuniones pasadas.", "how": "Cómo entrar", "h1": "Pulsa «Entrar a Zoom»: se abre la app de Zoom (si no la tienes, Zoom te ofrecerá instalarla).", "h2": "Sin app o sin instalar: «Entrar desde el navegador», escribe tu nombre y pulsa «Entrar».", "h3": "Pon tu login de PHOINEXES como nombre para que te reconozcan.", "h4": "Mantén el micrófono apagado y escribe tus preguntas en el chat.", "ch": "Canal de la empresa", "gr": "Grupo de la empresa", "close": "Cerrar", "ended": "La reunión terminó", "watch": "Ver", "d": "d", "lt": "Transmisión en vivo", "open": "Acceso abierto", "recSoon": "La grabación estará disponible pronto", "watchRec": "Ver grabación", "past": "Reunión pasada"}, "fr": {"nav": "Zoom", "title": "PHOINEXES ZOOM", "sub": "Réunions, directs et enregistrements", "next": "Prochaine réunion", "live": "EN DIRECT", "starts": "Début dans", "yours": "Votre heure", "join": "Rejoindre Zoom", "web": "Rejoindre dans le navigateur — sans appli", "id": "ID de réunion", "copy": "Copier", "copied": "Copié ✓", "none": "Une nouvelle réunion arrive bientôt — suivez les annonces dans la chaîne de l’entreprise.", "zones": "Heure de la réunion par pays", "rec": "Enregistrements", "recNone": "Les enregistrements des réunions passées apparaîtront ici.", "how": "Comment rejoindre", "h1": "Appuyez sur «Rejoindre Zoom» — l’appli Zoom s’ouvre (sinon Zoom propose de l’installer).", "h2": "Pas d’appli ou pas envie d’installer — «Rejoindre dans le navigateur», saisissez votre nom et appuyez sur «Rejoindre».", "h3": "Mettez votre login PHOINEXES comme nom pour qu’on vous reconnaisse.", "h4": "Gardez le micro coupé et posez vos questions dans le chat.", "ch": "Chaîne de l’entreprise", "gr": "Groupe de l’entreprise", "close": "Fermer", "ended": "La réunion est terminée", "watch": "Regarder", "d": "j", "lt": "Direct", "open": "Accès ouvert", "recSoon": "Enregistrement bientôt disponible", "watchRec": "Voir l'enregistrement", "past": "Réunion passée"}, "it": {"nav": "Zoom", "title": "PHOINEXES ZOOM", "sub": "Riunioni, dirette e registrazioni", "next": "Prossima riunione", "live": "IN DIRETTA", "starts": "Inizia tra", "yours": "La tua ora", "join": "Entra su Zoom", "web": "Entra dal browser — senza app", "id": "ID riunione", "copy": "Copia", "copied": "Copiato ✓", "none": "Presto una nuova riunione: segui gli annunci nel canale dell’azienda.", "zones": "Orario della riunione per paese", "rec": "Registrazioni", "recNone": "Qui appariranno le registrazioni delle riunioni passate.", "how": "Come partecipare", "h1": "Premi «Entra su Zoom»: si apre l’app Zoom (se non c’è, Zoom propone di installarla).", "h2": "Niente app o non vuoi installarla: «Entra dal browser», scrivi il nome e premi «Entra».", "h3": "Usa il tuo login PHOINEXES come nome, così ti riconoscono.", "h4": "Tieni il microfono spento e scrivi le domande nella chat.", "ch": "Canale dell’azienda", "gr": "Gruppo dell’azienda", "close": "Chiudi", "ended": "La riunione è finita", "watch": "Guarda", "d": "g", "lt": "Diretta", "open": "Accesso aperto", "recSoon": "Registrazione in arrivo", "watchRec": "Guarda la registrazione", "past": "Incontro passato"}, "pt": {"nav": "Zoom", "title": "PHOINEXES ZOOM", "sub": "Reuniões, transmissões ao vivo e gravações", "next": "Próxima reunião", "live": "AO VIVO", "starts": "Começa em", "yours": "Seu horário", "join": "Entrar no Zoom", "web": "Entrar pelo navegador — sem app", "id": "ID da reunião", "copy": "Copiar", "copied": "Copiado ✓", "none": "Uma nova reunião vem aí — acompanhe os anúncios no canal da empresa.", "zones": "Horário da reunião por país", "rec": "Gravações", "recNone": "As gravações das reuniões anteriores aparecerão aqui.", "how": "Como entrar", "h1": "Toque em «Entrar no Zoom» — o app Zoom abre (se não tiver, o Zoom oferece instalar).", "h2": "Sem app ou sem instalar — «Entrar pelo navegador», digite seu nome e toque em «Entrar».", "h3": "Use seu login PHOINEXES como nome para que reconheçam você.", "h4": "Deixe o microfone desligado e faça perguntas no chat.", "ch": "Canal da empresa", "gr": "Grupo da empresa", "close": "Fechar", "ended": "A reunião terminou", "watch": "Assistir", "d": "d", "lt": "Ao vivo", "open": "Entrada aberta", "recSoon": "Gravação disponível em breve", "watchRec": "Ver gravação", "past": "Reunião anterior"}, "pl": {"nav": "Zoom", "title": "PHOINEXES ZOOM", "sub": "Spotkania, transmisje na żywo i nagrania", "next": "Najbliższe spotkanie", "live": "NA ŻYWO", "starts": "Start za", "yours": "Twój czas", "join": "Dołącz do Zoom", "web": "Dołącz w przeglądarce — bez aplikacji", "id": "ID spotkania", "copy": "Kopiuj", "copied": "Skopiowano ✓", "none": "Wkrótce nowe spotkanie — śledź ogłoszenia na kanale firmy.", "zones": "Godzina spotkania według kraju", "rec": "Nagrania spotkań", "recNone": "Tu pojawią się nagrania poprzednich spotkań.", "how": "Jak dołączyć", "h1": "Naciśnij «Dołącz do Zoom» — otworzy się aplikacja Zoom (jeśli jej nie masz, Zoom zaproponuje instalację).", "h2": "Bez aplikacji — «Dołącz w przeglądarce», wpisz imię i naciśnij «Dołącz».", "h3": "Jako imię podaj swój login PHOINEXES — wtedy wszyscy wiedzą, kim jesteś.", "h4": "Trzymaj mikrofon wyłączony, pytania pisz na czacie.", "ch": "Kanał firmy", "gr": "Grupa firmy", "close": "Zamknij", "ended": "Spotkanie się zakończyło", "watch": "Oglądaj", "d": "d", "lt": "Transmisja na żywo", "open": "Wejście otwarte", "recSoon": "Nagranie wkrótce", "watchRec": "Obejrzyj nagranie", "past": "Minione spotkanie"}, "fil": {"nav": "Zoom", "title": "PHOINEXES ZOOM", "sub": "Mga meeting, live stream at recording", "next": "Susunod na meeting", "live": "LIVE NA", "starts": "Magsisimula sa", "yours": "Oras mo", "join": "Sumali sa Zoom", "web": "Sumali sa browser — walang app", "id": "Meeting ID", "copy": "Kopyahin", "copied": "Nakopya ✓", "none": "May bagong meeting na malapit na — sundan ang anunsyo sa channel ng kumpanya.", "zones": "Oras ng meeting ayon sa bansa", "rec": "Mga recording", "recNone": "Dito lalabas ang mga recording ng nakaraang meeting.", "how": "Paano sumali", "h1": "Pindutin ang «Sumali sa Zoom» — magbubukas ang Zoom app (kung wala, iaalok ng Zoom na i-install).", "h2": "Walang app — «Sumali sa browser», ilagay ang pangalan at pindutin ang «Sumali».", "h3": "Ilagay ang iyong PHOINEXES login bilang pangalan para makilala ka.", "h4": "Naka-off ang mikropono; isulat ang tanong sa chat.", "ch": "Channel ng kumpanya", "gr": "Grupo ng kumpanya", "close": "Isara", "ended": "Tapos na ang meeting", "watch": "Panoorin", "d": "a", "lt": "Live stream", "open": "Bukas na ang pasukan", "recSoon": "Malapit nang ilabas ang recording", "watchRec": "Panoorin ang recording", "past": "Nakaraang meeting"}, "ja": {"nav": "Zoom", "title": "PHOINEXES ZOOM", "sub": "ミーティング・ライブ配信・録画", "next": "次のミーティング", "live": "ライブ中", "starts": "開始まで", "yours": "あなたの時刻", "join": "Zoomに参加", "web": "ブラウザで参加 — アプリ不要", "id": "ミーティングID", "copy": "コピー", "copied": "コピーしました ✓", "none": "新しいミーティングはまもなく — 会社のチャンネルでお知らせします。", "zones": "国別のミーティング時刻", "rec": "録画", "recNone": "過去のミーティングの録画はここに表示されます。", "how": "参加方法", "h1": "「Zoomに参加」を押すとZoomアプリが開きます（未インストールならインストールを案内します）。", "h2": "アプリなしなら「ブラウザで参加」— 名前を入力して「参加」を押します。", "h3": "名前にPHOINEXESのログインを入れると誰か分かります。", "h4": "マイクはオフにして、質問はチャットへ。", "ch": "会社のチャンネル", "gr": "会社のグループ", "close": "閉じる", "ended": "ミーティングは終了しました", "watch": "視聴", "d": "日", "lt": "ライブ配信", "open": "入室可能", "recSoon": "録画は近日公開", "watchRec": "録画を見る", "past": "過去のミーティング"}, "ko": {"nav": "Zoom", "title": "PHOINEXES ZOOM", "sub": "미팅, 라이브 방송 및 녹화", "next": "다음 미팅", "live": "지금 라이브", "starts": "시작까지", "yours": "내 시간", "join": "Zoom 참여", "web": "브라우저로 참여 — 앱 없이", "id": "미팅 ID", "copy": "복사", "copied": "복사됨 ✓", "none": "새 미팅이 곧 열립니다 — 회사 채널 공지를 확인하세요.", "zones": "국가별 미팅 시간", "rec": "녹화", "recNone": "지난 미팅 녹화가 여기에 표시됩니다.", "how": "참여 방법", "h1": "«Zoom 참여»를 누르면 Zoom 앱이 열립니다 (없으면 설치를 안내합니다).", "h2": "앱 없이 — «브라우저로 참여», 이름을 입력하고 «참가»를 누르세요.", "h3": "이름에 PHOINEXES 로그인을 적어 주세요.", "h4": "마이크는 꺼 두고 질문은 채팅으로.", "ch": "회사 채널", "gr": "회사 그룹", "close": "닫기", "ended": "미팅이 끝났습니다", "watch": "보기", "d": "일", "lt": "라이브 방송", "open": "입장 가능", "recSoon": "녹화 영상 곧 공개", "watchRec": "녹화 보기", "past": "지난 미팅"}, "hi": {"nav": "Zoom", "title": "PHOINEXES ZOOM", "sub": "मीटिंग, लाइव स्ट्रीम और रिकॉर्डिंग", "next": "अगली मीटिंग", "live": "अभी लाइव", "starts": "शुरू होने में", "yours": "आपका समय", "join": "Zoom से जुड़ें", "web": "ब्राउज़र से जुड़ें — ऐप के बिना", "id": "मीटिंग ID", "copy": "कॉपी करें", "copied": "कॉपी हो गया ✓", "none": "नई मीटिंग जल्द — कंपनी चैनल पर घोषणाएँ देखें।", "zones": "देशों के अनुसार मीटिंग का समय", "rec": "रिकॉर्डिंग", "recNone": "पिछली मीटिंग की रिकॉर्डिंग यहाँ दिखेंगी।", "how": "कैसे जुड़ें", "h1": "«Zoom से जुड़ें» दबाएँ — Zoom ऐप खुलेगा (न हो तो Zoom इंस्टॉल करने को कहेगा)।", "h2": "ऐप नहीं है — «ब्राउज़र से जुड़ें», नाम लिखें और «Join» दबाएँ।", "h3": "नाम में अपना PHOINEXES लॉगिन लिखें ताकि लोग पहचानें।", "h4": "माइक बंद रखें, सवाल चैट में लिखें।", "ch": "कंपनी चैनल", "gr": "कंपनी ग्रुप", "close": "बंद करें", "ended": "मीटिंग समाप्त", "watch": "देखें", "d": "दि", "lt": "लाइव स्ट्रीम", "open": "प्रवेश खुला है", "recSoon": "रिकॉर्डिंग जल्द उपलब्ध होगी", "watchRec": "रिकॉर्डिंग देखें", "past": "पिछली मीटिंग"}, "ar": {"nav": "Zoom", "title": "PHOINEXES ZOOM", "sub": "اجتماعات وبث مباشر وتسجيلات", "next": "الاجتماع القادم", "live": "مباشر الآن", "starts": "يبدأ بعد", "yours": "توقيتك", "join": "انضم إلى Zoom", "web": "انضم من المتصفح — بدون تطبيق", "id": "معرّف الاجتماع", "copy": "نسخ", "copied": "تم النسخ ✓", "none": "اجتماع جديد قريبًا — تابع الإعلانات في قناة الشركة.", "zones": "وقت الاجتماع حسب الدولة", "rec": "التسجيلات", "recNone": "ستظهر هنا تسجيلات الاجتماعات السابقة.", "how": "كيفية الانضمام", "h1": "اضغط «انضم إلى Zoom» — يفتح تطبيق Zoom (وإن لم يكن مثبتًا يقترح Zoom تثبيته).", "h2": "بدون تطبيق — «انضم من المتصفح»، اكتب اسمك واضغط «انضمام».", "h3": "اكتب اسم دخولك في PHOINEXES كاسم ليعرفك الجميع.", "h4": "أبقِ الميكروفون مغلقًا واكتب أسئلتك في الدردشة.", "ch": "قناة الشركة", "gr": "مجموعة الشركة", "close": "إغلاق", "ended": "انتهى الاجتماع", "watch": "مشاهدة", "d": "ي", "lt": "بث مباشر", "open": "الدخول مفتوح", "recSoon": "التسجيل قريبًا", "watchRec": "مشاهدة التسجيل", "past": "اجتماع سابق"}, "fa": {"nav": "Zoom", "title": "PHOINEXES ZOOM", "sub": "جلسه‌ها، پخش زنده و ضبط‌ها", "next": "جلسه بعدی", "live": "پخش زنده", "starts": "شروع تا", "yours": "وقت شما", "join": "ورود به Zoom", "web": "ورود از مرورگر — بدون برنامه", "id": "شناسه جلسه", "copy": "کپی", "copied": "کپی شد ✓", "none": "جلسه جدید به‌زودی — اطلاعیه‌ها را در کانال شرکت دنبال کنید.", "zones": "زمان جلسه بر اساس کشور", "rec": "ضبط‌ها", "recNone": "ضبط جلسه‌های قبلی اینجا نمایش داده می‌شود.", "how": "نحوه ورود", "h1": "«ورود به Zoom» را بزنید — برنامه Zoom باز می‌شود (اگر نصب نیست، Zoom نصب را پیشنهاد می‌کند).", "h2": "بدون برنامه — «ورود از مرورگر»، نام را بنویسید و «ورود» را بزنید.", "h3": "نام کاربری PHOINEXES خود را به‌عنوان نام بنویسید.", "h4": "میکروفون را خاموش نگه دارید و سؤال‌ها را در چت بنویسید.", "ch": "کانال شرکت", "gr": "گروه شرکت", "close": "بستن", "ended": "جلسه تمام شد", "watch": "تماشا", "d": "ر", "lt": "پخش زنده", "open": "ورود باز است", "recSoon": "ضبط جلسه به‌زودی", "watchRec": "تماشای ضبط جلسه", "past": "جلسهٔ گذشته"}, "ka": {"nav": "Zoom", "title": "PHOINEXES ZOOM", "sub": "შეხვედრები, პირდაპირი ეთერი და ჩანაწერები", "next": "შემდეგი შეხვედრა", "live": "ახლა ეთერში", "starts": "დაწყებამდე", "yours": "თქვენი დრო", "join": "Zoom-ში შესვლა", "web": "ბრაუზერიდან — აპის გარეშე", "id": "შეხვედრის ID", "copy": "კოპირება", "copied": "დაკოპირდა ✓", "none": "ახალი შეხვედრა მალე — ადევნეთ თვალი კომპანიის არხს.", "zones": "შეხვედრის დრო ქვეყნების მიხედვით", "rec": "ჩანაწერები", "recNone": "წარსული შეხვედრების ჩანაწერები აქ გამოჩნდება.", "how": "როგორ შევიდე", "h1": "დააჭირეთ «Zoom-ში შესვლა» — გაიხსნება Zoom აპი (თუ არ გაქვთ, Zoom შემოგთავაზებთ დაყენებას).", "h2": "აპის გარეშე — «ბრაუზერიდან», ჩაწერეთ სახელი და დააჭირეთ «შესვლა».", "h3": "სახელად მიუთითეთ თქვენი PHOINEXES ლოგინი.", "h4": "მიკროფონი გამორთული გქონდეთ, კითხვები ჩატში დაწერეთ.", "ch": "კომპანიის არხი", "gr": "კომპანიის ჯგუფი", "close": "დახურვა", "ended": "შეხვედრა დასრულდა", "watch": "ყურება", "d": "დ", "lt": "პირდაპირი ეთერი", "open": "შესვლა ღიაა", "recSoon": "ჩანაწერი მალე გამოჩნდება", "watchRec": "ჩანაწერის ნახვა", "past": "წარსული შეხვედრა"}, "am": {"nav": "Zoom", "title": "PHOINEXES ZOOM", "sub": "ስብሰባዎች፣ ቀጥታ ስርጭቶች እና ቅጂዎች", "next": "ቀጣይ ስብሰባ", "live": "አሁን በቀጥታ", "starts": "የሚጀምረው በ", "yours": "የእርስዎ ሰዓት", "join": "Zoom ይቀላቀሉ", "web": "በአሳሽ ይቀላቀሉ — ያለ መተግበሪያ", "id": "የስብሰባ መታወቂያ", "copy": "ቅዳ", "copied": "ተቀድቷል ✓", "none": "አዲስ ስብሰባ በቅርቡ — በኩባንያው ቻናል ማስታወቂያዎችን ይከታተሉ።", "zones": "የስብሰባ ሰዓት በአገር", "rec": "ቅጂዎች", "recNone": "ያለፉ ስብሰባዎች ቅጂዎች እዚህ ይታያሉ።", "how": "እንዴት እንደሚቀላቀሉ", "h1": "«Zoom ይቀላቀሉ»ን ይጫኑ — የZoom መተግበሪያ ይከፈታል (ከሌለ Zoom እንዲጭኑ ይጠቁማል)።", "h2": "ያለ መተግበሪያ — «በአሳሽ ይቀላቀሉ»፣ ስምዎን ይጻፉና «Join»ን ይጫኑ።", "h3": "በስምዎ የPHOINEXES መግቢያ ስምዎን ያስገቡ።", "h4": "ማይክሮፎኑን ያጥፉ፤ ጥያቄዎችን በቻት ይጻፉ።", "ch": "የኩባንያው ቻናል", "gr": "የኩባንያው ቡድን", "close": "ዝጋ", "ended": "ስብሰባው አልቋል", "watch": "ይመልከቱ", "d": "ቀ", "lt": "ቀጥታ ስርጭት", "open": "መግቢያ ክፍት ነው", "recSoon": "ቅጂው በቅርቡ ይቀርባል", "watchRec": "ቅጂውን ይመልከቱ", "past": "ያለፈ ስብሰባ"}, "vi": {"nav": "Zoom", "title": "PHOINEXES ZOOM", "sub": "Họp, phát trực tiếp và bản ghi", "next": "Cuộc họp sắp tới", "live": "ĐANG TRỰC TIẾP", "starts": "Bắt đầu sau", "yours": "Giờ của bạn", "join": "Vào Zoom", "web": "Vào bằng trình duyệt — không cần ứng dụng", "id": "ID cuộc họp", "copy": "Sao chép", "copied": "Đã sao chép ✓", "none": "Cuộc họp mới sắp diễn ra — theo dõi thông báo trên kênh công ty.", "zones": "Giờ họp theo quốc gia", "rec": "Bản ghi", "recNone": "Bản ghi các cuộc họp trước sẽ hiện ở đây.", "how": "Cách tham gia", "h1": "Nhấn «Vào Zoom» — ứng dụng Zoom sẽ mở (nếu chưa có, Zoom sẽ gợi ý cài đặt).", "h2": "Không có ứng dụng — «Vào bằng trình duyệt», nhập tên và nhấn «Tham gia».", "h3": "Đặt tên là login PHOINEXES của bạn để mọi người nhận ra.", "h4": "Tắt micro, đặt câu hỏi trong chat.", "ch": "Kênh công ty", "gr": "Nhóm công ty", "close": "Đóng", "ended": "Cuộc họp đã kết thúc", "watch": "Xem", "d": "ng", "lt": "Phát trực tiếp", "open": "Đã mở cửa vào", "recSoon": "Bản ghi sẽ sớm có", "watchRec": "Xem bản ghi", "past": "Cuộc họp đã qua"}, "ms": {"nav": "Zoom", "title": "PHOINEXES ZOOM", "sub": "Mesyuarat, siaran langsung dan rakaman", "next": "Mesyuarat seterusnya", "live": "SEDANG LANGSUNG", "starts": "Bermula dalam", "yours": "Waktu anda", "join": "Sertai Zoom", "web": "Sertai melalui pelayar — tanpa aplikasi", "id": "ID mesyuarat", "copy": "Salin", "copied": "Disalin ✓", "none": "Mesyuarat baharu akan datang — ikuti pengumuman di saluran syarikat.", "zones": "Waktu mesyuarat mengikut negara", "rec": "Rakaman", "recNone": "Rakaman mesyuarat lepas akan dipaparkan di sini.", "how": "Cara menyertai", "h1": "Tekan «Sertai Zoom» — aplikasi Zoom dibuka (jika tiada, Zoom menawarkan pemasangan).", "h2": "Tiada aplikasi — «Sertai melalui pelayar», taip nama dan tekan «Sertai».", "h3": "Gunakan login PHOINEXES anda sebagai nama.", "h4": "Matikan mikrofon dan tulis soalan dalam sembang.", "ch": "Saluran syarikat", "gr": "Kumpulan syarikat", "close": "Tutup", "ended": "Mesyuarat telah tamat", "watch": "Tonton", "d": "h", "lt": "Siaran langsung", "open": "Kemasukan dibuka", "recSoon": "Rakaman akan tersedia tidak lama lagi", "watchRec": "Tonton rakaman", "past": "Mesyuarat lepas"}, "th": {"nav": "Zoom", "title": "PHOINEXES ZOOM", "sub": "การประชุม ไลฟ์สด และวิดีโอบันทึก", "next": "การประชุมครั้งถัดไป", "live": "กำลังไลฟ์", "starts": "เริ่มในอีก", "yours": "เวลาของคุณ", "join": "เข้าร่วม Zoom", "web": "เข้าผ่านเบราว์เซอร์ — ไม่ต้องใช้แอป", "id": "รหัสการประชุม", "copy": "คัดลอก", "copied": "คัดลอกแล้ว ✓", "none": "การประชุมใหม่เร็วๆ นี้ — ติดตามประกาศในช่องของบริษัท", "zones": "เวลาประชุมตามประเทศ", "rec": "วิดีโอบันทึก", "recNone": "วิดีโอบันทึกการประชุมที่ผ่านมาจะแสดงที่นี่", "how": "วิธีเข้าร่วม", "h1": "กด «เข้าร่วม Zoom» — แอป Zoom จะเปิด (หากยังไม่มี Zoom จะแนะนำให้ติดตั้ง)", "h2": "ไม่มีแอป — «เข้าผ่านเบราว์เซอร์» ใส่ชื่อแล้วกด «เข้าร่วม»", "h3": "ใส่ล็อกอิน PHOINEXES เป็นชื่อเพื่อให้ทุกคนรู้จักคุณ", "h4": "ปิดไมค์ไว้ และพิมพ์คำถามในแชท", "ch": "ช่องของบริษัท", "gr": "กลุ่มของบริษัท", "close": "ปิด", "ended": "การประชุมจบแล้ว", "watch": "ดู", "d": "ว", "lt": "ไลฟ์สด", "open": "เปิดให้เข้าแล้ว", "recSoon": "บันทึกการประชุมเร็ว ๆ นี้", "watchRec": "ดูบันทึกการประชุม", "past": "การประชุมที่ผ่านมา"}};
  var pickL = function () { var c = null; try { c = localStorage.getItem('phxLang'); } catch (e) {} if (c && TT[c]) return c; var h = (document.documentElement.lang || '').toLowerCase(); if (/^fil/.test(h)) return 'fil'; h = h.slice(0, 2); return TT[h] ? h : 'en'; };
  var LG = pickL(), T = TT[LG], RTL = LG === 'ar' || LG === 'fa';

  /* time by country: [flag, country RU, country EN, IANA zone] */
  var Z = [
    /* 15.12.2026: more countries (by time zone order) */
    ['🇲🇽', 'Мексика', 'Mexico', 'America/Mexico_City', 'mx'], ['🇺🇸', 'Нью-Йорк', 'New York', 'America/New_York', 'us'], ['🇨🇴', 'Колумбия', 'Colombia', 'America/Bogota', 'co'],
    ['🇧🇷', 'Бразилия', 'Brazil', 'America/Sao_Paulo', 'br'], ['🇬🇧', 'Великобритания', 'United Kingdom', 'Europe/London', 'gb'], ['🇬🇭', 'Гана', 'Ghana', 'Africa/Accra', 'gh'],
    ['🇵🇹', 'Португалия', 'Portugal', 'Europe/Lisbon', 'pt'], ['🇳🇬', 'Нигерия', 'Nigeria', 'Africa/Lagos', 'ng'], ['🇩🇪', 'Германия', 'Germany', 'Europe/Berlin', 'de'],
    ['🇫🇷', 'Франция', 'France', 'Europe/Paris', 'fr'], ['🇮🇹', 'Италия', 'Italy', 'Europe/Rome', 'it'], ['🇪🇸', 'Испания', 'Spain', 'Europe/Madrid', 'es'],
    ['🇵🇱', 'Польша', 'Poland', 'Europe/Warsaw', 'pl'], ['🇦🇹', 'Австрия', 'Austria', 'Europe/Vienna', 'at'], ['🇨🇭', 'Швейцария', 'Switzerland', 'Europe/Zurich', 'ch'],
    ['🇨🇿', 'Чехия', 'Czechia', 'Europe/Prague', 'cz'], ['🇳🇱', 'Нидерланды', 'Netherlands', 'Europe/Amsterdam', 'nl'], ['🇦🇱', 'Албания', 'Albania', 'Europe/Tirane', 'al'],
    ['🇿🇼', 'Зимбабве', 'Zimbabwe', 'Africa/Harare', 'zw'], ['🇿🇦', 'ЮАР', 'South Africa', 'Africa/Johannesburg', 'za'], ['🇺🇦', 'Украина', 'Ukraine', 'Europe/Kiev', 'ua'],
    ['🇪🇬', 'Египет', 'Egypt', 'Africa/Cairo', 'eg'], ['🇷🇺', 'Москва', 'Moscow', 'Europe/Moscow', 'ru'], ['🇰🇪', 'Кения', 'Kenya', 'Africa/Nairobi', 'ke'],
    ['🇹🇷', 'Турция', 'Turkey', 'Europe/Istanbul', 'tr'], ['🇪🇹', 'Эфиопия', 'Ethiopia', 'Africa/Addis_Ababa', 'et'], ['🇸🇦', 'Саудовская Аравия', 'Saudi Arabia', 'Asia/Riyadh', 'sa'],
    ['🇧🇭', 'Бахрейн', 'Bahrain', 'Asia/Bahrain', 'bh'], ['🇮🇷', 'Иран', 'Iran', 'Asia/Tehran', 'ir'], ['🇦🇪', 'ОАЭ', 'UAE', 'Asia/Dubai', 'ae'],
    ['🇬🇪', 'Грузия', 'Georgia', 'Asia/Tbilisi', 'ge'], ['🇰🇿', 'Казахстан', 'Kazakhstan', 'Asia/Almaty', 'kz'], ['🇵🇰', 'Пакистан', 'Pakistan', 'Asia/Karachi', 'pk'],
    ['🇮🇳', 'Индия', 'India', 'Asia/Kolkata', 'in'], ['🇧🇩', 'Бангладеш', 'Bangladesh', 'Asia/Dhaka', 'bd'], ['🇹🇭', 'Таиланд', 'Thailand', 'Asia/Bangkok', 'th'],
    ['🇻🇳', 'Вьетнам', 'Vietnam', 'Asia/Ho_Chi_Minh', 'vn'], ['🇮🇩', 'Индонезия', 'Indonesia', 'Asia/Jakarta', 'id'], ['🇵🇭', 'Филиппины', 'Philippines', 'Asia/Manila', 'ph'],
    ['🇲🇾', 'Малайзия', 'Malaysia', 'Asia/Kuala_Lumpur', 'my'], ['🇭🇰', 'Гонконг', 'Hong Kong', 'Asia/Hong_Kong', 'hk'], ['🇯🇵', 'Япония', 'Japan', 'Asia/Tokyo', 'jp'],
    ['🇰🇷', 'Южная Корея', 'South Korea', 'Asia/Seoul', 'kr'], ['🇦🇺', 'Австралия (Сидней)', 'Australia (Sydney)', 'Australia/Sydney', 'au']
  ];
  var LOC = LG === 'en' ? 'en-GB' : LG === 'fil' ? 'fil-PH' : LG;
  var DN = null; try { DN = new Intl.DisplayNames([LOC], { type: 'region' }); } catch (e) {}
  var cname = function (z) { if (LG === 'ru') return z[1]; if (LG === 'en') return z[2]; try { return DN ? DN.of(z[4].toUpperCase()) : z[2]; } catch (e) { return z[2]; } };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var tm = function (ms, tz) { try { return new Date(ms).toLocaleTimeString(LOC, { hour: '2-digit', minute: '2-digit', timeZone: tz }); } catch (e) { return ''; } };
  var dayDiff = function (ms, tz) { try { var a = new Date(ms).toLocaleDateString('en-CA', { timeZone: tz }), b = new Date(ms).toLocaleDateString('en-CA', { timeZone: 'Europe/London' }); return a > b ? 1 : a < b ? -1 : 0; } catch (e) { return 0; } };
  var ytId = function (u) { var m = /(?:youtu\.be\/|v=|\/embed\/|\/live\/|\/shorts\/)([\w-]{11})/.exec(u || ''); return m ? m[1] : (/^[\w-]{11}$/.test(u || '') ? u : ''); };
  var CAM = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="12" height="12" rx="2.5"/><path d="M15 10.5l5-3v9l-5-3z"/></svg>';
  var TG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21.4 3.6 2.9 10.8c-1.3.5-1.2 1.3-.2 1.6l4.7 1.5 1.8 5.6c.2.6.4.8.9.8.4 0 .6-.2.9-.4l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8l3.1-14.6c.3-1.3-.5-1.9-1.4-1.2zM8.4 13.6l9.2-5.8c.4-.3.8-.1.5.2l-7.6 6.9-.3 3.3-1.8-4.6z"/></svg>';
  var GLB = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"/></svg>';

  var css = '' +
  '.phx-zhl{position:relative}.phx-zhl .phx-zdot{position:absolute;top:2px;right:-8px;width:8px;height:8px;border-radius:50%;background:#ff7a2e;box-shadow:0 0 8px rgba(255,122,46,.9);display:none}' +
  '.phx-zhl .phx-zdot.op{background:#3ddc97;box-shadow:0 0 10px rgba(61,220,151,.95);animation:phxZhG 1.1s ease-in-out infinite}' +
  '.phx-zhl.phx-zopen{animation:phxZhB 1.1s ease-in-out infinite}.phx-zhl.phx-zopen span,.phx-zhl.phx-zopen .phx-ni{color:#3ddc97!important}' +
  '@keyframes phxZhG{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.5);opacity:.55}}@keyframes phxZhB{0%,100%{filter:none;text-shadow:none}50%{filter:brightness(1.6);text-shadow:0 0 12px rgba(61,220,151,.95)}}' +
  '.phx-zhl .phx-zdot.on{display:block}.phx-zhl .phx-zdot.lv{background:#ff3b3b;box-shadow:0 0 10px rgba(255,59,59,.95);animation:phxZhP 1.2s ease-in-out infinite}' +
  '#phx-zh{position:fixed;inset:0;z-index:2147483600;display:flex;justify-content:center;overflow-y:auto;padding:24px 14px;box-sizing:border-box;background:radial-gradient(ellipse at 50% 0%,rgba(80,26,0,.55),rgba(0,0,0,.94) 60%);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);font-family:Arial,sans-serif;color:#e8e8ee;animation:phxZhF .3s ease both}' +
  '#phx-zh *{box-sizing:border-box}html.phx-zh-on,html.phx-zh-on body{overflow:hidden!important}html.phx-zh-on jdiv{visibility:hidden!important}' +
  '#phx-zh .w{position:relative;width:min(1080px,100%);margin:auto 0}' +
  '#phx-zh .hd{display:flex;align-items:center;gap:14px;margin-bottom:16px}#phx-zh .hd .lg{width:46px;height:46px;border-radius:12px;display:flex;align-items:center;justify-content:center;background:linear-gradient(180deg,#ff8b40,#c83400);color:#fff;box-shadow:0 0 22px rgba(255,90,0,.5)}#phx-zh .hd .lg svg{width:26px;height:26px}' +
  '#phx-zh .hd h2{margin:0;font:700 22px/1.1 "Nasalization Rg",Arial,sans-serif;letter-spacing:1px;color:#fff}#phx-zh .hd p{margin:4px 0 0;color:#a3a3ad;font-size:13px}' +
  '#phx-zh .x{position:absolute;top:0;right:0;width:40px;height:40px;border-radius:50%;border:1px solid rgba(255,140,60,.6);background:rgba(0,0,0,.5);color:#fff;font:400 24px/1 Arial,sans-serif;cursor:pointer}#phx-zh .x:hover{background:rgba(255,90,0,.55)}' +
  '#phx-zh .card{border-radius:18px;border:1px solid rgba(255,140,60,.28);background:linear-gradient(180deg,rgba(28,14,8,.92),rgba(12,8,6,.92));padding:18px;margin-bottom:16px;box-shadow:0 18px 50px rgba(0,0,0,.45)}' +
  '#phx-zh .ct{display:flex;align-items:center;gap:10px;margin:0 0 14px;font:700 13px/1 "Nasalization Rg",Arial,sans-serif;letter-spacing:1.5px;text-transform:uppercase;color:#ffb27a}#phx-zh .ct:before{content:"";width:8px;height:8px;background:#ff7a2e;box-shadow:0 0 8px #ff7a2e}' +
  '#phx-zh .ct.lv{color:#ff6b6b}#phx-zh .ct.lv:before{background:#ff3b3b;border-radius:50%;animation:phxZhP 1.2s ease-in-out infinite}' +
  '#phx-zh .nx{display:grid;grid-template-columns:minmax(0,300px) 1fr;gap:20px;align-items:start}' +
  '#phx-zh .po{position:relative;border-radius:14px;overflow:hidden;background:#0a0503;box-shadow:0 0 0 1px rgba(255,140,60,.35),0 0 40px rgba(255,90,0,.22)}#phx-zh .po img{display:block;width:100%;aspect-ratio:4/5;object-fit:cover}' +
  '#phx-zh .yt{position:relative;width:100%;aspect-ratio:16/9;border-radius:14px;overflow:hidden;background:#000;box-shadow:0 0 0 1px rgba(255,90,90,.5)}#phx-zh .yt iframe{position:absolute;inset:0;width:100%;height:100%;border:0}' +
  '#phx-zh .nx.has-yt{grid-template-columns:1fr}#phx-zh .in h3{margin:0 0 6px;font:700 20px/1.25 "Nasalization Rg",Arial,sans-serif;color:#fff}#phx-zh .in .s{margin:0 0 8px;color:#ffb27a;font-size:13.5px}#phx-zh .in .ab{margin:0 0 14px;color:#c9c9d2;font-size:14px;line-height:1.5}' +
  '#phx-zh .tm{display:flex;flex-wrap:wrap;gap:6px 16px;margin-bottom:14px;font-size:13.5px;color:#d9d9e0}#phx-zh .tm b{color:#fff}' +
  '#phx-zh .opn{display:inline-flex;align-items:center;gap:8px;margin:0 0 12px;padding:6px 12px;border-radius:20px;border:1px solid rgba(61,220,151,.6);background:rgba(61,220,151,.1);color:#3ddc97;font:800 12px/1 Arial,sans-serif;letter-spacing:1px;text-transform:uppercase;animation:phxZhB 1.1s ease-in-out infinite}#phx-zh .opn span{width:9px;height:9px;border-radius:50%;background:#3ddc97;box-shadow:0 0 10px #3ddc97}#phx-zh .cd{display:block;' +
  'flex-direction:column;gap:6px;margin-bottom:16px}#phx-zh .cd .l{font:700 11px/1 Arial,sans-serif;letter-spacing:1.5px;text-transform:uppercase;color:#ffb27a}' +
  '#phx-zh .cd .dg{display:flex;align-items:center;gap:6px;font:800 34px/1 "Nasalization Rg",Arial,sans-serif;color:#fff;text-shadow:0 0 12px rgba(255,120,30,.8)}' +
  '#phx-zh .cd .dg b{min-width:1.5em;text-align:center;padding:6px 6px;border-radius:10px;background:linear-gradient(180deg,#2a1308,#120804);border:1px solid rgba(255,140,60,.45);font-variant-numeric:tabular-nums}#phx-zh .cd .dg i{font-style:normal;color:#ff8b40}' +
  '#phx-zh .cd .dg small{font:700 12px/1 Arial,sans-serif;color:#ffb27a;margin-left:2px}' +
  '#phx-zh .cd.lv .dg{font-size:24px;color:#ff6b6b;text-shadow:0 0 12px rgba(255,59,59,.8);animation:phxZhP 1.2s ease-in-out infinite}' +
  '#phx-zh .bt{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:12px}#phx-zh .bt a{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:48px;padding:0 18px;border-radius:13px;text-decoration:none;font:700 14.5px/1 Arial,sans-serif;transition:transform .2s,filter .2s,background .2s}' +
  '#phx-zh .bt a svg{width:20px;height:20px;flex:none}#phx-zh .bt a:hover{transform:translateY(-2px);filter:brightness(1.12)}' +
  '#phx-zh .bt .j{color:#fff;border:1px solid #ffb27a;background:linear-gradient(180deg,#ff8b40,#e8420a 60%,#a82200);box-shadow:0 0 22px rgba(255,90,0,.5)}' +
  '#phx-zh .bt .b{color:#ffd9bf;border:1px dashed rgba(255,140,60,.75);background:rgba(15,8,4,.85)}#phx-zh .bt .t{color:#fff;border:1px solid rgba(255,140,60,.55);background:rgba(15,8,4,.85)}' +
  '#phx-zh .idl{display:flex;align-items:center;gap:10px;flex-wrap:wrap;font-size:13.5px;color:#a3a3ad}#phx-zh .idl b{color:#fff;font:700 15px/1 "Nasalization Rg",Arial,sans-serif;letter-spacing:1px}' +
  '#phx-zh .idl button{height:30px;padding:0 12px;border-radius:9px;border:1px solid rgba(255,140,60,.55);background:transparent;color:#ffb27a;font:700 12px/1 Arial,sans-serif;cursor:pointer}#phx-zh .idl button:hover{background:rgba(253,75,3,.18)}' +
  '#phx-zh .zn{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:8px}' +
  '#phx-zh .zn div{display:flex;align-items:center;gap:8px;padding:9px 11px;border-radius:11px;border:1px solid rgba(255,255,255,.07);background:rgba(255,255,255,.03);font-size:13px;color:#d0d0d8}' +
  '#phx-zh .zn div.me{border-color:rgba(61,220,151,.55);background:rgba(61,220,151,.07)}#phx-zh .zn .f{flex:none;width:22px;height:16px;border-radius:3px;object-fit:cover;box-shadow:0 0 0 1px rgba(255,255,255,.15)}#phx-zh .zn .n{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
  '#phx-zh .zn b{color:#fff;font:700 14px/1 "Nasalization Rg",Arial,sans-serif;font-variant-numeric:tabular-nums}#phx-zh .zn sup{color:#ffb27a;font-size:10px;margin-left:2px}' +
  '#phx-zh .rc{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:14px}#phx-zh .rc .v{border-radius:14px;overflow:hidden;border:1px solid rgba(255,140,60,.25);background:#0c0806}' +
  '#phx-zh .rc .th{position:relative;display:block;width:100%;aspect-ratio:16/9;border:0;padding:0;cursor:pointer;background:#000 center/cover no-repeat}' +
  '#phx-zh .rc .th:after{content:"";position:absolute;left:50%;top:50%;width:58px;height:40px;margin:-20px 0 0 -29px;border-radius:12px;background:rgba(232,66,10,.92) url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27%3E%3Cpath fill=%27%23fff%27 d=%27M9 7l8 5-8 5z%27/%3E%3C/svg%3E") center/26px no-repeat;box-shadow:0 0 22px rgba(255,90,0,.6)}' +
  '#phx-zh .rc .ps{position:relative;aspect-ratio:16/9;background:#000 center/cover no-repeat;filter:saturate(.75)}#phx-zh .rc .ps span{position:absolute;left:10px;top:10px;padding:3px 9px;border-radius:99px;background:rgba(0,0,0,.72);color:#e8e8ee;font-size:11px;font-weight:700;letter-spacing:.3px}#phx-zh .rc .sn{display:flex;align-items:center;gap:7px;margin:0 12px 12px;padding:7px 11px;border-radius:10px;background:rgba(255,140,60,.1);border:1px dashed rgba(255,140,60,.45);color:#ffb37a;font-size:12.5px;font-weight:600}#phx-zh .rc .sn i{width:8px;height:8px;border-radius:50%;background:#ff8c3c;animation:phxZhP 1.6s infinite}#phx-zh .rc .wr{display:block;margin:0 12px 12px;padding:8px 11px;border-radius:10px;background:linear-gradient(135deg,#ff6a1a,#e8420a);color:#fff!important;text-align:center;font-size:13px;font-weight:700;text-decoration:none}' +
  '#phx-zh .rc iframe{display:block;width:100%;aspect-ratio:16/9;border:0}#phx-zh .rc .m{padding:10px 12px}#phx-zh .rc .m b{display:block;color:#fff;font-size:14px;line-height:1.35}#phx-zh .rc .m span{color:#a3a3ad;font-size:12px}' +
  '#phx-zh .em{padding:18px;border-radius:12px;border:1px dashed rgba(255,255,255,.12);color:#9a9aa5;text-align:center;font-size:14px}' +
  '#phx-zh .hw{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;margin-bottom:14px}#phx-zh .hw div{display:flex;gap:10px;padding:12px;border-radius:12px;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.07);font-size:13.5px;line-height:1.45;color:#d0d0d8}' +
  '#phx-zh .hw i{flex:none;width:24px;height:24px;border-radius:50%;display:flex;align-items:center;justify-content:center;font:800 12px/1 Arial,sans-serif;font-style:normal;color:#1a0b03;background:#ff8b40}' +
  '@keyframes phxZhF{from{opacity:0}to{opacity:1}}@keyframes phxZhP{50%{opacity:.4}}' +
  '@media (max-width:720px){#phx-zh{padding:14px 10px}#phx-zh .nx{grid-template-columns:1fr}#phx-zh .po{max-width:340px;margin:0 auto}#phx-zh .cd .dg{font-size:28px}#phx-zh .bt a{flex:1 1 100%}#phx-zh .hd h2{font-size:18px}}' +
  '@media (prefers-reduced-motion:reduce){#phx-zh,#phx-zh *{animation:none!important}}';
  var st = document.createElement('style'); st.id = 'phx-zh-css'; st.textContent = css; document.head.appendChild(st);

  var DATA = null, wait = [];
  var load = function (cb) {
    if (DATA) return cb(DATA);
    wait.push(cb); if (wait.length > 1) return;
    fetch(B + 'zoom.json?t=' + Math.floor(Date.now() / 60000), { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }).then(function (j) {
      DATA = j || { meetings: [], records: [] };
      /* preview: ?phxzhstart=2026-12-04T19:00:00Z moves the first meeting to that time (only in this browser tab) */
      var qs = /[?&]phxzhstart=([^&#]+)/.exec(location.search); if (qs && DATA.meetings && DATA.meetings[0]) DATA.meetings[0].start = decodeURIComponent(qs[1]);
      var w = wait; wait = []; w.forEach(function (f) { f(DATA); });
    });
  };
  /* the meeting to show: live now, else the nearest upcoming one, else none */
  var pick = function (d) {
    var now = Date.now(), best = null;
    (d.meetings || []).forEach(function (m) {
      var s = Date.parse(m.start), e = s + (m.minutes || 120) * 60000; if (isNaN(s) || now > e) return;
      if (!best || s < best.s) best = { m: m, s: s, e: e };
    });
    return best;
  };

  /* menu item after «Контакты» (cabinet header, cabinet mobile menu, site header) */
  var dots = [];
  var addNav = function () {
    [].forEach.call(document.querySelectorAll('ul.menuList'), function (ul) {
      if (ul.querySelector(':scope > li > .phx-zhl')) return;
      var c = ul.querySelector(':scope > li > a[href="/contacts/"]'); if (!c) return;
      var li = document.createElement('li'), a = document.createElement('a');
      a.href = '#zoom'; a.className = (c.className || '').trim() + ' phx-zhl';
      a.innerHTML = (c.querySelector('.phx-ni') ? '<i class="phx-ni">' + CAM + '</i>' : '') + '<span>' + T.nav + '</span><em class="phx-zdot"></em>';
      a.addEventListener('click', function (e) { e.preventDefault(); open(); });
      li.appendChild(a); var cl = c.closest('li'); if (cl && cl.parentNode === ul) ul.insertBefore(li, cl.nextSibling); else ul.appendChild(li);
      dots.push(a.querySelector('.phx-zdot'));
    });
  };
  var fixIcons = function () {
    [].forEach.call(document.querySelectorAll('.phx-zhl'), function (a) {
      if (a.querySelector('.phx-ni')) return; var ul = a.closest('ul'), c = ul && ul.querySelector('a[href="/contacts/"]');
      if (c && c.querySelector('.phx-ni')) { var i = document.createElement('i'); i.className = 'phx-ni'; i.innerHTML = CAM; a.insertBefore(i, a.firstChild); c.className.trim().split(/\s+/).forEach(function (k) { if (k) a.classList.add(k); }); }
    });
  };
  /* re-check exactly when the entry opens (1 h before) and when the meeting starts */
  var tmo = 0, planDots = function (d) { clearTimeout(tmo); var p = pick(d), now = Date.now(); if (!p) return; var t = [p.s - 36e5, p.s, p.e + 1000].filter(function (x) { return x > now; })[0]; if (t && t - now < 864e5) tmo = setTimeout(markDots, t - now + 500); };
  var markDots = function () {
    load(function (d) {
      var p = pick(d), now = Date.now();
      planDots(d); var open = !!p && now >= p.s - 36e5;
      dots.forEach(function (x) {
        x.className = 'phx-zdot' + (p ? (open ? ' on op' : (p.s - now < 864e5 ? ' on' : '')) : '');
        var a = x.closest('.phx-zhl'); if (a) { a.classList.toggle('phx-zopen', open); a.title = open ? T.open : ''; }
      });
    });
  };

  var ov = null, tiv = null;
  var close = function () {
    if (!ov) return; clearInterval(tiv); ov.remove(); ov = null;
    document.documentElement.classList.remove('phx-zh-on');
    if (location.hash === '#zoom') try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
    document.removeEventListener('keydown', onKey);
  };
  var onKey = function (e) { if (e.key === 'Escape') close(); };
  var open = function () {
    if (ov) return;
    ov = document.createElement('div'); ov.id = 'phx-zh'; ov.className = 'phx-xl'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', T.title); if (RTL) ov.setAttribute('dir', 'rtl');
    ov.innerHTML = '<div class="w"><button type="button" class="x" aria-label="' + esc(T.close) + '">×</button>' +
      '<div class="hd"><div class="lg">' + CAM + '</div><div><h2>' + T.title + '</h2><p>' + esc(T.sub) + '</p></div></div><div class="bd"></div></div>';
    document.body.appendChild(ov); document.documentElement.classList.add('phx-zh-on');
    ov.querySelector('.x').addEventListener('click', close);
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
    document.addEventListener('keydown', onKey);
    if (location.hash !== '#zoom') try { history.replaceState(null, '', location.pathname + location.search + '#zoom'); } catch (e) {}
    load(render);
  };

  var render = function (d) {
    if (!ov) return;
    var bd = ov.querySelector('.bd'), p = pick(d), now = Date.now(), h = '';
    /* 1. next meeting / live */
    if (p) {
      var m = p.m, isLive = now >= p.s, yt = ytId(m.ytLive);
      h += '<div class="card"><div class="ct' + (isLive ? ' lv' : '') + '">' + (isLive ? T.live : T.next) + '</div>' +
        '<div class="nx' + (isLive && yt ? ' has-yt' : '') + '">' +
        (isLive && yt ? '<div class="yt"><iframe src="https://www.youtube-nocookie.com/embed/' + yt + '?autoplay=1&rel=0" title="' + esc(T.lt) + '" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>'
          : (m.poster ? '<div class="po"><img src="' + B + esc(m.poster) + '" alt="' + esc(m.title) + '" loading="lazy"></div>' : '')) +
        '<div class="in"><h3>' + esc(m.title) + '</h3>' + ((m['sub_' + LG]) || m.sub ? '<p class="s">' + esc((m['sub_' + LG]) || m.sub) + '</p>' : '') + ((m['about_' + LG]) || m.about ? '<p class="ab">' + esc((m['about_' + LG]) || m.about) + '</p>' : '') +
        '<div class="tm"><span>' + T.yours + ': <b class="lt"></b></span><span>London: <b>' + tm(p.s, 'Europe/London') + '</b></span><span>New York: <b>' + tm(p.s, 'America/New_York') + '</b></span></div>' +
        (!isLive && now >= p.s - 36e5 ? '<div class="opn"><span></span>' + T.open + '</div>' : '') +
        '<div class="cd' + (isLive ? ' lv' : '') + '"><span class="l">' + (isLive ? '' : T.starts) + '</span><div class="dg"></div></div>' +
        '<div class="bt"><a class="j" href="' + esc(m.link) + '" target="_blank" rel="noopener">' + CAM + '<span>' + T.join + '</span></a>' +
        (m.web ? '<a class="b" href="' + esc(m.web) + '" target="_blank" rel="noopener">' + GLB + '<span>' + T.web + '</span></a>' : '') + '</div>' +
        (m.id ? '<div class="idl">' + T.id + ': <b>' + esc(m.id) + '</b><button type="button" data-c="' + esc(m.id.replace(/\s/g, '')) + '">' + T.copy + '</button></div>' : '') +
        '</div></div></div>';
      /* 2. time by country */
      var myTz = ''; try { myTz = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch (e) {}
      h += '<div class="card"><div class="ct">' + T.zones + '</div><div class="zn">' + Z.map(function (z) {
        var dd = dayDiff(p.s, z[3]);
        return '<div' + (z[3] === myTz ? ' class="me"' : '') + '><img class="f" src="https://flagcdn.com/w40/' + z[4] + '.png" alt="" width="22" height="16" loading="lazy"><span class="n">' + esc(cname(z)) + '</span><b>' + tm(p.s, z[3]) + '</b>' + (dd ? '<sup>' + (dd > 0 ? '+1' : '−1') + T.d + '</sup>' : '') + '</div>';
      }).join('') + '</div></div>';
    } else {
      h += '<div class="card"><div class="ct">' + T.next + '</div><div class="em">' + T.none + '</div></div>';
    }
    /* 3. recordings */
    var rec = [], seen = {};
    (d.records || []).forEach(function (r) { if (r && (ytId(r.yt) || r.url)) { rec.push(r); if (r.start) seen[r.start] = 1; } });
    (d.meetings || []).forEach(function (m) { var s = Date.parse(m.start), e = s + (m.minutes || 120) * 6e4; if (s && now > e && !seen[m.start] && (ytId(m.rec || m.yt) || m.recUrl)) rec.push({ title: m.title, start: m.start, poster: m.poster, yt: m.rec || m.yt || '', url: m.recUrl || '' }); });
    rec.sort(function (a, b) { return (Date.parse(b.start) || 0) - (Date.parse(a.start) || 0); });
    var dt = function (r) { if (r.date) return r.date; var s = Date.parse(r.start); if (!s) return ''; try { return new Date(s).toLocaleDateString(LOC, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/London' }); } catch (e) { return ''; } };
    h += '<div class="card"><div class="ct">' + T.rec + '</div>' + (rec.length ? '<div class="rc">' + rec.map(function (r) {
      var id = ytId(r.yt), bg = id ? 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg' : (r.poster ? B + r.poster : ''), meta = '<div class="m"><b>' + esc(r.title || 'PHOINEXES Zoom') + '</b><span>' + esc(dt(r)) + '</span></div>';
      if (id) return '<div class="v"><button type="button" class="th" data-yt="' + id + '" aria-label="' + esc(T.watch + ': ' + (r.title || '')) + '" style="background-image:url(' + esc(bg) + ')"></button>' + meta + '</div>';
      if (r.url) return '<div class="v"><a class="th" href="' + esc(r.url) + '" target="_blank" rel="noopener" aria-label="' + esc(T.watchRec) + '" style="background-image:url(' + esc(bg) + ')"></a>' + meta + '<a class="wr" href="' + esc(r.url) + '" target="_blank" rel="noopener">▶ ' + T.watchRec + '</a></div>';
      return '<div class="v"><div class="ps" style="background-image:url(' + esc(bg) + ')"><span>' + T.past + '</span></div>' + meta + '<div class="sn"><i></i>' + T.recSoon + '</div></div>';
    }).join('') + '</div>' : '<div class="em">' + T.recNone + '</div>') + '</div>';
    /* 4. how to join */
    h += '<div class="card"><div class="ct">' + T.how + '</div><div class="hw"><div><i>1</i><span>' + T.h1 + '</span></div><div><i>2</i><span>' + T.h2 + '</span></div><div><i>3</i><span>' + T.h3 + '</span></div><div><i>4</i><span>' + T.h4 + '</span></div></div>' +
      '<div class="bt"><a class="t" href="' + CH + '" target="_blank" rel="noopener">' + TG + '<span>' + T.ch + '</span></a><a class="t" href="' + GR + '" target="_blank" rel="noopener">' + TG + '<span>' + T.gr + '</span></a></div></div>';
    bd.innerHTML = h;
    /* wiring */
    [].forEach.call(bd.querySelectorAll('.rc .th'), function (b) {
      b.addEventListener('click', function () { var f = document.createElement('iframe'); f.src = 'https://www.youtube-nocookie.com/embed/' + b.dataset.yt + '?autoplay=1&rel=0'; f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true; b.parentNode.replaceChild(f, b); });
    });
    var cb = bd.querySelector('.idl button');
    if (cb) cb.addEventListener('click', function () { var v = cb.dataset.c; var ok = function () { cb.textContent = T.copied; setTimeout(function () { cb.textContent = T.copy; }, 1800); }; try { navigator.clipboard.writeText(v).then(ok, ok); } catch (e) { ok(); } });
    if (!p) return;
    var lt = bd.querySelector('.lt'); try { lt.textContent = new Date(p.s).toLocaleString(LOC, { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }); } catch (e) { lt.textContent = new Date(p.s).toLocaleString(); }
    var cd = bd.querySelector('.cd'), dg = cd.querySelector('.dg'), p2 = function (n) { return (n < 10 ? '0' : '') + n; };
    var tick = function () {
      var ms = p.s - Date.now();
      if (Date.now() > p.e) { cd.className = 'cd'; cd.querySelector('.l').textContent = ''; dg.textContent = T.ended; clearInterval(tiv); return; }
      if (ms <= 0) { if (!cd.classList.contains('lv')) { clearInterval(tiv); render(d); return; } dg.textContent = T.live; return; }
      if (ms <= 36e5 && !bd.querySelector('.opn')) { clearInterval(tiv); render(d); return; }
      var t = Math.floor(ms / 1000), dd = Math.floor(t / 86400), hh = Math.floor(t / 3600) % 24;
      dg.innerHTML = (dd ? '<b>' + dd + '</b><small>' + T.d + '</small>' : '') + '<b>' + p2(hh) + '</b><i>:</i><b>' + p2(Math.floor(t / 60) % 60) + '</b><i>:</i><b>' + p2(t % 60) + '</b>';
    };
    clearInterval(tiv); tiv = setInterval(tick, 1000); tick();
  };

  var boot = function () {
    addNav(); fixIcons(); markDots(); setInterval(markDots, 60000); setTimeout(fixIcons, 1500); setTimeout(fixIcons, 4000);
    var dt = 0; new MutationObserver(function () { clearTimeout(dt); dt = setTimeout(function () { var n = dots.length; addNav(); fixIcons(); if (dots.length > n) markDots(); }, 400); }).observe(document.body, { childList: true, subtree: true });
    /* 10.12.2026 (live): the Zoom window opens by itself once per visit when a meeting is within 24 h or live —
       only until one hour after the 10.12 Zoom (ends 16:30 London → off at 17:30 London), then the site is back to how it was */
    (function () { if (Date.now() > Date.parse('2026-12-10T17:30:00Z') || location.hash === '#zoom') return; try { if (sessionStorage.getItem('phxZhAuto')) return; } catch (e) {} load(function (d) { var p = pick(d), now = Date.now(); if (!p || p.s - now > 864e5 || now > p.e) return; setTimeout(function () { try { sessionStorage.setItem('phxZhAuto', '1'); } catch (e) {} open(); }, 1500); }); })();
    if (location.hash === '#zoom') setTimeout(open, 600);
    window.addEventListener('hashchange', function () { if (location.hash === '#zoom') open(); });
    window.phxZoomHubOpen = open;
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();

/* 15.12.2026: «Время встречи по странам» folds — the main countries and the visitor's own stay open, the rest open with «Все страны (44)» */
;(function () {
  if (window.__phxZnFold) return; window.__phxZnFold = 1;
  var PIN = ['gb', 'ng', 'gh', 'de', 'us', 'ru', 'ae', 'in', 'th', 'ph'], open = false;
  var RU = /^ru/i.test(document.documentElement.lang || '');
  var L = RU ? ['Все страны', 'Свернуть'] : ['All countries', 'Show less'];
  var st = document.createElement('style');
  st.textContent = '.zn.phx-zf>div:not(.phx-pin):not(.me){display:none!important}' +
    '.phx-zft{display:flex;align-items:center;justify-content:center;gap:8px;margin:12px auto 0;height:38px;padding:0 20px;border-radius:10px;border:1px solid rgba(255,140,60,.55);background:rgba(255,110,30,.08);color:#ffb27a;font:700 13px/1 inherit;cursor:pointer}' +
    '.phx-zft:hover{background:rgba(255,110,30,.18);color:#fff}.phx-zft i{display:inline-block;width:8px;height:8px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:rotate(45deg) translateY(-2px);transition:transform .2s}.phx-zft.op i{transform:rotate(-135deg) translateY(-2px)}';
  (document.head || document.documentElement).appendChild(st);
  var apply = function () {
    var zn = document.querySelector('.zn'); if (!zn) return;
    [].forEach.call(zn.children, function (d) {
      var im = d.querySelector('img.f'), m = im && /\/([a-z]{2})\.(?:png|svg|webp|jpg)/i.exec(im.getAttribute('src') || '');
      d.classList.toggle('phx-pin', !!m && PIN.indexOf(m[1].toLowerCase()) >= 0);
    });
    zn.classList.toggle('phx-zf', !open);
    var b = zn.nextElementSibling;
    if (!b || !b.classList.contains('phx-zft')) {
      b = document.createElement('button'); b.type = 'button'; b.className = 'phx-zft';
      b.addEventListener('click', function () { open = !open; apply(); });
      zn.parentNode.insertBefore(b, zn.nextSibling);
    }
    var txt = (open ? L[1] : L[0] + ' (' + zn.children.length + ')');
    if (b.__t !== txt) { b.__t = txt; b.innerHTML = txt + '<i></i>'; }
    b.classList.toggle('op', open);
  };
  apply(); setInterval(apply, 1000);
})();
