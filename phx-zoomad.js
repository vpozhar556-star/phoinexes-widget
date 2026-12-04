/* PHOINEXES — Zoom poster: PHOINEXES SPECIAL ZOOM MEETING · Friday, December 4, 2026 · 2:00 PM New York / 7:00 PM London.
   Loaded on demand by phx-widget.js. Shows once per visit; auto-off 2.5 h after the start.
   Buttons: Join Zoom (main) + company channel + company group in Telegram; the start time in the visitor's own time zone and a countdown. */
(function(){
  if (window.__phxZm) return; window.__phxZm = true;
  var START = Date.UTC(2026, 11, 4, 19, 0, 0), END = START + 150 * 60000;
  var ZOOM = 'https://us06web.zoom.us/j/86797423679?pwd=QwduA2KUP9NS9a64OK73BwO5LvbHAf.1', ZWEB = 'https://app.zoom.us/wc/join/86797423679?pwd=QwduA2KUP9NS9a64OK73BwO5LvbHAf.1';
  if (Date.now() > END) return;
  var CH = 'https://t.me/phoinexesofficial', GR = 'https://t.me/phoinexesgroup';
  var B = 'https://vpozhar556-star.github.io/phoinexes-widget/';

  /* [channel, group, close, dialog label] */
  var T = {
    en: ["Company channel", "Company group", "Close", "PHOINEXES Special Zoom Meeting · Friday, December 4", "Join Zoom", "Starts in", "LIVE NOW · join", "Your time", "Join from browser — no app"],
    ru: ["Канал компании", "Группа компании", "Закрыть", "PHOINEXES Special Zoom Meeting · пятница, 4 декабря", "Войти в Zoom", "Начало через", "СЕЙЧАС В ЭФИРЕ · заходите", "Ваше время", "Войти через браузер — без приложения"],
    vi: ["Kênh công ty", "Nhóm công ty", "Đóng", "PHOINEXES Special Zoom Meeting · Thứ Sáu, 4 tháng 12", "Vào Zoom", "Bắt đầu sau", "ĐANG DIỄN RA · tham gia", "Giờ của bạn", "Vào bằng trình duyệt — không cần ứng dụng"],
    ms: ["Saluran syarikat", "Kumpulan syarikat", "Tutup", "PHOINEXES Special Zoom Meeting · Jumaat, 4 Disember", "Sertai Zoom", "Bermula dalam", "SEDANG BERLANGSUNG · sertai", "Waktu anda", "Sertai melalui pelayar — tanpa aplikasi"],
    th: ["ช่องของบริษัท", "กลุ่มของบริษัท", "ปิด", "PHOINEXES Special Zoom Meeting · วันศุกร์ที่ 4 ธันวาคม", "เข้าร่วม Zoom", "เริ่มในอีก", "กำลังถ่ายทอดสด · เข้าร่วม", "เวลาของคุณ", "เข้าผ่านเบราว์เซอร์ — ไม่ต้องใช้แอป"],
    pl: ["Kanał firmy", "Grupa firmy", "Zamknij", "PHOINEXES Special Zoom Meeting · piątek, 4 grudnia", "Dołącz do Zoom", "Start za", "NA ŻYWO · dołącz", "Twój czas", "Dołącz w przeglądarce — bez aplikacji"],
    de: ["Kanal des Unternehmens", "Gruppe des Unternehmens", "Schließen", "PHOINEXES Special Zoom Meeting · Freitag, 4. Dezember", "Zoom beitreten", "Beginn in", "JETZT LIVE · beitreten", "Deine Zeit", "Im Browser beitreten — ohne App"],
    es: ["Canal de la empresa", "Grupo de la empresa", "Cerrar", "PHOINEXES Special Zoom Meeting · viernes, 4 de diciembre", "Entrar a Zoom", "Empieza en", "EN VIVO · entra", "Tu hora", "Entrar desde el navegador — sin app"],
    fr: ["Chaîne de l’entreprise", "Groupe de l’entreprise", "Fermer", "PHOINEXES Special Zoom Meeting · vendredi 4 décembre", "Rejoindre Zoom", "Début dans", "EN DIRECT · rejoindre", "Votre heure", "Rejoindre dans le navigateur — sans appli"],
    it: ["Canale dell’azienda", "Gruppo dell’azienda", "Chiudi", "PHOINEXES Special Zoom Meeting · venerdì 4 dicembre", "Entra su Zoom", "Inizia tra", "IN DIRETTA · entra", "La tua ora", "Entra dal browser — senza app"],
    pt: ["Canal da empresa", "Grupo da empresa", "Fechar", "PHOINEXES Special Zoom Meeting · sexta-feira, 4 de dezembro", "Entrar no Zoom", "Começa em", "AO VIVO · entre", "Seu horário", "Entrar pelo navegador — sem app"],
    ar: ["قناة الشركة", "مجموعة الشركة", "إغلاق", "PHOINEXES Special Zoom Meeting · الجمعة 4 ديسمبر", "انضم إلى Zoom", "يبدأ بعد", "مباشر الآن · انضم", "توقيتك", "انضم من المتصفح — بدون تطبيق"],
    fa: ["کانال شرکت", "گروه شرکت", "بستن", "PHOINEXES Special Zoom Meeting · جمعه ۴ دسامبر", "ورود به Zoom", "شروع تا", "پخش زنده · وارد شوید", "وقت شما", "ورود از مرورگر — بدون برنامه"],
    hi: ["कंपनी चैनल", "कंपनी ग्रुप", "बंद करें", "PHOINEXES Special Zoom Meeting · शुक्रवार, 4 दिसंबर", "Zoom से जुड़ें", "शुरू होने में", "अभी लाइव · जुड़ें", "आपका समय", "ब्राउज़र से जुड़ें — ऐप के बिना"],
    ja: ["会社のチャンネル", "会社のグループ", "閉じる", "PHOINEXES Special Zoom Meeting · 12月4日（金）", "Zoomに参加", "開始まで", "ライブ中 · 参加", "あなたの時刻", "ブラウザで参加 — アプリ不要"],
    ko: ["회사 채널", "회사 그룹", "닫기", "PHOINEXES Special Zoom Meeting · 12월 4일 금요일", "Zoom 참여", "시작까지", "지금 라이브 · 참여", "내 시간", "브라우저로 참여 — 앱 없이"],
    fil: ["Channel ng kumpanya", "Grupo ng kumpanya", "Isara", "PHOINEXES Special Zoom Meeting · Biyernes, Disyembre 4", "Sumali sa Zoom", "Magsisimula sa", "LIVE NA · sumali", "Oras mo", "Sumali sa browser — walang app"],
    ka: ["კომპანიის არხი", "კომპანიის ჯგუფი", "დახურვა", "PHOINEXES Special Zoom Meeting · პარასკევი, 4 დეკემბერი", "Zoom-ში შესვლა", "დაწყებამდე", "ახლა პირდაპირ · შემოგვიერთდით", "თქვენი დრო", "შესვლა ბრაუზერიდან — აპის გარეშე"],
    am: ["የኩባንያው ቻናል", "የኩባንያው ቡድን", "ዝጋ", "PHOINEXES Special Zoom Meeting · ዓርብ፣ ዲሴምበር 4", "Zoom ይቀላቀሉ", "የሚጀምረው በ", "አሁን በቀጥታ · ይቀላቀሉ", "የእርስዎ ሰዓት", "በአሳሽ ይቀላቀሉ — ያለ መተግበሪያ"]
  };
  var pick = function(){
    var c = null; try { c = localStorage.getItem('phxLang'); } catch (e) {}
    if (c && T[c]) return c;
    var h = (document.documentElement.lang || '').slice(0, 2).toLowerCase();
    if (h && h !== 'en' && T[h]) return h;
    var sl = null; try { sl = localStorage.getItem('phxSiteLang'); } catch (e) {}
    if (h === 'en' && sl === 'en') return 'en';
    var n = ((navigator.languages && navigator.languages[0]) || navigator.language || '').toLowerCase();
    if (/^(fil|tl)/.test(n)) return 'fil';
    var b = n.split('-')[0];
    return T[b] ? b : 'en';
  };
  var L = pick(), S = T[L], RTL = (L === 'ar' || L === 'fa');
  var esc = function(s){ return String(s).replace(/[&<>"]/g, function(c){ return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]; }); };
  var TG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.4 3.6 2.9 10.8c-1.3.5-1.2 1.3-.2 1.6l4.7 1.5 1.8 5.6c.2.6.4.8.9.8.4 0 .6-.2.9-.4l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8l3.1-14.6c.3-1.3-.5-1.9-1.4-1.2zM8.4 13.6l9.2-5.8c.4-.3.8-.1.5.2l-7.6 6.9-.3 3.3-1.8-4.6z"/></svg>';

  var ZI = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7.5A2.5 2.5 0 0 1 5.5 5h8A2.5 2.5 0 0 1 16 7.5v9a2.5 2.5 0 0 1-2.5 2.5h-8A2.5 2.5 0 0 1 3 16.5zM17 9.8l3.4-2.3c.7-.5 1.6 0 1.6.8v7.4c0 .8-.9 1.3-1.6.8L17 14.2z"/></svg>';
  var css = '' +
  '#phx-zm{position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;padding:12px;overflow-y:auto;box-sizing:border-box;font-family:"Nasalization Rg","Segoe UI",system-ui,-apple-system,Roboto,"Noto Sans",Arial,sans-serif}' +
  '#phx-zm *{box-sizing:border-box}html.phx-zm-on jdiv{visibility:hidden!important}' +
  '#phx-zm .zBd{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,rgba(60,18,0,.7),rgba(0,0,0,.92) 70%);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);animation:phxZmFade .45s ease both}' +
  '#phx-zm .zW{position:relative;margin:auto;width:min(420px,calc(100vw - 24px),calc((100vh - 290px) * .8));min-width:min(240px,calc(100vw - 24px));animation:phxZmIn .7s cubic-bezier(.2,.8,.2,1) both}' +
  '#phx-zm .zC{position:relative;border-radius:18px;overflow:hidden;background:#050302;box-shadow:0 0 0 1px rgba(255,140,60,.45),0 0 70px rgba(255,90,0,.38),0 30px 80px rgba(0,0,0,.8)}' +
  '#phx-zm .zC img{display:block;width:100%;aspect-ratio:4/5;object-fit:cover;background:#0a0503}' +
  '#phx-zm .zC::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(105deg,transparent 40%,rgba(255,230,190,.16) 50%,transparent 60%);background-size:250% 100%;animation:phxZmSheen 5s ease-in-out 1.2s infinite}' +
  '#phx-zm .zBt{display:flex;gap:10px;margin-top:12px}' +
  '#phx-zm .zBt a,#phx-zm a.zJn{flex:1 1 0;min-width:0;display:flex;align-items:center;justify-content:center;gap:8px;height:50px;padding:0 8px;border-radius:14px;text-decoration:none;font-size:13.5px;font-weight:700;letter-spacing:.2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;transition:transform .2s,filter .2s,background .2s,border-color .2s}' +
  '#phx-zm .zBt a span{overflow:hidden;text-overflow:ellipsis}' +
  '#phx-zm .zBt svg{flex:none;width:20px;height:20px;fill:currentColor}' +
  '#phx-zm .zBt .c1{color:#fff;border:1px solid #ffb27a;background:linear-gradient(180deg,#ff8b40,#e8420a 60%,#a82200);box-shadow:0 0 22px rgba(255,90,0,.55),inset 0 1px 0 rgba(255,220,180,.45);animation:phxZmPulse 2.4s ease-in-out 1s infinite}' +
  '#phx-zm .zBt .c2{color:#fff;border:1px solid rgba(255,140,60,.75);background:rgba(15,8,4,.85)}' +
  '#phx-zm .zBt a:hover,#phx-zm a.zJn:hover{transform:translateY(-2px);filter:brightness(1.12)}#phx-zm .zBt .c2:hover{background:rgba(253,75,3,.22)}' +
  '#phx-zm .zCl{display:block;margin:10px auto 0;padding:8px 22px;border-radius:10px;border:1px solid rgba(255,255,255,.18);background:rgba(0,0,0,.45);color:#d8d8de;font:600 13px/1 Arial,sans-serif;cursor:pointer}' +
  '#phx-zm .zCl:hover{color:#fff;border-color:rgba(255,140,60,.7)}' +
  '#phx-zm .zX{position:absolute;top:10px;right:10px;width:38px;height:38px;border-radius:50%;border:1px solid rgba(255,140,60,.65);background:rgba(0,0,0,.55);color:#fff;font:400 24px/1 Arial,sans-serif;cursor:pointer;display:flex;align-items:center;justify-content:center;z-index:3}' +
  '#phx-zm .zX:hover{background:rgba(255,90,0,.6)}' +
  '#phx-zm.out .zW{animation:phxZmOut .35s ease both}#phx-zm.out .zBd{animation:phxZmFadeOut .35s ease both}' +
  '#phx-zm .zTm{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:4px 12px;margin-top:10px;padding:8px 10px;border-radius:14px;border:1px solid rgba(255,140,60,.4);background:rgba(15,8,4,.85);color:#ffd9bf;font:600 13.5px/1.3 Arial,sans-serif;text-align:center}' +
  '#phx-zm .zTm b{color:#fff;font-size:15px}#phx-zm .zTm .cd{color:#ff9a5c}#phx-zm .zTm .cd.lv{color:#3ddc97;animation:phxZmBlink 1.2s ease-in-out infinite}' +
  '#phx-zm .zJn{display:flex!important;width:100%;margin-top:10px;height:50px!important;font-size:16px!important;color:#fff;border:1px solid #ffb27a;background:linear-gradient(180deg,#ff8b40,#e8420a 60%,#a82200);box-shadow:0 0 22px rgba(255,90,0,.55),inset 0 1px 0 rgba(255,220,180,.45);animation:phxZmPulse 2.4s ease-in-out 1s infinite}' +
  '#phx-zm .zJn svg{width:24px!important;height:24px!important}#phx-zm .zBt .c1{animation:none;background:rgba(15,8,4,.85);border-color:rgba(255,140,60,.75);box-shadow:none}' +
  '#phx-zm .zCd{position:absolute;left:50%;bottom:4%;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 16px 10px;border-radius:14px;background:rgba(8,4,2,.78);border:1px solid rgba(255,140,60,.7);box-shadow:0 0 26px rgba(255,90,0,.45);-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px);z-index:2;white-space:nowrap}' +
  '#phx-zm .zCd .l{font:700 11px/1 Arial,sans-serif;letter-spacing:1.5px;text-transform:uppercase;color:#ffb27a}' +
  '#phx-zm .zCd .dg{display:flex;align-items:center;gap:4px;font:800 clamp(24px,7vw,34px)/1 "Nasalization Rg",Arial,sans-serif;color:#fff;text-shadow:0 0 12px rgba(255,120,30,.9)}' +
  '#phx-zm .zCd .dg b{min-width:1.45em;text-align:center;padding:4px 4px;border-radius:8px;background:linear-gradient(180deg,#2a1308,#120804);border:1px solid rgba(255,140,60,.45);font-variant-numeric:tabular-nums}' +
  '#phx-zm .zCd .dg i{font-style:normal;color:#ff8b40;animation:phxZmBlink 1s steps(1) infinite}' +
  '#phx-zm .zCd.lv .dg{font-size:clamp(18px,5vw,24px);color:#3ddc97;text-shadow:0 0 12px rgba(61,220,151,.8);animation:phxZmBlink 1.2s ease-in-out infinite}' +
  '#phx-zm a.zWb{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;margin-top:8px;height:42px;padding:0 10px;border-radius:12px;border:1px dashed rgba(255,140,60,.75);background:rgba(15,8,4,.85);color:#ffd9bf;text-decoration:none;font:700 13.5px/1 Arial,sans-serif;white-space:nowrap;overflow:hidden;transition:background .2s,color .2s}#phx-zm a.zWb:hover{background:rgba(253,75,3,.22);color:#fff}#phx-zm a.zWb svg{flex:none;width:18px;height:18px;fill:currentColor}#phx-zm a.zWb span{overflow:hidden;text-overflow:ellipsis}' +
  '@keyframes phxZmBlink{50%{opacity:.45}}' +
  '@keyframes phxZmFade{from{opacity:0}to{opacity:1}}@keyframes phxZmFadeOut{to{opacity:0}}' +
  '@keyframes phxZmIn{0%{opacity:0;transform:translateY(24px) scale(.94);filter:brightness(1.8) blur(4px)}100%{opacity:1;transform:none;filter:none}}' +
  '@keyframes phxZmOut{to{opacity:0;transform:scale(.94)}}' +
  '@keyframes phxZmSheen{0%{background-position:150% 0}40%,100%{background-position:-50% 0}}' +
  '@keyframes phxZmPulse{0%,100%{box-shadow:0 0 22px rgba(255,90,0,.55),inset 0 1px 0 rgba(255,220,180,.45)}50%{box-shadow:0 0 34px rgba(255,120,20,.95),inset 0 1px 0 rgba(255,220,180,.45)}}' +
  '@media (max-width:480px){#phx-zm .zW{width:min(420px,calc(100vw - 20px),calc((100vh - 340px) * .8))}#phx-zm .zBt{flex-direction:column;gap:8px}#phx-zm .zBt a{flex:none;height:46px;font-size:14px}}' +
  '@media (prefers-reduced-motion:reduce){#phx-zm *{animation:none!important}}';

  var open = function(){
    if (document.getElementById('phx-zm')) return;
    try { sessionStorage.setItem('phxZm4Seen', '1'); } catch (e) {}
    var st = document.createElement('style'); st.id = 'phx-zm-css'; st.textContent = css; document.head.appendChild(st);
    var d = document.createElement('div');
    d.id = 'phx-zm'; d.className = 'phx-xl'; d.setAttribute('translate', 'no');
    d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-label', S[3]);
    var dir = RTL ? ' dir="rtl"' : '';
    d.innerHTML = '<div class="zBd"></div><div class="zW">' +
      '<div class="zC"><img alt="' + esc(S[3]) + '" src="' + B + 'zoom-dec4.webp" srcset="' + B + 'zoom-dec4-m.webp 720w, ' + B + 'zoom-dec4.webp 1080w" sizes="(max-width:560px) 100vw, 420px">' +
      '<div class="zCd"' + dir + '><span class="l">' + esc(S[5]) + '</span><div class="dg"><b class="h">00</b><i>:</i><b class="m">00</b><i>:</i><b class="s">00</b></div></div>' +
      '<button type="button" class="zX" aria-label="' + esc(S[2]) + '">×</button></div>' +
      '<div class="zTm"' + dir + '><span>' + esc(S[7]) + ': <b class="lt"></b></span></div>' +
      '<a class="zJn" href="' + ZOOM + '" target="_blank" rel="noopener">' + ZI + '<span>' + esc(S[4]) + '</span></a>' +
      '<a class="zWb" href="' + ZWEB + '" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm6.9 6h-2.9a15.6 15.6 0 0 0-1.4-3.6A8 8 0 0 1 18.9 8zM12 4c.8 1.1 1.5 2.5 1.9 4h-3.8c.4-1.5 1.1-2.9 1.9-4zM4.3 14a8.2 8.2 0 0 1 0-4h3.4a16.5 16.5 0 0 0 0 4zm.8 2h2.9c.3 1.3.8 2.5 1.4 3.6A8 8 0 0 1 5.1 16zM8 8H5.1a8 8 0 0 1 4.3-3.6C8.8 5.5 8.3 6.7 8 8zm4 12c-.8-1.1-1.5-2.5-1.9-4h3.8c-.4 1.5-1.1 2.9-1.9 4zm2.3-6H9.7a14.7 14.7 0 0 1 0-4h4.6a14.7 14.7 0 0 1 0 4zm.3 5.6c.6-1.1 1.1-2.3 1.4-3.6h2.9a8 8 0 0 1-4.3 3.6zm1.7-5.6a16.5 16.5 0 0 0 0-4h3.4a8.2 8.2 0 0 1 0 4z"/></svg><span>' + esc(S[8]) + '</span></a>' +
      '<div class="zBt"' + dir + '><a class="c1" href="' + CH + '" target="_blank" rel="noopener">' + TG + '<span>' + esc(S[0]) + '</span></a>' +
      '<a class="c2" href="' + GR + '" target="_blank" rel="noopener">' + TG + '<span>' + esc(S[1]) + '</span></a></div>' +
      '<button type="button" class="zCl"' + dir + '>' + esc(S[2]) + '</button></div>';
    document.body.appendChild(d);
    try { d.querySelector('.lt').textContent = new Date(START).toLocaleString(L === 'fil' ? 'en-PH' : L, { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }); } catch (e) { d.querySelector('.lt').textContent = new Date(START).toLocaleString(); }
    var zc = d.querySelector('.zCd'), p2 = function(n){ return (n < 10 ? '0' : '') + n; }, tick = function(){
      var ms = START - Date.now();
      if (ms <= 0) { zc.classList.add('lv'); zc.querySelector('.l').textContent = ''; zc.querySelector('.dg').textContent = S[6]; clearInterval(tiv); return; }
      var t = Math.floor(ms / 1000);
      zc.querySelector('.h').textContent = p2(Math.floor(t / 3600)); zc.querySelector('.m').textContent = p2(Math.floor(t / 60) % 60); zc.querySelector('.s').textContent = p2(t % 60);
    };
    var tiv = setInterval(tick, 1000); tick();
    var root = document.documentElement, prevOv = root.style.overflow;
    root.style.overflow = 'hidden'; root.classList.add('phx-zm-on');
    var closed = false;
    var close = function(){
      if (closed) return; closed = true;
      d.classList.add('out'); document.removeEventListener('keydown', onKey);
      setTimeout(function(){ root.style.overflow = prevOv; root.classList.remove('phx-zm-on'); if (d.parentNode) d.parentNode.removeChild(d); if (st.parentNode) st.parentNode.removeChild(st); clearInterval(tiv); }, 380);
    };
    var onKey = function(e){ if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', onKey);
    d.querySelector('.zBd').addEventListener('click', close);
    d.querySelector('.zX').addEventListener('click', close);
    d.querySelector('.zCl').addEventListener('click', close);
  };
  window.phxZoomAdOpen = open;

  var start = function(){
    var n = 0;
    var wait = function(){
      if (document.documentElement.classList.contains('phx-i18n-wait') && n++ < 30) return setTimeout(wait, 150);
      setTimeout(open, 900);
    };
    wait();
  };
  if (document.readyState === 'complete') start(); else window.addEventListener('load', start);
})();
