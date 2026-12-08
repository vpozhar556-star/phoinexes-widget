/* PHOINEXES — «CHALLENGE 2.0» poster on entering the site (07.12.2026). Loaded by phx-widget.js.
   Hologram build like the first Challenge poster: falling code → the poster materialises top to bottom → buttons appear.
   «Register» → the company Ambassador Violetta Chekhova in Telegram. Once per visit; auto-off after Dec 11 2026 23:59 UAE. */
(function(){
  if (window.__phxCh2) return; window.__phxCh2 = true;
  var END = Date.UTC(2026, 11, 11, 19, 59, 59);
  if (Date.now() > END) return;
  var LINK = 'https://t.me/Chekhovaphoinexes', SUP = 'https://t.me/phoinexessupportreserve';
  var IMG = 'https://vpozhar556-star.github.io/phoinexes-widget/challenge2.webp';

  /* [register, close, Pulse Pro line] */
  var T = {
    mn: ['ЧЕЛЛЕНЖД БҮРТГҮҮЛЭХ', 'ХААХ', '+10% Pulse Pro урамшуулал — тусламжаас асуугаарай'],
    en: ['REGISTER FOR THE CHALLENGE', 'CLOSE', '+10% Pulse Pro bonus — ask support'],
    ru: ['ЗАРЕГИСТРИРОВАТЬСЯ', 'ЗАКРЫТЬ', '+10% к Pulse Pro — напишите в поддержку'],
    vi: ['ĐĂNG KÝ THỬ THÁCH', 'ĐÓNG', '+10% thưởng Pulse Pro — nhắn hỗ trợ'],
    ms: ['DAFTAR CABARAN', 'TUTUP', 'Bonus +10% Pulse Pro — hubungi sokongan'],
    th: ['ลงทะเบียนชาเลนจ์', 'ปิด', 'โบนัส +10% Pulse Pro — ติดต่อซัพพอร์ต'],
    pl: ['ZAREJESTRUJ SIĘ', 'ZAMKNIJ', '+10% bonusu Pulse Pro — napisz do wsparcia'],
    de: ['JETZT REGISTRIEREN', 'SCHLIESSEN', '+10 % Pulse-Pro-Bonus — Support anschreiben'],
    es: ['REGÍSTRATE AHORA', 'CERRAR', '+10% de bono Pulse Pro — escribe a soporte'],
    fr: ['INSCRIVEZ-VOUS', 'FERMER', '+10 % de bonus Pulse Pro — écrivez au support'],
    it: ['REGISTRATI ORA', 'CHIUDI', '+10% bonus Pulse Pro — scrivi al supporto'],
    pt: ['CADASTRE-SE AGORA', 'FECHAR', '+10% de bônus Pulse Pro — fale com o suporte'],
    ar: ['سجّل الآن', 'إغلاق', 'مكافأة ‎+10%‎ على Pulse Pro — راسل الدعم'],
    fa: ['همین حالا ثبت‌نام کنید', 'بستن', 'پاداش ‎+10%‎ برای Pulse Pro — به پشتیبانی پیام دهید'],
    hi: ['अभी रजिस्टर करें', 'बंद करें', 'Pulse Pro पर +10% बोनस — सपोर्ट से संपर्क करें'],
    ja: ['今すぐ登録', '閉じる', 'Pulse Pro +10%ボーナス — サポートへ'],
    ko: ['지금 등록하기', '닫기', 'Pulse Pro +10% 보너스 — 지원팀 문의'],
    fil: ['MAGREHISTRO NA', 'ISARA', '+10% bonus sa Pulse Pro — mag-message sa support'],
    ka: ['დარეგისტრირდი ახლავე', 'დახურვა', '+10% ბონუსი Pulse Pro-ზე — მიწერე მხარდაჭერას'],
    am: ['አሁን ይመዝገቡ', 'ዝጋ', '+10% Pulse Pro ቦነስ — ድጋፍን ያግኙ']
  };
  var pick = function(){
    var q = (location.search.match(/[?&]phxchl=([a-z]+)/) || [])[1];
    if (q && T[q]) return q;
    var c = null; try { c = window.__phxLang || localStorage.getItem('phxLang'); } catch (e) {}
    if (c && T[c]) return c;
    var h = (document.documentElement.lang || '').slice(0, 2).toLowerCase();
    if (h && T[h]) return h;
    return 'en';
  };
  var L = pick(), S = T[L], RTL = (L === 'ar' || L === 'fa');
  var esc = function(s){ return String(s).replace(/[&<>"]/g, function(c){ return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]; }); };

  var css =
  '#phx-ch2{position:fixed;inset:0;z-index:2147483600;display:flex;align-items:center;justify-content:center;padding:14px;font-family:"Segoe UI",system-ui,Roboto,"Noto Sans",sans-serif}' +
  '#phx-ch2 .bd{position:absolute;inset:0;background:radial-gradient(60% 60% at 50% 40%,rgba(120,40,0,.55),rgba(0,0,0,.92));backdrop-filter:blur(3px);animation:phxC2Fade .5s ease both}' +
  '#phx-ch2 .wrap{position:relative;width:min(92vw,calc((100vh - 150px) * .8),520px);animation:phxC2Fade .3s ease both}' +
  '#phx-ch2 .card{position:relative;border-radius:18px;overflow:hidden;border:1.5px solid rgba(255,170,60,.75);box-shadow:0 0 40px rgba(255,110,0,.55),0 30px 80px rgba(0,0,0,.7);background:#0a0603;aspect-ratio:900/1125;clip-path:inset(0 0 100% 0)}' +
  '#phx-ch2 .card img{display:block;width:100%;height:100%;object-fit:cover}' +
  '#phx-ch2 .sheen{position:absolute;inset:0;pointer-events:none;background:linear-gradient(105deg,transparent 40%,rgba(255,230,190,.18) 50%,transparent 60%);background-size:250% 100%;animation:phxC2Sheen 5s ease-in-out 4.5s infinite}' +
  '#phx-ch2 .lines{position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(0deg,rgba(255,150,80,.08) 0,rgba(255,150,80,.08) 1px,transparent 1px,transparent 3px);mix-blend-mode:screen;animation:phxC2Lines 2.4s ease both}' +
  '#phx-ch2 canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;border-radius:18px}' +
  '#phx-ch2 .x{position:absolute;top:-12px;right:-12px;width:38px;height:38px;border-radius:50%;border:1.5px solid rgba(255,150,60,.7);background:rgba(10,5,2,.9);color:#fff;font:400 24px/1 Arial,sans-serif;cursor:pointer;display:flex;align-items:center;justify-content:center;z-index:3;opacity:0;animation:phxC2Fade .5s ease 3.6s both}' +
  '#phx-ch2 .x:hover{background:#e8420a}' +
  '#phx-ch2 .btns{display:flex;flex-direction:column;align-items:center;gap:9px;margin-top:14px}' +
  '#phx-ch2 .reg{display:flex;align-items:center;justify-content:center;width:100%;min-height:52px;padding:10px 18px;border-radius:30px;border:1.5px solid #ffd27a;background:linear-gradient(180deg,#ffb347,#f07a10 50%,#b83c00);color:#fff;font-weight:800;font-size:clamp(14px,3.6vw,18px);letter-spacing:.06em;text-align:center;text-decoration:none;text-shadow:0 2px 4px rgba(80,10,0,.6);box-shadow:0 0 22px rgba(255,120,0,.75),inset 0 2px 3px rgba(255,235,190,.5);opacity:0;animation:phxC2Up .7s cubic-bezier(.2,.8,.2,1) 3.2s both,phxC2Pulse 2.4s ease-in-out 4.2s infinite}' +
  '#phx-ch2 .reg:hover{filter:brightness(1.1)}' +
  '#phx-ch2 .sup{color:#ffd9a8;font-size:13px;text-decoration:none;border-bottom:1px dashed rgba(255,200,140,.6);opacity:0;animation:phxC2Fade .6s ease 3.6s both}' +
  '#phx-ch2 .sup:hover{color:#fff}' +
  '#phx-ch2 .cls{min-width:140px;padding:9px 18px;border-radius:22px;border:1.5px solid #ff7a1a;background:#0b0b0d;color:#fff;font-weight:700;font-size:13px;letter-spacing:.08em;cursor:pointer;opacity:0;animation:phxC2Fade .6s ease 3.8s both}' +
  '#phx-ch2 .cls:hover{background:#1a1a1f}' +
  '#phx-ch2.out .wrap{animation:phxC2Out .45s cubic-bezier(.6,0,.8,.4) both}#phx-ch2.out .bd{animation:phxC2FadeOut .45s ease both}' +
  '@keyframes phxC2Fade{from{opacity:0}to{opacity:1}}@keyframes phxC2FadeOut{to{opacity:0}}' +
  '@keyframes phxC2Up{0%{opacity:0;transform:translateY(12px) scale(.95);filter:blur(5px) brightness(2)}60%{opacity:1}100%{opacity:1;transform:none;filter:none}}' +
  '@keyframes phxC2Pulse{0%,100%{box-shadow:0 0 22px rgba(255,120,0,.75),inset 0 2px 3px rgba(255,235,190,.5)}50%{box-shadow:0 0 40px rgba(255,150,20,1),inset 0 2px 3px rgba(255,235,190,.5)}}' +
  '@keyframes phxC2Sheen{0%{background-position:150% 0}40%,100%{background-position:-50% 0}}@keyframes phxC2Lines{0%{opacity:1}100%{opacity:.3}}' +
  '@keyframes phxC2Out{0%{transform:none;opacity:1}55%{transform:scaleY(.02) scaleX(1.05);filter:brightness(3);opacity:1}100%{transform:scaleY(.01) scaleX(0);opacity:0}}' +
  '@media (max-height:620px){#phx-ch2 .btns{margin-top:8px;gap:6px}#phx-ch2 .reg{min-height:44px}}' +
  '@media (prefers-reduced-motion:reduce){#phx-ch2 *{animation-duration:.01s!important;animation-delay:0s!important;animation-iteration-count:1!important}#phx-ch2 .card{clip-path:none}#phx-ch2 canvas{display:none}}';

  var open = function(){
    if (document.getElementById('phx-ch2')) return;
    try { sessionStorage.setItem('phxCh2Seen', '1'); } catch (e) {}
    var st = document.createElement('style'); st.id = 'phx-ch2-css'; st.textContent = css; document.head.appendChild(st);
    var d = document.createElement('div'); d.id = 'phx-ch2'; d.setAttribute('translate', 'no');
    d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-label', 'PHOINEXES Challenge 2.0');
    var dir = RTL ? ' dir="rtl"' : '';
    d.innerHTML = '<div class="bd"></div><div class="wrap">' +
      '<div class="card"><img alt="PHOINEXES Challenge 2.0" src="' + IMG + '"><div class="sheen"></div><div class="lines"></div></div>' +
      '<canvas></canvas><button type="button" class="x" aria-label="' + esc(S[1]) + '">×</button>' +
      '<div class="btns"><a class="reg" href="' + LINK + '" target="_blank" rel="noopener"' + dir + '>' + esc(S[0]) + '</a>' +
      '<a class="sup" href="' + SUP + '" target="_blank" rel="noopener"' + dir + '>' + esc(S[2]) + '</a>' +
      '<button type="button" class="cls"' + dir + '>' + esc(S[1]) + '</button></div></div>';
    document.body.appendChild(d);
    var root = document.documentElement, prevOv = root.style.overflow;
    root.style.overflow = 'hidden';

    var closed = false;
    var close = function(){
      if (closed) return; closed = true;
      d.classList.add('out'); document.removeEventListener('keydown', onKey);
      setTimeout(function(){ root.style.overflow = prevOv; if (d.parentNode) d.parentNode.removeChild(d); if (st.parentNode) st.parentNode.removeChild(st); }, 480);
    };
    var onKey = function(e){ if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', onKey);
    d.querySelector('.bd').addEventListener('click', close);
    d.querySelector('.cls').addEventListener('click', close);
    d.querySelector('.x').addEventListener('click', close);
    d.querySelector('.reg').addEventListener('click', function(){ setTimeout(close, 250); });

    /* hologram build: falling code → the poster appears top to bottom */
    var card = d.querySelector('.card'), cv = d.querySelector('canvas');
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !cv.getContext) { card.style.clipPath = 'none'; cv.remove(); return; }
    var go = function(){
      var W = card.clientWidth, H = card.clientHeight, dpr = Math.min(window.devicePixelRatio || 1, 2), g = cv.getContext('2d');
      cv.style.height = H + 'px'; cv.style.bottom = 'auto';
      cv.width = W * dpr; cv.height = H * dpr; g.scale(dpr, dpr);
      var CH = '01PHX$2.0%<>{}[]=+*#ABCDEF0123456789', rnd = function(){ return CH.charAt((Math.random() * CH.length) | 0); };
      var fz = Math.max(10, W / 34), cols = Math.ceil(W / fz), drops = [], spd = [], i;
      for (i = 0; i < cols; i++) { drops.push(Math.random() * -H); spd.push(.45 + Math.random() * 1.1); }
      var t0 = performance.now(), DEL = 700, DUR = 2600, FADE = 800;
      var ease = function(x){ return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
      var frame = function(now){
        if (closed || !cv.isConnected) return;
        var t = now - t0, p = ease(Math.min(1, Math.max(0, (t - DEL) / DUR))), ry = H * p;
        var fa = t > DEL + DUR ? Math.max(0, 1 - (t - DEL - DUR) / FADE) : Math.min(1, t / 400);
        card.style.clipPath = 'inset(0 0 ' + (100 - p * 100).toFixed(2) + '% 0 round 18px)';
        g.clearRect(0, 0, W, H);
        g.strokeStyle = 'rgba(255,170,80,' + (.7 * fa) + ')'; g.lineWidth = 1.5; g.strokeRect(1, 1, W - 2, H - 2);
        g.font = '700 ' + fz + 'px Consolas,"Courier New",monospace'; g.textAlign = 'center';
        for (i = 0; i < cols; i++) {
          drops[i] += spd[i] * fz * .35;
          if (drops[i] > H + fz * 12) drops[i] = Math.random() * -H * .3;
          for (var k = 0; k < 12; k++) {
            var y = drops[i] - k * fz; if (y < ry || y > H) continue;
            var a = (1 - k / 12) * fa;
            g.fillStyle = k === 0 ? 'rgba(255,240,210,' + a + ')' : 'rgba(255,' + (140 + (i * 37) % 80) + ',30,' + (a * .8) + ')';
            g.fillText(rnd(), i * fz + fz / 2, y);
          }
        }
        if (p > 0 && p < 1) { g.fillStyle = 'rgba(255,225,160,' + (.9 * fa) + ')'; g.fillRect(0, ry - 1, W, 2); }
        if (t < DEL + DUR + FADE) requestAnimationFrame(frame); else { cv.remove(); card.style.clipPath = 'none'; }
      };
      requestAnimationFrame(frame);
    };
    var im = d.querySelector('.card img');
    if (im.complete) go(); else { im.addEventListener('load', go); im.addEventListener('error', function(){ card.style.clipPath = 'none'; cv.remove(); }); }
  };
  window.phxChallenge2Open = open;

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
