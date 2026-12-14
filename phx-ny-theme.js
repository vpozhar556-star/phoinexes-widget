/* PHOINEXES — New Year festive look for the LIGHT (day) theme. TEST MODE ONLY: loaded by phx-widget-test.js, never by the live loader.
   14.12.2026: works only while the day/night switch is on «day» (html.phx-day); the dark theme stays exactly as it was.
   Everything is decoration on top of the site: winter background, garland under the top bar, light snowfall (can be switched off),
   snow caps on the blocks, New Year hero picture, gold glow on the main buttons, greeting in the hero, countdown to New Year next to the clock.
   Light on the computer: one small canvas at 30 fps, stops when the tab is hidden, nothing animates layout. */
;(function () {
  if (window.__phxNY) return; window.__phxNY = 1;
  var H = document.documentElement; H.classList.add('phx-ny');
  var BASE = 'https://vpozhar556-star.github.io/phoinexes-widget/';
  var RM = false; try { RM = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}

  /* ---------- language (same rule as the FAQ block) ---------- */
  var lang = function () {
    var s = (H.lang || '').slice(0, 2).toLowerCase(), L = s;
    if (s === 'en' || !s) { try { var x = localStorage.getItem('phxLang') || localStorage.getItem('phxSiteLang'); if (x) L = x; } catch (e) {} }
    return L || 'en';
  };
  var TX = {
    en: ['Happy New Year 2027!', 'New Year in', 'd'], ru: ['С Новым 2027 годом!', 'До Нового года', 'д'],
    vi: ['Chúc mừng năm mới 2027!', 'Đến năm mới còn', 'n'], ms: ['Selamat Tahun Baru 2027!', 'Tahun Baru dalam', 'h'],
    my: ['Selamat Tahun Baru 2027!', 'Tahun Baru dalam', 'h'], th: ['สวัสดีปีใหม่ 2027!', 'นับถอยหลังปีใหม่', 'ว'],
    pl: ['Szczęśliwego Nowego Roku 2027!', 'Do Nowego Roku', 'd'], de: ['Frohes neues Jahr 2027!', 'Bis Neujahr', 'T'],
    es: ['¡Feliz Año Nuevo 2027!', 'Faltan para Año Nuevo', 'd'], fr: ['Bonne année 2027 !', 'Avant le Nouvel An', 'j'],
    it: ['Felice Anno Nuovo 2027!', 'Mancano a Capodanno', 'g'], pt: ['Feliz Ano Novo 2027!', 'Faltam para o Ano Novo', 'd'],
    ar: ['سنة جديدة سعيدة 2027!', 'حتى رأس السنة', 'ي'], fa: ['سال نو ۲۰۲۷ مبارک!', 'تا سال نو', 'ر'],
    hi: ['नव वर्ष 2027 की शुभकामनाएँ!', 'नए साल में', 'दि'], ja: ['良いお年を！ 2027', '新年まで', '日'],
    ko: ['2027 새해 복 많이 받으세요!', '새해까지', '일'], fil: ['Manigong Bagong Taon 2027!', 'Bagong Taon sa', 'a'],
    ka: ['გილოცავთ ახალ 2027 წელს!', 'ახალ წლამდე', 'დ'], am: ['መልካም አዲስ ዓመት 2027!', 'እስከ አዲስ ዓመት', 'ቀ'],
    mn: ['Шинэ 2027 оны мэнд хүргэе!', 'Шинэ он хүртэл', 'ө'], uk: ['З Новим 2027 роком!', 'До Нового року', 'д']
  };
  var T = function () { return TX[lang()] || TX.en; };

  /* ---------- styles ---------- */
  var BULB = function (c, x, y) { return "<g transform='translate(" + x + " " + y + ")'><rect x='-2' y='-3' width='4' height='4' rx='1' fill='%23574330'/><ellipse cx='0' cy='5' rx='4' ry='5.5' fill='" + c + "'/><ellipse cx='-1.3' cy='3.4' rx='1.2' ry='1.8' fill='%23fff' opacity='.55'/></g>"; };
  var GLOW = function (c, x, y) { return "<circle cx='" + x + "' cy='" + (y + 5) + "' r='11' fill='url(%23g" + c + ")'/>"; };
  var DEFS = "<defs><radialGradient id='g1'><stop offset='0' stop-color='%23ffd27a' stop-opacity='.95'/><stop offset='1' stop-color='%23ffd27a' stop-opacity='0'/></radialGradient><radialGradient id='g2'><stop offset='0' stop-color='%23ff6a1a' stop-opacity='.95'/><stop offset='1' stop-color='%23ff6a1a' stop-opacity='0'/></radialGradient><radialGradient id='g3'><stop offset='0' stop-color='%23ff3b3b' stop-opacity='.9'/><stop offset='1' stop-color='%23ff3b3b' stop-opacity='0'/></radialGradient><radialGradient id='g4'><stop offset='0' stop-color='%23cfe8ff' stop-opacity='.9'/><stop offset='1' stop-color='%23cfe8ff' stop-opacity='0'/></radialGradient></defs>";
  var SVG = function (inner) { return "url(\"data:image/svg+xml," + "<svg xmlns='http://www.w3.org/2000/svg' width='160' height='34' viewBox='0 0 160 34'>" + DEFS + inner + "</svg>\")"; };
  var WIRE = "<path d='M0 3 Q40 17 80 3 T160 3' fill='none' stroke='%233b2a1c' stroke-width='1.6'/>";
  var P = [[20, 9], [60, 9], [100, 9], [140, 9]];
  var C = ['%23ffc857', '%23ff6a1a', '%23ff3b3b', '%23d8ecff'];
  var bulbs = WIRE + P.map(function (p, i) { return BULB(C[i], p[0], p[1]); }).join('');
  var glowA = GLOW(1, P[0][0], P[0][1]) + GLOW(3, P[2][0], P[2][1]);
  var glowB = GLOW(2, P[1][0], P[1][1]) + GLOW(4, P[3][0], P[3][1]);
  var CAP = "url(\"data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='240' height='16' viewBox='0 0 240 16' preserveAspectRatio='none'><defs><linearGradient id='s' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='%23ffffff'/><stop offset='1' stop-color='%23dbe9f7'/></linearGradient></defs><path d='M0 0H240V5C228 5 226 11 214 10C204 9 200 4 188 5C176 6 174 13 160 12C148 11 146 5 134 6C122 7 120 11 106 10C94 9 92 4 80 5C66 6 64 14 50 12C40 11 36 5 26 6C14 7 12 10 0 9Z' fill='url(%23s)'/></svg>\")";
  var D = 'html.phx-day.phx-ny ';
  var FLAKE = "url(\"data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220' viewBox='0 0 220 220'><g fill='none' stroke='%23a9c3df' stroke-width='1.3' stroke-linecap='round' opacity='.55'><g transform='translate(40 46)'><path d='M0-11V11M-9.5-5.5 9.5 5.5M-9.5 5.5 9.5-5.5M-3-8 0-5 3-8M-3 8 0 5 3 8'/></g><g transform='translate(160 30) scale(.7)'><path d='M0-11V11M-9.5-5.5 9.5 5.5M-9.5 5.5 9.5-5.5'/></g><g transform='translate(120 130) scale(1.15)'><path d='M0-11V11M-9.5-5.5 9.5 5.5M-9.5 5.5 9.5-5.5M-3-8 0-5 3-8M-3 8 0 5 3 8'/></g><g transform='translate(30 175) scale(.6)'><path d='M0-11V11M-9.5-5.5 9.5 5.5M-9.5 5.5 9.5-5.5'/></g><g transform='translate(195 185) scale(.8)'><path d='M0-11V11M-9.5-5.5 9.5 5.5M-9.5 5.5 9.5-5.5'/></g></g></svg>\")";
  var css = [
    /* garland under the top bar */
    D + '.phx-ny-gar{display:block;position:absolute;left:0;right:0;top:100%;height:34px;pointer-events:none;z-index:60;background:' + SVG(bulbs) + ' repeat-x 0 0/160px 34px}',
    D + '.phx-ny-gar i{position:absolute;inset:0;background-repeat:repeat-x;background-size:160px 34px;opacity:0}',
    D + '.phx-ny-gar i.a{background-image:' + SVG(glowA) + ';animation:phxNyTw 2.4s steps(2) infinite}',
    D + '.phx-ny-gar i.b{background-image:' + SVG(glowB) + ';animation:phxNyTw 2.4s steps(2) 1.2s infinite}',
    '@keyframes phxNyTw{0%,100%{opacity:.15}50%{opacity:1}}',
    /* snow caps on blocks */
    D + '.phx-ny-cap{display:block;position:absolute;left:14px;right:14px;top:-5px;height:14px;pointer-events:none;z-index:6;background:' + CAP + ' center top/100% 100% no-repeat;border-radius:0 0 6px 6px}',
    /* buttons: warm gold glow + gold top edge */
    D + '.themeBtn:not(.xs){box-shadow:0 0 0 1px rgba(255,205,110,.55) inset,0 6px 22px rgba(255,150,40,.35)!important}',
    /* greeting pill in the hero and the countdown next to the clock */
    D + '.phx-ny-hi{position:absolute;left:28px;top:46px;z-index:5;display:inline-flex;align-items:center;gap:8px;margin:0;padding:6px 14px 6px 10px;border-radius:999px;font-size:14px;font-weight:700;letter-spacing:.02em;color:#ffe6ad;background:linear-gradient(90deg,rgba(40,20,5,.85),rgba(60,25,0,.6));box-shadow:0 0 0 1px rgba(255,205,110,.45) inset,0 0 18px rgba(255,160,40,.25)}',
    D + '.phx-ny-hi b{font-size:16px}',
    D + '.phx-ny-cd{display:block;margin-top:4px;font-size:12px;font-weight:600;color:#ffd58a;letter-spacing:.03em;white-space:nowrap}',
    D + '.phx-ny-cd span{color:#fff;font-variant-numeric:tabular-nums}',
    /* snow canvas + switch */
    D + '#phx-ny-snow{display:block;position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:2147483000}',
    D + '#phx-ny-sw{display:block;position:fixed;right:200px;bottom:34px;z-index:2147483001;width:38px;height:38px;border-radius:50%;border:1px solid rgba(255,205,110,.55);background:rgba(20,12,6,.85);color:#ffe2a0;font-size:19px;line-height:36px;text-align:center;cursor:pointer;box-shadow:0 0 14px rgba(255,160,40,.3)}',
    D + '#phx-ny-sw.off{opacity:.55;filter:grayscale(1)}',
    '@media (max-width:767px){' + D + '.phx-ny-hi{left:14px;top:40px;font-size:12px}' + D + '#phx-ny-sw{right:auto;left:14px;bottom:74px;width:34px;height:34px;line-height:32px;font-size:17px}' + D + '.phx-ny-gar{height:26px;background-size:120px 26px}' + D + '.phx-ny-gar i{background-size:120px 26px}}',
    '@media (prefers-reduced-motion:reduce){' + D + '.phx-ny-gar i{animation:none;opacity:.6}}',
    /* dark theme (night): none of the New Year decoration */
    '.phx-ny-gar,.phx-ny-cap,.phx-ny-hi,.phx-ny-cd,#phx-ny-snow,#phx-ny-sw{display:none}',
    /* light theme: winter background — pale ice-blue sky with a quiet snowflake pattern */
    D + 'body{background-color:#f3f7fb!important;background-image:' + FLAKE + ',radial-gradient(1100px 600px at 85% -10%,rgba(176,205,235,.55),transparent 60%),radial-gradient(900px 520px at 5% 0%,rgba(255,214,150,.28),transparent 60%),linear-gradient(180deg,#eaf2fa 0%,#f6f9fc 45%,#fbf8f3 100%)!important;background-size:220px 220px,auto,auto,auto!important;background-attachment:scroll!important}',
    /* light cards: frosty edge + soft cold shadow */
    D + '.pageWrapper .layoutItem:not(.heroInner .layoutItem),' + D + '.cabContent .itemContainer{box-shadow:0 0 0 1px rgba(170,198,228,.55) inset,0 10px 28px rgba(70,110,160,.10)!important}',
    D + '.siteHeader,' + D + '.cabHeader{box-shadow:0 1px 0 rgba(170,198,228,.6)}',
    /* light hero: winter-night blue shade under the text instead of black; countdown readable on white */
    D + '.heroInner .contentItem{background-image:linear-gradient(90deg,rgba(12,24,42,.8) 0%,rgba(12,24,42,.58) 38%,rgba(12,24,42,.18) 100%)!important}',
    D + '.phx-ny-cd{color:#e8731a}',
    /* inner pages: New Year version of the shared light title banner */
    'html.phx-day.phx-day.phx-ny section.hero.phx-dz .layoutItem.phx-hday{background-image:url(' + BASE + 'nyd-pub.webp)!important}',
    /* the page picture on the right sits under the block; the block's own dark fill hid it in the light theme */
    'html.phx-day.phx-day.phx-ny section.hero.phx-dz .layoutItem.backItem.phx-hasimg{background-color:transparent!important;isolation:isolate}'
    ,
    /* 14.12.2026 (test): public pages — plan tabs taller on big screens; the Day-to-day Pulse tab gets its own picture in the same style as the other tabs (title drawn in, arrow, gift) */
    'html:not(.phx-cab2) .planTabs .tabsList>li>a{height:clamp(68px,4.6vw,118px)!important}',
    'html:not(.phx-cab2) .planTabs .tabsList>li>a.phx-nyr{background:#0b0b0d url(' + BASE + 'ny-d2d-tab.webp) left center/cover no-repeat!important}',
    'html:not(.phx-cab2) .planTabs .tabsList>li>a.phx-nyr .phx-nybg{display:none!important}',
    'html:not(.phx-cab2) .planTabs .tabsList>li>a.phx-nyr .linkInner{color:transparent!important;-webkit-text-fill-color:transparent!important;text-shadow:none!important}'
  ].join('\n');
  var st = document.createElement('style'); st.id = 'phx-ny-css'; st.textContent = css; (document.head || H).appendChild(st);

  /* ---------- New Year hero picture: light version in the day theme, the original back in the night theme ---------- */
  var DAY = function () { return H.classList.contains('phx-day'); };
  var hero = function () {
    var p = document.querySelector('.heroInner .phx-hero-pic, .heroInner picture'); if (!p) return;
    var want = DAY() ? 'day' : 'night'; if ((p.__phxNy || 'night') === want) return;
    var im = p.querySelector('img');
    if (!p.__phxOrig) p.__phxOrig = { src: [].map.call(p.querySelectorAll('source'), function (s) { return [s.getAttribute('srcset'), s.getAttribute('sizes')]; }), img: im ? [im.getAttribute('src'), im.getAttribute('srcset')] : null };
    var o = p.__phxOrig;
    [].forEach.call(p.querySelectorAll('source'), function (s, i) {
      if (want === 'day') { s.srcset = /max-width/.test(s.media || '') ? BASE + 'hero-nyd-m.webp' : BASE + 'hero-nyd-1920.webp'; s.removeAttribute('sizes'); }
      else { if (o.src[i][0] != null) s.setAttribute('srcset', o.src[i][0]); if (o.src[i][1] != null) s.setAttribute('sizes', o.src[i][1]); }
    });
    if (im) { if (want === 'day') { im.removeAttribute('srcset'); im.src = BASE + 'hero-nyd-1920.webp'; } else if (o.img) { if (o.img[1] != null) im.setAttribute('srcset', o.img[1]); if (o.img[0] != null) im.setAttribute('src', o.img[0]); } }
    p.__phxNy = want;
  };

  /* ---------- inner pages: New Year versions of the light page pictures (phx-day.js sets them inline, so they are set back here) ---------- */
  var PG = ['about', 'industry', 'investors', 'partners', 'faq', 'contacts'];
  var pages = function () {
    if (!DAY()) return;
    PG.forEach(function (k) {
      [].forEach.call(document.querySelectorAll('.phx-bg-hero-' + k), function (e) {
        var u = 'url("' + BASE + 'nyd-' + k + '.webp")';
        if (e.style.getPropertyValue('background-image') !== u) e.style.setProperty('background-image', u, 'important');
      });
    });
  };

  /* ---------- garland ---------- */
  var garland = function () {
    [].forEach.call(document.querySelectorAll('.siteHeader, .cabHeader'), function (h) {
      if (h.querySelector(':scope > .phx-ny-gar')) return;
      if (getComputedStyle(h).position === 'static') h.style.position = 'relative';
      var g = document.createElement('div'); g.className = 'phx-ny-gar'; g.innerHTML = '<i class="a"></i><i class="b"></i>'; h.appendChild(g);
    });
  };

  /* ---------- snow caps (only on blocks that have a visible box; follows the block's clip-path inset) ---------- */
  var CAPSEL = '.layoutItem,.planCard,.rateCard,.cabContent .itemContainer,.cabRightContent>div,.cabLeftContent .contentInner';
  var boxed = function (el) {
    var s = getComputedStyle(el);
    return (s.backgroundColor !== 'rgba(0, 0, 0, 0)' && !/, 0\)$/.test(s.backgroundColor)) || s.backgroundImage !== 'none' || s.boxShadow !== 'none' || parseFloat(s.borderTopWidth) > 0;
  };
  var caps = function () {
    [].forEach.call(document.querySelectorAll(CAPSEL), function (el) {
      if (el.__phxNyCap) return; el.__phxNyCap = 1;
      if (el.closest('.heroInner, .siteHeader, .cabHeader, .cabWrapper') || el.offsetWidth < 160 || el.offsetHeight < 60 || !boxed(el)) return;
      var s = getComputedStyle(el); if (s.position === 'static') el.style.position = 'relative';
      var m = /inset\(\s*([\d.]+)px/.exec(s.clipPath || ''), k = m ? parseFloat(m[1]) : 0;
      var c = document.createElement('i'); c.className = 'phx-ny-cap'; c.style.top = (k ? k : -5) + 'px'; c.style.left = c.style.right = (k + 14) + 'px';
      el.insertBefore(c, el.firstChild);
    });
  };

  /* ---------- greeting + countdown ---------- */
  var greet = function () {
    var box = document.querySelector('.heroInner .layoutGrid>.layoutItem.mainItem:not(.contentItem)'); if (!box || document.querySelector('.phx-ny-hi')) return;
    if (getComputedStyle(box).position === 'static') box.style.position = 'relative';
    var g = document.createElement('div'); g.className = 'phx-ny-hi'; g.innerHTML = '<b>🎄</b><span></span>'; g.querySelector('span').textContent = T()[0];
    box.appendChild(g);
  };
  var NY = new Date(2027, 0, 1, 0, 0, 0).getTime();
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };
  var tick = function () {
    if (!DAY()) return;
    var ms = NY - Date.now(), tx = T();
    [].forEach.call(document.querySelectorAll('.datetimeContainer'), function (d) {
      var c = d.querySelector('.phx-ny-cd'); if (!c) { c = document.createElement('span'); c.className = 'phx-ny-cd'; d.appendChild(c); }
      if (ms <= 0) { c.textContent = tx[0]; return; }
      var s = Math.floor(ms / 1000), dd = Math.floor(s / 86400), hh = Math.floor(s % 86400 / 3600), mm = Math.floor(s % 3600 / 60), ss = s % 60;
      c.innerHTML = ''; c.appendChild(document.createTextNode(tx[1] + ' ')); var v = document.createElement('span'); var tm = d.querySelector('.time'); if (tm) v.style.color = getComputedStyle(tm).color; v.textContent = dd + tx[2] + ' ' + pad(hh) + ':' + pad(mm) + ':' + pad(ss); c.appendChild(v);
    });
    var g = document.querySelector('.phx-ny-hi span'); if (g && g.textContent !== tx[0]) g.textContent = tx[0];
  };

  /* ---------- snowfall (switchable, remembered in this browser) ---------- */
  var snowOn = true; try { snowOn = localStorage.getItem('phxNySnow') !== '0'; } catch (e) {}
  var cv, ctx, flakes = [], raf = 0, last = 0, W = 0, Hh = 0;
  var size = function () { if (!cv) return; W = cv.width = innerWidth; Hh = cv.height = innerHeight; };
  var mk = function (top) { return { x: Math.random() * W, y: top ? -10 : Math.random() * Hh, r: 1 + Math.random() * 2.4, v: 0.35 + Math.random() * 0.9, w: Math.random() * 6.28, a: 0.45 + Math.random() * 0.45 }; };
  var frame = function (now) {
    raf = requestAnimationFrame(frame);
    if (now - last < 33) return; last = now;
    ctx.clearRect(0, 0, W, Hh); ctx.fillStyle = '#8fb0d4';
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i]; f.y += f.v; f.w += 0.02; f.x += Math.sin(f.w) * 0.35;
      if (f.y > Hh + 6) { flakes[i] = mk(true); continue; }
      ctx.globalAlpha = f.a; ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fill();
    }
    ctx.globalAlpha = 1;
  };
  var startSnow = function () {
    if (RM || !snowOn || raf || !DAY()) return;
    if (!cv) { cv = document.createElement('canvas'); cv.id = 'phx-ny-snow'; cv.setAttribute('aria-hidden', 'true'); document.body.appendChild(cv); ctx = cv.getContext('2d'); size(); addEventListener('resize', size); }
    cv.style.display = '';
    var n = innerWidth < 768 ? 26 : 60; flakes = []; for (var i = 0; i < n; i++) flakes.push(mk(false));
    raf = requestAnimationFrame(frame);
  };
  var stopSnow = function () { if (raf) cancelAnimationFrame(raf); raf = 0; if (cv) { ctx.clearRect(0, 0, W, Hh); cv.style.display = 'none'; } };
  document.addEventListener('visibilitychange', function () { if (document.hidden) stopSnow(); else startSnow(); });
  var sw = function () {
    if (RM || document.getElementById('phx-ny-sw')) return;
    var b = document.createElement('button'); b.type = 'button'; b.id = 'phx-ny-sw'; b.textContent = '❄'; b.title = 'Snow on / off';
    if (!snowOn) b.classList.add('off');
    b.addEventListener('click', function () { snowOn = !snowOn; try { localStorage.setItem('phxNySnow', snowOn ? '1' : '0'); } catch (e) {} b.classList.toggle('off', !snowOn); if (snowOn) startSnow(); else stopSnow(); });
    document.body.appendChild(b);
  };

  /* ---------- run ---------- */
  /* 14.12.2026: in the dark theme nothing at all is done — no checks, no extra elements (the dark site stays as light as before) */
  var all = function () { if (!DAY()) { hero(); return; } try { hero(); pages(); garland(); caps(); greet(); } catch (e) {} };
  var mode = function () { all(); if (DAY()) { startSnow(); tick(); } else stopSnow(); };
  var mt; try { new MutationObserver(function () { clearTimeout(mt); mt = setTimeout(mode, 120); }).observe(H, { attributes: true, attributeFilter: ['class'] }); } catch (e) {}
  var go = function () { all(); sw(); startSnow(); tick(); setInterval(tick, 1000); [600, 1500, 3000, 6000].forEach(function (ms) { setTimeout(all, ms); }); document.addEventListener('click', function () { if (DAY()) setTimeout(all, 500); }, true); };
  if (document.body) go(); else document.addEventListener('DOMContentLoaded', go);
})();
