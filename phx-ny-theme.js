/* PHOINEXES — New Year festive look. TEST MODE ONLY: loaded by phx-widget-test.js, never by the live loader.
   14.12.2026. Everything is decoration on top of the site: garland under the top bar, light snowfall (can be switched off),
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
  var css = [
    /* garland under the top bar */
    '.phx-ny-gar{position:absolute;left:0;right:0;top:100%;height:34px;pointer-events:none;z-index:60;background:' + SVG(bulbs) + ' repeat-x 0 0/160px 34px}',
    '.phx-ny-gar i{position:absolute;inset:0;background-repeat:repeat-x;background-size:160px 34px;opacity:0;will-change:opacity}',
    '.phx-ny-gar i.a{background-image:' + SVG(glowA) + ';animation:phxNyTw 2.4s ease-in-out infinite}',
    '.phx-ny-gar i.b{background-image:' + SVG(glowB) + ';animation:phxNyTw 2.4s ease-in-out 1.2s infinite}',
    '@keyframes phxNyTw{0%,100%{opacity:.15}50%{opacity:1}}',
    /* snow caps on blocks */
    '.phx-ny-cap{position:absolute;left:14px;right:14px;top:-5px;height:14px;pointer-events:none;z-index:6;background:' + CAP + ' center top/100% 100% no-repeat;filter:drop-shadow(0 2px 2px rgba(0,0,0,.35));border-radius:0 0 6px 6px}',
    /* buttons: warm gold glow + gold top edge */
    'html.phx-ny .themeBtn:not(.xs){box-shadow:0 0 0 1px rgba(255,205,110,.55) inset,0 6px 22px rgba(255,150,40,.35)!important}',
    /* greeting pill in the hero and the countdown next to the clock */
    '.phx-ny-hi{position:absolute;left:28px;top:46px;z-index:5;display:inline-flex;align-items:center;gap:8px;margin:0;padding:6px 14px 6px 10px;border-radius:999px;font-size:14px;font-weight:700;letter-spacing:.02em;color:#ffe6ad;background:linear-gradient(90deg,rgba(40,20,5,.85),rgba(60,25,0,.6));box-shadow:0 0 0 1px rgba(255,205,110,.45) inset,0 0 18px rgba(255,160,40,.25)}',
    '.phx-ny-hi b{font-size:16px}',
    '.phx-ny-cd{display:block;margin-top:4px;font-size:12px;font-weight:600;color:#ffd58a;letter-spacing:.03em;white-space:nowrap}',
    '.phx-ny-cd span{color:#fff;font-variant-numeric:tabular-nums}',
    /* snow canvas + switch */
    '#phx-ny-snow{position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:2147483000}',
    '#phx-ny-sw{position:fixed;right:200px;bottom:34px;z-index:2147483001;width:38px;height:38px;border-radius:50%;border:1px solid rgba(255,205,110,.55);background:rgba(20,12,6,.85);color:#ffe2a0;font-size:19px;line-height:36px;text-align:center;cursor:pointer;box-shadow:0 0 14px rgba(255,160,40,.3)}',
    '#phx-ny-sw.off{opacity:.55;filter:grayscale(1)}',
    '@media (max-width:767px){.phx-ny-hi{left:14px;top:40px;font-size:12px}#phx-ny-sw{right:auto;left:14px;bottom:74px;width:34px;height:34px;line-height:32px;font-size:17px}.phx-ny-gar{height:26px;background-size:120px 26px}.phx-ny-gar i{background-size:120px 26px}}',
    '@media (prefers-reduced-motion:reduce){.phx-ny-gar i{animation:none;opacity:.6}}'
  ].join('\n');
  var st = document.createElement('style'); st.id = 'phx-ny-css'; st.textContent = css; (document.head || H).appendChild(st);

  /* ---------- New Year hero picture ---------- */
  var hero = function () {
    var p = document.querySelector('.heroInner .phx-hero-pic, .heroInner picture'); if (!p || p.__phxNy) return; p.__phxNy = 1;
    [].forEach.call(p.querySelectorAll('source'), function (s) { s.srcset = /max-width/.test(s.media || '') ? BASE + 'hero-ny-m.webp' : BASE + 'hero-ny-1920.webp'; s.removeAttribute('sizes'); });
    var im = p.querySelector('img'); if (im) { im.removeAttribute('srcset'); im.src = BASE + 'hero-ny-1920.webp'; }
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
      if (el.__phxNyCap || el.closest('.heroInner, .siteHeader, .cabHeader') || el.offsetWidth < 160 || el.offsetHeight < 60) return;
      el.__phxNyCap = 1; if (!boxed(el)) return;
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
    var ms = NY - Date.now(), tx = T();
    [].forEach.call(document.querySelectorAll('.datetimeContainer'), function (d) {
      var c = d.querySelector('.phx-ny-cd'); if (!c) { c = document.createElement('span'); c.className = 'phx-ny-cd'; d.appendChild(c); }
      if (ms <= 0) { c.textContent = tx[0]; return; }
      var s = Math.floor(ms / 1000), dd = Math.floor(s / 86400), hh = Math.floor(s % 86400 / 3600), mm = Math.floor(s % 3600 / 60), ss = s % 60;
      c.innerHTML = ''; c.appendChild(document.createTextNode(tx[1] + ' ')); var v = document.createElement('span'); v.textContent = dd + tx[2] + ' ' + pad(hh) + ':' + pad(mm) + ':' + pad(ss); c.appendChild(v);
    });
    var g = document.querySelector('.phx-ny-hi span'); if (g && g.textContent !== tx[0]) g.textContent = tx[0];
  };

  /* ---------- snowfall (switchable, remembered in this browser) ---------- */
  var snowOn = true; try { snowOn = localStorage.getItem('phxNySnow') !== '0'; } catch (e) {}
  var cv, ctx, flakes = [], raf = 0, last = 0, W = 0, Hh = 0;
  var size = function () { if (!cv) return; W = cv.width = innerWidth; Hh = cv.height = innerHeight; };
  var mk = function (top) { return { x: Math.random() * W, y: top ? -10 : Math.random() * Hh, r: 0.8 + Math.random() * 2.2, v: 0.35 + Math.random() * 0.9, w: Math.random() * 6.28, a: 0.35 + Math.random() * 0.5 }; };
  var frame = function (now) {
    raf = requestAnimationFrame(frame);
    if (now - last < 33) return; last = now;
    ctx.clearRect(0, 0, W, Hh); ctx.fillStyle = '#fff';
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i]; f.y += f.v; f.w += 0.02; f.x += Math.sin(f.w) * 0.35;
      if (f.y > Hh + 6) { flakes[i] = mk(true); continue; }
      ctx.globalAlpha = f.a; ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fill();
    }
    ctx.globalAlpha = 1;
  };
  var startSnow = function () {
    if (RM || !snowOn || raf) return;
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
  var all = function () { try { hero(); garland(); caps(); greet(); } catch (e) {} };
  var go = function () { all(); sw(); startSnow(); tick(); setInterval(tick, 1000); [600, 1500, 3000, 6000].forEach(function (ms) { setTimeout(all, ms); }); document.addEventListener('click', function () { setTimeout(all, 500); }, true); };
  if (document.body) go(); else document.addEventListener('DOMContentLoaded', go);
})();
