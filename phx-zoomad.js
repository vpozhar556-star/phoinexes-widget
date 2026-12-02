/* PHOINEXES — Zoom meeting poster (CEO Sergey Bogdanov · Thursday, December 3). Loaded on demand by phx-widget.js
   instead of the Challenge poster. Shows once per visit; auto-off after Dec 3 2026 23:59 London.
   Buttons: company channel + company group in Telegram; Close / × / Esc / click outside -> hide. */
(function(){
  if (window.__phxZm) return; window.__phxZm = true;
  var END = Date.UTC(2026, 11, 3, 23, 59, 59);
  if (Date.now() > END) return;
  var CH = 'https://t.me/phoinexesofficial', GR = 'https://t.me/phoinexesgroup';
  var B = 'https://vpozhar556-star.github.io/phoinexes-widget/';

  /* [channel, group, close, dialog label] */
  var T = {
    en: ['Company channel', 'Company group', 'Close', 'Zoom meeting · Thursday, December 3'],
    ru: ['Канал компании', 'Группа компании', 'Закрыть', 'Zoom-встреча · четверг, 3 декабря'],
    vi: ['Kênh công ty', 'Nhóm công ty', 'Đóng', 'Họp Zoom · Thứ Năm, 3 tháng 12'],
    ms: ['Saluran syarikat', 'Kumpulan syarikat', 'Tutup', 'Mesyuarat Zoom · Khamis, 3 Disember'],
    th: ['ช่องของบริษัท', 'กลุ่มของบริษัท', 'ปิด', 'ประชุม Zoom · วันพฤหัสบดีที่ 3 ธันวาคม'],
    pl: ['Kanał firmy', 'Grupa firmy', 'Zamknij', 'Spotkanie Zoom · czwartek, 3 grudnia'],
    de: ['Kanal des Unternehmens', 'Gruppe des Unternehmens', 'Schließen', 'Zoom-Meeting · Donnerstag, 3. Dezember'],
    es: ['Canal de la empresa', 'Grupo de la empresa', 'Cerrar', 'Reunión de Zoom · jueves, 3 de diciembre'],
    fr: ['Chaîne de l’entreprise', 'Groupe de l’entreprise', 'Fermer', 'Réunion Zoom · jeudi 3 décembre'],
    it: ['Canale dell’azienda', 'Gruppo dell’azienda', 'Chiudi', 'Riunione Zoom · giovedì 3 dicembre'],
    pt: ['Canal da empresa', 'Grupo da empresa', 'Fechar', 'Reunião no Zoom · quinta-feira, 3 de dezembro'],
    ar: ['قناة الشركة', 'مجموعة الشركة', 'إغلاق', 'اجتماع Zoom · الخميس 3 ديسمبر'],
    fa: ['کانال شرکت', 'گروه شرکت', 'بستن', 'جلسه Zoom · پنجشنبه ۳ دسامبر'],
    hi: ['कंपनी चैनल', 'कंपनी ग्रुप', 'बंद करें', 'Zoom मीटिंग · गुरुवार, 3 दिसंबर'],
    ja: ['会社のチャンネル', '会社のグループ', '閉じる', 'Zoomミーティング · 12月3日（木）'],
    ko: ['회사 채널', '회사 그룹', '닫기', 'Zoom 미팅 · 12월 3일 목요일'],
    fil: ['Channel ng kumpanya', 'Grupo ng kumpanya', 'Isara', 'Zoom meeting · Huwebes, Disyembre 3'],
    ka: ['კომპანიის არხი', 'კომპანიის ჯგუფი', 'დახურვა', 'Zoom შეხვედრა · ხუთშაბათი, 3 დეკემბერი'],
    am: ['የኩባንያው ቻናል', 'የኩባንያው ቡድን', 'ዝጋ', 'የZoom ስብሰባ · ሐሙስ፣ ዲሴምበር 3']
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

  var css = '' +
  '#phx-zm{position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;padding:12px;box-sizing:border-box;font-family:"Nasalization Rg","Segoe UI",system-ui,-apple-system,Roboto,"Noto Sans",Arial,sans-serif}' +
  '#phx-zm *{box-sizing:border-box}html.phx-zm-on jdiv{visibility:hidden!important}' +
  '#phx-zm .zBd{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,rgba(60,18,0,.7),rgba(0,0,0,.92) 70%);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);animation:phxZmFade .45s ease both}' +
  '#phx-zm .zW{position:relative;width:min(520px,calc(100vw - 24px),calc((100vh - 110px) * .8));animation:phxZmIn .7s cubic-bezier(.2,.8,.2,1) both}' +
  '#phx-zm .zC{position:relative;border-radius:18px;overflow:hidden;background:#050302;box-shadow:0 0 0 1px rgba(255,140,60,.45),0 0 70px rgba(255,90,0,.38),0 30px 80px rgba(0,0,0,.8)}' +
  '#phx-zm .zC img{display:block;width:100%;aspect-ratio:4/5;object-fit:cover;background:#0a0503}' +
  '#phx-zm .zC::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(105deg,transparent 40%,rgba(255,230,190,.16) 50%,transparent 60%);background-size:250% 100%;animation:phxZmSheen 5s ease-in-out 1.2s infinite}' +
  '#phx-zm .zBt{display:flex;gap:10px;margin-top:12px}' +
  '#phx-zm .zBt a{flex:1 1 0;min-width:0;display:flex;align-items:center;justify-content:center;gap:8px;height:50px;padding:0 12px;border-radius:14px;text-decoration:none;font-size:15px;font-weight:700;letter-spacing:.2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;transition:transform .2s,filter .2s,background .2s,border-color .2s}' +
  '#phx-zm .zBt a span{overflow:hidden;text-overflow:ellipsis}' +
  '#phx-zm .zBt svg{flex:none;width:20px;height:20px;fill:currentColor}' +
  '#phx-zm .zBt .c1{color:#fff;border:1px solid #ffb27a;background:linear-gradient(180deg,#ff8b40,#e8420a 60%,#a82200);box-shadow:0 0 22px rgba(255,90,0,.55),inset 0 1px 0 rgba(255,220,180,.45);animation:phxZmPulse 2.4s ease-in-out 1s infinite}' +
  '#phx-zm .zBt .c2{color:#fff;border:1px solid rgba(255,140,60,.75);background:rgba(15,8,4,.85)}' +
  '#phx-zm .zBt a:hover{transform:translateY(-2px);filter:brightness(1.12)}#phx-zm .zBt .c2:hover{background:rgba(253,75,3,.22)}' +
  '#phx-zm .zCl{display:block;margin:10px auto 0;padding:8px 22px;border-radius:10px;border:1px solid rgba(255,255,255,.18);background:rgba(0,0,0,.45);color:#d8d8de;font:600 13px/1 Arial,sans-serif;cursor:pointer}' +
  '#phx-zm .zCl:hover{color:#fff;border-color:rgba(255,140,60,.7)}' +
  '#phx-zm .zX{position:absolute;top:10px;right:10px;width:38px;height:38px;border-radius:50%;border:1px solid rgba(255,140,60,.65);background:rgba(0,0,0,.55);color:#fff;font:400 24px/1 Arial,sans-serif;cursor:pointer;display:flex;align-items:center;justify-content:center;z-index:3}' +
  '#phx-zm .zX:hover{background:rgba(255,90,0,.6)}' +
  '#phx-zm.out .zW{animation:phxZmOut .35s ease both}#phx-zm.out .zBd{animation:phxZmFadeOut .35s ease both}' +
  '@keyframes phxZmFade{from{opacity:0}to{opacity:1}}@keyframes phxZmFadeOut{to{opacity:0}}' +
  '@keyframes phxZmIn{0%{opacity:0;transform:translateY(24px) scale(.94);filter:brightness(1.8) blur(4px)}100%{opacity:1;transform:none;filter:none}}' +
  '@keyframes phxZmOut{to{opacity:0;transform:scale(.94)}}' +
  '@keyframes phxZmSheen{0%{background-position:150% 0}40%,100%{background-position:-50% 0}}' +
  '@keyframes phxZmPulse{0%,100%{box-shadow:0 0 22px rgba(255,90,0,.55),inset 0 1px 0 rgba(255,220,180,.45)}50%{box-shadow:0 0 34px rgba(255,120,20,.95),inset 0 1px 0 rgba(255,220,180,.45)}}' +
  '@media (max-width:480px){#phx-zm .zW{width:min(520px,calc(100vw - 20px),calc((100vh - 150px) * .8))}#phx-zm .zBt{flex-direction:column;gap:8px}#phx-zm .zBt a{flex:none;height:46px;font-size:14px}}' +
  '@media (prefers-reduced-motion:reduce){#phx-zm *{animation:none!important}}';

  var open = function(){
    if (document.getElementById('phx-zm')) return;
    try { sessionStorage.setItem('phxZmSeen', '1'); } catch (e) {}
    var st = document.createElement('style'); st.id = 'phx-zm-css'; st.textContent = css; document.head.appendChild(st);
    var d = document.createElement('div');
    d.id = 'phx-zm'; d.className = 'phx-xl'; d.setAttribute('translate', 'no');
    d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-label', S[3]);
    var dir = RTL ? ' dir="rtl"' : '';
    d.innerHTML = '<div class="zBd"></div><div class="zW">' +
      '<div class="zC"><img alt="' + esc(S[3]) + '" src="' + B + 'zoom-dec3.webp" srcset="' + B + 'zoom-dec3-m.webp 720w, ' + B + 'zoom-dec3.webp 1080w" sizes="(max-width:560px) 100vw, 520px">' +
      '<button type="button" class="zX" aria-label="' + esc(S[2]) + '">×</button></div>' +
      '<div class="zBt"' + dir + '><a class="c1" href="' + CH + '" target="_blank" rel="noopener">' + TG + '<span>' + esc(S[0]) + '</span></a>' +
      '<a class="c2" href="' + GR + '" target="_blank" rel="noopener">' + TG + '<span>' + esc(S[1]) + '</span></a></div>' +
      '<button type="button" class="zCl"' + dir + '>' + esc(S[2]) + '</button></div>';
    document.body.appendChild(d);
    var root = document.documentElement, prevOv = root.style.overflow;
    root.style.overflow = 'hidden'; root.classList.add('phx-zm-on');
    var closed = false;
    var close = function(){
      if (closed) return; closed = true;
      d.classList.add('out'); document.removeEventListener('keydown', onKey);
      setTimeout(function(){ root.style.overflow = prevOv; root.classList.remove('phx-zm-on'); if (d.parentNode) d.parentNode.removeChild(d); if (st.parentNode) st.parentNode.removeChild(st); }, 380);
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
