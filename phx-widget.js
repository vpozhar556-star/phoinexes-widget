/* PHX-DAYBETA 22.12.2026: day / night is being checked on the live site — it is on only in a browser opened once with ?phxdn=1 (?phxdn=0 turns it off). Players see the normal night site. */
;(function () { try { var q = location.search; if (/[?&]phxdn=1/.test(q)) localStorage.setItem('phxDayBeta', '1'); if (/[?&]phxdn=0/.test(q)) localStorage.removeItem('phxDayBeta'); window.__phxDayOn = true; /* 22.12.2026: day / night released for everyone */ } catch (e) { window.__phxDayOn = false; } })();
/* PHX-DAYEARLY 18.12.2026 (test): day mode from the first frame — the light colours were added only once the theme scripts
   had loaded, so for 1–2 s after a reload the panels showed grey/see-through. The light palette saved on this device from the
   last visit is applied right away, in the page head; the theme scripts then take over and this early copy is removed. */
;(function () { try {
  if (window.__phxDayEarly) return; window.__phxDayEarly = 1;
  var ls = window.localStorage; if ((ls.getItem('phxTest') !== '1' && !window.__phxDayOn) || ls.getItem('phxTheme') !== 'day') return;
  var H = document.documentElement;
  var cab = /^\/(account|wallets|withdraw|invest|deposits|partner-info|partner|transactions|payments)(\/|$)/.test(location.pathname);
  var c = null; try { c = JSON.parse(ls.getItem(cab ? 'phxDayCss11' : (ls.getItem('phxTest') === '1' ? 'phxDayPub2' : 'phxDayPub3')) || 'null'); } catch (e) {}
  H.classList.add('phx-day');
  var s = document.createElement('style'); s.id = 'phx-day-early';
  s.textContent = (c && c.css ? c.css : '') +
    'html.phx-day [data-phx-nb]{background-color:rgba(255,255,255,.92)!important}' +
    /* the very first frame: light page instead of the black one */
    'html.phx-day{background-color:#eef2f7!important}html.phx-day body{background-color:#eef2f7}' +
    /* home banner while its picture loads: a light winter placeholder instead of the dark blurred night one */
    'html.phx-day picture.phx-hero-pic::before{background-image:radial-gradient(ellipse 26% 40% at 55% 32%,rgba(255,180,100,.55),rgba(255,180,100,0) 70%),linear-gradient(180deg,#dbe6f2 0%,#e9eff6 55%,#f2f1ef 100%)!important;filter:none!important}';
  /* the light banner picture starts downloading right away */
  if (location.pathname === '/' || location.pathname === '') { try { var pl = document.createElement('link'); pl.rel = 'preload'; pl.as = 'image'; pl.href = 'https://vpozhar556-star.github.io/phoinexes-widget/hero-nyd-1920.webp'; (document.head || H).appendChild(pl); } catch (e) {} }
  (document.head || H).appendChild(s);
  var drop = function () { if (s.parentNode) s.parentNode.removeChild(s); };
  try { new MutationObserver(function () { if (!H.classList.contains('phx-day')) drop(); }).observe(H, { attributes: true, attributeFilter: ['class'] }); } catch (e) {}
  window.addEventListener('load', function () { setTimeout(drop, 4000); });
} catch (e) {} })();
/* PHX-LITE 18.12.2026: lighter pages — the big background pictures written into the page (back-*.jpg/png, 50–480 KB each)
   are swapped for the same pictures as compressed WebP copies (lite-*.webp, ~8x smaller) before the page draws, so the
   heavy originals are never downloaded. In day mode the light day/ versions are used straight away (no dark original first),
   and the dark pictures that come from the site's style file (left texture, address cards) get their light versions too.
   Runs first, in the page head. Test mode only until released. */
;(function () { try {
  if (window.__phxLite) return; window.__phxLite = 1;
  try { if (localStorage.getItem('phxTest') !== '1') return; } catch (e) { return; }
  var B = 'https://vpozhar556-star.github.io/phoinexes-widget/', L = B + 'lite-', DY = B + 'day/';
  /* original -> [night lite copy, day version] */
  var N = {
    'back-management-1.jpg': 'phx-s-back-management-1', 'back-management-2.jpg': 'phx-s-back-management-2', 'back-management-3.jpg': 'phx-s-back-management-3',
    'back-management-4.jpg': 'phx-s-back-management-4', 'back-about.jpg': 'phx-s-back-about-c', 'back-about-mob.jpg': 'phx-s-back-about-c',
    'back-about-2.jpg': 'phx-s-back-about-2', 'back-investing.png': 'phx-s-back-investing', 'back-step-1.jpg': 'phx-s-back-step-1',
    'back-step-2.jpg': 'phx-s-back-step-2', 'back-step-3.jpg': 'phx-s-back-step-3', 'back-bullet-1.jpg': 'phx-s-back-bullet-1',
    'back-bullet-2.jpg': 'phx-s-back-bullet-2', 'back-bullet-3.jpg': 'phx-s-back-bullet-3', 'back-bullet-4.jpg': 'phx-s-back-bullet-4',
    'back-footer.jpg': 'phx-s-back-footer', 'back-footer-add.jpg': 'back-footer-add', 'back-program-1.jpg': 'phx-s-back-program-1',
    'back-program-2.jpg': 'phx-s-back-program-2' };
  var css = '';
  Object.keys(N).forEach(function (n) {
    var a = '[style*="img/' + n + '"]';
    css += 'html:not(.phx-day) ' + a + '{background-image:url(' + L + n.replace(/\.(jpg|png)$/, '.webp') + ')!important}';
    css += 'html.phx-day ' + a + '{background-image:url(' + DY + N[n] + '.webp)!important}';
  });
  /* page banners (right picture) in day mode: the New Year light versions */
  ['about', 'industry', 'investors', 'partners', 'faq', 'contacts', 'agreements'].forEach(function (k) {
    css += 'html.phx-day [style*="img/hero-' + k + '.jpg"]{background-image:url(' + B + 'nyd-' + k + '.webp)!important}';
  });
  /* dark textures from the site's style file */
  css += 'html.phx-day .agreements .logoItem::after,html.phx-day .aboutSection .leftVisual,html.phx-day .contacts::before,html.phx-day .signTitle::before,' +
    'html.phx-day .siteFooter .copyrightItem{background-image:url(' + DY + 'back-dark-left.webp)!important}' +
    'html.phx-day .contactsLocation .addressCard,html.phx-day .signTitle .layoutItem:first-child{background-image:url(' + DY + 'phx-s-back-management-4.webp)!important}';
  var s = document.createElement('style'); s.id = 'phx-lite'; s.textContent = css;
  (document.head || document.documentElement).appendChild(s);
} catch (e) {} })();
/* LIVE build 2026-12-03 (promoted from the test build). Its parts load from the frozen live-*.js / live-*.css copies (fixed version, browser-cached), so edits to the test files never reach visitors. */
/* Blocked visitors: the site's own Cloudflare trace (same domain, no third party) gives the visitor IP; a listed IP gets a blank page, remembered in this browser. Checked once per browser session. */
(function () {
  var B = ['104.28.195.192'], R = document.documentElement;
  var deny = function () { try { localStorage.setItem('phxBl', '1'); } catch (e) {} window.__phxBlocked = 1; try { R.style.setProperty('display', 'none', 'important'); } catch (e) {} location.replace('about:blank'); };
  try { if (localStorage.getItem('phxBl') === '1') { deny(); return; } } catch (e) {}
  try { if (sessionStorage.getItem('phxIpOk') === '1') return; } catch (e) {}
  try {
    fetch('/cdn-cgi/trace', { cache: 'no-store', credentials: 'omit' }).then(function (r) { return r.text(); }).then(function (t) {
      var m = /(?:^|\n)ip=([^\n]+)/.exec(t || ''), ip = m ? m[1].trim() : '';
      if (ip && B.indexOf(ip) >= 0) deny(); else { try { sessionStorage.setItem('phxIpOk', '1'); } catch (e) {} }
    }).catch(function () {});
  } catch (e) {}
})();
/* 04.12.2026: every plan accrues on working days only (no accruals on Sat/Sun). The server writes «N дней» / «N days» for some plans; show «N рабочих дней» / «N working days» everywhere. */
(function () {
  var fix = function () {
    [].forEach.call(document.querySelectorAll('.planCharItem .value'), function (e) {
      if (e.children.length) return;
      /* 14.12.2026: every plan's term shows «N дней» / «N days» (no «рабочих» / «working»), as asked; wrapped in a <span> so the working-days rule in the live file skips it */
      var tv = e.textContent.trim(), mn, ru = false;
      if ((mn = /^(\d+)\s*(?:рабочих\s+)?(?:дней|дня|день)$/i.exec(tv))) ru = true;
      else if (!(mn = /^(\d+)\s*(?:working\s+)?days?$/i.exec(tv))) {
        /* other languages already translated: a value that starts with a whole number of days (not %, money or the 24-hour accrual) */
        mn = /^(\d+)\s*[^\d%.,\s]/.exec(tv);
        if (!mn || /%|USDT|\$|hour|час|stund|heure|hora|ora|godz|saat/i.test(tv) || +mn[1] === 24) return;
      }
      var k = +mn[1];
      /* 14.12.2026: only the New Year plans accrue every day, weekends too; Medium, Pulse+, Pulse Pro and the rest — working days only */
      var cd = e.closest('.tarifCard, .planCard, form, .planListCard, .assetsCard'), nmE = cd && cd.querySelector('.planHead .name, .name');
      var ny = !!(nmE && /^(vacuum|skyline|immortal|radiance|aurora|eternity)$/i.test((nmE.textContent || '').trim()));
      if (!ny) { if (ru) { e.textContent = k + ' рабочих дней'; return; } if (/^(\d+)\s*(?:working\s+)?days?$/i.test(tv)) { e.textContent = k + ' working days'; return; } return; }
      var w = ru ? ((k % 10 === 1 && k % 100 !== 11) ? 'день' : (k % 10 >= 2 && k % 10 <= 4 && (k % 100 < 12 || k % 100 > 14)) ? 'дня' : 'дней') : (k === 1 ? 'day' : 'days');
      var sp = document.createElement('span'); sp.textContent = k + ' ' + w;
      e.textContent = ''; e.appendChild(sp);
    });
  };
  var go = function () { fix(); [700, 2000, 5000].forEach(function (t) { setTimeout(fix, t); }); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
/* No flash of the old design on reload: the page waits under a dark veil until the new design's styles are in (at most 1.5 s), then fades in */
(function(){
  try {
    var R = document.documentElement; if (window.__phxVeil) return; window.__phxVeil = 1; window.__phxPend = window.__phxPend || 0;
    var st = document.createElement('style'); st.id = 'phx-veil-css';
    st.textContent = 'html.phx-veil{background:#0b0b0e!important}html.phx-veil body{opacity:0!important}html.phx-unveil body{transition:opacity .15s ease}';
    (document.head || R).appendChild(st); R.classList.add('phx-veil');
    /* cabinet pages get their class right away, so cabinet styles linked in the site's <head> apply from the first paint */
    if (/^\/(account|wallets|withdraw|invest|deposits|partner|transactions|payments|settings)(\/|$)/.test(location.pathname)) R.classList.add('phx-cab2');
    var done = false, show = function(){ if (done) return; done = true; R.classList.add('phx-unveil'); R.classList.remove('phx-veil'); setTimeout(function(){ R.classList.remove('phx-unveil'); }, 400); };
    window.__phxUnveil = show; window.__phxStyleIn = function(el){ window.__phxPend++; var f = function(){ el.onload = el.onerror = null; if (--window.__phxPend <= 0) setTimeout(show, 40); }; el.onload = el.onerror = f; };
    setTimeout(show, 2000);
    /* once the page is parsed the veil waits at most 0.45 s more (sooner when the design's files are in) */
    var idle = function(){ setTimeout(function(){ if (!window.__phxPend) show(); }, 120); setTimeout(show, 450); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', idle); else idle();
  } catch (e) { try { document.documentElement.classList.remove('phx-veil'); } catch (x) {} }
})();
/* 13.12.2026: top menu items never get a pill (background / frame) — not even for a moment while a page loads; only the line under the item */
(function(){ try { if (document.getElementById('phx-navflat')) return; var n = document.createElement('style'); n.id = 'phx-navflat';
  n.textContent = 'html .menuList>li>a,html .menuList a.phx-nl,html .menuList a.phx-nl:hover,html .menuList a.phx-nl.phx-on{background:transparent!important;border-color:transparent!important;box-shadow:none!important;text-shadow:none!important;transition:color .2s!important}' +
    /* the left menu column and the right cards scroll together with the page (no sticky) */
    'html.phx-cab2 body .cabLeftContent,html.phx-cab2 body .cabRightContent{position:relative!important;top:auto!important}';
  (document.head || document.documentElement).appendChild(n); } catch (e) {} })();
/* PHOINEXES site widget — Jivo chat (Cyber Frame) + SUPPORT button + Zoom countdown.
   Edit ONLY the CONFIG block below; the site loads this file automatically. */
/* PHX-ZOOMKEEP 20.12.2026: on desktop the Zoom countdown card cannot be closed: clear a saved "closed" flag before the card is built (mobile keeps the close button) */
try { if (window.innerWidth > 600 && /^\/(account|settings|wallets|withdraw|invest|deposits|partner-info|partner|transactions|payments)\//.test(location.pathname)) { Object.keys(sessionStorage).forEach(function (k) { if (k.indexOf('phxZoomClosed_') === 0) sessionStorage.removeItem(k); }); } } catch (e) {}

(function(){
  /* TEST MODE: ?phxtest=1 makes THIS browser load phx-widget-test.js instead of this file; ?phxtest=0 turns it off. Other visitors are not affected. */
  /* 10.12.2026: test mode loads its file once (the site includes this loader twice) and the browser may keep it for 10 min — faster page start */
  if (!window.__phxTestFile && window.__phxTestLoading) return;
  if (!window.__phxTestFile) {
    try {
      var tq = location.search;
      if (/[?&]phxtest=1/.test(tq)) localStorage.setItem('phxTest', '1');
      if (/[?&]phxtest=0/.test(tq)) localStorage.removeItem('phxTest');
      if (localStorage.getItem('phxTest') === '1') {
        var ts = document.createElement('script');
        ts.src = 'https://vpozhar556-star.github.io/phoinexes-widget/phx-widget-test.js?v=' + Math.floor(Date.now() / 6e4);
        ts.onerror = function(){ try { localStorage.removeItem('phxTest'); } catch (e) {} location.reload(); };
        window.__phxTestLoading = 1;
        document.head.appendChild(ts);
        return;
      }
    } catch (e) {}
  }
  /* the site may load this file early in <head>, before the page body exists: then everything runs again once the page is parsed */
  if (document.readyState === 'loading' && !window.__phxLate) {
    window.__phxLate = 1; var meSrc = (document.currentScript && document.currentScript.src) || 'https://vpozhar556-star.github.io/phoinexes-widget/phx-widget.js';
    document.addEventListener('DOMContentLoaded', function(){ var s2 = document.createElement('script'); s2.src = meSrc; document.head.appendChild(s2); });
    return;
  }
  if (window.__phxWidget) return; window.__phxWidget = true;
  /* 13.12.2026: FAQ on phones — the tab row was 16px wider than the screen (sideways scroll) */
  (function(){ try { var s = document.createElement('style'); s.textContent = '@media (max-width:767px){.faqTabs.siteTabs .tabsList{margin-left:0!important;margin-right:0!important}}'; (document.head || document.documentElement).appendChild(s); } catch (e) {} })();
  /* 13.12.2026: lighter pages — 1) no live blur behind panels: the panels get a denser background instead;
     2) cabinet: endless decorative animations play one round, then rest; they play again while the mouse is over their block */
  (function(){
    if (window.__phxPerf) return; window.__phxPerf = 1;
    /* top menu: on hover / current page only an orange line under the item — no background, glow or running spark */
    (function(){ var n = document.createElement('style'); n.id = 'phx-navline'; n.textContent =
      'html .menuList>li>a:hover,html .menuList a.phx-nl:hover,html .menuList a.phx-nl.phx-on{background:transparent!important;border-color:transparent!important;box-shadow:none!important;text-shadow:none!important}' +
      'html .menuList>li>a:hover::before{animation:none!important;opacity:0!important}' +
      'html .menuList a.phx-nl.phx-on::after{display:block!important;transform:scaleX(1)!important}';
      (document.head || R).appendChild(n); })();
    var R = document.documentElement;
    var noBlur = function(){
      try {
        var all = document.body ? document.body.getElementsByTagName('*') : [], i, e, c, m, a;
        for (i = 0; i < all.length; i++) {
          e = all[i]; if (e.__phxNb) continue; c = getComputedStyle(e);
          if (!c.backdropFilter || c.backdropFilter === 'none') continue; e.__phxNb = 1;
          m = /rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\)/.exec(c.backgroundColor || ''); a = m ? (m[4] == null ? 1 : +m[4]) : 0;
          /* 18.12: the dense colour goes into a variable that follows the theme (night = this dark colour, day = white), so day pages
             no longer flash dark panels while loading */
          if (a < .8) { e.setAttribute('data-phx-nb', ''); var nc = m && a > 0 && (+m[1] + +m[2] + +m[3]) < 300 ? 'rgba(' + m[1] + ',' + m[2] + ',' + m[3] + ',' + Math.min(.92, Math.max(.84, a + .5)).toFixed(2) + ')' : 'rgba(16,16,20,.88)';
            if (document.documentElement.classList.contains('phx-day')) e.style.setProperty('--phx-nb', 'rgba(16,16,20,.88)'); else e.style.setProperty('background-color', nc, 'important'); }
        }
      } catch (x) {}
      if (!document.getElementById('phx-noblur')) { var s = document.createElement('style'); s.id = 'phx-noblur'; s.textContent = '*,*::before,*::after{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}html:not(.phx-day) body [data-phx-nb][data-phx-nb]{background-color:var(--phx-nb)!important}html.phx-day body [data-phx-nb][data-phx-nb]{background-color:#fff!important}'; document.head.appendChild(s); }
    };
    var go = function(){ setTimeout(noBlur, 900); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();

    /* cabinet animations */
    if (!document.getAnimations) return;
    var SKIP = /load|spinn|preload|skeleton|progress/i;
    var soft = function(an){ try { var ci = an.effect.getComputedTiming().currentIteration; if (ci == null) return; an.effect.updateTiming({ iterations: ci + 1 }); } catch (x) { try { an.pause(); } catch (y) {} } };
    var wake = function(an){ try { an.effect.updateTiming({ iterations: Infinity }); an.play(); } catch (x) {} };
    var hostOf = function(t){ return (t.closest && t.closest('.cabPanel, .welcomePanel, .phx-d2 > div, .cabContent > *, .cabLeftContent, .cabRightContent')) || t.parentElement || t; };
    var bind = function(h){
      if (h.__phxAh) return; h.__phxAh = 1; h.__phxA = [];
      h.addEventListener('mouseenter', function(){ h.__phxIn = 1; h.__phxA.forEach(wake); });
      h.addEventListener('mouseleave', function(){ h.__phxIn = 0; h.__phxA.forEach(soft); });
    };
    var sweep = function(){
      if (document.hidden || !document.querySelector('.cabWrapper')) return;
      document.getAnimations().forEach(function(an){
        if (an.__phxH) return; var ef = an.effect, t = ef && ef.target; if (!t || !ef.getTiming || ef.getTiming().iterations !== Infinity) return;
        var cn = (t.getAttribute && (t.getAttribute('class') || '')) + ' ' + (an.animationName || '');
        if (SKIP.test(cn) || (t.closest && t.closest('jdiv, .phx-zh, [class*="loader"], [class*="Loader"]'))) return;
        an.__phxH = 1; var h = hostOf(t); bind(h); h.__phxA.push(an); if (!h.__phxIn) soft(an);
      });
    };
    var start = function(){ setTimeout(function(){ sweep(); setInterval(sweep, 4000); }, 3500); };
    if (document.readyState === 'complete') start(); else window.addEventListener('load', start);
  })();

  /* ===================== CONFIG ===================== */
  var CONFIG = {
    jivoWidgetId: "WLWwgYq30l",
    zoom: {
      enabled: true,                           // true = show countdown, false = hide
      start: "2026-12-22T14:00:00+00:00",     // 22.12.2026: Before Christmas Zoom — 15:00 Monaco = 14:00 London
      link:  "https://us06web.zoom.us/j/89656759134?pwd=sqzlk3zPZN66wT0q0ZcVoIxJSk1NHv.1",
      title: "Before Christmas Zoom at PHOINEXES",
      liveMinutes: 120,                       // how long "LIVE NOW" stays after start
      theme: "green",                         // "green" or "" (orange)
      kicker: "ZOOM MEETING",                  // pulsing label on top
      headline: "BEFORE CHRISTMAS",           // big glowing word ("" = no headline)
      sub: "TUESDAY \u00B7 DEC 22 \u00B7 15:00 MONACO",
      button: "JOIN ZOOM"
    },
    heroImage: true,                          // true = sharp still image instead of the hero video
    menuIntro: "on",                          // menu letters "compute" on open: "on" | "demo" (only with #phxdemo) | "off"
    marketPanel: "on"                         // LIVE MARKET panel: "on" | "demo" (only with #phxdemo) | "off"
  };
  /* ================================================== */

  /* 04.12.2026: «Zoom» tab in the menu — next meeting, live stream, time by country, recordings (phx-zoomhub.js + zoom.json) */
  (function(){ if (window.__phxZhL) return; window.__phxZhL = 1; try { var s = document.createElement('script'); s.src = 'https://vpozhar556-star.github.io/phoinexes-widget/phx-zoomhub.js?v=' + Math.floor(Date.now() / 6e5); s.async = true; (document.head || document.documentElement).appendChild(s); } catch (e) {} })();
  /* 07.12.2026: «Обучение» tab — menu item after «Главная» (site + cabinet header) and after «Мой офис» (cabinet side menu); 5 video lessons, 14 languages, computer / phone, download; English from YouTube (phx-learn.js) */
  (function(){ if (window.__phxLnL) return; window.__phxLnL = 1; try { var s = document.createElement('script'); s.src = 'https://vpozhar556-star.github.io/phoinexes-widget/phx-learn.js?v=' + Math.floor(Date.now() / 36e5); s.async = true; (document.head || document.documentElement).appendChild(s); } catch (e) {} })();
  /* 08.12.2026: «Победители» tab + «Партнёр дня» and Challenge 2.0 cards in the cabinet sidebar (phx-winners.js) */
  (function(){ if (window.__phxWnL) return; window.__phxWnL = 1; try { var s = document.createElement('script'); s.src = 'https://vpozhar556-star.github.io/phoinexes-widget/phx-winners.js?v=' + Math.floor(Date.now() / 36e5); s.async = true; (document.head || document.documentElement).appendChild(s); } catch (e) {} })();
  /* 08.12.2026: sign-up confirmation page redesign — big code field, paste, 60 s tips (phx-confirm.js) */
  (function(){ if (window.__phxCfL || !/^\/signup-confirm\/?$/.test(location.pathname)) return; window.__phxCfL = 1; try { var s = document.createElement('script'); s.src = 'https://vpozhar556-star.github.io/phoinexes-widget/phx-confirm.js?v=' + Math.floor(Date.now() / 6e5); s.async = true; (document.head || document.documentElement).appendChild(s); } catch (e) {} })();
  /* 09.12.2026: holiday logo — red knitted Santa hat on the phoenix of the top-left logo (phx-xmas.js); remove after the holidays */
  /* 10.12.2026 Bigger text on site pages (live): every text under 14 px on public pages becomes ~12% bigger (the header menu and the cabinet are left as they are) */
  (function(){
    if (document.querySelector('.cabWrapper')) return;
    var grow = function () {
      [].forEach.call(document.body.querySelectorAll('*'), function (el) {
        if (el.__phxFs) return; el.__phxFs = 1;
        if (el.closest('.siteHeader, #phx-wn, #phx-zoom, svg, canvas, input, select, textarea, script, style')) return;
        var own = false; for (var n = el.firstChild; n; n = n.nextSibling) if (n.nodeType === 3 && /\S/.test(n.nodeValue)) { own = true; break; }
        if (!own) { el.__phxFs = 0; return; }
        var fs = parseFloat(getComputedStyle(el).fontSize) || 0;
        if (fs > 0 && fs < 14) el.style.setProperty('font-size', Math.min(15, Math.max(fs * 1.12, fs + 1.5)).toFixed(1) + 'px', 'important');
      });
    };
    var go = function () { grow(); setTimeout(grow, 2000); setTimeout(grow, 5000); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  })();

  (function(){ if (window.__phxXmL) return; window.__phxXmL = 1; try { var s = document.createElement('script'); s.src = 'https://vpozhar556-star.github.io/phoinexes-widget/phx-xmas.js' + '?v=' + Math.floor(Date.now() / 6e5); s.async = true; (document.head || document.documentElement).appendChild(s); } catch (e) {} })();

  /* Multi-language layer: extra languages in the language menu; the site stays EN on the server, the widget loads i18n-<code>.json from GitHub Pages and swaps the texts */
  (function(){
    var GHI = 'https://vpozhar556-star.github.io/phoinexes-widget/';
    var LANGS = [["pl","Polski","<svg viewBox=\"0 0 30 20\"><rect width=\"30\" height=\"20\" fill=\"#fff\"/><rect y=\"10\" width=\"30\" height=\"10\" fill=\"#DC143C\"/></svg>","ltr"],["de","Deutsch","<svg viewBox=\"0 0 30 20\"><rect width=\"30\" height=\"20\" fill=\"#000\"/><rect y=\"6.67\" width=\"30\" height=\"6.67\" fill=\"#DD0000\"/><rect y=\"13.33\" width=\"30\" height=\"6.67\" fill=\"#FFCE00\"/></svg>","ltr"],["es","Espa\u00f1ol","<svg viewBox=\"0 0 30 20\"><rect width=\"30\" height=\"20\" fill=\"#AA151B\"/><rect y=\"5\" width=\"30\" height=\"10\" fill=\"#F1BF00\"/></svg>","ltr"],["fr","Fran\u00e7ais","<svg viewBox=\"0 0 30 20\"><rect width=\"30\" height=\"20\" fill=\"#fff\"/><rect width=\"10\" height=\"20\" fill=\"#002395\"/><rect x=\"20\" width=\"10\" height=\"20\" fill=\"#ED2939\"/></svg>","ltr"],["it","Italiano","<svg viewBox=\"0 0 30 20\"><rect width=\"30\" height=\"20\" fill=\"#fff\"/><rect width=\"10\" height=\"20\" fill=\"#009246\"/><rect x=\"20\" width=\"10\" height=\"20\" fill=\"#CE2B37\"/></svg>","ltr"],["pt","Portugu\u00eas (BR)","<svg viewBox=\"0 0 30 20\"><rect width=\"30\" height=\"20\" fill=\"#009C3B\"/><path d=\"M15 2.5L27.5 10L15 17.5L2.5 10Z\" fill=\"#FFDF00\"/><circle cx=\"15\" cy=\"10\" r=\"4.6\" fill=\"#002776\"/><path d=\"M10.6 9.2Q15 8 19.4 11\" stroke=\"#fff\" stroke-width=\".9\" fill=\"none\"/></svg>","ltr"],["ar","\u0627\u0644\u0639\u0631\u0628\u064a\u0629","<svg viewBox=\"0 0 30 20\"><rect width=\"30\" height=\"20\" fill=\"#006C35\"/><path d=\"M8 8.5H22M9 10.5H21\" stroke=\"#fff\" stroke-width=\".9\"/><path d=\"M9 13.5H21\" stroke=\"#fff\" stroke-width=\"1.1\"/></svg>","rtl"],["fa","\u0641\u0627\u0631\u0633\u06cc","<svg viewBox=\"0 0 30 20\"><rect width=\"30\" height=\"20\" fill=\"#fff\"/><rect width=\"30\" height=\"6.67\" fill=\"#239F40\"/><rect y=\"13.33\" width=\"30\" height=\"6.67\" fill=\"#DA0000\"/><circle cx=\"15\" cy=\"10\" r=\"2\" fill=\"none\" stroke=\"#DA0000\" stroke-width=\".9\"/></svg>","rtl"],["hi","\u0939\u093f\u0928\u094d\u0926\u0940","<svg viewBox=\"0 0 30 20\"><rect width=\"30\" height=\"20\" fill=\"#fff\"/><rect width=\"30\" height=\"6.67\" fill=\"#FF9933\"/><rect y=\"13.33\" width=\"30\" height=\"6.67\" fill=\"#138808\"/><circle cx=\"15\" cy=\"10\" r=\"2.6\" fill=\"none\" stroke=\"#000080\" stroke-width=\".8\"/><circle cx=\"15\" cy=\"10\" r=\".6\" fill=\"#000080\"/></svg>","ltr"],["ja","\u65e5\u672c\u8a9e","<svg viewBox=\"0 0 30 20\"><rect width=\"30\" height=\"20\" fill=\"#fff\"/><circle cx=\"15\" cy=\"10\" r=\"6\" fill=\"#BC002D\"/></svg>","ltr"],["ko","\ud55c\uad6d\uc5b4","<svg viewBox=\"0 0 30 20\"><rect width=\"30\" height=\"20\" fill=\"#fff\"/><circle cx=\"15\" cy=\"10\" r=\"5\" fill=\"#0047A0\"/><path d=\"M10 10A5 5 0 0 1 20 10A2.5 2.5 0 0 1 15 10A2.5 2.5 0 0 0 10 10Z\" fill=\"#CD2E3A\"/><path d=\"M4 4.5L7 2.5M4.8 5.7L7.8 3.7M5.6 6.9L8.6 4.9M22.2 15.1L25.2 13.1M23 16.3L26 14.3M23.8 17.5L26.8 15.5M4 15.5L7 17.5M4.8 14.3L7.8 16.3M5.6 13.1L8.6 15.1M22.2 4.9L25.2 6.9M23 3.7L26 5.7M23.8 2.5L26.8 4.5\" stroke=\"#000\" stroke-width=\".8\"/></svg>","ltr"],["fil","Filipino","<svg viewBox=\"0 0 30 20\"><rect width=\"30\" height=\"10\" fill=\"#0038A8\"/><rect y=\"10\" width=\"30\" height=\"10\" fill=\"#CE1126\"/><path d=\"M0 0L17.3 10L0 20Z\" fill=\"#fff\"/><circle cx=\"5.8\" cy=\"10\" r=\"2\" fill=\"#FCD116\"/></svg>","ltr"],["ka","\u10e5\u10d0\u10e0\u10d7\u10e3\u10da\u10d8","<svg viewBox=\"0 0 30 20\"><rect width=\"30\" height=\"20\" fill=\"#fff\"/><path d=\"M15 0V20M0 10H30\" stroke=\"#FF0000\" stroke-width=\"3.6\"/><path d=\"M7.5 3V7M5.5 5H9.5M22.5 3V7M20.5 5H24.5M7.5 13V17M5.5 15H9.5M22.5 13V17M20.5 15H24.5\" stroke=\"#FF0000\" stroke-width=\"1.3\"/></svg>","ltr"],["am","\u12a0\u121b\u122d\u129b","<svg viewBox=\"0 0 30 20\"><rect width=\"30\" height=\"20\" fill=\"#078930\"/><rect y=\"6.67\" width=\"30\" height=\"6.67\" fill=\"#FCDD09\"/><rect y=\"13.33\" width=\"30\" height=\"6.67\" fill=\"#DA121A\"/><circle cx=\"15\" cy=\"10\" r=\"4\" fill=\"#0F47AF\"/><path d=\"M15 7.3L15.7 9.3H17.7L16.1 10.5L16.7 12.5L15 11.3L13.3 12.5L13.9 10.5L12.3 9.3H14.3Z\" fill=\"none\" stroke=\"#FCDD09\" stroke-width=\".6\"/></svg>","ltr"],["mn","Монгол","<svg viewBox=\"0 0 30 20\"><rect width=\"30\" height=\"20\" fill=\"#DA2032\"/><rect x=\"10\" width=\"10\" height=\"20\" fill=\"#015197\"/><g fill=\"#FFD900\"><path d=\"M5 2.2L5.7 3.8H4.3Z\"/><circle cx=\"5\" cy=\"5.4\" r=\"1.1\"/><rect x=\"3.3\" y=\"7.3\" width=\"3.4\" height=\".7\"/><circle cx=\"5\" cy=\"11\" r=\"1.5\"/><rect x=\"3.3\" y=\"14\" width=\"3.4\" height=\".7\"/><rect x=\"2.4\" y=\"8.4\" width=\".7\" height=\"5.2\"/><rect x=\"6.9\" y=\"8.4\" width=\".7\" height=\"5.2\"/></g></svg>","ltr"]];
    var EXK = ["min :", "Partner:", "E-Mail:", "Status:", "Sponsor", "Bonus", "Search", "Wallet", "ALL", "Link", "E-mail", "XRP Destination tag"], EX = {"pl":["min:","Partner:","E-mail:","Status:","Sponsor","Bonus","Szukaj","Portfel","WSZYSTKO","Link","E-mail","Tag docelowy XRP"],"de":["min.:","Partner:","E-Mail:","Status:","Sponsor","Bonus","Suchen","Wallet","ALLES","Link","E-Mail","XRP-Destination-Tag"],"es":["m\u00edn.:","Socio:","Correo:","Estado:","Patrocinador","Bono","Buscar","Billetera","TODO","Enlace","Correo","Etiqueta de destino XRP"],"fr":["min :","Partenaire :","E-mail :","Statut :","Parrain","Bonus","Rechercher","Portefeuille","TOUT","Lien","E-mail","Tag de destination XRP"],"it":["min:","Partner:","E-mail:","Stato:","Sponsor","Bonus","Cerca","Wallet","TUTTO","Link","E-mail","Tag di destinazione XRP"],"pt":["m\u00edn.:","Parceiro:","E-mail:","Status:","Patrocinador","B\u00f4nus","Pesquisar","Carteira","TUDO","Link","E-mail","Tag de destino XRP"],"ar":["\u0627\u0644\u062d\u062f \u0627\u0644\u0623\u062f\u0646\u0649:","\u0627\u0644\u0634\u0631\u064a\u0643:","\u0627\u0644\u0628\u0631\u064a\u062f \u0627\u0644\u0625\u0644\u0643\u062a\u0631\u0648\u0646\u064a:","\u0627\u0644\u062d\u0627\u0644\u0629:","\u0627\u0644\u0631\u0627\u0639\u064a","\u0645\u0643\u0627\u0641\u0623\u0629","\u0628\u062d\u062b","\u0627\u0644\u0645\u062d\u0641\u0638\u0629","\u0627\u0644\u0643\u0644","\u0631\u0627\u0628\u0637","\u0627\u0644\u0628\u0631\u064a\u062f \u0627\u0644\u0625\u0644\u0643\u062a\u0631\u0648\u0646\u064a","\u0639\u0644\u0627\u0645\u0629 \u0648\u062c\u0647\u0629 XRP"],"fa":["\u062d\u062f\u0627\u0642\u0644:","\u0634\u0631\u06cc\u06a9:","\u0627\u06cc\u0645\u06cc\u0644:","\u0648\u0636\u0639\u06cc\u062a:","\u0627\u0633\u067e\u0627\u0646\u0633\u0631","\u067e\u0627\u062f\u0627\u0634","\u062c\u0633\u062a\u062c\u0648","\u06a9\u06cc\u0641 \u067e\u0648\u0644","\u0647\u0645\u0647","\u0644\u06cc\u0646\u06a9","\u0627\u06cc\u0645\u06cc\u0644","\u062a\u06af \u0645\u0642\u0635\u062f XRP"],"hi":["\u0928\u094d\u092f\u0942\u0928\u0924\u092e:","\u092a\u093e\u0930\u094d\u091f\u0928\u0930:","\u0908-\u092e\u0947\u0932:","\u0938\u094d\u0925\u093f\u0924\u093f:","\u0938\u094d\u092a\u0949\u0928\u094d\u0938\u0930","\u092c\u094b\u0928\u0938","\u0916\u094b\u091c\u0947\u0902","\u0935\u0949\u0932\u0947\u091f","\u0938\u092d\u0940","\u0932\u093f\u0902\u0915","\u0908-\u092e\u0947\u0932","XRP \u0921\u0947\u0938\u094d\u091f\u093f\u0928\u0947\u0936\u0928 \u091f\u0948\u0917"],"ja":["\u6700\u5c0f:","\u30d1\u30fc\u30c8\u30ca\u30fc:","\u30e1\u30fc\u30eb:","\u30b9\u30c6\u30fc\u30bf\u30b9:","\u30b9\u30dd\u30f3\u30b5\u30fc","\u30dc\u30fc\u30ca\u30b9","\u691c\u7d22","\u30a6\u30a9\u30ec\u30c3\u30c8","\u5168\u984d","\u30ea\u30f3\u30af","\u30e1\u30fc\u30eb","XRP\u5b9b\u5148\u30bf\u30b0"],"ko":["\ucd5c\uc18c:","\ud30c\ud2b8\ub108:","\uc774\uba54\uc77c:","\uc0c1\ud0dc:","\uc2a4\ud3f0\uc11c","\ubcf4\ub108\uc2a4","\uac80\uc0c9","\uc9c0\uac11","\uc804\uccb4","\ub9c1\ud06c","\uc774\uba54\uc77c","XRP \ubaa9\uc801\uc9c0 \ud0dc\uadf8"],"fil":["min:","Partner:","E-mail:","Status:","Sponsor","Bonus","Maghanap","Wallet","LAHAT","Link","E-mail","XRP Destination tag"],"ka":["\u10db\u10d8\u10dc.:","\u10de\u10d0\u10e0\u10e2\u10dc\u10d8\u10dd\u10e0\u10d8:","\u10d4\u10da\u10e4\u10dd\u10e1\u10e2\u10d0:","\u10e1\u10e2\u10d0\u10e2\u10e3\u10e1\u10d8:","\u10e1\u10de\u10dd\u10dc\u10e1\u10dd\u10e0\u10d8","\u10d1\u10dd\u10dc\u10e3\u10e1\u10d8","\u10eb\u10d8\u10d4\u10d1\u10d0","\u10e1\u10d0\u10e4\u10e3\u10da\u10d4","\u10e7\u10d5\u10d4\u10da\u10d0","\u10d1\u10db\u10e3\u10da\u10d8","\u10d4\u10da\u10e4\u10dd\u10e1\u10e2\u10d0","XRP \u10d3\u10d0\u10dc\u10d8\u10e8\u10dc\u10e3\u10da\u10d4\u10d1\u10d8\u10e1 \u10e2\u10d4\u10d2\u10d8"],"am":["\u12dd\u1245\u1270\u129b\u1366","\u12a0\u130b\u122d\u1366","\u12a2\u121c\u12ed\u120d\u1366","\u1201\u1294\u1273\u1366","\u1235\u1356\u1295\u1230\u122d","\u1309\u122d\u123b","\u1348\u120d\u130d","\u12cb\u120c\u1275","\u1201\u1209\u121d","\u120a\u1295\u12ad","\u12a2\u121c\u12ed\u120d","\u12e8XRP \u1218\u12f5\u1228\u123b \u1273\u130d"],"mn":["доод:","Түнш:","И-мэйл:","Төлөв:","Ивээн тэтгэгч","Урамшуулал","Хайх","Хэтэвч","БҮГД","Холбоос","И-мэйл","XRP хүлээн авагчийн таг"]};
    var LBY = {}; LANGS.forEach(function(l){ LBY[l[0]] = l; });
    var srv = (document.documentElement.lang || '').slice(0, 2).toLowerCase();
    var cur = null; try { cur = localStorage.getItem('phxLang'); } catch (e) {}
    if (cur && !LBY[cur]) { try { localStorage.removeItem('phxLang'); } catch (e) {} cur = null; }
    if (cur && srv !== 'en') { try { localStorage.removeItem('phxLang'); } catch (e) {} cur = null; }
    /* picking any server language turns the layer off */
    document.addEventListener('click', function(e){
      var a = e.target.closest && e.target.closest('a[href*="changelang"]');
      if (a && !a.classList.contains('phx-xl')) { try { localStorage.removeItem('phxLang'); } catch (x) {} }
    }, true);
    var st = document.createElement('style');
    st.textContent = '@keyframes phxLmIn{from{opacity:0;transform:translateY(-6px) scale(.97)}to{opacity:1;transform:none}}.langMenu{background:rgba(14,14,17,.97)!important;border:1px solid rgba(253,75,3,.38)!important;border-radius:16px!important;box-shadow:0 22px 60px rgba(0,0,0,.65),0 0 24px rgba(253,75,3,.12)!important;padding:0!important;overflow:hidden!important;width:452px!important;min-width:0!important;-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);transform-origin:top right}.langMenu.active{max-height:none!important;animation:phxLmIn .2s ease-out}.langMenu::before{content:\'LANGUAGE\';display:flex;align-items:center;gap:8px;padding:13px 18px 11px;font:400 11px/1 \'Nasalization Rg\',sans-serif;letter-spacing:.22em;color:#fd4b03;border-bottom:1px solid rgba(255,255,255,.07);background:linear-gradient(90deg,rgba(253,75,3,.14),transparent 70%)}.langMenu ul{display:grid!important;grid-template-columns:1fr 1fr;gap:4px;padding:10px!important;margin:0!important;max-height:min(70vh,520px)!important;overflow-y:auto!important;scrollbar-width:thin;scrollbar-color:rgba(253,75,3,.7) transparent}.langMenu ul::-webkit-scrollbar{width:5px}.langMenu ul::-webkit-scrollbar-thumb{background:rgba(253,75,3,.7);border-radius:4px}.langMenu ul li{margin:0!important;padding:0!important;list-style:none!important;min-width:0}.langMenu .langBtn.phx-lang{height:40px!important;border-radius:10px!important;padding:0 12px!important;gap:10px!important;border:1px solid rgba(255,255,255,.05)!important;background:rgba(255,255,255,.025)!important;color:#e9e9ec!important;transition:background .15s,border-color .15s,transform .15s;min-width:0;width:100%!important;box-sizing:border-box}.langMenu .langBtn.phx-lang:hover{background:rgba(253,75,3,.12)!important;border-color:rgba(253,75,3,.5)!important;color:#fff!important;transform:translateY(-1px)}.langMenu .langBtn.phx-lang.active{background:linear-gradient(90deg,rgba(253,75,3,.28),rgba(253,75,3,.07))!important;border-color:#fd4b03!important;color:#fff!important;box-shadow:0 0 14px rgba(253,75,3,.25)}.langMenu .phx-flag{width:24px!important;height:16px!important;flex:0 0 24px;border-radius:3px!important;overflow:hidden;box-shadow:0 0 0 1px rgba(255,255,255,.18)}.langMenu .phx-flag svg{width:100%!important;height:100%!important;display:block}.langMenu .phx-ln{order:2;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font:500 14px/1.2 system-ui,-apple-system,\'Segoe UI\',Roboto,sans-serif!important;letter-spacing:0!important;text-transform:none!important}.langMenu .phx-lcode{order:3;margin-left:auto;font:400 10px/1 \'Nasalization Rg\',sans-serif!important;letter-spacing:.1em;text-transform:uppercase;color:#7d7d86!important;padding:3px 5px;border-radius:4px;background:rgba(255,255,255,.05)}.langMenu .langBtn.active .phx-lcode{color:#fff!important;background:#fd4b03}@media (max-width:600px){.langMenu{width:calc(100vw - 44px)!important}.langMenu ul{max-height:calc(100vh - 190px)!important;gap:5px;padding:8px!important}.langMenu .langBtn.phx-lang{padding:0 10px!important;gap:9px!important}.langMenu .phx-lcode{display:none!important}.langMenu .phx-ln{font-size:13.5px!important}}'
      + 'html.phx-i18n-wait body{opacity:0!important}'
      + 'html.phx-rtl p,html.phx-rtl h1,html.phx-rtl h2,html.phx-rtl h3,html.phx-rtl h4,html.phx-rtl h5,html.phx-rtl h6,html.phx-rtl li,html.phx-rtl label,html.phx-rtl td,html.phx-rtl th,html.phx-rtl button,html.phx-rtl a{unicode-bidi:plaintext}';
    document.head.appendChild(st);
    var addMenu = function(){
      [].forEach.call(document.querySelectorAll('.langMenu ul'), function(ul){
        if (ul.querySelector('.phx-xl')) return;
        LANGS.forEach(function(l){
          var li = document.createElement('li');
          li.innerHTML = '<a href="/changelang/?lang=en-US" class="langBtn phx-lang phx-xl' + (cur === l[0] ? ' active' : '') + '" data-l="' + l[0] + '"><span class="phx-flag">' + l[2] + '</span><span class="phx-lcode">' + l[0] + '</span><span class="phx-ln">' + l[1] + '</span></a>';
          ul.appendChild(li);
          li.firstChild.addEventListener('click', function(e){
            e.preventDefault(); e.stopPropagation();
            try { localStorage.setItem('phxLang', l[0]); } catch (x) {}
            if (srv === 'en') location.reload(); else location.href = '/changelang/?lang=en-US';
          });
        });
        if (cur) [].forEach.call(ul.querySelectorAll('.langBtn.active:not(.phx-xl)'), function(b){ b.classList.remove('active'); });
      });
      if (!cur) return;
      [].forEach.call(document.querySelectorAll('.langHead'), function(h){
        var f = h.querySelector('.phx-flag'); if (f) f.innerHTML = LBY[cur][2];
        [].forEach.call(h.childNodes, function(n){ if (n.nodeType === 3 && /^\s*en\s*$/i.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(/en/i, cur); });
      });
    };
    setTimeout(addMenu, 0);
    /* 04.12.2026: server-native vi / ms / th — the server translates its own pages, our cabinet components are in English: load i18n-vi/ms/th.json for them */
    var NAT = !cur && /^(vi|ms|th)$/.test(srv) ? srv : null;
    if (!cur && !NAT) return;
    var lc = cur || NAT;
    window.__phxLang = lc;
    var H = document.documentElement;
    if (cur) H.lang = cur;
    if (cur && LBY[cur][3] === 'rtl') H.classList.add('phx-rtl');
    var CK = 'phxI18n:' + lc, raw = null;
    try { raw = localStorage.getItem(CK); } catch (e) {}
    var started = false;
    var start = function(J){
      if (started) return; started = true;
      var D = J.D, R = J.R, DAY = J.DAY, MON = J.MON, MONN = J.MONN;
      var f = function(t, o){ return t.replace(/\{(\w)\}/g, function(x, k){ return o[k]; }); };
      var MRE = '(January|February|March|April|May|June|July|August|September|October|November|December)';
      var RX = [
        [/^(\d+) working days$/, function(x, n){ return f(R.wd, { n: n }); }],
        [/^(\d+) days$/, function(x, n){ return f(R.d, { n: n }); }],
        [/^\(([\d.\-]+)% daily\)$/, function(x, v){ return '(' + f(R.daily, { x: v }) + ')'; }],
        [/^(.+) \(([\d.\-]+)% daily\)$/, function(x, a, v){ return a + ' (' + f(R.daily, { x: v }) + ')'; }],
        [/^\(([\d.]+)% total\)$/, function(x, v){ return '(' + f(R.total, { x: v }) + ')'; }],
        [/^Step (\d+)$/, function(x, n){ return f(R.step, { n: n }); }],
        [/^(\d+) step$/, function(x, n){ return f(R.step, { n: n }); }],
        [/^To step (\d+)$/, function(x, n){ return f(R.tostep, { n: n }); }],
        [/^Level (\d+)$/, function(x, n){ return f(R.level, { n: n }); }],
        [new RegExp('^' + MRE + ' (\\d{4})$'), function(x, m, y){ return f(J.cal, { M: MONN[m], y: y }); }],
        [new RegExp('^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (\\d+)(?:st|nd|rd|th) ' + MRE + '$'), function(x, w, d, m){ return f(J.date, { D: DAY[w], d: d, M: MON[m] }); }]
      ];
      var has = Object.prototype.hasOwnProperty;
      if (EX[cur]) EXK.forEach(function(k, i){ if (!has.call(D, k)) D[k] = EX[cur][i]; }); if (has.call(D, 'Link') && !has.call(D, 'link')) D.link = D.Link;
      var tr = function(s){
        var k = s.replace(/\s+/g, ' ').trim(); if (!k) return null;
        if (has.call(D, k)) return D[k];
        for (var i = 0; i < RX.length; i++) if (RX[i][0].test(k)) return k.replace(RX[i][0], RX[i][1]);
        return null;
      };
      var skip = function(el){ return !el || /^(SCRIPT|STYLE|TEXTAREA|NOSCRIPT)$/.test(el.nodeName) || (el.closest && el.closest('jdiv,[contenteditable],.phx-xl,.langHead')); };
      var doText = function(n){
        var v = n.nodeValue; if (!v || !/[A-Za-z]/.test(v) || skip(n.parentNode)) return;
        var r = tr(v); if (r === null) return;
        var nv = r === '' ? '' : v.match(/^\s*/)[0] + r + v.match(/\s*$/)[0];
        if (nv !== v) n.nodeValue = nv;
      };
      var doAttr = function(el){
        if (skip(el)) return;
        ['placeholder', 'title', 'aria-label'].forEach(function(a){ var v = el.getAttribute(a); if (v) { var r = tr(v); if (r !== null && r !== v) el.setAttribute(a, r); } });
        if (el.tagName === 'INPUT' && /^(submit|button)$/i.test(el.type) && el.value) { var r = tr(el.value); if (r !== null) el.value = r; }
      };
      var walk = function(root){
        if (root.nodeType === 3) return doText(root);
        if (root.nodeType !== 1 || skip(root)) return;
        var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), n;
        while ((n = w.nextNode())) doText(n);
        doAttr(root);
        [].forEach.call(root.querySelectorAll('[placeholder],[title],[aria-label],input[type=submit],input[type=button]'), doAttr);
      };
      walk(document.body);
      new MutationObserver(function(ms){
        ms.forEach(function(m){
          if (m.type === 'characterData') doText(m.target);
          else if (m.type === 'attributes') doAttr(m.target);
          else [].forEach.call(m.addedNodes, walk);
        });
      }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['placeholder', 'title'] });
      H.classList.remove('phx-i18n-wait');
    };
    var J = null; if (raw) { try { J = JSON.parse(raw); } catch (e) { J = null; } }
    if (J && J.D) start(J);
    else { H.classList.add('phx-i18n-wait'); setTimeout(function(){ H.classList.remove('phx-i18n-wait'); }, 2500); }
    /* refresh the cached dictionary (used now if nothing was cached, otherwise from the next page) */
    fetch(GHI + 'i18n-' + lc + '.json?v=' + Math.floor(Date.now() / 36e5), { cache: 'no-cache' }).then(function(r){ return r.ok ? r.text() : null; }).then(function(t){
      if (!t) { H.classList.remove('phx-i18n-wait'); return; }
      try {
        var j = JSON.parse(t);
        try { Object.keys(localStorage).forEach(function(k){ if (k.indexOf('phxI18n:') === 0 && k !== CK) localStorage.removeItem(k); }); localStorage.setItem(CK, t); } catch (e) {}
        start(j);
      } catch (e) { H.classList.remove('phx-i18n-wait'); }
    }).catch(function(){ H.classList.remove('phx-i18n-wait'); });
  })();

  /* Day / night theme for the cabinet: day = white-orange, night = current dark. Preview only: ?phxday=1 turns it on for this browser, ?phxday=0 off */
  (function(){
    try {
      var q = location.search.match(/[?&]phxday=([01])/);
      if (q) { if (q[1] === '1') localStorage.setItem('phxDayPv', '1'); else { localStorage.removeItem('phxDayPv'); localStorage.removeItem('phxTheme'); } }
      if (localStorage.getItem('phxDayPv') !== '1') return;
    } catch (e) { return; }
    var H = document.documentElement;
    var st = document.createElement('style');
    st.textContent = "html.phx-day,html.phx-day body{background:#f5f1ed!important}html.phx-day .cabWrapper{color:#6f6f78}html.phx-day .cabHeadContent,html.phx-day .cabPanel,html.phx-day .cabLeftContent,html.phx-day .cabRightContent{background:#fff!important;border:1px solid #efe6df!important;border-radius:20px!important;box-shadow:0 8px 28px rgba(60,30,10,.06)!important;clip-path:none!important}html.phx-day .cabLabel{color:#80808a!important}html.phx-day .cabValue,html.phx-day .cabValue *{color:#17171c!important}html.phx-day .cabValue.name{color:#fd4b03!important}html.phx-day .cabHeadMenu span,html.phx-day .cabHeadMenu a{color:#2b2b31!important}html.phx-day .datetimeContainer span{color:#2b2b31!important}html.phx-day .cabHeader .langHead{color:#17171c!important}html.phx-day .cabHeader .langHead::before,html.phx-day .cabHeader .langHead::after{background:#fff!important}html.phx-day .welcomePanel{background:linear-gradient(135deg,#fff3ec,#fff)!important}html.phx-day .welcomePanel::after{opacity:.08}html.phx-day .cabMenuList a{background:#fff!important;color:#2b2b31!important;border:1px solid #f1e9e3}html.phx-day .cabMenuList a:hover{background:#fff4ee!important;color:#fd4b03!important}html.phx-day .cabMenuList a.active{background:linear-gradient(135deg,#ff7a2e,#fd4b03)!important;color:#fff!important}html.phx-day .cabHeadTitle{background:transparent!important;border:0!important;box-shadow:none!important}html.phx-day .totalPanel{background:linear-gradient(135deg,#fff 55%,#fff1e8)!important}html.phx-day .panelImage{background:radial-gradient(circle at 50% 42%,#3a1a08,#0e0e11 68%)!important;border-radius:18px!important}html.phx-day .totalItem::before{background:#efe6df!important}html.phx-day .totalItem .inner,html.phx-day .infoItem,html.phx-day .infoItem .inner{background:#faf7f4!important}html.phx-day .totalItem .inner::before{background:none!important}html.phx-day .balanceInner::before{opacity:0}html.phx-day .balanceContainer{background:#faf7f4!important}html.phx-day .balanceCard::before{background:#efe6df!important}html.phx-day .balanceCard .inner{background:#fff!important}html.phx-day .balanceCard .inner::before{background:#e6ddd6!important}html.phx-day .cabWrapper .inputContainer,html.phx-day .cabWrapper .inputText{background:#f6f1ec!important;color:#17171c!important}html.phx-day .cabFooter{background:#fff!important}html.phx-day .cabWrapper .choices__item{color:#17171c!important}html.phx-day .cabWrapper .logoLink img{filter:invert(1) hue-rotate(180deg) saturate(1.3)}html.phx-day .tradingChart .column{background:#f4ede7!important}html.phx-day .tradingChart .column .inner{background:linear-gradient(#fd4b03,#ffc6a8)!important}html.phx-day .cabIconItem .cabIcon,html.phx-day .linkInfo .cabIcon,html.phx-day .formItem .cabIcon{background:#fff1e8!important;color:#fd4b03!important;border-radius:10px}html.phx-day .choices__list--dropdown{background:#fff!important;border:1px solid #eee4dc}html.phx-day .copyBtn{background:#fd4b03!important;color:#fff!important}.phx-dn{display:inline-flex;align-items:center;gap:6px;height:34px;padding:0 12px;margin:0 10px;border-radius:999px;border:1px solid rgba(255,255,255,.14);background:#1c1c1f;color:#fff;font:600 12px/1 system-ui,sans-serif;letter-spacing:.06em;cursor:pointer;white-space:nowrap}.phx-dn svg{width:16px;height:16px}.phx-dn:hover{border-color:#fd4b03}html.phx-day .phx-dn{background:#fff3ec;border-color:#ffd3bd;color:#fd4b03}html.phx-day .cabHeadRight .socIcon,html.phx-day .cabHeadRight .socIcon::before{color:#fd4b03!important}";
    document.head.appendChild(st);
    var pick = function(){ var t = null; try { t = localStorage.getItem('phxTheme'); } catch (e) {} if (t === 'day' || t === 'night') return t; var h = new Date().getHours(); return (h >= 7 && h < 19) ? 'day' : 'night'; };
    var SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
    var MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
    var btn = null;
    var apply = function(){
      var cab = !!document.querySelector('.cabWrapper');
      var day = cab && pick() === 'day';
      H.classList.toggle('phx-day', day);
      if (btn) btn.innerHTML = day ? SUN + 'DAY' : MOON + 'NIGHT';
    };
    var mount = function(){
      if (btn || !document.querySelector('.cabWrapper')) return;
      var host = document.querySelector('.cabHeadContent .datetimeContainer') || document.querySelector('.cabHeadContent');
      if (!host) return;
      btn = document.createElement('button');
      btn.type = 'button'; btn.className = 'phx-dn'; btn.setAttribute('aria-label', 'Day / night theme');
      btn.addEventListener('click', function(){ var n = pick() === 'day' ? 'night' : 'day'; try { localStorage.setItem('phxTheme', n); } catch (e) {} apply(); });
      host.parentNode.insertBefore(btn, host);
      apply();
    };
    apply(); mount();
    if (!btn) { var tries = 0, iv = setInterval(function(){ mount(); if (btn || ++tries > 20) clearInterval(iv); }, 300); }
  })();
  /* Plan calculator currency dropdown: keep the open list above the blocks below it (layering only, calculator logic untouched) */
  (function(){
    var s = document.createElement('style');
    s.textContent = '.choices.is-open{overflow:visible!important}.choices.is-open .choices__list--dropdown{z-index:60!important}' +
      'section:has(.choices.is-open),.layoutItem:has(.choices.is-open),.swiper:has(.choices.is-open),.swiper-wrapper:has(.choices.is-open),.swiper-slide:has(.choices.is-open),.planListCard:has(.choices.is-open){z-index:40!important}' +
      '.tabContent:has(.choices.is-open),.tabsContent:has(.choices.is-open),.siteTabs:has(.choices.is-open){position:relative;z-index:40!important}' +
      /* hero plan card: dark scrim so the plan text stays readable over the bright city */
      ".phx-pc::before{content:'';position:absolute;left:-8%;right:-4%;top:28%;bottom:-6%;background:linear-gradient(180deg,rgba(0,0,0,0),rgba(0,0,0,.55) 30%,rgba(0,0,0,.78));pointer-events:none;z-index:0}" +
      '.phx-pc .ln{color:#ececec!important;text-shadow:0 1px 2px #000,0 0 14px rgba(0,0,0,.9)!important}.phx-pc .ln span{color:#fff!important}';
    document.head.appendChild(s);
  })();
  /* Deposit forms: default currency USDT BEP20 instead of USDT ERC20 (only when ERC20 is the untouched default; the user can still pick any currency) */
  (function(){
    var icon = function(el){ var im = el && el.querySelector('img'); return im ? (im.getAttribute('src') || '') : ''; };
    var run = function(){
      [].forEach.call(document.querySelectorAll('.choices'), function(ch){
        if (ch.getAttribute('data-phx-bep')) return;
        var s = ch.querySelector('select');
        if (!s || !/id_wallet/.test(s.name || '')) return;
        var o = s.selectedOptions && s.selectedOptions[0];
        if (!o) return;
        ch.setAttribute('data-phx-bep', '1');
        if ((o.getAttribute('data-custom-properties') || '').indexOf('USDT_ERC20') < 0) return;
        var it = [].filter.call(ch.querySelectorAll('.choices__list--dropdown [data-choice]'), function(i){ return /USDT_BEP20/.test(icon(i)); })[0];
        if (!it) return;
        it.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true }));
        if (!/USDT_BEP20/.test(icon(ch.querySelector('.choices__list--single')))) it.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
      });
    };
    [300, 1200, 2500].forEach(function(t){ setTimeout(run, t); });
  })();
  /* 07.12.2026 CHALLENGE 2.0 poster on entering the site (phx-challenge2.js): live for all visitors, once per visit, auto-off after Dec 11 2026 23:59 UAE; ?phxch2=1 show again, ?phxch2=0 hide in this browser */
  (function(){
    try {
      var q = location.search;
      if (/[?&]phxch2=1/.test(q)) { localStorage.removeItem('phxCh2Off'); sessionStorage.removeItem('phxCh2Seen'); }
      if (/[?&]phxch2=0/.test(q)) localStorage.setItem('phxCh2Off', '1');
      return; /* 11.12.2026: replaced by the Violetta invitation on entry (phx-winners.js) — no second window */
      if (localStorage.getItem('phxCh2Off') === '1') return;
      if (Date.now() > Date.UTC(2026, 11, 11, 19, 59, 59)) return;
      if (sessionStorage.getItem('phxCh2Seen')) return;
      if (document.querySelector('.cabWrapper') || /^\/(signup|login|signup-confirm|request-password-reset)/.test(location.pathname)) return;
      var s = document.createElement('script');
      s.src = 'https://vpozhar556-star.github.io/phoinexes-widget/phx-challenge2.js?v=' + Math.floor(Date.now() / 6e5);
      s.async = true; document.head.appendChild(s);
    } catch (e) {}
  })();
  /* Challenge promo poster (phx-challenge.js): live for all visitors — ?phxch=1 show again, ?phxch=0 hide in this browser; auto-off after Dec 4 2026 23:59 UAE; once per visit */
  (function(){
    /* remember a language picked from the site's own list (EN/RU/VI/MY/TH) so the poster follows the site language */
    document.addEventListener('click', function(e){
      var a = e.target.closest && e.target.closest('a[href*="changelang"]');
      if (!a || a.classList.contains('phx-xl')) return;
      var m = (a.getAttribute('href') || '').match(/lang=([a-z]{2})/i);
      if (m) { try { localStorage.setItem('phxSiteLang', m[1].toLowerCase()); } catch (er) {} }
    }, true);
    try {
      var q = location.search;
      /* 02.12.2026: the Challenge poster is replaced by the Zoom poster (CEO Sergey Bogdanov · Thu Dec 3) — phx-zoomad.js;
         ?phxzm=1 show again, ?phxzm=0 hide in this browser; auto-off after Dec 3 2026 23:59 London; once per visit */
      /* 20.12.2026: new poster — BEFORE CHRISTMAS ZOOM, Tue Dec 22, 15:00 Monaco (14:00 London); auto-off at 16:30 London; once per visit (phxZm15Seen) — phx-zoomad22.js */
      if (/[?&]phxzm=1/.test(q)) { localStorage.removeItem('phxZm15Off'); sessionStorage.removeItem('phxZm15Seen'); }
      if (/[?&]phxzm=0/.test(q)) localStorage.setItem('phxZm15Off', '1');
      if (localStorage.getItem('phxZm15Off') === '1') return;
      if (Date.now() > Date.UTC(2026, 11, 22, 16, 30, 0)) return;
      if (sessionStorage.getItem('phxZm15Seen')) return;
      var s = document.createElement('script');
      s.src = 'https://vpozhar556-star.github.io/phoinexes-widget/phx-zoomad22.js?v=1';
      s.async = true; document.head.appendChild(s);
    } catch (e) {}
  })();
  /* CABINET REDESIGN «Созвездие» (test build): common shell styles from phx-cab2.css, cabinet pages only. Styling only, no logic changes. */
  (function(){
    if (!document.querySelector('.cabWrapper')) return;
    document.documentElement.classList.add('phx-cab2');
    var l = document.createElement('link'); l.rel = 'stylesheet'; l.id = 'phx-cab2-css';
    l.href = 'https://vpozhar556-star.github.io/phoinexes-widget/live-phx-cab2.css?v=d4-' + Math.floor(Date.now() / 6e5);
    if (window.__phxStyleIn) window.__phxStyleIn(l);
    document.head.appendChild(l);
    /* highlight the current menu item even when the URL has a query string */
    if (!document.querySelector('.cabMenuList a.active')) [].forEach.call(document.querySelectorAll('.cabMenuList a'), function(a){ if (a.getAttribute('href') === location.pathname) a.classList.add('active'); });
    /* «Моя команда»: 3D constellation of the real structure (phx-team3d.js), test build only */
    (function(){ if (!(/^\/account\/?$/.test(location.pathname) || (location.pathname.indexOf('/partner/') === 0 && document.getElementById('modal-structure')))) return; var s=document.createElement('script'); s.src='https://vpozhar556-star.github.io/phoinexes-widget/live-phx-team3d.js?v=d4-' + Math.floor(Date.now() / 6e5); s.async=true; document.head.appendChild(s); })();
    /* «Мой офис»: «Инструменты» — goal, snowball, share card, achievements, weekly leaders (phx-tools.js), test build only */
    (function(){ if (!/^\/account\/?$/.test(location.pathname)) return; var s=document.createElement('script'); s.src='https://vpozhar556-star.github.io/phoinexes-widget/live-phx-tools.js?v=d4-' + Math.floor(Date.now() / 6e5); s.async=true; document.head.appendChild(s); })();
    /* plan pictures in the cabinet: live effect in each eye (phx-planfx.js) */
    (function(){ var s=document.createElement('script'); s.src='https://vpozhar556-star.github.io/phoinexes-widget/live-phx-planfx.js?v=d4-' + Math.floor(Date.now() / 6e5); s.async=true; document.head.appendChild(s); })();
    /* cabinet behaviour for the new design: wallets order, big clock, charts (phx-cab2.js), test build only */
    (function(){ if (!document.querySelector('.cabWrapper')) return; /* 17.12: in test mode only the test copy (phx-cab2.js) runs — both copies share one start flag, so the live one used to win and the test switch disappeared (the test file adds its copy itself) */ try { if (localStorage.getItem('phxTest') === '1') return; } catch (e) {} var s=document.createElement('script'); s.src='https://vpozhar556-star.github.io/phoinexes-widget/live-phx-cab2.js?v=d4-' + Math.floor(Date.now() / 6e5); s.async=true; if (window.__phxStyleIn) window.__phxStyleIn(s); document.head.appendChild(s); })();
  })();
  var ZCSS = "#phx-zoom{position:fixed;left:20px;bottom:20px;z-index:2147482999;width:300px;box-sizing:border-box;padding:16px 16px 14px;\n  background:rgba(17,17,17,.94);border:1px solid #2e2e2e;border-radius:14px;color:#fff;font-family:\"Nasalization Rg\",Arial,sans-serif;\n  box-shadow:0 10px 30px rgba(0,0,0,.45),0 0 0 1px rgba(253,75,3,.08);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);\n  opacity:0;transform:translateY(16px);transition:opacity .6s ease,transform .6s cubic-bezier(.2,.8,.2,1)}\n#phx-zoom.on{opacity:1;transform:none}\n#phx-zoom.phx-hidden{display:none}\n#phx-zoom.soon .jn{border-color:#22c55e;color:#fff;animation:phxSoon 2.6s ease-in-out infinite}\n#phx-zoom.soon .jn:hover{background:#22c55e;color:#0b0b0b}\n@keyframes phxSoon{0%,100%{background:rgba(34,197,94,.08);box-shadow:0 0 0 0 rgba(34,197,94,0)}50%{background:rgba(34,197,94,.38);box-shadow:0 0 22px 4px rgba(34,197,94,.45)}}\n@media (max-width:600px){#phx-zoom.soon .jn{color:#0b0b0b;animation-name:phxSoonM}@keyframes phxSoonM{0%,100%{background:#1f9d4f;box-shadow:0 0 0 0 rgba(34,197,94,0)}50%{background:#3ee07a;box-shadow:0 0 16px 3px rgba(34,197,94,.55)}}}\n#phx-zoom *{box-sizing:border-box}\n#phx-zoom-x{position:absolute;top:8px;right:10px;width:22px;height:22px;padding:0;background:none;border:0;color:#777;font:18px/22px Arial,sans-serif;cursor:pointer;transition:color .2s}\n#phx-zoom-x:hover{color:#FD4B03}\n#phx-zoom .hd{display:flex;align-items:center;gap:8px;margin:0 22px 12px 0;font-size:11px;letter-spacing:2px;color:#a3a3a3;white-space:nowrap}\n#phx-zoom .hd svg{width:16px;height:16px;flex:none}\n#phx-zoom .at{margin-left:auto;color:#FD4B03;font-size:10px;letter-spacing:1px}\n#phx-zoom .tt{margin:-4px 22px 12px 0;font-size:11px;letter-spacing:1.5px;line-height:1.45;color:#fff;text-transform:uppercase}\n#phx-zoom .clk{display:flex;align-items:flex-start;justify-content:center;gap:5px}\n#phx-zoom .g{display:flex;flex-direction:column;align-items:center}\n#phx-zoom .pr{display:flex;gap:4px}\n#phx-zoom .g em{font-style:normal;font-size:9px;letter-spacing:1px;color:#777;margin-top:6px}\n#phx-zoom .c{color:#FD4B03;font-size:24px;font-weight:400;line-height:48px;animation:phxBlink 2s ease-in-out infinite}\n@keyframes phxBlink{50%{opacity:.35}}\n#phx-zoom .fd{position:relative;display:block;width:34px;height:48px;perspective:220px;border-radius:6px;box-shadow:0 3px 0 #000,0 4px 10px rgba(0,0,0,.5)}\n#phx-zoom .fd i{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:30px;line-height:1;color:#FD4B03;\n  border-radius:6px;backface-visibility:hidden;-webkit-backface-visibility:hidden;text-shadow:0 0 10px rgba(253,75,3,.35)}\n#phx-zoom .fd .up,#phx-zoom .fd .fu{background:#262626;clip-path:inset(0 0 50% 0)}\n#phx-zoom .fd .dn,#phx-zoom .fd .fb{background:#1b1b1b;clip-path:inset(50% 0 0 0)}\n#phx-zoom .fd::after{content:\"\";position:absolute;left:0;right:0;top:50%;height:1px;background:#0b0b0b;z-index:3}\n#phx-zoom .fd .fu,#phx-zoom .fd .fb{visibility:hidden;z-index:2}\n#phx-zoom .fd.go .fu{visibility:visible;animation:phxFu .35s ease-in forwards}\n#phx-zoom .fd.go .fb{visibility:visible;transform:rotateX(90deg);animation:phxFb .35s .35s ease-out forwards}\n@keyframes phxFu{to{transform:rotateX(-90deg)}}\n@keyframes phxFb{to{transform:rotateX(0)}}\n#phx-zoom .lv{display:none;align-items:center;justify-content:center;gap:10px;height:48px;font-size:18px;letter-spacing:3px;color:#fff}\n#phx-zoom .lv span{width:10px;height:10px;border-radius:50%;background:#FD4B03;animation:phxPulse 1.6s ease-out infinite}\n@keyframes phxPulse{0%{box-shadow:0 0 0 0 rgba(253,75,3,.7)}100%{box-shadow:0 0 0 12px rgba(253,75,3,0)}}\n#phx-zoom .js{display:none}\n#phx-zoom .lv b{font-weight:400}\n#phx-zoom.live .clk{display:none}\n#phx-zoom.live .lv{display:flex}\n#phx-zoom.live .lb{color:#FD4B03}\n#phx-zoom.live .at{display:none}\n#phx-zoom .jn{display:block;margin-top:14px;padding:11px 0;text-align:center;border:1px solid #FD4B03;border-radius:8px;color:#fff;text-decoration:none;\n  font-size:12px;letter-spacing:2px;transition:background .3s,color .3s,box-shadow .3s}\n#phx-zoom .jn:hover,#phx-zoom.live .jn{background:#FD4B03;color:#141414;box-shadow:0 0 18px rgba(253,75,3,.45)}\n@media (max-width:600px){\n  #phx-zoom{left:10px;bottom:12px;width:auto;height:46px;padding:0 4px 0 10px;border-radius:10px;display:flex;align-items:center;gap:8px}\n  #phx-zoom .hd{margin:0}\n  #phx-zoom .hd .lb,#phx-zoom .hd .at,#phx-zoom .g em,#phx-zoom .tt{display:none}\n  #phx-zoom .clk{gap:2px}\n  #phx-zoom .pr{gap:2px}\n  #phx-zoom .c{font-size:14px;line-height:26px}\n  #phx-zoom .fd{width:14px;height:26px;border-radius:3px;perspective:120px;box-shadow:0 2px 0 #000}\n  #phx-zoom .fd i{font-size:16px;border-radius:3px}\n  #phx-zoom .lv{height:26px;font-size:11px;letter-spacing:2px;gap:7px}\n  #phx-zoom .lv span{width:8px;height:8px}\n  #phx-zoom .jn{margin:0;padding:0 11px;height:36px;line-height:36px;font-size:10px;letter-spacing:1px;background:#FD4B03;color:#141414;border-radius:7px}\n  #phx-zoom .jt,#phx-zoom .ar,#phx-zoom .lv b{display:none}\n  #phx-zoom .js{display:inline}\n  #phx-zoom-x{top:-9px;right:-9px;width:20px;height:20px;border-radius:50%;background:#262626;border:1px solid #3d3d3d;color:#a3a3a3;font-size:13px;line-height:18px}\n}\n@media (max-width:380px){#phx-zoom .hd{display:none}#phx-zoom{padding-left:6px}}\n@media (max-width:340px){#phx-zoom .clk .g:last-child,#phx-zoom .clk b.c:nth-of-type(2){display:none}}\n";

  var GCSS = "#phx-zoom.green{width:320px;background:rgba(6,14,10,.95);border-color:rgba(46,230,130,.35);box-shadow:0 10px 34px rgba(0,0,0,.5),0 0 24px rgba(46,230,130,.14)}\n#phx-zoom.green .at,#phx-zoom.green .c{color:#2ee682}\n#phx-zoom.green .fd i{color:#3dff9a;text-shadow:0 0 10px rgba(61,255,154,.45)}\n#phx-zoom.green .fd .up,#phx-zoom.green .fd .fu{background:#13241b}\n#phx-zoom.green .fd .dn,#phx-zoom.green .fd .fb{background:#0d1913}\n#phx-zoom.green .jn{border-color:#2ee682}\n#phx-zoom.green .jn:hover,#phx-zoom.green.live .jn{background:#2ee682;color:#06110b;box-shadow:0 0 18px rgba(46,230,130,.5)}\n#phx-zoom.green .lv span{background:#2ee682;animation-name:phxPulseG}\n@keyframes phxPulseG{0%{box-shadow:0 0 0 0 rgba(46,230,130,.7)}100%{box-shadow:0 0 0 12px rgba(46,230,130,0)}}\n#phx-zoom.green.live .lb{color:#2ee682}\n#phx-zoom.green .tt{color:#cfeedd}\n#phx-zoom .hl{margin:0 22px 14px 0;padding-bottom:13px;border-bottom:1px solid rgba(46,230,130,.18)}\n#phx-zoom .hl .k{display:inline-flex;align-items:center;gap:7px;padding:5px 10px;border:1px solid rgba(46,230,130,.45);border-radius:20px;font:600 9px/1 Orbitron,\"Nasalization Rg\",Arial,sans-serif;letter-spacing:2.5px;color:#3dff9a;animation:phxKick 2s ease-in-out infinite}\n#phx-zoom .hl .k span{width:6px;height:6px;border-radius:50%;background:#3dff9a;box-shadow:0 0 8px #3dff9a}\n#phx-zoom .hl .k b{font-weight:600}\n#phx-zoom .hl .k i{display:none;font-style:normal}\n@keyframes phxKick{50%{border-color:rgba(46,230,130,.95);box-shadow:0 0 14px rgba(46,230,130,.45);color:#eafff3}}\n#phx-zoom .hl .h{margin-top:11px;font:900 32px/1 Orbitron,\"Nasalization Rg\",Arial,sans-serif;letter-spacing:5px;white-space:nowrap;background:linear-gradient(90deg,#eafff3,#3dff9a 45%,#16c96a);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;animation:phxGlow 2.8s ease-in-out infinite}\n@keyframes phxGlow{0%,100%{filter:drop-shadow(0 0 3px rgba(61,255,154,.3))}50%{filter:drop-shadow(0 0 14px rgba(61,255,154,.85))}}\n#phx-zoom .hl .sb{margin-top:8px;font:500 9px/1.4 Orbitron,\"Nasalization Rg\",Arial,sans-serif;letter-spacing:1.3px;white-space:nowrap;color:#cfeedd}\n@media (max-width:600px){\n  #phx-zoom.green{width:auto;border-color:rgba(46,230,130,.5)}\n  #phx-zoom .hl{position:absolute;left:0;bottom:calc(100% + 8px);margin:0;padding:0;border:0}\n  #phx-zoom .hl .h,#phx-zoom .hl .sb{display:none}\n  #phx-zoom .hl .k{background:rgba(6,14,10,.94);white-space:nowrap}\n  #phx-zoom .hl .k i{display:inline}\n  #phx-zoom.green .jn{background:#2ee682;color:#06110b}\n}\n#phx-zoom.green{isolation:isolate}\n#phx-zoom.green::before,#phx-zoom.green::after{content:\"\";position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:-1}\n#phx-zoom.green::before{background:url(\"data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27140%27 height=%27140%27 fill=%27none%27 stroke=%27%232ee682%27 stroke-width=%271%27 stroke-linecap=%27round%27%3E%3Cg opacity=%27.55%27%3E%3Cpath d=%27M0 20h30l10 10h40%27/%3E%3Cpath d=%27M80 30l12-12h48%27/%3E%3Cpath d=%27M0 70h18l8-8h34v28l10 10h30%27/%3E%3Cpath d=%27M100 100h40%27/%3E%3Cpath d=%27M20 140v-22l10-10h26%27/%3E%3Cpath d=%27M56 108l14-14%27/%3E%3Cpath d=%27M110 0v22l-8 8v24l14 14h24%27/%3E%3Cpath d=%27M40 0v8%27/%3E%3Cpath d=%27M128 140v-18l-10-10%27/%3E%3C/g%3E%3Cg fill=%27%232ee682%27 stroke=%27none%27 opacity=%27.8%27%3E%3Ccircle cx=%2780%27 cy=%2730%27 r=%272%27/%3E%3Ccircle cx=%2760%27 cy=%2762%27 r=%272%27/%3E%3Ccircle cx=%27100%27 cy=%27100%27 r=%272%27/%3E%3Ccircle cx=%2756%27 cy=%27108%27 r=%272%27/%3E%3Ccircle cx=%27102%27 cy=%2754%27 r=%272%27/%3E%3Ccircle cx=%2740%27 cy=%278%27 r=%272%27/%3E%3Ccircle cx=%27118%27 cy=%27112%27 r=%272%27/%3E%3C/g%3E%3C/svg%3E\") 0 0/140px 140px;opacity:.38}\n#phx-zoom.green::after{background:linear-gradient(115deg,transparent 42%,rgba(110,255,180,.95) 50%,transparent 58%) 0 0/320% 100% no-repeat;-webkit-mask:url(\"data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27140%27 height=%27140%27 fill=%27none%27 stroke=%27%232ee682%27 stroke-width=%271%27 stroke-linecap=%27round%27%3E%3Cg opacity=%27.55%27%3E%3Cpath d=%27M0 20h30l10 10h40%27/%3E%3Cpath d=%27M80 30l12-12h48%27/%3E%3Cpath d=%27M0 70h18l8-8h34v28l10 10h30%27/%3E%3Cpath d=%27M100 100h40%27/%3E%3Cpath d=%27M20 140v-22l10-10h26%27/%3E%3Cpath d=%27M56 108l14-14%27/%3E%3Cpath d=%27M110 0v22l-8 8v24l14 14h24%27/%3E%3Cpath d=%27M40 0v8%27/%3E%3Cpath d=%27M128 140v-18l-10-10%27/%3E%3C/g%3E%3Cg fill=%27%232ee682%27 stroke=%27none%27 opacity=%27.8%27%3E%3Ccircle cx=%2780%27 cy=%2730%27 r=%272%27/%3E%3Ccircle cx=%2760%27 cy=%2762%27 r=%272%27/%3E%3Ccircle cx=%27100%27 cy=%27100%27 r=%272%27/%3E%3Ccircle cx=%2756%27 cy=%27108%27 r=%272%27/%3E%3Ccircle cx=%27102%27 cy=%2754%27 r=%272%27/%3E%3Ccircle cx=%2740%27 cy=%278%27 r=%272%27/%3E%3Ccircle cx=%27118%27 cy=%27112%27 r=%272%27/%3E%3C/g%3E%3C/svg%3E\") 0 0/140px 140px;mask:url(\"data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27140%27 height=%27140%27 fill=%27none%27 stroke=%27%232ee682%27 stroke-width=%271%27 stroke-linecap=%27round%27%3E%3Cg opacity=%27.55%27%3E%3Cpath d=%27M0 20h30l10 10h40%27/%3E%3Cpath d=%27M80 30l12-12h48%27/%3E%3Cpath d=%27M0 70h18l8-8h34v28l10 10h30%27/%3E%3Cpath d=%27M100 100h40%27/%3E%3Cpath d=%27M20 140v-22l10-10h26%27/%3E%3Cpath d=%27M56 108l14-14%27/%3E%3Cpath d=%27M110 0v22l-8 8v24l14 14h24%27/%3E%3Cpath d=%27M40 0v8%27/%3E%3Cpath d=%27M128 140v-18l-10-10%27/%3E%3C/g%3E%3Cg fill=%27%232ee682%27 stroke=%27none%27 opacity=%27.8%27%3E%3Ccircle cx=%2780%27 cy=%2730%27 r=%272%27/%3E%3Ccircle cx=%2760%27 cy=%2762%27 r=%272%27/%3E%3Ccircle cx=%27100%27 cy=%27100%27 r=%272%27/%3E%3Ccircle cx=%2756%27 cy=%27108%27 r=%272%27/%3E%3Ccircle cx=%27102%27 cy=%2754%27 r=%272%27/%3E%3Ccircle cx=%2740%27 cy=%278%27 r=%272%27/%3E%3Ccircle cx=%27118%27 cy=%27112%27 r=%272%27/%3E%3C/g%3E%3C/svg%3E\") 0 0/140px 140px;animation:phxSweep 5s linear infinite}\n@keyframes phxSweep{0%{background-position:120% 0}100%{background-position:-120% 0}}\n@media (max-width:600px){#phx-zoom.green::before{opacity:.28}}\n";

  var LOGO = '<svg viewBox="0 0 158 158" aria-hidden="true"><path fill="#FD4B03" fill-rule="evenodd" d="M135.766,157.029 L102.421,157.029 C115.526,145.280 132.225,125.348 126.187,95.805 C124.062,124.725 105.514,145.482 83.257,157.029 L21.651,157.029 C10.974,157.029 2.120,149.272 0.450,139.108 C100.242,169.189 111.020,95.303 97.380,69.155 C86.895,49.055 67.425,50.821 53.432,57.029 C50.059,63.378 45.136,66.055 41.206,68.435 C35.732,71.750 29.683,92.204 29.683,92.204 C29.683,92.204 21.112,79.463 25.362,65.554 C18.672,60.266 15.233,52.940 24.146,35.935 C36.558,12.254 64.588,15.653 75.681,0.568 L135.766,0.568 C145.466,0.568 153.662,6.971 156.333,15.763 C142.732,3.283 106.022,17.295 106.022,17.295 C106.022,17.295 132.663,27.287 157.251,21.858 C157.251,21.895 157.254,21.932 157.254,21.970 C157.254,21.970 157.254,35.805 157.254,53.820 C150.558,56.786 142.223,56.685 131.949,53.309 C142.905,68.919 157.155,59.071 157.155,59.071 C157.189,59.085 157.220,59.099 157.254,59.112 C157.254,68.445 157.254,78.585 157.254,88.339 C157.254,113.240 157.254,135.627 157.254,135.627 C157.254,147.446 147.633,157.029 135.766,157.029 ZM33.203,52.409 L32.564,60.082 C32.564,60.082 36.200,56.387 39.596,52.409 C39.160,50.260 40.294,46.021 43.431,39.622 C39.776,41.152 33.203,52.409 33.203,52.409 ZM97.795,94.003 C77.316,155.257 20.417,144.461 0.163,112.676 L0.163,64.116 C0.255,63.967 0.341,63.818 0.435,63.668 C1.096,122.422 69.478,135.494 97.795,94.003 Z"></path></svg>';
  var CSS = ":root{--phx-o:#FD4B03;--phx-bg:#141414;--phx-bg2:#1c1c1c;--phx-line:#3d3d3d;--phx-txt:#ffffff;--phx-mut:#a3a3a3}\njdiv[class^=\"container__\"]:has(> jdiv[class^=\"hoverArea__\"]){display:none !important}\njdiv[class*=\"__jivoMobileButton\"]{display:none !important}\n#jcont jdiv[class^=\"main__\"]:has(> jdiv[class^=\"headerBox__\"]){\n  background:\n    linear-gradient(135deg,transparent 12px,var(--phx-o) 12px,var(--phx-o) 13.5px,transparent 13.5px) top left/20px 20px no-repeat,\n    linear-gradient(-45deg,transparent 12px,var(--phx-o) 12px,var(--phx-o) 13.5px,transparent 13.5px) bottom right/20px 20px no-repeat,\n    var(--phx-bg) !important;\n  box-shadow:inset 0 0 0 1px var(--phx-o) !important;border-radius:0 !important;\n  clip-path:polygon(18px 0,100% 0,100% calc(100% - 18px),calc(100% - 18px) 100%,0 100%,0 18px);\n  font-family:\"Nasalization Rg\",Arial,sans-serif !important}\n#jcont jdiv[class^=\"main__\"]:has(> jdiv[class^=\"headerBox__\"]) *{border-radius:0 !important;font-family:inherit}\n#jcont jdiv[class*=\"leaf\"]{display:none !important}\n#jcont jdiv[class^=\"headerBox__\"],#jcont jdiv[class^=\"header__\"],#jcont jdiv[class^=\"headerContainer__\"]{background:transparent !important;color:var(--phx-txt) !important}\n#jcont jdiv[class^=\"headerBox__\"]:not(:has(jdiv[class^=\"headerBox__\"])){border-bottom:1px solid var(--phx-o) !important}\n#jcont jdiv[class^=\"headerContainer__\"]{padding-left:26px !important}\n#jcont jdiv[class^=\"agentName__\"]{color:var(--phx-txt) !important;text-transform:uppercase;letter-spacing:2px;font-size:13px !important;opacity:1 !important}\n#jcont jdiv[class^=\"title__\"]{color:var(--phx-mut) !important;text-transform:uppercase;letter-spacing:1px;font-size:10px !important;opacity:1 !important}\n#jcont jdiv[class^=\"title__\"]::before{content:\"\";display:inline-block;width:7px;height:7px;background:var(--phx-o);margin-right:6px;vertical-align:1px}\n#jcont jdiv[class^=\"bodyWrap__\"],#jcont jdiv[class^=\"typing__\"],#jcont jdiv[class^=\"chatCopyright__\"],#jcont jdiv[class^=\"moreBox__\"],\n#jcont jdiv[class^=\"input__\"],#jcont jdiv[class^=\"inputContainer__\"],#jcont jdiv[class^=\"wrapMargin__\"]{background:transparent !important;color:var(--phx-mut) !important}\n#jcont jdiv[class^=\"rail__\"]{background:var(--phx-bg2) !important}\n#jcont jdiv[class^=\"rail__\"] > jdiv{background:var(--phx-o) !important}\n#jcont jdiv[class^=\"input__\"]:not(:has(jdiv[class^=\"input__\"])){border-top:1px solid var(--phx-line) !important}\n#jcont textarea,#jcont input,#jcont select{background:var(--phx-bg2) !important;color:var(--phx-txt) !important;border:1px solid var(--phx-line) !important;font-family:Arial,sans-serif !important}\n#jcont ::placeholder{color:#8a8a8a !important}\n#jcont#jcont textarea,#jcont#jcont input,#jcont#jcont select{-webkit-text-fill-color:#ffffff !important;color:#ffffff !important;caret-color:#FD4B03 !important}\n#jcont#jcont textarea::placeholder,#jcont#jcont input::placeholder{-webkit-text-fill-color:#8a8a8a !important;color:#8a8a8a !important}\n#jcont jdiv[class^=\"sendButton__\"]{\n  background:var(--phx-o) url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='%23141414' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 12h14M13 6l6 6-6 6'/%3E%3C/svg%3E\") center/18px no-repeat !important;\n  clip-path:polygon(8px 0,100% 0,100% calc(100% - 8px),calc(100% - 8px) 100%,0 100%,0 8px)}\n#jcont jdiv[class^=\"iconPanel__\"] jdiv{filter:invert(.75)}\n#jcont jdiv[class^=\"button__\"][class*=\"__outline__\"]{background:var(--phx-bg2) !important;color:var(--phx-txt) !important;border:1px solid var(--phx-line) !important;\n  text-transform:uppercase;letter-spacing:1px;font-size:12px !important;box-shadow:none !important}\n#jcont jdiv[class^=\"button__\"][class*=\"__outline__\"]:hover{border-color:var(--phx-o) !important}\n#jcont jdiv[class^=\"button__\"][class*=\"__outline__\"] span{color:var(--phx-txt) !important}\n#jcont label,#jcont jdiv[class*=\"label\"]{color:var(--phx-mut) !important}\n#jcont jdiv[class^=\"button__\"]:not([class*=\"__outline__\"]),#jcont button{background:var(--phx-o) !important;color:#141414 !important;text-transform:uppercase;letter-spacing:1px;\n  clip-path:polygon(10px 0,100% 0,100% calc(100% - 10px),calc(100% - 10px) 100%,0 100%,0 10px)}\n#jcont jdiv[class*=\"message__\"],#jcont jdiv[class*=\"bubble\"]{border-radius:0 !important}\n#jivo_close_button#jivo_close_button{width:30px !important;height:30px !important;\n  background:linear-gradient(135deg,transparent 5px,var(--phx-o) 5px,var(--phx-o) 6.5px,transparent 6.5px) top left/10px 10px no-repeat,\n  linear-gradient(-45deg,transparent 5px,var(--phx-o) 5px,var(--phx-o) 6.5px,transparent 6.5px) bottom right/10px 10px no-repeat,var(--phx-bg) !important;\n  box-shadow:inset 0 0 0 1px var(--phx-o) !important;border-radius:0 !important;\n  clip-path:polygon(7px 0,100% 0,100% calc(100% - 7px),calc(100% - 7px) 100%,0 100%,0 7px);display:flex !important;align-items:center;justify-content:center;cursor:pointer}\n#jivo_close_button#jivo_close_button:hover{background-color:var(--phx-o) !important}\n#jivo_close_button#jivo_close_button jdiv[class^=\"closeIcon__\"]{width:30px !important;height:30px !important;margin:0 !important;position:static !important;\n  background:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%23ffffff' stroke-width='2.5' stroke-linecap='round'%3E%3Cpath d='M6 6l12 12M18 6L6 18'/%3E%3C/svg%3E\") center/14px no-repeat !important}\n#phx-support-btn{position:fixed;right:24px;bottom:24px;z-index:2147483000;height:52px;padding:0 20px;display:flex;align-items:center;gap:10px;cursor:pointer;border:0;color:#fff;\n  font:13px/1 \"Nasalization Rg\",Arial,sans-serif;letter-spacing:2px;\n  background:\n    linear-gradient(135deg,transparent 7px,var(--phx-o) 7px,var(--phx-o) 8.5px,transparent 8.5px) top left/14px 14px no-repeat,\n    linear-gradient(-45deg,transparent 7px,var(--phx-o) 7px,var(--phx-o) 8.5px,transparent 8.5px) bottom right/14px 14px no-repeat,\n    var(--phx-bg);\n  box-shadow:inset 0 0 0 1px var(--phx-o);\n  clip-path:polygon(10px 0,100% 0,100% calc(100% - 10px),calc(100% - 10px) 100%,0 100%,0 10px)}\n#phx-support-btn:hover{filter:brightness(1.15)}\n#phx-support-btn svg{width:22px;height:22px}\n#phx-support-btn.phx-hidden{display:none}\n@media (max-width:600px){#phx-support-btn{right:12px;bottom:12px;height:46px;padding:0 14px}}\n#jcont#jcont jdiv[class^=\"message__\"]{background:var(--phx-o) !important;color:#141414 !important;\n  clip-path:polygon(10px 0,100% 0,100% calc(100% - 10px),calc(100% - 10px) 100%,0 100%,0 10px)}\n#jcont#jcont jdiv[class^=\"message__\"] *{color:#141414 !important}\n#jcont#jcont jdiv[class*=\"__agent__\"] jdiv[class^=\"message__\"]{background:#2b2b2b !important;color:#fff !important}\n#jcont#jcont jdiv[class*=\"__agent__\"] jdiv[class^=\"message__\"] *{color:#fff !important}\n#jcont#jcont jdiv[class*=\"__agent__\"] jdiv[class^=\"message__\"] a{color:var(--phx-o) !important}\n";
  CSS += ".menuList > li > a{transition:color .25s,text-shadow .25s}\n.menuList > li > a::after{content:\"\" !important;position:absolute !important;left:0 !important;right:auto !important;bottom:-7px !important;top:auto !important;height:2px !important;width:100% !important;background:linear-gradient(90deg,#FD4B03 0,#FD4B03 calc(100% - 6px),transparent calc(100% - 6px)) !important;transform:scaleX(0) !important;transform-origin:left !important;transition:transform .35s cubic-bezier(.2,.8,.2,1) !important;opacity:1 !important;border:0 !important}\n.menuList > li > a::before{content:\"\";position:absolute;bottom:-9px;left:0;width:6px;height:6px;background:#fff;box-shadow:0 0 8px 2px #FD4B03;opacity:0;transform:translateX(-6px) rotate(45deg);pointer-events:none}\n.menuList > li > a:hover{color:#FD4B03 !important;text-shadow:0 0 12px rgba(253,75,3,.65)}\n.menuList > li > a:hover::after{transform:scaleX(1) !important}\n.menuList > li > a:hover::before{animation:phxSpark .45s cubic-bezier(.2,.8,.2,1) forwards}\n@keyframes phxSpark{0%{opacity:1;left:0}85%{opacity:1}100%{opacity:0;left:calc(100% - 6px)}}\n";

  function ready(fn){ if (document.body) fn(); else document.addEventListener('DOMContentLoaded', fn); }

  ready(function(){
    var st = document.createElement('style'); st.id = 'phx-widget-css'; st.textContent = CSS; document.head.appendChild(st);

    /* Jivo (loaded here, so the site needs only this one file) */
    if (CONFIG.jivoWidgetId && !document.querySelector('script[src*="code.jivosite.com/widget/"]')) {
      var s = document.createElement('script'); s.async = true;
      s.src = 'https://code.jivosite.com/widget/' + CONFIG.jivoWidgetId;
      document.body.appendChild(s);
    }

    /* PHX-CHAT 16.12.2026: Live chat / SUPPORT never "does nothing". If Jivo is not ready yet we show «Loading chat…» and wait up to 10 s;
       if it still did not load (slow network, Brave / ad blocker) we offer the Telegram support instead. */
    window.phxChat = function () {
      try {
        if (window.jivo_api && typeof jivo_api.open === 'function') { jivo_api.open(); return; }
        var RU = /^ru/i.test(document.documentElement.lang || '') || /\/ru(\/|$)/.test(location.pathname);
        var tgA = document.querySelector('#phx-sup-menu [data-k="tg"]');
        var tgU = (tgA && tgA.href) || 'https://t.me/phoinexessupportreserve';
        if (!document.querySelector('script[src*="code.jivosite.com/widget/"]') && CONFIG.jivoWidgetId) {
          var js = document.createElement('script'); js.async = true; js.src = 'https://code.jivosite.com/widget/' + CONFIG.jivoWidgetId; document.body.appendChild(js);
        }
        var w = document.getElementById('phx-chat-wait');
        if (!w) { w = document.createElement('div'); w.id = 'phx-chat-wait'; document.body.appendChild(w); }
        w.style.cssText = 'position:fixed;right:24px;bottom:86px;z-index:2147483002;width:260px;max-width:calc(100vw - 32px);box-sizing:border-box;padding:12px 14px;background:rgba(20,20,20,.97);box-shadow:inset 0 0 0 1px #FD4B03,0 12px 30px rgba(0,0,0,.55);color:#ddd;font:13px/1.45 Arial,sans-serif';
        w.innerHTML = RU ? 'Загружаем чат…' : 'Loading chat…';
        clearInterval(w._iv); var n = 0;
        w._iv = setInterval(function () {
          if (window.jivo_api && typeof jivo_api.open === 'function') { clearInterval(w._iv); if (w.parentNode) w.parentNode.removeChild(w); jivo_api.open(); return; }
          if (++n < 20) return;
          clearInterval(w._iv);
          w.innerHTML = (RU ? 'Чат не открылся — возможно, его блокирует браузер или блокировщик рекламы. Напишите нам в Telegram:' : 'The chat could not open — your browser or ad blocker may be blocking it. Message us on Telegram:') +
            '<a href="' + tgU + '" target="_blank" rel="noopener" style="display:block;margin-top:9px;padding:9px;text-align:center;background:#FD4B03;color:#fff;text-decoration:none;font-weight:700;border-radius:4px">TELEGRAM SUPPORT</a>' +
            '<span style="position:absolute;top:4px;right:8px;cursor:pointer;color:#888;font-size:16px" onclick="this.parentNode.remove()">×</span>';
          setTimeout(function () { if (w.parentNode) w.parentNode.removeChild(w); }, 20000);
        }, 500);
      } catch (e) { try { if (window.jivo_api) jivo_api.open(); } catch (e2) {} }
    };

    /* SUPPORT launcher */
    var b = document.createElement('button');
    b.id = 'phx-support-btn'; b.type = 'button'; b.setAttribute('aria-label', 'Open support chat');
    b.innerHTML = LOGO + '<span>SUPPORT</span>';
    b.onclick = function(){ window.phxChat(); };
    document.body.appendChild(b);
    var po = window.jivo_onOpen, pc = window.jivo_onClose;
    window.jivo_onOpen = function(){ b.classList.add('phx-hidden'); if (po) po.apply(this, arguments); };
    window.jivo_onClose = function(){ b.classList.remove('phx-hidden'); if (pc) pc.apply(this, arguments); };

    /* SUPPORT chooser: one button, two channels (live chat on the site / Telegram support) */
    (function(){
      var tgA = document.querySelector('.fixedSocials2 a[href*="t.me"]');
      var TG = tgA ? tgA.href : 'https://t.me/phoinexessupportreserve';
      var TGN = '@' + TG.replace(/\/+$/, '').split('/').pop();
      var fs = document.querySelector('.fixedSocials2');
      if (fs && fs.querySelectorAll('li').length <= 1) fs.classList.add('phx-gone');
      else if (tgA && tgA.closest('li')) tgA.closest('li').classList.add('phx-gone');
      var sc = document.createElement('style');
      sc.textContent = '.phx-gone{display:none !important}' +
        '#phx-sup-menu{position:fixed;right:24px;bottom:86px;z-index:2147483001;width:250px;padding:6px 8px 8px;box-sizing:border-box;background:rgba(20,20,20,.97);' +
        'box-shadow:inset 0 0 0 1px #FD4B03,0 12px 30px rgba(0,0,0,.55);clip-path:polygon(12px 0,100% 0,100% calc(100% - 12px),calc(100% - 12px) 100%,0 100%,0 12px);' +
        'font-family:"Nasalization Rg",Arial,sans-serif;transform-origin:100% 100%;opacity:0;transform:translateY(10px) scaleY(.15);pointer-events:none;' +
        'transition:opacity .25s,transform .4s cubic-bezier(.2,.8,.2,1)}' +
        '#phx-sup-menu.open{opacity:1;transform:none;pointer-events:auto}' +
        '#phx-sup-menu .t{font-size:10px;letter-spacing:2px;color:#8f8f8f;padding:6px 6px 8px;white-space:nowrap}' +
        '#phx-sup-menu a{display:flex;align-items:center;gap:12px;padding:10px 6px;color:#fff;text-decoration:none;font-size:12px;letter-spacing:1.5px;border-top:1px solid #2a2a2a;cursor:pointer;transition:background .2s}' +
        '#phx-sup-menu a:hover{background:rgba(253,75,3,.12)}' +
        '#phx-sup-menu .ic{width:34px;height:34px;flex:0 0 34px;display:grid;place-items:center;border:1px solid #3d3d3d;box-sizing:border-box}' +
        '#phx-sup-menu .ic svg{width:18px;height:18px;display:block}' +
        '#phx-sup-menu .tx{min-width:0;flex:1}' +
        '#phx-sup-menu .tx b{display:block;font-weight:400;white-space:nowrap}' +
        '#phx-sup-menu .tx small{display:block;font:10px/1.3 Arial,sans-serif;letter-spacing:.4px;color:#8a8a8a;margin-top:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
        '#phx-sup-menu .ar{color:#FD4B03;font-size:14px}' +
        '#phx-sup-menu .dot{display:inline-block;width:6px;height:6px;border-radius:50%;background:#2bd96b;margin-right:5px;box-shadow:0 0 6px #2bd96b;vertical-align:1px}' +
        '#phx-support-btn.act{filter:brightness(1.25)}' +
        '@media (max-width:600px){#phx-sup-menu{right:12px;bottom:66px;width:min(250px,calc(100vw - 24px))}}' +
        /* 06.12.2026: on phones the SUPPORT button and its menu hide while a cabinet window is open (they covered the Confirm button) */
        '@media (max-width:900px){html:has(.phx-iok.on) #phx-support-btn,html:has(.phx-iok.on) #phx-sup-menu,html:has(.phx-slm.on) #phx-support-btn,html:has(.phx-slm.on) #phx-sup-menu,html:has(.phx-qrz) #phx-support-btn,html:has(.phx-qrz) #phx-sup-menu,html.phx-noscroll #phx-support-btn,html.phx-noscroll #phx-sup-menu{display:none !important}}';
      document.head.appendChild(sc);
      var m = document.createElement('div');
      m.id = 'phx-sup-menu'; m.setAttribute('role', 'menu');
      m.innerHTML = '<div class="t">CHOOSE SUPPORT</div>' +
        '<a role="menuitem" data-k="chat"><span class="ic"><svg viewBox="0 0 24 24"><path fill="#FD4B03" d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-5 4v-4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm3 6.5a1.5 1.5 0 1 0 0 .01zm5 0a1.5 1.5 0 1 0 0 .01zm5 0a1.5 1.5 0 1 0 0 .01z"/></svg></span>' +
        '<span class="tx"><b>LIVE CHAT</b><small><i class="dot"></i>Online \u00B7 here on the site</small></span><span class="ar">\u203A</span></a>' +
        '<a role="menuitem" data-k="tg" href="' + TG + '" target="_blank" rel="noopener"><span class="ic"><svg viewBox="0 0 24 24"><path fill="#2AABEE" d="M21.9 4.3 18.7 19.4c-.2 1.1-.9 1.3-1.8.8l-4.9-3.6-2.4 2.3c-.3.3-.5.5-1 .5l.4-5 9.1-8.2c.4-.4-.1-.6-.6-.2L6.2 13.1l-4.8-1.5c-1-.3-1.1-1 .2-1.5L20.5 2.9c.9-.3 1.6.2 1.4 1.4z"/></svg></span>' +
        '<span class="tx"><b>TELEGRAM</b><small>' + TGN + '</small></span><span class="ar">\u203A</span></a>';
      document.body.appendChild(m);
      var GLS = '01#%$\u25B2\u25BC/AIX<>';
      var dec = function(el, d){
        var fin = el.getAttribute('data-t') || el.textContent; el.setAttribute('data-t', fin);
        var f = 0, n = fin.length;
        clearInterval(el._t);
        el._t = setInterval(function(){
          f++; var o = '';
          for (var i = 0; i < n; i++) {
            var s = d + i * 1.2;
            o += (fin[i] === ' ' || f >= s + 6) ? fin[i] : (f >= s ? GLS.charAt((Math.random() * GLS.length) | 0) : '\u00A0');
          }
          el.textContent = o;
          if (f >= d + n * 1.2 + 6) { clearInterval(el._t); el.textContent = fin; }
        }, 35);
      };
      var open = function(){
        m.classList.add('open'); b.classList.add('act');
        dec(m.querySelector('.t'), 0);
        [].forEach.call(m.querySelectorAll('.tx b'), function(e, i){ dec(e, 4 + i * 6); });
      };
      var close = function(){ m.classList.remove('open'); b.classList.remove('act'); };
      b.onclick = function(e){ e.stopPropagation(); if (m.classList.contains('open')) close(); else open(); };
      m.querySelector('[data-k="chat"]').onclick = function(e){ e.preventDefault(); close(); window.phxChat(); };
      m.querySelector('[data-k="tg"]').addEventListener('click', function(){ setTimeout(close, 150); });
      document.addEventListener('click', function(e){ if (m.classList.contains('open') && !m.contains(e.target)) close(); });
      document.addEventListener('keydown', function(e){ if (e.key === 'Escape') close(); });
      var po3 = window.jivo_onOpen;
      window.jivo_onOpen = function(){ close(); if (po3) po3.apply(this, arguments); };
    })();

    /* Header menu: decode effect on hover */
    var GL='01#%$\u20AE\u25B2\u25BCAIX';
    document.querySelectorAll('.menuList > li > a').forEach(function(a){
      a.addEventListener('mouseenter',function(){
        /* letters keep a fixed width while they compute, so the menu does not jump; slower pace */
        if (typeof phxCompute === 'function') { if (!a.__phxMi) try { phxCompute([a], { step: 0.9, scr: 4, lap: 1, ms: 30 }); } catch (e) {} return; }
        if (!a.__phxW) { a.__phxW = 1; a.style.display = 'inline-block'; a.style.minWidth = a.getBoundingClientRect().width + 'px'; }
        var tn=(function(a){ var w = document.createTreeWalker(a, 4, null, false), n; while ((n = w.nextNode())) if (n.textContent.trim()) return n; return null; })(a); if(!tn) return;
        var target=tn.__phx||(tn.__phx=tn.textContent), f=0; clearInterval(a.__phxT);
        a.__phxT=setInterval(function(){ f++; tn.textContent=target.split('').map(function(ch,i){return ch===' '?' ':(i<f/2?ch:GL[(Math.random()*GL.length)|0]);}).join('');
          if(f/2>=target.length){clearInterval(a.__phxT); tn.textContent=target;} },60);
      });
    });

    /* Header Sign up / Log in buttons: same compute effect as the menu (once on load and on hover) */
    (function(){
      var bs = [].slice.call(document.querySelectorAll('.siteHeader .headerRight .themeBtn'));
      if (!bs.length) return;
      bs.forEach(function(a){
        a.addEventListener('mouseenter', function(){ if (typeof phxCompute === 'function' && !a.__phxMi) try { phxCompute([a], { step: 2.2, scr: 9, lap: 1, ms: 55 }); } catch (e) {} });
      });
      setTimeout(function(){ if (typeof phxCompute === 'function') try { phxCompute(bs.filter(function(a){ return a.offsetParent; }), { step: 1.8, scr: 8, lap: 0.6, ms: 50 }); } catch (e) {} }, 1200);
    })();

    /* Site-wide pulse rail on the left (desktop): a node per section, orange fill = scroll progress, label computes on hover, click scrolls */
    (function(){
      if (innerWidth < 1200 || !(window.matchMedia && matchMedia('(pointer:fine)').matches)) return;
      var css = document.createElement('style');
      css.textContent = '#phx-rail{position:fixed;top:100px;bottom:36px;width:14px;z-index:60;pointer-events:none;transition:opacity .4s}' +
        '#phx-rail.off{opacity:0;visibility:hidden}' +
        '#phx-rail .ln,#phx-rail .fl{position:absolute;left:6px;top:0;width:2px}' +
        '#phx-rail .ln{bottom:0;background:linear-gradient(180deg,rgba(255,255,255,.18),rgba(255,255,255,.05))}' +
        '#phx-rail .fl{height:0;background:linear-gradient(180deg,rgba(253,75,3,.3),#FD4B03);box-shadow:0 0 8px rgba(253,75,3,.8)}' +
        '#phx-rail .hd{position:absolute;left:2px;top:0;width:10px;height:10px;margin-top:-5px;border-radius:50%;background:#fff;box-shadow:0 0 0 3px #FD4B03,0 0 14px #FD4B03;z-index:2}' +
        '#phx-rail .hd::after{content:"";position:absolute;left:-3px;top:-3px;right:-3px;bottom:-3px;border-radius:50%;border:2px solid #FD4B03;animation:phxRp 1.6s ease-out infinite}' +
        '@keyframes phxRp{0%{transform:scale(1);opacity:.9}100%{transform:scale(2.8);opacity:0}}' +
        '#phx-rail .nd{position:absolute;left:3px;width:8px;height:8px;margin-top:-4px;border-radius:50%;background:#1b1b1b;box-shadow:inset 0 0 0 2px #4a4a4a;pointer-events:auto;cursor:pointer;transition:background .3s,box-shadow .3s}' +
        '#phx-rail .nd::before{content:"";position:absolute;left:-8px;top:-8px;right:-8px;bottom:-8px}' +
        '#phx-rail .nd.on{background:#FD4B03;box-shadow:0 0 0 3px rgba(253,75,3,.22),0 0 10px #FD4B03}' +
        '#phx-rail .nd.hit{animation:phxNh .7s ease-out}' +
        '@keyframes phxNh{0%{box-shadow:0 0 0 0 rgba(253,75,3,.9),0 0 10px #FD4B03}100%{box-shadow:0 0 0 16px rgba(253,75,3,0),0 0 10px #FD4B03}}' +
        '#phx-rail .nd span{position:absolute;left:22px;top:50%;transform:translate(-6px,-50%);opacity:0;white-space:nowrap;padding:7px 10px;font:11px/1 "Nasalization Rg",Arial,sans-serif;letter-spacing:2px;color:#fff;' +
        'background:rgba(14,14,14,.94);box-shadow:inset 0 0 0 1px rgba(253,75,3,.7);transition:opacity .25s,transform .25s;pointer-events:none}' +
        '#phx-rail .nd:hover span{opacity:1;transform:translate(0,-50%)}';
      document.head.appendChild(css);
      var rail = document.createElement('div'); rail.id = 'phx-rail'; rail.className = 'off';
      rail.innerHTML = '<i class="ln"></i><i class="fl"></i><b class="hd"></b>';
      document.body.appendChild(rail);
      var fl = rail.querySelector('.fl'), hd = rail.querySelector('.hd'), nodes = [], secs = [], last = -1;
      var hero = document.querySelector('.pageWrapper > section.hero');
      var label = function(s){
        var h = s.querySelector('h1,h2,h3'), t = (h ? h.textContent : '').replace(/\s+/g, ' ').trim();
        if (!t && s.tagName === 'FOOTER') t = 'CONTACTS';
        t = t.split(/ [-\u2013\u2014|] |: /)[0];
        if (t.length > 30) t = t.slice(0, 28).replace(/\s+\S*$/, '') + '...';
        return t.toUpperCase();
      };
      var place = function(){
        var cn = document.querySelector('.pageWrapper .container'), gut = cn ? parseFloat(getComputedStyle(cn).paddingLeft) || 0 : 0;
        if (gut < 120 || !secs.length) { rail.classList.add('off'); return; }
        var top = hero ? Math.max(100, hero.getBoundingClientRect().bottom + 24) : 100, H = innerHeight - top - 36;
        if (H < 120) { rail.classList.add('off'); return; }
        rail.style.left = Math.round(gut / 2 - 7) + 'px'; rail.style.top = top + 'px'; rail.classList.remove('off');
        var D = Math.max(1, document.documentElement.scrollHeight - innerHeight), p = Math.min(1, Math.max(0, scrollY / D)), cur = 0;
        fl.style.height = (p * H) + 'px'; hd.style.top = (p * H) + 'px';
        secs.forEach(function(s, i){
          var y = Math.min(1, Math.max(0, (s.getBoundingClientRect().top + scrollY) / D)) * H, on = p * H >= y - 1;
          nodes[i].style.top = y + 'px'; nodes[i].classList.toggle('on', on); if (on) cur = i;
        });
        if (cur !== last) { if (last >= 0) { var n = nodes[cur]; n.classList.remove('hit'); void n.offsetWidth; n.classList.add('hit'); } last = cur; }
      };
      var build = function(){
        secs = [].slice.call(document.querySelectorAll('.pageWrapper > section, .pageWrapper > footer')).filter(function(s){ return s.offsetHeight > 150; });
        nodes.forEach(function(n){ n.remove(); }); nodes = []; last = -1;
        secs.forEach(function(s, i){
          var n = document.createElement('a'); n.className = 'nd'; n.href = '#'; n.innerHTML = '<span></span>';
          n.addEventListener('mouseenter', function(){
            var sp = n.firstChild; if (sp.__phxMi) return;
            sp.textContent = label(s);
            if (typeof phxCompute === 'function') try { phxCompute([sp], { step: 1.6, scr: 7, lap: 0.5, ms: 40 }); } catch (e) {}
          });
          n.addEventListener('click', function(e){ e.preventDefault(); scrollTo({ top: Math.max(0, s.getBoundingClientRect().top + scrollY - (i ? 90 : 0)), behavior: 'smooth' }); });
          rail.appendChild(n); nodes.push(n);
        });
        place();
      };
      var tk = 0;
      window.addEventListener('scroll', function(){ if (!tk) tk = requestAnimationFrame(function(){ tk = 0; place(); }); }, { passive: true });
      window.addEventListener('resize', place);
      build(); setTimeout(build, 2500); setTimeout(build, 7000);
    })();

    /* Header icon buttons (PDF, YouTube, language, Telegram): "generate" with a scan reveal, once on load and on hover */
    (function(){
      return; /* 13.12.2026: «generation» effect removed (heavy) */
      var css = document.createElement('style');
      css.textContent = '.phx-gn{position:relative}' +
        '.phx-gn .phx-sc{position:absolute;left:-2px;right:-2px;top:0;height:2px;background:#FD4B03;box-shadow:0 0 8px #FD4B03,0 0 2px #fff;opacity:0;pointer-events:none;z-index:3}' +
        '.phx-gn.go .phx-sc{animation:phxScn .7s linear}' +
        '.phx-gn.go > :not(.phx-sc){animation:phxGen .7s steps(7) both}' +
        '@keyframes phxScn{0%{top:0;opacity:1}90%{opacity:1}100%{top:100%;opacity:0}}' +
        '@keyframes phxGen{0%{clip-path:inset(0 0 100% 0);filter:brightness(1.8) drop-shadow(0 0 4px #FD4B03)}50%{clip-path:inset(0 0 40% 0);transform:translateX(-1px)}70%{transform:translateX(1px)}100%{clip-path:inset(0);filter:none;transform:none}}';
      document.head.appendChild(css);
      var GLs = '01#%$<>/AIX';
      var run = function(b){
        if (b.__gn) return; b.__gn = 1;
        b.classList.remove('go'); void b.offsetWidth; b.classList.add('go');
        var tn = b.__tn;
        if (tn) {
          var fin = b.__tx, f = 0, t = setInterval(function(){
            f++; tn.textContent = fin.split('').map(function(c, i){ return c === ' ' || i < f / 2 ? c : GLs[(Math.random() * GLs.length) | 0]; }).join('');
            if (f / 2 >= fin.length) { clearInterval(t); tn.textContent = fin; }
          }, 70);
        }
        setTimeout(function(){ b.__gn = 0; b.classList.remove('go'); }, 750);
      };
      var setup = function(){
        var list = [].slice.call(document.querySelectorAll('.siteHeader .fileLink a, .siteHeader .headerRight a[href*="youtube.com"], .siteHeader .langHead, .siteHeader .phx-tgb'));
        list.forEach(function(b){
          if (b.__gs) return; b.__gs = 1;
          b.classList.add('phx-gn'); var s = document.createElement('i'); s.className = 'phx-sc'; b.appendChild(s);
          if (b.classList.contains('langHead')) { var w = document.createTreeWalker(b, 4, null, false), n; while ((n = w.nextNode())) if (n.textContent.trim()) { b.__tn = n; b.__tx = n.textContent; break; } }
          b.addEventListener('mouseenter', function(){ run(b); });
        });
        return list;
      };
      setTimeout(function(){ setup().forEach(function(b, i){ if (b.offsetParent) setTimeout(function(){ run(b); }, i * 160); }); }, 1400);
    })();

    /* Hero pulses: small light impulses run exactly along the glowing fibers (traced from the picture) - from the city up into the chip
       and from the chip out to the panels; a dot walks the ECG line left to right, each heartbeat spike it climbs sends a burst up from the city */
    (function(){
      return; /* 13.12.2026: hero pulses removed — they kept the CPU busy all the time */
      if (!CONFIG.heroImage) return;
      if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      var DATA = {"e1":[0,0.3996,0.0806,0.3996,0.0813,0.3987,0.1125,0.3987,0.1138,0.3996,0.1156,0.394,0.1163,0.394,0.1187,0.409,0.1194,0.4053,0.1194,0.4146,0.12,0.4109,0.12,0.3996,0.1206,0.4034,0.1206,0.394,0.1212,0.3977,0.1212,0.3884,0.1219,0.3921,0.1219,0.3809,0.1225,0.3846,0.1225,0.3734,0.1231,0.379,0.1231,0.3659,0.1237,0.364,0.1237,0.3752,0.1244,0.3809,0.1244,0.3659,0.125,0.3734,0.125,0.3884,0.1256,0.3959,0.1256,0.3809,0.1263,0.3884,0.1263,0.4034,0.1269,0.3977,0.1269,0.4109,0.1275,0.4034,0.1275,0.4203,0.1281,0.4259,0.1281,0.4109,0.1288,0.4109,0.1288,0.4221,0.1294,0.4165,0.1294,0.4053,0.13,0.4015,0.13,0.4109,0.1306,0.4015,0.1319,0.3959,0.1338,0.4006,0.135,0.3996,0.1675,0.3996,0.1681,0.4006,0.1862,0.3996,0.1875,0.4006,0.1944,0.3987,0.1969,0.4006,0.1981,0.3996,0.2044,0.4006,0.205,0.3996,0.2387,0.3996,0.2406,0.394,0.2425,0.3996,0.2431,0.3996,0.2431,0.409,0.2437,0.4128,0.2437,0.4034,0.2444,0.4034,0.2444,0.4165,0.245,0.4165,0.245,0.4034,0.2456,0.3959,0.2456,0.4128,0.2462,0.4053,0.2462,0.3902,0.2469,0.3977,0.2469,0.3827,0.2475,0.3752,0.2475,0.3921,0.2481,0.3827,0.2481,0.3677,0.2487,0.3602,0.2487,0.3771,0.2494,0.3696,0.2494,0.3527,0.25,0.3452,0.25,0.364,0.2506,0.3659,0.2506,0.3452,0.2512,0.3527,0.2512,0.3734,0.2519,0.3809,0.2519,0.3621,0.2525,0.3734,0.2525,0.3902,0.2531,0.3996,0.2531,0.3809,0.2537,0.3902,0.2537,0.4109,0.2544,0.4203,0.2544,0.3996,0.255,0.4053,0.255,0.4315,0.2556,0.4296,0.2556,0.4015,0.2562,0.4015,0.2562,0.424,0.2569,0.4184,0.2569,0.4034,0.2575,0.4015,0.2575,0.4128,0.2581,0.4071,0.2581,0.3959,0.2587,0.394,0.2587,0.4034,0.2594,0.4015,0.2594,0.3921,0.26,0.3959,0.2619,0.4006,0.2631,0.3996,0.2781,0.3996,0.2787,0.3987,0.2844,0.3987,0.285,0.3996,0.2919,0.3996,0.2925,0.3987,0.2963,0.3987,0.2969,0.3996,0.2994,0.3987,0.3056,0.3987,0.3063,0.3996,0.3137,0.3996,0.3144,0.3987,0.3169,0.3996,0.3231,0.3996,0.3237,0.3987,0.325,0.3996,0.3287,0.3987,0.3481,0.3996,0.3488,0.3987,0.3525,0.3987,0.3544,0.3996,0.3569,0.3921,0.3575,0.3931,0.3588,0.3996,0.3594,0.3977,0.3594,0.4071,0.36,0.4109,0.36,0.4015,0.3606,0.4053,0.3606,0.4165,0.3613,0.4203,0.3613,0.409,0.3619,0.4071,0.3619,0.424,0.3625,0.4203,0.3625,0.3996,0.3631,0.394,0.3631,0.4128,0.3638,0.4053,0.3638,0.3865,0.3644,0.3771,0.3644,0.3977,0.365,0.3902,0.365,0.3677,0.3656,0.3565,0.3656,0.3827,0.3663,0.3734,0.3663,0.3471,0.3669,0.3396,0.3669,0.3659,0.3675,0.3583,0.3675,0.3321,0.3681,0.3265,0.3681,0.3583,0.3688,0.3621,0.3688,0.3283,0.3694,0.3358,0.3694,0.3659,0.37,0.3752,0.37,0.3452,0.3706,0.3565,0.3706,0.3846,0.3713,0.394,0.3713,0.3659,0.3719,0.3752,0.3719,0.4053,0.3725,0.4146,0.3725,0.3865,0.3731,0.394,0.3731,0.4259,0.3738,0.4371,0.3738,0.4015,0.3744,0.4146,0.3744,0.4465,0.375,0.4484,0.375,0.4146,0.3756,0.4128,0.3756,0.4447,0.3762,0.4371,0.3762,0.4109,0.3769,0.4071,0.3769,0.4296,0.3775,0.4221,0.3775,0.4015,0.3781,0.3996,0.3781,0.4146,0.3787,0.4071,0.3787,0.3977,0.3794,0.4015,0.3794,0.3921,0.38,0.3884,0.38,0.3996,0.3806,0.3902,0.3812,0.3884,0.3837,0.3968,0.3856,0.3996,0.4063,0.3996,0.4069,0.3987,0.4088,0.3996,0.4138,0.3996,0.4144,0.3987,0.415,0.3996,0.4194,0.3996,0.42,0.3987,0.4219,0.3996,0.4231,0.3987,0.4244,0.3996,0.4325,0.3996,0.4331,0.3987,0.4369,0.3987,0.4375,0.3996,0.4713,0.3996,0.4719,0.3987,0.4756,0.3987,0.4781,0.3996],"e2":[0.6281,0.3996,0.6637,0.3996,0.6669,0.3893,0.6681,0.3959,0.6687,0.3959,0.6687,0.4053,0.6694,0.3996,0.6694,0.4146,0.67,0.4221,0.67,0.4015,0.6713,0.4053,0.6713,0.4371,0.6719,0.4447,0.6719,0.409,0.6725,0.4128,0.6725,0.4465,0.6731,0.439,0.6731,0.3996,0.6737,0.394,0.6737,0.4278,0.6744,0.4165,0.6744,0.3884,0.675,0.3734,0.675,0.4071,0.6756,0.3996,0.6756,0.3677,0.6763,0.3583,0.6763,0.3865,0.6769,0.3771,0.6769,0.349,0.6775,0.3396,0.6775,0.3696,0.6781,0.3677,0.6781,0.334,0.6787,0.334,0.6787,0.3659,0.6794,0.3677,0.6794,0.3396,0.68,0.3452,0.68,0.3752,0.6806,0.3827,0.6806,0.3527,0.6813,0.3621,0.6813,0.3846,0.6819,0.3959,0.6819,0.3696,0.6825,0.379,0.6825,0.4015,0.6831,0.4071,0.6831,0.3865,0.6837,0.3865,0.6844,0.3996,0.6844,0.4221,0.685,0.4259,0.685,0.4015,0.6856,0.4015,0.6856,0.4221,0.6863,0.4184,0.6863,0.3996,0.6869,0.3977,0.6869,0.4146,0.6875,0.409,0.6875,0.3977,0.6881,0.3959,0.6881,0.4053,0.6887,0.3977,0.6894,0.4015,0.6894,0.3902,0.69,0.3902,0.69,0.4015,0.6906,0.4015,0.6906,0.3921,0.6913,0.394,0.6913,0.4034,0.6919,0.4034,0.6919,0.394,0.6925,0.3996,0.6931,0.4006,0.6937,0.3996,0.72,0.3996,0.7206,0.3987,0.7556,0.4006,0.7575,0.3959,0.7588,0.3996,0.7594,0.3996,0.7594,0.409,0.76,0.4071,0.7606,0.4015,0.7606,0.4146,0.7612,0.4109,0.7612,0.3996,0.7619,0.4053,0.7619,0.394,0.7625,0.3996,0.7625,0.3884,0.7631,0.394,0.7631,0.3809,0.7638,0.3865,0.7638,0.3734,0.7644,0.3677,0.7644,0.3809,0.765,0.3827,0.765,0.3677,0.7656,0.3734,0.7656,0.3902,0.7662,0.3977,0.7662,0.3809,0.7669,0.3884,0.7669,0.4053,0.7675,0.4146,0.7675,0.3959,0.7681,0.4015,0.7681,0.4203,0.7688,0.424,0.7688,0.4015,0.7694,0.4015,0.7694,0.4203,0.77,0.4146,0.77,0.4015,0.7706,0.3996,0.7706,0.409,0.7712,0.4053,0.7712,0.3959,0.7744,0.4015,0.775,0.4006,0.7963,0.4006,0.7969,0.3996,0.8056,0.4006,0.81,0.3987,0.8119,0.3996,0.8137,0.3987,0.8656,0.3987,0.8675,0.394,0.8681,0.3949,0.8688,0.3987,0.8712,0.4165,0.8712,0.4053,0.8719,0.409,0.8719,0.3977,0.8725,0.4034,0.8725,0.3921,0.8731,0.3959,0.8731,0.3846,0.8738,0.3902,0.8738,0.3771,0.8744,0.3827,0.8744,0.3696,0.875,0.364,0.875,0.3771,0.8756,0.3715,0.8756,0.3583,0.8762,0.3565,0.8762,0.3734,0.8769,0.379,0.8769,0.364,0.8775,0.3715,0.8775,0.3865,0.8781,0.394,0.8781,0.379,0.8788,0.3865,0.8788,0.4034,0.8794,0.4109,0.8794,0.3959,0.88,0.4034,0.88,0.4203,0.8806,0.4259,0.8806,0.409,0.8812,0.4109,0.8812,0.424,0.8819,0.4184,0.8819,0.4053,0.8825,0.4015,0.8825,0.4128,0.8831,0.4071,0.8831,0.3977,0.8838,0.394,0.8838,0.4034,0.8844,0.3959,0.885,0.394,0.8869,0.3996,0.8881,0.3987,0.9994,0.3996,1,0.3977],"roots":[[0.4466,0.7232,0.4484,0.7219,0.4532,0.7133,0.4644,0.6753,0.4806,0.6371,0.5071,0.5954,0.5115,0.5851,0.518,0.5649,0.5224,0.5466,0.525,0.5257,0.524,0.515],[0.4467,0.7231,0.4534,0.7131,0.4574,0.7014,0.4632,0.6792,0.4776,0.6433,0.4856,0.6286,0.5055,0.5972,0.513,0.5805,0.5182,0.5642,0.5225,0.5458,0.5244,0.5361,0.527,0.515],[0.4981,0.6913,0.4995,0.6879,0.5028,0.6742,0.5089,0.6609,0.5137,0.6525,0.5207,0.6441,0.5271,0.6325,0.5319,0.6152,0.5351,0.6014,0.5394,0.5703,0.5422,0.5318,0.542,0.515],[0.7571,0.8167,0.7483,0.8071,0.7333,0.8056,0.7315,0.8039,0.7253,0.7916,0.7217,0.788,0.6871,0.7627,0.6648,0.7551,0.6408,0.7427,0.6336,0.7359,0.6263,0.7318,0.6152,0.7359,0.5943,0.7108,0.5909,0.7058,0.5835,0.6887,0.5787,0.6715,0.5723,0.6437,0.5626,0.6094,0.5582,0.5847,0.5567,0.5626,0.551,0.515],[0.5771,0.8361,0.5763,0.8251,0.5746,0.8152,0.5672,0.7981,0.5591,0.784,0.5557,0.7705,0.5541,0.7603,0.5542,0.7379,0.5563,0.7222,0.5576,0.7058,0.5558,0.6329,0.5545,0.605,0.554,0.515],[0.5747,0.8564,0.5766,0.8346,0.5765,0.829,0.5751,0.8185,0.5697,0.8032,0.5599,0.7863,0.5563,0.7735,0.5545,0.7637,0.5542,0.7412,0.5577,0.7033,0.5568,0.6584,0.5537,0.5859,0.5535,0.5409,0.557,0.515],[0.6225,0.676,0.6144,0.6615,0.6075,0.6531,0.6009,0.6425,0.5781,0.5934,0.5718,0.5725,0.5686,0.5585,0.5657,0.5319,0.566,0.515],[0.6225,0.676,0.5993,0.6392,0.5797,0.5956,0.5728,0.5766,0.5692,0.5636,0.5673,0.5477,0.5671,0.5421,0.569,0.5263,0.569,0.515]],"ups":[[0.626,0.182,0.6415,0.1624,0.6509,0.1627,0.6564,0.1653,0.6725,0.1808,0.6787,0.1933,0.6839,0.2094,0.6857,0.2191],[0.479,0.266,0.4753,0.267,0.4718,0.2713,0.4699,0.271,0.461,0.2633,0.447,0.2353,0.4384,0.2133,0.4321,0.1927],[0.479,0.278,0.4645,0.2666,0.4529,0.2485,0.4398,0.2169,0.4319,0.1928],[0.626,0.29,0.6333,0.2856,0.6397,0.2738,0.6518,0.2589,0.6635,0.241,0.6681,0.2313,0.6778,0.2049,0.6904,0.1805,0.6938,0.176,0.6976,0.1758,0.7101,0.1644,0.7175,0.1607],[0.479,0.314,0.4665,0.3253,0.4461,0.3326,0.4329,0.3324,0.4255,0.3292,0.4164,0.3229,0.4075,0.314,0.3993,0.3008,0.3915,0.2851,0.3757,0.2451,0.3696,0.2324,0.3581,0.2136,0.3442,0.1968,0.3277,0.1859,0.309,0.1854,0.2961,0.1932,0.2857,0.2053],[0.626,0.314,0.6311,0.3211,0.6355,0.3313,0.6392,0.3316,0.6446,0.327,0.6509,0.3145,0.6592,0.2919,0.6641,0.2837,0.6748,0.2522,0.6864,0.2235,0.6911,0.2146,0.6983,0.2079,0.7076,0.2074,0.713,0.203,0.7257,0.213],[0.479,0.326,0.4773,0.3236,0.4736,0.3224,0.4642,0.3222,0.4571,0.3289,0.4515,0.3318,0.4347,0.3323,0.4235,0.3279,0.4162,0.3228,0.404,0.3082,0.396,0.2939,0.374,0.2414,0.3612,0.2179,0.3439,0.1966,0.3292,0.1871,0.3086,0.1854,0.3032,0.19,0.2958,0.1931,0.2854,0.2053],[0.626,0.326,0.6293,0.3312,0.633,0.3324,0.6441,0.327,0.649,0.3186,0.6572,0.2958,0.6652,0.2809,0.6743,0.2526,0.6861,0.2251,0.6926,0.2138,0.6998,0.2075,0.7025,0.1998,0.7061,0.1973,0.708,0.1981,0.7206,0.209,0.7237,0.215,0.7256,0.2154],[0.479,0.338,0.4736,0.3339,0.4699,0.3358,0.434,0.3678],[0.626,0.338,0.6314,0.3334,0.6425,0.3285,0.6507,0.3147,0.6681,0.2723,0.6803,0.2374,0.691,0.2146,0.6981,0.2076,0.7075,0.2074,0.7128,0.2028,0.7256,0.2123],[0.479,0.434,0.4753,0.4325,0.4735,0.4338,0.4666,0.4424,0.454,0.467,0.4452,0.4881]]};
      var IW = 3072, IH = 1024, MC = [1455, -221, 880, 1467]; /* full image size, crop rect used for hero-w-m.webp */
      var BL = .402, CX = .551, CY = .31;
      var pts = function(f){ var a = []; for (var i = 0; i < f.length; i += 2) a.push([f[i], f[i + 1]]); return a; };
      var mk = function(p){ var c = [0], L = 0; for (var i = 1; i < p.length; i++) { L += Math.hypot((p[i][0] - p[i-1][0]) * IW, (p[i][1] - p[i-1][1]) * IH); c.push(L); } return { p: p, c: c, L: L || 1 }; };
      var at = function(P, s){ var d = s * P.L, c = P.c, i = 1; while (i < c.length - 1 && c[i] < d) i++; var a = P.p[i-1], b = P.p[i], f = (d - c[i-1]) / ((c[i] - c[i-1]) || 1); f = Math.max(0, Math.min(1, f)); return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]; };
      var ROOTS = DATA.roots.map(function(f){ return mk(pts(f)); }), OUT = DATA.ups.map(function(f){ return mk(pts(f)); });
      var E1 = mk(pts(DATA.e1)), E2 = mk(pts(DATA.e2)), GAP = (E2.p[0][0] - E1.p[E1.p.length - 1][0]) * IW, TOT = E1.L + GAP + E2.L;
      /* heartbeat spikes: runs of ECG points far from the baseline, as arc-length ranges on the whole walk */
      var SPK = [];
      [[E1, 0], [E2, E1.L + GAP]].forEach(function(q){
        var P = q[0], s0 = -1;
        P.p.forEach(function(pt, i){ var far = Math.abs(pt[1] - BL) > .012; if (far && s0 < 0) s0 = i; if ((!far || i === P.p.length - 1) && s0 >= 0) { var a = Math.max(0, s0 - 1), b = i; SPK.push({ a: q[1] + P.c[a], b: q[1] + P.c[b], P: P, i0: a, i1: b, h: 0 }); s0 = -1; } });
      });
      var start = function(pic){
        var img = pic.querySelector('img'); if (!img) return;
        var cs = document.createElement('style');
        cs.textContent = '.heroVisual .phx-hero-pic canvas.phx-hp{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;opacity:0;transition:opacity 1.2s ease}.heroVisual .phx-hero-pic.ld canvas.phx-hp{opacity:1}';
        document.head.appendChild(cs);
        var cv = document.createElement('canvas'); cv.className = 'phx-hp'; pic.appendChild(cv);
        var g = cv.getContext('2d'), W = 0, H = 0, D = 1, map = null, k = 1, run = false, last = 0, walk = 0;
        var pulses = [], chip = 0, flashes = [], nextAmb = 500, nextOut = 2200, fired = {};
        var layout = function(){
          W = pic.clientWidth; H = pic.clientHeight; D = Math.min(window.devicePixelRatio || 1, 2);
          cv.width = Math.round(W * D); cv.height = Math.round(H * D); g.setTransform(D, 0, 0, D, 0, 0);
          var mob = (img.currentSrc || '').indexOf('hero-w-m') >= 0, iw = mob ? MC[2] : IW, ih = mob ? MC[3] : IH;
          var op = (getComputedStyle(img).objectPosition || '50% 50%').split(' '), px = (parseFloat(op[0]) || 50) / 100, py = (parseFloat(op[1]) || 50) / 100;
          var s = Math.max(W / iw, H / ih), dw = iw * s, dh = ih * s, ox = (W - dw) * px, oy = (H - dh) * py;
          k = Math.max(.55, Math.min(1.3, dw / 2000));
          map = function(p){ var nx = mob ? (p[0] * IW - MC[0]) / MC[2] : p[0], ny = mob ? (p[1] * IH - MC[1]) / MC[3] : p[1]; return [ox + nx * dw, oy + ny * dh]; };
        };
        var add = function(P, dur, out){ pulses.push({ P: P, t: 0, d: dur, o: out }); };
        var root = function(){ add(ROOTS[(Math.random() * ROOTS.length) | 0], 1700 + Math.random() * 800, 0); };
        var dot = function(x, y, r, a){
          var gr = g.createRadialGradient(x, y, 0, x, y, r * 3.2);
          gr.addColorStop(0, 'rgba(255,240,220,' + a + ')'); gr.addColorStop(.3, 'rgba(255,150,50,' + (a * .75) + ')'); gr.addColorStop(1, 'rgba(253,75,3,0)');
          g.fillStyle = gr; g.beginPath(); g.arc(x, y, r * 3.2, 0, 6.2832); g.fill();
        };
        var line = function(P, i0, i1, a){
          g.strokeStyle = 'rgba(255,190,120,' + a + ')'; g.lineWidth = 1.6 * k; g.shadowColor = '#FD4B03'; g.shadowBlur = 10 * k; g.beginPath();
          for (var i = i0; i <= i1; i++) { var q = map(P.p[i]); if (i === i0) g.moveTo(q[0], q[1]); else g.lineTo(q[0], q[1]); }
          g.stroke(); g.shadowBlur = 0;
        };
        var ecgAt = function(d){ if (d <= E1.L) return at(E1, d / E1.L); if (d < E1.L + GAP) return null; return at(E2, Math.min(1, (d - E1.L - GAP) / E2.L)); };
        var frame = function(ts){
          if (!run) return;
          var dt = last ? Math.min(60, ts - last) : 16; last = ts;
          if (cv.width !== Math.round(pic.clientWidth * D) || cv.height !== Math.round(pic.clientHeight * D)) layout();
          g.clearRect(0, 0, W, H); g.globalCompositeOperation = 'lighter';
          var w0 = walk; walk = (walk + dt * TOT / 16000) % TOT; if (walk < w0) fired = {};
          SPK.forEach(function(S, i){ if (!fired[i] && walk >= S.a) { fired[i] = 1; flashes.push({ S: S, t: 0 }); root(); root(); root(); } });
          if (!fired.c && walk >= E1.L + GAP / 2) { fired.c = 1; chip = 1; OUT.forEach(function(P){ add(P, 1500 + Math.random() * 700, 1); }); }
          nextAmb -= dt; if (nextAmb <= 0) { root(); nextAmb = 500 + Math.random() * 700; }
          nextOut -= dt; if (nextOut <= 0) { add(OUT[(Math.random() * OUT.length) | 0], 1600, 1); nextOut = 1500 + Math.random() * 1500; }
          flashes = flashes.filter(function(f){ f.t += dt; var a = 1 - f.t / 700; if (a <= 0) return false; line(f.S.P, f.S.i0, f.S.i1, a * .85); return true; });
          pulses = pulses.filter(function(Q){
            Q.t += dt; var t = Q.t / Q.d; if (t >= 1) { if (!Q.o) chip = Math.min(1, chip + .22); return false; }
            var e = t < .5 ? 2*t*t : 1 - 2*(1-t)*(1-t), fade = Math.min(1, t / .1, (1 - t) / .12);
            for (var j = 0; j < 5; j++) { var q = e - j * 12 / Q.P.L; if (q < 0) break; var pt = map(at(Q.P, q)); dot(pt[0], pt[1], (1.05 - j * .15) * k, fade * (1 - j / 5) * .95); }
            return true;
          });
          chip *= Math.pow(.965, dt / 16);
          var c = map([CX, CY]), cr = 110 * k, cg = g.createRadialGradient(c[0], c[1], 0, c[0], c[1], cr);
          cg.addColorStop(0, 'rgba(255,150,60,' + (.06 + chip * .26) + ')'); cg.addColorStop(1, 'rgba(253,75,3,0)');
          g.fillStyle = cg; g.beginPath(); g.arc(c[0], c[1], cr, 0, 6.2832); g.fill();
          for (var j = 0; j < 6; j++) { var q = ecgAt(walk - j * 7); if (!q) break; q = map(q); dot(q[0], q[1], (1.25 - j * .17) * k, 1 - j / 6); }
          g.globalCompositeOperation = 'source-over';
          requestAnimationFrame(frame);
        };
        layout(); img.addEventListener('load', layout); window.addEventListener('resize', layout);
        var vis = true, go = function(v){ if (v && !run && !document.hidden) { run = true; last = 0; requestAnimationFrame(frame); } else if (!v) run = false; };
        if ('IntersectionObserver' in window) new IntersectionObserver(function(es){ vis = es[0].isIntersecting; go(vis); }).observe(pic); else go(true);
        document.addEventListener('visibilitychange', function(){ go(vis && !document.hidden); });
      };
      var n = 0, iv = setInterval(function(){ var p = document.querySelector('.heroVisual .phx-hero-pic'); if (p) { clearInterval(iv); start(p); } else if (++n > 60) clearInterval(iv); }, 300);
    })();

    /* Hero tiles: the headline box darkens only partially and fades into the city; the grey haze over the middle city tile is removed */
    (function(){
      if (!CONFIG.heroImage) return;
      var st = document.createElement('style');
      st.textContent = '.hero .layoutItem.contentItem{background:linear-gradient(90deg,rgba(0,0,0,.82) 0%,rgba(0,0,0,.62) 36%,rgba(0,0,0,.22) 70%,rgba(0,0,0,0) 100%) !important}' +
        '.hero .layoutItem.contentItem .heroTitle,.hero .layoutItem.contentItem .bulletText{text-shadow:0 2px 16px rgba(0,0,0,.85)}' +
        '.hero .layoutItem.stubItem{background-color:transparent !important}' +
        '@media (max-width:991px){.hero .layoutItem.contentItem{background:linear-gradient(180deg,rgba(0,0,0,.2) 0%,rgba(0,0,0,.62) 45%,rgba(0,0,0,.82) 100%) !important}}';
      document.head.appendChild(st);
    })();

    /* Hide the "Elysium Russian" plan on the page (slider card + calculator dropdown item) - visual only, the plan itself stays in the system.
       The slide is removed only when it is at the end of the slider, so the other plans keep their order and the calculator stays in sync */
    (function(){
      var st = document.createElement('style');
      st.textContent = '.calcSection .choices__item[data-value*="Russian" i]{display:none !important}';
      document.head.appendChild(st);
      var run = function(){
        var sl = document.querySelector('.planSlider'); if (!sl) return;
        var sw = sl.swiper, all = [].slice.call(sl.querySelectorAll('.swiper-slide')), idx = [];
        all.forEach(function(s, i){ var n = s.querySelector('.name'); if (n && /russian/i.test(n.textContent)) idx.push(i); });
        if (!idx.length) return;
        var tail = idx.every(function(i, k){ return i === all.length - idx.length + k; });
        if (!tail) return;
        if (sw && sw.removeSlide) { try { if (sw.activeIndex >= all.length - idx.length) sw.slideTo(0, 0); sw.removeSlide(idx); return; } catch (e) {} }
        idx.forEach(function(i){ all[i].remove(); }); if (sw && sw.update) sw.update();
      };
      run(); setTimeout(run, 1500); setTimeout(run, 4000);
    })();

    /* Hero top-right tile: full-tile carousel of all plans (names "compute"), arrows / bar / swipe to browse, button goes to the plans section; no profit figures; the looping background video is removed */
    (function(){
      var tile = document.querySelector('.hero .bonusItem'), box = tile && tile.querySelector('.heroBonus'), cards = [].slice.call(document.querySelectorAll('.planSlider .planCard'));
      if (!box || !cards.length) return;
      var seen = {}, P = [];
      cards.forEach(function(c){
        var nm = c.querySelector('.name'), cn = c.querySelector('.count'); if (!nm) return;
        var n = nm.textContent.trim(); if (!n || seen[n] || /russian/i.test(n)) return; seen[n] = 1;
        var items = [].slice.call(c.querySelectorAll('.planCharItem')).map(function(it){ var a = it.querySelector('.caption'), b = it.querySelector('.value'); return [a ? a.textContent.trim() : '', b ? b.textContent.trim() : '']; });
        var im = c.querySelector('img');
        P.push({ n: n, k: cn ? cn.textContent.trim() : '', t: items[0] || ['', ''], r: items[2] || ['', ''], img: im ? (im.currentSrc || im.src) : '' });
      });
      if (!P.length) return;
      P.sort(function(a, b){ return (parseInt(a.k, 10) || 0) - (parseInt(b.k, 10) || 0); });
      /* stop and drop the looping background video */
      [].forEach.call(tile.querySelectorAll('video'), function(v){ try { v.pause(); v.removeAttribute('autoplay'); v.preload = 'none'; [].forEach.call(v.querySelectorAll('source'), function(s){ s.remove(); }); v.removeAttribute('src'); v.load(); } catch (e) {} });
      var lang = (document.documentElement.lang || 'en').slice(0, 2);
      var BTN = { ru: '\u0412\u044b\u0431\u0440\u0430\u0442\u044c \u043f\u043b\u0430\u043d', vi: 'Ch\u1ecdn g\u00f3i', th: '\u0e40\u0e25\u0e37\u0e2d\u0e01\u0e41\u0e1c\u0e19', ms: 'Pilih pelan' }[lang] || 'Choose plan';
      var sec = document.querySelector('.calcSection'), h = sec && sec.querySelector('h2,h3'), TTL = (h ? h.textContent.trim() : 'Our offers').toUpperCase();
      var css = document.createElement('style');
      css.textContent = '.hero .bonusItem video,.hero .bonusItem .phx-bv{display:none !important}.hero .bonusItem{position:relative;overflow:hidden;background:transparent !important}' +
        '.hero .layoutItem.phx-pc-host{position:relative;overflow:hidden}.hero .heroBonus.phx-pc{position:absolute !important;left:0 !important;top:0 !important;right:0 !important;bottom:0 !important;width:auto !important;height:auto !important;margin:0 !important;transform:none !important;' +
        'padding:28px 30px 26px !important;text-align:left !important;display:flex !important;flex-direction:column;justify-content:space-between;background:transparent !important;border-radius:0 !important;box-shadow:none !important;overflow:hidden;user-select:none}' +
        '.phx-pc .bg{display:none}' +
        '.phx-pc .bg.out{opacity:0;transform:scale(1.12)}' +
        '.phx-pc .sh{position:absolute;left:0;top:0;width:100%;height:100%;background:linear-gradient(315deg,rgba(0,0,0,.85) 0%,rgba(0,0,0,.62) 25%,rgba(0,0,0,.36) 50%,rgba(0,0,0,.12) 75%,rgba(0,0,0,0) 100%);pointer-events:none}.phx-pc .nm,.phx-pc .ln,.phx-pc .top{text-shadow:0 1px 3px rgba(0,0,0,.95),0 2px 16px rgba(0,0,0,.95)}' +
        '.phx-pc .top,.phx-pc .mid,.phx-pc .bot{position:relative}' +
        '.phx-pc .top{display:flex;justify-content:space-between;align-items:center;font:11px/1 "Nasalization Rg",Arial,sans-serif;letter-spacing:3px;color:#FD4B03}' +
        '.phx-pc .top b{font-weight:400;color:#9a9a9a;letter-spacing:2px}' +
        '.phx-pc .top{display:none !important}' +
        '.phx-pc .nm{margin:0 0 14px;min-height:1.1em;font:400 clamp(30px,2.8vw,52px)/1.05 "Nasalization Rg",Arial,sans-serif;letter-spacing:2px;color:#fff;text-transform:uppercase;text-shadow:0 0 22px rgba(253,75,3,.45)}' +
        '.phx-pc .nm i{font-style:normal;color:#FD4B03}' +
        '.phx-pc .mid{margin:auto 0}.phx-pc .nm{margin-bottom:20px !important}.phx-pc .ln{margin:0 0 10px;min-height:1.4em;font:17px/1.45 "Nasalization Rg",Arial,sans-serif;letter-spacing:.5px;color:#d0d0d0;max-width:92%}.phx-pc .ln em{font-style:normal}.phx-pc .ln span{color:#fff}' +
        '.phx-pc .bar{display:flex;gap:4px;margin:0 0 18px}.phx-pc .bar u{flex:1;height:14px;cursor:pointer;text-decoration:none;position:relative}' +
        '.phx-pc .bar u::after{content:"";position:absolute;left:0;right:0;top:6px;height:3px;background:rgba(255,255,255,.18);transition:background .3s,box-shadow .3s}' +
        '.phx-pc .bar u:hover::after{background:rgba(253,75,3,.6)}.phx-pc .bar u.on::after{background:#FD4B03;box-shadow:0 0 8px #FD4B03}' +
        '.phx-pc .row{display:flex;align-items:center;gap:10px}' +
        '.phx-pc .ar{width:40px;height:40px;display:flex;align-items:center;justify-content:center;cursor:pointer;color:#fff;box-shadow:inset 0 0 0 1px rgba(255,255,255,.35);transition:box-shadow .25s,color .25s,background .25s}' +
        '.phx-pc .ar:hover{box-shadow:inset 0 0 0 1px #FD4B03;color:#FD4B03;background:rgba(253,75,3,.08)}' +
        '.phx-pc .go{margin-left:auto;display:inline-flex;align-items:center;gap:10px;height:40px;padding:0 18px;cursor:pointer;font:12px/1 "Nasalization Rg",Arial,sans-serif;letter-spacing:2px;color:#141414;background:#FD4B03;text-transform:uppercase;' +
        'clip-path:polygon(8px 0,100% 0,100% calc(100% - 8px),calc(100% - 8px) 100%,0 100%,0 8px);transition:filter .25s}' +
        '.phx-pc .go:hover{filter:brightness(1.12)}' +
        '@media (max-width:767px){.hero .layoutGrid.rows-2{grid-template-columns:minmax(0,46fr) minmax(0,54fr) !important}.hero .bonusItem{min-width:0}' +
        '.hero .heroBonus.phx-pc{padding:14px 12px 12px !important}.phx-pc .top{font-size:9px;letter-spacing:1.5px}.phx-pc .nm{font-size:20px !important;letter-spacing:1px;margin:0 0 8px}' +
        '.phx-pc .ln{font-size:12px;margin:0 0 5px;max-width:none}.phx-pc .nm{margin-bottom:10px !important}.phx-pc .bar{gap:2px;margin:0 0 10px}.phx-pc .ar{width:30px;height:30px}.phx-pc .go{height:30px;padding:0 9px;font-size:9px;letter-spacing:1px;gap:5px}.phx-pc .go svg{display:none}}';
      document.head.appendChild(css);
      box.className = 'heroBonus phx-pc';
      /* desktop: the carousel sits in the lower right tile (the upper one shows the picture); on phones it stays in the upper tile */
      var host = function(){
        var b = tile.getBoundingClientRect(), low = [].slice.call(tile.parentElement.children).filter(function(e){ var r = e.getBoundingClientRect(); return e !== tile && e.classList.contains('layoutItem') && Math.abs(r.left - b.left) < 6 && r.top > b.top + 20 && r.width > 120 && r.height > 120; })[0] || tile;
        if (box.parentElement !== low) { low.classList.add('phx-pc-host'); low.appendChild(box); }
      };
      host(); window.addEventListener('resize', function(){ clearTimeout(host.t); host.t = setTimeout(host, 200); });
      var arr = function(d){ return '<svg width="14" height="14" viewBox="0 0 14 14"><path d="' + (d < 0 ? 'M9 2 4 7l5 5' : 'M5 2l5 5-5 5') + '" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>'; };
      box.innerHTML = '<i class="bg"></i><i class="sh"></i><div class="top"><span>' + TTL + '</span><b class="ix"></b></div>' +
        '<div class="mid"><div class="nm"></div><div class="ln l1"></div><div class="ln l2"></div></div>' +
        '<div class="bot"><div class="bar">' + P.map(function(){ return '<u></u>'; }).join('') + '</div>' +
        '<div class="row"><span class="ar pv">' + arr(-1) + '</span><span class="ar nx">' + arr(1) + '</span>' +
        '<span class="go">' + BTN + ' <svg width="16" height="10" viewBox="0 0 16 10"><path d="M0 5h14M10 1l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg></span></div></div>';
      var bg = box.querySelector('.bg'), ix = box.querySelector('.ix'), nm = box.querySelector('.nm'), l1 = box.querySelector('.l1'), l2 = box.querySelector('.l2'), bars = box.querySelectorAll('.bar u');
      var GL = '01#%$<>/AIX', cur = -1, hold = false, dec = 0, idle = 0;
      /* 09.12.2026: the letter-decoding runs by the clock (0.7 s per line), not by timer ticks — on busy or slow pages the ticks
         came late, the next slide cut the decoding and the lines stayed as symbols («28 working <$1Λ») */
      var tms = [], scr = function(el, txt, delay){
        var t0 = Date.now() + delay * 40, DUR = 700;
        var t = setInterval(function(){
          var k = (Date.now() - t0) / DUR; if (k < 0) return;
          if (k >= 1) { clearInterval(t); el.textContent = txt; return; }
          var n = Math.floor(k * txt.length); el.textContent = txt.split('').map(function(ch, j){ return ch === ' ' || j < n ? ch : (j < n + 5 ? GL.charAt((Math.random() * GL.length) | 0) : ''); }).join('');
        }, 40);
        tms.push(t); setTimeout(function(){ clearInterval(t); el.textContent = txt; }, delay * 40 + DUR + 60);
      };
      var esc = function(s){ return s.replace(/[&<>"]/g, function(c){ return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
      var show = function(i){
        cur = (i + P.length) % P.length; var p = P[cur];
        ix.textContent = (cur + 1 < 10 ? '0' : '') + (cur + 1) + ' / ' + (P.length < 10 ? '0' : '') + P.length;
        /* term / capital lines compute too */
        tms.forEach(clearInterval); tms = [];
        [[l1, p.t], [l2, p.r]].forEach(function(L, li){
          L[0].innerHTML = '<em></em> <span></span>';
          scr(L[0].firstChild, L[1][0], li * 4); scr(L[0].lastChild, L[1][1], 6 + li * 4);
        });
        [].forEach.call(bars, function(b, j){ b.classList.toggle('on', j === cur); });
        bg.classList.add('out'); setTimeout(function(){ if (p.img) bg.style.backgroundImage = 'url("' + p.img + '")'; bg.classList.remove('out'); }, 350);
        var fin = p.n.toUpperCase(), t0n = Date.now(); clearInterval(dec); clearTimeout(nm._end);
        dec = setInterval(function(){
          var k = (Date.now() - t0n) / 800; if (k >= 1) { clearInterval(dec); nm.textContent = fin; return; }
          var f = k * fin.length;
          nm.innerHTML = fin.split('').map(function(ch, j){ return j < f ? esc(ch) : (j < f + 4 ? '<i>' + GL.charAt((Math.random() * GL.length) | 0) + '</i>' : ''); }).join('');
        }, 45);
        nm._end = setTimeout(function(){ clearInterval(dec); nm.textContent = fin; }, 860);
      };
      /* user browsing pauses the auto-rotation for a while */
      var touch = function(){ idle = Date.now() + 9000; };
      box.querySelector('.pv').addEventListener('click', function(e){ e.stopPropagation(); touch(); show(cur - 1); });
      box.querySelector('.nx').addEventListener('click', function(e){ e.stopPropagation(); touch(); show(cur + 1); });
      [].forEach.call(bars, function(b, j){ b.addEventListener('click', function(e){ e.stopPropagation(); touch(); show(j); }); });
      box.querySelector('.go').addEventListener('click', function(e){ e.stopPropagation(); if (sec) scrollTo({ top: Math.max(0, sec.getBoundingClientRect().top + scrollY - 90), behavior: 'smooth' }); });
      var sx = null;
      box.addEventListener('touchstart', function(e){ sx = e.touches[0].clientX; }, { passive: true });
      box.addEventListener('touchend', function(e){ if (sx === null) return; var dx = e.changedTouches[0].clientX - sx; sx = null; if (Math.abs(dx) > 40) { touch(); show(cur + (dx < 0 ? 1 : -1)); } });
      box.addEventListener('mouseenter', function(){ hold = true; }); box.addEventListener('mouseleave', function(){ hold = false; });
      /* start together with the hero headline: the intro computes both at the same moment */
      box.style.opacity = '0'; box.style.transition = 'opacity .6s ease';
      var started = false, go = function(){ if (started) return; started = true; box.style.opacity = '1'; show(0); };
      var introOn = CONFIG.menuIntro === 'on' || (CONFIG.menuIntro === 'demo' && /phxdemo/.test(location.hash + location.search));
      if (window.__phxIntro || !introOn) go(); else { document.addEventListener('phx-intro', function(){ setTimeout(go, 300); }); setTimeout(go, 4500); }
      setInterval(function(){ if (!started) return; if (!hold && !document.hidden && Date.now() > idle) show(cur + 1); }, 6000); /* 09.12.2026: 6 s per plan, so the decoded text stays readable longer */
    })();

    /* Plans slider: the plan picture fills the whole card (it was cut off with an empty band at the bottom); soft shade keeps the texts readable */
    (function(){
      var st = document.createElement('style');
      st.textContent = '@media (min-width:768px){.planSlider .planCard{position:relative}.planSlider .planCard .infoLine{position:relative;z-index:2}' +
        '.planSlider .planCard .imageContainer{top:0 !important;left:0 !important;right:0 !important;bottom:0 !important;width:auto !important;height:auto !important;margin:0 !important;transform:none !important;overflow:hidden}' +
        '.planSlider .planCard .imageContainer{background:#000}.planSlider .planCard .imageContainer img{width:100% !important;height:100% !important;object-fit:contain !important;object-position:50% 50%}' +
        '.planSlider .planCard .imageContainer::after{content:"";position:absolute;left:0;top:0;right:0;bottom:0;background:linear-gradient(180deg,rgba(0,0,0,.55) 0%,rgba(0,0,0,0) 22%,rgba(0,0,0,0) 68%,rgba(0,0,0,.8) 100%);pointer-events:none}}';
      document.head.appendChild(st);
    })();

    /* Widget is ready: lets the site's early <head> snippet (html:not(.phx-ready) ...) show the header buttons again, so the old buttons / video never flash on reload */
    document.documentElement.classList.add('phx-ready');

    /* Plans slider: when the slide changes, the new plan picture is "generated from code" - a glyph scan reveals it top to bottom */
    (function(){
      var st = document.createElement('style');
      st.textContent = '.planSlider .planCard .imageContainer img.phx-gen{animation:phxImgGen 2.7s steps(30) both}' +
        '@keyframes phxImgGen{0%{clip-path:inset(0 0 100% 0);filter:brightness(2.2) saturate(0)}65%{clip-path:inset(0 0 0 0);filter:brightness(1.5) saturate(.5)}100%{clip-path:inset(0 0 0 0);filter:none}}' +
        '.planSlider .planCard .imageContainer canvas.phx-gc{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:1}';
      document.head.appendChild(st);
      var GLC = '01#%$<>/AIX';
      var fx = function(card){
        return; /* 13.12.2026: plan picture «generation» removed — it made the page hang */
        var ic = card && card.querySelector('.imageContainer'), im = ic && ic.querySelector('img'); if (!im) return;
        im.classList.remove('phx-gen'); void im.offsetWidth; im.classList.add('phx-gen');
        var old = ic.querySelector('canvas.phx-gc'); if (old) old.remove();
        var r = ic.getBoundingClientRect(), W = r.width, H = r.height; if (W < 50 || H < 50) return;
        var cv = document.createElement('canvas'), d = Math.min(window.devicePixelRatio || 1, 2); cv.className = 'phx-gc'; cv.width = Math.round(W * d); cv.height = Math.round(H * d); ic.appendChild(cv);
        var g = cv.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.font = '13px Consolas,"Courier New",monospace'; g.textAlign = 'center'; g.textBaseline = 'middle';
        var CW = 14, CH = 17, cols = Math.ceil(W / CW), rows = Math.ceil(H / CH), t0 = performance.now(), REV = 1750, OUT = 950;
        var fr = function(now){
          var el = now - t0, sp = Math.min(1, el / REV), scan = H * sp, fade = el > REV ? Math.max(0, 1 - (el - REV) / OUT) : 1;
          g.clearRect(0, 0, W, H);
          for (var y = 0; y < rows; y++) {
            var py = y * CH + CH / 2, dist = scan - py; if (dist < -CH) break;
            for (var x = 0; x < cols; x++) {
              if (Math.random() < .55) continue;
              var a = (dist < CH * 3 ? .95 : Math.max(0, .45 - dist / H * .8)) * fade; if (a <= .03) continue;
              g.fillStyle = dist < CH * 2 ? 'rgba(255,220,190,' + a + ')' : 'rgba(253,' + (90 + ((Math.random() * 60) | 0)) + ',3,' + a + ')';
              g.fillText(GLC.charAt((Math.random() * GLC.length) | 0), x * CW + CW / 2, py);
            }
          }
          if (sp < 1) {
            g.fillStyle = 'rgba(253,75,3,.9)'; g.fillRect(0, scan - 1, W, 2);
            var gr = g.createLinearGradient(0, scan - 40, 0, scan); gr.addColorStop(0, 'rgba(253,75,3,0)'); gr.addColorStop(1, 'rgba(253,75,3,.25)'); g.fillStyle = gr; g.fillRect(0, scan - 40, W, 40);
          }
          if (fade > 0) requestAnimationFrame(fr); else cv.remove();
        };
        requestAnimationFrame(fr);
      };
      var hook = function(){
        var sl = document.querySelector('.planSlider'), sw = sl && sl.swiper; if (!sw || !sw.on) return false;
        sw.on('slideChange', function(){ setTimeout(function(){ var s = sw.slides[sw.activeIndex]; fx(s && (s.classList.contains('planCard') ? s : s.querySelector('.planCard'))); }, 30); });
        return true;
      };
      if (!hook()) { var hn = 0, hv = setInterval(function(){ if (hook() || ++hn > 30) clearInterval(hv); }, 300); }
    })();

    /* Easter egg extra: while PULSE fires, a green "PULSE access" login panel appears in the left column under the live market (decorative only: nothing is sent or stored) */
    (function(){
      var css = document.createElement('style');
      css.textContent = '.phx-pl{position:absolute;z-index:50;box-sizing:border-box;padding:18px 14px;display:flex;flex-direction:column;gap:9px;background:rgba(2,14,8,.9);' +
        'box-shadow:inset 0 0 0 1px rgba(29,255,140,.55),0 0 26px rgba(29,255,140,.25);font:600 10px/1.2 Orbitron,"Nasalization Rg",Arial,sans-serif;letter-spacing:.18em;color:#9dffc9;' +
        'clip-path:inset(0 0 100% 0);opacity:0;transition:clip-path .9s cubic-bezier(.2,.8,.2,1),opacity .4s}' +
        '.phx-pl.on{clip-path:inset(0 0 0 0);opacity:1}' +
        '.phx-pl .hd{font:900 20px/1 Orbitron,"Nasalization Rg",Arial,sans-serif;letter-spacing:.14em;color:#eafff3;text-shadow:0 0 12px #1dff8c}' +
        '.phx-pl .hd small{display:block;margin-top:6px;font-size:9px;letter-spacing:.3em;color:#5dffa9;text-shadow:none}' +
        '.phx-pl canvas{width:100%;height:34px;display:block}' +
        '.phx-pl label{margin-top:4px;color:#5dffa9}' +
        '.phx-pl input{width:100%;box-sizing:border-box;padding:8px 6px;background:rgba(0,0,0,.55);border:0;border-bottom:1px solid rgba(29,255,140,.6);color:#eafff3;font:13px/1.2 Consolas,monospace;outline:none;letter-spacing:.05em}' +
        '.phx-pl input:focus{border-bottom-color:#1dff8c;box-shadow:0 6px 14px -8px #1dff8c}' +
        '.phx-pl button{margin-top:8px;padding:10px 8px;cursor:pointer;background:transparent;color:#1dff8c;border:1px solid #1dff8c;font:900 10px/1 Orbitron,"Nasalization Rg",Arial,sans-serif;letter-spacing:.2em;text-shadow:0 0 8px #1dff8c;box-shadow:0 0 12px rgba(29,255,140,.3);transition:background .2s,color .2s}' +
        '.phx-pl button:hover{background:#1dff8c;color:#02140a;text-shadow:none}' +
        '.phx-pl .msg{min-height:12px;color:#ff5d5d;text-shadow:0 0 8px #ff2d2d}.phx-pl .msg.ok{color:#9dffc9;text-shadow:0 0 8px #1dff8c}' +
        '.menuList > li.phx-la > a::before{content:"";display:inline-block;width:10px;height:12px;margin-right:7px;vertical-align:-1px;background:currentColor;filter:drop-shadow(0 0 4px #1dff8c);-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 12 14%27%3E%3Cpath d=%27M3 6.5V4.2a3 3 0 0 1 6 0v2.3%27 fill=%27none%27 stroke=%27%23000%27 stroke-width=%271.8%27/%3E%3Crect x=%271%27 y=%276%27 width=%2710%27 height=%278%27 rx=%271.5%27/%3E%3C/svg%3E") no-repeat center/contain;mask:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 12 14%27%3E%3Cpath d=%27M3 6.5V4.2a3 3 0 0 1 6 0v2.3%27 fill=%27none%27 stroke=%27%23000%27 stroke-width=%271.8%27/%3E%3Crect x=%271%27 y=%276%27 width=%2710%27 height=%278%27 rx=%271.5%27/%3E%3C/svg%3E") no-repeat center/contain}' +
        '.menuList > li.phx-la > a{color:#5f8f73 !important;text-shadow:none !important;cursor:not-allowed !important;transition:color .2s}' +
        '.menuList > li.phx-la > a:hover{color:#7fae92 !important}' +
        '.menuList > li.phx-la > a::before{filter:none !important}' +
        '.menuList > li.phx-la > a.phx-den{color:#ff5d5d !important;animation:phxDen .36s linear 1}' +
        '@keyframes phxDen{0%,100%{transform:translateX(0)}25%{transform:translateX(-3px)}75%{transform:translateX(3px)}}' +
        '.phx-den-tip{position:fixed;z-index:2147483001;padding:7px 10px;background:rgba(22,4,4,.95);box-shadow:inset 0 0 0 1px rgba(255,80,80,.6),0 6px 18px rgba(0,0,0,.5);color:#ff6b6b;font:600 10px/1.2 Orbitron,"Nasalization Rg",Arial,sans-serif;letter-spacing:.16em;white-space:nowrap;pointer-events:none;opacity:0;transform:translateY(-4px);transition:opacity .2s,transform .2s}' +
        '.phx-den-tip.on{opacity:1;transform:none}' +
        '@keyframes phxLa{0%,100%{text-shadow:0 0 6px #1dff8c}50%{text-shadow:0 0 16px #1dff8c,0 0 2px #eafff3}}' +
        '.phx-pl .x{position:absolute;right:8px;top:6px;cursor:pointer;font:16px/1 Arial,sans-serif;color:#5dffa9;font-style:normal}.phx-pl .x:hover{color:#eafff3}';
      document.head.appendChild(css);
      var el = null, cv = null, raf = 0, hideT = 0, GLZ = '01#%$/<>AIX';
      var place = function(){
        if (!el) return;
        var mk = document.querySelector('.hero .heroRate'), ci = document.querySelector('.hero .contentItem');
        if (!mk || !ci) { close(); return; }
        var a = mk.getBoundingClientRect(), b = ci.getBoundingClientRect();
        if (a.width < 140) { close(); return; }
        el.style.left = (a.left + scrollX) + 'px'; el.style.width = a.width + 'px';
        el.style.top = (b.top + scrollY) + 'px'; el.style.height = b.height + 'px';
      };
      var ecg = function(){
        if (!el || !cv) return;
        var w = cv.clientWidth, h = cv.clientHeight, d = Math.min(window.devicePixelRatio || 1, 2);
        if (cv.width !== Math.round(w * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); }
        var g = cv.getContext('2d'), t = performance.now() / 1000; g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h);
        g.strokeStyle = '#1dff8c'; g.shadowColor = '#1dff8c'; g.shadowBlur = 8; g.lineWidth = 1.6; g.beginPath();
        for (var x = 0; x <= w; x += 2) {
          var p = ((x / w) * 2 - t * 0.8) % 1; if (p < 0) p += 1;
          var y = h / 2 + (p > .42 && p < .46 ? -(p - .42) / .04 * h * .42 : p >= .46 && p < .5 ? -h * .42 + (p - .46) / .04 * h * .7 : p >= .5 && p < .53 ? h * .28 - (p - .5) / .03 * h * .28 : 0);
          if (x === 0) g.moveTo(x, y); else g.lineTo(x, y);
        }
        g.stroke(); raf = requestAnimationFrame(ecg);
      };
      var close = function(){
        if (!el) return; cancelAnimationFrame(raf); clearTimeout(hideT);
        var e = el; el = null; cv = null; e.classList.remove('on');
        [].forEach.call(document.querySelectorAll('.menuList > li.phx-la'), function(li){ li.remove(); });
        [].forEach.call(e.querySelectorAll('input'), function(i){ i.value = ''; });
        setTimeout(function(){ e.remove(); }, 900);
      };
      var compute = function(node, txt){
        var f = 0, iv = setInterval(function(){ f++; node.textContent = txt.split('').map(function(c, i){ return c === ' ' || f > 3 + i * 2 ? c : GLZ.charAt((Math.random() * GLZ.length) | 0); }).join(''); if (f > 3 + txt.length * 2) clearInterval(iv); }, 55);
      };
      var open = function(){
        if (el) { clearTimeout(hideT); hideT = setTimeout(close, 8000); return; }
        el = document.createElement('div'); el.className = 'phx-pl';
        el.innerHTML = '<i class="x" title="Close">&times;</i><div class="hd"><span>PULSE</span><small>LOGIN AGENT</small></div><canvas></canvas>' +
          '<form autocomplete="off" novalidate><label>LOGIN</label><input type="text" autocomplete="off" spellcheck="false">' +
          '<label>PASSWORD</label><input type="password" autocomplete="new-password"><button type="submit">CONNECT PULSE</button><div class="msg"></div></form>';
        document.body.appendChild(el); place();
        if (!el) return;
        cv = el.querySelector('canvas');
        requestAnimationFrame(function(){ if (el) el.classList.add('on'); });
        compute(el.querySelector('.hd span'), 'PULSE'); ecg();
        el.querySelector('.x').addEventListener('click', close);
        /* menu item "LOGIN AGENT" after Contacts while the panel is open */
        var ml = document.querySelector('.siteHeader .menuList') || document.querySelector('.menuList');
        if (ml && !ml.querySelector('li.phx-la')) {
          var li = document.createElement('li'); li.className = 'phx-la'; li.innerHTML = '<a href="#">LOGIN AGENT</a>'; ml.appendChild(li);
          var li2 = document.createElement('li'); li2.className = 'phx-la'; li2.innerHTML = '<a href="#">CONNECT PULSE</a>'; ml.appendChild(li2);
          compute(li.firstChild, 'LOGIN AGENT'); compute(li2.firstChild, 'CONNECT PULSE');
          [li, li2].forEach(function(L){ L.firstChild.addEventListener('click', function(e){
            /* locked: shake + error tip, no navigation */
            e.preventDefault(); e.stopPropagation();
            var a = L.firstChild; a.classList.remove('phx-den'); void a.offsetWidth; a.classList.add('phx-den'); clearTimeout(a.__dt); a.__dt = setTimeout(function(){ a.classList.remove('phx-den'); }, 1500);
            var r = a.getBoundingClientRect(), t = document.createElement('div'); t.className = 'phx-den-tip'; t.textContent = 'ERROR 403 \u00b7 ACCESS DENIED'; document.body.appendChild(t);
            t.style.left = Math.round(Math.max(8, Math.min(innerWidth - t.offsetWidth - 8, r.left))) + 'px'; t.style.top = Math.round(r.bottom + 8) + 'px';
            requestAnimationFrame(function(){ t.classList.add('on'); });
            setTimeout(function(){ t.classList.remove('on'); setTimeout(function(){ t.remove(); }, 250); }, 1800);
          }); });
        }
        var form = el.querySelector('form'), msg = el.querySelector('.msg');
        /* decorative: never sends or keeps anything */
        form.addEventListener('submit', function(e){
          e.preventDefault(); var ins = form.querySelectorAll('input'); ins[1].value = '';
          msg.className = 'msg ok'; compute(msg, 'VERIFYING...');
          setTimeout(function(){ if (!el) return; msg.className = 'msg'; compute(msg, 'ACCESS DENIED'); clearTimeout(hideT); hideT = setTimeout(close, 1300); }, 1400);
        });
        el.addEventListener('input', function(){ clearTimeout(hideT); hideT = setTimeout(close, 3000); });
        hideT = setTimeout(close, 8000);
      };
      window.addEventListener('resize', place);
      document.addEventListener('phx-pulse', function(){ setTimeout(open, 450); });
      /* hide 3 s after the PULSE effect ends */
      document.addEventListener('phx-pulse-end', function(){ if (el) { clearTimeout(hideT); hideT = setTimeout(close, 3000); } });
    })();

    /* Performance on every device: looping CSS animations pause while their block is off screen;
       phones / weak devices ("phx-lite") also drop live background blur, the most expensive effect on mobile GPUs */
    (function(){
      var de = document.documentElement, nv = navigator, mm = function (q) { return !!(window.matchMedia && matchMedia(q).matches); };
      if (mm('(max-width: 900px)') || mm('(pointer: coarse)') || (nv.deviceMemory && nv.deviceMemory <= 4) || (nv.hardwareConcurrency && nv.hardwareConcurrency <= 4)) de.classList.add('phx-lite');
      var st = document.createElement('style');
      st.textContent = '.phx-off,.phx-off *,.phx-off *::before,.phx-off *::after{animation-play-state:paused!important}' +
        'html.phx-lite *,html.phx-lite *::before,html.phx-lite *::after{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}';
      document.head.appendChild(st);
      if (!('IntersectionObserver' in window)) return;
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { e.target.classList.toggle('phx-off', !e.isIntersecting); }); }, { rootMargin: '150px 0px' });
      var seen = [], scan = function () {
        [].forEach.call(document.querySelectorAll('section, .cabPanel, .cabContent > *, .balanceList, .phx-ac, .phx-cs, footer'), function (el) {
          if (seen.indexOf(el) < 0 && !el.closest('.phx-lgc')) { seen.push(el); io.observe(el); }
        });
      };
      scan(); setTimeout(scan, 1500); setTimeout(scan, 4000);
    })();

    /* text fix on the public pages: «финансовому мастерству» → «финансовой грамотности» */
    (function(){
      var fx = function(){ var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n; while ((n = w.nextNode())) if (n.nodeValue.indexOf('финансовому мастерству') >= 0) n.nodeValue = n.nodeValue.replace(/финансовому мастерству/g, 'финансовой грамотности'); };
      fx(); setTimeout(fx, 1500);
    })();

    /* Phones: the language switcher becomes a pill hanging from the right edge of the header panel
       (a tail stretches to the left and fades out); tap opens the language list. The header language
       button is hidden on phones so it can no longer cover the PDF button. */
    (function(){
      var hdr = document.querySelector('.siteHeader'), seenL = {}, links = [].slice.call(document.querySelectorAll('.siteHeader .langMenu a')).filter(function (a) { var k = a.getAttribute('href'); if (!k || seenL[k]) return false; seenL[k] = 1; return true; });
      if (!hdr || links.length < 2 || document.querySelector('.phx-lpill')) return;
      var st = document.createElement('style');
      st.textContent = '.phx-lpill,.phx-lpl{display:none}' +
        '@media (max-width:991px){' +
        '.siteHeader .headerInner .langContainer{display:none !important}' +
        '.siteHeader .fileLink{position:relative;z-index:7}' +
        '.phx-lpill{display:flex;position:absolute;top:100%;right:8px;margin-top:8px;z-index:40;align-items:center;gap:7px;height:34px;padding:0 12px 0 10px;border:1px solid rgba(253,75,3,.45);border-radius:999px;background:#121014;color:#fff;font:700 13px/1 Arial,sans-serif;letter-spacing:.04em;cursor:pointer;-webkit-tap-highlight-color:transparent;animation:phxLpIn .6s cubic-bezier(.2,.8,.2,1) both}' +
        '.phx-lpill::before{content:"";position:absolute;right:calc(100% - 18px);top:50%;width:150px;height:2px;margin-top:-1px;background:linear-gradient(90deg,rgba(253,75,3,0),rgba(253,75,3,.75));transform-origin:right center;animation:phxLpTail 1s .15s cubic-bezier(.2,.8,.2,1) both;pointer-events:none;z-index:-1}' +
        '.phx-lpill .fl{width:20px;height:14px;border-radius:3px;overflow:hidden;box-shadow:0 0 0 1px rgba(255,255,255,.2);display:block}.phx-lpill .fl svg{width:100%;height:100%;display:block}' +
        '.phx-lpill i{font-style:normal;color:#FD4B03;font-size:11px;transition:transform .25s}.phx-lpill.on i{transform:rotate(180deg)}' +
        '.phx-lpl.on{display:grid;position:absolute;top:calc(100% + 48px);right:8px;z-index:41;grid-template-columns:1fr 1fr;gap:4px;width:min(300px,calc(100vw - 16px));max-height:60vh;overflow:auto;padding:8px;box-sizing:border-box;border-radius:14px;background:rgba(14,14,17,.98);border:1px solid rgba(253,75,3,.4);box-shadow:0 18px 40px rgba(0,0,0,.6);animation:phxLpIn .25s ease-out both}' +
        '.phx-lpl a{display:flex;align-items:center;gap:8px;min-height:40px;padding:0 10px;border-radius:10px;color:#fff !important;text-decoration:none !important;font:600 13px Arial,sans-serif;background:rgba(255,255,255,.03)}' +
        '.phx-lpl a.active{background:linear-gradient(90deg,rgba(253,75,3,.28),rgba(253,75,3,.05));box-shadow:inset 0 0 0 1px #FD4B03}' +
        '}' +
        '@keyframes phxLpIn{from{opacity:0;transform:translateX(16px)}}@keyframes phxLpTail{from{transform:scaleX(0);opacity:0}}';
      document.head.appendChild(st);
      if (getComputedStyle(hdr).position === 'static') hdr.style.position = 'relative';
      var cur = links.filter(function (a) { return a.classList.contains('active'); })[0] || links[0];
      var b = document.createElement('button'); b.type = 'button'; b.className = 'phx-lpill'; b.setAttribute('aria-label', 'Language');
      var paint = function () {
        var hf = document.querySelector('.siteHeader .langHead .phx-flag'), af = cur.querySelector('.phx-flag');
        var code = (cur.getAttribute('href') || '').replace(/.*lang=([a-z]{2}).*/i, '$1') || (cur.textContent || '').trim().slice(0, 2);
        b.innerHTML = ((af || hf) ? '<span class="fl">' + (af || hf).innerHTML + '</span>' : '') + '<span>' + code.toUpperCase() + '</span><i>&#9662;</i>';
      };
      paint(); setTimeout(paint, 1500);
      var pl = document.createElement('div'); pl.className = 'phx-lpl';
      links.forEach(function (a) { var c = a.cloneNode(true); c.removeAttribute('id'); pl.appendChild(c); });
      hdr.appendChild(b); hdr.appendChild(pl);
      b.addEventListener('click', function (e) { e.stopPropagation(); var on = !pl.classList.contains('on'); pl.classList.toggle('on', on); b.classList.toggle('on', on); });
      document.addEventListener('click', function (e) { if (!pl.contains(e.target) && e.target !== b) { pl.classList.remove('on'); b.classList.remove('on'); } });
    })();

    /* Public pages (test mode): new header — glass bar, icons, active pill, sticky bar, drop-down cards, phone menu (phx-nav.js / .css) */
    (function(){
      if (!document.querySelector('header.siteHeader')) return;
      var lk = document.createElement('link'); lk.rel = 'stylesheet'; lk.href = 'https://vpozhar556-star.github.io/phoinexes-widget/live-phx-nav.css?v=d4-' + Math.floor(Date.now() / 6e5); if (window.__phxStyleIn) window.__phxStyleIn(lk); document.head.appendChild(lk);
      var s = document.createElement('script'); s.src = 'https://vpozhar556-star.github.io/phoinexes-widget/live-phx-nav.js?v=d4-' + Math.floor(Date.now() / 6e5); s.async = true; if (window.__phxStyleIn) window.__phxStyleIn(s); document.head.appendChild(s);
    })();

    /* Public pages (test mode): day / night switch next to the language (same choice as in the cabinet) — phx-day.js */
    (function(){
      if (!document.querySelector('header.siteHeader') || document.querySelector('.cabHeadContent, .cabLeftContent')) return;
      var s = document.createElement('script'); s.src = 'https://vpozhar556-star.github.io/phoinexes-widget/live-phx-day.js?v=d4-' + Math.floor(Date.now() / 6e5); s.async = true; document.head.appendChild(s);
    })();

    /* Main page plan slider (test mode): the same PHOINEXES pictures as in the cabinet for the plans that have them (Medium plans keep their own) */
    (function(){
      /* also the plan cards on «Инвесторам» (/investors/) */
      if (!document.querySelector('.planCard .planHead .name, .tarifCard .planHead .name') || document.querySelector('.cabLeftContent')) return;
      var PL = 'prometheus supreme solaris firebird wildfire alfa enigma pulsar prime triumph titanus pyrogenesis vacuum skyline immortal radiance aurora eternity'.split(' '), B = 'https://vpozhar556-star.github.io/phoinexes-widget/plan-';
      var st = document.createElement('style'); st.textContent = '.planSlider .planCard .imageContainer img.phx-pimg,.tarifCard .imageContainer img.phx-pimg{object-fit:cover!important;object-position:92% 50%!important}.planSlider .planCard .imageContainer img.phx-pimg[src*="plan-vacuum"],.planSlider .planCard .imageContainer img.phx-pimg[src*="plan-skyline"],.planSlider .planCard .imageContainer img.phx-pimg[src*="plan-immortal"],.planSlider .planCard .imageContainer img.phx-pimg[src*="plan-radiance"],.planSlider .planCard .imageContainer img.phx-pimg[src*="plan-aurora"],.planSlider .planCard .imageContainer img.phx-pimg[src*="plan-eternity"],.tarifCard .imageContainer img.phx-pimg[src*="plan-vacuum"],.tarifCard .imageContainer img.phx-pimg[src*="plan-skyline"],.tarifCard .imageContainer img.phx-pimg[src*="plan-immortal"],.tarifCard .imageContainer img.phx-pimg[src*="plan-radiance"],.tarifCard .imageContainer img.phx-pimg[src*="plan-aurora"],.tarifCard .imageContainer img.phx-pimg[src*="plan-eternity"]{object-position:85% 50%!important}.planSlider .planCard .imageContainer img.phx-pimg[src*="plan-alfa.webp"],.tarifCard .imageContainer img.phx-pimg[src*="plan-alfa.webp"]{filter:hue-rotate(-52deg) saturate(1.15)!important}'; document.head.appendChild(st);
      var run = function(){
        [].forEach.call(document.querySelectorAll('.planCard .planHead .name, .tarifCard .planHead .name'), function(nm){
          var k = (nm.textContent || '').trim().toLowerCase(); if (k === 'alpha') k = 'alfa'; if (PL.indexOf(k) < 0) return;
          var c = nm.closest('.planCard, .tarifCard'), im = c && c.querySelector('.imageContainer img');
          if (!im || im.classList.contains('phx-pimg')) return;
          im.removeAttribute('srcset'); im.src = B + (k === 'pyrogenesis' ? 'firebird' : k) + '.webp'; im.classList.add('phx-pimg');
        });
      };
      run(); setTimeout(run, 1200); setTimeout(run, 3000);
    })();

    /* 13.12.2026: New Year plans AURORA / ETERNITY accrue every day, but the money is withdrawn only at the end of the term —
       on the main page and «Инвесторам» their «Accruals» line says so (the site's own text was just «Every 24 hours») */
    (function(){
      if (document.querySelector('.cabLeftContent')) return;
      var END = /^(aurora|eternity)$/i, RU = /^ru/i.test(document.documentElement.lang || '');
      var TXT = RU ? 'Каждые 24 часа · вывод — в конце срока' : 'Every 24 hours · withdrawal at the end of the term';
      var run = function(){
        [].forEach.call(document.querySelectorAll('.planCard .planHead .name, .tarifCard .planHead .name'), function(n){
          if (!END.test((n.textContent || '').trim())) return; var c = n.closest('.planCard, .tarifCard'); if (!c || c.__phxEnd) return; c.__phxEnd = 1;
          /* only the «Accruals» line (on «Инвесторам» the dollar icon is Min / Max) */
          [].forEach.call(c.querySelectorAll('.planCharItem'), function(it){ var cp = it.querySelector('.caption'), av = it.querySelector('.value'); if (cp && av && /начисл|accrual/i.test(cp.textContent)) av.textContent = TXT; });
        });
      };
      run(); setTimeout(run, 1200); setTimeout(run, 3000);
    })();

    /* Plan pictures everywhere (test mode): a live effect in the eye of each plan picture (phx-planfx.js) */
    (function(){
      var s = document.createElement('script'); s.src = 'https://vpozhar556-star.github.io/phoinexes-widget/live-phx-planfx.js?v=d4-' + Math.floor(Date.now() / 6e5); s.async = true; document.head.appendChild(s);
    })();

    /* Sign-up page (test mode): one clean card, live checks, financial code helpers, side panel (phx-signup.js / .css) */
    (function(){
      if (!/^\/signup\/?$/.test(location.pathname) || !document.querySelector('form.regForm')) return;
      var lk = document.createElement('link'); lk.rel = 'stylesheet'; lk.href = 'https://vpozhar556-star.github.io/phoinexes-widget/live-phx-signup.css?v=d4-' + Math.floor(Date.now() / 6e5); document.head.appendChild(lk);
      var s = document.createElement('script'); s.src = 'https://vpozhar556-star.github.io/phoinexes-widget/live-phx-signup.js?v=d4-' + Math.floor(Date.now() / 6e5); s.async = true; document.head.appendChild(s);
    })();

    /* "Ask your Question" floating Telegram tab: not used, hidden on every page */
    (function(){ var s = document.createElement('style'); s.textContent = '.fixedSocials{display:none!important}html body .imageCount,html body .planHead .count{display:none!important}'; document.head.appendChild(s); })();

    /* Login page (test mode): fiery background, glass card with animated rim, logo, field icons, embers */
    (function(){
      if (!/^\/login\/?$/.test(location.pathname)) return;
      var si = document.querySelector('.signWrapper .signInner'), form = si && si.querySelector('form.signForm');
      if (!si || !form || document.querySelector('.phx-lgc')) return;
      /* 12.12.2026: the page is rebuilt only after phx-login.css (422 KB) has loaded, so a slow or failed load never leaves a half-built login.
         Until then the native form is hidden (at most 8 s). GitHub fails -> a CDN copy is tried; both fail -> the native login stays as it was. */
      var hd = document.createElement('style'); hd.textContent = 'html:not(.phx-lg) .signWrapper{visibility:hidden!important}'; document.head.appendChild(hd);
      var built = 0, late = 0, ht = setTimeout(function(){ late = 1; hd.remove(); }, 8000);
      function ok(){ if (built) return; if (late && document.activeElement && form.contains(document.activeElement)) return; built = 1; clearTimeout(ht); try { build(); } catch (e) {} document.documentElement.classList.add('phx-lg'); hd.remove(); }
      function css(u, bad){ var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = u; l.onload = ok; l.onerror = bad; document.head.appendChild(l); }
      css('https://vpozhar556-star.github.io/phoinexes-widget/phx-login.css?v=7', function(){ css('https://cdn.jsdelivr.net/gh/vpozhar556-star/phoinexes-widget@main/phx-login.css?v=7', function(){ clearTimeout(ht); hd.remove(); }); });
      function build(){
        var card = document.createElement('div'); card.className = 'phx-lgc';
        card.innerHTML = '<div class="rim"></div><i class="cr a"></i><i class="cr b"></i><i class="cr c"></i><i class="cr d"></i><div class="lgT"><span class="k">PHOINEXES &middot; SECURE ACCESS</span></div>';
        var lg = document.querySelector('.siteHeader .logo img, .siteHeader a[href="/"] img, .siteHeader img');
        var h1 = si.querySelector('.signTitle .heroTitle'); if (h1) card.appendChild(h1);
        card.appendChild(form);
        var sc = si.querySelector('.signContent') || si; sc.insertBefore(card, sc.firstChild);
        /* only the window on screen: header hidden, Sign up + language moved under the card, logo leads home */
        var lgL = card.querySelector('.lgL'); if (lgL) { var ha = document.createElement('a'); ha.href = '/'; ha.className = 'lgH'; lgL.parentNode.insertBefore(ha, lgL); ha.appendChild(lgL); }
        var bar = document.createElement('div'); bar.className = 'phx-lgb';
        var su = document.querySelector('.siteHeader .authLink a[href*="signup"]');
        if (su) { var sa = document.createElement('a'); sa.href = su.getAttribute('href'); sa.className = 'su'; sa.textContent = (su.textContent || '').trim(); bar.appendChild(sa); }
        var lc = document.querySelector('.siteHeader .langContainer'); if (lc) bar.appendChild(lc);
        if (bar.children.length) card.parentNode.insertBefore(bar, card.nextSibling);
        var btn = form.querySelector('button.themeBtn'); if (btn && !btn.querySelector('.sh')) { var sh = document.createElement('span'); sh.className = 'sh'; btn.appendChild(sh); }
        /* performance: no live blur over the background, background not fixed, eye canvas only around the eye */
        var pf = document.createElement('style'); pf.textContent = 'html.phx-lg body{background-attachment:scroll!important}html.phx-lg .phx-lgc,html.phx-lg .phx-lgb .su,html.phx-lg .phx-lgb .langHead{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}html.phx-lg .phx-lgc{background:linear-gradient(160deg,rgba(30,20,17,.96),rgba(10,9,11,.97))!important}html.phx-lg .phx-eye{position:fixed!important;right:auto!important;bottom:auto!important;pointer-events:none;z-index:0}html.phx-lg .phx-lgc .rim{animation:none!important;opacity:.55}html.phx-lg .phx-lgc button.themeBtn .sh{display:none!important}html.phx-lg .phx-lgc{animation:none!important}'; document.head.appendChild(pf);
        /* background = phoenix eye (1672x941). The only motion: small fire sparks drifting up from the iris.
           Light by design: a small canvas just around the eye, pre-drawn glow sprites, ~30 fps, paused when the tab is hidden */
        var IW = 2560, IH = 1446, EYE = { x: 2075, y: 623, r: 212, lid: 495 }, HOLE = { x: 896, y: 720 }; /* 11.12.2026: real size of the current background (2560x1446), eye measured on it */
        var cv = document.createElement('canvas'); cv.className = 'phx-eye'; document.body.appendChild(cv);
        var g = cv.getContext('2d'), S = 1, BX = 0, BY = 0, BW = 0, BH = 0, OX = 0, OY = 0, eyeOn = true, runF = 0;
        var lay = function () {
          var W = innerWidth, H = innerHeight, wide = W >= 1000, ppx = wide ? .5 : .8, ppy = wide ? .5 : .35;
          S = Math.max(W / IW, H / IH); OX = (W - IW * S) * ppx; OY = (H - IH * S) * ppy;
          var cx = OX + EYE.x * S, cy = OY + EYE.y * S, R = EYE.r * S;
          BX = Math.round(cx - R * 1.7); BY = Math.round(cy - R * 2.4); BW = Math.round(R * 3.4); BH = Math.round(R * 3.6);
          cv.width = BW; cv.height = BH; cv.style.left = BX + 'px'; cv.style.top = BY + 'px'; cv.style.width = BW + 'px'; cv.style.height = BH + 'px';
          document.documentElement.style.setProperty('--lgx', Math.round(Math.max(240, Math.min(W - 240, OX + HOLE.x * S))) + 'px');
          /* run the sparks only when the eye is actually on screen and not hidden behind the login card (phones) */
          var cr = card.getBoundingClientRect(), ex = cx, ey = cy, onS = ex > 0 && ex < W && ey > 0 && ey < H, under = ex > cr.left - R * .3 && ex < cr.right + R * .3 && ey > cr.top - R * .3 && ey < cr.bottom + R * .3;
          eyeOn = onS && !under; cv.style.display = eyeOn ? '' : 'none'; if (eyeOn && typeof frame === 'function' && !runF) { runF = 1; requestAnimationFrame(frame); }
        };
        lay(); setTimeout(lay, 1200); var rt = 0; addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(lay, 120); });
        var sprite = function (c1, c2) { var s = document.createElement('canvas'); s.width = s.height = 32; var x = s.getContext('2d'), gr = x.createRadialGradient(16, 16, 0, 16, 16, 16); gr.addColorStop(0, '#fff6d8'); gr.addColorStop(.25, c1); gr.addColorStop(.6, c2); gr.addColorStop(1, 'rgba(255,80,0,0)'); x.fillStyle = gr; x.fillRect(0, 0, 32, 32); return s; };
        var SPR = [sprite('#ffc04a', 'rgba(255,110,20,.35)'), sprite('#ff8a2a', 'rgba(255,70,0,.3)')];
        var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches; if (RM) return;
        var sp = [], last = 0, i;
        var spawn = function () {
          var a = Math.random() * Math.PI * 2, rr = EYE.r * (.35 + Math.random() * .55), y = EYE.y + Math.sin(a) * rr * .75; if (y < EYE.lid + 6) y = EYE.lid + 6 + Math.random() * 20;
          sp.push({ x: EYE.x + Math.cos(a) * rr, y: y, vx: Math.cos(a) * (1 + Math.random() * 2.5), vy: -(2 + Math.random() * 5), life: 0, max: 1.6 + Math.random() * 1.6, s: 2.5 + Math.random() * 3.5, w: Math.random() * 6.28, f: .6 + Math.random() * .8, k: Math.random() < .5 ? 0 : 1 });
        };
        var frame = function (now) {
          if (!eyeOn) { runF = 0; return; }
          requestAnimationFrame(frame);
          if (document.hidden || now - last < 33) return;
          var dt = Math.min(.08, (now - (last || now)) / 1000); last = now;
          g.clearRect(0, 0, BW, BH); g.save(); /* 11.12.2026: the fire stays inside the eye — clipped to the iris and below the eyelid, plus a soft breathing glow */ var ex0 = OX + EYE.x * S - BX, ey0 = OY + EYE.y * S - BY, er = EYE.r * S; g.beginPath(); g.ellipse(ex0, ey0, er, er * .75, 0, 0, 6.2832); g.clip(); g.beginPath(); g.rect(0, OY + EYE.lid * S - BY, BW, BH); g.clip(); g.globalCompositeOperation = 'lighter'; var gl = g.createRadialGradient(ex0, ey0, er * .3, ex0, ey0, er); gl.addColorStop(0, 'rgba(255,150,40,0)'); gl.addColorStop(.7, 'rgba(255,140,30,' + (.08 + .07 * Math.sin(now / 700)).toFixed(3) + ')'); gl.addColorStop(1, 'rgba(255,90,0,0)'); g.fillStyle = gl; g.fillRect(0, 0, BW, BH);
          if (sp.length < 22 && Math.random() < .3) spawn();
          for (i = sp.length - 1; i >= 0; i--) {
            var p = sp[i]; p.life += dt; if (p.life > p.max) { sp.splice(i, 1); continue; }
            p.x += (p.vx + Math.sin(p.w + p.life * p.f * 2) * 4) * dt; p.y += p.vy * dt; p.vy -= 3 * dt;
            var k = Math.sin(Math.PI * p.life / p.max), sz = p.s * Math.max(.7, S) * (.75 + k * .25);
            g.globalAlpha = k * .95; g.drawImage(SPR[p.k], OX + p.x * S - BX - sz / 2, OY + p.y * S - BY - sz / 2, sz, sz);
          }
          g.globalAlpha = 1; g.restore();
        };
        if (eyeOn) { runF = 1; requestAnimationFrame(frame); }
      }
    })();

    /* PDF presentations: the header PDF icon opens a language chooser, plus a download block on the page (19 languages, files on GitHub Pages) */
    (function(){
      var GH0 = 'https://vpozhar556-star.github.io/phoinexes-widget/', GH = GH0 + 'Phoinexes_Presentation_';
      var PDFS = [
        ['EN', 'English', GH0 + 'Phoinexes_Original_EN.pdf', '3.2'], ['RU', '\u0420\u0443\u0441\u0441\u043a\u0438\u0439', GH0 + 'Phoinexes_Original_RU%20(1).pdf', '2.6'],
        ['DE', 'Deutsch', 0, '2.4'], ['ES', 'Espa\u00f1ol', 0, '2.4'], ['FR', 'Fran\u00e7ais', 0, '2.4'], ['IT', 'Italiano', 0, '2.4'],
        ['PT-BR', 'Portugu\u00eas (BR)', 0, '2.4'], ['PL', 'Polski', 0, '2.5'], ['AR', '\u0627\u0644\u0639\u0631\u0628\u064a\u0629', 0, '2.5'], ['FA', '\u0641\u0627\u0631\u0633\u06cc', 0, '2.5'],
        ['HI', '\u0939\u093f\u0928\u094d\u0926\u0940', 0, '2.5'], ['JA', '\u65e5\u672c\u8a9e', 0, '4.1'], ['KO', '\ud55c\uad6d\uc5b4', 0, '2.5'], ['TH', '\u0e44\u0e17\u0e22', 0, '2.5'],
        ['VI', 'Ti\u1ebfng Vi\u1ec7t', 0, '2.5'], ['MS', 'Bahasa Melayu', 0, '2.4'], ['FIL', 'Filipino', 0, '2.4'], ['KA', '\u10e5\u10d0\u10e0\u10d7\u10e3\u10da\u10d8', 0, '2.5'], ['AM', '\u12a0\u121b\u122d\u129b', 0, '2.5']
      ];
      var FL = {'EN': '<svg viewBox="0 0 30 20" width="30" height="20"><rect width="30" height="20" fill="#012169"/><path d="M0 0L30 20M30 0L0 20" stroke="#fff" stroke-width="4"/><path d="M0 0L30 20M30 0L0 20" stroke="#C8102E" stroke-width="1.6"/><path d="M15 0V20M0 10H30" stroke="#fff" stroke-width="6"/><path d="M15 0V20M0 10H30" stroke="#C8102E" stroke-width="3.4"/></svg>', 'RU': '<svg viewBox="0 0 30 20" width="30" height="20"><rect width="30" height="20" fill="#fff"/><rect y="6.67" width="30" height="6.67" fill="#0039A6"/><rect y="13.33" width="30" height="6.67" fill="#D52B1E"/></svg>', 'DE': '<svg viewBox="0 0 30 20" width="30" height="20"><rect width="30" height="20" fill="#000"/><rect y="6.67" width="30" height="6.67" fill="#DD0000"/><rect y="13.33" width="30" height="6.67" fill="#FFCE00"/></svg>', 'ES': '<svg viewBox="0 0 30 20" width="30" height="20"><rect width="30" height="20" fill="#AA151B"/><rect y="5" width="30" height="10" fill="#F1BF00"/></svg>', 'FR': '<svg viewBox="0 0 30 20" width="30" height="20"><rect width="30" height="20" fill="#fff"/><rect width="10" height="20" fill="#002395"/><rect x="20" width="10" height="20" fill="#ED2939"/></svg>', 'IT': '<svg viewBox="0 0 30 20" width="30" height="20"><rect width="30" height="20" fill="#fff"/><rect width="10" height="20" fill="#009246"/><rect x="20" width="10" height="20" fill="#CE2B37"/></svg>', 'PT-BR': '<svg viewBox="0 0 30 20" width="30" height="20"><rect width="30" height="20" fill="#009C3B"/><path d="M15 2.5L27.5 10L15 17.5L2.5 10Z" fill="#FFDF00"/><circle cx="15" cy="10" r="4.6" fill="#002776"/><path d="M10.6 9.2Q15 8 19.4 11" stroke="#fff" stroke-width=".9" fill="none"/></svg>', 'PL': '<svg viewBox="0 0 30 20" width="30" height="20"><rect width="30" height="20" fill="#fff"/><rect y="10" width="30" height="10" fill="#DC143C"/></svg>', 'AR': '<svg viewBox="0 0 30 20" width="30" height="20"><rect width="30" height="20" fill="#006C35"/><path d="M8 8.5H22M9 10.5H21" stroke="#fff" stroke-width=".9"/><path d="M9 13.5H21" stroke="#fff" stroke-width="1.1"/></svg>', 'FA': '<svg viewBox="0 0 30 20" width="30" height="20"><rect width="30" height="20" fill="#fff"/><rect width="30" height="6.67" fill="#239F40"/><rect y="13.33" width="30" height="6.67" fill="#DA0000"/><circle cx="15" cy="10" r="2" fill="none" stroke="#DA0000" stroke-width=".9"/></svg>', 'HI': '<svg viewBox="0 0 30 20" width="30" height="20"><rect width="30" height="20" fill="#fff"/><rect width="30" height="6.67" fill="#FF9933"/><rect y="13.33" width="30" height="6.67" fill="#138808"/><circle cx="15" cy="10" r="2.6" fill="none" stroke="#000080" stroke-width=".8"/><circle cx="15" cy="10" r=".6" fill="#000080"/></svg>', 'JA': '<svg viewBox="0 0 30 20" width="30" height="20"><rect width="30" height="20" fill="#fff"/><circle cx="15" cy="10" r="6" fill="#BC002D"/></svg>', 'KO': '<svg viewBox="0 0 30 20" width="30" height="20"><rect width="30" height="20" fill="#fff"/><circle cx="15" cy="10" r="5" fill="#0047A0"/><path d="M10 10A5 5 0 0 1 20 10A2.5 2.5 0 0 1 15 10A2.5 2.5 0 0 0 10 10Z" fill="#CD2E3A"/><path d="M4 4.5L7 2.5M4.8 5.7L7.8 3.7M5.6 6.9L8.6 4.9M22.2 15.1L25.2 13.1M23 16.3L26 14.3M23.8 17.5L26.8 15.5M4 15.5L7 17.5M4.8 14.3L7.8 16.3M5.6 13.1L8.6 15.1M22.2 4.9L25.2 6.9M23 3.7L26 5.7M23.8 2.5L26.8 4.5" stroke="#000" stroke-width=".8"/></svg>', 'TH': '<svg viewBox="0 0 30 20" width="30" height="20"><rect width="30" height="20" fill="#A51931"/><rect y="3.33" width="30" height="13.33" fill="#F4F5F8"/><rect y="6.67" width="30" height="6.67" fill="#2D2A4A"/></svg>', 'VI': '<svg viewBox="0 0 30 20" width="30" height="20"><rect width="30" height="20" fill="#DA251D"/><path d="M15 4.2L16.6 9.1H21.8L17.6 12.1L19.2 17L15 14L10.8 17L12.4 12.1L8.2 9.1H13.4Z" fill="#FFFF00"/></svg>', 'MS': '<svg viewBox="0 0 30 20" width="30" height="20"><rect width="30" height="20" fill="#fff"/><path d="M0 1.43H30M0 4.29H30M0 7.14H30M0 10H30M0 12.86H30M0 15.71H30M0 18.57H30" stroke="#CC0001" stroke-width="1.43"/><rect width="15" height="11.43" fill="#010066"/><circle cx="6.3" cy="5.7" r="3.6" fill="#FC0"/><circle cx="7.4" cy="5.7" r="3" fill="#010066"/><path d="M11.2 3.6L11.7 5.1L13.2 5.1L12 6L12.4 7.5L11.2 6.6L10 7.5L10.4 6L9.2 5.1L10.7 5.1Z" fill="#FC0"/></svg>', 'FIL': '<svg viewBox="0 0 30 20" width="30" height="20"><rect width="30" height="10" fill="#0038A8"/><rect y="10" width="30" height="10" fill="#CE1126"/><path d="M0 0L17.3 10L0 20Z" fill="#fff"/><circle cx="5.8" cy="10" r="2" fill="#FCD116"/></svg>', 'KA': '<svg viewBox="0 0 30 20" width="30" height="20"><rect width="30" height="20" fill="#fff"/><path d="M15 0V20M0 10H30" stroke="#FF0000" stroke-width="3.6"/><path d="M7.5 3V7M5.5 5H9.5M22.5 3V7M20.5 5H24.5M7.5 13V17M5.5 15H9.5M22.5 13V17M20.5 15H24.5" stroke="#FF0000" stroke-width="1.3"/></svg>', 'AM': '<svg viewBox="0 0 30 20" width="30" height="20"><rect width="30" height="20" fill="#078930"/><rect y="6.67" width="30" height="6.67" fill="#FCDD09"/><rect y="13.33" width="30" height="6.67" fill="#DA121A"/><circle cx="15" cy="10" r="4" fill="#0F47AF"/><path d="M15 7.3L15.7 9.3H17.7L16.1 10.5L16.7 12.5L15 11.3L13.3 12.5L13.9 10.5L12.3 9.3H14.3Z" fill="none" stroke="#FCDD09" stroke-width=".6"/></svg>'};
      var lang = (document.documentElement.lang || 'en').slice(0, 2).toLowerCase();
      var T = {
        en: ['PRESENTATION', 'The full PHOINEXES presentation: technology, plans and how it works. Choose your language and download.', 'Download', '19 languages'],
        ru: ['\u041f\u0420\u0415\u0417\u0415\u041d\u0422\u0410\u0426\u0418\u042f', '\u041f\u043e\u043b\u043d\u0430\u044f \u043f\u0440\u0435\u0437\u0435\u043d\u0442\u0430\u0446\u0438\u044f PHOINEXES: \u0442\u0435\u0445\u043d\u043e\u043b\u043e\u0433\u0438\u0438, \u043f\u043b\u0430\u043d\u044b \u0438 \u043a\u0430\u043a \u0432\u0441\u0451 \u0440\u0430\u0431\u043e\u0442\u0430\u0435\u0442. \u0412\u044b\u0431\u0435\u0440\u0438\u0442\u0435 \u044f\u0437\u044b\u043a \u0438 \u0441\u043a\u0430\u0447\u0430\u0439\u0442\u0435.', '\u0421\u043a\u0430\u0447\u0430\u0442\u044c', '19 \u044f\u0437\u044b\u043a\u043e\u0432'],
        vi: ['T\u00c0I LI\u1ec6U', 'B\u00e0i thuy\u1ebft tr\u00ecnh \u0111\u1ea7y \u0111\u1ee7 v\u1ec1 PHOINEXES: c\u00f4ng ngh\u1ec7, c\u00e1c g\u00f3i v\u00e0 c\u00e1ch ho\u1ea1t \u0111\u1ed9ng. Ch\u1ecdn ng\u00f4n ng\u1eef v\u00e0 t\u1ea3i v\u1ec1.', 'T\u1ea3i v\u1ec1', '19 ng\u00f4n ng\u1eef'],
        ms: ['PEMBENTANGAN', 'Pembentangan penuh PHOINEXES: teknologi, pelan dan cara ia berfungsi. Pilih bahasa dan muat turun.', 'Muat turun', '19 bahasa'],
        th: ['\u0e40\u0e2d\u0e01\u0e2a\u0e32\u0e23\u0e19\u0e33\u0e40\u0e2a\u0e19\u0e2d', '\u0e40\u0e2d\u0e01\u0e2a\u0e32\u0e23\u0e19\u0e33\u0e40\u0e2a\u0e19\u0e2d PHOINEXES \u0e09\u0e1a\u0e31\u0e1a\u0e40\u0e15\u0e47\u0e21: \u0e40\u0e17\u0e04\u0e42\u0e19\u0e42\u0e25\u0e22\u0e35 \u0e41\u0e1c\u0e19 \u0e41\u0e25\u0e30\u0e27\u0e34\u0e18\u0e35\u0e01\u0e32\u0e23\u0e17\u0e33\u0e07\u0e32\u0e19 \u0e40\u0e25\u0e37\u0e2d\u0e01\u0e20\u0e32\u0e29\u0e32\u0e41\u0e25\u0e49\u0e27\u0e14\u0e32\u0e27\u0e19\u0e4c\u0e42\u0e2b\u0e25\u0e14', '\u0e14\u0e32\u0e27\u0e19\u0e4c\u0e42\u0e2b\u0e25\u0e14', '19 \u0e20\u0e32\u0e29\u0e32']
      }[lang] || ['PRESENTATION', 'The full PHOINEXES presentation: technology, plans and how it works. Choose your language and download.', 'Download', '19 languages'];
      var url = function(p){ return p[2] || (GH + p[0] + '.pdf'); };
      /* current language first */
      PDFS.sort(function(a, b){ return (b[0].slice(0, 2).toLowerCase() === lang) - (a[0].slice(0, 2).toLowerCase() === lang); });
      var css = document.createElement('style');
      css.textContent = '.phx-pdfm{position:fixed;z-index:2147483000;width:440px;max-width:calc(100vw - 16px);max-height:min(76vh,600px);overflow:auto;padding:12px;box-sizing:border-box;background:rgba(14,14,14,.97);' +
        'box-shadow:inset 0 0 0 1px rgba(253,75,3,.55),0 14px 40px rgba(0,0,0,.6);clip-path:inset(0 0 100% 0);opacity:0;transition:clip-path .4s ease,opacity .25s;pointer-events:none;scrollbar-width:thin;scrollbar-color:#FD4B03 transparent}' +
        '.phx-pdfm.on{clip-path:inset(0 0 0 0);opacity:1;pointer-events:auto}' +
        '.phx-pdfm .t{display:flex;align-items:center;gap:10px;padding:4px 4px 12px;font:11px/1 "Nasalization Rg",Arial,sans-serif;letter-spacing:3px;color:#FD4B03}.phx-pdfm .t em{flex:1;font-style:normal;color:#777;letter-spacing:1px}.phx-pdfm .t i{cursor:pointer;font:18px/1 Arial,sans-serif;color:#999;font-style:normal}.phx-pdfm .t i:hover{color:#FD4B03}' +
        '.phx-pdfm .g{display:grid;grid-template-columns:1fr 1fr;gap:4px}' +
        '.phx-pdl{position:relative;display:flex;align-items:center;gap:9px;padding:9px 8px;color:#fff !important;text-decoration:none !important;font:13px/1.15 Arial,sans-serif;background:rgba(255,255,255,.03);transition:background .2s,box-shadow .2s;overflow:hidden}' +
        '.phx-pdl:hover{background:rgba(253,75,3,.14);box-shadow:inset 0 0 0 1px rgba(253,75,3,.7)}' +
        '.phx-pdl .fl{flex:none;width:27px;height:18px;display:block;text-decoration:none;box-shadow:0 0 0 1px rgba(255,255,255,.18),0 2px 6px rgba(0,0,0,.5)}.phx-pdl .fl svg{width:100%;height:100%;display:block}.phx-pdl span b{display:block;margin-top:3px;font:400 9px/1 "Nasalization Rg",Arial,sans-serif;letter-spacing:1.5px;color:#FD4B03}' +
        '.phx-pdl span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
        '.phx-pdl em{flex:none;font-style:normal;font-size:10px;color:#8d8d8d}' +
        '.phx-pdl i{flex:none;width:14px;height:14px;color:#FD4B03}.phx-pdl i svg{display:block}' +
        '.phx-pdl.cur{box-shadow:inset 0 0 0 1px rgba(253,75,3,.5)}' +
        '.phx-pdl.ld::after{content:"";position:absolute;left:0;bottom:0;height:2px;width:100%;background:#FD4B03;transform-origin:left;animation:phxPdl 1.2s ease-in-out infinite}' +
        '@keyframes phxPdl{0%{transform:scaleX(0)}100%{transform:scaleX(1);opacity:0}}' +
        '.phx-pdfc{padding:10px 0 50px}' +
        '.phx-pdfc .bx{position:relative;display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.6fr);gap:32px;align-items:center;padding:34px 36px;background:linear-gradient(135deg,#1a0d06 0%,#121212 45%);box-shadow:inset 0 0 0 1px rgba(253,75,3,.45);' +
        'clip-path:polygon(18px 0,100% 0,100% calc(100% - 18px),calc(100% - 18px) 100%,0 100%,0 18px)}' +
        '.phx-pdfc .k{font:11px/1 "Nasalization Rg",Arial,sans-serif;letter-spacing:3px;color:#FD4B03}' +
        '.phx-pdfc h2{margin:12px 0 12px;font:400 clamp(26px,3.2vw,42px)/1.05 "Nasalization Rg",Arial,sans-serif;color:#fff;letter-spacing:1px}.phx-pdfc h2 b{font-weight:400;color:#FD4B03;text-shadow:0 0 18px rgba(253,75,3,.6)}' +
        '.phx-pdfc p{margin:0 0 14px;font:15px/1.55 Arial,sans-serif;color:#b5b5b5}' +
        '.phx-pdfc .n{font:12px/1 "Nasalization Rg",Arial,sans-serif;letter-spacing:2px;color:#777}' +
        '.phx-pdfc .g{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:6px}' +
        '.phx-pdfc .phx-pdl{padding:12px 10px;clip-path:polygon(8px 0,100% 0,100% calc(100% - 8px),calc(100% - 8px) 100%,0 100%,0 8px);box-shadow:inset 0 0 0 1px #2c2c2c}' +
        '.phx-pdfc .phx-pdl:hover,.phx-pdfc .phx-pdl.cur{box-shadow:inset 0 0 0 1px #FD4B03}' +
        '.phx-pdfc .bx:not(.op) .g .phx-pdl:not(:first-child){display:none}' +
        '.phx-pdfc .more{display:flex;align-items:center;justify-content:center;gap:8px;min-height:44px;padding:0 16px;border:0;cursor:pointer;font:12px/1 "Nasalization Rg",Arial,sans-serif;letter-spacing:1.5px;color:#fff;background:linear-gradient(135deg,#ff7a1f,#fd4b03);clip-path:polygon(8px 0,100% 0,100% calc(100% - 8px),calc(100% - 8px) 100%,0 100%,0 8px);transition:filter .2s}.phx-pdfc .more:hover{filter:brightness(1.12)}' +
        '.phx-pdfc .bx.op .more{background:rgba(255,255,255,.05);color:#FD4B03;box-shadow:inset 0 0 0 1px #2c2c2c}' +
        '.phx-pdfc .bx:not(.op){padding-top:26px;padding-bottom:26px}' +
        '.phx-pdfc.vt{padding:14px 12px 24px}.phx-pdfc.vt .container{width:auto!important;max-width:none!important;padding:0!important;margin:0!important}' +
        '.phx-pdfc.vt .bx,.phx-pdfc.vt .bx:not(.op){grid-template-columns:1fr;gap:12px;padding:18px 14px}' +
        '.phx-pdfc.vt .k{font-size:9px;letter-spacing:2.5px}.phx-pdfc.vt h2{font-size:22px;margin:8px 0}.phx-pdfc.vt p{display:none}.phx-pdfc.vt .n{display:none}' +
        '.phx-pdfc.vt .g{grid-template-columns:1fr;gap:5px}.phx-pdfc.vt .bx.op .g{max-height:46vh;overflow:auto;scrollbar-width:thin;scrollbar-color:#FD4B03 transparent;padding-right:2px}' +
        '.phx-pdfc.vt .bx.op .more{position:sticky;top:0;z-index:1;order:-1;background:#1b1b1b}' +
        '.phx-pdfc.vt .phx-pdl{padding:10px 9px}.phx-pdfc.vt .phx-pdl em{display:inline}.phx-pdfc.vt .more{min-height:40px}' +
        '@media (max-width:1000px){.phx-pdfc .bx{grid-template-columns:1fr;padding:24px 18px;gap:20px}}' +
        '@media (max-width:480px){.phx-pdfc .g{grid-template-columns:1fr 1fr}.phx-pdfc .phx-pdl em,.phx-pdfm .phx-pdl em,.phx-pdfc .phx-pdl i{display:none}}';
      document.head.appendChild(css);
      var ico = '<i><svg viewBox="0 0 14 14" width="14" height="14"><path d="M7 1v8M3.5 5.5 7 9l3.5-3.5M2 12h10" fill="none" stroke="currentColor" stroke-width="1.6"/></svg></i>';
      var item = function(p){ return '<a class="phx-pdl' + (p[0].slice(0, 2).toLowerCase() === lang ? ' cur' : '') + '" href="' + url(p) + '" download="PHOINEXES_Presentation_' + p[0] + '.pdf" target="_blank" rel="noopener" data-n="PHOINEXES_Presentation_' + p[0] + '.pdf"><s class="fl">' + (FL[p[0]] || '') + '</s><span>' + p[1] + '<b>' + p[0] + '</b></span><em>' + p[3] + ' MB</em>' + ico + '</a>'; };
      var list = '<div class="g">' + PDFS.map(item).join('') + '</div>';
      /* cross-origin files: fetch and save under a clean name; fall back to opening the link */
      document.addEventListener('click', function(e){
        var a = e.target.closest && e.target.closest('a.phx-pdl'); if (!a || a.href.indexOf(location.origin) === 0) return;
        e.preventDefault(); if (a.classList.contains('ld')) return; a.classList.add('ld');
        fetch(a.href).then(function(r){ if (!r.ok) throw 0; return r.blob(); }).then(function(b){
          var u = URL.createObjectURL(b), t = document.createElement('a'); t.href = u; t.download = a.getAttribute('data-n'); document.body.appendChild(t); t.click(); t.remove();
          setTimeout(function(){ URL.revokeObjectURL(u); }, 4000); a.classList.remove('ld');
        }).catch(function(){ a.classList.remove('ld'); window.open(a.href, '_blank', 'noopener'); });
      });
      /* header chooser */
      var menu = document.createElement('div'); menu.className = 'phx-pdfm';
      menu.innerHTML = '<div class="t">PHOINEXES PDF<em>' + T[3] + '</em><i>&times;</i></div>' + list;
      menu.querySelector('.t i').addEventListener('click', function(){ close(); });
      document.body.appendChild(menu);
      var openFor = null;
      var close = function(){ menu.classList.remove('on'); openFor = null; };
      var open = function(btn){
        var r = btn.getBoundingClientRect(), w = menu.offsetWidth || 440;
        menu.style.top = Math.round(r.bottom + 8) + 'px';
        menu.style.left = Math.round(Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2))) + 'px';
        menu.classList.add('on'); openFor = btn;
      };
      document.addEventListener('click', function(e){
        var a = e.target.closest && e.target.closest('.fileLink a, a[href^="/pdf/"]:not(.phx-pdl)');
        if (a && !menu.contains(a) && !a.closest('.phx-pdfc')) { e.preventDefault(); e.stopPropagation(); if (openFor === a) close(); else open(a); return; }
        if (openFor && !menu.contains(e.target)) close();
      }, true);
      menu.addEventListener('click', function(e){ if (e.target.closest('a')) setTimeout(close, 300); });
      document.addEventListener('keydown', function(e){ if (e.key === 'Escape') close(); });
      window.addEventListener('scroll', function(){ if (openFor && !menu.matches(':hover')) close(); }, { passive: true });
      window.addEventListener('resize', close);
      /* download block on the page, before the footer */
      var ft = document.querySelector('.pageWrapper > footer') || document.querySelector('footer');
      if (ft && ft.parentNode) {
        var sec = document.createElement('section'); sec.className = 'phx-pdfc'; sec.id = 'presentation';
        sec.innerHTML = '<div class="container"><div class="bx"><div><div class="k">' + T[0] + '</div><h2>PHOINEXES <b>PDF</b></h2><p>' + T[1] + '</p><div class="n">' + T[3] + '</div></div>' + list + '</div></div>';
        /* the language grid stays folded: only the visitor's language + a toggle to show all */
        var g0 = sec.querySelector('.g'), bx0 = sec.querySelector('.bx'), tg = document.createElement('button');
        tg.type = 'button'; tg.className = 'more'; tg.textContent = T[3] + ' \u25BE'; g0.appendChild(tg);
        tg.addEventListener('click', function(){ var o = bx0.classList.toggle('op'); tg.textContent = o ? '\u25B4' : T[3] + ' \u25BE'; });
        /* cabinet: the block lives in the left sidebar under the menu, as a vertical card */
        var side = document.querySelector('.cabMenuContainer');
        if (side) { sec.classList.add('vt'); side.appendChild(sec); } else ft.parentNode.insertBefore(sec, ft);
      }
    })();

    var phxOn = function(v){ return v === 'on' || (v === 'demo' && /phxdemo/.test(location.hash + location.search)); };
    if (phxOn(CONFIG.menuIntro)) {
    /* Intro: menu + hero texts "compute" letter by letter (code glyphs) */
    var PHX_GL = '01#%$₮▲▼/AIX<>';
    var phxMiCss = document.createElement('style');
    phxMiCss.textContent = '.phx-mi{white-space:nowrap}' +
      '.phx-mi i{font-style:normal;display:inline-block;text-align:center;transition:color .35s,text-shadow .6s,transform .4s,opacity .35s}' +
      '.phx-mi i.w{opacity:0;transform:translateY(5px)}\n.menuList .phx-mi i.w{opacity:.35;transform:none}' +
      '.phx-mi i.c{opacity:1;color:#FD4B03 !important;-webkit-text-fill-color:#FD4B03;text-shadow:0 0 8px rgba(253,75,3,.75);transform:translateY(-1px)}' +
      '.phx-mi i.k{opacity:1;transform:none;text-shadow:0 0 12px rgba(253,75,3,.9),0 0 2px rgba(255,255,255,.9)}';
    document.head.appendChild(phxMiCss);
    var phxWait = document.createElement('style');
    phxWait.textContent = (innerWidth > 991 ? '.menuList > li > a,' : '') + '.heroContent .heroTitle,.heroContent .bulletText p,.heroBonus .value,.heroInner .themeBtn,.heroContent .themeBtn{color:transparent !important;text-shadow:none !important}';
    document.head.appendChild(phxWait);
    var phxVis = function(e){ var r = e.getBoundingClientRect(); return e.offsetParent && r.width > 0 && r.top < innerHeight && r.bottom > 0; };
    var phxQ = function(sel){ return [].slice.call(document.querySelectorAll(sel)).filter(phxVis); };
    var phxTexts = function(el){ var w = document.createTreeWalker(el, 4, null, false), n, out = []; while ((n = w.nextNode())) if (n.textContent.trim()) out.push(n); return out; };
    var phxCompute = function(els, o){
      var off = o.delay || 0;
      els.forEach(function(el){
        if (!el || el.__phxMi) return; el.__phxMi = 1;
        var parts = phxTexts(el), left = parts.length;
        parts.forEach(function(tn){
          var txt = tn.textContent, box = document.createElement('span'), ch = [], rg = document.createRange(), tops = [], last = null, pend = '';
          box.className = 'phx-mi' + (o.green ? ' phx-mi-g' : ''); o._n = (o._n || 0) + 1;
          for (var q = 0; q < txt.length; q++) { if (/\s/.test(txt.charAt(q))) { tops.push(null); continue; } rg.setStart(tn, q); rg.setEnd(tn, q + 1); var rr = rg.getClientRects(); tops.push(rr.length ? rr[0].top : null); }
          txt.split('').forEach(function(c, q){
            if (/\s/.test(c)) { pend += c; return; }
            var t = tops[q], br = last !== null && t !== null && t > last + 3;
            if (br) box.appendChild(document.createElement('br')); else if (pend) box.appendChild(document.createTextNode(pend));
            pend = ''; if (t !== null) last = t;
            var i = document.createElement('i'); i.textContent = c; box.appendChild(i); ch.push({ i: i, c: c });
          });
          if (pend) box.appendChild(document.createTextNode(pend));
          tn.parentNode.replaceChild(box, tn);
          ch.forEach(function(x){ x.w = x.i.getBoundingClientRect().width; });
          ch.forEach(function(x){ x.i.style.width = x.w + 'px'; x.i.className = 'w'; });
          var f = -Math.round(off); off += (ch.length * o.step + o.scr) * o.lap;
          var iv = setInterval(function(){
            f++; if (f < 0) return;
            var done = true;
            ch.forEach(function(x, k){
              var t0 = k * o.step, t1 = t0 + Math.min(o.scr, 3), i = x.i;
              if (f < t0) { done = false; }
              else if (f < t1) { if (i.className !== 'c') { i.className = 'c'; i.textContent = x.c; } done = false; } /* letters light up one by one, no random symbols */
              else if (i.className !== 'k') { i.className = 'k'; i.textContent = x.c; }
            });
            if (done) {
              clearInterval(iv); if (--o._n === 0 && o.done) o.done();
              setTimeout(function(){
                ch.forEach(function(x){ x.i.style.textShadow = 'none'; });
                setTimeout(function(){ if (box.parentNode) box.parentNode.replaceChild(tn, box); if (--left <= 0) el.__phxMi = 0; }, 600);
              }, 350);
            }
          }, o.ms);
        });
      });
    };
    var phxPulseCss = document.createElement('style');
    phxPulseCss.textContent = '.phx-pulse{position:absolute;left:0;top:0;pointer-events:none;z-index:2147482000;overflow:visible;transition:opacity 1s}' +
      '.phx-pulse.out{opacity:0}.phx-pulse path{fill:none;stroke-linecap:round;stroke-linejoin:round}' +
      '.phx-pulse.rest .hd{opacity:0;transition:opacity .8s}.phx-pulse.rest .tr{stroke:rgba(46,230,130,.5);filter:drop-shadow(0 0 4px rgba(46,230,130,.7));animation:phxRest 4s ease-in-out infinite}' +
      '@keyframes phxRest{0%,100%{opacity:.35}50%{opacity:.75}}' +
      '.phx-glow{filter:drop-shadow(0 0 5px rgba(46,230,130,.6));animation:phxGlowB 4s ease-in-out infinite}' +
      '@keyframes phxGlowB{0%,100%{filter:drop-shadow(0 0 3px rgba(46,230,130,.35))}50%{filter:drop-shadow(0 0 8px rgba(46,230,130,.75))}}' +
      '.phx-pulse .tr{stroke:rgba(46,230,130,.4);stroke-width:1.5;stroke-dasharray:0 100000}' +
      '.phx-pulse .hd{stroke:#8dffc2;stroke-width:2.5;filter:drop-shadow(0 0 4px #2ee682) drop-shadow(0 0 10px #2ee682);stroke-dasharray:0 100000}' +
      '.phx-lit{filter:drop-shadow(0 0 6px rgba(46,230,130,.95)) drop-shadow(0 0 14px rgba(46,230,130,.55));transition:filter .8s}' +
      '.phx-lit.phx-lit-off{filter:none}' +
      '.phx-mi-g i.c{color:#3dff9a !important;-webkit-text-fill-color:#3dff9a;text-shadow:0 0 8px rgba(46,230,130,.85)}' +
      '.phx-mi-g i.k{text-shadow:0 0 12px rgba(46,230,130,.9),0 0 2px #fff}';
    document.head.appendChild(phxPulseCss);
    var PHX_PULSE = false;                    // pulse line along the header: true = on, false = off
    var phxBtnWait = document.createElement('style');
    phxBtnWait.textContent = '.siteHeader .themeBtn:not(.phx-gen){color:transparent !important}';
    if (PHX_PULSE && innerWidth > 991) { document.head.appendChild(phxBtnWait); setTimeout(function(){ phxBtnWait.remove(); }, 9000); }
    /* Pulse line: menu -> PDF -> language -> Sign up -> Log in (buttons light up green) */
    var phxPulse = function(){
      if (!PHX_PULSE) { phxBtnWait.remove(); return; }
      try {
        var q = function(s){ return document.querySelector(s); };
        var last = phxQ('.siteHeader .menuList > li > a').pop() || phxQ('.menuList > li > a').pop();
        var vq = function(sel){ return [].slice.call(document.querySelectorAll(sel)).filter(phxVis)[0]; }, pdf = vq('.siteHeader .fileLink'), lang = vq('.siteHeader .langBtn') || vq('.siteHeader .langContainer');
        var btns = [].slice.call(document.querySelectorAll('.siteHeader .themeBtn')).filter(phxVis);
        var tg = [pdf, lang].concat(btns).filter(function(e){ return e && phxVis(e); });
        if (!last || !tg.length) { phxBtnWait.remove(); return; }
        var sx = scrollX, sy = scrollY, lr = last.getBoundingClientRect(), y = Math.round(lr.top + lr.height / 2 + sy), x = Math.round(lr.right + 10 + sx);
        var d = '', segs = [];
        tg.forEach(function(e){
          var r = e.getBoundingClientRect(), x1 = Math.round(r.left - 6 + sx), w = x1 - x, seg = 'M' + x + ' ' + y;
          if (w > 46) { var m = x + w / 2; seg += ' L' + (m - 16) + ' ' + y + ' L' + (m - 9) + ' ' + (y - 9) + ' L' + (m - 2) + ' ' + (y + 11) + ' L' + (m + 5) + ' ' + (y - 5) + ' L' + (m + 10) + ' ' + y; }
          seg += ' L' + Math.max(x1, x + 1) + ' ' + y;
          d += seg + ' '; segs.push({ el: e, seg: seg }); x = Math.round(r.right + 6 + sx);
        });
        var NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg');
        svg.setAttribute('class', 'phx-pulse'); svg.setAttribute('width', document.documentElement.scrollWidth); svg.setAttribute('height', y + 40);
        svg.innerHTML = '<path class="tr" d="' + d + '"/><path class="hd" d="' + d + '"/><path class="tmp" d=""/>';
        document.body.appendChild(svg);
        var tr = svg.querySelector('.tr'), hd = svg.querySelector('.hd'), tmp = svg.querySelector('.tmp'), acc = 0;
        segs.forEach(function(s){ tmp.setAttribute('d', s.seg); s.a = acc; acc += tmp.getTotalLength(); s.b = acc; });
        tmp.remove();
        var L = acc, idx = 0, HEAD = 26;
        var light = function(el){
          el.classList.add('phx-lit');
          if (el.classList.contains('themeBtn')) { el.classList.add('phx-gen'); phxCompute([el], { step: 1.2, scr: 7, lap: 1, ms: 45, green: true }); }
          var isLast = el === segs[segs.length - 1].el;
          setTimeout(function(){ el.classList.add('phx-lit-off'); }, 2600);
          setTimeout(function(){ el.classList.remove('phx-lit', 'phx-lit-off'); if (isLast) el.classList.add('phx-glow'); }, 3500);
        };
        var finish = function(){ phxBtnWait.remove(); setTimeout(function(){ svg.classList.add('rest'); }, 600); };
        var drop = function(){ svg.classList.add('out'); setTimeout(function(){ svg.remove(); }, 1000); window.removeEventListener('resize', drop); };
        window.addEventListener('resize', drop);
        var step = function(){
          var s = segs[idx]; if (!s) { finish(); return; }
          var t0 = performance.now(), dur = Math.max(320, (s.b - s.a) * 7);
          var fr = function(now){
            var k = Math.min(1, (now - t0) / dur), e2 = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2, pos = s.a + (s.b - s.a) * e2;
            tr.style.strokeDasharray = pos + ' ' + (L + 50);
            hd.style.strokeDasharray = HEAD + ' ' + (L + 50); hd.style.strokeDashoffset = -(pos - HEAD);
            if (k < 1) requestAnimationFrame(fr); else { light(s.el); idx++; setTimeout(step, 260); }
          };
          requestAnimationFrame(fr);
        };
        step();
      } catch (e) { phxBtnWait.remove(); }
    };
    var PHX_MENU = { step: 1.6, scr: 8, lap: 0.5, ms: 55 };
    var phxRun = function(){
      window.__phxIntro = 1; try { document.dispatchEvent(new Event('phx-intro')); } catch (e) {}
      /* the letter-by-letter intro plays once per visit; on the next pages menu and texts show at once */
      var seen = false; try { seen = sessionStorage.getItem('phxIntroSeen') === '1'; sessionStorage.setItem('phxIntroSeen', '1'); } catch (e) {}
      if (seen) { phxWait.remove(); return; }
      try {
        if (innerWidth > 991) { var ml = phxQ('.menuList > li > a'); if (ml.length) phxCompute(ml, { step: 0.7, scr: 4, lap: 0.25, ms: 30, done: phxPulse }); else phxPulse(); }
        /* the menu never stays half-drawn after a refresh: anything not lit after 2.5 s simply shows */
        setTimeout(function(){ [].forEach.call(document.querySelectorAll('.menuList .phx-mi i.w, .menuList .phx-mi i.c'), function(i){ i.className = 'k'; }); }, 2500);
        var btn = phxQ('.themeBtn').filter(function(b){ return /start/i.test(b.textContent); }).slice(0, 1);
        phxCompute(btn.concat(phxQ('.heroContent .bulletText p'), phxQ('.heroContent .heroTitle')), { step: 0.9, scr: 8, lap: 0.35, ms: 50, delay: 6 });
        phxCompute(phxQ('.heroBonus .value'), { step: 1.1, scr: 8, lap: 0.45, ms: 50, delay: 14 });
      } catch (e) {}
      phxWait.remove();
    };
    var phxMiGo = function(){ if (phxMiGo.done) return; phxMiGo.done = 1; setTimeout(phxRun, 60); };
    /* start as soon as the fonts are in (not after every picture of the page has loaded) */
    (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(phxMiGo);
    setTimeout(phxMiGo, 1200);
    if (innerWidth <= 991) {
      document.addEventListener('click', function(e){ if (e.target.closest && e.target.closest('.burger')) setTimeout(function(){ var mc = document.querySelector('.menuContainer'); if (mc && mc.classList.contains('active')) phxCompute(phxQ('.menuList > li > a'), PHX_MENU); }, 320); }, true);
    }
    }
    /* Section titles further down "compute" letter by letter when scrolled into view */
    if (typeof phxCompute === 'function' && 'IntersectionObserver' in window) (function(){
      var swc = document.createElement('style');
      swc.textContent = '.phx-sw{visibility:hidden}';
      document.head.appendChild(swc);
      var sl = [].slice.call(document.querySelectorAll('h2.sectionTitle, .textTitle')).filter(function(e){
        return e.getBoundingClientRect().top > innerHeight && e.textContent.trim() && !e.closest('#phx-zoom, #jcont, footer');
      });
      if (!sl.length) return;
      sl.forEach(function(e){ e.classList.add('phx-sw'); });
      var sio = new IntersectionObserver(function(es){
        es.forEach(function(en){
          if (!en.isIntersecting) return;
          var e = en.target; sio.unobserve(e);
          e.classList.remove('phx-sw');
          try {
            phxCompute([e], e.tagName === 'H2' ? { step: 1.1, scr: 8, lap: 0.4, ms: 45 } : { step: 0.8, scr: 7, lap: 0.4, ms: 40, delay: 5 });
          } catch (x) {}
        });
      }, { threshold: 0.5, rootMargin: '0px 0px -6% 0px' });
      sl.forEach(function(e){ sio.observe(e); });
    })();

    /* Back-to-top button in the SUPPORT style (above SUPPORT, shows after scrolling) */
    (function(){
      var uc = document.createElement('style');
      uc.textContent = '#phx-up{position:fixed;right:24px;bottom:86px;z-index:2147483000;width:52px;height:52px;padding:0;border:0;cursor:pointer;display:grid;place-items:center;' +
        'background:linear-gradient(135deg,transparent 7px,#FD4B03 7px,#FD4B03 8.5px,transparent 8.5px) top left/14px 14px no-repeat,' +
        'linear-gradient(-45deg,transparent 7px,#FD4B03 7px,#FD4B03 8.5px,transparent 8.5px) bottom right/14px 14px no-repeat,#141414;' +
        'box-shadow:inset 0 0 0 1px #FD4B03;clip-path:polygon(10px 0,100% 0,100% calc(100% - 10px),calc(100% - 10px) 100%,0 100%,0 10px);' +
        'opacity:0;transform:translateY(14px);pointer-events:none;transition:opacity .35s,transform .35s,filter .2s}' +
        '#phx-up.on{opacity:1;transform:none;pointer-events:auto}' +
        '#phx-up:hover{filter:brightness(1.25)}' +
        '#phx-up svg{width:20px;height:20px;display:block;transition:transform .25s}' +
        '#phx-up:hover svg{transform:translateY(-3px)}' +
        '#phx-up::after{content:"";position:absolute;left:4px;bottom:4px;height:2px;width:calc((100% - 8px) * var(--p,0));background:#FD4B03;box-shadow:0 0 6px rgba(253,75,3,.8)}' +
        '#phx-support-btn.act ~ #phx-up,#phx-support-btn.phx-hidden ~ #phx-up{opacity:0 !important;pointer-events:none !important}' +
        '@media (max-width:600px){#phx-up{right:12px;bottom:66px;width:46px;height:46px}}';
      document.head.appendChild(uc);
      var up = document.createElement('button');
      up.id = 'phx-up'; up.type = 'button'; up.setAttribute('aria-label', 'Back to top');
      up.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="#FD4B03" stroke-width="2.4" stroke-linecap="square" d="M5 15l7-7 7 7"/></svg>';
      up.onclick = function(){ try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) { window.scrollTo(0, 0); } };
      document.body.appendChild(up);
      var upd = function(){
        var y = window.scrollY || document.documentElement.scrollTop, mx = document.documentElement.scrollHeight - innerHeight;
        up.classList.toggle('on', y > Math.max(500, innerHeight * 0.8));
        up.style.setProperty('--p', mx > 0 ? Math.min(1, y / mx).toFixed(3) : 0);
      };
      var tk = 0;
      window.addEventListener('scroll', function(){ if (tk) return; tk = 1; requestAnimationFrame(function(){ tk = 0; upd(); }); }, { passive: true });
      upd();
    })();

    if (phxOn(CONFIG.marketPanel)) {
    /* Left market panel: "LIVE MARKET" terminal instead of the sliding cards */
    (function(){
      var hr = document.querySelector('.heroRate'); if (!hr || hr.__phx) return; hr.__phx = 1;
      var css = '.heroRate.phx-mk .rateSlider{display:none !important}' +
        '.phx-mk-box{position:absolute;inset:6px;display:flex;flex-direction:column;padding:12px 10px 10px;box-sizing:border-box;font-family:"Nasalization Rg",Arial,sans-serif;color:#fff;' +
        'background:linear-gradient(180deg,rgba(253,75,3,.06),rgba(0,0,0,0) 40%),#0a0a0a;border:1px solid rgba(253,75,3,.35);' +
        'clip-path:polygon(12px 0,100% 0,100% calc(100% - 12px),calc(100% - 12px) 100%,0 100%,0 12px);overflow:hidden}' +
        '.phx-mk-hd{display:flex;align-items:center;gap:7px;white-space:nowrap;font-size:9.5px;letter-spacing:1.5px;color:#a3a3a3;margin:0 2px 8px}' +
        '.phx-mk-hd b{width:7px;height:7px;border-radius:50%;background:#2ee682;box-shadow:0 0 0 0 rgba(46,230,130,.6);animation:phxMkP 1.8s ease-out infinite}' +
        '.phx-mk-hd span{margin-left:auto;color:#FD4B03;font-size:8.5px;letter-spacing:.5px}' +
        '@keyframes phxMkP{100%{box-shadow:0 0 0 9px rgba(46,230,130,0)}}' +
        '.phx-mk-list{position:relative;flex:1;min-height:0;display:flex;flex-direction:column;justify-content:space-between}' +
        '.phx-mk-row{position:relative;display:grid;grid-template-columns:24px 1fr auto;grid-template-rows:auto auto;column-gap:8px;row-gap:3px;line-height:1.2;align-items:center;padding:5px 6px;border-bottom:1px solid #1d1d1d}' +
        '.phx-mk-row:last-child{border-bottom:0}' +
        '.phx-mk-row img{grid-row:1/3;width:22px;height:22px;filter:grayscale(1) brightness(1.6);opacity:.9}' +
        '.phx-mk-n{font-size:11px;letter-spacing:1px;color:#cfcfcf}' +
        '.phx-mk-v{grid-column:2/4;font-size:12px;letter-spacing:.5px;color:#fff;transition:color .6s,text-shadow .6s}' +
        '.phx-mk-c{font-size:10px;line-height:1.3;padding:1px 5px;border-radius:3px;justify-self:end}' +
        '.phx-mk-c.up{color:#3dff9a;background:rgba(46,230,130,.1)}.phx-mk-c.down{color:#ff5a5a;background:rgba(255,80,80,.1)}' +
        '.phx-mk-s{position:absolute;right:6px;bottom:5px;width:44px;height:14px;opacity:.9}' +
        '.phx-mk-row.fl .phx-mk-v{color:#FD4B03;text-shadow:0 0 10px rgba(253,75,3,.8)}' +
        '.phx-mk-scan{position:absolute;left:-10px;right:-10px;height:46px;pointer-events:none;background:linear-gradient(180deg,transparent,rgba(253,75,3,.10) 50%,transparent);' +
        'border-top:1px solid rgba(253,75,3,.25);animation:phxMkScan 6s linear infinite}' +
        '@keyframes phxMkScan{0%{top:-46px}100%{top:100%}}';
      var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
      var slides = [].slice.call(hr.querySelectorAll('.swiper-slide:not(.swiper-slide-duplicate)')), seen = {}, coins = [];
      slides.forEach(function(s){ var n = s.querySelector('.name'); if (!n || seen[n.textContent]) return; seen[n.textContent] = 1; coins.push(s); });
      var box = document.createElement('div'); box.className = 'phx-mk-box';
      box.innerHTML = '<div class="phx-mk-hd"><b></b>LIVE MARKET<span></span></div><div class="phx-mk-list"><div class="phx-mk-scan"></div></div>';
      var list = box.querySelector('.phx-mk-list'), rows = {};
      coins.forEach(function(s){
        var sym = s.querySelector('.name').textContent.trim(), row = document.createElement('div'); row.className = 'phx-mk-row';
        row.innerHTML = '<img alt=""><span class="phx-mk-n"></span><span class="phx-mk-c"></span><span class="phx-mk-v"></span><svg class="phx-mk-s" viewBox="0 0 54 16" preserveAspectRatio="none"></svg>';
        row.querySelector('img').src = s.querySelector('img').src; row.querySelector('.phx-mk-n').textContent = sym;
        list.appendChild(row); rows[sym] = { row: row, src: s };
      });
      hr.classList.add('phx-mk'); if (getComputedStyle(hr).position === 'static') hr.style.position = 'relative'; hr.appendChild(box);
      function sync(){
        Object.keys(rows).forEach(function(sym){
          var r = rows[sym], p = r.src.querySelector('.progress'), v = r.src.querySelector('.value').textContent.trim();
          var c = r.row.querySelector('.phx-mk-c'), vv = r.row.querySelector('.phx-mk-v'), up = !/down|minus/.test(p.className) && !/^-/.test(p.textContent.trim());
          c.className = 'phx-mk-c ' + (up ? 'up' : 'down'); c.textContent = (up ? '▲ ' : '▼ ') + p.textContent.trim().replace(/^[-+]/, '');
          if (vv.textContent && vv.textContent !== v) { r.row.classList.add('fl'); setTimeout(function(){ r.row.classList.remove('fl'); }, 900); }
          vv.textContent = v;
        });
        var d = new Date(); box.querySelector('.phx-mk-hd span').textContent = ('0' + d.getUTCHours()).slice(-2) + ':' + ('0' + d.getUTCMinutes()).slice(-2) + ' UTC';
      }
      sync(); setInterval(sync, 1000);
      Object.keys(rows).forEach(function(sym){
        fetch('https://data-api.binance.vision/api/v3/klines?symbol=' + sym + 'USDT&interval=1h&limit=24').then(function(r){ return r.json(); }).then(function(k){
          var cl = k.map(function(x){ return +x[4]; }), mn = Math.min.apply(0, cl), mx = Math.max.apply(0, cl), up = cl[cl.length - 1] >= cl[0];
          var pts = cl.map(function(v, i){ return (i * 54 / (cl.length - 1)).toFixed(1) + ',' + (15 - (v - mn) / ((mx - mn) || 1) * 14).toFixed(1); }).join(' ');
          rows[sym].row.querySelector('svg').innerHTML = '<polyline fill="none" stroke="' + (up ? '#2ee682' : '#ff5a5a') + '" stroke-width="1.2" points="' + pts + '"/>';
        }).catch(function(){});
      });
    })();
    }

    /* Language menu: flags + language names, name "computes" on hover */
    (function(){
      var F = {
        en: '<svg viewBox="0 0 60 30"><rect width="60" height="30" fill="#012169"/><path d="M0,0 60,30M60,0 0,30" stroke="#fff" stroke-width="6"/><path d="M0,0 60,30M60,0 0,30" stroke="#c8102e" stroke-width="2.4"/><path d="M30,0v30M0,15h60" stroke="#fff" stroke-width="10"/><path d="M30,0v30M0,15h60" stroke="#c8102e" stroke-width="6"/></svg>',
        ru: '<svg viewBox="0 0 20 14"><rect width="20" height="4.67" fill="#fff"/><rect y="4.67" width="20" height="4.67" fill="#0039a6"/><rect y="9.33" width="20" height="4.67" fill="#d52b1e"/></svg>',
        vi: '<svg viewBox="0 0 20 14"><rect width="20" height="14" fill="#da251d"/><polygon fill="#ff0" points="10,2.6 11.06,5.86 14.49,5.86 11.72,7.88 12.77,11.14 10,9.12 7.23,11.14 8.28,7.88 5.51,5.86 8.94,5.86"/></svg>',
        my: '<svg viewBox="0 0 20 14"><rect width="20" height="14" fill="#fff"/><g fill="#cc0001"><rect y="0" width="20" height="1"/><rect y="2" width="20" height="1"/><rect y="4" width="20" height="1"/><rect y="6" width="20" height="1"/><rect y="8" width="20" height="1"/><rect y="10" width="20" height="1"/><rect y="12" width="20" height="1"/></g><rect width="10" height="8" fill="#010066"/><circle cx="4.2" cy="4" r="2.5" fill="#fc0"/><circle cx="5" cy="4" r="2.1" fill="#010066"/><polygon fill="#fc0" points="7.6,2.6 7.95,3.6 9,3.65 8.15,4.25 8.45,5.25 7.6,4.65 6.75,5.25 7.05,4.25 6.2,3.65 7.25,3.6"/></svg>',
        th: '<svg viewBox="0 0 20 14"><rect width="20" height="14" fill="#a51931"/><rect y="2.33" width="20" height="9.33" fill="#f4f5f8"/><rect y="4.67" width="20" height="4.67" fill="#2d2a4a"/></svg>'
      };
      var N = { en: 'English', ru: 'Русский', vi: 'Tiếng Việt', my: 'Bahasa Melayu', th: 'ไทย' };
      /* more flags: every language of the site (simplified, 20×14) */
      F.ms = F.my;
      F.de = '<svg viewBox="0 0 20 14"><rect width="20" height="4.67" fill="#000"/><rect y="4.67" width="20" height="4.67" fill="#dd0000"/><rect y="9.33" width="20" height="4.67" fill="#ffce00"/></svg>';
      F.es = '<svg viewBox="0 0 20 14"><rect width="20" height="14" fill="#c60b1e"/><rect y="3.5" width="20" height="7" fill="#ffc400"/></svg>';
      F.fr = '<svg viewBox="0 0 20 14"><rect width="6.67" height="14" fill="#0055a4"/><rect x="6.67" width="6.67" height="14" fill="#fff"/><rect x="13.33" width="6.67" height="14" fill="#ef4135"/></svg>';
      F.it = '<svg viewBox="0 0 20 14"><rect width="6.67" height="14" fill="#009246"/><rect x="6.67" width="6.67" height="14" fill="#fff"/><rect x="13.33" width="6.67" height="14" fill="#ce2b37"/></svg>';
      F.pl = '<svg viewBox="0 0 20 14"><rect width="20" height="7" fill="#fff"/><rect y="7" width="20" height="7" fill="#dc143c"/></svg>';
      F.pt = '<svg viewBox="0 0 20 14"><rect width="20" height="14" fill="#009c3b"/><polygon points="10,1.6 18.2,7 10,12.4 1.8,7" fill="#ffdf00"/><circle cx="10" cy="7" r="3.1" fill="#002776"/></svg>';
      F.ja = '<svg viewBox="0 0 20 14"><rect width="20" height="14" fill="#fff"/><circle cx="10" cy="7" r="4.2" fill="#bc002d"/></svg>';
      F.ko = '<svg viewBox="0 0 20 14"><rect width="20" height="14" fill="#fff"/><path d="M6.5 7a3.5 3.5 0 0 1 7 0z" fill="#cd2e3a"/><path d="M6.5 7a3.5 3.5 0 0 0 7 0z" fill="#0047a0"/><g stroke="#000" stroke-width=".7"><path d="M2.2 2.6l2 1.4M2.6 2l2 1.4M15.8 11.4l2-1.4M15.4 10.8l2-1.4M15.8 2.6l2 1.4M2.2 11.4l2-1.4"/></g></svg>';
      F.hi = '<svg viewBox="0 0 20 14"><rect width="20" height="4.67" fill="#ff9933"/><rect y="4.67" width="20" height="4.67" fill="#fff"/><rect y="9.33" width="20" height="4.67" fill="#138808"/><circle cx="10" cy="7" r="1.8" fill="none" stroke="#000080" stroke-width=".5"/></svg>';
      F.ar = '<svg viewBox="0 0 20 14"><rect width="20" height="14" fill="#006c35"/><rect x="5" y="8.6" width="10" height=".9" fill="#fff"/><path d="M6 5.2h8M7 6.4h6" stroke="#fff" stroke-width=".7"/></svg>';
      F.fa = '<svg viewBox="0 0 20 14"><rect width="20" height="4.67" fill="#239f40"/><rect y="4.67" width="20" height="4.67" fill="#fff"/><rect y="9.33" width="20" height="4.67" fill="#da0000"/><circle cx="10" cy="7" r="1.4" fill="#da0000"/></svg>';
      F.fi = F.fil = '<svg viewBox="0 0 20 14"><rect width="20" height="7" fill="#0038a8"/><rect y="7" width="20" height="7" fill="#ce1126"/><polygon points="0,0 12,7 0,14" fill="#fff"/><circle cx="3.8" cy="7" r="1.5" fill="#fcd116"/></svg>';
      F.ka = '<svg viewBox="0 0 20 14"><rect width="20" height="14" fill="#fff"/><rect x="8.6" width="2.8" height="14" fill="#ff0000"/><rect y="5.6" width="20" height="2.8" fill="#ff0000"/><g fill="#ff0000"><rect x="3.6" y="1.4" width=".9" height="2.6"/><rect x="2.75" y="2.25" width="2.6" height=".9"/><rect x="15.5" y="1.4" width=".9" height="2.6"/><rect x="14.65" y="2.25" width="2.6" height=".9"/><rect x="3.6" y="10" width=".9" height="2.6"/><rect x="2.75" y="10.85" width="2.6" height=".9"/><rect x="15.5" y="10" width=".9" height="2.6"/><rect x="14.65" y="10.85" width="2.6" height=".9"/></g></svg>';
      F.am = '<svg viewBox="0 0 20 14"><rect width="20" height="4.67" fill="#078930"/><rect y="4.67" width="20" height="4.67" fill="#fcdd09"/><rect y="9.33" width="20" height="4.67" fill="#da121a"/><circle cx="10" cy="7" r="3" fill="#0f47af"/><polygon points="10,4.7 10.6,6.4 12.3,6.4 10.9,7.4 11.4,9.1 10,8.1 8.6,9.1 9.1,7.4 7.7,6.4 9.4,6.4" fill="#fcdd09"/></svg>';
      F.tr = '<svg viewBox="0 0 20 14"><rect width="20" height="14" fill="#e30a17"/><circle cx="7.5" cy="7" r="3.3" fill="#fff"/><circle cx="8.4" cy="7" r="2.6" fill="#e30a17"/><polygon points="11.2,7 13.6,6.2 12.1,8.2 12.1,5.8 13.6,7.8" fill="#fff"/></svg>';
      F.zh = '<svg viewBox="0 0 20 14"><rect width="20" height="14" fill="#de2910"/><polygon points="4,1.6 4.7,3.6 6.8,3.6 5.1,4.9 5.8,6.9 4,5.7 2.2,6.9 2.9,4.9 1.2,3.6 3.3,3.6" fill="#ffde00"/></svg>';
      F.id = '<svg viewBox="0 0 20 14"><rect width="20" height="7" fill="#ce1126"/><rect y="7" width="20" height="7" fill="#fff"/></svg>';
      Object.assign(N, { ms: 'Bahasa Melayu', de: 'Deutsch', es: 'Español', fr: 'Français', it: 'Italiano', pl: 'Polski', pt: 'Português', ja: '日本語', ko: '한국어', hi: 'हिन्दी', ar: 'العربية', fa: 'فارسی', fi: 'Filipino', fil: 'Filipino', ka: 'ქართული', am: 'አማርኛ', tr: 'Türkçe', zh: '中文', id: 'Indonesia' });
      var GLL = '01#%$▲▼/AIX<>';
      var st = document.createElement('style');
      st.textContent = '.langMenu{left:auto !important;right:0 !important;width:auto !important;min-width:200px !important}' +
        '.langMenu .langBtn.phx-lang{display:flex !important;align-items:center;gap:10px;white-space:nowrap;justify-content:flex-start;padding:0 12px !important}' +
        '.phx-flag{display:inline-block;width:20px;height:14px;flex:none;border-radius:2px;overflow:hidden;box-shadow:0 0 0 1px rgba(255,255,255,.18)}' +
        '.phx-flag svg{display:block;width:100%;height:100%}' +
        '.phx-lcode{min-width:24px}' +
        '.phx-ln{font-family:"Nasalization Rg",Arial,sans-serif;font-size:12px;letter-spacing:.5px;text-transform:none;color:#9a9a9a;transition:color .25s,text-shadow .25s}' +
        '.langBtn.phx-lang:hover .phx-ln,.langBtn.phx-lang.active .phx-ln{color:#fff}' +
        '.langBtn.phx-lang:hover .phx-ln{text-shadow:0 0 10px rgba(253,75,3,.6)}' +
        '.phx-ln b{font-weight:400;color:#FD4B03}' +
        '.langHead .phx-flag{margin-right:6px;vertical-align:-2px;width:18px;height:12px}';
      document.head.appendChild(st);
      var code = function(a){
        var m = (a.getAttribute('href') || '').match(/lang=([a-z]{2})-([A-Z]{2})/);
        var c = (a.textContent || '').trim().toLowerCase().slice(0, 2);
        return F[c] ? c : (m && F[m[1]] ? m[1] : (m && m[2] === 'MY' ? 'my' : c));
      };
      [].slice.call(document.querySelectorAll('.langMenu .langBtn')).forEach(function(a){
        var c = code(a); if (!F[c] || a.querySelector('.phx-flag')) return;
        var tn = [].slice.call(a.childNodes).filter(function(n){ return n.nodeType === 3 && n.textContent.trim(); })[0];
        a.classList.add('phx-lang');
        var fl = document.createElement('span'); fl.className = 'phx-flag'; fl.innerHTML = F[c]; a.insertBefore(fl, a.firstChild);
        if (tn) { var cs = document.createElement('span'); cs.className = 'phx-lcode'; tn.parentNode.insertBefore(cs, tn); cs.appendChild(tn); }
        var ln = document.createElement('span'); ln.className = 'phx-ln'; ln.textContent = N[c]; a.appendChild(ln);
        var name = N[c], iv;
        a.addEventListener('mouseenter', function(){
          var f = 0; clearInterval(iv);
          iv = setInterval(function(){
            f++;
            ln.innerHTML = '';
            name.split('').forEach(function(ch, i){
              if (ch === ' ' || i < f / 2.2) { ln.appendChild(document.createTextNode(ch)); }
              else { var b = document.createElement('b'); b.textContent = GLL.charAt((Math.random() * GLL.length) | 0); ln.appendChild(b); }
            });
            if (f / 2.2 >= name.length) { clearInterval(iv); ln.textContent = name; }
          }, 40);
        });
      });
      [].slice.call(document.querySelectorAll('.langHead')).forEach(function(h){
        var tn = [].slice.call(h.childNodes).filter(function(n){ return n.nodeType === 3 && n.textContent.trim(); })[0];
        var c = tn ? tn.textContent.trim().toLowerCase().slice(0, 2) : '';
        if (!F[c] || h.querySelector('.phx-flag')) return;
        var fl = document.createElement('span'); fl.className = 'phx-flag'; fl.innerHTML = F[c]; h.insertBefore(fl, tn);
      });
    })();

    /* Language hint: visitors whose phone/browser language is RU / VI / TH / MS get a one-time offer to switch */
    (function(){
      try { if (localStorage.getItem('phxLangHint')) return; } catch (e) {}
      var LH = {
        ru: ['ru-RU', '\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0441\u0430\u0439\u0442 \u043D\u0430 \u0440\u0443\u0441\u0441\u043A\u043E\u043C?', '\u0414\u0430, \u0440\u0443\u0441\u0441\u043A\u0438\u0439'],
        vi: ['vi-VI', 'Xem trang web b\u1EB1ng Ti\u1EBFng Vi\u1EC7t?', 'C\u00F3, Ti\u1EBFng Vi\u1EC7t'],
        th: ['th-TH', '\u0E14\u0E39\u0E40\u0E27\u0E47\u0E1A\u0E44\u0E0B\u0E15\u0E4C\u0E40\u0E1B\u0E47\u0E19\u0E20\u0E32\u0E29\u0E32\u0E44\u0E17\u0E22?', '\u0E43\u0E0A\u0E48 \u0E20\u0E32\u0E29\u0E32\u0E44\u0E17\u0E22'],
        ms: ['ms-MY', 'Lihat laman dalam Bahasa Melayu?', 'Ya, Bahasa Melayu']
      };
      var force = (location.hash.match(/phxlang=([a-z]{2})/) || [])[1];
      var want = force || (((navigator.languages && navigator.languages[0]) || navigator.language || '') + '').slice(0, 2).toLowerCase();
      var cur = (document.documentElement.lang || 'en').slice(0, 2).toLowerCase();
      var d = LH[want]; if (!d || (want === cur && !force)) return;
      var lc = document.createElement('style');
      lc.textContent = '#phx-lh{position:fixed;top:84px;right:24px;z-index:2147483001;display:flex;align-items:center;gap:12px;max-width:calc(100vw - 48px);box-sizing:border-box;padding:10px 10px 10px 14px;' +
        'background:rgba(20,20,20,.97);box-shadow:inset 0 0 0 1px #FD4B03,0 12px 30px rgba(0,0,0,.5);clip-path:polygon(10px 0,100% 0,100% calc(100% - 10px),calc(100% - 10px) 100%,0 100%,0 10px);' +
        'font:12px/1.3 "Nasalization Rg",Arial,sans-serif;color:#fff;letter-spacing:.5px;opacity:0;transform:translateY(-12px);pointer-events:none;transition:opacity .4s,transform .4s}' +
        '#phx-lh.on{opacity:1;transform:none;pointer-events:auto}' +
        '#phx-lh .f{display:flex;flex:0 0 auto}#phx-lh .f .phx-flag{width:22px;height:15px}' +
        '#phx-lh .q{flex:1 1 auto;min-width:0}' +
        '#phx-lh .y{flex:0 0 auto;padding:9px 12px;background:#FD4B03;color:#141414;text-decoration:none;font-size:11px;letter-spacing:1px;white-space:nowrap;' +
        'clip-path:polygon(6px 0,100% 0,100% calc(100% - 6px),calc(100% - 6px) 100%,0 100%,0 6px)}' +
        '#phx-lh .y:hover{filter:brightness(1.15)}' +
        '#phx-lh .x{flex:0 0 auto;width:28px;height:28px;border:0;background:none;color:#8a8a8a;font:20px/1 Arial;cursor:pointer;padding:0}#phx-lh .x:hover{color:#fff}' +
        '@media (max-width:600px){#phx-lh{top:auto;bottom:122px;left:12px;right:12px;max-width:none}}';
      document.head.appendChild(lc);
      var hb = document.createElement('div'); hb.id = 'phx-lh'; hb.setAttribute('role', 'dialog');
      hb.innerHTML = '<span class="f"></span><span class="q">' + d[1] + '</span><a class="y" href="/changelang/?lang=' + d[0] + '">' + d[2] + '</a><button class="x" type="button" aria-label="Close">\u00D7</button>';
      var fl = document.querySelector('.langMenu a[href*="lang=' + d[0] + '"] .phx-flag');
      if (fl) hb.querySelector('.f').appendChild(fl.cloneNode(true));
      var hdone = function(){ try { localStorage.setItem('phxLangHint', '1'); } catch (e) {} };
      hb.querySelector('.y').addEventListener('click', hdone);
      hb.querySelector('.x').onclick = function(){ hdone(); hb.classList.remove('on'); setTimeout(function(){ hb.remove(); }, 500); };
      document.body.appendChild(hb);
      setTimeout(function(){
        hb.classList.add('on');
        if (want !== 'th' && typeof phxCompute === 'function') try { phxCompute([hb.querySelector('.q')], { step: 0.7, scr: 6, lap: 1, ms: 40 }); } catch (e) {}
      }, 3500);
      setTimeout(function(){ hb.classList.remove('on'); }, 25000);
    })();

    /* Latest news: 3 newest posts of the Telegram channel (news.json is refreshed from t.me/s/phoinexesofficial) */
    (function(){
      var ft = document.querySelector('footer.siteFooter') || document.querySelector('footer'); if (!ft) return;
      var NEWS = 'https://raw.githubusercontent.com/vpozhar556-star/phoinexes-widget/main/news.json?t=' + Math.floor(Date.now() / 300000);
      var esc = function(s){ return String(s || '').replace(/[&<>"]/g, function(c){ return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
      var nrun = function(){
        fetch(NEWS).then(function(r){ return r.json(); }).then(function(j){
          if (!j || !j.posts || !j.posts.length) return;
          var nc = document.createElement('style');
          nc.textContent = '.phx-news{padding:60px 0 60px}' +
            '.phx-news .phx-nh{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-bottom:20px}' +
            '.phx-news .phx-nh .titleWrapper{margin:0}' +
            '.phx-news .phx-ch{font:11px/1 "Nasalization Rg",Arial,sans-serif;letter-spacing:2px;color:#FD4B03;text-decoration:none;white-space:nowrap}' +
            '.phx-news .phx-ch:hover{filter:brightness(1.2)}' +
            '.phx-news .phx-gr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}' +
            '.phx-news .phx-nc{display:flex;flex-direction:column;background:#141414;color:#fff;text-decoration:none;box-shadow:inset 0 0 0 1px #2e2e2e;' +
            'clip-path:polygon(12px 0,100% 0,100% calc(100% - 12px),calc(100% - 12px) 100%,0 100%,0 12px);opacity:0;transform:translateY(18px);transition:opacity .6s,transform .6s,box-shadow .25s}' +
            '.phx-news .phx-nc.in{opacity:1;transform:none}' +
            '.phx-news .phx-nc:hover{box-shadow:inset 0 0 0 1px #FD4B03}' +
            '.phx-news .phx-im{position:relative;aspect-ratio:1/1;overflow:hidden;background:radial-gradient(circle at 70% 40%,rgba(253,75,3,.35),transparent 60%),#0b0b0b}' +
            '.phx-news .phx-im i{position:absolute;left:-24px;top:-24px;right:-24px;bottom:-24px;background:50% 50%/cover no-repeat;filter:blur(18px) brightness(.5)}' +
            '.phx-news .phx-im img{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:contain;transition:transform .6s}' +
            '.phx-news .phx-nc:hover .phx-im img{transform:scale(1.04)}' +
            '.phx-news .phx-im img ~ b{display:none}' +
            '.phx-news .phx-im b{position:absolute;left:16px;bottom:12px;font:400 22px/1 "Nasalization Rg",Arial,sans-serif;letter-spacing:3px;color:rgba(255,255,255,.14)}' +
            '.phx-news .phx-bd{display:flex;flex-direction:column;gap:8px;padding:14px 16px 16px;flex:1}' +
            '.phx-news .phx-dt{font:11px/1 Arial,sans-serif;color:#8a8a8a;letter-spacing:.5px}' +
            '.phx-news .phx-dt i{display:inline-block;width:6px;height:6px;border-radius:50%;background:#FD4B03;margin-right:6px;box-shadow:0 0 6px #FD4B03;vertical-align:1px}' +
            '.phx-news .phx-tl{font:14px/1.35 "Nasalization Rg",Arial,sans-serif;color:#fff;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}' +
            '.phx-news .phx-tx{font:13px/1.5 Arial,sans-serif;color:#a3a3a3;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;white-space:pre-line}' +
            '.phx-news .phx-mo{margin-top:auto;padding-top:4px;font:11px/1 "Nasalization Rg",Arial,sans-serif;letter-spacing:2px;color:#FD4B03}' +
            '@media (max-width:900px){.phx-news .phx-gr{grid-template-columns:1fr}.phx-news{padding:40px 0}}';
          document.head.appendChild(nc);
          var lang = document.documentElement.lang || 'en';
          /* labels in the page language (English for the rest) */
          var NL = { ru: ['Последние новости', 'ЧИТАТЬ В TELEGRAM', 'TELEGRAM-КАНАЛ'], uk: ['Останні новини', 'ЧИТАТИ В TELEGRAM', 'TELEGRAM-КАНАЛ'], de: ['Neuigkeiten', 'IN TELEGRAM LESEN', 'TELEGRAM-KANAL'], es: ['Últimas noticias', 'LEER EN TELEGRAM', 'CANAL DE TELEGRAM'], fr: ['Actualités', 'LIRE SUR TELEGRAM', 'CHAÎNE TELEGRAM'], it: ['Ultime notizie', 'LEGGI SU TELEGRAM', 'CANALE TELEGRAM'], pl: ['Najnowsze wiadomości', 'CZYTAJ W TELEGRAMIE', 'KANAŁ TELEGRAM'], pt: ['Últimas notícias', 'LER NO TELEGRAM', 'CANAL DO TELEGRAM'] }[String(lang).slice(0, 2).toLowerCase()] || ['Latest News', 'READ IN TELEGRAM', 'TELEGRAM CHANNEL'];
          var cards = j.posts.slice(0, 3).map(function(p){
            var lines = String(p.text || '').split('\n').filter(function(s){ return s.trim(); });
            var title = lines.shift() || '', body = lines.join('\n');
            var dt = '';
            try { var dd = new Date(p.date); dt = dd.toLocaleDateString(lang, { day: 'numeric', month: 'short' }) + ' \u00B7 ' + dd.toLocaleTimeString(lang, { hour: '2-digit', minute: '2-digit' }); } catch (e) {}
            return '<a class="phx-nc" href="' + esc(p.url) + '" target="_blank" rel="noopener">' +
              '<span class="phx-im">' + (p.image ? '<i style="background-image:url(\'' + esc(p.image) + '\')"></i><img src="' + esc(p.image) + '" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.parentNode.removeChild(this.previousSibling);this.remove()">' : '') + '<b>PHOINEXES</b></span>' +
              '<span class="phx-bd"><span class="phx-dt"><i></i>' + esc(dt) + '</span><span class="phx-tl">' + esc(title) + '</span>' +
              (body ? '<span class="phx-tx">' + esc(body) + '</span>' : '') + '<span class="phx-mo">' + NL[1] + ' \u203A</span></span></a>';
          }).join('');
          var sec = document.createElement('section'); sec.className = 'phx-news';
          sec.innerHTML = '<div class="container"><div class="phx-nh"><div class="titleWrapper"><h2 class="sectionTitle">' + NL[0] + '</h2></div>' +
            '<a class="phx-ch" href="' + esc(j.channel || 'https://t.me/phoinexesofficial') + '" target="_blank" rel="noopener">' + NL[2] + ' \u203A</a></div>' +
            '<div class="phx-gr">' + cards + '</div></div>';
          var tapS = document.querySelector('.phx-tap');
          ft.parentNode.insertBefore(sec, tapS && tapS.parentNode === ft.parentNode ? tapS : ft);
          var h2 = sec.querySelector('h2'), nl = [].slice.call(sec.querySelectorAll('.phx-nc'));
          if ('IntersectionObserver' in window) {
            if (typeof phxCompute === 'function') h2.classList.add('phx-sw');
            var nio = new IntersectionObserver(function(es){
              es.forEach(function(en){
                if (!en.isIntersecting) return;
                nio.unobserve(en.target);
                if (en.target === h2) { h2.classList.remove('phx-sw'); try { phxCompute([h2], { step: 1.1, scr: 8, lap: 0.4, ms: 45 }); } catch (e) {} }
                else setTimeout(function(){ en.target.classList.add('in'); }, nl.indexOf(en.target) * 140);
              });
            }, { threshold: 0.25 });
            nio.observe(h2); nl.forEach(function(c){ nio.observe(c); });
          } else nl.forEach(function(c){ c.classList.add('in'); });
        }).catch(function(){});
      };
      if ('IntersectionObserver' in window) {
        var fio = new IntersectionObserver(function(es){ if (es[0].isIntersecting) { fio.disconnect(); nrun(); } }, { rootMargin: '900px 0px' });
        fio.observe(ft);
      } else nrun();
    })();


    /* Plan cards: 3D tilt + glow on hover (tap pulse on phones), plan name "computes" when the plan changes */
    (function(){
      var slider = document.querySelector('.planSlider'); if (!slider) return;
      var pc = document.createElement('style');
      pc.textContent = '.planSlider .swiper-slide{perspective:1100px}' +
        '.planSlider .planCard{transform-style:preserve-3d;transition:transform .25s ease-out,box-shadow .35s;will-change:transform}' +
        '.planSlider .planCard::after{content:"";position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:3;opacity:0;transition:opacity .35s;' +
        'background:radial-gradient(circle at var(--mx,50%) var(--my,30%),rgba(255,180,120,.22),rgba(253,75,3,.08) 35%,transparent 65%)}' +
        '.planSlider .planCard.phx-tilt{box-shadow:0 18px 40px rgba(0,0,0,.45),0 0 0 1px rgba(253,75,3,.55),0 0 28px rgba(253,75,3,.35)}' +
        '.planSlider .planCard.phx-tilt::after{opacity:1}' +
        '.planSlider .planCard.phx-tap{animation:phxTap .9s ease-out}' +
        '@keyframes phxTap{0%{transform:none;box-shadow:none}30%{transform:rotateX(5deg) rotateY(-6deg) scale(1.015);box-shadow:0 0 0 1px rgba(253,75,3,.7),0 0 30px rgba(253,75,3,.45)}100%{transform:none;box-shadow:none}}' +
        '@media (prefers-reduced-motion:reduce){.planSlider .planCard{transition:none}.planSlider .planCard.phx-tap{animation:none}}';
      document.head.appendChild(pc);
      var act = function(){ return slider.querySelector('.swiper-slide-active .planCard'); };
      var calc = function(card){
        if (!card || typeof phxCompute !== 'function') return;
        var nm = card.querySelector('.planHead .name'); if (nm && !nm.__phxMi) try { phxCompute([nm], { step: 1.4, scr: 7, lap: 1, ms: 40 }); } catch (e) {}
      };
      var fine = window.matchMedia && matchMedia('(hover:hover) and (pointer:fine)').matches;
      if (fine) {
        var cur = null;
        slider.addEventListener('mousemove', function(e){
          var c = act(); if (!c) return;
          if (cur !== c) { if (cur) { cur.classList.remove('phx-tilt'); cur.style.transform = ''; } cur = c; c.classList.add('phx-tilt'); calc(c); }
          var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
          c.style.transform = 'rotateX(' + ((0.5 - y) * 7).toFixed(2) + 'deg) rotateY(' + ((x - 0.5) * 9).toFixed(2) + 'deg) translateZ(0)';
          c.style.setProperty('--mx', (x * 100).toFixed(1) + '%'); c.style.setProperty('--my', (y * 100).toFixed(1) + '%');
        });
        slider.addEventListener('mouseleave', function(){ if (cur) { cur.classList.remove('phx-tilt'); cur.style.transform = ''; cur = null; } });
      } else {
        slider.addEventListener('touchstart', function(){
          var c = act(); if (!c) return;
          c.classList.remove('phx-tap'); void c.offsetWidth; c.classList.add('phx-tap'); calc(c);
        }, { passive: true });
      }
      /* the plan is switched from the "Your invest plan" select: compute the new name */
      if ('MutationObserver' in window) {
        var last = act();
        new MutationObserver(function(){
          var c = act(); if (c && c !== last) { last = c; calc(c); }
        }).observe(slider, { subtree: true, attributes: true, attributeFilter: ['class'] });
      }
    })();

    /* "How to Get Started": a pulse line runs down the steps while scrolling, each step lights up in turn */
    (function(){
      var ol = document.querySelector('.stepsSection ol'); if (!ol) return;
      var items = [].slice.call(ol.children); if (items.length < 2) return;
      var tc = document.createElement('style');
      tc.textContent = '.stepsSection ol.phx-tl{position:relative;padding-left:30px !important}' +
        '.phx-tl .phx-tl-rail{position:absolute;left:7px;top:6px;bottom:6px;width:2px;background:rgba(255,255,255,.12);border-radius:2px}' +
        '.phx-tl .phx-tl-fill{position:absolute;left:0;top:0;width:100%;height:var(--h,0%);background:linear-gradient(#FD4B03,#ff8a3d);box-shadow:0 0 8px rgba(253,75,3,.9)}' +
        '.phx-tl .phx-tl-fill::after{content:"";position:absolute;left:50%;bottom:-5px;width:10px;height:10px;margin-left:-5px;border-radius:50%;background:#fff;box-shadow:0 0 6px #fff,0 0 16px #FD4B03,0 0 28px #FD4B03;opacity:var(--o,0)}' +
        '.phx-tl > li{position:relative;opacity:.42;transition:opacity .5s}' +
        '.phx-tl > li::before{content:"";position:absolute;left:-28px;top:3px;width:12px;height:12px;box-sizing:border-box;border-radius:50%;border:2px solid #4a4a4a;background:#141414;transition:border-color .4s,box-shadow .4s,background .4s}' +
        '.phx-tl > li.on{opacity:1}' +
        '.phx-tl > li.on::before{border-color:#FD4B03;background:#FD4B03;box-shadow:0 0 0 4px rgba(253,75,3,.18),0 0 14px rgba(253,75,3,.9)}' +
        '.phx-tl > li.hit::before{animation:phxStepHit .8s ease-out}' +
        '@keyframes phxStepHit{0%{box-shadow:0 0 0 0 rgba(253,75,3,.8),0 0 14px rgba(253,75,3,.9)}100%{box-shadow:0 0 0 14px rgba(253,75,3,0),0 0 14px rgba(253,75,3,.9)}}' +
        '.stepsSection .countCard .cardCount{transition:color .5s,text-shadow .5s}' +
        '.stepsSection .countCard.phx-on .cardCount{color:#FD4B03;text-shadow:0 0 14px rgba(253,75,3,.75)}';
      document.head.appendChild(tc);
      ol.classList.add('phx-tl');
      var rail = document.createElement('span'); rail.className = 'phx-tl-rail'; rail.innerHTML = '<span class="phx-tl-fill"></span>';
      ol.appendChild(rail);
      var fill = rail.firstChild;
      var cards = [].slice.call(document.querySelectorAll('.stepsSection .countCard'));
      var cardFor = function(k){ var t = 'step ' + (k + 1); return cards.filter(function(c){ return (c.textContent || '').trim().toLowerCase() === t; })[0]; };
      var upd = function(){
        var r = ol.getBoundingClientRect(); if (!r.height) return;
        var p = Math.max(0, Math.min(1, (innerHeight * 0.62 - r.top) / r.height));
        fill.style.setProperty('--h', (p * 100).toFixed(1) + '%');
        fill.style.setProperty('--o', p > 0 && p < 1 ? 1 : 0);
        items.forEach(function(li, k){
          var on = li.getBoundingClientRect().top - r.top + 8 <= p * r.height + 1;
          if (on && !li.classList.contains('on')) { li.classList.add('on', 'hit'); setTimeout(function(){ li.classList.remove('hit'); }, 900); }
          if (!on && li.classList.contains('on')) li.classList.remove('on');
          var cc = cardFor(k); if (cc) cc.classList.toggle('phx-on', on);
        });
      };
      var tk = 0;
      window.addEventListener('scroll', function(){ if (tk) return; tk = 1; requestAnimationFrame(function(){ tk = 0; upd(); }); }, { passive: true });
      window.addEventListener('resize', upd);
      upd();
    })();

    /* Easter egg: 5 quick clicks on the logo -> PULSE mode for ~2.5 s (green wave + heartbeat line) */
    (function(){
      var logos = [].slice.call(document.querySelectorAll('a.logoLink'));
      if (!logos.length) return;
      var ec = document.createElement('style');
      ec.textContent = '.phx-pz{position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:2147483646}' +
        '.phx-pz-tint{background:#1dff8c;mix-blend-mode:hue;opacity:0;transition:opacity .25s}' +
        '.phx-pz-tint.on{opacity:1}' +
        '.phx-pz-t{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;color:#eafff3;opacity:0;transition:opacity .3s;' +
        'font:900 clamp(34px,8vw,92px)/1 Orbitron,"Nasalization Rg",Arial,sans-serif;letter-spacing:.12em;text-shadow:0 0 18px #1dff8c,0 0 42px #0bd66a}' +
        '.phx-pz-t small{font:600 clamp(10px,1.6vw,14px)/1 Orbitron,"Nasalization Rg",Arial,sans-serif;letter-spacing:.45em;color:#9dffc9;text-shadow:0 0 10px #1dff8c}' +
        '.phx-pz-t.on{opacity:1}' +
        'html.phx-pz-shake body{animation:phxShake .28s steps(2) 2}' +
        '@keyframes phxShake{0%{transform:translate(0,0)}25%{transform:translate(-3px,1px)}50%{transform:translate(2px,-2px)}75%{transform:translate(-1px,2px)}100%{transform:translate(0,0)}}';
      document.head.appendChild(ec);
      var GLP = '01#%$\u25B2\u25BC/<>AIX';
      var busy = 0;
      var pulse = function(ox, oy){
        if (busy) return; busy = 1; try { document.dispatchEvent(new Event('phx-pulse')); } catch (e) {}
        if (!document.querySelector('link[href*="Orbitron"]')) { var fl = document.createElement('link'); fl.rel = 'stylesheet'; fl.href = 'https://fonts.googleapis.com/css2?family=Orbitron:wght@600;900&display=swap'; document.head.appendChild(fl); }
        var tint = document.createElement('div'); tint.className = 'phx-pz phx-pz-tint';
        var cv = document.createElement('canvas'); cv.className = 'phx-pz';
        var tx = document.createElement('div'); tx.className = 'phx-pz phx-pz-t'; tx.innerHTML = '<span>PULSE</span><small>SYSTEM ONLINE</small>';
        document.body.appendChild(tint); document.body.appendChild(cv); document.body.appendChild(tx);
        var W = innerWidth, H = innerHeight, dpr = Math.min(window.devicePixelRatio || 1, 2);
        cv.width = W * dpr; cv.height = H * dpr; var g = cv.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0);
        var de = document.documentElement; de.classList.add('phx-pz-shake'); setTimeout(function(){ de.classList.remove('phx-pz-shake'); }, 600);
        requestAnimationFrame(function(){ tint.classList.add('on'); });
        var big = tx.querySelector('span'), fin = 'PULSE', f = 0;
        setTimeout(function(){ tx.classList.add('on'); }, 350);
        var dv = setInterval(function(){
          f++; var o = ''; for (var i = 0; i < fin.length; i++) o += f > 4 + i * 2 ? fin[i] : GLP.charAt((Math.random() * GLP.length) | 0);
          big.textContent = o; if (f > 4 + fin.length * 2) clearInterval(dv);
        }, 55);
        var ecg = function(x){
          var c = W / 2, u = Math.min(W, 900) / 900, d = x - c;
          if (d < -90 * u || d > 90 * u) return 0;
          if (d < -50 * u) return -Math.sin((d + 90 * u) / (40 * u) * Math.PI) * 10 * u;
          if (d < -20 * u) return 0;
          if (d < -10 * u) return (d + 20 * u) / (10 * u) * 18 * u;
          if (d < 0) return 18 * u - (d + 10 * u) / (10 * u) * 140 * u;
          if (d < 12 * u) return -122 * u + d / (12 * u) * 175 * u;
          if (d < 26 * u) return 53 * u - (d - 12 * u) / (14 * u) * 53 * u;
          if (d < 46 * u) return 0;
          return -Math.sin((d - 46 * u) / (44 * u) * Math.PI) * 16 * u;
        };
        var t0 = performance.now(), D = 2300, cy = H * 0.5;
        var fr = function(now){
          var k = Math.min(1, (now - t0) / D);
          g.clearRect(0, 0, W, H);
          for (var w = 0; w < 3; w++) {
            var kk = k * 1.25 - w * 0.12; if (kk <= 0 || kk >= 1) continue;
            var rr = kk * Math.hypot(W, H);
            g.beginPath(); g.arc(ox, oy, rr, 0, Math.PI * 2);
            g.strokeStyle = 'rgba(29,255,140,' + (0.55 * (1 - kk)) + ')'; g.lineWidth = 3 + 10 * (1 - kk); g.stroke();
          }
          var head = Math.min(1, k / 0.6) * W;
          g.save(); g.shadowColor = '#1dff8c'; g.shadowBlur = 18; g.lineWidth = 3; g.lineJoin = 'round';
          g.strokeStyle = 'rgba(29,255,140,' + (k < 0.75 ? 0.95 : 0.95 * (1 - (k - 0.75) / 0.25)) + ')';
          g.beginPath(); for (var x = 0; x <= head; x += 3) { var y = cy + ecg(x); if (x === 0) g.moveTo(x, y); else g.lineTo(x, y); } g.stroke();
          if (k < 0.6) { g.fillStyle = '#eafff3'; g.beginPath(); g.arc(head, cy + ecg(head), 5, 0, Math.PI * 2); g.fill(); }
          g.restore();
          if (k < 1) requestAnimationFrame(fr);
          else {
            tint.classList.remove('on'); tx.classList.remove('on'); cv.style.transition = 'opacity .4s'; cv.style.opacity = '0';
            setTimeout(function(){ tint.remove(); cv.remove(); tx.remove(); busy = 0; document.dispatchEvent(new Event('phx-pulse-end')); }, 450);
          }
        };
        requestAnimationFrame(fr);
      };
      var hits = [];
      logos.forEach(function(a){
        a.addEventListener('click', function(e){
          var home = (a.getAttribute('href') || '') === '/' && (location.pathname === '/' || location.pathname === '');
          if (!home) return;
          e.preventDefault();
          try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (x) {}
          var now = Date.now(); hits = hits.filter(function(t){ return now - t < 2500; }); hits.push(now);
          if (hits.length >= 3) { hits = []; var r = a.getBoundingClientRect(); pulse(r.left + r.width / 2, r.top + r.height / 2); }
        });
      });
    })();

    /* PHOINEXES TAP game card at the end of the page: game art on the right (4 variants), button opens the official bot.
       Variant: TAP_ART below (1 boss fight, 2 skins squad, 3 champions, 4 gallery); preview any with #tap=N in the URL */
    (function(){
      var ft = document.querySelector('footer.siteFooter') || document.querySelector('footer'); if (!ft) return;
      var TAP_ART = 1;
      var V = +((location.hash.match(/tap=([1-4])/) || [])[1]) || TAP_ART;
      var BOT = 'https://t.me/PHOINEXES_TaP_BOT', A = 'https://vpozhar556-star.github.io/phoinexes-widget/';
      var gc = document.createElement('style');
      gc.textContent = '.phx-tap{padding:20px 0 70px}' +
        '.phx-tap .phx-tc{position:relative;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);gap:28px;align-items:center;min-height:340px;padding:34px 36px;overflow:hidden;' +
        'background:#141414;box-shadow:inset 0 0 0 1px #FD4B03;clip-path:polygon(16px 0,100% 0,100% calc(100% - 16px),calc(100% - 16px) 100%,0 100%,0 16px)}' +
        '.phx-tap .tx{position:relative;z-index:2}' +
        '.phx-tap .k{font:11px/1 "Nasalization Rg",Arial,sans-serif;letter-spacing:3px;color:#FD4B03}' +
        '.phx-tap h2{margin:12px 0 10px;font:400 clamp(28px,4vw,46px)/1.05 "Nasalization Rg",Arial,sans-serif;color:#fff;letter-spacing:1px}' +
        '.phx-tap h2 b{font-weight:400;color:#FD4B03;text-shadow:0 0 18px rgba(253,75,3,.6)}' +
        '.phx-tap p{margin:0 0 16px;font:15px/1.55 Arial,sans-serif;color:#b5b5b5;max-width:460px}' +
        '.phx-tap .ch{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 22px}' +
        '.phx-tap .ch span{padding:7px 10px;font:11px/1 "Nasalization Rg",Arial,sans-serif;letter-spacing:1px;color:#fff;background:rgba(255,255,255,.05);box-shadow:inset 0 0 0 1px #333}' +
        '.phx-tap .go{display:inline-flex;align-items:center;gap:10px;padding:15px 22px;background:#FD4B03;color:#141414;text-decoration:none;' +
        'font:13px/1 "Nasalization Rg",Arial,sans-serif;letter-spacing:2px;clip-path:polygon(10px 0,100% 0,100% calc(100% - 10px),calc(100% - 10px) 100%,0 100%,0 10px);animation:phxGo 2.6s ease-in-out infinite}' +
        '.phx-tap .go:hover{filter:brightness(1.12)}.phx-tap .go svg{width:18px;height:18px}' +
        '@keyframes phxGo{0%,100%{box-shadow:0 0 0 rgba(253,75,3,0)}50%{box-shadow:0 0 26px rgba(253,75,3,.65)}}' +
        /* art panel: right part of the card, fades into the dark side */
        '.phx-tap .art{position:absolute;right:0;top:0;width:62%;height:100%;overflow:hidden;-webkit-mask:linear-gradient(90deg,transparent 0,#000 28%);mask:linear-gradient(90deg,transparent 0,#000 28%);user-select:none;-webkit-tap-highlight-color:transparent}' +
        '.phx-tap .art .sc{position:absolute;left:0;top:0;width:100%;height:100%;background:50% 50%/cover no-repeat;transition:opacity 1s ease}' +
        '.phx-tap .art .kb{animation:none}' +
        '@keyframes phxKb{from{transform:scale(1) translateX(0)}to{transform:scale(1.05) translateX(-1%)}}' +
        '.phx-tap .art canvas{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none}' +
        '.phx-tap .art .cap{position:absolute;right:18px;bottom:16px;padding:7px 10px;font:11px/1 "Nasalization Rg",Arial,sans-serif;letter-spacing:2px;color:#fff;background:rgba(10,10,10,.65);box-shadow:inset 0 0 0 1px rgba(253,75,3,.6)}' +
        /* variant 1: boss HUD */
        '.phx-tap .hud{position:absolute;right:18px;top:16px;width:min(300px,70%);font:11px/1 "Nasalization Rg",Arial,sans-serif;letter-spacing:2px;color:#d7ffe6;text-shadow:0 0 8px rgba(30,255,120,.6)}' +
        '.phx-tap .hud .bar{margin-top:7px;height:10px;background:rgba(0,0,0,.6);box-shadow:inset 0 0 0 1px rgba(60,255,140,.5)}' +
        '.phx-tap .hud .bar i{display:block;height:100%;width:100%;background:linear-gradient(90deg,#14c45a,#5dff9a);box-shadow:0 0 10px rgba(60,255,140,.7);transition:width .25s}' +
        '.phx-tap .hud .bar.low i{background:linear-gradient(90deg,#ff3b1f,#ff8a3d);box-shadow:0 0 10px rgba(255,80,30,.8)}' +
        '.phx-tap .hit-me{position:absolute;left:58%;top:58%;transform:translate(-50%,-50%);font:12px/1 "Nasalization Rg",Arial,sans-serif;letter-spacing:3px;color:#fff;padding:8px 12px;background:rgba(0,0,0,.55);box-shadow:inset 0 0 0 1px #FD4B03;animation:phxBlink 1.6s ease-in-out infinite;pointer-events:none}' +
        '@keyframes phxBlink{0%,100%{opacity:.35}50%{opacity:1}}' +
                '.phx-tap .art.shake .sc{animation:phxHitShake .18s linear}' +
        '@keyframes phxHitShake{0%{transform:translate(0,0)}25%{transform:translate(-5px,2px)}50%{transform:translate(4px,-3px)}75%{transform:translate(-2px,3px)}100%{transform:translate(0,0)}}' +
        '.phx-tap .dmg{position:absolute;pointer-events:none;font:20px/1 "Nasalization Rg",Arial,sans-serif;color:#fff;text-shadow:0 0 10px #FD4B03,0 0 2px #000;animation:phxDmg .9s ease-out forwards}' +
        '.phx-tap .dmg.crit{font-size:28px;color:#ffd36b;text-shadow:0 0 14px #ff7a00,0 0 2px #000}' +
        '@keyframes phxDmg{0%{opacity:1;transform:translate(-50%,0) scale(.7)}100%{opacity:0;transform:translate(-50%,-80px) scale(1.2)}}' +
        '.phx-tap .slash{position:absolute;pointer-events:none;width:140px;height:4px;margin:-2px 0 0 -70px;background:linear-gradient(90deg,transparent,#fff,#FD4B03,transparent);box-shadow:0 0 14px #FD4B03;animation:phxSlash .35s ease-out forwards}' +
        '@keyframes phxSlash{0%{opacity:1;transform:rotate(var(--r)) scaleX(.2)}100%{opacity:0;transform:rotate(var(--r)) scaleX(1.3)}}' +
        '.phx-tap .win{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;background:rgba(0,0,0,.45);opacity:0;transition:opacity .4s;pointer-events:none;' +
        'font:400 clamp(26px,3.4vw,44px)/1 "Nasalization Rg",Arial,sans-serif;letter-spacing:3px;color:#fff;text-shadow:0 0 18px #FD4B03}' +
        '.phx-tap .win small{font-size:12px;letter-spacing:3px;color:#ffd0b0;text-shadow:none}' +
        '.phx-tap .win.on{opacity:1}' +
        /* variant 4: gallery dots + glitch */
        '.phx-tap .dots{position:absolute;left:32%;bottom:18px;display:flex;gap:8px}' +
        '.phx-tap .dots b{width:22px;height:3px;background:rgba(255,255,255,.25);transition:background .3s}.phx-tap .dots b.on{background:#FD4B03;box-shadow:0 0 8px #FD4B03}' +
        '.phx-tap .art.glitch .sc.cur{animation:phxGlitch .45s steps(3) 1}' +
        '.phx-tap .art.v1 .sc{background-position:50% 38%}' +
        /* variants 2-3: character cards (skins collection / champions podium) */
        '.phx-tap .art.v2{background:radial-gradient(ellipse at 64% 55%,rgba(253,75,3,.30),transparent 62%),#0e0e0e}' +
        '.phx-tap .art.v3{background:radial-gradient(ellipse at 64% 30%,rgba(255,200,80,.26),transparent 60%),radial-gradient(ellipse at 64% 100%,rgba(30,200,120,.20),transparent 60%),#0e0e0e}' +
        '.phx-tap .art.v2 .cap,.phx-tap .art.v3 .cap{top:16px;bottom:auto}' +
        '.phx-tap .deck{position:absolute;right:4%;top:54%;transform:translateY(-50%);width:64%;display:flex;gap:16px;align-items:center;justify-content:center}' +
        '.phx-tap .v3 .deck{top:auto;bottom:0;transform:none;align-items:flex-end}' +
        '.phx-tap .cw{position:relative;flex:1;min-width:0;filter:drop-shadow(0 0 10px var(--c));animation:phxFl 4.2s ease-in-out infinite;animation-delay:var(--d)}' +
        '.phx-tap .cw.big{flex:1.22;z-index:2}' +
        '@keyframes phxFl{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}' +
        '.phx-tap .v3 .cw{animation:none}' +
        '.phx-tap .cd{position:relative;display:block;aspect-ratio:4/5;background:50% 45%/cover no-repeat;overflow:hidden;cursor:pointer;transition:transform .35s cubic-bezier(.2,.8,.2,1);' +
        'clip-path:polygon(12px 0,100% 0,100% calc(100% - 12px),calc(100% - 12px) 100%,0 100%,0 12px);box-shadow:inset 0 0 0 2px var(--c)}' +
        '.phx-tap .cd:hover,.phx-tap .cd.pop{transform:translateY(-10px) scale(1.05)}' +
        '.phx-tap .cd::after{content:"";position:absolute;top:0;left:-60%;width:40%;height:100%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.45),transparent);transform:skewX(-18deg);animation:phxShine 4.2s ease-in-out infinite;animation-delay:var(--d)}' +
        '@keyframes phxShine{0%,62%{left:-60%}100%{left:130%}}' +
        '.phx-tap .cd b{position:absolute;left:0;right:0;bottom:0;padding:18px 6px 8px;text-align:center;font:400 10px/1 "Nasalization Rg",Arial,sans-serif;letter-spacing:2px;color:#fff;background:linear-gradient(0deg,rgba(0,0,0,.85),transparent)}' +
        '.phx-tap .cd b em{display:block;margin-top:4px;font-style:normal;color:var(--c);text-shadow:0 0 8px var(--c)}' +
        '.phx-tap .cd .rk{position:absolute;left:8px;top:8px;width:28px;height:28px;display:flex;align-items:center;justify-content:center;font:400 13px/1 "Nasalization Rg",Arial,sans-serif;color:#141414;background:var(--c);clip-path:polygon(6px 0,100% 0,100% calc(100% - 6px),calc(100% - 6px) 100%,0 100%,0 6px)}' +
        '.phx-tap .stp{height:var(--h);margin-top:8px;display:flex;align-items:center;justify-content:center;font:400 18px/1 "Nasalization Rg",Arial,sans-serif;color:var(--c);' +
        'background:linear-gradient(180deg,rgba(255,255,255,.10),rgba(255,255,255,.02));box-shadow:inset 0 2px 0 var(--c);text-shadow:0 0 10px var(--c)}' +
        '.phx-tap .crown{position:absolute;left:50%;top:-30px;transform:translateX(-50%);width:34px;height:24px;filter:drop-shadow(0 0 8px #ffc94a);animation:phxCr 2.4s ease-in-out infinite}' +
        '@keyframes phxCr{0%,100%{transform:translate(-50%,0) rotate(-4deg)}50%{transform:translate(-50%,-5px) rotate(4deg)}}' +
        '@keyframes phxGlitch{0%{clip-path:inset(10% 0 60% 0);transform:translateX(-8px)}33%{clip-path:inset(50% 0 20% 0);transform:translateX(6px)}66%{clip-path:inset(30% 0 40% 0);transform:translateX(-3px)}100%{clip-path:inset(0);transform:none}}' +
        '@media (max-width:900px){.phx-tap .phx-tc{grid-template-columns:1fr;padding:0 0 30px;min-height:0}' +
        '.phx-tap .art{position:relative;width:100%;height:210px;-webkit-mask:linear-gradient(180deg,#000 70%,transparent);mask:linear-gradient(180deg,#000 70%,transparent)}' +
        '.phx-tap .art{order:-1}.phx-tap .tx{padding:0 20px}.phx-tap .dots{left:20px}.phx-tap .hit-me{left:50%}' +
        '.phx-tap .art.v2,.phx-tap .art.v3{height:270px;-webkit-mask:none;mask:none}' +
        '.phx-tap .deck{left:50%;right:auto;width:min(92%,420px);transform:translate(-50%,-50%);gap:10px}.phx-tap .v3 .deck{transform:translateX(-50%)}' +
        '.phx-tap .art.v2 .cap,.phx-tap .art.v3 .cap{display:none}.phx-tap .cd b{font-size:9px;letter-spacing:1px}.phx-tap .stp{font-size:15px}}';
      document.head.appendChild(gc);
      var ART = { 1: ['tap-boss-hd.webp'], 2: [], 3: [], 4: ['tap-boss-hd.webp', 'tap-dungeon.webp', 'tap-skins.webp'] }[V];
      var sec = document.createElement('section'); sec.className = 'phx-tap';
      sec.innerHTML = '<div class="container"><div class="phx-tc">' +
        '<div class="tx"><div class="k">TELEGRAM GAME</div><h2>PHOINEXES <b>TAP</b></h2>' +
        '<p>Play & earn tickets. Tap, level up your phoenix, collect skins, open daily chests and join the team boss fights in the Dungeon.</p>' +
        '<div class="ch"><span>\uD83D\uDD25 Fire Rush</span><span>\uD83C\uDF81 Daily Chest</span><span>\uD83C\uDFA1 Lucky Wheel</span><span>\uD83D\uDC09 Dungeon</span></div>' +
        '<a class="go" href="' + BOT + '" target="_blank" rel="noopener"><svg viewBox="0 0 24 24"><path fill="#141414" d="M21.9 4.3 18.7 19.4c-.2 1.1-.9 1.3-1.8.8l-4.9-3.6-2.4 2.3c-.3.3-.5.5-1 .5l.4-5 9.1-8.2c.4-.4-.1-.6-.6-.2L6.2 13.1l-4.8-1.5c-1-.3-1.1-1 .2-1.5L20.5 2.9c.9-.3 1.6.2 1.4 1.4z"/></svg>PLAY IN TELEGRAM</a></div>' +
        '<div></div><div class="art v' + V + '">' + ART.map(function(f, i){ return '<div class="sc' + (V === 4 ? '' : ' kb') + (i === 0 ? ' cur' : '') + '" style="background-image:url(' + A + f + ');' + (i ? 'opacity:0' : '') + '"></div>'; }).join('') + '</div>' +
        '</div></div>';
      ft.parentNode.insertBefore(sec, ft);
      var art = sec.querySelector('.art');
      var canvasFx = function(kind){
        var cv = document.createElement('canvas'); art.appendChild(cv);
        var g = cv.getContext('2d'), ps = [], W = 0, H = 0, run = false;
        var size = function(){ var r = art.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, 2); W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); };
        var spawn = function(){
          if (kind === 'embers') return { x: Math.random() * W, y: H + 10, vx: (Math.random() - .5) * .4, vy: -(0.4 + Math.random() * 1.1), r: 1 + Math.random() * 2.2, a: .6 + Math.random() * .4, c: Math.random() < .5 ? '255,140,40' : '120,255,150' };
          return { x: Math.random() * W, y: -10, vx: (Math.random() - .5) * .6, vy: 0.6 + Math.random() * 1.2, r: 2 + Math.random() * 3, a: .9, rot: Math.random() * 6, vr: (Math.random() - .5) * .2, c: ['255,210,90', '253,75,3', '255,240,200'][(Math.random() * 3) | 0] };
        };
        var fr = function(){
          if (!run) return;
          g.clearRect(0, 0, W, H);
          if (ps.length < (kind === 'embers' ? 55 : 45)) ps.push(spawn());
          ps.forEach(function(p){
            p.x += p.vx; p.y += p.vy;
            if (kind === 'embers') { p.a -= .003; g.fillStyle = 'rgba(' + p.c + ',' + Math.max(0, p.a) + ')'; g.shadowColor = 'rgba(' + p.c + ',1)'; g.shadowBlur = 8; g.beginPath(); g.arc(p.x, p.y, p.r, 0, 6.3); g.fill(); }
            else { p.rot += p.vr; g.save(); g.translate(p.x, p.y); g.rotate(p.rot); g.fillStyle = 'rgba(' + p.c + ',' + p.a + ')'; g.fillRect(-p.r, -p.r / 2, p.r * 2, p.r); g.restore(); }
          });
          ps = ps.filter(function(p){ return p.y > -20 && p.y < H + 20 && p.a > 0; });
          requestAnimationFrame(fr);
        };
        size(); window.addEventListener('resize', size);
        if ('IntersectionObserver' in window) new IntersectionObserver(function(es){ var v = es[0].isIntersecting; if (v && !run) { run = true; requestAnimationFrame(fr); } else if (!v) run = false; }).observe(art);
        else { run = true; requestAnimationFrame(fr); }
      };
      if (V === 1) {
        /* boss slide: the picture only, no effects over it */
      } else if (V === 2) {
        canvasFx('embers');
        var SK = [['skin-1', 'EPIC', '#b35cff'], ['skin-2', 'LEGENDARY', '#FD4B03'], ['skin-3', 'RARE', '#3aa0ff']];
        art.insertAdjacentHTML('beforeend', '<div class="cap">COLLECT PHOENIX SKINS</div><div class="deck">' + SK.map(function(s, i){
          return '<div class="cw' + (i === 1 ? ' big' : '') + '" style="--c:' + s[2] + ';--d:' + (i * 0.7) + 's"><span class="cd" style="background-image:url(' + A + s[0] + '.webp)"><b>PHOENIX SKIN<em>' + s[1] + '</em></b></span></div>';
        }).join('') + '</div>');
      } else if (V === 3) {
        canvasFx('confetti');
        var CH = [['champ-1', '2', '#cfd6e0', '30px', 'SILVER'], ['champ-2', '1', '#ffc94a', '46px', 'GOLD'], ['champ-3', '3', '#e0894a', '20px', 'BRONZE']];
        var crown = '<svg class="crown" viewBox="0 0 34 24"><path fill="#ffc94a" d="M2 8l8 6 7-12 7 12 8-6-3 15H5z"/><circle cx="2" cy="7" r="2" fill="#ffe08a"/><circle cx="17" cy="2" r="2" fill="#ffe08a"/><circle cx="32" cy="7" r="2" fill="#ffe08a"/></svg>';
        art.insertAdjacentHTML('beforeend', '<div class="cap">WEEKLY CHAMPIONS</div><div class="deck">' + CH.map(function(c, i){
          return '<div class="cw' + (i === 1 ? ' big' : '') + '" style="--c:' + c[2] + ';--d:' + (i * 0.7) + 's;--h:' + c[3] + '">' + (i === 1 ? crown : '') + '<span class="cd" style="background-image:url(' + A + c[0] + '.webp)"><i class="rk">' + c[1] + '</i><b>TOP PLAYER<em>' + c[4] + '</em></b></span><div class="stp">#' + c[1] + '</div></div>';
        }).join('') + '</div>');
      } else {
        art.insertAdjacentHTML('beforeend', '<div class="dots">' + ART.map(function(f, i){ return '<b' + (i ? '' : ' class="on"') + '></b>'; }).join('') + '</div>');
        canvasFx('embers');
        var scs = [].slice.call(art.querySelectorAll('.sc')), dts = [].slice.call(art.querySelectorAll('.dots b')), k = 0;
        setInterval(function(){
          if (document.hidden) return;
          scs[k].classList.remove('cur'); scs[k].style.opacity = 0; dts[k].classList.remove('on');
          k = (k + 1) % scs.length;
          scs[k].classList.add('cur'); scs[k].style.opacity = 1; dts[k].classList.add('on');
          art.classList.remove('glitch'); void art.offsetWidth; art.classList.add('glitch');
        }, 4200);
      }
      [].forEach.call(art.querySelectorAll('.cd'), function(c){ c.addEventListener('pointerdown', function(){ c.classList.add('pop'); setTimeout(function(){ c.classList.remove('pop'); }, 450); }); });
      if (typeof phxCompute === 'function' && 'IntersectionObserver' in window) {
        var h2 = sec.querySelector('h2'); h2.classList.add('phx-sw');
        var tio = new IntersectionObserver(function(es){ if (!es[0].isIntersecting) return; tio.disconnect(); h2.classList.remove('phx-sw'); try { phxCompute([h2], { step: 1.6, scr: 8, lap: 0.5, ms: 45 }); } catch (e) {} }, { threshold: 0.5 });
        tio.observe(h2);
      }
    })();

    /* Jivo chat: header text "computes" when the chat opens */
    (function(){
      var GLJ = '01#%$▲▼/AIX<>', prev = window.jivo_onOpen;
      var run = function(tries){
        var box = document.querySelector('#jcont jdiv[class^="headerBox__"], jdiv[class^="mobile__"] > jdiv[class^="headerBox__"]') || document.querySelector('#jcont jdiv[class*="header"]');
        var nodes = [];
        if (box) { var w = document.createTreeWalker(box, 4, null, false), n; while ((n = w.nextNode())) if (n.nodeValue.trim() && !n.__phxJ) nodes.push(n); }
        if (!nodes.length) { if (tries < 8) setTimeout(function(){ run(tries + 1); }, 200); return; }
        nodes.forEach(function(tn, idx){
          var orig = tn.nodeValue, f = -idx * 6; tn.__phxJ = 1;
          var iv = setInterval(function(){
            f++;
            if (f < 0) { tn.nodeValue = orig.replace(/\S/g, ' '); return; }
            tn.nodeValue = orig.split('').map(function(ch, i){ return /\s/.test(ch) ? ch : (i < f / 2 ? ch : GLJ.charAt((Math.random() * GLJ.length) | 0)); }).join('');
            if (f / 2 >= orig.length) { clearInterval(iv); tn.nodeValue = orig; tn.__phxJ = 0; }
          }, 40);
        });
      };
      window.jivo_onOpen = function(){ if (prev) prev.apply(this, arguments); setTimeout(function(){ run(0); }, 700); };
    })();

    /* Jivo chat window: opens like a hologram built from code */
    (function(){
      var css = document.createElement('style');
      css.textContent = 'html.phx-holo #jcont jdiv[class^="main__"]:has(> jdiv[class^="headerBox__"]),html.phx-holo jdiv[class^="mobile__"]:has(> jdiv[class^="headerBox__"]){transform-origin:50% 100%;animation:phxHoloIn 2.2s cubic-bezier(.22,.8,.25,1) both}' +
        /* clip-path reveal (no transform), so the chat measures its real size while it opens and is never left empty */
        '@keyframes phxHoloIn{0%{opacity:.2;clip-path:inset(100% 0 0 0);filter:brightness(2.4) saturate(0)}' +
        '30%{opacity:.6;clip-path:inset(55% 0 0 0);filter:brightness(2) saturate(.25)}' +
        '55%{opacity:.85;clip-path:inset(0 0 0 0);filter:brightness(1.55) saturate(.6)}65%{opacity:.6}75%{opacity:.95}85%{opacity:.8}' +
        '100%{opacity:1;clip-path:inset(0 0 0 0);filter:none}}' +
        '.phx-holo-fx{position:fixed;pointer-events:none;z-index:2147483647;transition:opacity .9s}';
      document.head.appendChild(css);
      var GLH = '01#%$\u25B2\u25BC/AIX<>';
      var holo = function(tries){
        var win = [].slice.call(document.querySelectorAll('#jcont jdiv[class^="main__"], jdiv[class^="mobile__"]')).filter(function(e){ return e.querySelector('jdiv[class^="headerBox__"]') && e.getBoundingClientRect().height > 50; })[0] || null;
        if (!win) { if (tries < 10) setTimeout(function(){ holo(tries + 1); }, 60); return; }
        var r = win.getBoundingClientRect();
        if (r.width < 50 || r.height < 50) { if (tries < 10) setTimeout(function(){ holo(tries + 1); }, 60); return; }
        var de = document.documentElement; de.classList.remove('phx-holo'); void de.offsetWidth; de.classList.add('phx-holo');
        setTimeout(function(){ de.classList.remove('phx-holo'); try { window.dispatchEvent(new Event('resize')); } catch (e) {} }, 2300);
        var cv = document.createElement('canvas'), dpr = Math.min(window.devicePixelRatio || 1, 2), W = r.width, H = r.height;
        cv.className = 'phx-holo-fx'; cv.style.left = r.left + 'px'; cv.style.top = r.top + 'px'; cv.style.width = W + 'px'; cv.style.height = H + 'px';
        cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); document.body.appendChild(cv);
        var ctx = cv.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        var CW = 12, CH = 15, cols = Math.ceil(W / CW), rows = Math.ceil(H / CH), t0 = performance.now(), DUR = 2000;
        var fr = function(now){
          var lk = Math.min(1, (now - t0) / DUR), k = 1 - Math.pow(1 - lk, 3), scan = H * (1 - k);
          ctx.clearRect(0, 0, W, H);
          ctx.font = '12px Consolas,"Courier New",monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          for (var y = 0; y < rows; y++) {
            var py = y * CH + CH / 2, dist = py - scan;
            if (dist < -CH) continue;
            for (var x = 0; x < cols; x++) {
              if (Math.random() < 0.6) continue;
              var a = dist < CH * 3 ? 0.95 : Math.max(0, 0.5 - (dist / H) * 0.9);
              a *= (1 - k * 0.85);
              if (a <= 0.03) continue;
              ctx.fillStyle = dist < CH * 2 ? 'rgba(255,220,190,' + a + ')' : 'rgba(253,' + (90 + ((Math.random() * 60) | 0)) + ',3,' + a + ')';
              ctx.fillText(GLH.charAt((Math.random() * GLH.length) | 0), x * CW + CW / 2, py);
            }
          }
          ctx.fillStyle = 'rgba(253,75,3,' + (0.9 * (1 - k)) + ')'; ctx.fillRect(0, scan - 1, W, 2);
          var g = ctx.createLinearGradient(0, scan - 30, 0, scan + 10); g.addColorStop(0, 'rgba(253,75,3,0)'); g.addColorStop(1, 'rgba(253,75,3,' + (0.25 * (1 - k)) + ')');
          ctx.fillStyle = g; ctx.fillRect(0, scan - 30, W, 40);
          var bmg = ctx.createLinearGradient(0, H, 0, scan); bmg.addColorStop(0, 'rgba(253,75,3,' + (0.2 * (1 - k)) + ')'); bmg.addColorStop(1, 'rgba(253,75,3,0)'); ctx.fillStyle = bmg; ctx.fillRect(0, scan, W, H - scan);
          ctx.strokeStyle = 'rgba(255,130,50,' + (0.85 * (1 - k)) + ')'; ctx.lineWidth = 1.5; ctx.strokeRect(1, Math.max(1, scan), W - 2, H - Math.max(1, scan) - 1);
          if (k < 1) requestAnimationFrame(fr); else { cv.style.opacity = '0'; setTimeout(function(){ cv.remove(); }, 500); }
        };
        requestAnimationFrame(fr);
      };
      var prevH = window.jivo_onOpen;
      window.jivo_onOpen = function(){ if (prevH) prevH.apply(this, arguments); setTimeout(function(){ holo(0); }, 30); };
    })();

    /* Social icons (footer / menu): hide the channels that are not active yet; YouTube stays */
    (function(){
      /* 17.12.2026: Facebook and X are active now (new addresses) — shown next to YouTube in the header and footer */
      var off = ['t.me/phoinexesofficial', 'instagram.com/', 'tiktok.com/'];
      var NEWS = { 'facebook.com/': 'https://www.facebook.com/phoinexesofficial/', 'x.com/': 'https://x.com/Phoinexes_PTYLT', 'twitter.com/': 'https://x.com/Phoinexes_PTYLT' };
      [].forEach.call(document.querySelectorAll('.socialsList a, .contactsList a'), function(a){
        var h = a.getAttribute('href') || '';
        Object.keys(NEWS).forEach(function(k){ if (h.indexOf(k) > -1) { a.setAttribute('href', NEWS[k]); a.setAttribute('target', '_blank'); a.setAttribute('rel', 'noopener'); a.classList.add('phx-soc-on'); } });
      });
      var sso = document.createElement('style'); sso.textContent = '.siteHeader .socialsList a.phx-soc-on{display:inline!important}'; document.head.appendChild(sso);
      [].forEach.call(document.querySelectorAll('.socialsList a'), function(a){
        if (a.closest('.fixedSocials2')) return;
        var h = a.getAttribute('href') || '';
        if (off.some(function(s){ return h.indexOf(s) > -1; })) (a.closest('li') || a).style.display = 'none';
      });
    })();

    /* Telegram channel button next to the language switcher (header on desktop, burger menu on phones) */
    (function(){
      var CH = 'https://t.me/phoinexesofficial';
      var lcs = [].slice.call(document.querySelectorAll('.siteHeader .langContainer'));
      if (!lcs.length) return;
      var tg = document.createElement('style');
      tg.textContent = '.phx-tgb{position:absolute;z-index:5;width:34px;height:34px;display:grid;place-items:center;box-sizing:border-box;text-decoration:none;' +
        'background:linear-gradient(135deg,transparent 5px,#FD4B03 5px,#FD4B03 6.5px,transparent 6.5px) top left/10px 10px no-repeat,#0e0e0e;box-shadow:inset 0 0 0 1px #3a3a3a;' +
        'clip-path:polygon(7px 0,100% 0,100% calc(100% - 7px),calc(100% - 7px) 100%,0 100%,0 7px);transition:box-shadow .25s}' +
        '.phx-tgb svg{width:17px;height:17px;display:block;transition:transform .25s}' +
        '.phx-tgb:hover{box-shadow:inset 0 0 0 1px #FD4B03,0 0 14px rgba(253,75,3,.45)}' +
        '.phx-tgb:hover svg{transform:translateX(1px) rotate(-8deg)}' +
        '.phx-tgb i{position:absolute;right:4px;top:4px;width:5px;height:5px;border-radius:50%;background:#2AABEE;box-shadow:0 0 6px #2AABEE;animation:phxTgDot 2s ease-in-out infinite}' +
        '@keyframes phxTgDot{0%,100%{opacity:.35}50%{opacity:1}}' +
        '.phx-tgb.flow{position:relative;left:auto !important;top:auto !important;flex:0 0 34px;margin-left:-24px}' +
        '@media (min-width:1800px){.siteHeader .headerRight{justify-content:flex-end !important;column-gap:16px !important}}';
      document.head.appendChild(tg);
      var mk = function(){
        var a = document.createElement('a');
        a.className = 'phx-tgb'; a.href = CH; a.target = '_blank'; a.rel = 'noopener';
        a.title = 'PHOINEXES Telegram channel'; a.setAttribute('aria-label', a.title);
        a.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="M21.9 4.3 18.7 19.4c-.2 1.1-.9 1.3-1.8.8l-4.9-3.6-2.4 2.3c-.3.3-.5.5-1 .5l.4-5 9.1-8.2c.4-.4-.1-.6-.6-.2L6.2 13.1l-4.8-1.5c-1-.3-1.1-1 .2-1.5L20.5 2.9c.9-.3 1.6.2 1.4 1.4z"/></svg><i></i>';
        return a;
      };
      var slots = lcs.map(function(lc){ return { lc: lc, el: null }; });
      /* wide screens: the PDF button joins the same group on the right (moved back below 1800px) */
      var pdf = document.querySelector('.siteHeader .fileLink'), pdfHome = pdf && pdf.parentNode, pdfNext = pdf && pdf.nextSibling;
      var movePdf = function(){
        var hr = document.querySelector('.siteHeader .headerRight'); if (!pdf || !hr) return;
        if (window.innerWidth >= 1800) { if (pdf.parentNode !== hr) hr.insertBefore(pdf, hr.firstChild); }
        else if (pdf.parentNode !== pdfHome) pdfHome.insertBefore(pdf, pdfNext && pdfNext.parentNode === pdfHome ? pdfNext : null);
      };
      var place = function(){
        movePdf();
        slots.forEach(function(s){
          var lc = s.lc, op = lc.offsetParent;
          if (!op || !lc.getBoundingClientRect().width) { if (s.el) s.el.style.display = 'none'; return; }
          if (!s.el) s.el = mk();
          /* wide screens: the header row is grouped to the right, the button simply sits after the language */
          if (window.innerWidth >= 1800 && lc.parentNode && lc.parentNode.classList.contains('headerRight')) {
            if (s.el.previousElementSibling !== lc) lc.parentNode.insertBefore(s.el, lc.nextSibling);
            s.el.classList.add('flow'); s.el.style.display = ''; return;
          }
          s.el.classList.remove('flow');
          if (s.el.parentNode !== op) op.appendChild(s.el);
          var lr = lc.getBoundingClientRect(), pr = op.getBoundingClientRect(), nx = lc.nextElementSibling, x, room;
          var nr = nx && nx.getBoundingClientRect();
          if (nr && nr.width && nr.top < lr.bottom && nr.bottom > lr.top && nr.left >= lr.right) {
            room = nr.left - lr.right; x = lr.right + (room - 34) / 2;      /* between language and Sign up / Log in */
          } else {
            room = lr.left - pr.left; x = lr.left - 34 - 12;                 /* left of the language button (phone menu) */
          }
          if (room < 40) { s.el.style.display = 'none'; return; }
          s.el.style.display = '';
          s.el.style.left = Math.round(x - pr.left - op.clientLeft) + 'px';
          s.el.style.top = Math.round(lr.top - pr.top - op.clientTop + (lr.height - 34) / 2) + 'px';
        });
      };
      place();
      var prt = 0;
      window.addEventListener('resize', function(){ place(); clearTimeout(prt); prt = setTimeout(place, 250); });
      window.addEventListener('load', place);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
      document.addEventListener('click', function(e){ if (e.target.closest && e.target.closest('.burger')) { setTimeout(place, 60); setTimeout(place, 400); } }, true);
      setTimeout(place, 1500);
    })();

    /* "Game & Earn" menu item opens the game in Telegram (official bot) */
    [].forEach.call(document.querySelectorAll('.menuList a[href*="phoinexes.app"]'), function(a){ a.href = 'https://t.me/PHOINEXES_TaP_BOT'; a.target = '_blank'; a.rel = 'noopener'; });

    /* Hero: sharp still image instead of the heavy video */
    if (CONFIG.heroImage) (function(){
      var BASE = 'https://vpozhar556-star.github.io/phoinexes-widget/';
      /* tiny blurred preview shown instantly, sharp image fades in only when fully loaded (no jerky loading on slow internet) */
      var LQIP = 'data:image/webp;base64,UklGRu4CAABXRUJQVlA4WAoAAAAgAAAALwAADwAASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZWUDggAAEAAFAGAJ0BKjAAEAA+yVShS6ekoyG1WAgA8BkJbACdMuOCuszyAH/hiBcGUETSTtxDnz52CI0jSlgZYacgAP7+cl0nCnmRqJmb9V0iG3rB9o8i1pU8Ej6w9UJNO+wF7CtL1ZA+ePETYGLjCSOOV3N9+e9thL5SoWfjmFqDVb8IA5Gdb2T4T2dAog7MTp0MqLNwWIjtUvScqr7Jj/m0N1RsijLuQcNwP2F3D3xszBlVL6a/uRraZz5AbRTBa+VNlJfzo2ILSg2XkLpgNugZ7ENQa0SQYrnCNtF+41eRK/DpuMU1Q97gXrDcmXAIUyOtEwWxQEMRvUjNNebylRxD9UQAAAA=';
      var hs = document.createElement('style');
      hs.textContent = '.heroVisual .phx-hero-pic,.heroVisual .phx-hero-pic img{position:absolute;left:0;top:0;width:100%;height:100%;display:block;margin:0}.heroVisual .phx-hero-pic img{object-fit:cover;object-position:50% 50%}.heroVisual .phx-hero-pic.tall img{object-position:55% 45%}.heroInner .heroVisual{transform:none !important;transition:none !important;overflow:hidden}.heroVisual .phx-hero-pic{overflow:hidden;opacity:0;transition:opacity .5s ease}.heroVisual .phx-hero-pic.on{opacity:1}' +
        '.heroVisual .phx-hero-pic::before{content:"";position:absolute;left:-30px;top:-30px;right:-30px;bottom:-30px;background:#0b0b0b url(' + LQIP + ') 50% 50%/cover no-repeat;filter:blur(18px)}.heroVisual .phx-hero-pic.tall::before{background-position:55% 45%}' +
        '.heroVisual .phx-hero-pic img{opacity:0;transform:scale(1.04);transition:opacity 1.2s ease,transform 2.2s cubic-bezier(.2,.8,.2,1)}.heroVisual .phx-hero-pic.ld img{opacity:1;transform:none}' +
        '@media (max-width:767px) and (orientation:portrait){.heroVisual .phx-hero-pic.tall img{object-position:50% 50%}}';
      document.head.appendChild(hs);
      function fit(pic){ var p = pic.parentElement; if (p) pic.classList.toggle('tall', p.clientHeight > p.clientWidth * 0.8); }
      function swap(){
        var v = document.querySelector('.heroVisual video'); if (!v) return false; if (v.__phx) return true; v.__phx = 1;
        var pic = document.createElement('picture'); pic.className = 'phx-hero-pic';
        var hb = v.parentElement.getBoundingClientRect(), hsz = Math.ceil(Math.max(hb.width, hb.height * 3)) || window.innerWidth;
        pic.innerHTML = '<source type="image/webp" media="(max-width:767px) and (orientation:portrait)" srcset="' + BASE + 'hero-w-m.webp">' +
          '<source type="image/webp" sizes="' + hsz + 'px" srcset="' + BASE + 'hero-w-1200.webp 1200w,' + BASE + 'hero-w-1920.webp 1920w,' + BASE + 'hero-w-3072.webp 3072w"><img src="' + BASE + 'hero-w.jpg" alt="PHOINEXES" decoding="async" fetchpriority="high">';
        v.parentElement.insertBefore(pic, v);
        try { v.pause(); v.removeAttribute('autoplay'); [].slice.call(v.querySelectorAll('source')).forEach(function(x){ x.remove(); }); v.removeAttribute('src'); v.load(); } catch(e){}
        v.style.display = 'none';
        fit(pic); window.addEventListener('resize', function(){ fit(pic); });
        setTimeout(function(){ pic.classList.add('on'); }, 20);
        var him = pic.querySelector('img'), hdone = 0, hon = function(){ if (hdone) return; hdone = 1; setTimeout(function(){ pic.classList.add('ld'); }, 20); };
        var hok = function(){ if (him.decode) him.decode().then(hon, hon); else hon(); };
        if (him.complete && him.naturalWidth) hok(); else { him.addEventListener('load', hok); him.addEventListener('error', hon); }
        return true;
      }
      if (!swap()) { var hn = 0, hiv = setInterval(function(){ if (swap() || ++hn > 40) clearInterval(hiv); }, 250); }
    })();

    /* Bonus card video (~13 MB): on phones and slow / data-saving connections use two light frames with slow living motion */
    (function(){
      var BASE = 'https://vpozhar556-star.github.io/phoinexes-widget/';
      var cn = navigator.connection || {};
      var fast = !cn.saveData && (!cn.effectiveType || cn.effectiveType === '4g') && (!cn.downlink || cn.downlink >= 5);
      if (window.innerWidth >= 1024 && fast) return;
      var bs = document.createElement('style');
      bs.textContent = '.phx-bv{position:absolute;left:0;top:0;width:100%;height:100%;overflow:hidden;z-index:-1;background:#050505}' +
        '.phx-bv i{position:absolute;left:-8%;top:-8%;width:116%;height:116%;background:50% 50%/cover no-repeat;animation:phxBvA 16s ease-in-out infinite alternate;will-change:transform}' +
        '.phx-bv i+i{mix-blend-mode:screen;opacity:0;animation:phxBvB 11s ease-in-out infinite}' +
        '@keyframes phxBvA{from{transform:translateX(-4%) scale(1)}to{transform:translateX(4%) scale(1.08)}}' +
        '@keyframes phxBvB{0%{opacity:0;transform:translateX(5%) scale(1.06)}50%{opacity:.9}100%{opacity:0;transform:translateX(-5%) scale(1)}}';
      document.head.appendChild(bs);
      var bgo = function(){
        var v = document.querySelector('.bonusItem video'); if (!v) return false; if (v.__phx) return true; v.__phx = 1;
        try { v.pause(); v.removeAttribute('autoplay'); [].slice.call(v.querySelectorAll('source')).forEach(function(x){ x.remove(); }); v.removeAttribute('src'); v.load(); } catch(e){}
        v.style.display = 'none';
        var d = document.createElement('div'); d.className = 'phx-bv';
        d.innerHTML = '<i style="background-image:url(' + BASE + 'bonus-1.webp)"></i><i style="background-image:url(' + BASE + 'bonus-2.webp)"></i>';
        v.parentElement.insertBefore(d, v);
        return true;
      };
      if (!bgo()) { var bn = 0, biv = setInterval(function(){ if (bgo() || ++bn > 40) clearInterval(biv); }, 250); }
    })();

    /* Zoom countdown — flip clock (desktop card / compact mobile bar) */
    var z = CONFIG.zoom;
    if (!z || !z.enabled || !z.start) return;
    var start = new Date(z.start).getTime(), end = start + (z.liveMinutes || 120) * 60000, key = 'phxZoomClosed_' + z.start;
    try { if (sessionStorage.getItem(key)) return; } catch(e){}
    if (Date.now() >= end) return;
    var zc = document.createElement('style'); zc.textContent = ZCSS; document.head.appendChild(zc);
    if (z.theme === 'green') { zc.textContent += GCSS; var fl = document.createElement('link'); fl.rel = 'stylesheet'; fl.href = 'https://fonts.googleapis.com/css2?family=Orbitron:wght@500;600;900&display=swap'; document.head.appendChild(fl); }
    function tile(){ return '<span class="fd"><i class="up">0</i><i class="dn">0</i><i class="fu">0</i><i class="fb">0</i></span>'; }
    function grp(n){ return '<div class="g" data-g="' + n + '"><div class="pr">' + tile() + tile() + '</div><em></em></div>'; }
    var box = document.createElement('div'); box.id = 'phx-zoom';
    box.innerHTML = '<button id="phx-zoom-x" type="button" aria-label="Close">×</button>' +
      (z.headline ? '<div class="hl"><div class="k"><span></span><b class="kt"></b><i class="km"></i></div><div class="h"></div><div class="sb"></div></div>' : '') +
      '<div class="hd">' + LOGO + '<span class="lb">ZOOM STARTS IN</span><span class="at"></span></div>' +
      '<div class="tt"></div>' +
      '<div class="clk">' + grp(0) + '<b class="c">:</b>' + grp(1) + '<b class="c">:</b>' + grp(2) + '</div>' +
      '<div class="lv"><span></span>LIVE<b> NOW</b></div>' +
      '<a class="jn" target="_blank" rel="noopener"><span class="jt">JOIN ZOOM</span><span class="js">JOIN</span><span class="ar"> →</span></a>';
    box.querySelector('.jn').href = z.link || '#';
    box.title = z.title || 'Zoom';
    box.querySelector('.tt').textContent = z.title || '';
    if (z.theme) box.classList.add(z.theme);
    if (z.button) box.querySelector('.jt').textContent = z.button;
    if (z.headline) {
      box.querySelector('.kt').textContent = z.kicker || 'NEW';
      box.querySelector('.km').textContent = ' \u00B7 ' + z.headline;
      box.querySelector('.sb').textContent = z.sub || '';
      var hh = box.querySelector('.h'), HT = z.headline, HG = '01#%$\u25B2\u25BCAIX';
      hh.textContent = HT;
      var scr = function(){ var f = 0, iv = setInterval(function(){ f++; hh.textContent = HT.split('').map(function(ch, i){ return ch === ' ' ? ' ' : (i < f / 3 ? ch : HG[(Math.random() * HG.length) | 0]); }).join(''); if (f / 3 >= HT.length) { clearInterval(iv); hh.textContent = HT; } }, 45); };
      setTimeout(scr, 700); setInterval(scr, 7000);
    }
    var sd = new Date(start), today = new Date().toDateString() === sd.toDateString();
    box.querySelector('.at').textContent = (today ? 'TODAY ' : sd.toLocaleDateString([], {day:'2-digit', month:'short'}).toUpperCase() + ' ') +
      sd.toLocaleTimeString([], {hour:'2-digit', minute:'2-digit', hour12:false});
    document.body.appendChild(box);
    /* 08.12.2026: the countdown starts half-folded (no big headline / title); the small arrow opens it fully */
    zc.textContent += '#phx-zoom.half .hl,#phx-zoom.half .tt{display:none!important}#phx-zoom-t{position:absolute;top:9px;right:36px;z-index:2;width:22px;height:22px;padding:0;border:0;border-radius:50%;background:rgba(255,255,255,.08);color:#fff;font-size:11px;line-height:22px;cursor:pointer;transition:transform .25s}#phx-zoom-t:hover{background:rgba(255,255,255,.18)}#phx-zoom.half #phx-zoom-t{transform:rotate(180deg)}@media (max-width:600px){#phx-zoom-t{display:none}}';
    var zt = document.createElement('button'); zt.id = 'phx-zoom-t'; zt.type = 'button'; zt.setAttribute('aria-label', 'Expand'); zt.textContent = '\u25BE'; box.appendChild(zt);
    var zh = true; try { zh = sessionStorage.getItem('phxZoomOpen') !== '1'; } catch (e) {} if (zh) box.classList.add('half');
    zt.onclick = function (e) { e.preventDefault(); e.stopPropagation(); var h = box.classList.toggle('half'); try { sessionStorage.setItem('phxZoomOpen', h ? '0' : '1'); } catch (x) {} };
    requestAnimationFrame(function(){ box.classList.add('on'); }); setTimeout(function(){ box.classList.add('on'); }, 80);
    box.querySelector('#phx-zoom-x').onclick = function(){ box.classList.remove('on'); clearInterval(t); setTimeout(function(){ box.remove(); }, 400); try { sessionStorage.setItem(key, '1'); } catch(e){} };
    var po2 = window.jivo_onOpen, pc2 = window.jivo_onClose;
    window.jivo_onOpen = function(){ box.classList.add('phx-hidden'); if (po2) po2.apply(this, arguments); };
    window.jivo_onClose = function(){ box.classList.remove('phx-hidden'); if (pc2) pc2.apply(this, arguments); };
    var tiles = box.querySelectorAll('.fd'), cur = [];
    function setTile(el, v){
      var q = function(c){ return el.querySelector('.' + c); }, old = q('up').textContent;
      if (old === v) return;
      q('fu').textContent = old; q('fb').textContent = v; q('up').textContent = v; q('dn').textContent = old;
      el.classList.remove('go'); void el.offsetWidth; el.classList.add('go');
      clearTimeout(el.__t); el.__t = setTimeout(function(){ q('dn').textContent = v; el.classList.remove('go'); }, 700);
    }
    function p(n){ n = Math.max(0, n); return (n < 10 ? '0' : '') + n; }
    function tick(){
      var now = Date.now();
      if (now >= end) { box.remove(); clearInterval(t); return; }
      if (now >= start) { if (!box.classList.contains('live')) { box.classList.remove('soon'); box.classList.add('live'); box.querySelector('.jt').textContent = 'JOIN NOW'; box.querySelector('.lb').textContent = 'ZOOM IS LIVE'; } return; }
      var s = Math.floor((start - now) / 1000), d = Math.floor(s / 86400), v, lab;
      if (d > 0) { v = [d > 99 ? 99 : d, Math.floor(s % 86400 / 3600), Math.floor(s % 3600 / 60)]; lab = ['DAYS', 'HOURS', 'MINUTES']; }
      else { v = [Math.floor(s / 3600), Math.floor(s % 3600 / 60), s % 60]; lab = ['HOURS', 'MINUTES', 'SECONDS']; }
      box.classList.toggle('soon', s <= 300);
      var str = v.map(p).join('');
      for (var i = 0; i < 6; i++) if (cur[i] !== str[i]) { setTile(tiles[i], str[i]); cur[i] = str[i]; }
      box.querySelectorAll('.g em').forEach(function(e, i){ if (e.textContent !== lab[i]) e.textContent = lab[i]; });
    }
    tick(); var t = setInterval(tick, 1000);
  });
})();

/* FAQ «Profile»: multi-accounting question, shown in the visitor's language (server + widget languages) */
(function () { try {
  if (location.pathname.indexOf('/faq') !== 0 || document.readyState === 'loading') return;
  var D = {
    en: ['Can I have several accounts, and what are the consequences of multi-accounting?', 'No. Each PHOINEXES participant may have only one personal account. Multi-accounting is strictly prohibited, regardless of the number of devices used.', 'If violations are detected, accounts may be blocked, financial operations suspended and the entire partner structure reviewed. Reviewing one account takes from 72 business hours.', 'KYC verification is mandatory to confirm the identity of the account owner. Each participant is responsible for violating the company’s rules.'],
    ru: ['Можно ли иметь несколько аккаунтов и какие последствия предусмотрены за мультиаккаунтинг?', 'Нет. Каждый участник PHOINEXES может иметь только один личный аккаунт. Мультиаккаунтинг строго запрещён, независимо от количества используемых устройств.', 'При выявлении нарушений возможны блокировка аккаунтов, приостановление финансовых операций и проверка всей партнёрской структуры. Проверка одного аккаунта занимает от 72 рабочих часов.', 'Для подтверждения личности владельца обязательна KYC-верификация. Каждый участник несёт ответственность за нарушение правил компании.'],
    vi: ['Có thể sở hữu nhiều tài khoản không và việc sử dụng nhiều tài khoản sẽ dẫn đến hậu quả gì?', 'Không. Mỗi thành viên PHOINEXES chỉ được có một tài khoản cá nhân. Việc sử dụng nhiều tài khoản bị nghiêm cấm, bất kể số lượng thiết bị được sử dụng.', 'Khi phát hiện vi phạm, tài khoản có thể bị khóa, các giao dịch tài chính bị tạm dừng và toàn bộ cấu trúc đối tác sẽ bị kiểm tra. Việc kiểm tra một tài khoản mất từ 72 giờ làm việc.', 'Xác minh KYC là bắt buộc để xác nhận danh tính chủ tài khoản. Mỗi thành viên chịu trách nhiệm về việc vi phạm quy định của công ty.'],
    ms: ['Bolehkah saya mempunyai beberapa akaun dan apakah akibat penggunaan berbilang akaun?', 'Tidak. Setiap peserta PHOINEXES hanya boleh mempunyai satu akaun peribadi. Penggunaan berbilang akaun dilarang sama sekali, tanpa mengira bilangan peranti yang digunakan.', 'Jika pelanggaran dikesan, akaun boleh disekat, operasi kewangan digantung dan keseluruhan struktur rakan kongsi disemak. Semakan satu akaun mengambil masa sekurang-kurangnya 72 jam bekerja.', 'Pengesahan KYC adalah wajib untuk mengesahkan identiti pemilik akaun. Setiap peserta bertanggungjawab atas pelanggaran peraturan syarikat.'],
    th: ['สามารถมีหลายบัญชีได้หรือไม่ และการใช้หลายบัญชีมีผลอย่างไร?', 'ไม่ได้ ผู้เข้าร่วม PHOINEXES แต่ละคนมีบัญชีส่วนตัวได้เพียงบัญชีเดียว การใช้หลายบัญชีเป็นสิ่งต้องห้ามอย่างเด็ดขาด ไม่ว่าจะใช้อุปกรณ์กี่เครื่องก็ตาม', 'หากตรวจพบการละเมิด บัญชีอาจถูกระงับ ธุรกรรมทางการเงินอาจถูกหยุดชั่วคราว และโครงสร้างพันธมิตรทั้งหมดจะถูกตรวจสอบ การตรวจสอบหนึ่งบัญชีใช้เวลาตั้งแต่ 72 ชั่วโมงทำการ', 'การยืนยันตัวตน KYC เป็นสิ่งจำเป็นเพื่อยืนยันตัวตนของเจ้าของบัญชี ผู้เข้าร่วมแต่ละคนต้องรับผิดชอบต่อการละเมิดกฎของบริษัท'],
    pl: ['Czy można mieć kilka kont i jakie są konsekwencje posiadania wielu kont?', 'Nie. Każdy uczestnik PHOINEXES może mieć tylko jedno konto osobiste. Posiadanie wielu kont jest surowo zabronione, niezależnie od liczby używanych urządzeń.', 'W przypadku wykrycia naruszeń możliwe są blokada kont, wstrzymanie operacji finansowych oraz weryfikacja całej struktury partnerskiej. Weryfikacja jednego konta trwa od 72 godzin roboczych.', 'W celu potwierdzenia tożsamości właściciela obowiązkowa jest weryfikacja KYC. Każdy uczestnik ponosi odpowiedzialność za naruszenie zasad firmy.'],
    de: ['Darf man mehrere Konten haben und welche Folgen hat Multi-Accounting?', 'Nein. Jeder PHOINEXES-Teilnehmer darf nur ein persönliches Konto haben. Multi-Accounting ist streng verboten – unabhängig von der Anzahl der verwendeten Geräte.', 'Bei festgestellten Verstößen sind die Sperrung von Konten, die Aussetzung von Finanztransaktionen und die Überprüfung der gesamten Partnerstruktur möglich. Die Prüfung eines Kontos dauert ab 72 Arbeitsstunden.', 'Zur Bestätigung der Identität des Kontoinhabers ist eine KYC-Verifizierung Pflicht. Jeder Teilnehmer ist für Verstöße gegen die Unternehmensregeln verantwortlich.'],
    es: ['¿Se pueden tener varias cuentas y qué consecuencias tiene la multicuenta?', 'No. Cada participante de PHOINEXES solo puede tener una cuenta personal. La multicuenta está estrictamente prohibida, independientemente del número de dispositivos utilizados.', 'Si se detectan infracciones, pueden bloquearse las cuentas, suspenderse las operaciones financieras y revisarse toda la estructura de socios. La revisión de una cuenta tarda desde 72 horas hábiles.', 'La verificación KYC es obligatoria para confirmar la identidad del titular de la cuenta. Cada participante es responsable del incumplimiento de las normas de la empresa.'],
    fr: ['Peut-on avoir plusieurs comptes et quelles sont les conséquences du multi-comptes ?', 'Non. Chaque participant PHOINEXES ne peut avoir qu’un seul compte personnel. Le multi-comptes est strictement interdit, quel que soit le nombre d’appareils utilisés.', 'En cas d’infraction constatée, les comptes peuvent être bloqués, les opérations financières suspendues et l’ensemble de la structure de partenaires vérifié. La vérification d’un compte prend à partir de 72 heures ouvrées.', 'La vérification KYC est obligatoire pour confirmer l’identité du titulaire du compte. Chaque participant est responsable de toute violation des règles de l’entreprise.'],
    it: ['È possibile avere più account e quali sono le conseguenze del multi-account?', 'No. Ogni partecipante PHOINEXES può avere un solo account personale. Il multi-account è severamente vietato, indipendentemente dal numero di dispositivi utilizzati.', 'In caso di violazioni accertate sono possibili il blocco degli account, la sospensione delle operazioni finanziarie e la verifica dell’intera struttura di partner. La verifica di un account richiede da 72 ore lavorative.', 'Per confermare l’identità del titolare è obbligatoria la verifica KYC. Ogni partecipante è responsabile della violazione delle regole dell’azienda.'],
    pt: ['É possível ter várias contas e quais são as consequências do uso de múltiplas contas?', 'Não. Cada participante da PHOINEXES pode ter apenas uma conta pessoal. O uso de múltiplas contas é estritamente proibido, independentemente do número de dispositivos utilizados.', 'Se forem detectadas violações, as contas podem ser bloqueadas, as operações financeiras suspensas e toda a estrutura de parceiros verificada. A verificação de uma conta leva a partir de 72 horas úteis.', 'A verificação KYC é obrigatória para confirmar a identidade do titular da conta. Cada participante é responsável pela violação das regras da empresa.'],
    ar: ['هل يمكن امتلاك عدة حسابات، وما العواقب المترتبة على تعدد الحسابات؟', 'لا. يحق لكل مشارك في PHOINEXES امتلاك حساب شخصي واحد فقط. تعدد الحسابات محظور تمامًا بغض النظر عن عدد الأجهزة المستخدمة.', 'عند اكتشاف مخالفات، قد يتم حظر الحسابات وتعليق العمليات المالية ومراجعة هيكل الشركاء بالكامل. تستغرق مراجعة الحساب الواحد 72 ساعة عمل على الأقل.', 'التحقق من الهوية (KYC) إلزامي لتأكيد هوية صاحب الحساب. يتحمل كل مشارك المسؤولية عن مخالفة قواعد الشركة.'],
    fa: ['آیا می‌توان چند حساب داشت و استفاده از چند حساب چه پیامدهایی دارد؟', 'خیر. هر شرکت‌کننده در PHOINEXES فقط می‌تواند یک حساب شخصی داشته باشد. استفاده از چند حساب، صرف‌نظر از تعداد دستگاه‌های مورد استفاده، اکیداً ممنوع است.', 'در صورت شناسایی تخلف، ممکن است حساب‌ها مسدود، عملیات مالی متوقف و کل ساختار شرکا بررسی شود. بررسی هر حساب از ۷۲ ساعت کاری زمان می‌برد.', 'احراز هویت KYC برای تأیید هویت صاحب حساب الزامی است. هر شرکت‌کننده مسئول نقض قوانین شرکت است.'],
    hi: ['क्या कई अकाउंट रखे जा सकते हैं और मल्टी-अकाउंटिंग के क्या परिणाम हैं?', 'नहीं। PHOINEXES का हर प्रतिभागी केवल एक ही व्यक्तिगत अकाउंट रख सकता है। मल्टी-अकाउंटिंग सख्ती से प्रतिबंधित है, चाहे कितने भी डिवाइस इस्तेमाल किए जाएँ।', 'उल्लंघन पाए जाने पर अकाउंट ब्लॉक किए जा सकते हैं, वित्तीय लेन-देन रोके जा सकते हैं और पूरी पार्टनर संरचना की जाँच की जा सकती है। एक अकाउंट की जाँच में कम से कम 72 कार्य घंटे लगते हैं।', 'अकाउंट मालिक की पहचान की पुष्टि के लिए KYC सत्यापन अनिवार्य है। कंपनी के नियमों के उल्लंघन के लिए हर प्रतिभागी स्वयं जिम्मेदार है।'],
    ja: ['複数のアカウントを持つことはできますか？マルチアカウントにはどのような措置がありますか？', 'いいえ。PHOINEXESの参加者は、個人アカウントを1つだけ持つことができます。使用する端末の数にかかわらず、マルチアカウントは固く禁止されています。', '違反が確認された場合、アカウントの凍結、資金取引の停止、パートナー構造全体の調査が行われることがあります。1アカウントの調査には72営業時間以上かかります。', 'アカウント所有者の本人確認のため、KYC認証は必須です。各参加者は、会社の規則への違反について責任を負います。'],
    ko: ['여러 개의 계정을 가질 수 있나요? 다중 계정에는 어떤 제재가 있나요?', '아니요. PHOINEXES 참가자는 개인 계정을 하나만 가질 수 있습니다. 사용하는 기기 수와 관계없이 다중 계정은 엄격히 금지됩니다.', '위반이 확인되면 계정 차단, 금융 거래 중지 및 전체 파트너 구조 검토가 이루어질 수 있습니다. 계정 하나의 검토에는 최소 72근무시간이 소요됩니다.', '계정 소유자의 신원 확인을 위해 KYC 인증은 필수입니다. 모든 참가자는 회사 규정 위반에 대한 책임을 집니다.'],
    fil: ['Puwede bang magkaroon ng ilang account at ano ang kahihinatnan ng multi-accounting?', 'Hindi. Ang bawat kalahok ng PHOINEXES ay maaari lamang magkaroon ng isang personal na account. Mahigpit na ipinagbabawal ang multi-accounting, gaano man karami ang ginagamit na device.', 'Kapag may natuklasang paglabag, maaaring i-block ang mga account, ipahinto ang mga transaksyong pinansyal at suriin ang buong partner structure. Ang pagsusuri sa isang account ay tumatagal mula 72 oras ng trabaho.', 'Mandatoryo ang KYC verification upang kumpirmahin ang pagkakakilanlan ng may-ari ng account. Bawat kalahok ay may pananagutan sa paglabag sa mga patakaran ng kumpanya.'],
    ka: ['შეიძლება თუ არა რამდენიმე ანგარიშის ქონა და რა შედეგები მოჰყვება მულტიანგარიშს?', 'არა. PHOINEXES-ის თითოეულ მონაწილეს შეიძლება ჰქონდეს მხოლოდ ერთი პირადი ანგარიში. მულტიანგარიში მკაცრად აკრძალულია, მიუხედავად გამოყენებული მოწყობილობების რაოდენობისა.', 'დარღვევის გამოვლენის შემთხვევაში შესაძლებელია ანგარიშების დაბლოკვა, ფინანსური ოპერაციების შეჩერება და მთელი პარტნიორული სტრუქტურის შემოწმება. ერთი ანგარიშის შემოწმებას 72 სამუშაო საათიდან სჭირდება.', 'ანგარიშის მფლობელის ვინაობის დასადასტურებლად KYC ვერიფიკაცია სავალდებულოა. თითოეული მონაწილე პასუხისმგებელია კომპანიის წესების დარღვევაზე.'],
    am: ['ብዙ መለያዎችን መያዝ ይቻላል? ብዙ መለያ መጠቀም ምን ውጤት ያስከትላል?', 'አይቻልም። እያንዳንዱ የPHOINEXES ተሳታፊ አንድ የግል መለያ ብቻ ሊኖረው ይችላል። ምንም ያህል መሣሪያዎች ቢጠቀሙ ብዙ መለያ መጠቀም በጥብቅ የተከለከለ ነው።', 'ጥሰት ከተገኘ መለያዎች ሊታገዱ፣ የፋይናንስ ግብይቶች ሊቆሙ እና መላው የአጋር መዋቅር ሊመረመር ይችላል። የአንድ መለያ ምርመራ ቢያንስ 72 የሥራ ሰዓታት ይወስዳል።', 'የመለያውን ባለቤት ማንነት ለማረጋገጥ የKYC ማረጋገጫ ግዴታ ነው። እያንዳንዱ ተሳታፊ የኩባንያውን ደንቦች በመጣሱ ኃላፊነት አለበት።']
  };
  /* the site may bind its own accordion to this item too: toggle only if nothing else did */
  if (!window.__phxFaqMaH) { window.__phxFaqMaH = 1; document.addEventListener('click', function (e) { var at = e.target.closest && e.target.closest('.phx-faq-ma .accordTitle'); if (!at) return; var it = at.parentNode, was = it.classList.contains('active');
    setTimeout(function () { if (it.classList.contains('active') !== was) return; var on = !was, ac = it.querySelector('.accordContent'); it.classList.toggle('active', on); at.classList.toggle('active', on); ac.classList.toggle('active', on); ac.style.maxHeight = on ? ac.scrollHeight + 'px' : ''; }, 30); }, true); }
  var run = function () {
    var list = document.querySelector('#faq-profile .faqList'); if (!list || list.querySelector('.phx-faq-ma')) return;
    var srv = (document.documentElement.lang || '').slice(0, 2).toLowerCase(), L = srv;
    if (srv === 'en') { try { var x = localStorage.getItem('phxLang'); if (x && D[x]) L = x; } catch (e) {} }
    var d = D[L] || D.en;
    var it = document.createElement('div'); it.className = 'faqItem accordItem phx-faq-ma';
    it.innerHTML = '<div class="accordTitle faqTitle"><span class="cardCaption"></span></div><div class="accordContent faqContent"><div class="textContainer"></div></div>';
    it.querySelector('.cardCaption').textContent = d[0];
    var tc = it.querySelector('.textContainer'); d.slice(1).forEach(function (p) { var e = document.createElement('p'); e.textContent = p; tc.appendChild(e); });
    list.appendChild(it);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
} catch (e) {} })();
/* 14.12.2026: FAQ — new tab «Новогодние планы» (each question a separate item, visitor's language) + «How often are accruals made?» answer updated */
(function () { try {
  if (location.pathname.indexOf('/faq') !== 0 || document.readyState === 'loading') return;
  var D = {"en": {"q1": "What are the New Year plans?", "a1": "Six holiday plans: VACUUM, SKYLINE, IMMORTAL, RADIANCE, AURORA and ETERNITY. Accruals are made every day, 7 days a week, including weekends. You can open them in your account: «Invest» → «Day-to-day Pulse».", "q2": "What are the terms of the New Year plans?", "pd": "per day", "dy": "days", "rng": "from {a} to {b} USDT", "q3": "When can I withdraw funds from the New Year plans?", "a3": "VACUUM, SKYLINE, IMMORTAL and RADIANCE: profit is accrued and can be withdrawn every day, the capital is returned at the end of the term. AURORA and ETERNITY: accruals are also made every day, but withdrawal is possible only at the end of the term, in one sum together with the capital.", "q4": "Calculation example for a New Year plan", "a4": "VACUUM with 1,000 USDT brings 15 USDT per day: 375 USDT of profit in 25 days, 1,375 USDT together with the capital. AURORA with 1,000 USDT brings 131.50 USDT per day: 24,670 USDT to withdraw at the end of the term.", "q5": "When is the first accrual on a New Year plan?", "a5": "24 hours after the deposit is opened, even if it falls on a weekend.", "q6": "What about the Medium, Pulse+ and Pulse Pro plans?", "a6": "You can open them, but accruals on them start from 15.01.2027 and are made on working days only (Mon–Fri).", "fix": "Accruals are made every 24 hours. Medium, Pulse+ and Pulse Pro plans accrue on working days only (Mon–Fri); the New Year plans accrue every day, including weekends.", "tab": "New Year plans"}, "ru": {"q1": "Что такое новогодние планы?", "a1": "Это 6 праздничных тарифов: VACUUM, SKYLINE, IMMORTAL, RADIANCE, AURORA и ETERNITY. Начисления по ним идут каждый день, 7 дней в неделю, включая выходные. Открыть их можно в кабинете: «Инвестировать» → «Day-to-day Pulse».", "q2": "Какие условия у новогодних планов?", "pd": "в день", "dy": "дней", "rng": "от {a} до {b} USDT", "q3": "Когда можно выводить средства по новогодним планам?", "a3": "VACUUM, SKYLINE, IMMORTAL и RADIANCE: прибыль начисляется и выводится каждый день, капитал возвращается в конце срока. AURORA и ETERNITY: начисления тоже идут каждый день, но вывести можно только в конце срока — одной суммой вместе с капиталом.", "q4": "Пример расчёта по новогоднему плану", "a4": "VACUUM на 1,000 USDT приносит 15 USDT в день: за 25 дней — 375 USDT прибыли, вместе с капиталом — 1,375 USDT. AURORA на 1,000 USDT приносит 131.50 USDT в день: в конце срока к выводу — 24,670 USDT.", "q5": "Когда первое начисление по новогоднему плану?", "a5": "Через 24 часа после открытия депозита, даже если это выходной день.", "q6": "Что с тарифами Medium, Pulse+ и Pulse Pro?", "a6": "Их можно открывать, но начисления по ним начнутся с 15.01.2027 и идут только в рабочие дни (пн–пт).", "fix": "Начисления происходят каждые 24 часа. По тарифам Medium, Pulse+ и Pulse Pro — только в рабочие дни (пн–пт), по новогодним планам — каждый день, включая выходные.", "tab": "Новогодние планы"}, "vi": {"q1": "Các gói Năm Mới là gì?", "a1": "Sáu gói lễ hội: VACUUM, SKYLINE, IMMORTAL, RADIANCE, AURORA và ETERNITY. Lợi nhuận được cộng mỗi ngày, 7 ngày trong tuần, kể cả cuối tuần. Bạn có thể mở chúng trong tài khoản: «Đầu tư» → «Day-to-day Pulse».", "q2": "Điều kiện của các gói Năm Mới là gì?", "pd": "mỗi ngày", "dy": "ngày", "rng": "từ {a} đến {b} USDT", "q3": "Khi nào có thể rút tiền từ các gói Năm Mới?", "a3": "VACUUM, SKYLINE, IMMORTAL và RADIANCE: lợi nhuận được cộng và có thể rút mỗi ngày, vốn được hoàn trả vào cuối kỳ hạn. AURORA và ETERNITY: lợi nhuận cũng được cộng mỗi ngày, nhưng chỉ có thể rút vào cuối kỳ hạn, một lần cùng với vốn.", "q4": "Ví dụ tính toán cho gói Năm Mới", "a4": "VACUUM với 1,000 USDT mang lại 15 USDT mỗi ngày: 375 USDT lợi nhuận trong 25 ngày, tổng cộng 1,375 USDT cùng với vốn. AURORA với 1,000 USDT mang lại 131.50 USDT mỗi ngày: rút 24,670 USDT vào cuối kỳ hạn.", "q5": "Khi nào có lần cộng lợi nhuận đầu tiên của gói Năm Mới?", "a5": "Sau 24 giờ kể từ khi mở khoản đầu tư, kể cả khi đó là ngày cuối tuần.", "q6": "Còn các gói Medium, Pulse+ và Pulse Pro thì sao?", "a6": "Bạn có thể mở chúng, nhưng lợi nhuận bắt đầu được cộng từ 15.01.2027 và chỉ vào ngày làm việc (T2–T6).", "fix": "Lợi nhuận được cộng mỗi 24 giờ. Các gói Medium, Pulse+ và Pulse Pro chỉ cộng vào ngày làm việc (T2–T6); các gói Năm Mới cộng mỗi ngày, kể cả cuối tuần.", "tab": "Gói Năm Mới"}, "ms": {"q1": "Apakah pelan Tahun Baru?", "a1": "Enam pelan perayaan: VACUUM, SKYLINE, IMMORTAL, RADIANCE, AURORA dan ETERNITY. Pengkreditan dibuat setiap hari, 7 hari seminggu, termasuk hujung minggu. Anda boleh membukanya dalam akaun: «Melabur» → «Day-to-day Pulse».", "q2": "Apakah syarat pelan Tahun Baru?", "pd": "sehari", "dy": "hari", "rng": "dari {a} hingga {b} USDT", "q3": "Bilakah saya boleh mengeluarkan dana daripada pelan Tahun Baru?", "a3": "VACUUM, SKYLINE, IMMORTAL dan RADIANCE: keuntungan dikreditkan dan boleh dikeluarkan setiap hari, modal dipulangkan pada akhir tempoh. AURORA dan ETERNITY: pengkreditan juga setiap hari, tetapi pengeluaran hanya boleh dibuat pada akhir tempoh, sekali gus bersama modal.", "q4": "Contoh pengiraan pelan Tahun Baru", "a4": "VACUUM dengan 1,000 USDT memberi 15 USDT sehari: 375 USDT keuntungan dalam 25 hari, 1,375 USDT bersama modal. AURORA dengan 1,000 USDT memberi 131.50 USDT sehari: 24,670 USDT untuk dikeluarkan pada akhir tempoh.", "q5": "Bilakah pengkreditan pertama pelan Tahun Baru?", "a5": "24 jam selepas deposit dibuka, walaupun pada hujung minggu.", "q6": "Bagaimana dengan pelan Medium, Pulse+ dan Pulse Pro?", "a6": "Anda boleh membukanya, tetapi pengkreditan bermula dari 15.01.2027 dan hanya pada hari bekerja (Isn–Jum).", "fix": "Pengkreditan dibuat setiap 24 jam. Pelan Medium, Pulse+ dan Pulse Pro hanya pada hari bekerja (Isn–Jum); pelan Tahun Baru setiap hari, termasuk hujung minggu.", "tab": "Pelan Tahun Baru"}, "th": {"q1": "แพ็กเกจปีใหม่คืออะไร?", "a1": "แพ็กเกจเทศกาล 6 แบบ: VACUUM, SKYLINE, IMMORTAL, RADIANCE, AURORA และ ETERNITY มีการคิดผลตอบแทนทุกวัน 7 วันต่อสัปดาห์ รวมวันหยุดสุดสัปดาห์ เปิดได้ในบัญชีของคุณ: «ลงทุน» → «Day-to-day Pulse»", "q2": "เงื่อนไขของแพ็กเกจปีใหม่มีอะไรบ้าง?", "pd": "ต่อวัน", "dy": "วัน", "rng": "ตั้งแต่ {a} ถึง {b} USDT", "q3": "ถอนเงินจากแพ็กเกจปีใหม่ได้เมื่อใด?", "a3": "VACUUM, SKYLINE, IMMORTAL และ RADIANCE: ผลกำไรคิดและถอนได้ทุกวัน เงินทุนคืนเมื่อสิ้นสุดระยะเวลา AURORA และ ETERNITY: คิดผลตอบแทนทุกวันเช่นกัน แต่ถอนได้เฉพาะเมื่อสิ้นสุดระยะเวลา เป็นยอดเดียวพร้อมเงินทุน", "q4": "ตัวอย่างการคำนวณแพ็กเกจปีใหม่", "a4": "VACUUM 1,000 USDT ให้ 15 USDT ต่อวัน: กำไร 375 USDT ใน 25 วัน รวมเงินทุน 1,375 USDT; AURORA 1,000 USDT ให้ 131.50 USDT ต่อวัน: ถอนได้ 24,670 USDT เมื่อสิ้นสุดระยะเวลา", "q5": "การคิดผลตอบแทนครั้งแรกของแพ็กเกจปีใหม่เมื่อใด?", "a5": "24 ชั่วโมงหลังเปิดเงินฝาก แม้จะเป็นวันหยุดสุดสัปดาห์", "q6": "แล้วแพ็กเกจ Medium, Pulse+ และ Pulse Pro ล่ะ?", "a6": "สามารถเปิดได้ แต่การคิดผลตอบแทนจะเริ่มตั้งแต่ 15.01.2027 และคิดเฉพาะวันทำการ (จ.–ศ.)", "fix": "มีการคิดผลตอบแทนทุก 24 ชั่วโมง แพ็กเกจ Medium, Pulse+ และ Pulse Pro คิดเฉพาะวันทำการ (จ.–ศ.) แพ็กเกจปีใหม่คิดทุกวัน รวมวันหยุดสุดสัปดาห์", "tab": "แพ็กเกจปีใหม่"}, "pl": {"q1": "Czym są plany noworoczne?", "a1": "To sześć świątecznych planów: VACUUM, SKYLINE, IMMORTAL, RADIANCE, AURORA i ETERNITY. Naliczenia odbywają się codziennie, 7 dni w tygodniu, także w weekendy. Można je otworzyć w panelu: «Inwestuj» → «Day-to-day Pulse».", "q2": "Jakie są warunki planów noworocznych?", "pd": "dziennie", "dy": "dni", "rng": "od {a} do {b} USDT", "q3": "Kiedy można wypłacić środki z planów noworocznych?", "a3": "VACUUM, SKYLINE, IMMORTAL i RADIANCE: zysk jest naliczany i można go wypłacać codziennie, kapitał wraca na koniec okresu. AURORA i ETERNITY: naliczenia również są codzienne, ale wypłata jest możliwa tylko na koniec okresu, jedną kwotą razem z kapitałem.", "q4": "Przykład obliczenia dla planu noworocznego", "a4": "VACUUM z 1,000 USDT daje 15 USDT dziennie: 375 USDT zysku w 25 dni, razem z kapitałem 1,375 USDT. AURORA z 1,000 USDT daje 131.50 USDT dziennie: na koniec okresu do wypłaty 24,670 USDT.", "q5": "Kiedy jest pierwsze naliczenie w planie noworocznym?", "a5": "24 godziny po otwarciu depozytu, nawet jeśli wypada to w weekend.", "q6": "A co z planami Medium, Pulse+ i Pulse Pro?", "a6": "Można je otwierać, ale naliczenia rozpoczną się od 15.01.2027 i odbywają się tylko w dni robocze (pon–pt).", "fix": "Naliczenia odbywają się co 24 godziny. Plany Medium, Pulse+ i Pulse Pro — tylko w dni robocze (pon–pt), plany noworoczne — codziennie, także w weekendy.", "tab": "Plany noworoczne"}, "de": {"q1": "Was sind die Neujahrspläne?", "a1": "Sechs Festtagspläne: VACUUM, SKYLINE, IMMORTAL, RADIANCE, AURORA und ETERNITY. Die Gutschriften erfolgen jeden Tag, 7 Tage die Woche, auch am Wochenende. Sie können sie im Konto eröffnen: «Investieren» → «Day-to-day Pulse».", "q2": "Welche Bedingungen haben die Neujahrspläne?", "pd": "pro Tag", "dy": "Tage", "rng": "von {a} bis {b} USDT", "q3": "Wann kann ich Mittel aus den Neujahrsplänen auszahlen?", "a3": "VACUUM, SKYLINE, IMMORTAL und RADIANCE: Der Gewinn wird täglich gutgeschrieben und kann täglich ausgezahlt werden, das Kapital wird am Ende der Laufzeit zurückgezahlt. AURORA und ETERNITY: Die Gutschriften erfolgen ebenfalls täglich, die Auszahlung ist jedoch nur am Ende der Laufzeit möglich – in einer Summe zusammen mit dem Kapital.", "q4": "Rechenbeispiel für einen Neujahrsplan", "a4": "VACUUM mit 1,000 USDT bringt 15 USDT pro Tag: 375 USDT Gewinn in 25 Tagen, zusammen mit dem Kapital 1,375 USDT. AURORA mit 1,000 USDT bringt 131.50 USDT pro Tag: am Ende der Laufzeit 24,670 USDT zur Auszahlung.", "q5": "Wann erfolgt die erste Gutschrift bei einem Neujahrsplan?", "a5": "24 Stunden nach Eröffnung der Einlage, auch wenn es ein Wochenendtag ist.", "q6": "Was ist mit den Plänen Medium, Pulse+ und Pulse Pro?", "a6": "Sie können eröffnet werden, die Gutschriften beginnen jedoch ab dem 15.01.2027 und erfolgen nur an Werktagen (Mo–Fr).", "fix": "Die Gutschriften erfolgen alle 24 Stunden. Die Pläne Medium, Pulse+ und Pulse Pro nur an Werktagen (Mo–Fr), die Neujahrspläne jeden Tag, auch am Wochenende.", "tab": "Neujahrspläne"}, "es": {"q1": "¿Qué son los planes de Año Nuevo?", "a1": "Son seis planes festivos: VACUUM, SKYLINE, IMMORTAL, RADIANCE, AURORA y ETERNITY. Los abonos se realizan todos los días, 7 días a la semana, incluidos los fines de semana. Puede abrirlos en su cuenta: «Invertir» → «Day-to-day Pulse».", "q2": "¿Cuáles son las condiciones de los planes de Año Nuevo?", "pd": "al día", "dy": "días", "rng": "de {a} a {b} USDT", "q3": "¿Cuándo puedo retirar fondos de los planes de Año Nuevo?", "a3": "VACUUM, SKYLINE, IMMORTAL y RADIANCE: la ganancia se abona y se puede retirar todos los días, el capital se devuelve al final del plazo. AURORA y ETERNITY: los abonos también son diarios, pero el retiro solo es posible al final del plazo, en una sola suma junto con el capital.", "q4": "Ejemplo de cálculo de un plan de Año Nuevo", "a4": "VACUUM con 1,000 USDT genera 15 USDT al día: 375 USDT de ganancia en 25 días, 1,375 USDT junto con el capital. AURORA con 1,000 USDT genera 131.50 USDT al día: al final del plazo, 24,670 USDT para retirar.", "q5": "¿Cuándo es el primer abono de un plan de Año Nuevo?", "a5": "24 horas después de abrir el depósito, aunque sea fin de semana.", "q6": "¿Y los planes Medium, Pulse+ y Pulse Pro?", "a6": "Se pueden abrir, pero los abonos comienzan a partir del 15.01.2027 y solo en días hábiles (lun–vie).", "fix": "Los abonos se realizan cada 24 horas. Los planes Medium, Pulse+ y Pulse Pro solo en días hábiles (lun–vie); los planes de Año Nuevo todos los días, incluidos los fines de semana.", "tab": "Planes de Año Nuevo"}, "fr": {"q1": "Que sont les plans du Nouvel An ?", "a1": "Six plans festifs : VACUUM, SKYLINE, IMMORTAL, RADIANCE, AURORA et ETERNITY. Les crédits sont versés chaque jour, 7 jours sur 7, week-ends compris. Vous pouvez les ouvrir dans votre compte : «Investir» → «Day-to-day Pulse».", "q2": "Quelles sont les conditions des plans du Nouvel An ?", "pd": "par jour", "dy": "jours", "rng": "de {a} à {b} USDT", "q3": "Quand puis-je retirer les fonds des plans du Nouvel An ?", "a3": "VACUUM, SKYLINE, IMMORTAL et RADIANCE : le profit est crédité et peut être retiré chaque jour, le capital est restitué en fin de durée. AURORA et ETERNITY : les crédits sont aussi quotidiens, mais le retrait n'est possible qu'en fin de durée, en une seule somme avec le capital.", "q4": "Exemple de calcul pour un plan du Nouvel An", "a4": "VACUUM avec 1,000 USDT rapporte 15 USDT par jour : 375 USDT de profit en 25 jours, 1,375 USDT avec le capital. AURORA avec 1,000 USDT rapporte 131.50 USDT par jour : 24,670 USDT à retirer en fin de durée.", "q5": "Quand a lieu le premier crédit d'un plan du Nouvel An ?", "a5": "24 heures après l'ouverture du dépôt, même si c'est un week-end.", "q6": "Et les plans Medium, Pulse+ et Pulse Pro ?", "a6": "Vous pouvez les ouvrir, mais les crédits commencent à partir du 15.01.2027 et uniquement les jours ouvrables (lun–ven).", "fix": "Les crédits sont versés toutes les 24 heures. Plans Medium, Pulse+ et Pulse Pro : uniquement les jours ouvrables (lun–ven) ; plans du Nouvel An : chaque jour, week-ends compris.", "tab": "Plans du Nouvel An"}, "it": {"q1": "Cosa sono i piani di Capodanno?", "a1": "Sei piani festivi: VACUUM, SKYLINE, IMMORTAL, RADIANCE, AURORA ed ETERNITY. Gli accrediti avvengono ogni giorno, 7 giorni su 7, compresi i fine settimana. Puoi aprirli nel tuo account: «Investire» → «Day-to-day Pulse».", "q2": "Quali sono le condizioni dei piani di Capodanno?", "pd": "al giorno", "dy": "giorni", "rng": "da {a} a {b} USDT", "q3": "Quando posso prelevare i fondi dai piani di Capodanno?", "a3": "VACUUM, SKYLINE, IMMORTAL e RADIANCE: il profitto viene accreditato e può essere prelevato ogni giorno, il capitale viene restituito alla fine della durata. AURORA ed ETERNITY: anche qui gli accrediti sono giornalieri, ma il prelievo è possibile solo alla fine della durata, in un'unica somma insieme al capitale.", "q4": "Esempio di calcolo per un piano di Capodanno", "a4": "VACUUM con 1,000 USDT rende 15 USDT al giorno: 375 USDT di profitto in 25 giorni, 1,375 USDT insieme al capitale. AURORA con 1,000 USDT rende 131.50 USDT al giorno: alla fine della durata, 24,670 USDT da prelevare.", "q5": "Quando avviene il primo accredito di un piano di Capodanno?", "a5": "24 ore dopo l'apertura del deposito, anche se è un fine settimana.", "q6": "E i piani Medium, Pulse+ e Pulse Pro?", "a6": "Puoi aprirli, ma gli accrediti iniziano dal 15.01.2027 e solo nei giorni lavorativi (lun–ven).", "fix": "Gli accrediti avvengono ogni 24 ore. Piani Medium, Pulse+ e Pulse Pro: solo nei giorni lavorativi (lun–ven); piani di Capodanno: ogni giorno, compresi i fine settimana.", "tab": "Piani di Capodanno"}, "pt": {"q1": "O que são os planos de Ano Novo?", "a1": "Seis planos festivos: VACUUM, SKYLINE, IMMORTAL, RADIANCE, AURORA e ETERNITY. Os créditos são feitos todos os dias, 7 dias por semana, incluindo fins de semana. Você pode abri-los na sua conta: «Investir» → «Day-to-day Pulse».", "q2": "Quais são as condições dos planos de Ano Novo?", "pd": "por dia", "dy": "dias", "rng": "de {a} a {b} USDT", "q3": "Quando posso sacar os fundos dos planos de Ano Novo?", "a3": "VACUUM, SKYLINE, IMMORTAL e RADIANCE: o lucro é creditado e pode ser sacado todos os dias, o capital é devolvido no fim do prazo. AURORA e ETERNITY: os créditos também são diários, mas o saque só é possível no fim do prazo, em um único valor junto com o capital.", "q4": "Exemplo de cálculo de um plano de Ano Novo", "a4": "VACUUM com 1,000 USDT rende 15 USDT por dia: 375 USDT de lucro em 25 dias, 1,375 USDT junto com o capital. AURORA com 1,000 USDT rende 131.50 USDT por dia: no fim do prazo, 24,670 USDT para sacar.", "q5": "Quando é o primeiro crédito de um plano de Ano Novo?", "a5": "24 horas após a abertura do depósito, mesmo que seja fim de semana.", "q6": "E os planos Medium, Pulse+ e Pulse Pro?", "a6": "Você pode abri-los, mas os créditos começam a partir de 15.01.2027 e apenas em dias úteis (seg–sex).", "fix": "Os créditos são feitos a cada 24 horas. Planos Medium, Pulse+ e Pulse Pro: apenas em dias úteis (seg–sex); planos de Ano Novo: todos os dias, incluindo fins de semana.", "tab": "Planos de Ano Novo"}, "ar": {"q1": "ما هي خطط رأس السنة؟", "a1": "ست خطط احتفالية: VACUUM وSKYLINE وIMMORTAL وRADIANCE وAURORA وETERNITY. تتم الإضافات كل يوم، 7 أيام في الأسبوع، بما في ذلك عطلة نهاية الأسبوع. يمكنك فتحها من حسابك: «استثمر» ← «Day-to-day Pulse».", "q2": "ما شروط خطط رأس السنة؟", "pd": "يوميًا", "dy": "يومًا", "rng": "من {a} إلى {b} USDT", "q3": "متى يمكنني سحب الأموال من خطط رأس السنة؟", "a3": "VACUUM وSKYLINE وIMMORTAL وRADIANCE: يُضاف الربح ويمكن سحبه كل يوم، ويُعاد رأس المال في نهاية المدة. AURORA وETERNITY: الإضافات يومية أيضًا، لكن السحب ممكن فقط في نهاية المدة، دفعة واحدة مع رأس المال.", "q4": "مثال على حساب خطة رأس السنة", "a4": "VACUUM بمبلغ 1,000 USDT تحقق 15 USDT يوميًا: 375 USDT ربحًا خلال 25 يومًا، و1,375 USDT مع رأس المال. AURORA بمبلغ 1,000 USDT تحقق 131.50 USDT يوميًا: 24,670 USDT للسحب في نهاية المدة.", "q5": "متى تتم أول إضافة في خطة رأس السنة؟", "a5": "بعد 24 ساعة من فتح الإيداع، حتى لو صادف ذلك عطلة نهاية الأسبوع.", "q6": "وماذا عن خطط Medium وPulse+ وPulse Pro؟", "a6": "يمكن فتحها، لكن الإضافات تبدأ من 15.01.2027 وتتم في أيام العمل فقط (الاثنين–الجمعة).", "fix": "تتم الإضافات كل 24 ساعة. خطط Medium وPulse+ وPulse Pro في أيام العمل فقط (الاثنين–الجمعة)، وخطط رأس السنة كل يوم بما في ذلك عطلة نهاية الأسبوع.", "tab": "خطط رأس السنة"}, "fa": {"q1": "طرح‌های سال نو چیست؟", "a1": "شش طرح جشنواره‌ای: VACUUM، SKYLINE، IMMORTAL، RADIANCE، AURORA و ETERNITY. واریز سود هر روز، ۷ روز هفته و حتی در تعطیلات آخر هفته انجام می‌شود. می‌توانید آن‌ها را در حساب خود باز کنید: «سرمایه‌گذاری» ← «Day-to-day Pulse».", "q2": "شرایط طرح‌های سال نو چیست؟", "pd": "در روز", "dy": "روز", "rng": "از {a} تا {b} USDT", "q3": "چه زمانی می‌توانم وجوه طرح‌های سال نو را برداشت کنم؟", "a3": "VACUUM، SKYLINE، IMMORTAL و RADIANCE: سود هر روز واریز می‌شود و قابل برداشت است و سرمایه در پایان دوره بازگردانده می‌شود. AURORA و ETERNITY: واریز سود نیز روزانه است، اما برداشت فقط در پایان دوره و به‌صورت یکجا همراه با سرمایه امکان‌پذیر است.", "q4": "نمونه محاسبه برای طرح سال نو", "a4": "VACUUM با 1,000 USDT روزانه 15 USDT سود می‌دهد: 375 USDT سود در 25 روز و 1,375 USDT همراه با سرمایه. AURORA با 1,000 USDT روزانه 131.50 USDT سود می‌دهد: در پایان دوره 24,670 USDT برای برداشت.", "q5": "نخستین واریز سود در طرح سال نو چه زمانی است؟", "a5": "۲۴ ساعت پس از باز کردن سپرده، حتی اگر روز تعطیل باشد.", "q6": "طرح‌های Medium، Pulse+ و Pulse Pro چطور؟", "a6": "می‌توانید آن‌ها را باز کنید، اما واریز سود از 15.01.2027 آغاز می‌شود و فقط در روزهای کاری (دوشنبه تا جمعه) انجام می‌شود.", "fix": "واریز سود هر ۲۴ ساعت انجام می‌شود. طرح‌های Medium، Pulse+ و Pulse Pro فقط در روزهای کاری (دوشنبه تا جمعه) و طرح‌های سال نو هر روز، حتی در تعطیلات آخر هفته.", "tab": "طرح‌های سال نو"}, "hi": {"q1": "नए साल के प्लान क्या हैं?", "a1": "छह त्योहारी प्लान: VACUUM, SKYLINE, IMMORTAL, RADIANCE, AURORA और ETERNITY। इनमें हर दिन, सप्ताह के 7 दिन, सप्ताहांत सहित, लाभ जमा होता है। आप इन्हें अपने अकाउंट में खोल सकते हैं: «निवेश करें» → «Day-to-day Pulse»।", "q2": "नए साल के प्लान की शर्तें क्या हैं?", "pd": "प्रति दिन", "dy": "दिन", "rng": "{a} से {b} USDT", "q3": "नए साल के प्लान से पैसे कब निकाल सकते हैं?", "a3": "VACUUM, SKYLINE, IMMORTAL और RADIANCE: लाभ हर दिन जमा होता है और हर दिन निकाला जा सकता है, पूंजी अवधि के अंत में वापस मिलती है। AURORA और ETERNITY: लाभ भी हर दिन जमा होता है, लेकिन निकासी केवल अवधि के अंत में, पूंजी के साथ एक ही राशि में संभव है।", "q4": "नए साल के प्लान का गणना उदाहरण", "a4": "VACUUM में 1,000 USDT पर प्रति दिन 15 USDT: 25 दिनों में 375 USDT लाभ, पूंजी सहित 1,375 USDT। AURORA में 1,000 USDT पर प्रति दिन 131.50 USDT: अवधि के अंत में 24,670 USDT निकासी के लिए।", "q5": "नए साल के प्लान में पहला लाभ कब जमा होता है?", "a5": "डिपॉज़िट खोलने के 24 घंटे बाद, भले ही वह सप्ताहांत हो।", "q6": "Medium, Pulse+ और Pulse Pro प्लान का क्या?", "a6": "आप इन्हें खोल सकते हैं, लेकिन इनमें लाभ 15.01.2027 से शुरू होगा और केवल कार्य दिवसों (सोम–शुक्र) में जमा होगा।", "fix": "हर 24 घंटे में लाभ जमा होता है। Medium, Pulse+ और Pulse Pro प्लान में केवल कार्य दिवसों (सोम–शुक्र) में, नए साल के प्लान में हर दिन, सप्ताहांत सहित।", "tab": "नए साल के प्लान"}, "ja": {"q1": "ニューイヤープランとは何ですか？", "a1": "VACUUM、SKYLINE、IMMORTAL、RADIANCE、AURORA、ETERNITYの6つのホリデープランです。週末を含め、週7日毎日配当が付与されます。アカウントの「投資」→「Day-to-day Pulse」から開設できます。", "q2": "ニューイヤープランの条件は？", "pd": "/日", "dy": "日間", "rng": "{a}〜{b} USDT", "q3": "ニューイヤープランの資金はいつ出金できますか？", "a3": "VACUUM、SKYLINE、IMMORTAL、RADIANCE：利益は毎日付与され、毎日出金できます。元本は期間終了時に返還されます。AURORAとETERNITY：配当は毎日付与されますが、出金は期間終了時のみ、元本と合わせて一括で可能です。", "q4": "ニューイヤープランの計算例", "a4": "VACUUMに1,000 USDT：1日15 USDT、25日間で利益375 USDT、元本と合わせて1,375 USDT。AURORAに1,000 USDT：1日131.50 USDT、期間終了時に24,670 USDTを出金。", "q5": "ニューイヤープランの最初の配当はいつですか？", "a5": "入金後24時間で付与されます。週末でも同様です。", "q6": "Medium、Pulse+、Pulse Proプランはどうなりますか？", "a6": "開設は可能ですが、配当は15.01.2027から開始され、営業日（月〜金）のみ付与されます。", "fix": "配当は24時間ごとに付与されます。Medium、Pulse+、Pulse Proプランは営業日（月〜金）のみ、ニューイヤープランは週末を含め毎日付与されます。", "tab": "ニューイヤープラン"}, "ko": {"q1": "새해 플랜이란 무엇인가요?", "a1": "VACUUM, SKYLINE, IMMORTAL, RADIANCE, AURORA, ETERNITY의 6가지 연휴 플랜입니다. 주말을 포함해 주 7일 매일 수익이 지급됩니다. 계정의 «투자» → «Day-to-day Pulse»에서 개설할 수 있습니다.", "q2": "새해 플랜의 조건은 무엇인가요?", "pd": "/일", "dy": "일", "rng": "{a}~{b} USDT", "q3": "새해 플랜의 자금은 언제 출금할 수 있나요?", "a3": "VACUUM, SKYLINE, IMMORTAL, RADIANCE: 수익은 매일 지급되고 매일 출금할 수 있으며, 원금은 기간 종료 시 반환됩니다. AURORA와 ETERNITY: 수익도 매일 지급되지만 출금은 기간 종료 시에만 원금과 함께 일괄로 가능합니다.", "q4": "새해 플랜 계산 예시", "a4": "VACUUM 1,000 USDT: 하루 15 USDT, 25일간 수익 375 USDT, 원금 포함 1,375 USDT. AURORA 1,000 USDT: 하루 131.50 USDT, 기간 종료 시 24,670 USDT 출금.", "q5": "새해 플랜의 첫 수익은 언제 지급되나요?", "a5": "예치 후 24시간 뒤에 지급되며, 주말이어도 동일합니다.", "q6": "Medium, Pulse+, Pulse Pro 플랜은 어떻게 되나요?", "a6": "개설은 가능하지만 수익은 15.01.2027부터 시작되며 영업일(월–금)에만 지급됩니다.", "fix": "수익은 24시간마다 지급됩니다. Medium, Pulse+, Pulse Pro 플랜은 영업일(월–금)에만, 새해 플랜은 주말을 포함해 매일 지급됩니다.", "tab": "새해 플랜"}, "fil": {"q1": "Ano ang mga New Year plan?", "a1": "Anim na holiday plan: VACUUM, SKYLINE, IMMORTAL, RADIANCE, AURORA at ETERNITY. May accrual araw-araw, 7 araw sa isang linggo, kasama ang weekend. Mabubuksan ang mga ito sa iyong account: «Mamuhunan» → «Day-to-day Pulse».", "q2": "Ano ang mga kondisyon ng mga New Year plan?", "pd": "kada araw", "dy": "araw", "rng": "mula {a} hanggang {b} USDT", "q3": "Kailan maaaring mag-withdraw mula sa mga New Year plan?", "a3": "VACUUM, SKYLINE, IMMORTAL at RADIANCE: ang kita ay naa-accrue at maaaring i-withdraw araw-araw, at ibinabalik ang kapital sa dulo ng termino. AURORA at ETERNITY: araw-araw din ang accrual, ngunit ang withdrawal ay posible lamang sa dulo ng termino, sa isang halaga kasama ang kapital.", "q4": "Halimbawa ng kalkulasyon ng New Year plan", "a4": "VACUUM na 1,000 USDT ay nagbibigay ng 15 USDT kada araw: 375 USDT na kita sa 25 araw, 1,375 USDT kasama ang kapital. AURORA na 1,000 USDT ay nagbibigay ng 131.50 USDT kada araw: 24,670 USDT na mawi-withdraw sa dulo ng termino.", "q5": "Kailan ang unang accrual sa New Year plan?", "a5": "24 oras pagkatapos buksan ang deposito, kahit weekend pa ito.", "q6": "Paano naman ang mga plan na Medium, Pulse+ at Pulse Pro?", "a6": "Maaari mo itong buksan, ngunit magsisimula ang accrual mula 15.01.2027 at sa mga araw ng trabaho lamang (Lun–Biy).", "fix": "May accrual tuwing 24 oras. Ang mga plan na Medium, Pulse+ at Pulse Pro ay sa mga araw ng trabaho lamang (Lun–Biy); ang mga New Year plan ay araw-araw, kasama ang weekend.", "tab": "Mga New Year plan"}, "ka": {"q1": "რა არის საახალწლო გეგმები?", "a1": "ექვსი სადღესასწაულო გეგმა: VACUUM, SKYLINE, IMMORTAL, RADIANCE, AURORA და ETERNITY. დარიცხვა ხდება ყოველდღე, კვირაში 7 დღე, შაბათ-კვირის ჩათვლით. მათი გახსნა შეგიძლიათ კაბინეტში: «ინვესტირება» → «Day-to-day Pulse».", "q2": "რა პირობები აქვს საახალწლო გეგმებს?", "pd": "დღეში", "dy": "დღე", "rng": "{a}-დან {b} USDT-მდე", "q3": "როდის შემიძლია თანხის გატანა საახალწლო გეგმებიდან?", "a3": "VACUUM, SKYLINE, IMMORTAL და RADIANCE: მოგება ირიცხება და გაიტანება ყოველდღე, კაპიტალი ბრუნდება ვადის ბოლოს. AURORA და ETERNITY: დარიცხვა ასევე ყოველდღიურია, მაგრამ გატანა შესაძლებელია მხოლოდ ვადის ბოლოს, ერთიანად კაპიტალთან ერთად.", "q4": "საახალწლო გეგმის გაანგარიშების მაგალითი", "a4": "VACUUM 1,000 USDT-ზე იძლევა 15 USDT-ს დღეში: 25 დღეში 375 USDT მოგება, კაპიტალთან ერთად 1,375 USDT. AURORA 1,000 USDT-ზე იძლევა 131.50 USDT-ს დღეში: ვადის ბოლოს გასატანად 24,670 USDT.", "q5": "როდის ხდება პირველი დარიცხვა საახალწლო გეგმაზე?", "a5": "დეპოზიტის გახსნიდან 24 საათის შემდეგ, თუნდაც ეს დასვენების დღე იყოს.", "q6": "რა ხდება Medium, Pulse+ და Pulse Pro გეგმებთან?", "a6": "მათი გახსნა შესაძლებელია, მაგრამ დარიცხვა დაიწყება 15.01.2027-დან და ხდება მხოლოდ სამუშაო დღეებში (ორშ–პარ).", "fix": "დარიცხვა ხდება ყოველ 24 საათში. Medium, Pulse+ და Pulse Pro გეგმებზე — მხოლოდ სამუშაო დღეებში (ორშ–პარ), საახალწლო გეგმებზე — ყოველდღე, შაბათ-კვირის ჩათვლით.", "tab": "საახალწლო გეგმები"}, "am": {"q1": "የአዲስ ዓመት ዕቅዶች ምንድን ናቸው?", "a1": "ስድስት የበዓል ዕቅዶች፦ VACUUM፣ SKYLINE፣ IMMORTAL፣ RADIANCE፣ AURORA እና ETERNITY። ትርፍ በየቀኑ፣ በሳምንት 7 ቀናት፣ ቅዳሜና እሁድን ጨምሮ ይታከላል። በመለያዎ ውስጥ መክፈት ይችላሉ፦ «ኢንቨስት» → «Day-to-day Pulse»።", "q2": "የአዲስ ዓመት ዕቅዶች ሁኔታዎች ምንድን ናቸው?", "pd": "በቀን", "dy": "ቀናት", "rng": "ከ{a} እስከ {b} USDT", "q3": "ከአዲስ ዓመት ዕቅዶች ገንዘብ መቼ ማውጣት እችላለሁ?", "a3": "VACUUM፣ SKYLINE፣ IMMORTAL እና RADIANCE፦ ትርፍ በየቀኑ ይታከላል እና በየቀኑ ሊወጣ ይችላል፣ ካፒታሉ በጊዜው መጨረሻ ይመለሳል። AURORA እና ETERNITY፦ ትርፍ በየቀኑ ይታከላል፣ ነገር ግን ማውጣት የሚቻለው በጊዜው መጨረሻ ብቻ ከካፒታሉ ጋር በአንድ ጊዜ ነው።", "q4": "የአዲስ ዓመት ዕቅድ ስሌት ምሳሌ", "a4": "VACUUM በ1,000 USDT በቀን 15 USDT ያስገኛል፦ በ25 ቀናት 375 USDT ትርፍ፣ ከካፒታሉ ጋር 1,375 USDT። AURORA በ1,000 USDT በቀን 131.50 USDT ያስገኛል፦ በጊዜው መጨረሻ 24,670 USDT ለማውጣት።", "q5": "በአዲስ ዓመት ዕቅድ የመጀመሪያው ትርፍ መቼ ይታከላል?", "a5": "ተቀማጩ ከተከፈተ ከ24 ሰዓት በኋላ፣ ቅዳሜና እሁድ ቢሆንም እንኳ።", "q6": "ስለ Medium፣ Pulse+ እና Pulse Pro ዕቅዶችስ?", "a6": "መክፈት ይችላሉ፣ ነገር ግን ትርፍ ከ15.01.2027 ጀምሮ የሚታከል ሲሆን በሥራ ቀናት ብቻ (ሰኞ–ዓርብ) ነው።", "fix": "ትርፍ በየ24 ሰዓቱ ይታከላል። Medium፣ Pulse+ እና Pulse Pro ዕቅዶች በሥራ ቀናት ብቻ (ሰኞ–ዓርብ)፣ የአዲስ ዓመት ዕቅዶች ቅዳሜና እሁድን ጨምሮ በየቀኑ።", "tab": "የአዲስ ዓመት ዕቅዶች"}};
  var P = [['VACUUM', '1.5', 25, '100', '1,000'], ['SKYLINE', '2', 35, '1,000', '10,000'], ['IMMORTAL', '2.5', 45, '10,000', '100,000'], ['RADIANCE', '3.5', 55, '100,000', '500,000'], ['AURORA', '13.15', 180, '100', '1,000,000'], ['ETERNITY', '17.4', 365, '1,000', '1,000,000']];
  var run = function () {
    var tabs = document.querySelector('.faqTabs .tabsList'), box = document.querySelector('.faqTabs .tabsContent'); if (!tabs || !box || document.getElementById('faq-newyear')) return;
    var srv = (document.documentElement.lang || '').slice(0, 2).toLowerCase(), L = srv;
    if (srv === 'en') { try { var x = localStorage.getItem('phxLang'); if (x && D[x]) L = x; } catch (e) {} }
    var t = D[L] || D.en; t.tab = ({"ru":"Планы Day-to-day Pulse","en":"Day-to-day Pulse plans","vi":"Gói Day-to-day Pulse","ms":"Pelan Day-to-day Pulse","th":"แพ็กเกจ Day-to-day Pulse","pl":"Plany Day-to-day Pulse","de":"Day-to-day Pulse Pläne","es":"Planes Day-to-day Pulse","fr":"Plans Day-to-day Pulse","it":"Piani Day-to-day Pulse","pt":"Planos Day-to-day Pulse","ar":"خطط Day-to-day Pulse","fa":"طرح‌های Day-to-day Pulse","hi":"Day-to-day Pulse प्लान","ja":"Day-to-day Pulse プラン","ko":"Day-to-day Pulse 플랜","fil":"Mga plan na Day-to-day Pulse","ka":"Day-to-day Pulse გეგმები","am":"የDay-to-day Pulse ዕቅዶች"})[L] || 'Day-to-day Pulse plans'; /* 14.12.2026: no «New Year» wording — the plans are called Day-to-day Pulse */ var O = {"en":{"q1":"What are the Day-to-day Pulse plans?","a1":"Six plans: VACUUM, SKYLINE, IMMORTAL, RADIANCE, AURORA and ETERNITY. Accruals are made every day, 7 days a week, including weekends. You can open them in your account: «Invest» → «Day-to-day Pulse».","q2":"What are the terms of the Day-to-day Pulse plans?","q3":"When can I withdraw funds from the Day-to-day Pulse plans?","q4":"Calculation example for a Day-to-day Pulse plan","q5":"When is the first accrual on a Day-to-day Pulse plan?","fix":"Accruals are made every 24 hours. Medium, Pulse+ and Pulse Pro plans accrue on working days only (Mon–Fri); the Day-to-day Pulse plans accrue every day, including weekends."},"ru":{"q1":"Что такое планы Day-to-day Pulse?","a1":"Это 6 тарифов: VACUUM, SKYLINE, IMMORTAL, RADIANCE, AURORA и ETERNITY. Начисления по ним идут каждый день, 7 дней в неделю, включая выходные. Открыть их можно в кабинете: «Инвестировать» → «Day-to-day Pulse».","q2":"Какие условия у планов Day-to-day Pulse?","q3":"Когда можно выводить средства по планам Day-to-day Pulse?","q4":"Пример расчёта по плану Day-to-day Pulse","q5":"Когда первое начисление по плану Day-to-day Pulse?","fix":"Начисления происходят каждые 24 часа. По тарифам Medium, Pulse+ и Pulse Pro — только в рабочие дни (пн–пт), по планам Day-to-day Pulse — каждый день, включая выходные."},"vi":{"q1":"Các gói Day-to-day Pulse là gì?","a1":"Sáu gói: VACUUM, SKYLINE, IMMORTAL, RADIANCE, AURORA và ETERNITY. Lợi nhuận được cộng mỗi ngày, 7 ngày trong tuần, kể cả cuối tuần. Bạn có thể mở chúng trong tài khoản: «Đầu tư» → «Day-to-day Pulse».","q2":"Điều kiện của các gói Day-to-day Pulse là gì?","q3":"Khi nào có thể rút tiền từ các gói Day-to-day Pulse?","q4":"Ví dụ tính toán cho gói Day-to-day Pulse","q5":"Khi nào có lần cộng lợi nhuận đầu tiên của gói Day-to-day Pulse?","fix":"Lợi nhuận được cộng mỗi 24 giờ. Các gói Medium, Pulse+ và Pulse Pro chỉ cộng vào ngày làm việc (T2–T6); các gói Day-to-day Pulse cộng mỗi ngày, kể cả cuối tuần."},"ms":{"q1":"Apakah pelan Day-to-day Pulse?","a1":"Enam pelan: VACUUM, SKYLINE, IMMORTAL, RADIANCE, AURORA dan ETERNITY. Pengkreditan dibuat setiap hari, 7 hari seminggu, termasuk hujung minggu. Anda boleh membukanya dalam akaun: «Melabur» → «Day-to-day Pulse».","q2":"Apakah syarat pelan Day-to-day Pulse?","q3":"Bilakah saya boleh mengeluarkan dana daripada pelan Day-to-day Pulse?","q4":"Contoh pengiraan pelan Day-to-day Pulse","q5":"Bilakah pengkreditan pertama pelan Day-to-day Pulse?","fix":"Pengkreditan dibuat setiap 24 jam. Pelan Medium, Pulse+ dan Pulse Pro hanya pada hari bekerja (Isn–Jum); pelan Day-to-day Pulse setiap hari, termasuk hujung minggu."},"th":{"q1":"แพ็กเกจ Day-to-day Pulse คืออะไร?","a1":"แพ็กเกจ 6 แบบ: VACUUM, SKYLINE, IMMORTAL, RADIANCE, AURORA และ ETERNITY มีการคิดผลตอบแทนทุกวัน 7 วันต่อสัปดาห์ รวมวันหยุดสุดสัปดาห์ เปิดได้ในบัญชีของคุณ: «ลงทุน» → «Day-to-day Pulse»","q2":"เงื่อนไขของแพ็กเกจ Day-to-day Pulse มีอะไรบ้าง?","q3":"ถอนเงินจากแพ็กเกจ Day-to-day Pulse ได้เมื่อใด?","q4":"ตัวอย่างการคำนวณแพ็กเกจ Day-to-day Pulse","q5":"การคิดผลตอบแทนครั้งแรกของแพ็กเกจ Day-to-day Pulse เมื่อใด?","fix":"มีการคิดผลตอบแทนทุก 24 ชั่วโมง แพ็กเกจ Medium, Pulse+ และ Pulse Pro คิดเฉพาะวันทำการ (จ.–ศ.) แพ็กเกจ Day-to-day Pulse คิดทุกวัน รวมวันหยุดสุดสัปดาห์"},"pl":{"q1":"Czym są plany Day-to-day Pulse?","a1":"To sześć planów: VACUUM, SKYLINE, IMMORTAL, RADIANCE, AURORA i ETERNITY. Naliczenia odbywają się codziennie, 7 dni w tygodniu, także w weekendy. Można je otworzyć w panelu: «Inwestuj» → «Day-to-day Pulse».","q2":"Jakie są warunki planów Day-to-day Pulse?","q3":"Kiedy można wypłacić środki z planów Day-to-day Pulse?","q4":"Przykład obliczenia dla planu Day-to-day Pulse","q5":"Kiedy jest pierwsze naliczenie w planie Day-to-day Pulse?","fix":"Naliczenia odbywają się co 24 godziny. Plany Medium, Pulse+ i Pulse Pro — tylko w dni robocze (pon–pt), plany Day-to-day Pulse — codziennie, także w weekendy."},"de":{"q1":"Was sind die Day-to-day Pulse Pläne?","a1":"Sechs Pläne: VACUUM, SKYLINE, IMMORTAL, RADIANCE, AURORA und ETERNITY. Die Gutschriften erfolgen jeden Tag, 7 Tage die Woche, auch am Wochenende. Sie können sie im Konto eröffnen: «Investieren» → «Day-to-day Pulse».","q2":"Welche Bedingungen haben die Day-to-day Pulse Pläne?","q3":"Wann kann ich Mittel aus den Day-to-day Pulse Plänen auszahlen?","q4":"Rechenbeispiel für einen Day-to-day Pulse Plan","q5":"Wann erfolgt die erste Gutschrift bei einem Day-to-day Pulse Plan?","fix":"Die Gutschriften erfolgen alle 24 Stunden. Die Pläne Medium, Pulse+ und Pulse Pro nur an Werktagen (Mo–Fr), die Day-to-day Pulse Pläne jeden Tag, auch am Wochenende."},"es":{"q1":"¿Qué son los planes Day-to-day Pulse?","a1":"Son seis planes: VACUUM, SKYLINE, IMMORTAL, RADIANCE, AURORA y ETERNITY. Los abonos se realizan todos los días, 7 días a la semana, incluidos los fines de semana. Puede abrirlos en su cuenta: «Invertir» → «Day-to-day Pulse».","q2":"¿Cuáles son las condiciones de los planes Day-to-day Pulse?","q3":"¿Cuándo puedo retirar fondos de los planes Day-to-day Pulse?","q4":"Ejemplo de cálculo de un plan Day-to-day Pulse","q5":"¿Cuándo es el primer abono de un plan Day-to-day Pulse?","fix":"Los abonos se realizan cada 24 horas. Los planes Medium, Pulse+ y Pulse Pro solo en días hábiles (lun–vie); los planes Day-to-day Pulse todos los días, incluidos los fines de semana."},"fr":{"q1":"Que sont les plans Day-to-day Pulse ?","a1":"Six plans : VACUUM, SKYLINE, IMMORTAL, RADIANCE, AURORA et ETERNITY. Les crédits sont versés chaque jour, 7 jours sur 7, week-ends compris. Vous pouvez les ouvrir dans votre compte : «Investir» → «Day-to-day Pulse».","q2":"Quelles sont les conditions des plans Day-to-day Pulse ?","q3":"Quand puis-je retirer les fonds des plans Day-to-day Pulse ?","q4":"Exemple de calcul pour un plan Day-to-day Pulse","q5":"Quand a lieu le premier crédit d'un plan Day-to-day Pulse ?","fix":"Les crédits sont versés toutes les 24 heures. Plans Medium, Pulse+ et Pulse Pro : uniquement les jours ouvrables (lun–ven) ; plans Day-to-day Pulse : chaque jour, week-ends compris."},"it":{"q1":"Cosa sono i piani Day-to-day Pulse?","a1":"Sei piani: VACUUM, SKYLINE, IMMORTAL, RADIANCE, AURORA ed ETERNITY. Gli accrediti avvengono ogni giorno, 7 giorni su 7, compresi i fine settimana. Puoi aprirli nel tuo account: «Investire» → «Day-to-day Pulse».","q2":"Quali sono le condizioni dei piani Day-to-day Pulse?","q3":"Quando posso prelevare i fondi dai piani Day-to-day Pulse?","q4":"Esempio di calcolo per un piano Day-to-day Pulse","q5":"Quando avviene il primo accredito di un piano Day-to-day Pulse?","fix":"Gli accrediti avvengono ogni 24 ore. Piani Medium, Pulse+ e Pulse Pro: solo nei giorni lavorativi (lun–ven); piani Day-to-day Pulse: ogni giorno, compresi i fine settimana."},"pt":{"q1":"O que são os planos Day-to-day Pulse?","a1":"Seis planos: VACUUM, SKYLINE, IMMORTAL, RADIANCE, AURORA e ETERNITY. Os créditos são feitos todos os dias, 7 dias por semana, incluindo fins de semana. Você pode abri-los na sua conta: «Investir» → «Day-to-day Pulse».","q2":"Quais são as condições dos planos Day-to-day Pulse?","q3":"Quando posso sacar os fundos dos planos Day-to-day Pulse?","q4":"Exemplo de cálculo de um plano Day-to-day Pulse","q5":"Quando é o primeiro crédito de um plano Day-to-day Pulse?","fix":"Os créditos são feitos a cada 24 horas. Planos Medium, Pulse+ e Pulse Pro: apenas em dias úteis (seg–sex); planos Day-to-day Pulse: todos os dias, incluindo fins de semana."},"ar":{"q1":"ما هي خطط Day-to-day Pulse؟","a1":"ست خطط: VACUUM وSKYLINE وIMMORTAL وRADIANCE وAURORA وETERNITY. تتم الإضافات كل يوم، 7 أيام في الأسبوع، بما في ذلك عطلة نهاية الأسبوع. يمكنك فتحها من حسابك: «استثمر» ← «Day-to-day Pulse».","q2":"ما شروط خطط Day-to-day Pulse؟","q3":"متى يمكنني سحب الأموال من خطط Day-to-day Pulse؟","q4":"مثال على حساب خطة Day-to-day Pulse","q5":"متى تتم أول إضافة في خطة Day-to-day Pulse؟","fix":"تتم الإضافات كل 24 ساعة. خطط Medium وPulse+ وPulse Pro في أيام العمل فقط (الاثنين–الجمعة)، وخطط Day-to-day Pulse كل يوم بما في ذلك عطلة نهاية الأسبوع."},"fa":{"q1":"طرح‌های Day-to-day Pulse چیست؟","a1":"شش طرح: VACUUM، SKYLINE، IMMORTAL، RADIANCE، AURORA و ETERNITY. واریز سود هر روز، ۷ روز هفته و حتی در تعطیلات آخر هفته انجام می‌شود. می‌توانید آن‌ها را در حساب خود باز کنید: «سرمایه‌گذاری» ← «Day-to-day Pulse».","q2":"شرایط طرح‌های Day-to-day Pulse چیست؟","q3":"چه زمانی می‌توانم وجوه طرح‌های Day-to-day Pulse را برداشت کنم؟","q4":"نمونه محاسبه برای طرح Day-to-day Pulse","q5":"نخستین واریز سود در طرح Day-to-day Pulse چه زمانی است؟","fix":"واریز سود هر ۲۴ ساعت انجام می‌شود. طرح‌های Medium، Pulse+ و Pulse Pro فقط در روزهای کاری (دوشنبه تا جمعه) و طرح‌های Day-to-day Pulse هر روز، حتی در تعطیلات آخر هفته."},"hi":{"q1":"Day-to-day Pulse प्लान क्या हैं?","a1":"छह प्लान: VACUUM, SKYLINE, IMMORTAL, RADIANCE, AURORA और ETERNITY। इनमें हर दिन, सप्ताह के 7 दिन, सप्ताहांत सहित, लाभ जमा होता है। आप इन्हें अपने अकाउंट में खोल सकते हैं: «निवेश करें» → «Day-to-day Pulse»।","q2":"Day-to-day Pulse प्लान की शर्तें क्या हैं?","q3":"Day-to-day Pulse प्लान से पैसे कब निकाल सकते हैं?","q4":"Day-to-day Pulse प्लान का गणना उदाहरण","q5":"Day-to-day Pulse प्लान में पहला लाभ कब जमा होता है?","fix":"हर 24 घंटे में लाभ जमा होता है। Medium, Pulse+ और Pulse Pro प्लान में केवल कार्य दिवसों (सोम–शुक्र) में, Day-to-day Pulse प्लान में हर दिन, सप्ताहांत सहित।"},"ja":{"q1":"Day-to-day Pulseプランとは何ですか？","a1":"VACUUM、SKYLINE、IMMORTAL、RADIANCE、AURORA、ETERNITYの6つのプランです。週末を含め、週7日毎日配当が付与されます。アカウントの「投資」→「Day-to-day Pulse」から開設できます。","q2":"Day-to-day Pulseプランの条件は？","q3":"Day-to-day Pulseプランの資金はいつ出金できますか？","q4":"Day-to-day Pulseプランの計算例","q5":"Day-to-day Pulseプランの最初の配当はいつですか？","fix":"配当は24時間ごとに付与されます。Medium、Pulse+、Pulse Proプランは営業日（月〜金）のみ、Day-to-day Pulseプランは週末を含め毎日付与されます。"},"ko":{"q1":"Day-to-day Pulse 플랜이란 무엇인가요?","a1":"VACUUM, SKYLINE, IMMORTAL, RADIANCE, AURORA, ETERNITY의 6가지 플랜입니다. 주말을 포함해 주 7일 매일 수익이 지급됩니다. 계정의 «투자» → «Day-to-day Pulse»에서 개설할 수 있습니다.","q2":"Day-to-day Pulse 플랜의 조건은 무엇인가요?","q3":"Day-to-day Pulse 플랜의 자금은 언제 출금할 수 있나요?","q4":"Day-to-day Pulse 플랜 계산 예시","q5":"Day-to-day Pulse 플랜의 첫 수익은 언제 지급되나요?","fix":"수익은 24시간마다 지급됩니다. Medium, Pulse+, Pulse Pro 플랜은 영업일(월–금)에만, Day-to-day Pulse 플랜은 주말을 포함해 매일 지급됩니다."},"fil":{"q1":"Ano ang mga Day-to-day Pulse plan?","a1":"Anim na plan: VACUUM, SKYLINE, IMMORTAL, RADIANCE, AURORA at ETERNITY. May accrual araw-araw, 7 araw sa isang linggo, kasama ang weekend. Mabubuksan ang mga ito sa iyong account: «Mamuhunan» → «Day-to-day Pulse».","q2":"Ano ang mga kondisyon ng mga Day-to-day Pulse plan?","q3":"Kailan maaaring mag-withdraw mula sa mga Day-to-day Pulse plan?","q4":"Halimbawa ng kalkulasyon ng Day-to-day Pulse plan","q5":"Kailan ang unang accrual sa Day-to-day Pulse plan?","fix":"May accrual tuwing 24 oras. Ang mga plan na Medium, Pulse+ at Pulse Pro ay sa mga araw ng trabaho lamang (Lun–Biy); ang mga Day-to-day Pulse plan ay araw-araw, kasama ang weekend."},"ka":{"q1":"რა არის Day-to-day Pulse გეგმები?","a1":"ექვსი გეგმა: VACUUM, SKYLINE, IMMORTAL, RADIANCE, AURORA და ETERNITY. დარიცხვა ხდება ყოველდღე, კვირაში 7 დღე, შაბათ-კვირის ჩათვლით. მათი გახსნა შეგიძლიათ კაბინეტში: «ინვესტირება» → «Day-to-day Pulse».","q2":"რა პირობები აქვს Day-to-day Pulse გეგმებს?","q3":"როდის შემიძლია თანხის გატანა Day-to-day Pulse გეგმებიდან?","q4":"Day-to-day Pulse გეგმის გაანგარიშების მაგალითი","q5":"როდის ხდება პირველი დარიცხვა Day-to-day Pulse გეგმაზე?","fix":"დარიცხვა ხდება ყოველ 24 საათში. Medium, Pulse+ და Pulse Pro გეგმებზე — მხოლოდ სამუშაო დღეებში (ორშ–პარ), Day-to-day Pulse გეგმებზე — ყოველდღე, შაბათ-კვირის ჩათვლით."},"am":{"q1":"የDay-to-day Pulse ዕቅዶች ምንድን ናቸው?","a1":"ስድስት ዕቅዶች፦ VACUUM፣ SKYLINE፣ IMMORTAL፣ RADIANCE፣ AURORA እና ETERNITY። ትርፍ በየቀኑ፣ በሳምንት 7 ቀናት፣ ቅዳሜና እሁድን ጨምሮ ይታከላል። በመለያዎ ውስጥ መክፈት ይችላሉ፦ «ኢንቨስት» → «Day-to-day Pulse»።","q2":"የDay-to-day Pulse ዕቅዶች ሁኔታዎች ምንድን ናቸው?","q3":"ከDay-to-day Pulse ዕቅዶች ገንዘብ መቼ ማውጣት እችላለሁ?","q4":"የDay-to-day Pulse ዕቅድ ስሌት ምሳሌ","q5":"በDay-to-day Pulse ዕቅድ የመጀመሪያው ትርፍ መቼ ይታከላል?","fix":"ትርፍ በየ24 ሰዓቱ ይታከላል። Medium፣ Pulse+ እና Pulse Pro ዕቅዶች በሥራ ቀናት ብቻ (ሰኞ–ዓርብ)፣ የDay-to-day Pulse ዕቅዶች ቅዳሜና እሁድን ጨምሮ በየቀኑ።"}}; var OL = O[D[L] ? L : 'en']; if (OL) for (var ok in OL) t[ok] = OL[ok]; /* the tab carries the plans tab's name */
    /* «Investing» → «How often are accruals made?»: the answer with «24» in the third item */
    try { var inv = document.querySelectorAll('#faq-investing .faqList > .faqItem'), it3 = inv[2], tc3 = it3 && it3.querySelector('.textContainer'); if (tc3 && /24/.test(tc3.textContent)) { tc3.innerHTML = ''; var p3 = document.createElement('p'); p3.textContent = t.fix; tc3.appendChild(p3); } } catch (e) {}
    /* the tab */
    var li = document.createElement('li'), a = document.createElement('a'); a.href = '#faq-newyear'; a.textContent = t.tab; li.appendChild(a);
    var dc = document.createElement('span'); dc.className = 'decor icon-decor-link'; li.appendChild(dc); tabs.appendChild(li);
    var pane = document.createElement('div'); pane.className = 'tabContent'; pane.id = 'faq-newyear';
    pane.innerHTML = '<div class="tabInner"><h2 class="sectionTitle"></h2><div class="faqList"></div></div>';
    pane.querySelector('.sectionTitle').textContent = t.tab;
    var list = pane.querySelector('.faqList');
    var add = function (q, ps) {
      var item = document.createElement('div'); item.className = 'faqItem accordItem phx-faq-ny';
      item.innerHTML = '<div class="accordTitle faqTitle"><span class="cardCaption"></span></div><div class="accordContent faqContent"><div class="textContainer"></div></div>';
      item.querySelector('.cardCaption').textContent = q;
      var tc = item.querySelector('.textContainer'); ps.forEach(function (s) { var p = document.createElement('p'); p.textContent = s; tc.appendChild(p); });
      list.appendChild(item);
    };
    add(t.q1, [t.a1]);
    add(t.q2, P.map(function (p) { return p[0] + ' — ' + p[1] + '% ' + t.pd + ', ' + p[2] + ' ' + t.dy + ', ' + t.rng.replace('{a}', p[3]).replace('{b}', p[4]) + '.'; }));
    add(t.q3, [t.a3]); add(t.q4, [t.a4]); add(t.q5, [t.a5]); add(t.q6, [t.a6]);
    box.appendChild(pane);
    /* switching: the site's own tab script knows only its tabs */
    a.addEventListener('click', function (e) {
      e.preventDefault(); if (a.classList.contains('active')) return;
      [].forEach.call(tabs.querySelectorAll('a.active'), function (o) { o.classList.remove('active'); });
      [].forEach.call(box.querySelectorAll('.tabContent.active'), function (o) { o.classList.remove('active'); });
      a.classList.add('active'); pane.classList.add('opening'); setTimeout(function () { pane.classList.add('active'); pane.classList.remove('opening'); }, 50);
    });
    [].forEach.call(tabs.querySelectorAll('a'), function (o) { if (o !== a) o.addEventListener('click', function () { a.classList.remove('active'); pane.classList.remove('active'); }); });
    /* accordion for our items */
    /* the state before the click (the site's own accordion may already have toggled it when our click handler runs) */
    list.addEventListener('pointerdown', function (e) { var at = e.target.closest && e.target.closest('.accordTitle'); if (at) at.parentNode.__phxWas = at.parentNode.classList.contains('active'); }, true);
    /* 14.12.2026: another FAQ script also toggles accordion items on click — ours toggles only if nothing else did */
    list.addEventListener('click', function (e) {
      var at = e.target.closest && e.target.closest('.accordTitle'); if (!at) return; e.preventDefault(); e.stopPropagation();
      var it = at.parentNode, ac = it.querySelector('.accordContent'), was = it.__phxWas != null ? it.__phxWas : it.classList.contains('active'); it.__phxWas = null;
      setTimeout(function () { if (it.classList.contains('active') !== was) { ac.style.maxHeight = it.classList.contains('active') ? ac.scrollHeight + 'px' : ''; return; } var on = !was; it.classList.toggle('active', on); at.classList.toggle('active', on); ac.classList.toggle('active', on); ac.style.maxHeight = on ? ac.scrollHeight + 'px' : ''; }, 30);
    });
    if (location.hash === '#faq-newyear') setTimeout(function () { a.click(); }, 300);
  };
  run();
} catch (e) {} })();

/* 14.12.2026: New Year festive look for the LIGHT (day) theme only — garland, snowfall with an on/off switch, snow caps, New Year hero picture, countdown (phx-ny-theme.js) */
;(function () { try { if (window.__phxNyLoad) return; window.__phxNyLoad = 1; var s = document.createElement('script'); s.src = 'https://vpozhar556-star.github.io/phoinexes-widget/phx-ny-theme.js?v=' + Math.floor(Date.now() / 6e5); (document.head || document.documentElement).appendChild(s); } catch (e) {} })();

/* PHX-MAILBLOCK 14.12.2026: registration form — e-mails on blocked domains (euploading.com) are refused before sending, with a message under the field */
;(function () { try {
  if (window.__phxMailBlock) return; window.__phxMailBlock = 1;
  var BAD = ['euploading.com', 'mailvh.com', 'nip.io', 'guerrillamailblock.com', 'guerrillamail.com', 'guerrillamail.net', 'guerrillamail.org', 'guerrillamail.biz', 'guerrillamail.de', 'guerrillamail.info', 'sharklasers.com', 'grr.la', 'pokemail.net', 'spam4.me', 'maildrop.cc', 'olipii.com', 'ripelane.com', 'ooynib.com', 'tanpony.com', 'example.com', 'example.net', 'example.org']; /* 29.12.2026: + example.com/net/org (test addresses); 15.12.2026: + mailvh.com, *.nip.io; 18.12.2026: + Guerrilla Mail family; 26.12.2026: + maildrop/olipii/ripelane/ooynib/tanpony and the public disposable-email list (~12 700 domains, loaded only on the signup form) */
  var OK = ['gmail.com', 'googlemail.com', 'yahoo.com', 'outlook.com', 'hotmail.com', 'live.com', 'icloud.com', 'me.com', 'mail.ru', 'yandex.ru', 'ya.ru', 'bk.ru', 'inbox.ru', 'list.ru', 'rambler.ru', 'ukr.net', 'i.ua', 'proton.me', 'protonmail.com', 'gmx.com', 'gmx.de', 'aol.com', 'zoho.com', 'yandex.com', 'mail.com', 'web.de', 'qq.com'];
  var EXT = null, extLd = 0;
  var RU = /^ru/i.test(document.documentElement.lang || '');
  var MSG = RU ? 'Эта почта не принимается, используйте другую' : 'This e-mail is not accepted, please use another one';
  var bad = function (v) {
    var m = String(v || '').trim().toLowerCase().match(/@([^@\s]+)$/); if (!m) return false;
    var d = m[1].replace(/\.+$/, '');
    if (OK.indexOf(d) >= 0) return false;
    if (BAD.some(function (b) { return d === b || d.slice(-(b.length + 1)) === '.' + b; })) return true;
    if (EXT) { var pp = d.split('.'); for (var k = 0; k < pp.length - 1; k++) if (EXT[pp.slice(k).join('.')]) return true; }
    return false;
  };
  var field = function () { return document.querySelector('input[name="SignupForm[email]"]'); };
  var loadExt = function () { if (extLd) return; extLd = 1; try { fetch('https://cdn.jsdelivr.net/gh/disposable-email-domains/disposable-email-domains@main/disposable_email_blocklist.conf').then(function (r) { return r.ok ? r.text() : ''; }).then(function (t) { if (!t) return; var o = {}; t.split(/\r?\n/).forEach(function (x) { x = x.trim().toLowerCase(); if (x && x.charAt(0) !== '#') o[x] = 1; }); OK.forEach(function (x) { delete o[x]; }); EXT = o; try { var f = field(); if (f && f.value) check(); } catch (e) {} }).catch(function () {}); } catch (e) {} };
  var tryExt = function () { if (field()) loadExt(); }; setTimeout(tryExt, 800); setTimeout(tryExt, 3000);
  document.addEventListener('focusin', function (e) { if (e.target === field()) loadExt(); }, true);
  var show = function (on) {
    var f = field(); if (!f) return;
    var p = f.parentNode, box = p.querySelector('.error-form'), mine = p.querySelector('.phx-mb');
    if (on) {
      if (!mine) { mine = document.createElement('div'); mine.className = 'phx-mb'; mine.style.cssText = 'color:#ff4d4f;font-size:13px;margin-top:6px;line-height:1.35'; p.appendChild(mine); }
      mine.textContent = MSG; f.style.borderColor = '#ff4d4f'; if (box) box.style.display = 'none';
    } else {
      if (mine) mine.parentNode.removeChild(mine); f.style.borderColor = ''; if (box) box.style.display = '';
    }
  };
  var check = function () { var f = field(); if (!f) return false; var b = bad(f.value); show(b); return b; };
  var stop = function (e) { e.preventDefault(); e.stopImmediatePropagation(); try { field().focus(); } catch (x) {} };
  document.addEventListener('submit', function (e) { var f = field(); if (f && e.target && e.target.contains && e.target.contains(f) && check()) stop(e); }, true);
  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest && e.target.closest('button[type="submit"],input[type="submit"]'); var f = field();
    if (b && f && b.form && b.form.contains(f) && check()) stop(e);
  }, true);
  ['input', 'change', 'blur'].forEach(function (ev) { document.addEventListener(ev, function (e) { if (e.target === field()) setTimeout(check, 60); }, true); });
  if (window.jQuery) window.jQuery(function ($) { $(document).on('beforeSubmit', '#as-login-form', function () { return !check(); }); });
} catch (e) {} })();

/* PHX-PDF23 15.12.2026 (live, released from test; tab named «Day-to-day Pulse», blue list): «Презентация новогодних планов» — a second tab next to «PHOINEXES PDF» in the header PDF chooser and in the PDF block (20 languages, files in pdf23/). The old 19-language presentation stays as it was. */
;(function () {
  if (window.__phxPdf23) return; window.__phxPdf23 = 1;
  var B = 'https://vpozhar556-star.github.io/phoinexes-widget/pdf23/PHOINEXES_23_Presentation_';
  /* 15.12: 10 of the files were uploaded to the repo root instead of pdf23/ */
  var U = function (c) { return (/^(AM|AR|DE|EN|ES|FA|FIL|FR|HI|IT)$/.test(c) ? B.replace('pdf23/', '') : B) + c + '.pdf'; };
  var L2 = [['EN', 'English', '3.3'], ['RU', 'Русский', '3.3'], ['DE', 'Deutsch', '3.3'], ['ES', 'Español', '3.3'], ['FR', 'Français', '3.3'], ['IT', 'Italiano', '3.3'],
    ['PT', 'Português', '3.3'], ['PL', 'Polski', '3.3'], ['AR', 'العربية', '3.4'], ['FA', 'فارسی', '3.4'], ['HI', 'हिन्दी', '3.4'], ['JA', '日本語', '3.4'],
    ['KO', '한국어', '3.4'], ['TH', 'ไทย', '3.4'], ['VI', 'Tiếng Việt', '3.3'], ['MY', 'Bahasa Melayu', '3.3'], ['FIL', 'Filipino', '3.3'], ['KA', 'ქართული', '3.4'],
    ['AM', 'አማርኛ', '3.4'], ['MN', 'Монгол', '3.3']];
  var NY = { en: 'New Year plans', ru: 'Новогодние планы', de: 'Neujahrspläne', es: 'Planes de Año Nuevo', fr: 'Plans du Nouvel An', it: 'Piani di Capodanno',
    pt: 'Planos de Ano Novo', pl: 'Plany noworoczne', ar: 'خطط رأس السنة', fa: 'طرح‌های سال نو', hi: 'नववर्ष योजनाएँ', ja: '新年プラン', ko: '신년 플랜',
    th: 'แผนปีใหม่', vi: 'Gói Năm Mới', ms: 'Pelan Tahun Baru', fil: 'Mga plano sa Bagong Taon', ka: 'საახალწლო გეგმები', am: 'የአዲስ ዓመት እቅዶች', mn: 'Шинэ жилийн төлөвлөгөө' };
  var lang = (document.documentElement.lang || 'en').slice(0, 2).toLowerCase();
  var N = 'Day-to-day Pulse';
  var isCur = function (c) { var k = c.slice(0, 2).toLowerCase(); return k === lang || (lang === 'ms' && c === 'MY'); };
  L2.sort(function (a, b) { return isCur(b[0]) - isCur(a[0]); });
  var MNF = '<svg viewBox="0 0 30 20" width="30" height="20"><rect width="30" height="20" fill="#C4272F"/><rect x="10" width="10" height="20" fill="#015197"/><circle cx="5" cy="7" r="1.6" fill="#F9CF02"/><rect x="3.4" y="9.4" width="3.2" height="6" fill="#F9CF02"/></svg>';
  var flagOf = function (c) {
    if (c === 'MN') return MNF;
    var alias = c === 'PT' ? 'PT-BR' : c === 'MY' ? 'MS' : c, out = '';
    [].some.call(document.querySelectorAll('a.phx-pdl'), function (a) { var b = a.querySelector('b'); if (b && b.textContent.trim() === alias) { var s = a.querySelector('s.fl'); out = s ? s.innerHTML : ''; return true; } });
    return out;
  };
  var ico = function () { var i = document.querySelector('a.phx-pdl > i'); return i ? i.outerHTML : ''; };
  var list2 = function () {
    return '<div class="g phx-g2">' + L2.map(function (p) {
      var n = 'PHOINEXES_Day-to-day_Pulse_' + p[0] + '.pdf';
      return '<a class="phx-pdl' + (isCur(p[0]) ? ' cur' : '') + '" href="' + U(p[0]) + '" download="' + n + '" target="_blank" rel="noopener" data-n="' + n + '"><s class="fl">' + flagOf(p[0]) + '</s><span>' + p[1] + '<b>' + p[0] + '</b></span><em>' + p[2] + ' MB</em>' + ico() + '</a>';
    }).join('') + '</div>';
  };
  var st = document.createElement('style');
  st.textContent = '.phx-pt2{flex:1;display:flex;gap:6px;min-width:0}' +
    '.phx-pt2 button{flex:1 1 0;min-width:0;height:30px;padding:0 8px;border-radius:8px;border:1px solid rgba(253,75,3,.35);background:transparent;color:#aaa;font:10.5px/1 "Nasalization Rg",Arial,sans-serif;letter-spacing:1.5px;text-transform:uppercase;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.phx-pt2 button.on{background:linear-gradient(180deg,#ff6a1a,#d93d00);border-color:#ff8a4a;color:#fff}' +
    '.phx-pt2 button:not(.on):hover{color:#fff;border-color:#FD4B03}' +
    '.phx-pdfc .phx-pt2{margin:10px 0 10px}' +
    '.phx-pdfc.vt .phx-pt2{flex-direction:column;gap:5px}.phx-pdfc.vt .phx-pt2 button{flex:none;height:28px;font-size:10px;letter-spacing:1px}' +
    '.phx-p2h{display:none!important}' +
    /* PHX-PDF23-BLUE: Day-to-day Pulse tab in blue so the two lists look different */
    '.phx-pt2 button[data-k="2"]{border-color:rgba(63,196,255,.4)}' +
    '.phx-pt2 button[data-k="2"].on{background:linear-gradient(180deg,#2bb5ff,#0a64c8);border-color:#7fd8ff;color:#fff}' +
    '.phx-pt2 button[data-k="2"]:not(.on):hover{border-color:#3fc4ff}' +
    '.g.phx-g2{background:linear-gradient(180deg,rgba(20,120,230,.16),rgba(10,60,150,.08));border-radius:10px;padding:6px}' +
    '.g.phx-g2 a.phx-pdl{background:rgba(25,130,255,.10)!important;border-color:rgba(63,196,255,.30)!important}' +
    '.g.phx-g2 a.phx-pdl:hover,.g.phx-g2 a.phx-pdl.cur{border-color:#3fc4ff!important;background:rgba(25,130,255,.18)!important}' +
    '.g.phx-g2 a.phx-pdl b,.g.phx-g2 a.phx-pdl>i{color:#3fc4ff!important}' +
    '.g.phx-g2 a.phx-pdl>i svg{stroke:#3fc4ff!important}';
  (document.head || document.documentElement).appendChild(st);
  var tabs = function (on) {
    var t = document.createElement('div'); t.className = 'phx-pt2';
    t.innerHTML = '<button type="button" data-k="1">PHOINEXES PDF</button><button type="button" data-k="2" class="on">' + N + '</button>';
    t.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; e.preventDefault(); e.stopPropagation(); on(b.getAttribute('data-k')); [].forEach.call(t.children, function (x) { x.classList.toggle('on', x === b); }); });
    on('2'); /* 15.12: Day-to-day Pulse opens first */
    return t;
  };
  var setMenu = function () {
    var m = document.querySelector('.phx-pdfm'); if (!m || m.__p2) return !!m;
    var t = m.querySelector('.t'), g1 = m.querySelector('.g'); if (!t || !g1 || !document.querySelector('a.phx-pdl')) return false;
    m.__p2 = 1;
    [].slice.call(t.childNodes).forEach(function (n) { if (!(n.nodeType === 1 && n.tagName === 'I')) t.removeChild(n); });
    var w = document.createElement('div'); w.innerHTML = list2(); var g2 = w.firstChild; g2.classList.add('phx-p2h'); g1.parentNode.insertBefore(g2, g1.nextSibling);
    t.insertBefore(tabs(function (k) { g1.classList.toggle('phx-p2h', k === '2'); g2.classList.toggle('phx-p2h', k !== '2'); }), t.firstChild);
    return true;
  };
  var setSec = function () {
    var s = document.querySelector('section.phx-pdfc'); if (!s || s.__p2) return !!s;
    var g1 = s.querySelector('.g'); if (!g1) return false;
    s.__p2 = 1;
    var w = document.createElement('div'); w.innerHTML = list2(); var g2 = w.firstChild; g2.classList.add('phx-p2h');
    var mb = g1.querySelector('.more');
    if (mb) { var m2 = document.createElement('button'); m2.type = 'button'; m2.className = 'more'; m2.textContent = mb.textContent.replace(/19/, '20'); m2.addEventListener('click', function () { mb.click(); m2.textContent = /▴/.test(mb.textContent) ? mb.textContent : mb.textContent.replace(/19/, '20'); }); g2.appendChild(m2); }
    g1.parentNode.insertBefore(g2, g1.nextSibling);
    g1.parentNode.insertBefore(tabs(function (k) { g1.classList.toggle('phx-p2h', k === '2'); g2.classList.toggle('phx-p2h', k !== '2'); }), g1);
    return true;
  };
  var n = 0, run = function () { var a = setMenu(), b = setSec(); if ((a && b) || ++n > 20) return; setTimeout(run, 500); };
  /* live: show the tab only once the PDFs are really in pdf23/ (otherwise downloads would be broken) */
  var ok = false; try { ok = sessionStorage.getItem('phxPdf23Ok') === '1'; } catch (e) {}
  if (ok) run(); else fetch(U('EN'), { method: 'HEAD', cache: 'no-store' }).then(function (r) { if (r.ok) { try { sessionStorage.setItem('phxPdf23Ok', '1'); } catch (e) {} run(); } }).catch(function () {});
})();

/* PHX-PDF-UPD 15.12.2026: orange «UPDATE» badge on the header PDF icon (new Day-to-day Pulse presentation) */
;(function () { try {
  if (window.__phxPdfUpd || document.getElementById('phxPdfUpd')) return; window.__phxPdfUpd = 1;
  var s = document.createElement('style'); s.id = 'phxPdfUpd';
  s.textContent = ".fileLink>a{position:relative}.fileLink>a::after{content:'UPDATE';position:absolute;top:-9px;right:-16px;z-index:3;padding:2px 4px 1px;border-radius:5px;background:linear-gradient(180deg,#ff6a1a,#d93d00);border:1px solid #ffa066;color:#fff;font:700 7.5px/1 Arial,sans-serif;letter-spacing:.6px;pointer-events:none;box-shadow:0 0 8px rgba(253,75,3,.75);animation:phxUpd 1.8s ease-in-out infinite}@keyframes phxUpd{0%,100%{box-shadow:0 0 4px rgba(253,75,3,.5)}50%{box-shadow:0 0 12px rgba(253,75,3,1)}}";
  (document.head || document.documentElement).appendChild(s);
} catch (e) {} })();

/* PHX-7D 16.12.2026: New Year plans (Day-to-day Pulse: VACUUM, SKYLINE, IMMORTAL, RADIANCE, AURORA, ETERNITY) accrue 7 days a week,
   so their calculators show «profit for 7 days» (daily x 7) instead of «5 days». Old plans (and SKYLINE VIP) keep 5 working days. */
;(function () { try {
  if (window.__phx7d) return; window.__phx7d = 1;
  var NEW = /\b(VACUUM|SKYLINE|IMMORTAL|RADIANCE|AURORA|ETERNITY)\b/i, RB = '.resultList, .rs';
  var FIVE = /(^|[^\d.,])5([^\d.,%]|$)/;
  var box = function (r) { var c = r; while (c.parentElement && c.parentElement !== document.body && c.parentElement.querySelectorAll(RB).length === 1) c = c.parentElement; return c; };
  var fmt = function (n) { return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };
  var setVal = function (v) {
    if (v.__p7v === v.textContent) return;
    var w = document.createTreeWalker(v, NodeFilter.SHOW_TEXT, null, false), n;
    while ((n = w.nextNode())) {
      var m = n.nodeValue.match(/\d[\d,]*(\.\d+)?/);
      if (!m) continue;
      var x = parseFloat(m[0].replace(/,/g, '')); if (isNaN(x)) return;
      n.nodeValue = n.nodeValue.replace(m[0], fmt(x * 7 / 5));
      break;
    }
    v.__p7v = v.textContent;
  };
  var fix = function () {
    [].forEach.call(document.querySelectorAll(RB), function (r) {
      var t = box(r).textContent; if (!NEW.test(t) || /SKYLINE\s*VIP/i.test(t)) return;
      [].forEach.call(r.querySelectorAll('span, label, div, p, b, i, em, strong'), function (el) {
        if (el.children.length) return;
        var s = el.textContent;
        if (el.__p7l !== s && /:\s*$/.test(s) && FIVE.test(s) && s.length < 60) { s = s.replace(FIVE, '$17$2'); el.textContent = s; el.__p7l = s; el.__p7 = 1; }
        if (!el.__p7) return;
        var v = el.nextElementSibling || (el.parentElement && el.parentElement.nextElementSibling);
        if (v && /\d/.test(v.textContent)) setVal(v);
      });
    });
  };
  var tm = 0, run = function () { if (tm) return; tm = setTimeout(function () { tm = 0; try { fix(); } catch (e) {} }, 150); };
  var go = function () { run(); try { new MutationObserver(run).observe(document.body, { subtree: true, childList: true, characterData: true }); } catch (e) {} document.addEventListener('input', run, true); document.addEventListener('click', run, true); };
  if (document.body) go(); else document.addEventListener('DOMContentLoaded', go);
} catch (e) {} })();

/* PHX-PULSE7 17.12.2026: entry window — Day-to-day Pulse plans VACUUM, SKYLINE, IMMORTAL, RADIANCE work 7 days a week.
   Black-orange design (approved Higgsfield mock), site font, all site languages. Shown at most twice a day
   (once before and once after 12:00 London time), not on sign-in / sign-up pages. ?phxp7=1 shows it again. */
;(function () { try {
  if (window.__phxP7) return; window.__phxP7 = 1;
  if (/login|signin|signup|register|registration|password|reset|verify/i.test(location.pathname)) return;
  var G = 'https://vpozhar556-star.github.io/phoinexes-widget/';
  var slot = function () {
    var p = {}; try { new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', hour12: false }).formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; }); } catch (e) { var d = new Date(); p = { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate(), hour: d.getUTCHours() }; }
    return p.year + '-' + p.month + '-' + p.day; /* 02.01.2027: once a day (London), was twice */
  };
  var K = 'phxP7seen', s = slot();
  try { if (/[?&]phxp7=1/.test(location.search)) localStorage.removeItem(K); if (localStorage.getItem(K) === s) return; } catch (e) {}
  /* site language: server language, or the Claude translation layer (phxLang) on top of English */
  var lang = (document.documentElement.lang || 'en').slice(0, 2).toLowerCase();
  try { var cl = localStorage.getItem('phxLang'); if (cl && lang === 'en') lang = cl.toLowerCase(); } catch (e) {}
  var TR = {
    en: ['Working 7 days a week', '/day', 'days', 'Invest'],
    ru: ['Работают 7 дней в неделю', '/день', 'дней', 'Инвестировать'],
    vi: ['Hoạt động 7 ngày mỗi tuần', '/ngày', 'ngày', 'Đầu tư'],
    ms: ['Beroperasi 7 hari seminggu', '/hari', 'hari', 'Labur'],
    my: ['Beroperasi 7 hari seminggu', '/hari', 'hari', 'Labur'],
    th: ['ทำงาน 7 วันต่อสัปดาห์', '/วัน', 'วัน', 'ลงทุน'],
    pl: ['Działają 7 dni w tygodniu', '/dzień', 'dni', 'Inwestuj'],
    de: ['Aktiv 7 Tage die Woche', '/Tag', 'Tage', 'Investieren'],
    es: ['Funcionan 7 días a la semana', '/día', 'días', 'Invertir'],
    fr: ['Actifs 7 jours sur 7', '/jour', 'jours', 'Investir'],
    it: ['Attivi 7 giorni su 7', '/giorno', 'giorni', 'Investi'],
    pt: ['Funcionam 7 dias por semana', '/dia', 'dias', 'Investir'],
    ar: ['تعمل 7 أيام في الأسبوع', '/يوم', 'يومًا', 'استثمر'],
    fa: ['۷ روز در هفته فعال', '/روز', 'روز', 'سرمایه‌گذاری'],
    hi: ['सप्ताह में 7 दिन काम करते हैं', '/दिन', 'दिन', 'निवेश करें'],
    ja: ['週7日稼働', '/日', '日間', '投資する'],
    ko: ['주 7일 운영', '/일', '일', '투자하기'],
    fi: ['Gumagana 7 araw sa isang linggo', '/araw', 'araw', 'Mag-invest'],
    fil: ['Gumagana 7 araw sa isang linggo', '/araw', 'araw', 'Mag-invest'],
    ka: ['მუშაობს კვირაში 7 დღე', '/დღე', 'დღე', 'ინვესტირება'],
    am: ['በሳምንት 7 ቀናት ይሰራሉ', '/ቀን', 'ቀናት', 'ኢንቨስት ያድርጉ'],
    mn: ['Долоо хоногийн 7 өдөр ажиллана', '/өдөр', 'өдөр', 'Хөрөнгө оруулах']
  };
  var T = TR[lang] || TR.en, RTL = lang === 'ar' || lang === 'fa';
  var SUB = { en: 'Including all holidays', ru: 'Включая все праздничные дни', vi: 'Kể cả tất cả các ngày lễ', ms: 'Termasuk semua hari cuti umum', my: 'Termasuk semua hari cuti umum', th: 'รวมทุกวันหยุดนักขัตฤกษ์', pl: 'Łącznie ze wszystkimi świętami', de: 'Einschließlich aller Feiertage', es: 'Incluidos todos los días festivos', fr: 'Y compris tous les jours fériés', it: 'Inclusi tutti i giorni festivi', pt: 'Incluindo todos os feriados', ar: 'بما في ذلك جميع أيام العطل', fa: 'شامل همه روزهای تعطیل', hi: 'सभी छुट्टियों सहित', ja: '祝日もすべて含む', ko: '모든 공휴일 포함', fi: 'Kasama ang lahat ng holiday', fil: 'Kasama ang lahat ng holiday', ka: 'ყველა უქმე დღის ჩათვლით', am: 'ሁሉንም በዓላት ጨምሮ', mn: 'Бүх баярын өдрүүдийг оруулаад' };
  var S2 = SUB[lang] || SUB.en;
  var P = [['VACUUM', '1.5%', 25], ['SKYLINE', '2%', 35], ['IMMORTAL', '2.5%', 45], ['RADIANCE', '3.5%', 55]];
  var F = '"Nasalization Rg",Arial,sans-serif', O = '#FD4B03';
  var CAL = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="' + O + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 17.5h.01M12 17.5h.01"/></svg>';
  var css = '#phx-p7{position:fixed;inset:0;z-index:2147483600;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(0,0,0,.75);backdrop-filter:blur(5px);opacity:0;transition:opacity .35s}' +
    '#phx-p7.on{opacity:1}#phx-p7 *{box-sizing:border-box}' +
    '#phx-p7 .bx{position:relative;width:min(620px,100%);max-height:calc(100vh - 32px);overflow:auto;background:#0b0b0b;border:1.5px solid ' + O + ';border-radius:16px;box-shadow:0 0 28px rgba(253,75,3,.55),0 0 80px rgba(253,75,3,.18),0 24px 60px rgba(0,0,0,.7);color:#fff;font-family:' + F + ';transform:translateY(16px) scale(.96);transition:transform .45s cubic-bezier(.2,.8,.2,1)}' +
    '#phx-p7.on .bx{transform:none}' +
    '#phx-p7 .hd{position:relative;height:190px;overflow:hidden;border-bottom:1.5px solid ' + O + ';border-radius:14px 14px 0 0;background:#050505}' +
    '#phx-p7 .ey{position:absolute;top:0;bottom:0;width:52%;overflow:hidden}' +
    '#phx-p7 .ey.l{left:0;-webkit-mask-image:linear-gradient(90deg,#000 55%,transparent);mask-image:linear-gradient(90deg,#000 55%,transparent)}' +
    '#phx-p7 .ey.r{right:0;-webkit-mask-image:linear-gradient(270deg,#000 55%,transparent);mask-image:linear-gradient(270deg,#000 55%,transparent)}' +
    '#phx-p7 .ey img{position:absolute;top:0;height:100%;width:auto;max-width:none;transform:translateX(-78%)}#phx-p7 .ey.l img{left:46%}#phx-p7 .ey.r img{left:54%;transform:translateX(-22%) scaleX(-1)}' +
    '#phx-p7 .hd::after{content:"";position:absolute;inset:0;background:radial-gradient(ellipse at center,rgba(0,0,0,.75) 0,rgba(0,0,0,.35) 26%,transparent 50%)}' +
    '#phx-p7 .lg{position:absolute;z-index:2;left:50%;top:50%;transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;gap:6px}' +
    '#phx-p7 .lg img{height:78px;filter:drop-shadow(0 0 16px rgba(253,75,3,.75))}' +
    '#phx-p7 .lg span{font:15px/1 ' + F + ';letter-spacing:2px;color:' + O + ';text-shadow:0 0 12px rgba(253,75,3,.6)}' +
    '#phx-p7 .x{position:absolute;z-index:3;top:10px;right:12px;width:32px;height:32px;border:0;border-radius:50%;background:rgba(0,0,0,.7);color:#fff;font:22px/32px Arial,sans-serif;cursor:pointer}#phx-p7 .x:hover{background:' + O + ';color:#fff}' +
    '#phx-p7 .bd{padding:20px 22px 22px}' +
    '#phx-p7 h3{margin:0 0 18px;text-align:center;font:24px/1.25 ' + F + ';color:#fff;font-weight:normal}' +
    '#phx-p7 h3{margin-bottom:6px}#phx-p7 .sb{margin:0 0 18px;text-align:center;font:15px/1.3 ' + F + ';color:' + O + ';letter-spacing:.5px}@media(max-width:520px){#phx-p7 .sb{font-size:12.5px;margin-bottom:14px}}' +
    '#phx-p7 .g{display:grid;grid-template-columns:1fr 1fr;gap:14px}' +
    '#phx-p7 .c{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;min-height:86px;padding:14px 10px;border:1.5px solid ' + O + ';border-radius:12px;background:linear-gradient(180deg,#141414,#0a0a0a);box-shadow:0 0 14px rgba(253,75,3,.35),inset 0 0 18px rgba(253,75,3,.08);text-align:center;text-decoration:none;color:#fff;transition:transform .2s,box-shadow .2s}' +
    '#phx-p7 .c:hover{transform:translateY(-2px);box-shadow:0 0 22px rgba(253,75,3,.6),inset 0 0 18px rgba(253,75,3,.12)}' +
    '#phx-p7 .n{font:24px/1 ' + F + ';letter-spacing:1px;color:' + O + '}' +
    '#phx-p7 .m{display:flex;align-items:center;justify-content:center;gap:6px;font:14px/1.2 ' + F + ';color:#e9e9e9}' +
    '#phx-p7 .ft{display:flex;justify-content:center;margin-top:22px}' +
    '#phx-p7 .go{display:inline-block;padding:0 30px;height:46px;border-radius:10px;background:linear-gradient(180deg,#ff7a2e,#e04300);color:#fff;font:15px/46px ' + F + ';letter-spacing:1.5px;text-transform:uppercase;text-decoration:none;box-shadow:0 0 22px rgba(253,75,3,.6);transition:transform .2s,box-shadow .2s}' +
    '#phx-p7 .go:hover{transform:translateY(-1px);box-shadow:0 0 30px rgba(253,75,3,.85)}' +
    '#phx-p7 [dir=rtl] .m{direction:rtl}' +
    '@media(max-width:520px){#phx-p7 .hd{height:130px}#phx-p7 .lg img{height:54px}#phx-p7 .lg span{font-size:12px}#phx-p7 .bd{padding:16px 12px 16px}#phx-p7 h3{font-size:18px;margin-bottom:14px}#phx-p7 .g{gap:10px}#phx-p7 .c{min-height:74px;padding:10px 6px}#phx-p7 .n{font-size:17px}#phx-p7 .m{font-size:11.5px;gap:4px}#phx-p7 .m svg{width:12px;height:12px}#phx-p7 .go{font-size:13px;height:42px;line-height:42px}}';
  var show = function () {
    if (document.getElementById('phx-p7') || window.__phxBlocked) return;
    try { localStorage.setItem(K, s); } catch (e) {}
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var w = document.createElement('div'); w.id = 'phx-p7';
    w.innerHTML = '<div class="bx" role="dialog" aria-modal="true"' + (RTL ? ' dir="rtl"' : '') + '>' +
      '<div class="hd"><div class="ey l"><img alt="" src="' + G + 'plan-aurora.webp"></div><div class="ey r"><img alt="" src="' + G + 'plan-vacuum.webp"></div>' +
      '<div class="lg"><img alt="" src="https://d2ol7oe51mr4n9.cloudfront.net/user_3Ix2XMxLLPn4NjIcpR41SIqQtWk/6d72833f-a1bc-4f1e-9577-3b750dc45860.png"><span>PHOINEXES</span></div>' +
      '<button type="button" class="x" aria-label="Close">×</button></div>' +
      '<div class="bd"><h3>' + T[0] + '</h3><div class="sb">' + S2 + '</div><div class="g">' +
      P.map(function (p) {
        return '<a class="c" href="/invest/"><span class="n">' + p[0] + '</span><span class="m">' + CAL + '<span dir="ltr">' + p[1] + T[1] + ' · ' + p[2] + ' ' + T[2] + '</span></span></a>';
      }).join('') + '</div><div class="ft"><a class="go" href="/invest/">' + T[3] + ' →</a></div></div></div>';
    document.body.appendChild(w);
    var close = function () { w.classList.remove('on'); setTimeout(function () { if (w.parentNode) w.parentNode.removeChild(w); }, 350); };
    w.addEventListener('click', function (e) { if (e.target === w || e.target.closest('.x')) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    requestAnimationFrame(function () { requestAnimationFrame(function () { w.classList.add('on'); }); });
  };
  var start = function () { setTimeout(show, 2500); };
  if (document.readyState === 'complete') start(); else window.addEventListener('load', start);
} catch (e) {} })();

/* PHX-SKYHIDE 17.12.2026: SKYLINE VIP is a background plan — only its owners see it, in «Мои активы».
   Hide it from the public plan slider and the calculator plan list. */
;(function () { try {
  if (window.__phxSkyHide) return; window.__phxSkyHide = 1;
  var V = /^\s*SKYLINE\s+VIP\s*$/i;
  var run = function () { try {
    [].forEach.call(document.querySelectorAll('option'), function (o) { if (V.test(o.value || '') || V.test((o.textContent || '').replace(/^\s*\d+\s+/, '').replace(/\s*\(.*$/, ''))) o.parentNode.removeChild(o); });
    [].forEach.call(document.querySelectorAll('.choices__item[data-value]'), function (o) { if (V.test(o.getAttribute('data-value'))) o.parentNode.removeChild(o); });
    [].forEach.call(document.querySelectorAll('.swiper-slide .planHead .name'), function (n) {
      if (!V.test(n.textContent || '')) return;
      var sl = n.closest('.swiper-slide'), sw = sl && sl.closest('.swiper'), s = sw && sw.swiper;
      if (!sl) return;
      if (s && s.slides && typeof s.removeSlide === 'function') { var i = [].indexOf.call(s.slides, sl); if (i >= 0) { s.removeSlide(i); return; } }
      sl.parentNode.removeChild(sl); if (s && s.update) s.update();
    });
  } catch (x) {} };
  var go = function () { run(); setTimeout(run, 800); setTimeout(run, 2500); setTimeout(run, 6000); };
  if (document.readyState !== 'loading') go(); else document.addEventListener('DOMContentLoaded', go);
} catch (e) {} })();

/* PHX-NOHNY 18.12.2026: the «Happy New Year 2027!» badge on the home banner removed (user request) */
;(function () { try { if (window.__phxNoHny) return; window.__phxNoHny = 1; var s = document.createElement('style'); s.textContent = '.phx-ny-hi{display:none!important}'; (document.head || document.documentElement).appendChild(s); } catch (e) {} })();

/* PHX-FIXIMG 18.12.2026 (audit): broken pictures — «Инвесторам» star icon used a wrong relative path (404),
   «Мои активы» SKYLINE VIP picture plan-33.jpg does not exist on the server (404) — use our copy. */
;(function () { try {
  if (window.__phxFixImg) return; window.__phxFixImg = 1;
  var run = function () { try {
    var a = document.querySelector('img[src*="/assets/"]'), m = a && /^(.*\/assets\/[^/]+\/)/.exec(a.getAttribute('src') || '');
    [].forEach.call(document.querySelectorAll('img[src="img/star.svg"]'), function (i) { if (m) i.setAttribute('src', m[1] + 'img/star.svg'); });
    [].forEach.call(document.querySelectorAll('img[src$="/img/plan-33.jpg"]'), function (i) { i.setAttribute('src', 'https://vpozhar556-star.github.io/phoinexes-widget/plan-skyline-vip.webp'); });
    /* Elysium Leader has no picture on the server (plan-14.jpg, 404) — use the Elysium one */
    [].forEach.call(document.querySelectorAll('img[src$="/img/plan-14.jpg"]'), function (i) { if (m) i.setAttribute('src', m[1] + 'img/plan-12.jpg'); });
  } catch (x) {} };
  if (document.readyState !== 'loading') run(); else document.addEventListener('DOMContentLoaded', run);
  setTimeout(run, 2000);
} catch (e) {} })();

/* PHX-DOTS 18.12.2026 (audit): slider dots on phones were 9x9 px — too small to hit; bigger invisible tap area, same look */
;(function () { try { if (window.__phxDots) return; window.__phxDots = 1; var s = document.createElement('style'); s.textContent = '@media (max-width:767px){.dots>button{position:relative}.dots>button::after{content:"";position:absolute;left:-4px;right:-4px;top:-14px;bottom:-14px}}'; (document.head || document.documentElement).appendChild(s); } catch (e) {} })();

/* PHX-GARL 18.12.2026 (user request): site pages — no garland along the very top edge, and the garland under the menu no longer
   runs over the left column (logo / Live Market); it starts where the menu starts */
;(function () { try {
  if (window.__phxGarl) return; window.__phxGarl = 1;
  var s = document.createElement('style'); s.textContent = '.siteHeader .phx-garl{display:none!important}'; (document.head || document.documentElement).appendChild(s);
  var fit = function () { try {
    var lc = document.querySelector('.siteHeader .logoContainer'), g = document.querySelector('.siteHeader .phx-ny-gar'); if (!lc || !g) return;
    var w = Math.max(0, Math.round(lc.getBoundingClientRect().right - g.getBoundingClientRect().left + 4));
    g.style.setProperty('clip-path', 'inset(0 0 0 ' + w + 'px)', 'important');
  } catch (x) {} };
  var go = function () { fit(); setTimeout(fit, 1000); setTimeout(fit, 3000); setTimeout(fit, 7000); window.addEventListener('resize', fit); };
  if (document.readyState !== 'loading') go(); else document.addEventListener('DOMContentLoaded', go);
} catch (e) {} })();

/* PHX-NOCAP 18.12.2026 (user request): no lying snow — the snow caps on top of the blocks (they covered the date text) and the
   snow drift along the bottom of the screen are removed; falling snow stays */
;(function () { try { if (window.__phxNoCap) return; window.__phxNoCap = 1; var s = document.createElement('style'); s.textContent = '.phx-ny-cap,.phx-nydrift{display:none!important}'; (document.head || document.documentElement).appendChild(s); } catch (e) {} })();

/* PHX-COINCLR 18.12.2026 (user request): «Live Market» — coin emblems in their own colours instead of grey (the grey icon is used
   as a shape mask over the coin colour) */
;(function () { try {
  if (window.__phxCoinClr) return; window.__phxCoinClr = 1;
  var C = { btc: '#F7931A', eth: '#627EEA', ltc: '#345D9D', trx: '#EB0029', dash: '#008CE7', bnb: '#F3BA2F', doge: '#C2A633', ton: '#0098EA', sol: '#9945FF', xrp: '#23292F', usdt: '#26A17B', usdc: '#2775CA' };
  var run = function () { try {
    [].forEach.call(document.querySelectorAll('.heroRate img'), function (i) {
      var m = /paym-([a-z]+)\.svg/.exec(i.src || ''); if (!m || !C[m[1]] || i.getAttribute('data-phx-clr') === i.src) return;
      var u = 'url("' + i.src + '")', s = i.style; i.setAttribute('data-phx-clr', i.src);
      s.setProperty('filter', 'none', 'important'); s.setProperty('opacity', '1', 'important'); s.setProperty('object-position', '-9999px 0', 'important');
      s.setProperty('background', C[m[1]], 'important'); s.setProperty('-webkit-mask', u + ' center/contain no-repeat', 'important'); s.setProperty('mask', u + ' center/contain no-repeat', 'important');
    });
  } catch (x) {} };
  var go = function () { run(); setTimeout(run, 1500); setInterval(run, 3000); };
  if (document.readyState !== 'loading') go(); else document.addEventListener('DOMContentLoaded', go);
} catch (e) {} })();

/* PHX-LANGTOP: the language dropdown opens above the New Year garland */
(function(){
  if (document.getElementById('phx-langtop')) return;
  var s = document.createElement('style'); s.id = 'phx-langtop';
  s.textContent = '.siteHeader .langContainer,.cabHeader .langContainer{z-index:70!important}';
  (document.head || document.documentElement).appendChild(s);
})();

/* PHX-EYEFIX: Day-to-day Pulse window — the two eyes in the header are the same size, at the same height and mirror-placed around the logo */
(function(){
  if (document.getElementById('phx-eyefix')) return;
  var s = document.createElement('style'); s.id = 'phx-eyefix';
  s.textContent = '#phx-p7 .ey.l img{transform:translateX(-78%) translate(-5%,11.1%) scale(1.22)!important}#phx-p7 .ey.r img{transform:translateX(-22%) scaleX(-1) translate(-5.6%,2.8%) scale(1.265)!important}';
  (document.head || document.documentElement).appendChild(s);
})();

/* PHX-ZOOMRIGHT 20.12.2026: the Zoom countdown card sits on the right, above the SUPPORT button (desktop); mobile keeps the compact bottom bar */
(function(){
  if (document.getElementById('phx-zoomright')) return;
  var s = document.createElement('style'); s.id = 'phx-zoomright';
  s.textContent = '@media (min-width:601px){html body #phx-zoom{left:auto!important;right:20px!important;bottom:96px!important}}';
  (document.head || document.documentElement).appendChild(s);
})();

/* PHX-ZOOMNY 20.12.2026: New Year style of the Zoom countdown card in site colours (dark + orange #FD4B03, logo in a Santa hat, snowflakes) + date line in LONDON time. ZSTART = the meeting start (UTC), update with CONFIG.zoom.start. Styles go to an adopted stylesheet so the day engine (phx-daycss) does not invert them. */
(function(){
  if (window.__phxZoomNY) return; window.__phxZoomNY = 1;
  var ZSTART = '2026-12-22T14:00:00Z';
  var CSS = "html body #phx-zoom:not(#phx-zz){background:radial-gradient(120% 90% at 50% 0%,#24160f 0%,#141418 55%,#0d0d10 100%)!important;border:1.5px solid #FD4B03!important;border-radius:16px!important;box-shadow:0 0 0 1px rgba(253,75,3,.18),0 0 26px rgba(253,75,3,.45),inset 0 0 18px rgba(253,75,3,.12)!important;color:#fff!important}html body #phx-zoom:not(#phx-zz)::before{background:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='200'%3E%3Cg fill='none' stroke='%23FD4B03' stroke-width='1.2' stroke-linecap='round' opacity='.55'%3E%3Cg transform='translate(292 30)'%3E%3Cpath d='M0-9V9M-7.8-4.5 7.8 4.5M-7.8 4.5 7.8-4.5'/%3E%3C/g%3E%3Cg transform='translate(18 176) scale(.8)'%3E%3Cpath d='M0-9V9M-7.8-4.5 7.8 4.5M-7.8 4.5 7.8-4.5'/%3E%3C/g%3E%3Cg transform='translate(300 168) scale(.55)'%3E%3Cpath d='M0-9V9M-7.8-4.5 7.8 4.5M-7.8 4.5 7.8-4.5'/%3E%3C/g%3E%3C/g%3E%3Cg fill='%23FFB37A' opacity='.6'%3E%3Ccircle cx='40' cy='18' r='1.2'/%3E%3Ccircle cx='250' cy='60' r='1'/%3E%3Ccircle cx='70' cy='150' r='1'/%3E%3Ccircle cx='200' cy='22' r='1.3'/%3E%3Ccircle cx='160' cy='186' r='1'/%3E%3C/g%3E%3C/svg%3E\") center/100% 100% no-repeat!important;opacity:1!important;filter:brightness(1.4)}html body #phx-zoom:not(#phx-zz)::after{background:linear-gradient(115deg,transparent 40%,rgba(255,140,60,.10) 50%,transparent 60%)!important}html body #phx-zoom:not(#phx-zz) .hd{position:relative;width:calc(100% - 56px)!important;max-width:calc(100% - 56px)!important;box-sizing:border-box!important;padding-right:0!important;gap:6px!important}html body #phx-zoom:not(#phx-zz) .hd .lb{white-space:nowrap;color:#fff!important;background:linear-gradient(180deg,#fff 30%,#ffb37a)!important;-webkit-background-clip:text!important;background-clip:text!important;-webkit-text-fill-color:transparent!important;text-shadow:none!important}html body #phx-zoom:not(#phx-zz) .hd .at{display:none!important}html body #phx-zoom:not(#phx-zz) .hd svg:not(.phx-hat){filter:drop-shadow(0 0 4px rgba(253,75,3,.6))}html body #phx-zoom:not(#phx-zz) .hd svg.phx-hat{position:absolute!important;width:15px!important;height:12px!important;left:-5px!important;top:-8px!important;transform:rotate(-12deg);pointer-events:none}html body #phx-zoom:not(#phx-zz) .fd{box-shadow:0 0 10px rgba(253,75,3,.25),0 3px 0 rgba(0,0,0,.5)!important;border-radius:6px!important}html body #phx-zoom:not(#phx-zz) .fd::after{background:#0b0b0e!important;opacity:.9}html body #phx-zoom:not(#phx-zz) .fd i{background:linear-gradient(180deg,#26262d,#18181d)!important;color:#FD4B03!important;-webkit-text-fill-color:#FD4B03!important;text-shadow:0 0 10px rgba(253,75,3,.55)!important;border:1px solid rgba(253,75,3,.45)!important}html body #phx-zoom:not(#phx-zz) b.c{color:#FD4B03!important;text-shadow:0 0 8px rgba(253,75,3,.6)!important}html body #phx-zoom:not(#phx-zz) .clk em{color:#b9b9c2!important}html body #phx-zoom:not(#phx-zz) a.jn{background:linear-gradient(180deg,#ff7a2e,#FD4B03)!important;border:0!important;color:#fff!important;box-shadow:0 4px 16px rgba(253,75,3,.45)!important}html body #phx-zoom:not(#phx-zz) a.jn *{color:#fff!important;-webkit-text-fill-color:#fff!important}html body #phx-zoom:not(#phx-zz) > button{color:#cfcfd6!important}html body #phx-zoom:not(#phx-zz) .phx-zdate{text-align:center;font:11px \"Nasalization Rg\",Arial,sans-serif;letter-spacing:1.5px;color:#FD4B03;margin:2px 0 8px;text-shadow:0 0 8px rgba(253,75,3,.45);border-top:1px solid rgba(253,75,3,.22);padding-top:7px}@media (max-width:600px){html body #phx-zoom:not(#phx-zz) .phx-zdate{display:none!important}}";
  try { var sh = new CSSStyleSheet(); sh.replaceSync(CSS); document.adoptedStyleSheets = document.adoptedStyleSheets.concat([sh]); }
  catch (e) { var s = document.createElement('style'); s.id = 'phx-zoomny'; s.textContent = CSS; (document.head || document.documentElement).appendChild(s); }
  function lon(){
    try { var d = new Date(ZSTART);
      var day = new Intl.DateTimeFormat('en-GB', {timeZone:'Europe/London', day:'numeric', month:'short'}).format(d).toUpperCase();
      var tm = new Intl.DateTimeFormat('en-GB', {timeZone:'Europe/London', hour:'2-digit', minute:'2-digit', hour12:false}).format(d);
      return day + ' \u00b7 ' + tm + ' LONDON'; } catch (e) { return ''; }
  }
  var HAT = '<svg class="phx-hat" viewBox="0 0 30 24" aria-hidden="true"><path d="M4 18 C8 6 16 1 24 5 L27 14 C22 9 16 10 12 18Z" fill="#FD4B03"/><rect x="2" y="16" width="16" height="5" rx="2.5" fill="#fff"/><circle cx="27" cy="15" r="3" fill="#fff"/></svg>';
  function fix(){
    var z = document.getElementById('phx-zoom'); if (!z) return;
    var hd = z.querySelector('.hd');
    if (hd && !hd.querySelector('.phx-hat')) { var sv = hd.querySelector('svg'); if (sv) sv.insertAdjacentHTML('beforebegin', HAT); }
    var jn = z.querySelector('a.jn');
    if (jn && !z.querySelector('.phx-zdate')) { var t = lon(); if (t) { var dv = document.createElement('div'); dv.className = 'phx-zdate'; dv.textContent = t; jn.parentNode.insertBefore(dv, jn); } }
  }
  /* cabinet: dock the card under the «Partner of the day» card in the right column, same width */
  var DCSS = 'html body #phx-zoom.phx-zin:not(#phx-zz){position:relative!important;left:auto!important;right:auto!important;bottom:auto!important;top:auto!important;width:100%!important;max-width:none!important;min-width:0!important;margin:12px 0 0!important;box-sizing:border-box!important;transform:none!important;z-index:1!important}html body #phx-zoom.phx-zin:not(#phx-zz) .clk{zoom:.8}';
  try { var sh2 = new CSSStyleSheet(); sh2.replaceSync(DCSS); document.adoptedStyleSheets = document.adoptedStyleSheets.concat([sh2]); }
  catch (e) { var s2 = document.createElement('style'); s2.id = 'phx-zoomdock'; s2.textContent = DCSS; (document.head || document.documentElement).appendChild(s2); }
  function dock(){
    var z = document.getElementById('phx-zoom'); if (!z) return;
    var w = document.querySelector('.cabRightContent .phx-wnd') || (Date.now() - t0 > 3000 ? document.querySelector('.cabRightContent .phx-pdfc') : null);
    var ok = w && w.offsetParent && innerWidth > 1000;
    if (ok) { if (z.previousElementSibling !== w) w.after(z); z.classList.add('phx-zin'); }
    else if (z.classList.contains('phx-zin')) { z.classList.remove('phx-zin'); document.body.appendChild(z); }
  }
  /* desktop: no close / collapse buttons, card always shown in compact form; mobile: unchanged (can be closed) */
  var KCSS = '@media (min-width:601px){html.phx-zacc body #phx-zoom:not(#phx-zz) #phx-zoom-x,html.phx-zacc body #phx-zoom:not(#phx-zz) #phx-zoom-t{display:none!important}html:not(.phx-zacc) body #phx-zoom:not(#phx-zz){left:20px!important;right:auto!important;bottom:20px!important}}';
  try { var sh3 = new CSSStyleSheet(); sh3.replaceSync(KCSS); document.adoptedStyleSheets = document.adoptedStyleSheets.concat([sh3]); }
  catch (e) { var s3 = document.createElement('style'); s3.id = 'phx-zoomkeep'; s3.textContent = KCSS; (document.head || document.documentElement).appendChild(s3); }
  setInterval(function(){ var z = document.getElementById('phx-zoom'); if (z && innerWidth > 600 && document.documentElement.classList.contains('phx-zacc') && !z.classList.contains('half')) z.classList.add('half'); }, 1000);
  /* no jump: in the cabinet the card stays hidden until it is docked; if «Partner of the day» never shows, it appears in its usual corner after 6 s */
  var HCSS = '@media (min-width:1001px){html.phx-zacc body #phx-zoom:not(.phx-zin):not(.phx-zfree){visibility:hidden!important;opacity:0!important}}';
  try { var sh4 = new CSSStyleSheet(); sh4.replaceSync(HCSS); document.adoptedStyleSheets = document.adoptedStyleSheets.concat([sh4]); }
  catch (e) { var s4 = document.createElement('style'); s4.id = 'phx-zoomhold'; s4.textContent = HCSS; (document.head || document.documentElement).appendChild(s4); }
  if (/^\/(account|settings|wallets|withdraw|invest|deposits|partner-info|partner|transactions|payments)\//.test(location.pathname) || document.querySelector('.cabWrapper')) document.documentElement.classList.add('phx-zacc');
  var t0 = Date.now();
  setInterval(function(){ dock(); var z = document.getElementById('phx-zoom'); if (z && !z.classList.contains('phx-zin') && Date.now() - t0 > 15000) z.classList.add('phx-zfree'); }, 200); dock();
  setInterval(fix, 1000); fix();
})();

/* PHX-CURFIX 20.12.2026: withdraw / top-up amount field: the USDT label had zero width and sat under the ALL button */
(function(){
  if (document.getElementById('phx-curfix')) return;
  var s = document.createElement('style'); s.id = 'phx-curfix';
  s.textContent = 'html body .inputContainer .phx-cur:not(#phx-zz){width:auto!important;min-width:46px!important;flex:none!important;white-space:nowrap!important;text-align:right!important;margin-right:6px!important}';
  (document.head || document.documentElement).appendChild(s);
})();

/* PHX-NYCDFIX 21.12.2026: the New Year countdown under the clock («До Нового года …», .phx-ny-cd from phx-ny-theme.js) was shown only in day mode, so the clock card and the whole header were 15px taller in day mode and the page jumped when switching day/night. Show it in night mode too, same size, light colours. */
(function(){
  if (window.__phxNyCdFix) return; window.__phxNyCdFix = 1;
  var CSS = 'html.phx-ny:not(.phx-day) .phx-ny-cd{display:block!important;margin-top:4px;font-size:12px;font-weight:600;color:#ff8a3d!important;letter-spacing:.03em;white-space:nowrap}'
    + 'html.phx-ny:not(.phx-day) .phx-ny-cd span{color:#fff!important;font-variant-numeric:tabular-nums}';
  try { var sh = new CSSStyleSheet(); sh.replaceSync(CSS); document.adoptedStyleSheets = document.adoptedStyleSheets.concat([sh]); }
  catch (e) { var st = document.createElement('style'); st.textContent = CSS; (document.head || document.documentElement).appendChild(st); }
})();

/* PHX-TREE (live 22.12.2026, from the test build): advent tree «PHOINEXES Tree» — 18 ornaments, one hidden gift a day on the site pages (22.12–08.01, London time), progress, finds and the reward come from the site server (<script id="phx-tree-data">, POST /tree/collect). Shown only to signed-in users (the server block is on the page). Entry: the «Моя ёлка» card in the cabinet on desktop, the header tree icon on phones/tablets. */
;(function(){
var __phxTreeGo = function(){
  if (window.__phxTree) return; if (!document.getElementById('phx-tree-data')) return; window.__phxTree = 1;
  var B = 'https://vpozhar556-star.github.io/phoinexes-widget/tree/';
  var START = Date.UTC(2026, 11, 22), N = 18;
  /* PHX-TREE-I18N 23.12.2026: the tree speaks every site language — the server language, or the Claude translation layer (phxLang) on top of English; translations are keyed by the English text */
  var LG = (document.documentElement.lang || 'en').slice(0, 2).toLowerCase(); try { var lgc = localStorage.getItem('phxLang'); if (lgc && LG === 'en') LG = lgc.toLowerCase(); } catch (e) {}
  var RU = LG === 'ru';
  var TRK = [" (London time)"," OF ","10 SPARK keys","Tree 2027 completed","Tree complete! Open →","Tree complete!","PROMO ENDED","Activate it in your cabinet. Plus 🔑 10 SPARK keys as a gift!","Activate it in your cabinet. Plus 🔑 10 SPARK keys are waiting in the Treasury! (Test code, not real.)","All 18 gifts collected! Your Secret Plan promo code:","MAIN PRIZE","DAY ","UNTIL 08.01","Day ","FIND THE GIFT →","The code will appear here soon","MY TREE","My tree","Could not save the gift — reload the page and try again.","Next gift in ","Open my tree →","HINT OF THE DAY","Today’s gift is already on the tree! The next one appears tomorrow.","Collect all 18 — and it is yours","not found yet. Hint: ","ornaments on the tree · collect all 18 by 08.01 — get the Secret Plan and 10 SPARK keys","opens on ","under the tree","collected","Missed gifts are still waiting (","Orange bauble","Golden bell","Crescent moon","Golden star","Snowflake","Candy cane","Glass heart","Golden crown","Diamond","Gold coin","Stocking","Gift box","Little tree","Snowman","Mitten","Lantern","Trophy","Phoenix bauble","Start at the very beginning: the home page","Among the garland lights where every question has an answer","Where we tell who we are","Where investors are welcome","Where partners are welcome","Among the garland lights where the methodology is explained","Where our offers are","In your own office","Where we explain how to start","At the very bottom of the FAQ page","In the footer of the About page","The New Year gift is hiding right under the tree","Among the garland lights on the Investors page","At the very bottom of the Partners page","Where the base for smart decisions is built","At the very bottom of the Methodology page","In your office again, on the left","At the very bottom of the home page","Home","About","Investors","Partners","Methodology","Cabinet"];
  var TRL = {"de":[" (Londoner Zeit)"," VON ","10 SPARK-Schlüssel","Baum 2027 vollendet","Baum komplett! Öffnen →","Baum komplett!","AKTION BEENDET","Aktiviere ihn in deinem Kabinett. Dazu 🔑 10 SPARK-Schlüssel als Geschenk!","Aktiviere ihn in deinem Kabinett. Dazu warten 🔑 10 SPARK-Schlüssel in der Schatzkammer! (Testcode, nicht echt.)","Alle 18 Geschenke gesammelt! Dein Secret-Plan-Promocode:","HAUPTPREIS","TAG ","BIS 08.01","Tag ","GESCHENK SUCHEN →","Der Code erscheint bald hier","MEIN BAUM","Mein Baum","Geschenk konnte nicht gespeichert werden — lade die Seite neu und versuche es erneut.","Nächstes Geschenk in ","Meinen Baum öffnen →","TIPP DES TAGES","Das heutige Geschenk hängt schon am Baum! Das nächste erscheint morgen.","Sammle alle 18 — und es gehört dir","noch nicht gefunden. Tipp: ","Schmuck am Baum · sammle alle 18 bis 08.01 — Secret Plan und 10 SPARK-Schlüssel gratis","öffnet am ","unter dem Baum","gesammelt","Verpasste Geschenke warten noch (","Orange Kugel","Goldene Glocke","Mondsichel","Goldener Stern","Schneeflocke","Zuckerstange","Glasherz","Goldene Krone","Diamant","Goldmünze","Strumpf","Geschenkbox","Kleiner Baum","Schneemann","Fäustling","Laterne","Pokal","Phönix-Kugel","Fang ganz am Anfang an: auf der Startseite","Zwischen den Lichtern der Girlande, wo jede Frage eine Antwort hat","Dort, wo wir erzählen, wer wir sind","Dort, wo Investoren willkommen sind","Dort, wo Partner willkommen sind","Zwischen den Lichtern der Girlande, wo die Methodik erklärt wird","Dort, wo unsere Angebote sind","In deinem eigenen Kabinett","Dort, wo wir erklären, wie man startet","Ganz unten auf der FAQ-Seite","In der Fußzeile der Seite „Über uns“","Das Neujahrsgeschenk versteckt sich direkt unter dem Baum","Zwischen den Lichtern der Girlande auf der Investoren-Seite","Ganz unten auf der Partner-Seite","Dort, wo die Basis für kluge Entscheidungen entsteht","Ganz unten auf der Methodik-Seite","Wieder in deinem Kabinett, aber links","Ganz unten auf der Startseite","Startseite","Über uns","Investoren","Partner","Methodik","Kabinett"],"es":[" (hora de Londres)"," DE ","10 llaves SPARK","Árbol 2027 completado","¡Árbol completo! Abrir →","¡Árbol completo!","PROMOCIÓN TERMINADA","Actívalo en tu oficina. ¡Y además 🔑 10 llaves SPARK de regalo!","Actívalo en tu oficina. ¡Y 🔑 10 llaves SPARK te esperan en el Tesoro! (Código de prueba, no real.)","¡Los 18 regalos reunidos! Tu código promocional del Secret Plan:","PREMIO PRINCIPAL","DÍA ","HASTA EL 08.01","Día ","BUSCAR EL REGALO →","El código aparecerá aquí pronto","MI ÁRBOL","Mi árbol","No se pudo guardar el regalo: recarga la página e inténtalo de nuevo.","Próximo regalo en ","Abrir mi árbol →","PISTA DEL DÍA","¡El regalo de hoy ya está en el árbol! El siguiente aparecerá mañana.","Reúne los 18 y será tuyo","aún no encontrado. Pista: ","adornos en el árbol · reúne los 18 antes del 08.01: Secret Plan y 10 llaves SPARK de regalo","se abre el ","bajo el árbol","reunidos","Los regalos perdidos aún te esperan (","Bola naranja","Campana dorada","Luna creciente","Estrella dorada","Copo de nieve","Bastón de caramelo","Corazón de cristal","Corona dorada","Diamante","Moneda de oro","Calcetín","Caja de regalo","Arbolito","Muñeco de nieve","Manopla","Farol","Trofeo","Bola del fénix","Empieza por el principio: la página de inicio","Entre las luces de la guirnalda, donde cada pregunta tiene respuesta","Donde contamos quiénes somos","Donde los inversores son bienvenidos","Donde los socios son bienvenidos","Entre las luces de la guirnalda, donde se explica la metodología","Donde están nuestras ofertas","En tu propia oficina","Donde explicamos cómo empezar","Al final de la página de preguntas frecuentes","En el pie de la página «Sobre nosotros»","El regalo de Año Nuevo se esconde justo debajo del árbol","Entre las luces de la guirnalda en la página de inversores","Al final de la página de socios","Donde se construye la base para decisiones inteligentes","Al final de la página de metodología","De nuevo en tu oficina, a la izquierda","Al final de la página de inicio","Inicio","Sobre nosotros","Inversores","Socios","Metodología","Oficina"],"fr":[" (heure de Londres)"," SUR ","10 clés SPARK","Sapin 2027 complété","Sapin complet ! Ouvrir →","Sapin complet !","PROMO TERMINÉE","Active-le dans ton espace. En plus, 🔑 10 clés SPARK en cadeau !","Active-le dans ton espace. En plus, 🔑 10 clés SPARK t’attendent dans le Trésor ! (Code de test, pas réel.)","Les 18 cadeaux sont réunis ! Ton code promo Secret Plan :","GRAND PRIX","JOUR ","JUSQU’AU 08.01","Jour ","CHERCHER LE CADEAU →","Le code apparaîtra bientôt ici","MON SAPIN","Mon sapin","Impossible d’enregistrer le cadeau — recharge la page et réessaie.","Prochain cadeau dans ","Ouvrir mon sapin →","INDICE DU JOUR","Le cadeau du jour est déjà sur le sapin ! Le prochain arrive demain.","Réunis les 18 — et il est à toi","pas encore trouvé. Indice : ","décorations sur le sapin · réunis les 18 avant le 08.01 — Secret Plan et 10 clés SPARK offerts","s’ouvre le ","sous le sapin","réunis","Des cadeaux manqués t’attendent encore (","Boule orange","Cloche dorée","Croissant de lune","Étoile dorée","Flocon de neige","Sucre d’orge","Cœur de verre","Couronne dorée","Diamant","Pièce d’or","Chaussette","Boîte cadeau","Petit sapin","Bonhomme de neige","Moufle","Lanterne","Trophée","Boule du phénix","Commence par le tout début : la page d’accueil","Parmi les lumières de la guirlande, là où chaque question a sa réponse","Là où nous racontons qui nous sommes","Là où les investisseurs sont les bienvenus","Là où les partenaires sont les bienvenus","Parmi les lumières de la guirlande, là où la méthodologie est expliquée","Là où se trouvent nos offres","Dans ton propre espace","Là où nous expliquons comment commencer","Tout en bas de la page FAQ","Dans le pied de page « À propos »","Le cadeau du Nouvel An se cache juste sous le sapin","Parmi les lumières de la guirlande sur la page Investisseurs","Tout en bas de la page Partenaires","Là où se construit la base des décisions intelligentes","Tout en bas de la page Méthodologie","De nouveau dans ton espace, à gauche","Tout en bas de la page d’accueil","Accueil","À propos","Investisseurs","Partenaires","Méthodologie","Espace"],"it":[" (ora di Londra)"," DI ","10 chiavi SPARK","Albero 2027 completato","Albero completo! Apri →","Albero completo!","PROMO TERMINATA","Attivalo nel tuo ufficio. In più 🔑 10 chiavi SPARK in regalo!","Attivalo nel tuo ufficio. In più 🔑 10 chiavi SPARK ti aspettano nel Tesoro! (Codice di prova, non reale.)","Tutti i 18 regali raccolti! Il tuo codice promo Secret Plan:","PREMIO PRINCIPALE","GIORNO ","FINO ALL’08.01","Giorno ","CERCA IL REGALO →","Il codice apparirà presto qui","IL MIO ALBERO","Il mio albero","Impossibile salvare il regalo: ricarica la pagina e riprova.","Prossimo regalo tra ","Apri il mio albero →","INDIZIO DEL GIORNO","Il regalo di oggi è già sull’albero! Il prossimo arriva domani.","Raccogli tutti i 18 ed è tuo","non ancora trovato. Indizio: ","decorazioni sull’albero · raccogli tutti i 18 entro l’08.01 — Secret Plan e 10 chiavi SPARK in regalo","si apre il ","sotto l’albero","raccolti","I regali persi ti aspettano ancora (","Pallina arancione","Campanella dorata","Mezzaluna","Stella dorata","Fiocco di neve","Bastoncino di zucchero","Cuore di vetro","Corona dorata","Diamante","Moneta d’oro","Calza","Pacco regalo","Alberello","Pupazzo di neve","Muffola","Lanterna","Coppa","Pallina della fenice","Inizia dal principio: la home page","Tra le luci della ghirlanda, dove ogni domanda ha una risposta","Dove raccontiamo chi siamo","Dove gli investitori sono i benvenuti","Dove i partner sono i benvenuti","Tra le luci della ghirlanda, dove si spiega la metodologia","Dove si trovano le nostre offerte","Nel tuo ufficio personale","Dove spieghiamo come iniziare","In fondo alla pagina FAQ","Nel piè di pagina di «Chi siamo»","Il regalo di Capodanno si nasconde proprio sotto l’albero","Tra le luci della ghirlanda nella pagina Investitori","In fondo alla pagina Partner","Dove si costruisce la base per decisioni intelligenti","In fondo alla pagina Metodologia","Di nuovo nel tuo ufficio, a sinistra","In fondo alla home page","Home","Chi siamo","Investitori","Partner","Metodologia","Ufficio"],"pt":[" (horário de Londres)"," DE ","10 chaves SPARK","Árvore 2027 concluída","Árvore completa! Abrir →","Árvore completa!","PROMOÇÃO ENCERRADA","Ative-o no seu escritório. E ainda 🔑 10 chaves SPARK de presente!","Ative-o no seu escritório. E 🔑 10 chaves SPARK esperam por você no Tesouro! (Código de teste, não real.)","Todos os 18 presentes coletados! Seu código promocional do Secret Plan:","PRÊMIO PRINCIPAL","DIA ","ATÉ 08.01","Dia ","PROCURAR O PRESENTE →","O código aparecerá aqui em breve","MINHA ÁRVORE","Minha árvore","Não foi possível salvar o presente — recarregue a página e tente de novo.","Próximo presente em ","Abrir minha árvore →","DICA DO DIA","O presente de hoje já está na árvore! O próximo aparece amanhã.","Colete todos os 18 — e é seu","ainda não encontrado. Dica: ","enfeites na árvore · colete todos os 18 até 08.01 — Secret Plan e 10 chaves SPARK de presente","abre em ","debaixo da árvore","coletados","Presentes perdidos ainda esperam por você (","Bola laranja","Sino dourado","Lua crescente","Estrela dourada","Floco de neve","Bengala de doce","Coração de vidro","Coroa dourada","Diamante","Moeda de ouro","Meia","Caixa de presente","Arvorezinha","Boneco de neve","Luva","Lanterna","Troféu","Bola da fênix","Comece do início: a página inicial","Entre as luzes da guirlanda, onde toda pergunta tem resposta","Onde contamos quem somos","Onde os investidores são bem-vindos","Onde os parceiros são bem-vindos","Entre as luzes da guirlanda, onde a metodologia é explicada","Onde estão as nossas ofertas","No seu próprio escritório","Onde explicamos como começar","No final da página de perguntas frequentes","No rodapé da página «Sobre nós»","O presente de Ano Novo está escondido bem debaixo da árvore","Entre as luzes da guirlanda na página de Investidores","No final da página de Parceiros","Onde se constrói a base para decisões inteligentes","No final da página de Metodologia","De novo no seu escritório, à esquerda","No final da página inicial","Início","Sobre nós","Investidores","Parceiros","Metodologia","Escritório"],"pl":[" (czas londyński)"," Z ","10 kluczy SPARK","Choinka 2027 ukończona","Choinka gotowa! Otwórz →","Choinka gotowa!","PROMOCJA ZAKOŃCZONA","Aktywuj go w swoim gabinecie. A do tego 🔑 10 kluczy SPARK w prezencie!","Aktywuj go w swoim gabinecie. A 🔑 10 kluczy SPARK czeka w Skarbcu! (Kod testowy, nieprawdziwy.)","Wszystkie 18 prezentów zebrane! Twój kod promocyjny na Secret Plan:","NAGRODA GŁÓWNA","DZIEŃ ","DO 08.01","Dzień ","SZUKAJ PREZENTU →","Kod wkrótce pojawi się tutaj","MOJA CHOINKA","Moja choinka","Nie udało się zapisać prezentu — odśwież stronę i spróbuj ponownie.","Następny prezent za ","Otwórz moją choinkę →","WSKAZÓWKA DNIA","Dzisiejszy prezent jest już na choince! Następny pojawi się jutro.","Zbierz wszystkie 18 — a będzie twoje","jeszcze nie znaleziony. Wskazówka: ","ozdób na choince · zbierz wszystkie 18 do 08.01 — Secret Plan i 10 kluczy SPARK w prezencie","otwiera się ","pod choinką","zebrano","Pominięte prezenty wciąż czekają (","Pomarańczowa bombka","Złoty dzwoneczek","Półksiężyc","Złota gwiazda","Płatek śniegu","Laska cukrowa","Szklane serce","Złota korona","Diament","Złota moneta","Skarpeta","Pudełko z prezentem","Mała choinka","Bałwan","Rękawiczka","Lampion","Puchar","Bombka feniksa","Zacznij od samego początku: strona główna","Wśród światełek girlandy, tam gdzie każde pytanie ma odpowiedź","Tam, gdzie opowiadamy, kim jesteśmy","Tam, gdzie czekają na inwestorów","Tam, gdzie czekają na partnerów","Wśród światełek girlandy, tam gdzie wyjaśniamy metodologię","Tam, gdzie są nasze oferty","W twoim własnym gabinecie","Tam, gdzie wyjaśniamy, jak zacząć","Na samym dole strony FAQ","W stopce strony „O nas”","Noworoczny prezent ukrywa się tuż pod choinką","Wśród światełek girlandy na stronie dla inwestorów","Na samym dole strony dla partnerów","Tam, gdzie powstaje podstawa mądrych decyzji","Na samym dole strony metodologii","Znowu w twoim gabinecie, ale po lewej","Na samym dole strony głównej","Strona główna","O nas","Inwestorzy","Partnerzy","Metodologia","Gabinet"],"vi":[" (giờ London)"," / ","10 chìa khóa SPARK","Cây thông 2027 đã hoàn thành","Cây thông đã đủ! Mở →","Cây thông đã đủ!","KHUYẾN MÃI ĐÃ KẾT THÚC","Hãy kích hoạt trong văn phòng của bạn. Kèm theo 🔑 10 chìa khóa SPARK làm quà!","Hãy kích hoạt trong văn phòng của bạn. 🔑 10 chìa khóa SPARK đang chờ trong Kho báu! (Mã thử nghiệm, không thật.)","Đã thu thập đủ 18 món quà! Mã khuyến mãi Secret Plan của bạn:","GIẢI THƯỞNG CHÍNH","NGÀY ","ĐẾN 08.01","Ngày ","TÌM QUÀ →","Mã sẽ sớm xuất hiện ở đây","CÂY THÔNG CỦA TÔI","Cây thông của tôi","Không lưu được món quà — hãy tải lại trang và thử lại.","Quà tiếp theo sau ","Mở cây thông của tôi →","GỢI Ý TRONG NGÀY","Món quà hôm nay đã ở trên cây! Món tiếp theo sẽ xuất hiện vào ngày mai.","Thu thập đủ 18 — và phần thưởng là của bạn","chưa được tìm thấy. Gợi ý: ","đồ trang trí trên cây · thu thập đủ 18 trước 08.01 — nhận Secret Plan và 10 chìa khóa SPARK","mở vào ","dưới gốc cây","đã thu thập","Những món quà bị bỏ lỡ vẫn đang chờ (","Quả cầu cam","Chuông vàng","Trăng lưỡi liềm","Ngôi sao vàng","Bông tuyết","Kẹo gậy","Trái tim thủy tinh","Vương miện vàng","Kim cương","Đồng xu vàng","Chiếc tất","Hộp quà","Cây thông nhỏ","Người tuyết","Găng tay","Đèn lồng","Cúp","Quả cầu phượng hoàng","Bắt đầu từ đầu: trang chủ","Giữa những bóng đèn của dây đèn, nơi mọi câu hỏi đều có lời đáp","Nơi chúng tôi kể về mình là ai","Nơi chào đón các nhà đầu tư","Nơi chào đón các đối tác","Giữa những bóng đèn của dây đèn, nơi giải thích phương pháp","Nơi có các ưu đãi của chúng tôi","Trong văn phòng của chính bạn","Nơi chúng tôi giải thích cách bắt đầu","Ở cuối trang Câu hỏi thường gặp","Ở chân trang «Về chúng tôi»","Món quà năm mới đang trốn ngay dưới gốc cây","Giữa những bóng đèn của dây đèn trên trang Nhà đầu tư","Ở cuối trang Đối tác","Nơi xây dựng nền tảng cho những quyết định sáng suốt","Ở cuối trang Phương pháp","Lại trong văn phòng của bạn, nhưng ở bên trái","Ở cuối trang chủ","Trang chủ","Về chúng tôi","Nhà đầu tư","Đối tác","Phương pháp","Văn phòng"],"ms":[" (waktu London)"," DARIPADA ","10 kunci SPARK","Pokok 2027 lengkap","Pokok lengkap! Buka →","Pokok lengkap!","PROMOSI TAMAT","Aktifkan di pejabat anda. Ditambah 🔑 10 kunci SPARK sebagai hadiah!","Aktifkan di pejabat anda. 🔑 10 kunci SPARK sedang menunggu di Perbendaharaan! (Kod ujian, bukan sebenar.)","Semua 18 hadiah dikumpul! Kod promo Secret Plan anda:","HADIAH UTAMA","HARI ","SEHINGGA 08.01","Hari ","CARI HADIAH →","Kod akan muncul di sini tidak lama lagi","POKOK SAYA","Pokok saya","Hadiah tidak dapat disimpan — muat semula halaman dan cuba lagi.","Hadiah seterusnya dalam ","Buka pokok saya →","PETUNJUK HARI INI","Hadiah hari ini sudah ada di pokok! Yang seterusnya muncul esok.","Kumpul semua 18 — dan ia milik anda","belum ditemui. Petunjuk: ","hiasan di pokok · kumpul semua 18 sebelum 08.01 — dapatkan Secret Plan dan 10 kunci SPARK","dibuka pada ","di bawah pokok","dikumpul","Hadiah yang terlepas masih menunggu (","Bola oren","Loceng emas","Bulan sabit","Bintang emas","Kepingan salji","Gula-gula tongkat","Hati kaca","Mahkota emas","Berlian","Syiling emas","Stoking","Kotak hadiah","Pokok kecil","Orang salji","Sarung tangan","Tanglung","Piala","Bola phoenix","Mulakan dari awal: halaman utama","Di antara lampu hiasan, tempat setiap soalan ada jawapannya","Tempat kami ceritakan siapa kami","Tempat pelabur dialu-alukan","Tempat rakan kongsi dialu-alukan","Di antara lampu hiasan, tempat metodologi diterangkan","Tempat tawaran kami berada","Di pejabat anda sendiri","Tempat kami terangkan cara bermula","Di bahagian paling bawah halaman Soalan Lazim","Di kaki halaman «Tentang kami»","Hadiah Tahun Baharu bersembunyi betul-betul di bawah pokok","Di antara lampu hiasan pada halaman Pelabur","Di bahagian paling bawah halaman Rakan Kongsi","Tempat asas keputusan bijak dibina","Di bahagian paling bawah halaman Metodologi","Di pejabat anda lagi, di sebelah kiri","Di bahagian paling bawah halaman utama","Utama","Tentang kami","Pelabur","Rakan kongsi","Metodologi","Pejabat"],"th":[" (เวลาลอนดอน)"," จาก ","กุญแจ SPARK 10 ดอก","ต้นไม้ 2027 สำเร็จแล้ว","ต้นไม้ครบแล้ว! เปิด →","ต้นไม้ครบแล้ว!","โปรโมชันสิ้นสุดแล้ว","เปิดใช้งานในสำนักงานของคุณ พร้อม 🔑 กุญแจ SPARK 10 ดอกเป็นของขวัญ!","เปิดใช้งานในสำนักงานของคุณ และ 🔑 กุญแจ SPARK 10 ดอกรออยู่ในคลังสมบัติ! (โค้ดทดสอบ ไม่ใช่ของจริง)","เก็บของขวัญครบทั้ง 18 ชิ้นแล้ว! โค้ดโปรโมชัน Secret Plan ของคุณ:","รางวัลใหญ่","วันที่ ","ถึง 08.01","วันที่ ","ค้นหาของขวัญ →","โค้ดจะปรากฏที่นี่เร็ว ๆ นี้","ต้นไม้ของฉัน","ต้นไม้ของฉัน","บันทึกของขวัญไม่สำเร็จ — โหลดหน้าใหม่แล้วลองอีกครั้ง","ของขวัญชิ้นถัดไปในอีก ","เปิดต้นไม้ของฉัน →","คำใบ้ประจำวัน","ของขวัญวันนี้อยู่บนต้นไม้แล้ว! ชิ้นถัดไปจะปรากฏพรุ่งนี้","เก็บให้ครบ 18 ชิ้น — แล้วรางวัลเป็นของคุณ","ยังไม่พบ คำใบ้: ","ของประดับบนต้นไม้ · เก็บให้ครบ 18 ชิ้นภายใน 08.01 — รับ Secret Plan และกุญแจ SPARK 10 ดอก","เปิดวันที่ ","ใต้ต้นไม้","เก็บแล้ว","ของขวัญที่พลาดไปยังรออยู่ (","ลูกบอลสีส้ม","กระดิ่งทอง","พระจันทร์เสี้ยว","ดาวทอง","เกล็ดหิมะ","ลูกอมไม้เท้า","หัวใจแก้ว","มงกุฎทอง","เพชร","เหรียญทอง","ถุงเท้า","กล่องของขวัญ","ต้นสนน้อย","ตุ๊กตาหิมะ","ถุงมือ","โคมไฟ","ถ้วยรางวัล","ลูกบอลฟีนิกซ์","เริ่มต้นตั้งแต่จุดแรก: หน้าแรก","ท่ามกลางไฟประดับ ในที่ที่ทุกคำถามมีคำตอบ","ในที่ที่เราเล่าว่าเราเป็นใคร","ในที่ที่ต้อนรับนักลงทุน","ในที่ที่ต้อนรับพันธมิตร","ท่ามกลางไฟประดับ ในที่ที่อธิบายวิธีการ","ในที่ที่มีข้อเสนอของเรา","ในสำนักงานของคุณเอง","ในที่ที่เราอธิบายวิธีเริ่มต้น","ที่ด้านล่างสุดของหน้าคำถามที่พบบ่อย","ที่ส่วนท้ายของหน้า «เกี่ยวกับเรา»","ของขวัญปีใหม่ซ่อนอยู่ใต้ต้นไม้","ท่ามกลางไฟประดับในหน้านักลงทุน","ที่ด้านล่างสุดของหน้าพันธมิตร","ในที่ที่สร้างรากฐานสำหรับการตัดสินใจที่ชาญฉลาด","ที่ด้านล่างสุดของหน้าวิธีการ","ในสำนักงานของคุณอีกครั้ง แต่ทางซ้าย","ที่ด้านล่างสุดของหน้าแรก","หน้าแรก","เกี่ยวกับเรา","นักลงทุน","พันธมิตร","วิธีการ","สำนักงาน"],"ar":[" (بتوقيت لندن)"," من ","10 مفاتيح SPARK","اكتملت شجرة 2027","اكتملت الشجرة! افتح →","اكتملت الشجرة!","انتهى العرض","فعّله في مكتبك. وأيضًا 🔑 10 مفاتيح SPARK هدية!","فعّله في مكتبك. و🔑 10 مفاتيح SPARK تنتظرك في الخزنة! (رمز تجريبي، ليس حقيقيًا.)","جمعت كل الهدايا الـ18! رمزك الترويجي لـ Secret Plan:","الجائزة الكبرى","اليوم ","حتى 08.01","اليوم ","ابحث عن الهدية →","سيظهر الرمز هنا قريبًا","شجرتي","شجرتي","تعذّر حفظ الهدية — أعد تحميل الصفحة وحاول مرة أخرى.","الهدية التالية بعد ","افتح شجرتي →","تلميح اليوم","هدية اليوم موجودة على الشجرة! التالية تظهر غدًا.","اجمع الـ18 كلها — وتكون لك","لم يُعثر عليها بعد. تلميح: ","زينة على الشجرة · اجمع الـ18 كلها قبل 08.01 — واحصل على Secret Plan و10 مفاتيح SPARK","تُفتح في ","تحت الشجرة","تم جمعها","الهدايا الفائتة ما زالت تنتظرك (","كرة برتقالية","جرس ذهبي","هلال","نجمة ذهبية","ندفة ثلج","عصا حلوى","قلب زجاجي","تاج ذهبي","ألماسة","عملة ذهبية","جورب","صندوق هدية","شجرة صغيرة","رجل الثلج","قفاز","فانوس","كأس","كرة العنقاء","ابدأ من البداية: الصفحة الرئيسية","بين أضواء الزينة، حيث لكل سؤال جواب","حيث نروي من نحن","حيث نرحب بالمستثمرين","حيث نرحب بالشركاء","بين أضواء الزينة، حيث تُشرح المنهجية","حيث توجد عروضنا","في مكتبك الخاص","حيث نشرح كيف تبدأ","في أسفل صفحة الأسئلة الشائعة","في تذييل صفحة «من نحن»","هدية رأس السنة مختبئة تحت الشجرة مباشرة","بين أضواء الزينة في صفحة المستثمرين","في أسفل صفحة الشركاء","حيث يُبنى أساس القرارات الذكية","في أسفل صفحة المنهجية","في مكتبك مرة أخرى، على اليسار","في أسفل الصفحة الرئيسية","الرئيسية","من نحن","المستثمرون","الشركاء","المنهجية","المكتب"],"fa":[" (به وقت لندن)"," از ","10 کلید SPARK","درخت 2027 کامل شد","درخت کامل شد! باز کن →","درخت کامل شد!","کمپین تمام شد","آن را در دفتر خود فعال کن. همچنین 🔑 10 کلید SPARK هدیه!","آن را در دفتر خود فعال کن. و 🔑 10 کلید SPARK در خزانه منتظر توست! (کد آزمایشی، واقعی نیست.)","هر 18 هدیه جمع شد! کد تبلیغاتی Secret Plan تو:","جایزه اصلی","روز ","تا 08.01","روز ","پیدا کردن هدیه →","کد به‌زودی اینجا نمایش داده می‌شود","درخت من","درخت من","ذخیره هدیه ممکن نشد — صفحه را دوباره بارگذاری کن و دوباره امتحان کن.","هدیه بعدی تا ","باز کردن درخت من →","راهنمای روز","هدیه امروز روی درخت است! هدیه بعدی فردا ظاهر می‌شود.","هر 18 را جمع کن — و مال تو می‌شود","هنوز پیدا نشده. راهنما: ","تزئین روی درخت · هر 18 را تا 08.01 جمع کن — Secret Plan و 10 کلید SPARK هدیه","باز می‌شود در ","زیر درخت","جمع‌شده","هدیه‌های جامانده هنوز منتظرند (","گوی نارنجی","زنگوله طلایی","هلال ماه","ستاره طلایی","دانه برف","آب‌نبات عصایی","قلب شیشه‌ای","تاج طلایی","الماس","سکه طلا","جوراب","جعبه هدیه","درختچه","آدم‌برفی","دستکش","فانوس","جام","گوی ققنوس","از همان ابتدا شروع کن: صفحه اصلی","میان چراغ‌های ریسه، جایی که هر سؤالی پاسخی دارد","جایی که می‌گوییم چه کسی هستیم","جایی که سرمایه‌گذاران خوش‌آمدند","جایی که شرکا خوش‌آمدند","میان چراغ‌های ریسه، جایی که روش‌شناسی توضیح داده می‌شود","جایی که پیشنهادهای ما هستند","در دفتر خودت","جایی که توضیح می‌دهیم چطور شروع کنی","پایین‌ترین بخش صفحه پرسش‌های متداول","در پانویس صفحه «درباره ما»","هدیه سال نو درست زیر درخت پنهان شده","میان چراغ‌های ریسه در صفحه سرمایه‌گذاران","پایین‌ترین بخش صفحه شرکا","جایی که پایه تصمیم‌های هوشمندانه ساخته می‌شود","پایین‌ترین بخش صفحه روش‌شناسی","دوباره در دفترت، این بار سمت چپ","پایین‌ترین بخش صفحه اصلی","خانه","درباره ما","سرمایه‌گذاران","شرکا","روش‌شناسی","دفتر"],"hi":[" (लंदन समय)"," / ","10 SPARK कुंजियाँ","पेड़ 2027 पूरा हुआ","पेड़ पूरा! खोलें →","पेड़ पूरा!","प्रोमो समाप्त","इसे अपने कार्यालय में सक्रिय करें। साथ में 🔑 10 SPARK कुंजियाँ उपहार में!","इसे अपने कार्यालय में सक्रिय करें। और 🔑 10 SPARK कुंजियाँ खज़ाने में आपका इंतज़ार कर रही हैं! (टेस्ट कोड, असली नहीं।)","सभी 18 उपहार इकट्ठे! आपका Secret Plan प्रोमो कोड:","मुख्य इनाम","दिन ","08.01 तक","दिन ","उपहार खोजें →","कोड जल्द ही यहाँ दिखाई देगा","मेरा पेड़","मेरा पेड़","उपहार सहेजा नहीं जा सका — पेज रीलोड करें और फिर से कोशिश करें।","अगला उपहार ","मेरा पेड़ खोलें →","आज का संकेत","आज का उपहार पहले से पेड़ पर है! अगला कल आएगा।","सभी 18 इकट्ठा करें — और यह आपका है","अभी तक नहीं मिला। संकेत: ","पेड़ पर सजावटें · 08.01 तक सभी 18 इकट्ठा करें — Secret Plan और 10 SPARK कुंजियाँ पाएँ","खुलेगा ","पेड़ के नीचे","इकट्ठे","छूटे हुए उपहार अभी भी इंतज़ार कर रहे हैं (","नारंगी गेंद","सुनहरी घंटी","अर्धचंद्र","सुनहरा तारा","हिमकण","कैंडी केन","काँच का दिल","सुनहरा मुकुट","हीरा","सोने का सिक्का","मोज़ा","उपहार बॉक्स","छोटा पेड़","स्नोमैन","दस्ताना","लालटेन","ट्रॉफी","फ़ीनिक्स गेंद","बिल्कुल शुरुआत से शुरू करें: होम पेज","झालर की रोशनी के बीच, जहाँ हर सवाल का जवाब है","जहाँ हम बताते हैं कि हम कौन हैं","जहाँ निवेशकों का स्वागत है","जहाँ भागीदारों का स्वागत है","झालर की रोशनी के बीच, जहाँ कार्यप्रणाली समझाई जाती है","जहाँ हमारे ऑफ़र हैं","आपके अपने कार्यालय में","जहाँ हम बताते हैं कि शुरुआत कैसे करें","FAQ पेज के बिल्कुल नीचे","«हमारे बारे में» पेज के फ़ुटर में","नए साल का उपहार ठीक पेड़ के नीचे छिपा है","निवेशक पेज पर झालर की रोशनी के बीच","भागीदार पेज के बिल्कुल नीचे","जहाँ समझदार फ़ैसलों की नींव बनती है","कार्यप्रणाली पेज के बिल्कुल नीचे","फिर से आपके कार्यालय में, बाईं ओर","होम पेज के बिल्कुल नीचे","होम","हमारे बारे में","निवेशक","भागीदार","कार्यप्रणाली","कार्यालय"],"ja":["（ロンドン時間）"," / ","SPARKキー10本","ツリー2027 完成","ツリー完成！開く →","ツリー完成！","キャンペーン終了","マイページで有効化してください。さらに🔑 SPARKキー10本をプレゼント！","マイページで有効化してください。さらに🔑 SPARKキー10本が宝物庫で待っています！（テスト用コードです）","18個のプレゼントをすべて集めました！あなたのSecret Planプロモコード：","メイン賞品","DAY ","08.01まで","DAY ","プレゼントを探す →","コードはまもなくここに表示されます","マイツリー","マイツリー","プレゼントを保存できませんでした。ページを再読み込みしてもう一度お試しください。","次のプレゼントまで ","マイツリーを開く →","今日のヒント","今日のプレゼントはもうツリーにあります！次は明日登場します。","18個すべて集めると、これがもらえます","まだ見つかっていません。ヒント：","ツリーのオーナメント · 08.01までに18個すべて集めて Secret Plan と SPARKキー10本をゲット","公開日 ","ツリーの下","収集済み","見逃したプレゼントがまだ待っています (","オレンジのボール","金のベル","三日月","金の星","雪の結晶","キャンディケイン","ガラスのハート","金の王冠","ダイヤモンド","金貨","靴下","ギフトボックス","小さなツリー","雪だるま","ミトン","ランタン","トロフィー","フェニックスのボール","まずは最初から：ホームページ","ガーランドの光の中、すべての質問に答えがある場所","私たちが何者かを語る場所","投資家を歓迎する場所","パートナーを歓迎する場所","ガーランドの光の中、メソドロジーを説明する場所","私たちのオファーがある場所","あなた自身のマイページ","始め方を説明する場所","FAQページのいちばん下","「会社概要」ページのフッター","新年のプレゼントはツリーのすぐ下に隠れています","投資家ページのガーランドの光の中","パートナーページのいちばん下","賢い判断の土台を作る場所","メソドロジーページのいちばん下","再びマイページ、今度は左側","ホームページのいちばん下","ホーム","会社概要","投資家","パートナー","メソドロジー","マイページ"],"ko":[" (런던 시간)"," / ","SPARK 열쇠 10개","트리 2027 완성","트리 완성! 열기 →","트리 완성!","프로모션 종료","내 오피스에서 활성화하세요. 그리고 🔑 SPARK 열쇠 10개를 선물로!","내 오피스에서 활성화하세요. 🔑 SPARK 열쇠 10개가 보물창고에서 기다리고 있어요! (테스트 코드, 실제 아님.)","선물 18개를 모두 모았어요! 나의 Secret Plan 프로모 코드:","메인 상품","DAY ","08.01까지","DAY ","선물 찾기 →","코드가 곧 여기에 표시됩니다","나의 트리","나의 트리","선물을 저장하지 못했어요 — 페이지를 새로고침하고 다시 시도하세요.","다음 선물까지 ","나의 트리 열기 →","오늘의 힌트","오늘의 선물은 이미 트리에 있어요! 다음 선물은 내일 나타나요.","18개를 모두 모으면 당신의 것","아직 찾지 못했어요. 힌트: ","트리 장식 · 08.01까지 18개를 모두 모으면 Secret Plan과 SPARK 열쇠 10개","오픈: ","트리 아래","모음","놓친 선물이 아직 기다리고 있어요 (","주황색 볼","황금 종","초승달","황금 별","눈송이","캔디케인","유리 하트","황금 왕관","다이아몬드","금화","양말","선물 상자","작은 트리","눈사람","벙어리장갑","랜턴","트로피","피닉스 볼","처음부터 시작하세요: 홈페이지","가랜드 불빛 사이, 모든 질문에 답이 있는 곳","우리가 누구인지 이야기하는 곳","투자자를 환영하는 곳","파트너를 환영하는 곳","가랜드 불빛 사이, 방법론을 설명하는 곳","우리의 제안이 있는 곳","바로 당신의 오피스","시작하는 방법을 설명하는 곳","FAQ 페이지 맨 아래","「회사 소개」 페이지 하단","새해 선물이 트리 바로 아래에 숨어 있어요","투자자 페이지의 가랜드 불빛 사이","파트너 페이지 맨 아래","현명한 결정의 기반을 만드는 곳","방법론 페이지 맨 아래","다시 당신의 오피스, 이번엔 왼쪽","홈페이지 맨 아래","홈","회사 소개","투자자","파트너","방법론","오피스"],"fil":[" (oras sa London)"," NG ","10 SPARK key","Kumpleto ang Puno 2027","Kumpleto ang puno! Buksan →","Kumpleto ang puno!","TAPOS NA ANG PROMO","I-activate ito sa iyong opisina. Dagdag pa ang 🔑 10 SPARK key bilang regalo!","I-activate ito sa iyong opisina. At naghihintay ang 🔑 10 SPARK key sa Treasury! (Test code, hindi totoo.)","Nakolekta mo ang lahat ng 18 regalo! Ang iyong Secret Plan promo code:","PANGUNAHING PREMYO","ARAW ","HANGGANG 08.01","Araw ","HANAPIN ANG REGALO →","Lalabas dito ang code sa lalong madaling panahon","AKING PUNO","Aking puno","Hindi na-save ang regalo — i-reload ang page at subukan ulit.","Susunod na regalo sa loob ng ","Buksan ang aking puno →","PAHIWATIG NG ARAW","Nasa puno na ang regalo ngayong araw! Lalabas ang susunod bukas.","Kolektahin ang lahat ng 18 — at iyo na ito","hindi pa nahahanap. Pahiwatig: ","palamuti sa puno · kolektahin ang lahat ng 18 bago mag-08.01 — makuha ang Secret Plan at 10 SPARK key","magbubukas sa ","sa ilalim ng puno","nakolekta","Naghihintay pa ang mga nalampasang regalo (","Kahel na bola","Gintong kampanilya","Gasuklay","Gintong bituin","Snowflake","Candy cane","Pusong salamin","Gintong korona","Diyamante","Gintong barya","Medyas","Kahon ng regalo","Maliit na puno","Snowman","Guwantes","Parol","Tropeo","Bola ng phoenix","Magsimula sa umpisa: ang home page","Sa gitna ng mga ilaw ng garland, kung saan may sagot ang bawat tanong","Kung saan ikinukuwento namin kung sino kami","Kung saan malugod na tinatanggap ang mga investor","Kung saan malugod na tinatanggap ang mga partner","Sa gitna ng mga ilaw ng garland, kung saan ipinapaliwanag ang metodolohiya","Kung nasaan ang aming mga alok","Sa sarili mong opisina","Kung saan ipinapaliwanag namin kung paano magsimula","Sa pinakaibaba ng FAQ page","Sa footer ng page na «Tungkol sa amin»","Nakatago ang regalo ng Bagong Taon sa ilalim mismo ng puno","Sa gitna ng mga ilaw ng garland sa page ng mga Investor","Sa pinakaibaba ng page ng mga Partner","Kung saan itinatayo ang pundasyon ng matatalinong desisyon","Sa pinakaibaba ng page ng Metodolohiya","Muli sa iyong opisina, sa kaliwa","Sa pinakaibaba ng home page","Home","Tungkol sa amin","Mga Investor","Mga Partner","Metodolohiya","Opisina"],"ka":[" (ლონდონის დროით)"," / ","10 SPARK გასაღები","ნაძვის ხე 2027 დასრულებულია","ნაძვის ხე სრულია! გახსნა →","ნაძვის ხე სრულია!","აქცია დასრულდა","გაააქტიურე შენს კაბინეტში. ასევე 🔑 10 SPARK გასაღები საჩუქრად!","გაააქტიურე შენს კაბინეტში. 🔑 10 SPARK გასაღები გელოდება საგანძურში! (სატესტო კოდი, არა ნამდვილი.)","შეგროვდა ყველა 18 საჩუქარი! შენი Secret Plan პრომოკოდი:","მთავარი პრიზი","დღე ","08.01-მდე","დღე ","საჩუქრის ძებნა →","კოდი მალე გამოჩნდება აქ","ჩემი ნაძვის ხე","ჩემი ნაძვის ხე","საჩუქრის შენახვა ვერ მოხერხდა — გადატვირთე გვერდი და სცადე თავიდან.","შემდეგ საჩუქრამდე ","ჩემი ნაძვის ხის გახსნა →","დღის მინიშნება","დღევანდელი საჩუქარი უკვე ნაძვის ხეზეა! შემდეგი ხვალ გამოჩნდება.","შეაგროვე ყველა 18 — და ეს შენია","ჯერ არ არის ნაპოვნი. მინიშნება: ","სათამაშო ნაძვის ხეზე · შეაგროვე ყველა 18 08.01-მდე — მიიღე Secret Plan და 10 SPARK გასაღები","გაიხსნება ","ნაძვის ხის ქვეშ","შეგროვებულია","გამოტოვებული საჩუქრები ჯერ კიდევ გელოდებიან (","ნარინჯისფერი ბურთი","ოქროს ზარი","ნახევარმთვარე","ოქროს ვარსკვლავი","ფიფქი","კანფეტის ჯოხი","მინის გული","ოქროს გვირგვინი","ბრილიანტი","ოქროს მონეტა","წინდა","საჩუქრის ყუთი","პატარა ნაძვი","თოვლის კაცი","ხელთათმანი","ფარანი","თასი","ფენიქსის ბურთი","დაიწყე თავიდან: მთავარი გვერდი","გირლანდის შუქებს შორის, სადაც ყველა კითხვას აქვს პასუხი","იქ, სადაც ვყვებით, ვინ ვართ","იქ, სადაც ინვესტორებს ელოდებიან","იქ, სადაც პარტნიორებს ელოდებიან","გირლანდის შუქებს შორის, სადაც მეთოდოლოგიას ხსნიან","იქ, სადაც ჩვენი შეთავაზებებია","შენს საკუთარ კაბინეტში","იქ, სადაც ვხსნით, როგორ დავიწყოთ","FAQ გვერდის ბოლოში","«ჩვენ შესახებ» გვერდის ქვედა ნაწილში","საახალწლო საჩუქარი პირდაპირ ნაძვის ხის ქვეშ იმალება","გირლანდის შუქებს შორის ინვესტორების გვერდზე","პარტნიორების გვერდის ბოლოში","იქ, სადაც ჭკვიანი გადაწყვეტილებების საფუძველი იქმნება","მეთოდოლოგიის გვერდის ბოლოში","ისევ შენს კაბინეტში, ოღონდ მარცხნივ","მთავარი გვერდის ბოლოში","მთავარი","ჩვენ შესახებ","ინვესტორებს","პარტნიორებს","მეთოდოლოგია","კაბინეტი"],"am":[" (በለንደን ሰዓት)"," / ","10 SPARK ቁልፎች","የ2027 ዛፍ ተጠናቋል","ዛፉ ተሟልቷል! ክፈት →","ዛፉ ተሟልቷል!","ፕሮሞው አብቅቷል","በቢሮዎ ውስጥ ያግብሩት። እንዲሁም 🔑 10 SPARK ቁልፎች በስጦታ!","በቢሮዎ ውስጥ ያግብሩት። 🔑 10 SPARK ቁልፎች በግምጃ ቤቱ ውስጥ ይጠብቁዎታል! (የሙከራ ኮድ፣ እውነተኛ አይደለም።)","ሁሉንም 18 ስጦታዎች ሰብስበዋል! የእርስዎ Secret Plan የፕሮሞ ኮድ፦","ዋና ሽልማት","ቀን ","እስከ 08.01","ቀን ","ስጦታውን ፈልግ →","ኮዱ በቅርቡ እዚህ ይታያል","የእኔ ዛፍ","የእኔ ዛፍ","ስጦታውን ማስቀመጥ አልተቻለም — ገጹን እንደገና ይጫኑ እና እንደገና ይሞክሩ።","ቀጣዩ ስጦታ በ ","የእኔን ዛፍ ክፈት →","የቀኑ ፍንጭ","የዛሬው ስጦታ አስቀድሞ ዛፉ ላይ ነው! ቀጣዩ ነገ ይታያል።","ሁሉንም 18 ይሰብስቡ — እና የእርስዎ ይሆናል","ገና አልተገኘም። ፍንጭ፦ ","በዛፉ ላይ ያሉ ጌጦች · ሁሉንም 18 እስከ 08.01 ይሰብስቡ — Secret Plan እና 10 SPARK ቁልፎች ያግኙ","ይከፈታል ","ከዛፉ ስር","ተሰብስቧል","ያመለጡ ስጦታዎች አሁንም ይጠብቃሉ (","ብርቱካናማ ኳስ","ወርቃማ ደወል","ጨረቃ","ወርቃማ ኮከብ","የበረዶ ቅንጣት","የከረሜላ በትር","የመስታወት ልብ","ወርቃማ ዘውድ","አልማዝ","የወርቅ ሳንቲም","ካልሲ","የስጦታ ሳጥን","ትንሽ ዛፍ","የበረዶ ሰው","ጓንት","ፋኖስ","ዋንጫ","የፊኒክስ ኳስ","ከመጀመሪያው ይጀምሩ፦ ዋናው ገጽ","በጌጥ መብራቶች መካከል፣ ለእያንዳንዱ ጥያቄ መልስ ባለበት","ማን እንደሆንን በምንናገርበት","ባለሀብቶች በሚቀበሉበት","አጋሮች በሚቀበሉበት","በጌጥ መብራቶች መካከል፣ ዘዴው በሚብራራበት","ቅናሾቻችን ባሉበት","በራስዎ ቢሮ ውስጥ","እንዴት እንደሚጀመር በምናብራራበት","በFAQ ገጹ ግርጌ ላይ","በ«ስለ እኛ» ገጹ ግርጌ","የአዲስ ዓመት ስጦታው በቀጥታ ከዛፉ ስር ተደብቋል","በባለሀብቶች ገጽ ላይ በጌጥ መብራቶች መካከል","በአጋሮች ገጹ ግርጌ ላይ","የብልህ ውሳኔዎች መሠረት በሚገነባበት","በዘዴ ገጹ ግርጌ ላይ","እንደገና በቢሮዎ ውስጥ፣ በግራ በኩል","በዋናው ገጽ ግርጌ ላይ","ዋና ገጽ","ስለ እኛ","ባለሀብቶች","አጋሮች","ዘዴ","ቢሮ"],"mn":[" (Лондоны цагаар)"," / ","10 SPARK түлхүүр","Гацуур 2027 бүрэн","Гацуур бүрэн! Нээх →","Гацуур бүрэн!","УРАМШУУЛАЛ ДУУССАН","Өөрийн кабинетад идэвхжүүлээрэй. Мөн 🔑 10 SPARK түлхүүр бэлгэнд!","Өөрийн кабинетад идэвхжүүлээрэй. 🔑 10 SPARK түлхүүр Эрдэнэсийн санд хүлээж байна! (Туршилтын код, жинхэнэ биш.)","18 бэлгийг бүгдийг цуглууллаа! Таны Secret Plan промо код:","ГОЛ ШАГНАЛ","ӨДӨР ","08.01 ХҮРТЭЛ","Өдөр ","БЭЛЭГ ХАЙХ →","Код удахгүй энд гарч ирнэ","МИНИЙ ГАЦУУР","Миний гацуур","Бэлгийг хадгалж чадсангүй — хуудсыг дахин ачаалаад дахин оролдоно уу.","Дараагийн бэлэг хүртэл ","Миний гацуурыг нээх →","ӨДРИЙН САНУУЛГА","Өнөөдрийн бэлэг гацуур дээр байна! Дараагийнх нь маргааш гарна.","18-ыг бүгдийг цуглуул — тэгвэл чинийх","хараахан олдоогүй. Сануулга: ","гацуур дээрх чимэглэл · 08.01-нээс өмнө 18-ыг бүгдийг цуглуулж Secret Plan болон 10 SPARK түлхүүр аваарай","нээгдэнэ ","гацуурын доор","цуглуулсан","Алдсан бэлгүүд хүлээж байна (","Улбар шар бөмбөг","Алтан хонх","Хавирган сар","Алтан од","Цасан ширхэг","Чихрэн таяг","Шилэн зүрх","Алтан титэм","Алмаз","Алтан зоос","Оймс","Бэлгийн хайрцаг","Жижиг гацуур","Цасан хүн","Бээлий","Дэнлүү","Цом","Галт шувууны бөмбөг","Хамгийн эхнээс эхэл: нүүр хуудас","Гирляндын гэрлүүдийн дунд, асуулт бүрт хариулт байдаг газар","Бид хэн бэ гэдгээ ярьдаг газар","Хөрөнгө оруулагчдыг хүлээдэг газар","Түншүүдийг хүлээдэг газар","Гирляндын гэрлүүдийн дунд, арга зүйг тайлбарладаг газар","Бидний саналууд байгаа газар","Өөрийн кабинетад","Хэрхэн эхлэхийг тайлбарладаг газар","FAQ хуудасны хамгийн доод хэсэгт","«Бидний тухай» хуудасны доод хэсэгт","Шинэ жилийн бэлэг яг гацуурын доор нуугдаж байна","Хөрөнгө оруулагчдын хуудасны гирляндын гэрлүүдийн дунд","Түншүүдийн хуудасны хамгийн доод хэсэгт","Ухаалаг шийдвэрийн суурийг тавьдаг газар","Арга зүйн хуудасны хамгийн доод хэсэгт","Дахин кабинетад чинь, гэхдээ зүүн талд","Нүүр хуудасны хамгийн доод хэсэгт","Нүүр","Бидний тухай","Хөрөнгө оруулагчид","Түншүүд","Арга зүй","Кабинет"]};
  var TRM = null; if (TRL[LG]) { TRM = {}; for (var ti = 0; ti < TRK.length; ti++) if (TRL[LG][ti]) TRM[TRK[ti]] = TRL[LG][ti]; }
  function T(ru, en){ return RU ? ru : ((TRM && TRM[en]) || en); }
  function lc1(s){ return s ? s.charAt(0).toLowerCase() + s.slice(1) : s; }
  /* /PHX-TREE-I18N */
  var NAMES = [['Оранжевый шар','Orange bauble'],['Золотой колокольчик','Golden bell'],['Месяц','Crescent moon'],['Золотая звезда','Golden star'],['Снежинка','Snowflake'],['Леденец','Candy cane'],['Стеклянное сердце','Glass heart'],['Корона','Golden crown'],['Бриллиант','Diamond'],['Золотая монета','Gold coin'],['Носок','Stocking'],['Подарок','Gift box'],['Ёлочка','Little tree'],['Снеговик','Snowman'],['Варежка','Mitten'],['Фонарик','Lantern'],['Кубок','Trophy'],['Шар феникса','Phoenix bauble']];
  var DAYS = [
   ['^/$','H',88,30,'Начни с главной страницы — с самого начала','Start at the very beginning: the home page'],
   ['^/faq/','.phx-ny-gar',63,60,'Среди огоньков гирлянды там, где на все вопросы есть ответы','Among the garland lights where every question has an answer'],
   ['^/about/','S1',6,20,'Там, где рассказывают, кто мы','Where we tell who we are'],
   ['^/investors/','S1',94,15,'Там, где ждут инвесторов','Where investors are welcome'],
   ['^/partners/','S1',5,25,'Там, где ждут партнёров','Where partners are welcome'],
   ['^/industry/','.phx-ny-gar',22,60,'Среди огоньков гирлянды там, где объясняют методологию','Among the garland lights where the methodology is explained'],
   ['^/$','.calcSection',95,8,'Там, где собраны наши предложения','Where our offers are'],
   ['^/account/?$','.cabContainer',50,1,'В твоём личном кабинете','In your own office'],
   ['^/$','.stepsSection',4,6,'Там, где рассказывают, как начать','Where we explain how to start'],
   ['^/faq/','F',90,10,'В самом низу страницы с вопросами','At the very bottom of the FAQ page'],
   ['^/about/','F',8,10,'В подвале страницы «О нас»','In the footer of the About page'],
   ['TREE','TREE',0,0,'Новогодний подарок прячется под самой ёлкой','The New Year gift is hiding right under the tree'],
   ['^/investors/','.phx-ny-gar',80,60,'Среди огоньков гирлянды на странице для инвесторов','Among the garland lights on the Investors page'],
   ['^/partners/','F',6,12,'В самом низу страницы для партнёров','At the very bottom of the Partners page'],
   ['^/$','.bulletSection',94,8,'Там, где строят основу для осознанных решений','Where the base for smart decisions is built'],
   ['^/industry/','F',92,12,'В самом низу страницы методологии','At the very bottom of the Methodology page'],
   ['^/account/?$','.cabContainer',3,60,'Снова в кабинете, но слева','In your office again, on the left'],
   ['^/$','F',50,8,'В самом низу главной страницы','At the very bottom of the home page']
  ];
  var SD=[[70.6,23.6],[68.6,31.8],[72.6,31.8],[65.9,40.1],[70.6,40.1],[75.2,40.1],[63.9,48.3],[70.6,48.3],[77.2,48.3],[61.9,56.6],[67.2,56.6],[73.2,56.6],[79.2,56.6],[60.0,64.9],[65.3,64.9],[70.6,64.9],[75.9,64.9],[81.2,64.9]];
  var SM=[[49.6,33.0],[44.5,40.1],[54.6,40.1],[38.2,47.2],[49.6,47.2],[60.9,47.2],[34.0,53.1],[49.6,53.1],[65.1,53.1],[28.6,59.0],[42.4,59.0],[56.7,59.0],[70.6,59.0],[23.5,64.9],[36.6,64.9],[49.6,64.9],[62.6,64.9],[75.6,64.9]];
  function img(i){ var k = i === 2 ? 11 : (i === 11 ? 2 : i); return B + 'o' + (k < 9 ? '0' : '') + (k + 1) + '.webp'; }
  function lday(){ var o = {}; new Intl.DateTimeFormat('en-GB', {timeZone:'Europe/London', year:'numeric', month:'2-digit', day:'2-digit'}).formatToParts(new Date()).forEach(function(x){ o[x.type] = x.value; }); return Date.UTC(+o.year, +o.month - 1, +o.day); }
  /* PHX-TREE-SRV 22.12.2026: server data from Вася — <script type="application/json" id="phx-tree-data">{today, collected[], gifts[{day,page,place,x,y}], reward}</script>; a find = POST /tree/collect, form field day=N (+ Yii CSRF). Without that block the tree works on local demo data as before. */
  var SRV = null;
  try { var se = document.getElementById('phx-tree-data'); if (se) SRV = JSON.parse(se.textContent); if (!SRV || !Array.isArray(SRV.collected)) SRV = null; else { SRV.collected = SRV.collected.map(Number); if (!Array.isArray(SRV.gifts) || !SRV.gifts.length) SRV.gifts = DAYS.map(function(D, i){ return D[1] === 'TREE' ? { day: i + 1, page: '/', place: 'TREE' } : { day: i + 1, page: D[0].replace(/^\^/, '').replace(/[$?]/g, ''), place: D[1], x: D[2], y: D[3] }; }); } } catch (e) { SRV = null; }
  function gday(d){
    if (!SRV) return DAYS[d - 1];
    for (var k = 0; k < SRV.gifts.length; k++) { var q = SRV.gifts[k]; if (+q.day === d) {
      var pg = q.page && q.page !== 'TREE' ? String(q.page) : '/', p = pg.replace(/\/+$/, '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      if (q.place === 'TREE' || q.page === 'TREE') return ['^' + p + '/?$', 'TREE', 0, 0, pg];
      return ['^' + p + '/?$', String(q.place || 'H'), +q.x || 50, +q.y || 50, pg];
    } }
    return null;
  }
  function rwCode(){ var r = SRV && SRV.reward; if (!r) return ''; var c = typeof r === 'object' ? (r.code || r.promo || '') : r; return String(c).replace(/[<>&"]/g, ''); }
  function srvTake(d){
    var pm = document.querySelector('meta[name="csrf-param"]'), tm = document.querySelector('meta[name="csrf-token"]'), tk = tm ? tm.content : '', body = { day: d };
    body[pm ? pm.content : '_csrf'] = tk;
    function undo(){ var i = SRV.collected.indexOf(d); if (i >= 0) SRV.collected.splice(i, 1); tick(); if (M && M.classList.contains('on')) build();
      var t = document.getElementById('phx-tree-t'); if (t) { t.innerHTML = '<div>' + T('Не удалось сохранить подарок — обновите страницу и попробуйте ещё раз.', 'Could not save the gift — reload the page and try again.') + '</div>'; t.classList.add('on'); clearTimeout(TT); TT = setTimeout(function(){ t.classList.remove('on'); }, 6000); } }
    fetch('/tree/collect', { method: 'POST', credentials: 'same-origin', headers: { 'X-CSRF-Token': tk, 'X-Requested-With': 'XMLHttpRequest' }, body: new URLSearchParams(body) })
      .then(function(r){ if (!r.ok) throw new Error('http ' + r.status); return r.text(); })
      .then(function(x){ var j = null; try { j = JSON.parse(x); } catch (e) {}
        if (j && (j.ok === false || j.success === false || j.error)) throw new Error('srv');
        if (j && Array.isArray(j.collected)) { SRV.collected = j.collected.map(Number); if (SRV.collected.indexOf(d) < 0) throw new Error('not saved'); }
        if (j && j.reward != null) SRV.reward = j.reward;
        tick(); if (M && M.classList.contains('on')) build(); })
      .catch(undo);
  }
  function today(){
    if (SRV && +SRV.today > 0) return +SRV.today;
    try { var q = location.search.match(/phxtreeday=(\d+)/); if (q) localStorage.setItem('phxTreeDay', q[1]); var o = localStorage.getItem('phxTreeDay'); if (o) return Math.max(1, Math.min(N, +o)); } catch (e) {}
    var d = Math.floor((lday() - START) / 864e5) + 1;
    return d < 1 ? 1 : d; /* TEST: before the start the test shows day 1 */
  }
  function got(){ if (SRV) return SRV.collected.slice(); try { return JSON.parse(localStorage.getItem('phxTree22') || '[]'); } catch (e) { return []; } }
  function save(a){ if (SRV) { SRV.collected = a.slice(); return; } try { localStorage.setItem('phxTree22', JSON.stringify(a)); } catch (e) {} }
  var TD = today(), ENDED = TD > N;
  var F = '"Nasalization Rg",Arial,sans-serif';
  var CSS = ''
  + '#phx-tree-btn{display:inline-flex;align-items:center;gap:6px;height:32px;padding:0 10px 0 6px;margin:0 8px;border-radius:16px;border:1px solid rgba(253,75,3,.55);background:rgba(253,75,3,.12);color:#FD4B03;font:11px/1 ' + F + ';letter-spacing:1px;cursor:pointer;position:relative;vertical-align:middle;box-shadow:0 0 12px rgba(253,75,3,.25)}'
  + '#phx-tree-btn img{height:24px;width:auto;filter:drop-shadow(0 0 4px rgba(253,75,3,.6))}#phx-tree-btn b{font-weight:400}'
  + '#phx-tree-btn i{position:absolute;top:-2px;right:-2px;width:9px;height:9px;border-radius:50%;background:#3ddc84;box-shadow:0 0 8px #3ddc84;display:none}#phx-tree-btn.new i{display:block}'
  + '#phx-tree-btn.fx{position:fixed;left:12px;bottom:70px;z-index:9990;background:#141418}'
  + '#phx-tree-cab{display:flex;align-items:center;gap:10px;margin:0 0 12px;padding:10px 12px;border-radius:16px;border:1.5px solid #FD4B03;background:radial-gradient(120% 90% at 50% 0%,#24160f,#141418 60%,#0d0d10);box-shadow:0 0 22px rgba(253,75,3,.35);color:#fff;cursor:pointer;font-family:' + F + ';position:relative}'
  + '#phx-tree-cab img{height:46px;filter:drop-shadow(0 0 6px rgba(253,75,3,.6))}#phx-tree-cab .t{font-size:9.5px;letter-spacing:2px;color:#FD4B03}#phx-tree-cab .n{font-size:18px;margin-top:3px}#phx-tree-cab .n small{font-size:11px;color:#b9b9c2}#phx-tree-cab .g{margin-left:auto;font-size:18px;color:#FD4B03}html.phx-day #phx-tree-cab{background:linear-gradient(160deg,#fcfbfb,#f2f0ee);border:.8px solid #ff9d1a;box-shadow:0 0 0 1px rgba(0,0,0,.12),0 18px 40px -22px #ff9d1a;color:#1c1c22}html.phx-day #phx-tree-cab .t{color:#db5800}html.phx-day #phx-tree-cab .n small{color:#6b6b75}html.phx-day #phx-tree-cab img{filter:drop-shadow(0 2px 4px rgba(0,0,0,.2))}html.phx-day #phx-tree-btn{background:#fff;border-color:rgba(253,75,3,.45);box-shadow:0 2px 8px rgba(253,75,3,.15)}'
  + '#phx-tree-m{position:fixed;inset:0;z-index:2147483600;background:rgba(5,5,8,.82);display:none;align-items:center;justify-content:center;font-family:' + F + '}#phx-tree-m.on{display:flex}'
  + '#phx-tree-m .bx{position:relative;width:min(1180px,94vw,155vh);aspect-ratio:16/9;border-radius:18px;overflow:hidden;border:1.5px solid #FD4B03;box-shadow:0 0 40px rgba(253,75,3,.45);background:#0d0d10}'
  + '#phx-tree-m .bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}'
  + '#phx-tree-m .s{position:absolute;width:3.4%;aspect-ratio:1;transform:translate(-50%,-50%)}'
  + '#phx-tree-m .s em{position:absolute;inset:12%;border-radius:50%;border:1.5px dashed rgba(255,190,140,.45);display:flex;align-items:center;justify-content:center;font-style:normal;font-size:clamp(8px,.8vw,11px);color:rgba(255,220,190,.75);background:rgba(10,10,14,.35)}'
  + '#phx-tree-m .s.td em{border-color:#FD4B03;color:#fff;animation:phxTp 1.4s ease-in-out infinite}@keyframes phxTp{50%{box-shadow:0 0 14px #FD4B03}}'
  + '#phx-tree-m .s img{position:absolute;left:50%;top:0;width:118%;transform:translateX(-50%);transform-origin:50% 0;animation:phxSw 3.2s ease-in-out infinite;filter:drop-shadow(0 4px 6px rgba(0,0,0,.6))}@keyframes phxSw{0%,100%{transform:translateX(-50%) rotate(-4deg)}50%{transform:translateX(-50%) rotate(4deg)}}'
  + '#phx-tree-m .star{position:absolute;width:9%;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle,rgba(255,180,80,.85),rgba(253,75,3,.35) 40%,transparent 70%);mix-blend-mode:screen;display:none;animation:phxSt 2s ease-in-out infinite}#phx-tree-m.all .star{display:block}@keyframes phxSt{50%{opacity:.6}}'
  + '#phx-tree-m .pn{position:absolute;left:0;top:0;bottom:0;width:46%;padding:4.2% 3.6%;box-sizing:border-box;background:linear-gradient(90deg,rgba(8,8,11,.92) 60%,rgba(8,8,11,0));color:#fff;display:flex;flex-direction:column}'
  + '#phx-tree-m .k{font-size:clamp(9px,.85vw,12px);letter-spacing:3px;color:#FD4B03}#phx-tree-m .h1{font-size:clamp(20px,2.6vw,36px);margin:.35em 0 .1em;letter-spacing:1px}'
  + '#phx-tree-m .cn{font-size:clamp(30px,4.4vw,62px);line-height:1;color:#FD4B03;text-shadow:0 0 18px rgba(253,75,3,.6)}#phx-tree-m .cn small{font-size:.42em;color:#c9cad2;text-shadow:none}'
  + '#phx-tree-m .lb{font-family:Arial,sans-serif;font-size:clamp(11px,.95vw,13px);color:#b9b9c2;margin-top:4px}'
  + '#phx-tree-m .rw{display:grid;grid-template-columns:repeat(9,1fr);gap:5px;margin:3.2% 0 2.4%}#phx-tree-m .rw span{aspect-ratio:1;border-radius:8px;background:rgba(255,255,255,.05);border:1px solid rgba(253,75,3,.25);display:flex;align-items:center;justify-content:center;font-size:10px;color:#6d6d78}#phx-tree-m .rw span img{width:78%;height:78%;object-fit:contain}#phx-tree-m .rw span.on{background:rgba(253,75,3,.15);border-color:#FD4B03;box-shadow:0 0 8px rgba(253,75,3,.4)}'
  + '#phx-tree-m .br{height:6px;border-radius:3px;background:#26262d;overflow:hidden}#phx-tree-m .br i{display:block;height:100%;background:linear-gradient(90deg,#ff7a2e,#FD4B03);box-shadow:0 0 10px rgba(253,75,3,.7)}'
  + '#phx-tree-m .dy{display:flex;justify-content:space-between;font-size:clamp(9px,.8vw,11px);letter-spacing:1.5px;color:#b9b9c2;margin:8px 0 0}'
  + '#phx-tree-m .hn{margin-top:auto;border:1px solid rgba(253,75,3,.35);border-radius:12px;padding:10px 12px;background:rgba(253,75,3,.07)}#phx-tree-m .hn em{display:block;font-style:normal;font-size:clamp(9px,.75vw,10px);letter-spacing:2px;color:#FD4B03;margin-bottom:4px}#phx-tree-m .hn p{margin:0;font-family:Arial,sans-serif;font-size:clamp(12px,1.05vw,15px);line-height:1.4;color:#f1f1f4}#phx-tree-m .hn p+p{margin-top:5px;font-size:clamp(11px,.9vw,13px);color:#b9b9c2}'
  + '#phx-tree-m .go{margin-top:12px;border:0;border-radius:10px;padding:12px;background:linear-gradient(180deg,#ff7a2e,#FD4B03);color:#fff;font:clamp(10px,.85vw,12px)/1 ' + F + ';letter-spacing:2px;cursor:pointer;box-shadow:0 4px 18px rgba(253,75,3,.5)}'
  + '#phx-tree-m .cd{margin-top:8px;padding:10px;border-radius:10px;border:1px dashed #FD4B03;text-align:center;font-size:clamp(14px,1.4vw,20px);letter-spacing:3px;color:#fff;background:rgba(0,0,0,.4)}'
  + '#phx-tree-m .x{position:absolute;top:10px;right:12px;width:34px;height:34px;border-radius:50%;border:1px solid rgba(255,255,255,.25);background:rgba(0,0,0,.45);color:#fff;font:20px/32px Arial;cursor:pointer;z-index:3}'
  + '@media (max-width:700px){#phx-tree-m .bx{width:min(100vw,56.25vh);aspect-ratio:9/16;border-radius:0;border:0}#phx-tree-m .s{width:7.4%}#phx-tree-m .star{width:16%}#phx-tree-m .pn{inset:0;width:auto;padding:14px 16px;background:linear-gradient(180deg,rgba(8,8,11,.9) 0,rgba(8,8,11,0) 26%,rgba(8,8,11,0) 66%,rgba(8,8,11,.95) 80%)}#phx-tree-m .h1{font-size:20px}#phx-tree-m .cn{font-size:34px}#phx-tree-m .rw{display:none}#phx-tree-m .lb{font-size:11px}#phx-tree-m .dy{margin-top:6px}#phx-tree-m .br{margin-top:8px}#phx-tree-btn{width:32px;height:32px;padding:0;margin:0 8px 0 0;gap:0;justify-content:center;border-radius:50%;flex:none}#phx-tree-btn img{height:22px}#phx-tree-btn b{position:absolute;bottom:-7px;left:50%;transform:translateX(-50%);font-size:8px;line-height:1.3;padding:0 4px;border-radius:6px;background:#FD4B03;color:#fff;white-space:nowrap;letter-spacing:0}#phx-tree-btn i{top:-1px;right:-1px;width:8px;height:8px}.siteHeader .mainItem:has(#phx-tree-btn){display:flex!important;align-items:center;width:auto!important;max-width:none!important}#phx-tree-m .hn{padding:8px 10px}#phx-tree-m .hn p{font-size:12px}#phx-tree-m .go{padding:11px}#phx-tree-m .s em{font-size:9px}}'
  + '.phx-gift{position:absolute;z-index:40;width:30px;height:30px;transform:translate(-50%,-50%);border:0;padding:0;background:none;cursor:pointer;pointer-events:auto;transform-origin:50% 0;animation:phxGs 4s ease-in-out infinite}.phx-gift img{width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 2px 3px rgba(0,0,0,.35));transition:filter .3s}.phx-gift:hover img{filter:drop-shadow(0 0 8px rgba(253,75,3,.9))}@keyframes phxGs{0%,100%{rotate:-3deg}50%{rotate:3deg}}.phx-gift.hg{transform:translate(-50%,0);width:24px;height:24px}.phx-gift.hg:before{content:"";position:absolute;left:50%;top:-10px;width:1px;height:12px;background:rgba(120,90,60,.7)}.phx-gift.ut{width:4.2%;height:auto;aspect-ratio:1;transform:translate(-50%,-92%);animation:phxUtP 1.6s ease-in-out infinite;z-index:5}.phx-gift.ut img{filter:drop-shadow(0 0 6px rgba(255,200,80,.95)) drop-shadow(0 0 14px rgba(253,75,3,.85))}@keyframes phxUtP{0%,100%{transform:translate(-50%,-92%) scale(1)}50%{transform:translate(-50%,-100%) scale(1.15)}}@media (max-width:700px){.phx-gift{width:26px;height:26px}.phx-gift.ut{width:8.5%}}'
  + '.phx-gfly{position:fixed;z-index:99999;width:46px;height:46px;pointer-events:none;transition:all .9s cubic-bezier(.5,-.3,.3,1)}.phx-gfly img{width:100%;height:100%;object-fit:contain}'
  + 'html.phx-treeon #phx-zoom,html.phx-treeon #phx-support-btn,html.phx-treeon .phx-gift:not(.ut){visibility:hidden!important}#phx-tree-t{position:fixed;left:50%;bottom:24px;transform:translate(-50%,140%);z-index:2147483601;display:flex;align-items:center;gap:10px;padding:10px 14px;border-radius:14px;border:1.5px solid #FD4B03;background:#141418;color:#fff;font:12px/1.3 ' + F + ';letter-spacing:1px;box-shadow:0 0 24px rgba(253,75,3,.5);transition:transform .4s;cursor:pointer}#phx-tree-t.on{transform:translate(-50%,0)}#phx-tree-t img{height:36px}#phx-tree-t b{color:#FD4B03;font-weight:400}';
  try { var sh = new CSSStyleSheet(); sh.replaceSync(CSS); document.adoptedStyleSheets = document.adoptedStyleSheets.concat([sh]); }
  catch (e) { var st = document.createElement('style'); st.id = 'phx-tree-css'; st.textContent = CSS; (document.head || document.documentElement).appendChild(st); }

  function count(){ return got().length; }
  function done(d){ return got().indexOf(d) >= 0; }
  function missed(){ var g = got(), r = []; for (var d = 1; d <= Math.min(TD, N); d++) if (g.indexOf(d) < 0) r.push(d); return r; }

  /* header icon */
  function btn(){
    var b = document.getElementById('phx-tree-btn');
    if (!b) {
      b = document.createElement('button'); b.id = 'phx-tree-btn'; b.type = 'button'; b.setAttribute('aria-label', 'PHOINEXES Tree');
      b.innerHTML = '<img src="' + img(12) + '" alt=""><b></b><i></i>';
      b.onclick = function(e){ e.preventDefault(); e.stopPropagation(); openM(); };
    }
    var l = [].slice.call(document.querySelectorAll('.siteHeader .langContainer, .cabHeader .langContainer, .siteHeader .mainItem .fileLink, .cabHeader .fileLink')).filter(function(x){ return x.offsetParent; })[0];
    var hub = null; /* 24.12.2026: the header hub stays hidden — the tree icon sits on its own next to the language switch (phones) */
    if (hub) { if (hub.firstElementChild !== b) hub.insertBefore(b, hub.firstChild); b.classList.remove('fx'); }
    else { if (l && b.nextElementSibling !== l) { l.parentNode.insertBefore(b, l); b.classList.remove('fx'); }
    if (!b.parentNode || (!l && !b.classList.contains('fx'))) { document.body.appendChild(b); b.classList.add('fx'); } }
    b.querySelector('b').textContent = count() + '/' + N;
    b.classList.toggle('new', !ENDED && missed().length > 0);
  }
  /* cabinet card under the Zoom card / Partner of the day */
  function cab(){
    var rc = document.querySelector('.cabRightContent'); var c = document.getElementById('phx-tree-cab');
    var hx0 = document.getElementById('phx-hubc'); if (!(hx0 && hx0.offsetParent) && (!rc || !rc.offsetParent || innerWidth <= 1000)) { if (c) c.remove(); return; }
    if (!c) { c = document.createElement('div'); c.id = 'phx-tree-cab'; c.onclick = openM; c.innerHTML = '<img src="' + img(12) + '" alt=""><div><div class="t">' + T('МОЯ ЁЛКА', 'MY TREE') + '</div><div class="n"></div></div><span class="g">→</span>'; }
    var hubc = document.getElementById('phx-hubc'); if (hubc) { if (hubc.firstElementChild !== c) hubc.insertBefore(c, hubc.firstChild); } else { var bef = rc.querySelector('.phx-pdfc') || rc.firstElementChild; if (bef && c.nextElementSibling !== bef) rc.insertBefore(c, bef); else if (!bef && c.parentNode !== rc) rc.appendChild(c); }
    var nh = count() + '<small> / ' + N + ' ' + T('собрано', 'collected') + '</small>' + (count() >= N ? '<br><span class="bd">🏅 ' + T('Ёлка 2027 собрана', 'Tree 2027 completed') + '</span>' : ''); var ne = c.querySelector('.n'); if (ne.dataset.v !== nh) { ne.dataset.v = nh; ne.innerHTML = nh; } /* 22.12.2026: written only when it changes (no redraw every tick) */
  }
  /* PHX-TREEFX 22.12.2026: lights that grow with the ornaments, star + confetti on 18/18, sound and sparks on a find, timer to the next gift, «Ёлка 2027 собрана» badge */
  var FXCSS = '#phx-tree-m .lt{position:absolute;width:.55%;aspect-ratio:1;border-radius:50%;transform:translate(-50%,-50%);background:#ffd27a;box-shadow:0 0 6px 2px rgba(255,190,90,.85),0 0 14px 4px rgba(253,120,30,.45);animation:phxLt 2.4s ease-in-out infinite;pointer-events:none;z-index:1}'
    + '#phx-tree-m .lt.c2{background:#ff8a4a;box-shadow:0 0 6px 2px rgba(255,120,60,.85),0 0 14px 4px rgba(253,75,3,.45)}#phx-tree-m .lt.c3{background:#fff3c4;box-shadow:0 0 6px 2px rgba(255,240,190,.9),0 0 14px 4px rgba(255,200,120,.4)}'
    + '@media (max-width:700px){#phx-tree-m .lt{width:1.2%}}@keyframes phxLt{0%,100%{opacity:.35;transform:translate(-50%,-50%) scale(.75)}50%{opacity:1;transform:translate(-50%,-50%) scale(1.15)}}'
    + '#phx-tree-m.all .star{animation:phxSt 2s ease-in-out infinite,phxStBig 1.6s ease-out 1}@keyframes phxStBig{0%{transform:translate(-50%,-50%) scale(.2);opacity:0}60%{transform:translate(-50%,-50%) scale(1.6);opacity:1}100%{transform:translate(-50%,-50%) scale(1)}}'
    + '#phx-tree-m .nx{margin-top:6px;font-size:clamp(9px,.8vw,11px);letter-spacing:1px;color:#ffb27a}html.phx-day #phx-tree-m .nx b,#phx-tree-m .nx b{color:#fff!important;font-weight:400;font-variant-numeric:tabular-nums}'
    + '#phx-tree-m .cf{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:6}#phx-tree-m .cf i{position:absolute;top:-4%;width:.8%;aspect-ratio:.5;border-radius:2px}'
    + '.phx-tspk{position:fixed;z-index:2147483646;width:6px;height:6px;border-radius:50%;pointer-events:none;transform:translate(-50%,-50%)}'
    + '#phx-tree-cab .bd{display:inline-block;margin-top:4px;padding:2px 8px;border-radius:999px;font-size:10px;letter-spacing:.5px;color:#1c1c22;background:linear-gradient(90deg,#ffd27a,#ff9d1a);box-shadow:0 0 10px rgba(255,157,26,.5)}';
  (function(){ var s = document.createElement('style'); s.id = 'phx-treefx'; s.textContent = FXCSS; (document.head || document.documentElement).appendChild(s); })();
  /* PHX-TREEINFO 22.12.2026: dates in the 18 cells, «main prize» card, click on an ornament = where and when it was found */
  function tDt(d){ var x = new Date(START + (d - 1) * 864e5); function p(v){ return (v < 10 ? '0' : '') + v; } return p(x.getUTCDate()) + '.' + p(x.getUTCMonth() + 1); }
  function tPg(d){ var D = gday(d), p0 = SRV && D ? D[4] : ''; D = D || DAYS[d - 1]; if (!D) return ''; if (D[1] === 'TREE') return T('под ёлкой', 'under the tree'); var p = (p0 || D[0].replace(/^\^/, '').replace(/[$?\\]/g, '')).replace(/\/+$/, '').toLowerCase();
    var mp = { '': ['Главная', 'Home'], '/faq': ['FAQ', 'FAQ'], '/about': ['О нас', 'About'], '/investors': ['Инвесторам', 'Investors'], '/partners': ['Партнёрам', 'Partners'], '/industry': ['Методология', 'Methodology'], '/account': ['Кабинет', 'Cabinet'] };
    return mp[p] ? T(mp[p][0], mp[p][1]) : p.replace(/[<>&"]/g, ''); }
  /* PHX-TREE-ZHINT 26.12.2026: clearer hint of the day — the page name, which part of the page (top / middle / bottom) and a «look closely» tip; never the exact spot */
  var ZX = {"de":["Seite","oberer Teil der Seite","Mitte der Seite","ganz unten auf der Seite","Das Geschenk ist klein und leuchtet sanft – scrolle langsam und schau genau an den Rändern."],"es":["Página","parte superior de la página","mitad de la página","al final de la página","El regalo es pequeño y brilla suavemente: desplázate despacio y mira con atención los bordes."],"fr":["Page","haut de la page","milieu de la page","tout en bas de la page","Le cadeau est petit et scintille doucement : fais défiler lentement et regarde bien les bords."],"it":["Pagina","parte alta della pagina","metà della pagina","in fondo alla pagina","Il regalo è piccolo e brilla piano: scorri lentamente e guarda bene ai bordi."],"pt":["Página","parte de cima da página","meio da página","no fim da página","O presente é pequeno e brilha suavemente — role devagar e olhe com atenção nas bordas."],"pl":["Strona","górna część strony","środek strony","sam dół strony","Prezent jest mały i delikatnie świeci — przewijaj powoli i patrz uważnie przy krawędziach."],"vi":["Trang","phần trên của trang","giữa trang","cuối trang","Món quà nhỏ và lấp lánh nhẹ — hãy cuộn chậm và nhìn kỹ các mép trang."],"ms":["Halaman","bahagian atas halaman","tengah halaman","paling bawah halaman","Hadiah itu kecil dan bersinar lembut — tatal perlahan dan lihat teliti di bahagian tepi."],"th":["หน้า","ส่วนบนของหน้า","กลางหน้า","ด้านล่างสุดของหน้า","ของขวัญมีขนาดเล็กและเรืองแสงเบาๆ — เลื่อนช้าๆ และมองที่ขอบให้ดี"],"ar":["الصفحة","الجزء العلوي من الصفحة","منتصف الصفحة","أسفل الصفحة تمامًا","الهدية صغيرة وتتوهج بلطف — مرّر ببطء وانظر جيدًا عند الأطراف."],"fa":["صفحه","بالای صفحه","وسط صفحه","پایین‌ترین قسمت صفحه","هدیه کوچک است و آرام می‌درخشد — آهسته اسکرول کنید و لبه‌ها را با دقت نگاه کنید."],"hi":["पेज","पेज का ऊपरी हिस्सा","पेज का बीच","पेज का सबसे निचला हिस्सा","उपहार छोटा है और हल्का चमकता है — धीरे-धीरे स्क्रॉल करें और किनारों पर ध्यान से देखें।"],"ja":["ページ","ページの上部","ページの中ほど","ページのいちばん下","ギフトは小さく、やさしく光っています。ゆっくりスクロールして、端のほうをよく見てください。"],"ko":["페이지","페이지 위쪽","페이지 중간","페이지 맨 아래","선물은 작고 은은하게 빛나요 — 천천히 스크롤하며 가장자리를 잘 살펴보세요."],"fil":["Pahina","itaas na bahagi ng pahina","gitna ng pahina","pinakaibaba ng pahina","Maliit ang regalo at mahinang kumikislap — mag-scroll nang dahan-dahan at tingnang mabuti ang mga gilid."],"ka":["გვერდი","გვერდის ზედა ნაწილი","გვერდის შუა ნაწილი","გვერდის ბოლო","საჩუქარი პატარაა და ნაზად ანათებს — ნელა ჩამოსქროლეთ და კარგად დააკვირდით კიდეებს."],"am":["ገጽ","የገጹ የላይኛው ክፍል","የገጹ መሃል","የገጹ መጨረሻ","ስጦታው ትንሽ ነው እና በቀስታ ያበራል — ቀስ ብለው ይሸብልሉ እና ጠርዞቹን በደንብ ይመልከቱ።"],"mn":["Хуудас","хуудасны дээд хэсэг","хуудасны дунд","хуудасны хамгийн доод хэсэг","Бэлэг жижиг бөгөөд зөөлөн гэрэлтдэг — аажмаар гүйлгэж, захуудыг сайн хараарай."]};
  function zHint(d){ try { var D = DAYS[d - 1]; if (!D || D[1] === 'TREE') return ''; var pl = D[1], y = +D[3] || 0, z = pl === 'F' ? 2 : ((pl === 'H' || pl === 'S1' || pl === '.phx-ny-gar' || (pl === '.cabContainer' && y < 30)) ? 0 : 1); var Z = ZX[LG] || null; var w = function(i, ru, en){ return RU ? ru : (Z ? Z[i] : en); }; return '<br><span class="zh">📍 ' + w(0, 'Страница', 'Page') + ': «' + tPg(d) + '» · ' + [w(1, 'верхняя часть страницы', 'top part of the page'), w(2, 'середина страницы', 'middle of the page'), w(3, 'самый низ страницы', 'very bottom of the page')][z] + '</span>'; /* 26.12.2026: «look closely» tip line removed */ } catch (e) { return ''; } }
  function tInfo(d){
    var g = got(), i = d - 1, h;
    if (g.indexOf(d) >= 0) h = '<img src="' + img(i) + '" alt=""><span><b>' + T(NAMES[i][0], NAMES[i][1]) + '</b> — ' + T('День ', 'Day ') + d + ' · ' + tPg(d) + ' · ' + tDt(d) + '</span>';
    else if (d > TD) h = '<span>' + T('День ', 'Day ') + d + ' · ' + T('откроется ', 'opens on ') + tDt(d) + '</span>';
    else h = '<span>' + T('День ', 'Day ') + d + ' · ' + tDt(d) + ' — ' + T('ещё не найден. Подсказка: ', 'not found yet. Hint: ') + lc1(T(DAYS[i][4], DAYS[i][5])) + '</span>';
    return h;
  }
  function tShow(d){
    if (!M) return; [].forEach.call(M.querySelectorAll('.rw span.sel'), function(x){ x.classList.remove('sel'); });
    var c = M.querySelector('.rw span[data-d="' + d + '"]'), ci = M.querySelector('.ci');
    if (c && ci && c.offsetParent) { c.classList.add('sel'); ci.innerHTML = tInfo(d); ci.classList.add('on'); return; }
    var t = document.getElementById('phx-tree-t'); if (!t) { t = document.createElement('div'); t.id = 'phx-tree-t'; document.body.appendChild(t); }
    t.onclick = function(){ t.classList.remove('on'); }; t.innerHTML = tInfo(d); t.classList.add('on'); clearTimeout(TT); TT = setTimeout(function(){ t.classList.remove('on'); }, 5000);
  }
  function tWire(){
    [].forEach.call(M.querySelectorAll('.rw span[data-d]'), function(c){ c.onclick = function(e){ e.stopPropagation(); tShow(+c.getAttribute('data-d')); }; });
    [].forEach.call(M.querySelectorAll('.s'), function(c, k){ if (c.querySelector('img')) { c.style.cursor = 'pointer'; c.onclick = function(e){ e.stopPropagation(); tShow(k + 1); }; } });
    var pn = M.querySelector('.pn'), rd = M.querySelector('.rwd'); if (pn && rd && pn.scrollHeight > pn.clientHeight + 2) rd.remove();
  }
  (function(){ var s = { textContent: '' }; s.textContent = ''
    + '#phx-tree-m .bx .cw{position:relative;height:0}#phx-tree-m .bx .rw span{flex-direction:column;gap:2px;cursor:pointer;background:#121217;transition:border-color .2s,box-shadow .2s}'
    + '#phx-tree-m .bx .rw span.on{background:rgba(52,24,10,.94)}#phx-tree-m .bx .rw span b{font-weight:400;font-size:clamp(10px,.9vw,12px);line-height:1;color:#8e8e9a!important}'
    + '#phx-tree-m .bx .rw span small{font-family:Arial,sans-serif;font-size:clamp(7px,.6vw,9px);line-height:1;letter-spacing:.2px;color:#6d6d78!important}#phx-tree-m .bx .rw span.on small{color:#ffb27a!important}'
    + '#phx-tree-m .bx .rw span img{width:62%;height:62%}#phx-tree-m .bx .rw span.fu{opacity:.55}#phx-tree-m .bx .rw span.tdc{border-color:#FD4B03;animation:phxTp 1.4s ease-in-out infinite}#phx-tree-m .bx .rw span.tdc b{color:#fff!important}'
    + '#phx-tree-m .bx .rw span:hover,#phx-tree-m .bx .rw span.sel{border-color:#ffb24a;box-shadow:0 0 10px rgba(255,157,26,.6);opacity:1}'
    + '#phx-tree-m .bx .ci{position:absolute;left:0;right:0;top:-6px;z-index:3;display:none;align-items:center;gap:8px;padding:7px 10px;border-radius:10px;border:1px solid rgba(255,178,74,.55);background:rgba(16,16,21,.97);box-shadow:0 6px 20px rgba(0,0,0,.5);font:clamp(11px,.9vw,13px)/1.35 Arial,sans-serif;color:#f1f1f4!important;text-align:left}'
    + '#phx-tree-m .bx .ci.on{display:flex}#phx-tree-m .bx .ci img{width:26px;height:26px;object-fit:contain;flex:none}#phx-tree-m .bx .ci b{font-weight:700;color:#ffb27a!important}'
    + '#phx-tree-m .bx .rwd{display:flex;align-items:center;gap:10px;margin-top:12px;padding:8px 12px;border-radius:12px;border:1px solid rgba(255,190,90,.45);background:linear-gradient(90deg,rgba(255,157,26,.16),rgba(18,18,23,.75));flex:none}'
    + '#phx-tree-m .bx .rwd .sp{width:clamp(32px,3.2vw,42px);aspect-ratio:1;flex:none;border-radius:9px;display:flex;align-items:center;justify-content:center;font-size:clamp(16px,1.6vw,22px);color:#fff!important;background:linear-gradient(145deg,#ff9d1a,#FD4B03);box-shadow:0 0 14px rgba(253,75,3,.6)}'
    + '#phx-tree-m .bx .rwd .ky{width:clamp(36px,3.6vw,48px);height:auto;flex:none;filter:drop-shadow(0 0 8px rgba(255,122,47,.55))}'
    + '#phx-tree-m .bx .rwd em{display:block;font-style:normal;font-size:clamp(8px,.7vw,10px);letter-spacing:2px;color:#FD4B03!important}#phx-tree-m .bx .rwd p{margin:2px 0;font:clamp(11px,1vw,14px)/1.25 Arial,sans-serif;color:#fff!important}#phx-tree-m .bx .rwd small{font:clamp(10px,.8vw,12px)/1.2 Arial,sans-serif;color:#b9b9c2!important}'
    + '#phx-tree-t img{height:30px}#phx-tree-t span{font-family:Arial,sans-serif;letter-spacing:0}#phx-tree-t b{font-weight:700}'
    + '@media (min-width:701px){#phx-tree-m .bx .pn{background:linear-gradient(90deg,rgba(8,8,11,.93) 74%,rgba(8,8,11,0))}}@media (max-width:700px){#phx-tree-m .bx .rwd{display:none}}';
    try { var sh = new CSSStyleSheet(); sh.replaceSync(s.textContent); document.adoptedStyleSheets = document.adoptedStyleSheets.concat([sh]); } catch (e) { var st = document.createElement('style'); st.id = 'phx-treeinfo'; st.textContent = s.textContent; (document.head || document.documentElement).appendChild(st); } })();
  var LP = {};
  function lightPts(mob){
    var key = mob ? 'm' : 'd'; if (LP[key]) return LP[key];
    var A = mob ? [49.6, 30, 68, 28] : [70.4, 16, 68, 12.6], seed = mob ? 7 : 3, pts = [];
    function rnd(){ seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    for (var k = 0; k < 72; k++) { var t = Math.sqrt(rnd()), y = A[1] + t * (A[2] - A[1]), hw = t * A[3]; pts.push([A[0] + (rnd() * 2 - 1) * hw * .9, y, Math.floor(rnd() * 3), (rnd() * 2.4).toFixed(2)]); }
    return (LP[key] = pts);
  }
  function lights(n, mob){ var p = lightPts(mob), m = Math.min(p.length, n * 4), h = ''; for (var k = 0; k < m; k++) h += '<i class="lt' + (p[k][2] ? ' c' + (p[k][2] + 1) : '') + '" style="left:' + p[k][0].toFixed(2) + '%;top:' + p[k][1].toFixed(2) + '%;animation-delay:-' + p[k][3] + 's"></i>'; return h; }
  function untilMid(){ var o = {}; new Intl.DateTimeFormat('en-GB', {timeZone:'Europe/London', hour:'2-digit', minute:'2-digit', second:'2-digit', hour12:false}).formatToParts(new Date()).forEach(function(x){ o[x.type] = x.value; }); var s = 86400 - ((+o.hour % 24) * 3600 + (+o.minute) * 60 + (+o.second)); function p(v){ return (v < 10 ? '0' : '') + v; } return p(Math.floor(s / 3600)) + ':' + p(Math.floor(s % 3600 / 60)) + ':' + p(s % 60); }
  var AC = null;
  function ding(){ try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); var t0 = AC.currentTime; [[1318.5, 0], [1975.5, .09], [2637, .18]].forEach(function(f){ var o = AC.createOscillator(), g = AC.createGain(); o.type = 'sine'; o.frequency.value = f[0]; g.gain.setValueAtTime(0, t0 + f[1]); g.gain.linearRampToValueAtTime(.13, t0 + f[1] + .01); g.gain.exponentialRampToValueAtTime(.0005, t0 + f[1] + .6); o.connect(g); g.connect(AC.destination); o.start(t0 + f[1]); o.stop(t0 + f[1] + .65); }); } catch (e) {} }
  function sparkle(x, y){ var cs = ['#ffd27a', '#ff9d1a', '#FD4B03', '#fff3c4']; for (var k = 0; k < 22; k++) (function(){ var s = document.createElement('i'), a = Math.random() * Math.PI * 2, r = 30 + Math.random() * 60, c = cs[k % 4]; s.className = 'phx-tspk'; s.style.left = x + 'px'; s.style.top = y + 'px'; s.style.background = c; s.style.boxShadow = '0 0 8px ' + c; document.body.appendChild(s); var an = s.animate([{ transform: 'translate(-50%,-50%) scale(1)', opacity: 1 }, { transform: 'translate(calc(-50% + ' + (Math.cos(a) * r).toFixed(1) + 'px),calc(-50% + ' + (Math.sin(a) * r + 20).toFixed(1) + 'px)) scale(.2)', opacity: 0 }], { duration: 700 + Math.random() * 500, easing: 'cubic-bezier(.2,.8,.3,1)' }); an.onfinish = function(){ s.remove(); }; })(); }
  function confetti(box){ var w = document.createElement('div'), cs = ['#FD4B03', '#ffd27a', '#ff9d1a', '#fff', '#3ddc84', '#b46bff'], h = ''; w.className = 'cf'; for (var k = 0; k < 90; k++) h += '<i style="left:' + (Math.random() * 100).toFixed(1) + '%;background:' + cs[k % cs.length] + '"></i>'; w.innerHTML = h; box.appendChild(w); [].forEach.call(w.children, function(c){ c.animate([{ transform: 'translateY(0) rotate(0)', opacity: 1 }, { transform: 'translateY(' + (box.offsetHeight * (1 + Math.random() * .2)) + 'px) rotate(' + (Math.random() * 900 - 450) + 'deg)', opacity: .9 }], { duration: 2200 + Math.random() * 1800, delay: Math.random() * 600, easing: 'cubic-bezier(.3,.1,.5,1)', fill: 'forwards' }); }); setTimeout(function(){ w.remove(); }, 4800); }
  var TMR;
  /* big window */
  var M;
  function openM(){ build(); M.classList.add('on'); document.documentElement.style.overflow = 'hidden'; document.documentElement.classList.add('phx-treeon'); }
  function closeM(){ if (M) M.classList.remove('on'); document.documentElement.style.overflow = ''; document.documentElement.classList.remove('phx-treeon'); }
  function build(){
    if (!M) { M = document.createElement('div'); M.id = 'phx-tree-m'; M.onclick = function(e){ if (e.target === M) closeM(); }; document.body.appendChild(M); document.addEventListener('keydown', function(e){ if (e.key === 'Escape') closeM(); }); }
    var mob = innerWidth <= 700, P = mob ? SM : SD, g = got(), n = g.length, all = n >= N;
    var h = '<div class="bx"><img class="bg" src="' + B + (mob ? 'bg-mob.webp' : 'bg-desk.webp') + '" alt="">';
    var star = mob ? [49.6, 24.3] : [70.2, 10.6];
    h += '<div class="star" style="left:' + star[0] + '%;top:' + star[1] + '%"></div>' + lights(n, mob);
    for (var i = 0; i < N; i++) { var d = i + 1, on = g.indexOf(d) >= 0;
      h += '<span class="s' + (!on && d === TD ? ' td' : '') + '" style="left:' + P[i][0] + '%;top:' + P[i][1] + '%">' + (on ? '<img src="' + img(i) + '" alt="' + T(NAMES[i][0], NAMES[i][1]) + '">' : '<em>' + d + '</em>') + '</span>'; }
    var G12 = SRV && g.indexOf(12) < 0 ? gday(12) : null, G12here = G12 && (G12[1] === 'TREE' || new RegExp(G12[0]).test(location.pathname)); /* 02.01.2027: tree gift shows wherever the tree opens */
    if (!ENDED && TD >= 12 && g.indexOf(12) < 0 && (!SRV || G12here)) { var U = mob ? [32.8, 74.3] : [63.0, 79.7]; h += '<button type="button" class="phx-gift ut" data-d="12" aria-label="Gift" style="left:' + U[0] + '%;top:' + U[1] + '%"><img src="' + img(11) + '" alt=""></button>'; }
    h += '<div class="pn"><div class="k">PHOINEXES TREE</div><div class="h1">' + (all ? T('Ёлка собрана!', 'Tree complete!') : T('Моя ёлка', 'My tree')) + '</div>';
    h += '<div class="cn">' + n + '<small> / ' + N + '</small></div><div class="lb">' + T('игрушек на ёлке · собери все 18 до 08.01 — Secret Plan и 10 ключей SPARK в подарок', 'ornaments on the tree · collect all 18 by 08.01 — get the Secret Plan and 10 SPARK keys') + '</div>';
    h += '<div class="rw">'; for (var j = 0; j < N; j++) h += '<span data-d="' + (j + 1) + '" class="' + (g.indexOf(j + 1) >= 0 ? 'on' : (j + 1 > TD ? 'fu' : (j + 1 === TD && !ENDED ? 'tdc' : ''))) + '">' + (g.indexOf(j + 1) >= 0 ? '<img src="' + img(j) + '" alt="">' : '<b>' + (j + 1) + '</b>') + '<small>' + tDt(j + 1) + '</small></span>'; h += '</div><div class="cw"><div class="ci"></div></div>';
    h += '<div class="br"><i style="width:' + Math.round(n / N * 100) + '%"></i></div><div class="dy"><span>' + (ENDED ? T('АКЦИЯ ЗАВЕРШЕНА', 'PROMO ENDED') : T('ДЕНЬ ', 'DAY ') + TD + T(' ИЗ ', ' OF ') + N) + '</span><span>' + T('ДО 08.01', 'UNTIL 08.01') + '</span></div>' + (!ENDED && TD < N && count() < N ? '<div class="nx">⏳ ' + T('Новый подарок через ', 'Next gift in ') + '<b class="tmr">' + untilMid() + '</b>' + T(' (по Лондону)', ' (London time)') + '</div>' : '');
    if (!all && !ENDED) h += '<div class="rwd"><span class="sp">?</span><img class="ky" src="https://vpozhar556-star.github.io/phoinexes-widget/cases/c1-vacuum.webp" alt=""><div><em>' + T('ГЛАВНЫЙ ПРИЗ', 'MAIN PRIZE') + '</em><p>Secret Plan + 🔑 ' + T('10 ключей SPARK', '10 SPARK keys') + '</p><small>' + T('Собери все 18 — получишь это', 'Collect all 18 — and it is yours') + '</small></div></div>';
    if (all) {
      h += '<div class="hn"><em>SECRET PLAN</em><p>' + T('Все 18 подарков собраны! Ваш промокод на Secret Plan:', 'All 18 gifts collected! Your Secret Plan promo code:') + '</p><div class="cd">' + (SRV ? (rwCode() || T('Код скоро появится здесь', 'The code will appear here soon')) : 'PHX-TEST-CODE') + '</div><p>' + (SRV ? T('Активируйте его в кабинете. А ещё 🔑 10 ключей SPARK в подарок!', 'Activate it in your cabinet. Plus 🔑 10 SPARK keys as a gift!') : T('Активируйте его в кабинете. А ещё 🔑 10 ключей SPARK уже ждут в Сокровищнице! (В тесте код ненастоящий.)', 'Activate it in your cabinet. Plus 🔑 10 SPARK keys are waiting in the Treasury! (Test code, not real.)')) + '</p></div>';
    } else if (!ENDED) {
      var ms = missed(), tdDone = g.indexOf(TD) >= 0;
      h += '<div class="hn"><em>' + T('ПОДСКАЗКА ДНЯ', 'HINT OF THE DAY') + '</em><p>' + (tdDone ? T('Сегодняшний подарок уже на ёлке! Следующий появится завтра.', 'Today\u2019s gift is already on the tree! The next one appears tomorrow.') : T(DAYS[TD - 1][4], DAYS[TD - 1][5]) + zHint(TD)) + '</p>';
      var old = ms.filter(function(x){ return x !== TD; });
      if (old.length) h += '<p>' + T('Пропущенные подарки ещё ждут (', 'Missed gifts are still waiting (') + old.length + '): ' + old.slice(0, 3).map(function(x){ return lc1(T(DAYS[x - 1][4], DAYS[x - 1][5])); }).join('; ') + (old.length > 3 ? '…' : '') + '</p>';
      h += '</div><button class="go" type="button">' + T('ИСКАТЬ ПОДАРОК →', 'FIND THE GIFT →') + '</button>';
    }
    h += '</div><button class="x" type="button" aria-label="Close">×</button></div>';
    M.innerHTML = h; M.classList.toggle('all', all);
    clearInterval(TMR); TMR = setInterval(function(){ var e = M.querySelector('.tmr'); if (!e || !M.classList.contains('on')) { clearInterval(TMR); return; } e.textContent = untilMid(); }, 1000);
    if (all && window.__phxTreeParty) { window.__phxTreeParty = 0; setTimeout(function(){ confetti(M.querySelector('.bx')); ding(); }, 250); }
    M.querySelector('.x').onclick = closeM; tWire(); var ug = M.querySelector('.phx-gift.ut'); if (ug) ug.onclick = function(e){ take(e); setTimeout(build, 1000); }; var go = M.querySelector('.go'); if (go) go.onclick = closeM;
  }
  /* hidden gifts on the pages */
  function place(sel){
    if (sel === 'H') return document.querySelector('section.hero') || document.querySelector('section');
    if (sel === 'F') return document.querySelector('footer') || [].slice.call(document.querySelectorAll('section')).pop();
    if (/^S\d/.test(sel)) { var ss = [].slice.call(document.querySelectorAll('section')).filter(function(s){ return s.offsetHeight > 150; }); return ss[Math.min(+sel.slice(1), ss.length - 1)]; }
    return document.querySelector(sel);
  }
  function gifts(){
    if (ENDED || !READY) return; var path = location.pathname, g = got();
    for (var d = 1; d <= Math.min(TD, N); d++) {
      var D = gday(d), ex = document.querySelector('.phx-gift:not(.ut)[data-d="' + d + '"]');
      if (!D || g.indexOf(d) >= 0 || !new RegExp(D[0]).test(path)) { if (ex) ex.remove(); continue; }
      if (ex) continue;
      var c = place(D[1]); if (!c || !c.getClientRects().length) continue;
      if (getComputedStyle(c).position === 'static') c.style.position = 'relative';
      var b = document.createElement('button'); b.type = 'button'; b.className = 'phx-gift' + (D[1] === '.phx-ny-gar' ? ' hg' : ''); b.setAttribute('data-d', d); b.setAttribute('aria-label', 'Gift');
      b.style.left = (D[1].indexOf('.cab') === 0 ? D[2] : Math.max(D[2], 10)) + '%'; b.style.top = D[3] + '%'; b.innerHTML = '<img src="' + img(d - 1) + '" alt="">';
      b.onclick = take; b.style.opacity = '0'; b.style.transition = 'opacity 1.4s'; c.appendChild(b); (function(x){ requestAnimationFrame(function(){ requestAnimationFrame(function(){ x.style.opacity = ''; }); }); })(b);
    }
  }
  function take(e){
    e.preventDefault(); e.stopPropagation();
    var b = e.currentTarget, d = +b.getAttribute('data-d'), r = b.getBoundingClientRect(), g = got();
    if (g.indexOf(d) < 0) { g.push(d); save(g); if (SRV) srvTake(d); }
    ding(); sparkle(r.left + r.width / 2, r.top + r.height / 2); if (got().length >= N) window.__phxTreeParty = 1;
    var fl = document.createElement('div'); fl.className = 'phx-gfly'; fl.innerHTML = '<img src="' + img(d - 1) + '" alt="">';
    fl.style.left = r.left + 'px'; fl.style.top = r.top + 'px'; document.body.appendChild(fl); b.remove();
    var t = document.getElementById('phx-tree-btn'), tr = t && t.offsetParent ? t.getBoundingClientRect() : {left: innerWidth / 2, top: 10};
    requestAnimationFrame(function(){ requestAnimationFrame(function(){ fl.style.left = tr.left + 'px'; fl.style.top = tr.top + 'px'; fl.style.transform = 'scale(.4) rotate(360deg)'; fl.style.opacity = '.3'; }); });
    setTimeout(function(){ fl.remove(); tick(); toast(d); }, 950);
  }
  var TT;
  function toast(d){
    var t = document.getElementById('phx-tree-t');
    if (!t) { t = document.createElement('div'); t.id = 'phx-tree-t'; t.onclick = function(){ t.classList.remove('on'); openM(); }; document.body.appendChild(t); }
    var n = count();
    t.innerHTML = '<img src="' + img(d - 1) + '" alt=""><div>+1 ' + T(NAMES[d - 1][0], NAMES[d - 1][1]) + '<br><b>' + n + ' / ' + N + '</b> · ' + (n >= N ? T('Ёлка собрана! Открыть →', 'Tree complete! Open →') : T('Открыть ёлку →', 'Open my tree →')) + '</div>';
    t.classList.add('on'); clearTimeout(TT); TT = setTimeout(function(){ t.classList.remove('on'); }, 6000);
    if (n >= N) setTimeout(openM, 1200);
  }
  /* gifts appear only after the page has fully loaded (+2.5 s) and fade in, so they can't be spotted while the page is still loading */
  var READY = false; function arm(){ setTimeout(function(){ READY = true; tick(); }, 2500); } if (document.readyState === 'complete') arm(); else addEventListener('load', arm);
  function tick(){ try { btn(); cab(); gifts(); } catch (e) {} }
  setInterval(tick, 1500); tick();
  /* PHX-TREEAUTO 23.12.2026: the tree window opens by itself once a day (London day) on the player's first visit, while the promo runs and the tree isn't complete; waits while another site window is open */
  (function(){ var K = 'phxTreeAuto', dk = String(lday()), tries = 0;
    try { if (localStorage.getItem(K) === dk) return; } catch (e) { return; }
    if (ENDED || count() >= N) return;
    function mark(){ try { localStorage.setItem(K, dk); } catch (e) {} }
    function busy(){ try { if (/modal-open/.test(document.body.className) || document.querySelector('.modal.show,.modal.in,.fancybox-container,[role=dialog][aria-modal=true]:not([hidden])')) return true; var e = document.elementFromPoint(innerWidth / 2, innerHeight / 2); for (; e && e !== document.body && e !== document.documentElement; e = e.parentElement) { if (e.id === 'phx-tree-m') return false; var s = getComputedStyle(e); if (s.position === 'fixed' && (+s.zIndex || 0) >= 50 && e.offsetWidth > innerWidth * .3 && e.offsetHeight > innerHeight * .3) return true; } } catch (x) {} return false; }
    function go(){ tries++; if (M && M.classList.contains('on')) { mark(); return; } if (busy()) { if (tries < 40) setTimeout(go, 1500); return; } mark(); openM(); }
    function arm2(){ setTimeout(go, 3500); } if (document.readyState === 'complete') arm2(); else addEventListener('load', arm2);
  })();
};
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', __phxTreeGo); else __phxTreeGo();
})();

/* PHX-TREE-LIVE 22.12.2026: header tree icon only on phones/tablets (desktop uses the cabinet card); hidden gifts blend into the dark site */
;(function(){ try { var c = '@media (min-width:1001px){#phx-tree-btn{display:none!important}}html:not(.phx-day) .phx-gift:not(.ut) img{opacity:.85!important;filter:brightness(.55) saturate(.75) sepia(.3) drop-shadow(0 1px 2px rgba(0,0,0,.6))!important}html:not(.phx-day) .phx-gift:not(.ut):hover img{opacity:1!important;filter:drop-shadow(0 0 8px rgba(253,75,3,.9))!important}'; var sh = new CSSStyleSheet(); sh.replaceSync(c); document.adoptedStyleSheets = document.adoptedStyleSheets.concat([sh]); } catch (e) { try { var st = document.createElement('style'); st.textContent = c; (document.head || document.documentElement).appendChild(st); } catch (x) {} } })();

/* PHX-DAYREL 22.12.2026: day-mode blocks from the test build — run only while day / night is switched on for this browser (PHX-DAYBETA) */
;(function () { if (!window.__phxDayOn) return;


/* PHX-DAYFIX 17.12.2026 (test): light (day) mode on the public pages — the dark blocks get light styles
   (market panel, left column, hero text area, plan slider, exchanges strip, winners hero) and the dark section
   pictures get their light day/ versions (made in Higgsfield). Night mode is not touched. */
;(function () { try {
  if (window.__phxDayFix) return; window.__phxDayFix = 1;
  var H = document.documentElement, G = 'https://vpozhar556-star.github.io/phoinexes-widget/day/';
  var CSS = 'html.phx-day .heroRate,html.phx-day .heroRate.phx-mk{background:#f6f3ef!important;border-right:1px solid rgba(60,40,25,.10)}' +
    'html.phx-day .phx-mk-box{background:#fff!important;background-image:linear-gradient(rgba(253,75,3,.06),rgba(255,255,255,0) 40%)!important;border:1px solid rgba(60,40,25,.12)!important;box-shadow:0 4px 14px rgba(60,40,25,.08)!important}' +
    'html.phx-day .phx-mk-box *{color:#2a2a2a}html.phx-day .phx-mk-box .phx-mk-v{color:#141414!important}' +
    'html.phx-day .heroRate .rateCard .inner{background:#fff!important;border:1px solid rgba(60,40,25,.12);box-shadow:0 3px 10px rgba(60,40,25,.07)}' +
    'html.phx-day .heroRate .rateCard .name{color:#6b6b6b!important}html.phx-day .heroRate .rateCard .value{color:#141414!important}' +
    'html.phx-day body section.hero .layoutItem.contentItem{background:linear-gradient(90deg,rgba(255,255,255,.88) 0%,rgba(255,255,255,.66) 42%,rgba(255,255,255,.12) 100%)!important}' +
    'html.phx-day body section.hero .contentItem .heroTitle{color:#161616!important;text-shadow:none!important}html.phx-day body section.hero .contentItem p{color:#4d4d4d!important}' +
    'html.phx-day body .hero .contentItem::after{background:#f6f3ef url("' + G + 'back-dark-left.webp") center top/cover no-repeat!important;border-right:1px solid rgba(60,40,25,.10)}' +
    'html.phx-day body .phx-pc-host{background:#fff!important}html.phx-day body .phx-pc-host i.bg{opacity:.5!important}' +
    'html.phx-day .phx-pc-host i.sh{background:linear-gradient(315deg,rgba(255,255,255,.94) 0%,rgba(255,255,255,.80) 28%,rgba(255,255,255,.45) 55%,rgba(255,255,255,.05) 85%,rgba(255,255,255,0) 100%)!important}' +
    'html.phx-day .phx-pc-host .nm{color:#161616!important;text-shadow:none!important}html.phx-day .phx-pc-host em{color:#5a5a5a!important}' +
    'html.phx-day .phx-pc-host span:not(.go){color:#1e1e1e!important}html.phx-day .phx-pc-host .ix{color:#8a8a8a!important}' +
    'html.phx-day body section.hero.phx-dz .layoutItem.dark.mainItem,html.phx-day body .layoutItem.dark{background:#fff!important;background-color:#fff!important;border-top:1px solid rgba(60,40,25,.10)}' +
    'html.phx-day body .layoutItem.dark .heroPartnersList img{filter:invert(1) brightness(.45)!important}' +
    'html.phx-day body .uh .hero{background:linear-gradient(120deg,#fff 0%,#fff3ea 45%,#ffd9c0 100%)!important;border:1px solid rgba(253,75,3,.22)!important;box-shadow:0 10px 30px rgba(253,75,3,.10)!important}' +
    'html.phx-day body .uh .hero h1{color:#151515!important}html.phx-day body .uh .hero p{color:#4a4a4a!important}html.phx-day body .uh .hero b{color:#FD4B03!important}' +
    'html.phx-day body .uh .hero .btn.gh{color:#2a2a2a!important;border-color:rgba(60,40,25,.25)!important;background:#fff!important}' +
    'html.phx-day body .uh .gc h3,html.phx-day body .uh .rc h3{color:#151515!important}' +
    /* step cards: «Шаг 1/2/3» readable on the light pictures */
    'html.phx-day body .countCard .cardCount{color:#1a1a1a!important;text-shadow:0 1px 10px rgba(255,255,255,.85)!important}' +
    /* inner pages: the date / New Year strip under the page banner */
    'html.phx-day body section.hero .heroAdd > .layoutItem:not(.dark){background:#fff!important;background-color:#fff!important;border-top:1px solid rgba(60,40,25,.10)}' +
    'html.phx-day body section.hero .datetimeContainer .time{color:#1a1a1a!important}html.phx-day body section.hero .datetimeContainer .date{color:#6b6b6b!important}';
  var st = document.createElement('style'); st.id = 'phxDayFix'; st.textContent = CSS; (document.head || H).appendChild(st);
  var NAMES = ['phx-s-back-management-1', 'phx-s-back-management-2', 'phx-s-back-management-3', 'phx-s-back-management-4', 'phx-s-back-about-c',
    'phx-s-back-investing', 'back-docs-1', 'phx-s-back-step-1', 'phx-s-back-step-2', 'phx-s-back-step-3', 'phx-s-back-bullet-1', 'phx-s-back-bullet-2',
    'phx-s-back-bullet-3', 'phx-s-back-bullet-4', 'phx-s-back-footer', 'back-footer-add', 'back-dark-left', 'phx-s-image-about', 'phx-s-back-about-2',
    'phx-s-image-advantage-1', 'phx-s-image-advantage-2', 'phx-s-back-program-1', 'phx-s-back-program-2'];
  var RX = new RegExp('/(' + NAMES.join('|') + ')\\.(?:webp|jpe?g|png)');
  var swap = function (full) {
    var on = H.classList.contains('phx-day');
    if (!on) {
      [].forEach.call(document.querySelectorAll('[data-phx-dimg]'), function (el) { var o = el.getAttribute('data-phx-dimg'); if (o) el.style.setProperty('background-image', o, 'important'); else el.style.removeProperty('background-image'); el.removeAttribute('data-phx-dimg'); });
      [].forEach.call(document.querySelectorAll('img[data-phx-dsrc]'), function (im) { im.src = im.getAttribute('data-phx-dsrc'); im.removeAttribute('data-phx-dsrc'); });
      return;
    }
    [].forEach.call(full ? document.querySelectorAll('body *') : document.querySelectorAll('[data-phx-dimg],[class*="phx-bg"],[style*="back-"],.sectionBack,.layoutLogoItem,img[src*="back-"]'), function (el) {
      if (el.tagName === 'IMG') { if (el.hasAttribute('data-phx-dsrc')) return; var s = el.getAttribute('src') || '', mi = RX.exec(s); if (mi && s.indexOf('/day/') < 0) { el.setAttribute('data-phx-dsrc', s); el.removeAttribute('srcset'); el.src = G + mi[1] + '.webp'; } return; }
      var cur = el.style.backgroundImage || '';
      if (cur.indexOf('/day/') > -1) return;
      var bi = cur && RX.test(cur) ? cur : getComputedStyle(el).backgroundImage; if (!bi || bi === 'none' || bi.indexOf('/day/') > -1) return;
      var m = RX.exec(bi); if (!m) return;
      /* the site sets some of these pictures later (lazy) — keep the newest night value to restore at night */
      el.setAttribute('data-phx-dimg', cur);
      el.style.setProperty('background-image', 'url("' + G + m[1] + '.webp")', 'important');
    });
  };
  var t = 0, later = function () { clearTimeout(t); t = setTimeout(function () { swap(true); }, 120); };
  var q = 0, quick = function () { if (q || !H.classList.contains('phx-day')) return; q = setTimeout(function () { q = 0; swap(false); }, 500); };
  var go = function () { swap(true); setTimeout(function () { swap(true); }, 1500); setTimeout(function () { swap(true); }, 5000); setInterval(quick, 2500); window.addEventListener('scroll', quick, { passive: true }); try { new MutationObserver(later).observe(H, { attributes: true, attributeFilter: ['class'] }); } catch (e) {} window.addEventListener('hashchange', function () { setTimeout(function () { swap(true); }, 600); }); };
  if (document.readyState !== 'loading') go(); else document.addEventListener('DOMContentLoaded', go);
} catch (e) {} })();

/* PHX-NBDAY 17.12.2026 (test): the "no blur" step gives glass panels a dense background colour. It was always dark,
   so in day mode the cabinet panels stayed black with dark text. Now the colour follows the theme:
   night keeps the dense dark colour, day gets dense white. Works whichever copy of the "no blur" step ran first. */
;(function () { try {
  if (window.__phxNbDay) return; window.__phxNbDay = 1;
  var css = document.createElement('style'); css.id = 'phx-nbday';
  css.textContent = 'html:not(.phx-day) [data-phx-nb]{background-color:var(--phx-nb)!important}' +
    'html.phx-day [data-phx-nb]{background-color:rgba(255,255,255,.92)!important}' +
    /* cabinet left column «Безопасность» card and the «Созвездие команды» invite card: light in day mode */
    'html.phx-day body .phx-sec{background:radial-gradient(140px 90px at 100% 0,rgba(253,75,3,.10),transparent 70%),#eeeff2!important;border-color:rgba(60,40,25,.12)!important;box-shadow:0 6px 20px rgba(60,40,25,.08)!important}' +
    'html.phx-day body .phx-cshome .pp b{color:#1a1a1a!important}html.phx-day body .phx-cshome .pp span{color:#5a5a62!important}html.phx-day body .phx-cshome .pp em{color:#e8590c!important}' +
    /* «Инвестировать»: New Year tabs — no dark plate behind the titles, the picture shows its top (title was cut), soft orange fill instead of grey */
    'html.phx-day.phx-inv body .planTabs>.tabsList a.phx-gl .linkInner::before,html.phx-day.phx-inv body .planTabs>.tabsList a.phx-nyr .linkInner::before{display:none!important}' +
    'html.phx-day.phx-inv body .planTabs>.tabsList a.phx-gl.phx-nyp{background-position:left top!important}' +
    'html.phx-day.phx-inv body .planTabs>.tabsList a.phx-gl.phx-nyp .phx-liq{background:linear-gradient(180deg,rgba(253,75,3,0),rgba(253,75,3,.10))!important;box-shadow:none!important;border:0!important}';
  (document.head || document.documentElement).appendChild(css);
  var fix = function () { try {
    if (!document.documentElement.classList.contains('phx-day')) return; /* night: keep the panels exactly as before */
    var all = document.body ? document.body.getElementsByTagName('*') : [], i, e, v;
    for (i = 0; i < all.length; i++) {
      e = all[i]; if (!e.__phxNb || (e.hasAttribute('data-phx-nb') && !e.style.getPropertyValue('background-color'))) continue;
      v = e.style.getPropertyValue('background-color'); if (!v) continue;
      e.style.removeProperty('background-color'); e.style.setProperty('--phx-nb', v); e.setAttribute('data-phx-nb', '');
    }
  } catch (x) {} };
  fix(); setInterval(fix, 2000);
} catch (e) {} })();

/* PHX-DAYPLAN 17.12.2026 (test): plan slider — Nova…Elysium still showed the dark site pictures in day mode;
   they get their light day/ versions (night restores the originals). */
;(function () { try {
  if (window.__phxDayPlan) return; window.__phxDayPlan = 1;
  var G = 'https://vpozhar556-star.github.io/phoinexes-widget/day/plan-', OK = /^(nova|helix|quantum|titan|genesis|elysium)$/;
  var run = function () { try {
    var day = document.documentElement.classList.contains('phx-day');
    [].forEach.call(document.querySelectorAll('.swiper-slide .planCard'), function (c) {
      var n = c.querySelector('.planHead .name'), im = c.querySelector('.imageContainer img'); if (!n || !im) return;
      var k = (n.textContent || '').trim().toLowerCase(); if (!OK.test(k)) return;
      if (day) { if (!im.getAttribute('data-phx-nsrc')) im.setAttribute('data-phx-nsrc', im.getAttribute('src') || ''); var u = G + k + '.webp'; if (im.getAttribute('src') !== u) { im.removeAttribute('srcset'); im.setAttribute('src', u); } im.style.setProperty('object-fit', 'cover', 'important'); im.style.setProperty('object-position', '93% 50%', 'important'); }
      else { var o = im.getAttribute('data-phx-nsrc'); if (o && im.getAttribute('src') !== o) { im.setAttribute('src', o); im.style.removeProperty('object-fit'); im.style.removeProperty('object-position'); } }
    });
  } catch (x) {} };
  var go = function () { run(); setInterval(run, 2500); try { new MutationObserver(run).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] }); } catch (x) {} };
  if (document.readyState !== 'loading') go(); else document.addEventListener('DOMContentLoaded', go);
} catch (e) {} })();

/* PHX-SNOWBG 18.12.2026 (test): day mode — snow stays on the page background only. The falling snow is drawn behind the
   panels (not over them), the page's own background (with the snowflake pattern) is moved one level down so the snow can sit
   between it and the panels, and the glass panels are solid white so no snowflakes show through them. Night is not touched. */
;(function () { try {
  if (window.__phxSnowBg) return; window.__phxSnowBg = 1;
  var H = document.documentElement, P = ['background-image', 'background-color', 'background-size', 'background-repeat', 'background-position', 'background-attachment'];
  var st = document.createElement('style'); st.id = 'phx-snowbg';
  st.textContent = 'html.phx-day #phx-ny-snow,html.phx-day canvas.phx-nysnow{z-index:-1!important}' +
    'html.phx-day.phx-sbg body{background:transparent!important}' +
    'html.phx-day [data-phx-nb]{background-color:#fff!important}';
  (document.head || H).appendChild(st);
  var last = null;
  var sync = function (force) { try {
    var day = H.classList.contains('phx-day'); if (!force && day === last) return; last = day;
    H.classList.remove('phx-sbg'); P.forEach(function (p) { H.style.removeProperty(p); });
    if (!day || !document.body) return;
    var cs = getComputedStyle(document.body);
    P.forEach(function (p) { H.style.setProperty(p, cs.getPropertyValue(p), 'important'); });
    /* 22.12.2026: only the snowflake tile is 220px — when the copied size list is shorter than the layer list, the gradients were tiled into 220px squares */
    var bi = cs.getPropertyValue('background-image'), dp = 0, nl = 1; for (var q = 0; q < bi.length; q++) { var ch = bi[q]; if (ch === '(') dp++; else if (ch === ')') dp--; else if (ch === ',' && !dp) nl++; }
    if (nl > 1 && /^\s*url\(/.test(bi)) { var sz = (cs.getPropertyValue('background-size') || '').split(','), ls = [(sz[0] || '220px 220px').trim()]; for (var q2 = 1; q2 < nl; q2++) ls.push('auto'); H.style.setProperty('background-size', ls.join(', '), 'important'); }
    H.classList.add('phx-sbg');
  } catch (x) {} };
  var go = function () {
    sync(true); setTimeout(function () { sync(true); }, 1500); setTimeout(function () { sync(true); }, 5000);
    try { new MutationObserver(function () { sync(false); }).observe(H, { attributes: true, attributeFilter: ['class'] }); } catch (x) {}
  };
  if (document.readyState !== 'loading') go(); else document.addEventListener('DOMContentLoaded', go);
} catch (e) {} })();

/* PHX-CONTACTDAY 18.12.2026 (test): «Контакты» in day mode — the address card had a dark shade with white text and the map
   block a grey frame; now a light shade with dark text and a white frame */
;(function () { try { if (window.__phxContactDay) return; window.__phxContactDay = 1; var s = document.createElement('style');
  s.textContent = 'html.phx-day body .contactsLocation .addressCard::before{background:linear-gradient(90deg,rgba(255,255,255,.88) 0%,rgba(255,255,255,.45) 55%,rgba(255,255,255,0) 100%)!important}' +
    'html.phx-day body .contactsLocation .addressCard,html.phx-day body .contactsLocation .addressCard p{color:#1a1a1a!important}html.phx-day body .contactsLocation .addressCard .itemLabel{color:#6b6b6b!important}' +
    'html.phx-day body .contactsMap{background:#fff!important}';
  (document.head || document.documentElement).appendChild(s); } catch (e) {} })();

/* PHX-HEROLOGO (test): cabinet balance banner in day mode shows the whole chip logo (was cut at the top), soft left edge */
(function(){
  if (document.getElementById('phx-herologo')) return;
  var s = document.createElement('style'); s.id = 'phx-herologo';
  s.textContent = "html.phx-day body .c.hero:not(#phx-zz)::before{background-size:auto 150%!important;background-position:100% 26%!important;background-repeat:no-repeat!important;-webkit-mask-image:linear-gradient(90deg,transparent 0,transparent 30%,#000 52%)!important;mask-image:linear-gradient(90deg,transparent 0,transparent 30%,#000 52%)!important}";
  (document.head || document.documentElement).appendChild(s);
})();

/* PHX-DAYPLAN2 (test): investors/partners plan calculator (.phx-ps) gets the light day/plan-*.webp pictures in day mode; grey left columns of plan sections become transparent */
(function(){
  if (window.__phxDayPlan2) return; window.__phxDayPlan2 = 1;
  var G = 'https://vpozhar556-star.github.io/phoinexes-widget/day/plan-', OK = /^(nova|helix|quantum|titan|genesis|elysium)$/i;
  var st = document.createElement('style'); st.id = 'phx-dayplan2';
  st.textContent = 'html.phx-day body .bulletSection .leftVisual:not(#phx-zz),html.phx-day body .plansTabsSection .leftVisual:not(#phx-zz){background-color:transparent!important;background-image:none!important}';
  (document.head || document.documentElement).appendChild(st);
  var run = function(){
    var day = document.documentElement.classList.contains('phx-day');
    [].forEach.call(document.querySelectorAll('.phx-ps .sl'), function(s){
      var im = s.querySelector('.im img'); if (!im) return;
      var b = [].filter.call(s.querySelectorAll('b'), function(x){ return OK.test((x.textContent || '').trim()); })[0];
      var src = im.getAttribute('src') || '', isDay = src.indexOf(G) === 0;
      if (day && b) {
        var u = G + b.textContent.trim().toLowerCase() + '.webp';
        if (src !== u) { if (!isDay) im.setAttribute('data-phx-nsrc', src); im.removeAttribute('srcset'); im.setAttribute('src', u); }
        im.style.setProperty('object-fit', 'cover'); im.style.setProperty('object-position', '72% 50%');
      } else if (isDay) {
        var o = im.getAttribute('data-phx-nsrc'); if (o) im.setAttribute('src', o);
        im.style.removeProperty('object-position');
      }
    });
  };
  setInterval(run, 700); run();
})();

/* PHX-DAYPLAN3 (test): cabinet Invest page, Medium tab (Nova…Elysium) gets the light day/plan-*.webp pictures in day mode, without the dark veil; night restores the originals */
(function(){
  if (window.__phxDayPlan3) return; window.__phxDayPlan3 = 1;
  var G = 'https://vpozhar556-star.github.io/phoinexes-widget/day/plan-', OK = /^(nova|helix|quantum|titan|genesis|elysium)$/i;
  var st = document.createElement('style'); st.id = 'phx-dayplan3';
  st.textContent = 'html.phx-day body .planListCard .imageContainer.phx-dayimg:not(#phx-zz){background:#f3efe9!important}html.phx-day body .planListCard .imageContainer.phx-dayimg:not(#phx-zz)::after{background:linear-gradient(90deg,rgba(255,255,255,.6) 0%,rgba(255,255,255,.2) 40%,rgba(255,255,255,0) 65%)!important}html.phx-day body .planListCard .imageContainer.phx-dayimg:not(#phx-zz) img{opacity:1!important;object-position:72% 50%!important}';
  (document.head || document.documentElement).appendChild(st);
  var run = function(){
    var day = document.documentElement.classList.contains('phx-day');
    [].forEach.call(document.querySelectorAll('.planListCard'), function(c){
      var n = c.querySelector('.planHead .name'), im = c.querySelector('.imageContainer img'); if (!n || !im) return;
      var k = (n.textContent || '').trim().toLowerCase(); if (!OK.test(k)) return;
      var box = im.parentNode, src = im.getAttribute('src') || '', u = G + k + '.webp';
      if (day) {
        if (src !== u) { if (src.indexOf(G) !== 0) im.setAttribute('data-phx-nsrc', src); im.removeAttribute('srcset'); im.setAttribute('src', u); }
        box.classList.add('phx-dayimg'); box.classList.remove('phx-pimgc');
      } else if (src.indexOf(G) === 0) {
        var o = im.getAttribute('data-phx-nsrc'); if (o) im.setAttribute('src', o);
        box.classList.remove('phx-dayimg');
      }
    });
  };
  setInterval(run, 800); run();
})();

/* PHX-ZOOMDAY 21.12.2026: light (day) version of the Zoom countdown card */
(function(){
  if (window.__phxZoomDay) return; window.__phxZoomDay = 1;
  var css = 'html.phx-day #phx-zoom{background:rgba(255,255,255,.94)!important;border-color:rgba(253,75,3,.35)!important;color:#1c1c22!important;box-shadow:0 10px 30px rgba(120,60,20,.18),0 0 0 1px rgba(253,75,3,.06)!important}'
  + 'html.phx-day #phx-zoom .hd,html.phx-day #phx-zoom .g em{color:#8a7f78!important}'
  + 'html.phx-day #phx-zoom .tt,html.phx-day #phx-zoom .lv{color:#1c1c22!important}'
  + 'html.phx-day #phx-zoom .fd{box-shadow:0 3px 0 #ead9cb,0 4px 10px rgba(120,60,20,.14)!important}'
  + 'html.phx-day #phx-zoom .fd .up,html.phx-day #phx-zoom .fd .fu{background:#fff5ee!important}'
  + 'html.phx-day #phx-zoom .fd .dn,html.phx-day #phx-zoom .fd .fb{background:#ffeadc!important}'
  + 'html.phx-day #phx-zoom .fd::after{background:#efd6c4!important}'
  + 'html.phx-day #phx-zoom .fd i{text-shadow:none!important}'
  + 'html.phx-day #phx-zoom .jn{color:#1c1c22!important}html.phx-day #phx-zoom .jn:hover,html.phx-day #phx-zoom.live .jn{color:#fff!important}'
  + 'html.phx-day #phx-zoom-x{color:#9a8f88!important}'
  + '@media (max-width:600px){html.phx-day #phx-zoom .jn{color:#fff!important}html.phx-day #phx-zoom-x{background:#fff!important;border-color:#ead9cb!important}}';
  var s = document.createElement('style'); s.id = 'phx-zoomday'; s.textContent = css;
  (document.head || document.documentElement).appendChild(s);
})();

/* PHX-DAYFIX2 22.12.2026 (test): light (day) mode contrast fixes from the review — cabinet (balance banner, «К активным депозитам», team orbit dots, constellation card, wallet / withdraw notes, plan names and calculator values on the Invest page), public pages (01–04 captions, «Наши предложения» plan card, footer, company card, roadmap boxes), the Zoom card, and light versions of the «Обучение», «Zoom» and «Победители» windows. In the cabinet the garland no longer hangs over the left and right columns. Night mode is not touched. */
;(function () { try {
  if (window.__phxDayFix2) return; window.__phxDayFix2 = 1;
  var CSS = "html.phx-cab2 body .cabLeftContent.cabLeftContent{overflow:visible!important;max-height:none!important;height:auto!important}#phx-case-cab.phx-clock,#phx-case-btn.phx-clock{position:relative;overflow:hidden;cursor:not-allowed}#phx-case-cab.phx-clock>*,#phx-case-btn.phx-clock>*{filter:blur(3px);opacity:.7}#phx-case-cab.phx-clock::after,#phx-case-btn.phx-clock::after{content:\"🔒 SOON\";position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:6px;background:rgba(10,10,14,.35);color:#fff;font:11px/1.2 \"Nasalization Rg\",Arial,sans-serif;letter-spacing:1.5px;text-align:center;z-index:2;pointer-events:none}html[lang^=ru] #phx-case-cab.phx-clock::after,html[lang^=ru] #phx-case-btn.phx-clock::after{content:\"🔒 СКОРО В ОБНОВЛЕНИИ\"}html.phx-day #phx-case-cab.phx-clock::after,html.phx-day #phx-case-btn.phx-clock::after{background:rgba(255,255,255,.45);color:#b83200;text-shadow:0 1px 0 #fff}#phx-clock-t{position:fixed;left:50%;bottom:24px;transform:translate(-50%,170%);z-index:2147483601;padding:10px 16px;border-radius:12px;border:1.5px solid #FD4B03;background:#141418;color:#fff;font:12px/1.35 \"Nasalization Rg\",Arial,sans-serif;letter-spacing:.5px;box-shadow:0 0 24px rgba(253,75,3,.5);transition:transform .35s;max-width:90vw;text-align:center}#phx-clock-t.on{transform:translate(-50%,0)}html.phx-day body .docSection .layoutItem.phx-hasimg:not(.docItem)::before{content:\"\"!important;display:block!important;position:absolute!important;inset:0!important;width:auto!important;height:auto!important;margin:0!important;transform:none!important;border-radius:inherit;background:linear-gradient(90deg,rgba(255,255,255,.93) 0%,rgba(255,255,255,.82) 55%,rgba(255,255,255,.35) 100%)!important;pointer-events:none;z-index:0!important}html.phx-day body .docSection .layoutItem.phx-hasimg:not(.docItem)>*{position:relative;z-index:1}html.phx-day body .pageWrapper .layoutItem.rightDarker::after,html.phx-day body .pageWrapper .layoutItem.leftDarker::after{background-color:transparent!important}html body .phx-d2 .c.hero::before{-webkit-mask-image:linear-gradient(90deg,transparent 0,rgba(0,0,0,.6) 14%,#000 32%)!important;mask-image:linear-gradient(90deg,transparent 0,rgba(0,0,0,.6) 14%,#000 32%)!important}@media (min-width:901px){html.phx-day.phx-day.phx-day body section.hero.phx-dz .layoutGrid.leftGraffiti,html.phx-day.phx-day.phx-day body section.hero.phx-dz .layoutGrid.rightGraffiti{background:transparent!important;box-shadow:none!important}html.phx-day.phx-day.phx-day body section.hero.phx-dz .layoutItem.phx-hday{-webkit-mask-image:linear-gradient(90deg,#000 72%,transparent 100%)!important;mask-image:linear-gradient(90deg,#000 72%,transparent 100%)!important;box-shadow:none!important}html.phx-day.phx-day.phx-day body section.hero.phx-dz .backItem.phx-hasimg{box-shadow:none!important}html.phx-day.phx-day.phx-day body section.hero.phx-dz .backItem.phx-hasimg .sectionBack{-webkit-mask-image:linear-gradient(90deg,transparent 0,rgba(0,0,0,.3) 22%,#000 55%)!important;mask-image:linear-gradient(90deg,transparent 0,rgba(0,0,0,.3) 22%,#000 55%)!important}}html.phx-day body .pageWrapper .textContainer b,html.phx-day body .pageWrapper .textContainer strong{color:#1c1c22!important;-webkit-text-fill-color:#1c1c22!important;opacity:1!important;visibility:visible!important}html.phx-nav .siteHeader .menuList a.phx-wnl .phx-ni,#phx-wn .sn .si{display:none!important}html.phx-day.phx-day.phx-day.phx-day body .pageWrapper .layoutItem:not(.phx-zz){box-shadow:0 10px 28px rgba(70,110,160,.07)!important}html.phx-day.phx-day.phx-day.phx-day body .pageWrapper .layoutItem.sectionHead:not(.textCard),html.phx-day.phx-day.phx-day.phx-day body .pageWrapper .layoutItem.sectionFoot,html.phx-day.phx-day.phx-day.phx-day body .pageWrapper .layoutItem.full-h{background:transparent!important;box-shadow:none!important;border-color:transparent!important;backdrop-filter:none!important}html.phx-day.phx-day.phx-day.phx-day body .pageWrapper .layoutItem.sectionHead:not(.textCard)>.phx-ny-cap,html.phx-day.phx-day.phx-day.phx-day body .pageWrapper .layoutItem.sectionFoot>.phx-ny-cap,html.phx-day.phx-day.phx-day.phx-day body .pageWrapper .layoutItem.full-h>.phx-ny-cap{display:none!important}html.phx-day.phx-day.phx-day.phx-day body .pageWrapper .aboutSection .layoutItem:not(.phx-hasimg):not(.layoutGrid){background:#fff!important;border-radius:0!important;box-shadow:none!important}html.phx-day.phx-day.phx-day.phx-day body .pageWrapper .aboutSection .layoutItem.textCard::after{display:none!important}html.phx-day body .stepsSection::after{background:linear-gradient(160deg,#ffffff,#f3f5f8)!important;box-shadow:inset 0 0 0 1px rgba(0,0,0,.07),0 10px 30px -18px rgba(253,75,3,.35)!important;border-radius:14px!important}html.phx-day body .stepsSection .layoutItem.backItem::after{background-color:rgba(255,255,255,.14)!important}@media (max-width:1000px){html body #phx-ny-sw{left:auto!important;right:16px!important;top:auto!important;bottom:86px!important}html body .phx-dn.fx{left:auto!important;right:58px!important;top:auto!important;bottom:86px!important}}@media (max-width:700px){html body #phx-zoom{transform:scale(.78)!important;transform-origin:0 100%!important}}@media (max-width:900px){html.phx-day.phx-day.phx-ny body section.hero.phx-dz .layoutItem.phx-hday{background-size:230% auto!important;background-position:0% 40%!important}}html.phx-day.phx-day.phx-day.phx-day.phx-day.phx-cab2 body .phx-d2 .c.hero{background:linear-gradient(120deg,#ff7a1f 0%,#fd4b03 45%,#c93300 100%)!important;border:0!important;box-shadow:0 20px 60px rgba(253,75,3,.28)!important}html.phx-day.phx-day.phx-day.phx-day.phx-day.phx-cab2 body .phx-d2 .c.hero:not(#phx-zz):not(#phx-zy)::before{background:url(https://vpozhar556-star.github.io/phoinexes-widget/phx-hero3.jpg) 70% 45%/cover no-repeat!important;opacity:1!important;filter:none!important}html.phx-day.phx-day.phx-day.phx-day.phx-day.phx-cab2 body .phx-d2 .c.hero::after{background:linear-gradient(180deg,rgba(16,5,1,.3) 0%,rgba(16,5,1,0) 45%)!important}html.phx-day.phx-day.phx-day.phx-day.phx-day.phx-cab2 body .phx-d2 .c.hero .phx-hfl{display:block!important;opacity:.3!important;mix-blend-mode:normal!important;filter:none!important}html.phx-day.phx-day.phx-day.phx-day.phx-day.phx-cab2 body .phx-d2 .c.hero .kk{color:rgba(255,255,255,.85)!important;-webkit-text-fill-color:rgba(255,255,255,.85)!important}html.phx-day.phx-day.phx-day.phx-day.phx-day.phx-cab2 body .phx-d2 .c.hero .v{color:#fff!important;-webkit-text-fill-color:#fff!important;text-shadow:0 2px 3px rgba(80,20,0,.55),0 6px 28px rgba(110,25,0,.45)!important}html.phx-day.phx-day.phx-day.phx-day.phx-day.phx-cab2 body .phx-d2 .c.hero .sm{color:rgba(255,255,255,.9)!important;-webkit-text-fill-color:rgba(255,255,255,.9)!important}html.phx-day.phx-day.phx-day.phx-day.phx-day.phx-cab2 body .phx-d2 .c.hero .sm b{color:#fff!important;-webkit-text-fill-color:#fff!important}html.phx-day.phx-day.phx-day.phx-day.phx-day.phx-cab2 body .phx-d2 .c.hero .bt a,html.phx-day.phx-day.phx-day.phx-day.phx-day.phx-cab2 body .phx-d2 .c.hero .bt a.b1{background:rgba(12,6,8,.46)!important;color:#fff!important;-webkit-text-fill-color:#fff!important;border:1.2px solid rgba(255,255,255,.55)!important;box-shadow:0 4px 14px rgba(0,0,0,.25),inset 0 1px 0 rgba(255,255,255,.18)!important;text-shadow:0 1px 3px rgba(0,0,0,.55)!important}html.phx-day.phx-day.phx-day.phx-day.phx-day.phx-cab2 body .phx-d2 .c.hero .w1{fill:rgba(255,255,255,.09)!important}html.phx-day.phx-day.phx-day.phx-day.phx-day.phx-cab2 body .phx-d2 .c.hero .w2{fill:rgba(120,25,0,.22)!important}html body .planSlider .planCard .imageContainer img[src*=\"plan-\"][src*=\"plan-nova.\"]{object-position:93% 50%!important}html body .planSlider .planCard .imageContainer img[src*=\"plan-\"][src*=\"plan-helix.\"]{object-position:93% 50%!important}html body .planSlider .planCard .imageContainer img[src*=\"plan-\"][src*=\"plan-quantum.\"]{object-position:93% 50%!important}html body .planSlider .planCard .imageContainer img[src*=\"plan-\"][src*=\"plan-titan.\"]{object-position:93% 50%!important}html body .planSlider .planCard .imageContainer img[src*=\"plan-\"][src*=\"plan-genesis.\"]{object-position:93% 50%!important}html body .planSlider .planCard .imageContainer img[src*=\"plan-\"][src*=\"plan-elysium.\"]{object-position:93% 50%!important}html body .planSlider .planCard .imageContainer img[src*=\"plan-\"][src*=\"plan-prometheus.\"]{object-position:92% 50%!important}html body .planSlider .planCard .imageContainer img[src*=\"plan-\"][src*=\"plan-supreme.\"]{object-position:93% 50%!important}html body .planSlider .planCard .imageContainer img[src*=\"plan-\"][src*=\"plan-solaris.\"]{object-position:92% 50%!important}html body .planSlider .planCard .imageContainer img[src*=\"plan-\"][src*=\"plan-firebird.\"]{object-position:93% 50%!important}html body .planSlider .planCard .imageContainer img[src*=\"plan-\"][src*=\"plan-wildfire.\"]{object-position:93% 50%!important}html body .planSlider .planCard .imageContainer img[src*=\"plan-\"][src*=\"plan-alfa.\"]{object-position:93% 50%!important}html body .planSlider .planCard .imageContainer img[src*=\"plan-\"][src*=\"plan-enigma.\"]{object-position:93% 50%!important}html body .planSlider .planCard .imageContainer img[src*=\"plan-\"][src*=\"plan-pulsar.\"]{object-position:93% 50%!important}html body .planSlider .planCard .imageContainer img[src*=\"plan-\"][src*=\"plan-prime.\"]{object-position:92% 50%!important}html body .planSlider .planCard .imageContainer img[src*=\"plan-\"][src*=\"plan-triumph.\"]{object-position:93% 50%!important}html body .planSlider .planCard .imageContainer img[src*=\"plan-\"][src*=\"plan-titanus.\"]{object-position:94% 50%!important}html body .planSlider .planCard .imageContainer img[src*=\"plan-\"][src*=\"plan-vacuum.\"]{object-position:86% 50%!important}html body .planSlider .planCard .imageContainer img[src*=\"plan-\"][src*=\"plan-skyline.\"]{object-position:88% 50%!important}html body .planSlider .planCard .imageContainer img[src*=\"plan-\"][src*=\"plan-radiance.\"]{object-position:86% 50%!important}html body .planSlider .planCard .imageContainer img[src*=\"plan-\"][src*=\"plan-aurora.\"]{object-position:82% 50%!important}html body .planSlider .planCard .imageContainer img[src*=\"plan-\"][src*=\"plan-eternity.\"]{object-position:83% 50%!important}html.phx-day body a.themeBtn.light{background:linear-gradient(180deg,#ff7a2e,#FD4B03)!important;color:#fff!important;-webkit-text-fill-color:#fff!important;border-color:transparent!important;box-shadow:0 6px 18px -6px rgba(253,75,3,.55)!important;opacity:1!important}html body .investingSection .textCard.phx-tx{padding-top:24px!important;padding-bottom:14px!important}@media (min-width:901px){html.phx-day.phx-day.phx-ny body section.hero.phx-dz .layoutItem.phx-hday{background-size:170% auto!important;background-position:0% 45%!important}}html.phx-day body .layoutItem:not(.layoutGrid)::before{background-image:none!important}html.phx-day.phx-day.phx-day body section.hero.phx-dz .layoutItem.rightGraffiti{background-color:transparent!important}html:not(.phx-day) .phx-gift:not(.ut) img{opacity:.85!important;filter:brightness(.55) saturate(.75) sepia(.3) drop-shadow(0 1px 2px rgba(0,0,0,.6))!important}html:not(.phx-day) .phx-gift:not(.ut):hover img{opacity:1!important;filter:drop-shadow(0 0 8px rgba(253,75,3,.9))!important}html.phx-day #phx-zoom .hl .h{background:linear-gradient(90deg,#0b6b47,#12a35a 60%,#0f8a5f)!important;-webkit-background-clip:text!important;background-clip:text!important}html.phx-day #phx-zoom .hl .sb{color:#5a5a62!important}html.phx-day body .proposalCard.btnCard a.themeBtn,html.phx-day body .phx-ps .rs a.go{background:#FD4B03!important;color:#fff!important;box-shadow:0 6px 18px rgba(253,75,3,.35)!important}html.phx-day body .advantageCard.phx-hasimg > .logo{display:none!important}html.phx-day body .preambleSection .textTitle{color:#1c1c22!important}html.phx-day body .affiliatePanel .levelList .levelCard:not(.phx-l1){background:radial-gradient(90% 90% at 50% 110%,rgba(253,75,3,.16),rgba(253,75,3,0) 70%),linear-gradient(180deg,#fff,#fff4ec)!important;border:1px solid rgba(253,75,3,.22)!important;box-shadow:0 6px 18px rgba(60,40,25,.08)!important}html.phx-day body .affiliatePanel .levelList .levelCard:not(.phx-l1) .percent{color:#e8590c!important;text-shadow:none!important}html.phx-day body .affiliatePanel .levelList .levelCard:not(.phx-l1) .level{color:#6b6b75!important}html.phx-day body .phx-lkN{color:#7a2e0e!important}html.phx-day body .sectionHead.layoutItem{background:rgba(255,255,255,.92)!important;border-radius:14px!important;box-shadow:0 6px 20px rgba(60,40,25,.07)!important}html.phx-day .c.hero::after{background:linear-gradient(90deg,rgba(255,250,246,.9) 0%,rgba(255,250,246,.72) 34%,rgba(255,250,246,0) 58%)!important}html.phx-day .c.hero .lft .kk{color:#b8360a!important}html.phx-day .c.hero .bt a:not(:first-child){background:#fff!important;color:#b83200!important;border:1px solid rgba(253,75,3,.35)!important;text-shadow:none!important;box-shadow:0 2px 8px rgba(120,60,20,.10)!important}html.phx-day .c.k.acc .ft a.phx-gd{color:#c2410c!important;background:#fff3ec!important;border-color:rgba(253,75,3,.55)!important}html.phx-day .orbit circle.tr{stroke:rgba(60,44,32,.2)!important}html.phx-day .orbit .rg circle:not(.on){fill:#e7cdbd!important}html.phx-day body .phx-cspost .pp{background:rgba(255,255,255,.94)!important;border-color:rgba(60,40,25,.12)!important;box-shadow:0 10px 30px rgba(60,40,25,.12)!important}html.phx-day body .phx-cspost .pp b{color:#1a1a1a!important}html.phx-day body .phx-cspost .pp span{color:#5a5a62!important}html.phx-day body .phx-cspost .pp em{color:#e8590c!important}html.phx-day .partnersInfo .infoItem.phx-soft::before{filter:brightness(0)!important;opacity:.45!important}html.phx-day .phx-nwm{color:#7a2e0e!important;background:#fff3ec!important}html.phx-day .phx-nwm b{color:#1a1a1a!important}html.phx-day .phx-nwm i{color:#e8590c!important}html.phx-day .phx-wmh{color:#7a2e0e!important;background:#fff3ec!important}html.phx-day .phx-wmh b{color:#1a1a1a!important}html.phx-day .phx-wmh b.g{color:#0f8a5f!important}html.phx-day body .tabContent .calcResultLine .value span,html.phx-day body .tabContent .planListCard .planHead .profit{filter:brightness(.62) saturate(1.5)!important}html.phx-day body #plans-pulse .planHead .name,html.phx-day body #plans-pulsepro .planHead .name,html.phx-day body #phx-ny .planHead .name{color:#fff!important;-webkit-text-fill-color:#fff!important;text-shadow:0 2px 12px rgba(0,0,0,.75),0 0 3px rgba(0,0,0,.6)!important}html.phx-day body #plans-pulse .planHead .profit,html.phx-day body #plans-pulsepro .planHead .profit,html.phx-day body #phx-ny .planHead .profit{text-shadow:0 1px 8px rgba(0,0,0,.7)!important}html.phx-day body .planCharItem .themeIcon::before,html.phx-day.phx-inv body .planCharItem .themeIcon::before{filter:brightness(.55) saturate(1.6)!important}html.phx-day.phx-inv body .planCharItem .themeIcon{box-shadow:inset 0 0 0 1px rgba(120,50,10,.2)!important}html.phx-day body a.phx-mine span{color:#0f6b4a!important}html.phx-day.phx-inv body .planTabs>.tabsList a .linkInner{text-shadow:0 0 10px rgba(255,255,255,.95),0 0 3px #fff!important}html.phx-day body .countCard .cardCaption{color:#1f1f1f!important;text-shadow:0 0 10px rgba(255,255,255,.95),0 0 3px #fff!important}html.phx-day body .calcSection .planCard .planHead .profit{color:#c2410c!important;text-shadow:0 0 8px rgba(255,255,255,.9),0 0 2px #fff!important}html.phx-day body .calcSection .planCard .planCharItem .value{color:#1a1a1a!important;text-shadow:0 0 8px rgba(255,255,255,.95),0 0 2px #fff!important}html.phx-day body .calcSection .planCard .planCharItem .caption{color:#4a4a52!important;text-shadow:0 0 8px rgba(255,255,255,.95),0 0 2px #fff!important}html.phx-day body .investingSection .layoutItem.half-h .textContainer p{color:#3d3d45!important}html.phx-day body footer .footerBullet.mainItem{background:linear-gradient(135deg,#fff 0%,#fff3ec 100%)!important}html.phx-day body footer .footerBullet.mainItem .heroTitle{color:#161616!important;text-shadow:none!important}html.phx-day body footer .footerBullet .bulletText p{color:#4d4d4d!important}html.phx-day body footer .textItem{background-color:rgba(255,255,255,.72)!important}html.phx-day body footer .textItem .textContainer p{color:#3d3d45!important}html.phx-day body footer .copyrightItem .copyright{color:#2b2b31!important;text-shadow:0 0 8px #fff,0 0 3px #fff!important}html.phx-day body .docSection .phx-hasimg .textItem *{text-shadow:0 0 8px #fff,0 0 3px #fff,0 0 14px #fff!important}html.phx-day body .docSection .phx-hasimg .textItem span{color:#b33a00!important}html.phx-day body .roadmapSection .sectionHead,html.phx-day body .roadmapSection .sectionFoot{background:rgba(255,255,255,.94)!important;border-radius:14px!important;box-shadow:0 6px 20px rgba(60,40,25,.08)!important}html.phx-day body #phx-zoom:not(#phx-zz):not(#phx-zy){background:radial-gradient(120% 90% at 50% 0%,#fff1e6 0%,#fff 62%)!important;color:#1c1c22!important;box-shadow:0 10px 30px rgba(120,60,20,.18),0 0 0 1px rgba(253,75,3,.10)!important}html.phx-day body #phx-zoom:not(#phx-zz):not(#phx-zy)::before{opacity:.45!important;filter:none!important}html.phx-day body #phx-zoom:not(#phx-zz):not(#phx-zy) .hd .lb{background:linear-gradient(180deg,#2a1a10 30%,#c2410c)!important;-webkit-background-clip:text!important;background-clip:text!important}html.phx-day body #phx-zoom:not(#phx-zz):not(#phx-zy) .fd{box-shadow:0 3px 0 #ead9cb,0 0 8px rgba(253,75,3,.15)!important}html.phx-day body #phx-zoom:not(#phx-zz):not(#phx-zy) .fd::after{background:#f3dccb!important}html.phx-day body #phx-zoom:not(#phx-zz):not(#phx-zy) .fd i{background:linear-gradient(180deg,#fff,#fff1e6)!important;text-shadow:none!important}html.phx-day body #phx-zoom:not(#phx-zz):not(#phx-zy) b.c{text-shadow:none!important}html.phx-day body #phx-zoom:not(#phx-zz):not(#phx-zy) .clk em,html.phx-day body #phx-zoom:not(#phx-zz):not(#phx-zy) .g em{color:#8a7f78!important}html.phx-day body #phx-zoom:not(#phx-zz):not(#phx-zy) > button{color:#9a8f88!important}html.phx-day body #phx-zoom:not(#phx-zz):not(#phx-zy) .phx-zdate{text-shadow:none!important}html.phx-day #phx-ln{background:radial-gradient(ellipse at 50% 0%,rgba(253,75,3,.10),rgba(0,0,0,0) 60%),rgba(246,243,239,.97)!important;color:#26262c!important}html.phx-day #phx-ln .hd h2{color:#1a1a1a!important}html.phx-day #phx-ln .hd p{color:#6b6b75!important}html.phx-day #phx-ln .x{background:#fff!important;color:#1a1a1a!important;border-color:rgba(253,75,3,.5)!important}html.phx-day #phx-ln .x:hover{background:#fd4b03!important;color:#fff!important}html.phx-day #phx-ln .sw,html.phx-day #phx-ln .lgs{background:#fff!important;border-color:rgba(253,75,3,.3)!important}html.phx-day #phx-ln .lgs{color:#c2410c!important}html.phx-day #phx-ln .sw button:not(.on){color:#3a3a42!important}html.phx-day #phx-ln .sw button:not(.on):hover{background:rgba(253,75,3,.08)!important;color:#1a1a1a!important}html.phx-day #phx-ln .ddb{background:#fff!important;color:#1a1a1a!important}html.phx-day #phx-ln .ddl{background:#fff!important;box-shadow:0 18px 50px rgba(60,40,25,.18)!important}html.phx-day #phx-ln .ddl button{color:#2a2a30!important}html.phx-day #phx-ln .ddl button:hover{background:rgba(253,75,3,.08)!important;color:#1a1a1a!important}html.phx-day #phx-ln .ddl button.on{background:linear-gradient(90deg,rgba(253,75,3,.16),rgba(253,75,3,.04))!important;color:#1a1a1a!important}html.phx-day #phx-ln .fl{box-shadow:0 0 0 1px rgba(0,0,0,.14)!important}html.phx-day #phx-ln .pl{background:#fff!important;border-color:rgba(253,75,3,.22)!important;box-shadow:0 12px 36px rgba(60,40,25,.12)!important}html.phx-day #phx-ln .pt{color:#1a1a1a!important}html.phx-day #phx-ln .pt b{color:#c2410c!important;background:rgba(253,75,3,.08)!important}html.phx-day #phx-ln .dl{color:#c2410c!important;background:rgba(253,75,3,.06)!important}html.phx-day #phx-ln .dl:hover{background:#fd4b03!important;color:#fff!important}html.phx-day #phx-ln .yl a{color:#c2410c!important}html.phx-day #phx-ln .ls button{background:#fff!important;color:#2a2a30!important;border-color:rgba(253,75,3,.2)!important;box-shadow:0 4px 14px rgba(60,40,25,.06)!important}html.phx-day #phx-ln .ls button.on{background:linear-gradient(180deg,#fff3ec,#fff)!important;border-color:#ff7a2e!important;box-shadow:0 0 0 1px #ff7a2e,0 8px 22px rgba(253,75,3,.18)!important}html.phx-day #phx-ln .ls span{color:#1f1f25!important}html.phx-day #phx-ln .ls em{-webkit-text-stroke:1px rgba(253,75,3,.45)!important}html.phx-day #phx-ln .ft a{background:#fff!important;color:#1f1f25!important}html.phx-day #phx-ln .ft a:hover{background:#fff3ec!important}html.phx-day #phx-zh{background:radial-gradient(ellipse at 50% 0%,rgba(253,75,3,.10),rgba(0,0,0,0) 60%),rgba(246,243,239,.985)!important;color:#26262c!important}html.phx-day #phx-zh .hd h2,html.phx-day #phx-zh .in h3,html.phx-day #phx-zh .tm b,html.phx-day #phx-zh .idl b,html.phx-day #phx-zh .zn b,html.phx-day #phx-zh .rc .m b{color:#1a1a1a!important}html.phx-day #phx-zh .hd p,html.phx-day #phx-zh .idl,html.phx-day #phx-zh .rc .m span{color:#6b6b75!important}html.phx-day #phx-zh .x{background:#fff!important;color:#1a1a1a!important;border-color:rgba(253,75,3,.5)!important}html.phx-day #phx-zh .x:hover{background:#fd4b03!important;color:#fff!important}html.phx-day #phx-zh .card{background:#fff!important;border-color:rgba(253,75,3,.22)!important;box-shadow:0 12px 36px rgba(60,40,25,.12)!important}html.phx-day #phx-zh .ct,html.phx-day #phx-zh .in .s,html.phx-day #phx-zh .cd .l,html.phx-day #phx-zh .cd .dg small,html.phx-day #phx-zh .zn sup,html.phx-day #phx-zh .idl button{color:#c2410c!important}html.phx-day #phx-zh .in .ab,html.phx-day #phx-zh .tm{color:#3d3d45!important}html.phx-day #phx-zh .cd .dg{color:#1a1a1a!important}html.phx-day #phx-zh .cd .dg b{background:linear-gradient(180deg,#fff,#fff1e6)!important;border-color:rgba(253,75,3,.35)!important}html.phx-day #phx-zh .cd .dg i{color:#e8590c!important}html.phx-day #phx-zh .bt .b{color:#b8360a!important;background:#fff!important}html.phx-day #phx-zh .bt .t{color:#1a1a1a!important;background:#fff!important}html.phx-day #phx-zh .zn div,html.phx-day #phx-zh .hw div{background:#fff!important;border-color:rgba(60,40,25,.10)!important;color:#3d3d45!important}html.phx-day #phx-zh .zn div.me{background:rgba(61,220,151,.10)!important;border-color:rgba(15,138,95,.45)!important}html.phx-day #phx-zh .rc .v{background:#fff!important;border-color:rgba(253,75,3,.22)!important}html.phx-day #phx-zh .rc .sn{background:#fff3ec!important;color:#c2410c!important}html.phx-day #phx-zh .em{color:#6b6b75!important;border-color:rgba(60,40,25,.18)!important}html.phx-day .phx-zft{color:#c2410c!important;background:#fff3ec!important}html.phx-day .phx-zft:hover{color:#1a1a1a!important}html.phx-day #phx-wn{background:radial-gradient(80% 60% at 70% 0%,rgba(253,75,3,.10),transparent 60%),#f6f3ef!important;color:#1c1c22!important}html.phx-day #phx-wn .top{background:rgba(255,255,255,.94)!important;border-bottom-color:rgba(253,75,3,.22)!important}html.phx-day #phx-wn .lo{color:#1a1a1a!important}html.phx-day #phx-wn .tb button{color:#6b6b75!important}html.phx-day #phx-wn .tb button.on{color:#1a1a1a!important}html.phx-day #phx-wn .sn a{color:#5a5a62!important}html.phx-day #phx-wn .sn a:hover{color:#1a1a1a!important}html.phx-day #phx-wn .sn a.on{color:#e8590c!important}html.phx-day #phx-wn .x{background:#fff!important;color:#1a1a1a!important}html.phx-day #phx-wn .x:hover{background:#e8420a!important;color:#fff!important}html.phx-day #phx-wn .st{background:linear-gradient(90deg,rgba(253,75,3,.06) 1px,transparent 1px) 0 0/22px 22px,linear-gradient(0deg,rgba(253,75,3,.06) 1px,transparent 1px) 0 0/22px 22px,#fff!important;box-shadow:0 6px 20px rgba(60,40,25,.08)!important}html.phx-day #phx-wn .st b{color:#e8590c!important;text-shadow:none!important}html.phx-day #phx-wn .st small{color:#6b6b75!important}html.phx-day #phx-wn .ft button:not(.on){background:#fff!important;color:#2a2a30!important}html.phx-day #phx-wn .cd{background:#fff!important;border-color:rgba(253,75,3,.2)!important;box-shadow:0 6px 18px rgba(60,40,25,.08)}html.phx-day #phx-wn .cd .ev{color:#7a7a84!important}html.phx-day #phx-wn .cd .pz{color:#d9480f!important}html.phx-day #phx-wn .cd .tx.fg,html.phx-day #phx-wn .cd .tx.fg .nm{color:#fff!important}html.phx-day #phx-wn .cd .tx.fg .ev{color:#e6ddd7!important}html.phx-day #phx-wn .cd .tx.fg .pz{color:#ffb347!important}html.phx-day #phx-wn .rc{background:#fff!important;border-color:rgba(253,75,3,.22)!important;box-shadow:0 8px 24px rgba(60,40,25,.08)!important}html.phx-day #phx-wn .rc>small,html.phx-day #phx-wn .th,html.phx-day #phx-wn .rw .n,html.phx-day #phx-wn .lg{color:#8a8a94!important}html.phx-day #phx-wn .th{border-bottom-color:rgba(0,0,0,.08)!important}html.phx-day #phx-wn .rw .w{color:#2a2a30!important}html.phx-day #phx-wn .rw .s{color:#d9480f!important}html.phx-day #phx-wn .rw.g1 .n{color:#c99400!important}html.phx-day #phx-wn .rw.g2 .n{color:#7d8799!important}html.phx-day #phx-wn .rw.g3 .n{color:#c26a2a!important}html.phx-day #phx-wn .av{background-color:#fff3ec!important;color:#d9480f!important}html.phx-day #phx-wn .fh h2{color:#1a1a1a!important}html.phx-day #phx-wn .fh p,html.phx-day #phx-wn .pd .w,html.phx-day #phx-wn .lgp .li p,html.phx-day #phx-wn .tm i,html.phx-day #phx-wn .shl{color:#6b6b75!important}html.phx-day #phx-wn .pd{background:radial-gradient(120% 90% at 50% 0%,color-mix(in srgb,var(--c) 22%,transparent),#fff 70%)!important}html.phx-day #phx-wn .pd.p1 .pl{color:#c99400!important}html.phx-day #phx-wn .lgp .li em,html.phx-day #phx-wn .nl small{color:#3a3a42!important}html.phx-day #phx-wn .ctr,html.phx-day #phx-wn .cf{background:#fff!important}html.phx-day #phx-wn .cf b{color:#d9480f!important}html.phx-day #phx-wn .srch{background:#fff!important;color:#1a1a1a!important}html.phx-day #phx-wn .dt{background:rgba(40,24,14,.55)!important}html.phx-day #phx-wn .dt .bx{background:#fff!important;color:#1c1c22!important}html.phx-day #phx-wn .dt .ev{color:#1a1a1a!important}html.phx-day #phx-wn .dt .d{color:#7a7a84!important}html.phx-day #phx-wn .dt p{color:#3a3a42!important}html.phx-day #phx-wn .dt .ty{color:#1a1a1a!important}html.phx-day #phx-wn .dt .ty small{color:#c2410c!important}html.phx-day .rb[class*=\"rb-\"]{color:color-mix(in srgb,var(--c) 45%,#fff)!important;background:linear-gradient(135deg,color-mix(in srgb,var(--c) 38%,#140904),rgba(14,8,5,.92) 70%)!important}html.phx-day .rb.rb-phoenix[class]{color:#ffe9a8!important;background:linear-gradient(90deg,rgba(255,224,102,.35),rgba(255,138,0,.28),rgba(255,61,0,.3),rgba(255,224,102,.35)) 0 0/300% 100%,#140904!important}";
  try { var sh = new CSSStyleSheet(); sh.replaceSync(CSS); document.adoptedStyleSheets = document.adoptedStyleSheets.concat([sh]); }
  catch (e) { var st = document.createElement('style'); st.id = 'phx-dayfix2'; st.textContent = CSS; (document.head || document.documentElement).appendChild(st); }
  /* cabinet: keep the header garland over the middle column only */
  function gar(){ try {
    var g = document.querySelector('.cabHeader > .phx-ny-gar'), hd = document.querySelector('.cabHeader'), mid = document.querySelector('.cabHeadContent');
    if (!g || !hd || !mid) return;
    var a = hd.getBoundingClientRect(), b = mid.getBoundingClientRect();
    if (!a.width || !b.width || b.width > a.width * .92) { g.style.clipPath = ''; return; }
    var l = Math.max(0, (b.left - a.left) / a.width * 100), r = Math.max(0, (a.right - b.right) / a.width * 100);
    g.style.clipPath = 'inset(-30px ' + r.toFixed(2) + '% -60px ' + l.toFixed(2) + '%)';
  } catch (e) {} }
  if (document.querySelector('.cabWrapper') || /^\/(account|wallets|withdraw|invest|deposits|partner|partner-info|transactions|payments)\//.test(location.pathname)) {
    var t = 0; var go = function(){ /* 22.12.2026: the garland is fitted by PHX-GARFIT only (two scripts fought and made it flicker) */ };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  }
} catch (e) {} })();
/* PHX-DAYHOME 22.12.2026: home banner in day mode — the picture shows through (the dark base of page banners is not used on the home banner), soft light glow behind the text and the plan panel */
;(function () { try { var c = 'html.phx-day.phx-day body .homeWrapper section.hero.phx-dz .layoutItem.layoutItem:not(.dark){background-color:transparent!important}html.phx-day.phx-day body .homeWrapper section.hero.phx-dz .layoutItem.contentItem.mainItem{background:radial-gradient(115% 100% at 0% 100%,rgba(255,255,255,.55) 0%,rgba(255,255,255,.32) 45%,rgba(255,255,255,0) 78%)!important}html.phx-day body section.hero .layoutItem.contentItem.mainItem::after{display:none!important}html.phx-day body .heroBonus.phx-pc::before{background:radial-gradient(120% 100% at 100% 100%,rgba(255,255,255,.55) 0%,rgba(255,255,255,.32) 45%,rgba(255,255,255,0) 78%)!important;-webkit-mask-image:none!important;mask-image:none!important;border-radius:0!important}html.phx-day body .heroBonus.phx-pc i.sh{background:none!important;opacity:0!important}html.phx-day body .heroBonus.phx-pc *{text-shadow:none!important}'; var sh = new CSSStyleSheet(); sh.replaceSync(c); document.adoptedStyleSheets = document.adoptedStyleSheets.concat([sh]); } catch (e) {} })();

/* PHX-DNSAME 22.12.2026: the cabinet day / night switch wears the same cut-corner frame and square knob as the switch in the site header */
;(function () { try { var c = 'html body .cabHeadContent .phx-dn.phx-dn:not(.fx){width:66px!important;height:34px!important;margin:0 10px!important;border:0!important;border-radius:0!important;background:#141418!important;box-shadow:inset 0 0 0 1px rgba(255,255,255,.16)!important;clip-path:polygon(7px 0,100% 0,100% calc(100% - 7px),calc(100% - 7px) 100%,0 100%,0 7px)!important}html body .cabHeadContent .phx-dn.phx-dn:not(.fx):hover{box-shadow:inset 0 0 0 1px rgba(253,75,3,.75)!important}html body .cabHeadContent .phx-dn.phx-dn:not(.fx)::before{top:4px!important;left:4px!important;width:26px!important;height:26px!important;border-radius:0!important;clip-path:polygon(5px 0,100% 0,100% calc(100% - 5px),calc(100% - 5px) 100%,0 100%,0 5px)!important}html body .cabHeadContent .phx-dn.phx-dn:not(.fx).on::before{transform:translateX(32px)!important}html body .cabHeadContent .phx-dn.phx-dn:not(.fx) svg{top:9px!important}html body .cabHeadContent .phx-dn.phx-dn:not(.fx) .moon{left:9px!important}html body .cabHeadContent .phx-dn.phx-dn:not(.fx) .sun{right:9px!important}html.phx-day body .cabHeadContent .phx-dn.phx-dn:not(.fx){background:#fff!important;box-shadow:inset 0 0 0 1px rgba(60,40,25,.22)!important}'; var sh = new CSSStyleSheet(); sh.replaceSync(c); document.adoptedStyleSheets = document.adoptedStyleSheets.concat([sh]); } catch (e) {} })();

/* PHX-HERODAY 22.12.2026: cabinet balance banner in day mode uses the light (white, snowy) chip picture */
;(function () { try { var c = 'html.phx-day.phx-day.phx-day.phx-day.phx-day.phx-day.phx-cab2 body .phx-d2 .c.hero:not(#phx-zz):not(#phx-zy):not(#phx-zx)::before{background:url(https://vpozhar556-star.github.io/phoinexes-widget/phx-hero-day.webp) 70% 45%/cover no-repeat!important}'; var sh = new CSSStyleSheet(); sh.replaceSync(c); document.adoptedStyleSheets = document.adoptedStyleSheets.concat([sh]); } catch (e) {} })();

/* PHX-GARFIT 22.12.2026: cabinet — the New Year garland hangs only over the middle column (not over «Данные профиля» on the left or the clock / «Моя ёлка» column on the right), on every cabinet page and screen width. Re-checked every 2 s, written only when the edges are wrong, so nothing flickers */
;(function () { try { var fit = function () { try { var g = document.querySelector('header.cabHeader > .phx-ny-gar'), h = document.querySelector('.phx-d2 .c.hero') || document.querySelector('.cabHeadContent'); if (!g || !h) return; var gr = g.getBoundingClientRect(), hr = h.getBoundingClientRect(); if (!gr.width || !hr.width) return; var sc = gr.width / (parseFloat(getComputedStyle(g).width) || gr.width) || 1; /* the cabinet is drawn zoomed: clip-path is in the element's own (unzoomed) pixels */ var l = Math.max(0, Math.round((hr.left - gr.left + 14) / sc)), r = Math.max(0, Math.round((gr.right - hr.right + 14) / sc)), v = 'inset(-30px ' + r + 'px -60px ' + l + 'px)'; if (g.style.clipPath !== v) g.style.setProperty('clip-path', v, 'important'); } catch (x) {} }; [300, 1200, 3000].forEach(function (t) { setTimeout(fit, t); }); setInterval(fit, 2000); window.addEventListener('load', function () { setTimeout(fit, 300); }); var rt = 0; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(fit, 250); }); } catch (e) {} })();



})();

/* PHX-TEAMMOB 23.12.2026: «Моя команда» on phones and small tablets (up to 767px) — the last-partner, bonuses, referral-payments and turnover cards take a full row each (two per row squeezed the text letter by letter and pushed the numbers off the screen) */
;(function () { try { var c = '@media (max-width:767px){html body .cabContent.teamDashboard > .itemPanel.lastPartner,html body .cabContent.teamDashboard > .itemPanel.phx-glass,html body .cabContent.teamDashboard > .itemPanel.leadersResults{flex:1 1 100%!important;width:100%!important;max-width:100%!important}}'; var sh = new CSSStyleSheet(); sh.replaceSync(c); document.adoptedStyleSheets = document.adoptedStyleSheets.concat([sh]); } catch (e) {} })();

/* PHX-HEROSTUB 23.12.2026: day mode, wide screens — the dark base of the empty «stub» cell under the page banners showed through the fade of the picture as a dark band (FAQ, About, Investors, Partners, Methodology, Contacts); it is transparent now */
;(function () { try { var c = 'html.phx-day.phx-day body section.hero.phx-dz .layoutItem.stubItem.stubItem{background-color:transparent!important}'; var sh = new CSSStyleSheet(); sh.replaceSync(c); document.adoptedStyleSheets = document.adoptedStyleSheets.concat([sh]); } catch (e) {} })();

/* PHX-ERNFIT 23.12.2026: cabinet «Всего заработано» — the card is never shorter than the amount + the payback chart (on new accounts with no deposits the row was short and the chart with the % badge slid over the $0, seen on laptops) */
;(function () { try { var c = '@media (min-width:1025px){html.phx-cab2 .phx-d2 .t-ern.t-ern{min-height:236px!important}}'; var sh = new CSSStyleSheet(); sh.replaceSync(c); document.adoptedStyleSheets = document.adoptedStyleSheets.concat([sh]); } catch (e) {} })();

/* PHX-GIFTTAP 24.12.2026: tree gifts on phones — a bigger invisible tap area (about 54px) around each 26–30px gift, so a finger doesn't miss it; the look is unchanged */
;(function () { try { var st = document.createElement('style'); st.textContent = '@media (pointer:coarse),(max-width:1000px){.phx-gift:not(.ut)::after{content:"";position:absolute;left:-14px;top:-14px;right:-14px;bottom:-14px;border-radius:50%}.phx-gift:not(.ut){touch-action:manipulation;-webkit-tap-highlight-color:transparent}}'; document.head.appendChild(st); } catch (e) {} })();

/* PHX-CASES-LIVE 24.12.2026: the Treasury card for everyone — locked (blurred, padlock, «скоро в обновлении»), a click only shows the «opens in the next updates» note; same code as the test build (below). In test mode (phxTest=1) the test file's copy runs instead, so the unlocked demo still works there. */
/* PHX-CASES (test) 21.12.2026: «PHOINEXES Treasury» (cases) page — 4 chests (SPARK $1 + free key once a day by London date, FLAME $100, BLAZE $1 000, PHOENIX $10 000), bought with keys, roulette opening, result card, odds table. DEMO ONLY: the random pick runs in the browser, nothing is charged or credited. Real opening needs the server part (balance + server RNG). Images in cases/. */
(function(){
  try { if (localStorage.getItem('phxTest') === '1' && !window.__phxTestFile) return; } catch (e) {}
  if (window.__phxCases) return; window.__phxCases = 1;
  var B = 'https://vpozhar556-star.github.io/phoinexes-widget/cases/';
  var RU = /^ru/i.test(document.documentElement.lang || '');
  function T(ru, en){ /* 25.12.2026: thousands never split across lines ($10 000) */ return String(RU ? ru : en).replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0'); }
  var F = '"Nasalization Rg",Arial,sans-serif';
  var ODDS=[[["Cashback $0.10", "Cashback $0.10", "f02", 27.8717, 0], ["Cashback $0.20", "Cashback $0.20", "f02", 27.8716, 0], ["Cashback $0.30", "Cashback $0.30", "f02", 27.8716, 0], ["Cashback $0.50", "Cashback $0.50", "f02", 6.94, 1], ["Подписка Plus на игру", "Game Plus subscription", "f13", 2, 1], ["Restart (бесплатное открытие)", "Restart (free open)", "f04", 3, 1], ["План MONEY SHOT $10", "Plan MONEY SHOT $10", "f09", 1.5, 2], ["План MONEY SHOT $15", "Plan MONEY SHOT $15", "f09", 0.9, 2], ["План AURORA $100", "Plan AURORA $100", "f09", 0.02, 3], ["План AURORA $150", "Plan AURORA $150", "f09", 0.01, 3], ["План AURORA $200", "Plan AURORA $200", "f09", 0.005, 3], ["Full Cashback $1", "Full Cashback $1", "f03", 0.01, 3], ["Deposit Bonus +5%", "Deposit Bonus +5%", "f01", 0.0001, 3, 1], ["2 бесплатных открытия", "2 free opens", "f05", 2, 2]], [["Cashback $20", "Cashback $20", "f02", 30.6541, 0], ["Cashback $30", "Cashback $30", "f02", 30.654, 0], ["Ключ SPARK", "SPARK key", "k1", 3, 1], ["Cashback $50", "Cashback $50", "f02", 16.4517, 1], ["Full Cashback $100", "Full Cashback $100", "f03", 1.5, 2], ["Бесплатное открытие", "Free open", "f04", 7, 1], ["План MONEY SHOT $100", "Plan MONEY SHOT $100", "f09", 4, 1], ["План MONEY SHOT $130", "Plan MONEY SHOT $130", "f09", 1, 2], ["План MONEY SHOT $150", "Plan MONEY SHOT $150", "f09", 0.5, 2], ["План MONEY SHOT $200", "Plan MONEY SHOT $200", "f09", 0.3, 3], ["План AURORA $100", "Plan AURORA $100", "f09", 3, 1], ["План AURORA $150", "Plan AURORA $150", "f09", 0.7, 2], ["План AURORA $200", "Plan AURORA $200", "f09", 0.4, 2], ["Double Case (2 открытия)", "Double Case (2 opens)", "f05", 0.8, 2], ["План AURORA $400", "Plan AURORA $400", "f09", 0.02, 3, 1], ["План AURORA $500", "Plan AURORA $500", "f09", 0.01, 3, 1], ["Deposit Bonus +5%", "Deposit Bonus +5%", "f01", 0.01, 3], ["50 000 GEP", "50 000 GEP", "f14", 0.0001, 3], ["Deposit Bonus +10%", "Deposit Bonus +10%", "f01", 0.0001, 3]], [["Cashback $200", "Cashback $200", "f02", 29.8023, 0], ["Cashback $300", "Cashback $300", "f02", 29.8024, 0], ["Ключ FLAME", "FLAME key", "k2", 3, 1], ["Cashback $500", "Cashback $500", "f02", 18.1041, 1], ["Full Cashback $1 000", "Full Cashback $1 000", "f03", 1.5, 2], ["Бесплатное открытие", "Free open", "f04", 6, 1], ["План MONEY SHOT $1 000", "Plan MONEY SHOT $1 000", "f09", 6, 1], ["План MONEY SHOT $1 300", "Plan MONEY SHOT $1 300", "f09", 0.7, 2], ["План MONEY SHOT $1 500", "Plan MONEY SHOT $1 500", "f09", 0.5, 2], ["План ETERNITY $1 000", "Plan ETERNITY $1 000", "f09", 0.6, 2], ["План ETERNITY $3 000", "Plan ETERNITY $3 000", "f09", 0.05, 3], ["План ETERNITY $5 000", "Plan ETERNITY $5 000", "f09", 0.025, 3], ["План ETERNITY $10 000", "Plan ETERNITY $10 000", "f09", 0.015, 3, 1], ["Подписка Plus 15 дней", "Plus subscription 15 days", "f13", 2.6, 1], ["2 бесплатных открытия", "2 free opens", "f05", 1.27, 1], ["Apple Watch Ultra", "Apple Watch Ultra", "p05", 0.01, 2], ["PlayStation 5 Pro", "PlayStation 5 Pro", "p06", 0.0001, 2], ["Apple iPhone Pro Max", "Apple iPhone Pro Max", "p02", 0.001, 3, 1], ["Deposit Bonus +10%", "Deposit Bonus +10%", "f01", 0.01, 3], ["Deposit Bonus +15%", "Deposit Bonus +15%", "f01", 0.01, 3], ["150 000 GEP", "150 000 GEP", "f14", 0.0001, 3]], [["Cashback $1 000", "Cashback $1 000", "f02", 33.6828, 0], ["Cashback $2 500", "Cashback $2 500", "f02", 33.6828, 0], ["Ключ BLAZE", "BLAZE key", "k3", 3, 1], ["Cashback $5 000", "Cashback $5 000", "f02", 19.1441, 1], ["Restart", "Restart", "f04", 5, 2], ["Full Cashback $10 000", "Full Cashback $10 000", "f03", 1, 2], ["iPhone Pro Max", "iPhone Pro Max", "p02", 0.1, 2], ["iPad Pro", "iPad Pro", "p03", 0.1, 2], ["MacBook Pro", "MacBook Pro", "p04", 0.1, 2], ["iPhone + Watch", "iPhone + Watch", "p02", 0.1, 2], ["MacBook + AirPods", "MacBook + AirPods", "p04", 0.1, 2], ["План ETERNITY $10 000", "Plan ETERNITY $10 000", "f09", 1.5, 2], ["План ETERNITY $15 000", "Plan ETERNITY $15 000", "f09", 1, 2], ["План ETERNITY $20 000", "Plan ETERNITY $20 000", "f09", 0.6, 2], ["План MONEY SHOT $11 000", "Plan MONEY SHOT $11 000", "f09", 0.5, 3], ["План MONEY SHOT $13 000", "Plan MONEY SHOT $13 000", "f09", 0.2, 3], ["План ETERNITY $30 000", "Plan ETERNITY $30 000", "f09", 0.07, 3], ["План ETERNITY $50 000", "Plan ETERNITY $50 000", "f09", 0.04, 3], ["Семейный отпуск", "Family vacation", "p11", 0.05, 3], ["Deposit Bonus +15%", "Deposit Bonus +15%", "f01", 0.01, 3], ["Deposit Bonus +20%", "Deposit Bonus +20%", "f01", 0.01, 3], ["Deposit Bonus +25%", "Deposit Bonus +25%", "f01", 0.01, 3], ["500 000 GEP", "500 000 GEP", "f14", 0.0001, 3], ["BYD", "BYD", "p10", 0.0001, 3, 1], ["Toyota", "Toyota", "p09", 0.0001, 3, 1]]];
  var CASES = [
    { n: 'SPARK', p: 1, img: 'c1-vacuum.webp', c: '#ff7a2f' },
    { n: 'FLAME', p: 100, img: 'c2-silver.webp', c: '#dfe5ee' },
    { n: 'BLAZE', p: 1000, img: 'c3-gold.webp', c: '#ffbf3a' },
    { n: 'PHOENIX', p: 10000, img: 'c4-diamond.webp', c: '#8fe9ff' }
  ];
  var RAR = [['Обычный','Common','#3ddc84'],['Редкий','Rare','#4da3ff'],['Эпический','Epic','#b46bff'],['Легендарный','Legendary','#FD4B03']];
  function rar(p){ return p >= 5 ? 0 : p >= 1 ? 1 : p >= 0.1 ? 2 : 3; }
  function money(v){ return '$' + String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
  function pct(p){ return (p >= 1 ? +p.toFixed(2) : p >= 0.01 ? +p.toFixed(3) : +p.toFixed(4)) + '%'; }
  function ic(f){ return B + f + '.webp'; }
  function lday(){ try { return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London' }).format(new Date()); } catch (e) { return new Date().toISOString().slice(0, 10); } }
  function freeLeft(){ try { return localStorage.getItem('phxCaseFree') !== lday(); } catch (e) { return true; } }
  function useFree(){ try { localStorage.setItem('phxCaseFree', lday()); } catch (e) {} }
  function untilMid(){
    var s = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).format(new Date()).split(':');
    var left = 86400 - ((+s[0] % 24) * 3600 + (+s[1]) * 60 + (+s[2]));
    function z(x){ return (x < 10 ? '0' : '') + x; }
    return z(Math.floor(left / 3600)) + ':' + z(Math.floor(left % 3600 / 60)) + ':' + z(left % 60);
  }
  function rr(r){ return r[4] != null ? r[4] : rar(r[3]); }
  /* 24.12.2026: extra spins (free opens / Restart / Double Case) shown in soft pink, whatever their rarity */
  function rc(r){ return /^f0[456]$/.test(r[2]) ? '#ffb6d5' : RAR[rr(r)][2]; }
  function pickEpic(rows){ /* 24.12.2026: guaranteed colours never give extra spins (free opens / Restart / Double Case) */ var L = rows.filter(function(r){ return rr(r) === 2 && !r[5] && r[2] !== 'f03' && !/^(f0[456]|k\d)$/.test(r[2]); }); if (!L.length) return pick(rows); var s = 0; L.forEach(function(r){ s += r[3]; }); var x = Math.random() * s; for (var i = 0; i < L.length; i++) { x -= L[i][3]; if (x < 0) return L[i]; } return L[0]; }
  function pickRare(rows){ var L = rows.filter(function(r){ return rr(r) === 1 && !r[5] && r[2] !== 'f03' && !/^(f0[456]|k\d)$/.test(r[2]); }); if (!L.length) return pick(rows); var s = 0; L.forEach(function(r){ s += r[3]; }); var x = Math.random() * s; for (var i = 0; i < L.length; i++) { x -= L[i][3]; if (x < 0) return L[i]; } return L[0]; }
  function pickLeg(rows){ /* 24.12.2026: the guaranteed legendary never gives Full Cashback (f03) or ✦ prizes */ var L = rows.filter(function(r){ return rr(r) === 3 && !r[5] && r[2] !== 'f03' && r[2] !== 'f14' && !/^(f0[456]|k\d)$/.test(r[2]); }); if (!L.length) return pick(rows); var s = 0; L.forEach(function(r){ s += r[3]; }); var x = Math.random() * s; for (var i = 0; i < L.length; i++) { x -= L[i][3]; if (x < 0) return L[i]; } return L[0]; }
  function pick(rows){ var r = Math.random() * 100, a = 0; for (var i = 0; i < rows.length; i++) { a += rows[i][3]; if (r < a) return rows[i]; } return rows[0]; }
  function tease(rows){ var w = rows.map(function(r){ return Math.sqrt(r[3]); }), s = w.reduce(function(a, b){ return a + b; }, 0), r = Math.random() * s; for (var i = 0; i < rows.length; i++) { r -= w[i]; if (r < 0) return rows[i]; } return rows[0]; }

  var WISH = [['Удачи! 🍀','Good luck! 🍀'],['Пусть выпадет лучшее!','May the best prize drop!'],['Фортуна на твоей стороне!','Fortune is on your side!'],['Сегодня твой день!','Today is your day!'],['Феникс приносит удачу! 🔥','The Phoenix brings luck! 🔥'],['Верим в джекпот!','Going for the jackpot!'],['Пусть повезёт!','Fingers crossed!'],['Сундук уже открывается…','The chest is opening…']];
  var AC = null, MUTE = false; try { MUTE = localStorage.getItem('phxCaseMute') === '1'; } catch (e) {}
  function ac(){ if (MUTE) return null; try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); } catch (e) { return null; } return AC; }
  function tone(f, d, type, vol, when, slide){
    var a = ac(); if (!a) return; var t = a.currentTime + (when || 0), o = a.createOscillator(), g = a.createGain();
    o.type = type || 'sine'; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + d);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.2, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + d + 0.03);
  }
  function noise(d, vol, when, f1, f2){
    var a = ac(); if (!a) return; var t = a.currentTime + (when || 0), n = Math.floor(a.sampleRate * d), b = a.createBuffer(1, n, a.sampleRate), c = b.getChannelData(0);
    for (var i = 0; i < n; i++) c[i] = Math.random() * 2 - 1;
    var s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain(); s.buffer = b; f.type = 'bandpass'; f.Q.value = 1.2;
    f.frequency.setValueAtTime(f1, t); f.frequency.exponentialRampToValueAtTime(f2, t + d);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + d * 0.3); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    s.connect(f); f.connect(g); g.connect(a.destination); s.start(t); s.stop(t + d);
  }
  var lastTick = 0;
  var SND = {
    rattle: function(){ [0, .25, .45, .6, .72, .82, .9, .97, 1.03, 1.08, 1.13].forEach(function(w, i){ tone(140 + i * 8 + Math.random() * 30, .06, 'square', .035 + i * .004, w); noise(.05, .05, w, 800, 300); }); },
    open: function(){ noise(.8, .22, 0, 300, 5000); tone(200, .45, 'sawtooth', .04, 0, 90); [523, 659, 784, 1047, 1319].forEach(function(f, i){ tone(f, .7, 'sine', .1, .18 + i * .06); }); },
    tick: function(){ var n = performance.now(); if (n - lastTick < 38) return; lastTick = n; tone(2200, .025, 'square', .035); tone(700, .03, 'triangle', .05); },
    /* 24.12.2026: a different sound for each rarity — green: coin blip, blue: bright chime, purple: magic rising sweep, orange: big fanfare */
    win: function(k){
      if (k === 0) { tone(1046, .12, 'sine', .08, 0); tone(1568, .16, 'sine', .07, .08); noise(.08, .03, 0, 4000, 9000); return; }
      if (k === 1) { [784, 988, 1175, 1568].forEach(function(f, i){ tone(f, .35, 'sine', .1, i * .07); tone(f * 2, .25, 'sine', .025, i * .07); }); noise(.5, .03, .1, 5000, 10000); return; }
      if (k === 2) { tone(300, .5, 'sawtooth', .04, 0, 1200); [587, 740, 880, 1175].forEach(function(f, i){ tone(f, .8, 'triangle', .1, .25 + i * .1); tone(f * 1.5, .6, 'sine', .03, .25 + i * .1); }); tone(1760, 1.2, 'sine', .06, .7); noise(1.2, .05, .3, 3000, 9000); return; }
      tone(65, .9, 'sine', .25, 0, 40); noise(.6, .12, 0, 60, 600);
      [[523, 659, 784], [587, 740, 880], [659, 831, 988], [784, 988, 1175, 1568]].forEach(function(ch, j){ ch.forEach(function(f){ tone(f, j === 3 ? 1.4 : .28, 'sawtooth', .035, .15 + j * .22); tone(f, j === 3 ? 1.6 : .3, 'triangle', .08, .15 + j * .22); }); });
      tone(2093, 1.8, 'sine', .07, .85); tone(3136, 1.4, 'sine', .03, .95); noise(2, .07, .8, 3000, 11000);
    }
  };
  var CSS = ''
  + '#phx-case-btn{position:relative;display:inline-flex;align-items:center;gap:6px;height:32px;padding:0 10px 0 6px;margin:0 8px 0 0;border-radius:16px;border:1px solid rgba(253,75,3,.55);background:rgba(253,75,3,.12);color:#FD4B03;font:11px/1 ' + F + ';cursor:pointer;white-space:nowrap;transition:.2s}'
  + '#phx-case-btn:hover{border-color:#FD4B03;box-shadow:0 0 12px rgba(253,75,3,.4)}#phx-case-btn img{height:24px;width:auto;filter:drop-shadow(0 0 4px rgba(253,75,3,.6))}#phx-case-btn b{font-weight:400}'
  + '#phx-case-btn i{position:absolute;top:-2px;right:-2px;width:9px;height:9px;border-radius:50%;background:#3ddc84;box-shadow:0 0 8px #3ddc84;display:none}#phx-case-btn.new i{display:block}'
  + 'html.phx-day #phx-case-btn{background:#fff;border-color:rgba(253,75,3,.45);box-shadow:0 2px 8px rgba(253,75,3,.15)}'
  + '#phx-case-btn.fx{position:fixed;left:12px;bottom:112px;z-index:9990;background:#141418}'
  + '@media (max-width:700px){#phx-case-btn{width:32px;height:32px;padding:0;margin:0 8px 0 0;gap:0;justify-content:center;border-radius:50%;flex:none}#phx-case-btn img{height:22px}#phx-case-btn b{display:none}}'
  + '#phx-case-cab{display:flex;align-items:center;gap:10px;margin:0 0 12px;padding:10px 12px;border-radius:16px;border:1.5px solid #FD4B03;background:radial-gradient(120% 90% at 50% 0%,#24160f,#141418 60%,#0d0d10);box-shadow:0 0 22px rgba(253,75,3,.35);color:#fff;cursor:pointer;font-family:' + F + '}'
  + '#phx-case-cab img{height:46px;width:46px;object-fit:contain;filter:drop-shadow(0 0 6px rgba(253,75,3,.6))}#phx-case-cab .t{font-size:11px;letter-spacing:2px;color:#FD4B03}#phx-case-cab>div{min-width:0;flex:1}#phx-case-cab .t{font-size:10px!important;letter-spacing:.6px!important;white-space:nowrap}#phx-case-cab .g{flex:none}#phx-case-cab .n{font-size:18px;margin-top:3px;line-height:1.15}#phx-case-cab .n small{font-size:11px;color:#b9b9c2}#phx-case-cab .n small.ok{color:#3ddc84}#phx-case-cab .g{margin-left:auto;font-size:18px;color:#FD4B03}'
  + 'html.phx-day #phx-case-cab{background:linear-gradient(160deg,#fcfbfb,#f2f0ee);border:.8px solid #ff9d1a;box-shadow:0 0 0 1px rgba(0,0,0,.12),0 18px 40px -22px #ff9d1a;color:#1c1c22}html.phx-day #phx-case-cab .t{color:#db5800}html.phx-day #phx-case-cab .n small{color:#6b6b75}html.phx-day #phx-case-cab .n small.ok{color:#1fa45c}html.phx-day #phx-case-cab img{filter:drop-shadow(0 2px 4px rgba(0,0,0,.2))}'
  + '#phx-hub,#phx-hub.fx{display:none!important}'
  + '#phx-hub{display:inline-flex;align-items:center;height:32px;margin:0 8px;border-radius:16px;border:1px solid rgba(253,75,3,.55);background:rgba(253,75,3,.12);flex:none;vertical-align:middle}'
  + 'html.phx-day #phx-hub{background:#fff;border-color:rgba(253,75,3,.45);box-shadow:0 2px 8px rgba(253,75,3,.15)}'
  + '#phx-hub #phx-tree-btn,#phx-hub #phx-case-btn{position:relative!important;margin:0!important;border:0!important;background:transparent!important;box-shadow:none!important;height:30px!important}'
  + '#phx-hub #phx-tree-btn{border-radius:15px 0 0 15px!important}#phx-hub #phx-case-btn{border-radius:0 15px 15px 0!important;border-left:1px solid rgba(253,75,3,.35)!important}'
  + '#phx-hub #phx-tree-btn:hover,#phx-hub #phx-case-btn:hover{background:rgba(253,75,3,.16)!important}'
  + '#phx-hub.fx{position:fixed;left:12px;bottom:70px;z-index:9990;background:#141418}'
  + '@media (max-width:700px){#phx-hub{margin:0 16px 0 0}#phx-hub #phx-tree-btn,#phx-hub #phx-case-btn{width:34px!important;padding:0!important;justify-content:center}}'
  + '#phx-hubc.mb{margin:0!important;flex:none}'
  + '#phx-hubc{margin:0 0 12px;border-radius:16px;border:1.5px solid #FD4B03;background:radial-gradient(120% 90% at 50% 0%,#24160f,#141418 60%,#0d0d10);box-shadow:0 0 22px rgba(253,75,3,.35);overflow:hidden}'
  + 'html.phx-day #phx-hubc{background:linear-gradient(160deg,#fcfbfb,#f2f0ee);border:.8px solid #ff9d1a;box-shadow:0 0 0 1px rgba(0,0,0,.12),0 18px 40px -22px #ff9d1a}'
  + '#phx-hubc #phx-tree-cab,#phx-hubc #phx-case-cab{margin:0!important;border:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important;transition:background .2s}'
  + '#phx-hubc #phx-case-cab{border-top:1px solid rgba(253,75,3,.3)!important}#phx-hubc #phx-tree-cab:hover,#phx-hubc #phx-case-cab:hover{background:rgba(253,75,3,.08)!important}'
  + 'html.phx-caseon #phx-zoom,html.phx-caseon #phx-support-btn,html.phx-caseon .phx-gift{display:none!important}html.phx-caseon{overflow:hidden!important}'
  + '#phx-case-m{position:fixed;inset:0;z-index:2147483600;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(5,5,8,.8);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);animation:phxcF .25s}'
  + '@keyframes phxcF{from{opacity:0}to{opacity:1}}'
  + '#phx-case-m .bx{position:relative;width:min(1100px,100%);max-height:94vh;overflow:auto;border-radius:22px;border:1px solid rgba(253,75,3,.4);background:radial-gradient(90% 70% at 50% 0,#2a1810 0,#141418 55%,#0d0d10 100%);color:#fff;box-shadow:0 30px 80px rgba(0,0,0,.6),0 0 40px rgba(253,75,3,.15);padding:22px 26px 26px;font-family:Arial,sans-serif}'
  + 'html.phx-day #phx-case-m{background:rgba(40,30,25,.45)}html.phx-day #phx-case-m .bx{background:radial-gradient(90% 70% at 50% 0,#fff1e6 0,#faf8f6 55%,#f1eeeb 100%);color:#1b1b1f;border-color:rgba(253,75,3,.45)}'
  + '#phx-case-m .hd{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:18px}'
  + '#phx-case-m .tt{font:700 22px/1 ' + F + ';letter-spacing:1px}#phx-case-m .tt b{color:#FD4B03}'
  + '#phx-case-m .dm{display:inline-block;vertical-align:middle;margin-left:10px;font:700 10px/1 Arial,sans-serif;letter-spacing:1px;padding:5px 8px;border-radius:8px;border:1px solid #ff9d1a;color:#ff9d1a}'
  + '#phx-case-m .x{width:36px;height:36px;border-radius:50%;border:1px solid rgba(128,128,128,.35);background:transparent;color:inherit;font-size:22px;line-height:1;cursor:pointer}#phx-case-m .x:hover{border-color:#FD4B03;color:#FD4B03}'
  + '#phx-case-m .ls{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}'
  + '#phx-case-m .cc{position:relative;border-radius:18px;padding:14px 14px 16px;text-align:center;cursor:pointer;border:1px solid rgba(128,128,128,.2);background:linear-gradient(180deg,rgba(255,255,255,.05),rgba(255,255,255,.01));transition:.25s;overflow:hidden}'
  + 'html.phx-day #phx-case-m .cc{background:linear-gradient(180deg,#fff,#f7f3ef)}'
  + '#phx-case-m .cc:hover{transform:translateY(-4px);border-color:var(--c);box-shadow:0 10px 30px rgba(0,0,0,.25),0 0 24px color-mix(in srgb,var(--c) 35%,transparent)}'
  + '#phx-case-m .cc .im{position:relative;aspect-ratio:1/1}#phx-case-m .cc .im:before{content:"";position:absolute;left:12%;right:12%;bottom:6%;height:22%;border-radius:50%;background:var(--c);filter:blur(22px);opacity:.35}'
  + '#phx-case-m .cc img{position:relative;display:block;filter:drop-shadow(0 12px 18px rgba(0,0,0,.35));width:100%;height:100%;object-fit:contain;transition:.3s}#phx-case-m .cc:hover img{transform:scale(1.05) rotate(-2deg)}'
  + '#phx-case-m .nm{font:700 17px/1 ' + F + ';letter-spacing:1px;margin-top:6px}#phx-case-m .pr{font:700 15px/1 Arial,sans-serif;color:#FD4B03;margin-top:8px}'
  + '#phx-case-m .sb{font-size:12px;opacity:.7;margin-top:6px;min-height:15px}#phx-case-m .sb.ok{color:#3ddc84;opacity:1;font-weight:700}'
  + '#phx-case-m .bt{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:40px;padding:0 22px;border:0;border-radius:12px;background:linear-gradient(90deg,#FD4B03,#ff8a1f);color:#fff;font:700 13px/1 ' + F + ';letter-spacing:.5px;cursor:pointer;transition:.2s;box-shadow:0 6px 18px rgba(253,75,3,.35)}'
  + '#phx-case-m .bt:hover{filter:brightness(1.1)}#phx-case-m .bt:disabled{opacity:.5;cursor:default}'
  + '#phx-case-m .bt.gh{background:transparent;color:inherit;border:1px solid rgba(128,128,128,.4);box-shadow:none}#phx-case-m .bt.gr{background:linear-gradient(90deg,#20b86a,#3ddc84);box-shadow:0 6px 18px rgba(61,220,132,.3)}'
  + '#phx-case-m .cc .bt{margin-top:12px;width:100%}'
  + '#phx-case-m .ft{margin-top:16px;font-size:11px;opacity:.55;text-align:center}'
  + '#phx-case-m .bx > .op{display:none}#phx-case-m.o .ls{display:none}#phx-case-m.o .bx > .op{display:block}'
  + '#phx-case-m .tp{display:flex;align-items:center;gap:20px;margin-bottom:16px}#phx-case-m .tp .ch{display:block;width:170px;height:170px;object-fit:contain;filter:drop-shadow(0 10px 24px rgba(0,0,0,.45))}'
  + '#phx-case-m .tp .ch.sh{animation:phxcS .7s}@keyframes phxcS{0%,100%{transform:none}15%{transform:rotate(-7deg) scale(1.04)}30%{transform:rotate(6deg) scale(1.06)}45%{transform:rotate(-5deg) scale(1.06)}60%{transform:rotate(4deg) scale(1.08)}80%{transform:scale(1.12);filter:drop-shadow(0 0 30px #FD4B03) brightness(1.3)}}'
  + '#phx-case-m .tp .nm{font-size:26px;margin:0}#phx-case-m .tp .pr{font-size:18px}#phx-case-m .tp .sb{text-align:left}'
  + '#phx-case-m .rl{position:relative;height:206px;border-radius:16px;overflow:hidden;border:1px solid rgba(128,128,128,.25);background:rgba(0,0,0,.25)}html.phx-day #phx-case-m .rl{background:rgba(0,0,0,.04)}'
  + '#phx-case-m .rl:before,#phx-case-m .rl:after{content:"";position:absolute;top:0;bottom:0;width:90px;z-index:2;pointer-events:none}#phx-case-m .rl:before{left:0;background:linear-gradient(90deg,#141418,transparent)}#phx-case-m .rl:after{right:0;background:linear-gradient(-90deg,#141418,transparent)}'
  + 'html.phx-day #phx-case-m .rl:before{background:linear-gradient(90deg,#faf8f6,transparent)}html.phx-day #phx-case-m .rl:after{background:linear-gradient(-90deg,#faf8f6,transparent)}'
  + '#phx-case-m .mk{position:absolute;left:50%;top:0;bottom:0;width:3px;margin-left:-1.5px;background:#FD4B03;z-index:3;box-shadow:0 0 12px #FD4B03}#phx-case-m .mk:before,#phx-case-m .mk:after{content:"";position:absolute;left:50%;margin-left:-8px;border:8px solid transparent}#phx-case-m .mk:before{top:0;border-top-color:#FD4B03}#phx-case-m .mk:after{bottom:0;border-bottom-color:#FD4B03}'
  + '#phx-case-m .tr{position:absolute;left:0;top:13px;display:flex;gap:8px;will-change:transform}'
  + '#phx-case-m .it{flex:none;width:164px;height:178px;border-radius:14px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;background:linear-gradient(180deg,rgba(255,255,255,.06),rgba(255,255,255,.02));border-bottom:3px solid var(--r);box-shadow:inset 0 -24px 30px -20px var(--r)}'
  + 'html.phx-day #phx-case-m .it{background:#fff}'
  + '#phx-case-m .it img{display:block;width:116px;height:116px;object-fit:contain}#phx-case-m .it span{font-size:12.5px;font-weight:700;line-height:1.2;text-align:center;padding:0 8px;opacity:.9;max-height:31px;overflow:hidden}'
  + '#phx-case-m .it{transition:transform .25s ease-out,box-shadow .25s ease-out}#phx-case-m .it.on{transform:translateY(-3px);box-shadow:inset 0 -24px 30px -20px var(--r),0 0 0 1px var(--r)}'
  + '#phx-case-m .it.wn{animation:phxcW .9s ease-in-out}@keyframes phxcW{0%,100%{transform:translateY(-3px)}50%{transform:translateY(-3px) scale(1.08);box-shadow:0 0 24px var(--r),0 0 0 2px var(--r)}}'
  + '#phx-case-m .mk.tk{animation:phxcT .12s}@keyframes phxcT{50%{transform:scaleX(1.8);box-shadow:0 0 20px #FD4B03}}'
  + '#phx-case-m .stg{position:absolute;inset:0;z-index:6;display:none;align-items:center;justify-content:center;border-radius:22px;background:radial-gradient(60% 60% at 50% 50%,rgba(70,28,6,.9),rgba(5,5,8,.96));overflow:hidden}'
  + '#phx-case-m .stg.on{display:flex;animation:phxcF .25s}#phx-case-m .stg.out{animation:phxcO .45s forwards}@keyframes phxcO{to{opacity:0}}'
  + 'html.phx-day #phx-case-m .stg{background:radial-gradient(60% 60% at 50% 50%,rgba(255,196,140,.95),rgba(250,246,242,.97))}'
  + '#phx-case-m .ry{position:absolute;left:50%;top:50%;width:1100px;height:1100px;margin:-550px 0 0 -550px;background:repeating-conic-gradient(from 0deg,var(--rc,rgba(255,170,60,.4)) 0 6deg,transparent 6deg 18deg);-webkit-mask:radial-gradient(circle,#000 0,transparent 58%);mask:radial-gradient(circle,#000 0,transparent 58%);opacity:0;pointer-events:none}'
  + '#phx-case-m .stg.opn .ry,#phx-case-m .rs.on .ry{opacity:1;transition:opacity .5s;animation:phxcR 9s linear infinite}@keyframes phxcR{to{transform:rotate(360deg)}}'
  + '#phx-case-m .stg .cb{position:relative;width:330px;height:330px}#phx-case-m .stg .cb img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;display:block}'
  + '#phx-case-m .stg .c1{animation:phxcIn .45s cubic-bezier(.2,1.4,.4,1)}@keyframes phxcIn{from{transform:scale(.5) translateY(40px);opacity:0}}'
  + '#phx-case-m .stg.sh .c1{animation:phxcSh 1.25s ease-in forwards}'
  + '@keyframes phxcSh{0%{transform:none;filter:none}10%{transform:rotate(-2deg)}20%{transform:rotate(2deg)}30%{transform:rotate(-3deg) translateY(-2px)}40%{transform:rotate(3deg)}50%{transform:rotate(-5deg) translateY(-4px)}60%{transform:rotate(5deg) scale(1.03)}70%{transform:rotate(-7deg) scale(1.05)}80%{transform:rotate(7deg) scale(1.07);filter:drop-shadow(0 0 20px #ff9d1a) brightness(1.15)}90%{transform:rotate(-4deg) scale(1.1);filter:drop-shadow(0 0 34px #ff9d1a) brightness(1.35)}100%{transform:scale(1.13);filter:drop-shadow(0 0 54px #ffb340) brightness(1.7)}}'
  + '#phx-case-m .stg .c2{opacity:0}#phx-case-m .stg.opn .c1{opacity:0;animation:none}'
  + '#phx-case-m .stg.opn .c2{opacity:1;animation:phxcPop .7s cubic-bezier(.2,1.5,.4,1) forwards;filter:drop-shadow(0 0 40px rgba(255,170,60,.85))}@keyframes phxcPop{from{transform:scale(1.28)}to{transform:scale(1)}}'
  + '#phx-case-m .stg .fl{position:absolute;inset:0;background:radial-gradient(circle,#fff 0,rgba(255,206,130,.95) 18%,transparent 62%);opacity:0;pointer-events:none}'
  + '#phx-case-m .stg.opn .fl{animation:phxcFl .8s ease-out}@keyframes phxcFl{0%{opacity:1}100%{opacity:0}}'
  + '#phx-case-m .sp{position:absolute;left:50%;top:50%;width:0;height:0;pointer-events:none;z-index:2}'
  + '#phx-case-m .sp i{position:absolute;width:8px;height:8px;margin:-4px;border-radius:50%;background:var(--sc,#ffcf6a);box-shadow:0 0 10px var(--sc,#ff9d1a);opacity:0}'
  + '#phx-case-m .go2 .sp i{animation:phxcSp 1.2s cubic-bezier(.1,.7,.3,1) forwards;animation-delay:var(--dl)}@keyframes phxcSp{0%{opacity:1;transform:translate(0,0) scale(1)}100%{opacity:0;transform:translate(var(--x),var(--y)) scale(.3)}}'
  + '#phx-case-m .rs .rc{position:relative;z-index:3}'
  + '@media (max-width:600px){#phx-case-m .stg{border-radius:0}#phx-case-m .stg .cb{width:240px;height:240px}}'
  + '#phx-case-m .rl .tr{transition:filter .7s ease}#phx-case-m .rl.bl .tr{filter:blur(14px) saturate(.8) brightness(.75)}'
  + '#phx-case-m .rl .lk{position:absolute;inset:0;z-index:4;display:flex;align-items:center;justify-content:center;gap:10px;font:700 15px/1 ' + F + ';letter-spacing:1px;color:#fff;text-shadow:0 2px 10px rgba(0,0,0,.6);opacity:0;pointer-events:none;transition:opacity .4s}'
  + '#phx-case-m .rl.bl .lk{opacity:1}#phx-case-m .rl.bl .mk{opacity:.35}html.phx-day #phx-case-m .rl .lk{color:#1c1c22;text-shadow:0 2px 10px rgba(255,255,255,.8)}'
  + '#phx-case-m .rl .lk b{display:inline-flex;align-items:center;justify-content:center;width:34px;height:34px;border-radius:50%;background:rgba(253,75,3,.85);color:#fff;font-size:18px;text-shadow:none;box-shadow:0 0 18px rgba(253,75,3,.6)}'
  + '#phx-case-m .snd{width:36px;height:36px;margin-right:8px;border-radius:50%;border:1px solid rgba(128,128,128,.35);background:transparent;color:inherit;font-size:16px;line-height:1;cursor:pointer}#phx-case-m .snd:hover{border-color:#FD4B03}#phx-case-m .hd .rt{display:flex;align-items:center}'
  + '#phx-case-m .stg .ws{position:absolute;left:0;right:0;top:9%;z-index:3;text-align:center;font:700 26px/1.2 ' + F + ';letter-spacing:1px;background:linear-gradient(90deg,#ffd27a,#FD4B03,#ffd27a);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 2px 8px rgba(0,0,0,.45));opacity:0;transform:translateY(10px);transition:opacity .45s,transform .45s}'
  + '#phx-case-m .stg.on .ws{opacity:1;transform:none}html.phx-day #phx-case-m .stg .ws{filter:drop-shadow(0 2px 6px rgba(255,255,255,.8))}'
  + '#phx-case-m .tm.wl{font:700 14px/1.2 ' + F + ';color:#FD4B03;opacity:1}'
  + '@media (max-width:600px){#phx-case-m .stg .ws{font-size:18px;top:12%;padding:0 12px}}'
  + '#phx-case-m .tp{position:relative;flex-direction:column;justify-content:center;gap:2px!important;text-align:center;margin-bottom:12px!important}'
  + '#phx-case-m .tp .bk{position:absolute;left:0;top:0;height:36px;padding:0 14px;font-size:12px}'
  + '#phx-case-m .tp .ch{width:230px!important;height:230px!important;margin:-6px auto 0;animation:phxcFt 3.2s ease-in-out infinite}@keyframes phxcFt{0%,100%{transform:translateY(0);filter:drop-shadow(0 14px 22px rgba(0,0,0,.45)) drop-shadow(0 0 18px rgba(253,75,3,.25))}50%{transform:translateY(-8px);filter:drop-shadow(0 22px 26px rgba(0,0,0,.35)) drop-shadow(0 0 30px rgba(253,75,3,.45))}}'
  + '#phx-case-m .tp .nm{font-size:24px!important;margin-top:2px}#phx-case-m .tp .pr{margin-top:6px}#phx-case-m .tp .sb{text-align:center!important}'
  + '@media (max-width:600px){#phx-case-m .tp .ch{width:150px!important;height:150px!important}#phx-case-m .tp .bk{height:30px;padding:0 10px;font-size:10px}#phx-case-m .tp .nm{font-size:18px!important}}'
  + '#phx-case-m .iv{display:none}#phx-case-m.i .ls,#phx-case-m.i .bx > .op{display:none!important}#phx-case-m.i .iv{display:block}'
  + '#phx-case-m .inb{height:36px!important;padding:0 14px!important;margin-right:8px;font-size:12px!important}#phx-case-m .inb b{display:inline-flex;align-items:center;justify-content:center;min-width:20px;height:20px;padding:0 6px;border-radius:10px;background:#FD4B03;color:#fff;font:700 11px/1 Arial,sans-serif}'
  + '#phx-case-m .fst.on{background:linear-gradient(90deg,#FD4B03,#ff8a1f);border-color:#FD4B03;color:#fff}'
  + '#phx-case-m .by{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:10px;margin-top:12px;padding:10px;border-radius:14px;border:1px dashed rgba(253,75,3,.35)}'
  + '#phx-case-m .by .kq{font:13px/1 ' + F + '}#phx-case-m .by .kq b{color:#FD4B03;font-size:17px}#phx-case-m .by .kq.pl b{display:inline-block;animation:phxcP .45s cubic-bezier(.2,1.6,.4,1)}#phx-case-m .by .bt{height:34px;padding:0 16px;font-size:11px}'
  + '#phx-case-m .ac .mx{padding:0 16px}'
  + '#phx-case-m .mr{display:none;flex-direction:column;gap:8px}#phx-case-m.mm .mr{display:flex}#phx-case-m.mm .mn > .rl{display:none}'
  + '#phx-case-m .mr .rl{height:112px}#phx-case-m .mr .tr{top:9px}#phx-case-m .mr .it{width:100px;height:92px}#phx-case-m .mr .it img{width:58px;height:58px}#phx-case-m .mr .it span{font-size:10px;max-height:24px}'
  + '#phx-case-m .rc.wide{width:min(680px,94%)}#phx-case-m .rg{display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:10px;margin:8px 0 14px}'
  + '#phx-case-m .rg div{padding:10px 6px;border-radius:12px;border:1px solid var(--r);background:rgba(128,128,128,.08);font-size:11px;font-weight:700;text-align:center}#phx-case-m .rg img{display:block;width:64px;height:64px;object-fit:contain;margin:0 auto 6px;filter:drop-shadow(0 0 10px var(--r))}'
  + '#phx-case-m .rc .ef{color:#3ddc84;font-weight:700;font-size:13px;margin:-6px 0 12px}'
  + '#phx-case-m .ivh{display:flex;align-items:center;gap:14px;margin-bottom:14px}#phx-case-m .ivh h3{margin:0;font:700 18px/1 ' + F + '}#phx-case-m .ivh .bt{height:34px;padding:0 14px;font-size:12px}'
  + '#phx-case-m .kk{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-bottom:16px}#phx-case-m .kk div{display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:12px;background:rgba(128,128,128,.08);border:1px solid rgba(128,128,128,.2);font:12px/1.3 ' + F + '}#phx-case-m .kk img{width:44px;height:44px;object-fit:contain}#phx-case-m .kk b{font-size:16px;color:#FD4B03}'
  + '#phx-case-m .il{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px;max-height:50vh;overflow:auto;padding:2px}'
  + '#phx-case-m .il .p{padding:10px;border-radius:12px;border:1px solid rgba(128,128,128,.2);border-bottom:3px solid var(--r);background:rgba(128,128,128,.06);text-align:center;font-size:12px;font-weight:700}#phx-case-m .il img{display:block;width:70px;height:70px;object-fit:contain;margin:0 auto 6px}'
  + '#phx-case-m .il .d{font-size:10px;font-weight:400;opacity:.6;margin-top:4px}#phx-case-m .il .s{margin-top:6px;font-size:11px;color:#ff9d1a}#phx-case-m .iv .em{padding:40px;text-align:center;opacity:.6}#phx-case-m .iv .nt{margin-top:12px;font-size:11px;opacity:.55}'
  + '@media (max-width:600px){#phx-case-m .inb span{display:none}#phx-case-m .inb{padding:0 10px!important}#phx-case-m .kk{grid-template-columns:repeat(2,1fr)}#phx-case-m .mr .rl{height:96px}#phx-case-m .mr .it{width:80px;height:78px}#phx-case-m .mr .it img{width:44px;height:44px}#phx-case-m .ac .bt{height:36px;padding:0 12px;font-size:11px}}'
  + '#phx-case-m .il .s.ok{color:#3ddc84;font-weight:700}#phx-case-m .il .s.dn{color:#9aa3ad}#phx-case-m .il .us{height:32px;padding:0 18px;margin-top:8px;font-size:11px}'
  + '#phx-case-m .ac .fs{padding:0 18px}'
  + '#phx-case-m .bx{width:min(1200px,100%);background:linear-gradient(180deg,rgba(13,13,16,.35),rgba(13,13,16,.82) 70%,rgba(13,13,16,.95)),url(' + B + 'bg-vault.webp) center top/cover no-repeat,#0d0d10!important}'
  + 'html.phx-day #phx-case-m .bx{background:linear-gradient(180deg,rgba(250,246,242,.78),rgba(250,246,242,.93) 70%,#f6f1ec),url(' + B + 'bg-vault.webp) center top/cover no-repeat,#faf8f6!important}'
  + '#phx-case-m .kp{backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}#phx-case-m .ls,#phx-case-m .by{display:none!important}'
  + '#phx-case-m.o .bx > .op{display:grid!important;grid-template-columns:minmax(0,1fr) 300px;gap:18px;align-items:start}#phx-case-m.i .bx > .op{display:none!important}#phx-case-m .op .mn{min-width:0}'
  + '#phx-case-m .tp .bk{display:none!important}#phx-case-m .tp{margin-bottom:6px!important}'
  + '#phx-case-m .op .mn{display:flex;flex-direction:column}#phx-case-m .mn > .tp{order:0}#phx-case-m .mn > .ac{order:1;margin:0 0 14px!important}#phx-case-m .mn > .rl,#phx-case-m .mn > .mr{order:2}#phx-case-m .mn > .tb{order:3}'
  + '#phx-case-m .tp .nm{font-size:38px!important;letter-spacing:3px;background:linear-gradient(180deg,#fff3c4,#ffb340 55%,#e07a00);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 2px 10px rgba(253,140,30,.45))}'
  + 'html.phx-day #phx-case-m .tp .nm{background:linear-gradient(180deg,#ffb340,#e05a00);-webkit-background-clip:text;background-clip:text;filter:none}'
  + '#phx-case-m .stage{position:relative;width:100%;height:250px;display:flex;align-items:center;justify-content:center;overflow:visible}#phx-case-m .tp .inf{position:relative;z-index:3}#phx-case-m .op .mn{overflow:visible}'
  + '#phx-case-m .stage .ray{position:absolute;left:50%;top:50%;width:640px;height:640px;margin:-320px 0 0 -320px;background:repeating-conic-gradient(rgba(255,170,60,.2) 0 5deg,transparent 5deg 15deg);-webkit-mask:radial-gradient(circle,#000 0,rgba(0,0,0,.6) 28%,transparent 62%);mask:radial-gradient(circle,#000 0,rgba(0,0,0,.6) 28%,transparent 62%);animation:phxcR 40s linear infinite;pointer-events:none}'
  + '#phx-case-m .stage:after{content:"";position:absolute;left:50%;bottom:10px;width:300px;height:44px;margin-left:-150px;border-radius:50%;border:2px solid rgba(255,170,60,.75);box-shadow:0 0 30px rgba(253,75,3,.7),inset 0 0 20px rgba(253,75,3,.5);background:radial-gradient(ellipse,rgba(253,75,3,.35),transparent 70%);z-index:0}'
  + '#phx-case-m .tp .stage .ch{position:relative;z-index:2;width:225px!important;height:225px!important;margin:0 0 16px!important}'
  + '#phx-case-m .tp .ch.swp{animation:phxcSw .45s cubic-bezier(.2,1.3,.4,1),phxcFt 3.2s ease-in-out .45s infinite}@keyframes phxcSw{from{opacity:0;transform:scale(.8)}to{opacity:1;transform:none}}'
  + '#phx-case-m .sd{position:absolute;top:50%;width:140px;height:140px;object-fit:contain;margin-top:-62px;opacity:.42;filter:saturate(.6) brightness(.75);cursor:pointer;transition:.25s;z-index:1}#phx-case-m .sd:hover{opacity:.85;filter:none}'
  + '#phx-case-m .sd.pv{left:calc(50% - 320px)}#phx-case-m .sd.nx{right:calc(50% - 320px)}'
  + '#phx-case-m .ar{position:absolute;top:50%;margin-top:-22px;width:44px;height:44px;border-radius:50%;border:1px solid rgba(253,75,3,.65);background:rgba(20,20,24,.65);color:#FD4B03;font:400 28px/1 Arial,sans-serif;cursor:pointer;z-index:3;transition:.2s}#phx-case-m .ar:hover{background:#FD4B03;color:#fff}#phx-case-m .ar.l{left:6px}#phx-case-m .ar.r{right:6px}'
  + 'html.phx-day #phx-case-m .ar{background:rgba(255,255,255,.85)}'
  + '#phx-case-m .dots{display:flex;gap:7px;justify-content:center;margin:2px 0 6px}#phx-case-m .dots i{width:9px;height:9px;border-radius:50%;background:rgba(128,128,128,.4);cursor:pointer;transition:.2s}#phx-case-m .dots i.on{background:#FD4B03;box-shadow:0 0 8px #FD4B03;width:22px;border-radius:5px}'
  + '#phx-case-m .ac .go{height:56px!important;min-width:320px;font-size:18px!important;letter-spacing:1.5px;border-radius:0!important;padding:0 44px!important;clip-path:polygon(16px 0,calc(100% - 16px) 0,100% 50%,calc(100% - 16px) 100%,16px 100%,0 50%)}'
  + '#phx-case-m .kp{position:sticky;top:0;border-radius:18px;border:1px solid rgba(253,75,3,.45);background:linear-gradient(180deg,rgba(255,255,255,.05),rgba(255,255,255,.01));padding:14px}html.phx-day #phx-case-m .kp{background:linear-gradient(180deg,#fff,#fbf6f2)}'
  + '#phx-case-m .kp h4{margin:2px 0 12px;text-align:center;font:700 24px/1 ' + F + ';letter-spacing:3px;background:linear-gradient(180deg,#fff3c4,#ffb340 55%,#e07a00);-webkit-background-clip:text;background-clip:text;color:transparent}'
  + '#phx-case-m .kr{display:grid;grid-template-columns:60px 1fr auto;gap:8px;align-items:center;padding:8px;border-radius:12px;border:1px solid rgba(128,128,128,.22);margin-bottom:8px;cursor:pointer;transition:.2s}#phx-case-m .kr:hover{border-color:rgba(253,75,3,.6)}#phx-case-m .kr.on{border-color:#FD4B03;box-shadow:0 0 16px rgba(253,75,3,.35)}'
  + '#phx-case-m .kr img{width:60px;height:60px;object-fit:contain;filter:drop-shadow(0 3px 8px rgba(0,0,0,.35))}#phx-case-m .kr .kn{font:700 12.5px/1.2 ' + F + '}#phx-case-m .kr .ks{font-size:10.5px;opacity:.65;margin-top:3px}'
  + '#phx-case-m .kr .kc{display:inline-block;margin-top:6px;font:700 12px/1 ' + F + ';color:#FD4B03;padding:3px 8px;border-radius:8px;border:1px solid rgba(253,75,3,.5)}#phx-case-m .kr .kc.pl{animation:phxcP .45s cubic-bezier(.2,1.6,.4,1)}'
  + '#phx-case-m .kr .kb{display:flex;flex-direction:column;gap:5px}#phx-case-m .kr .kb .bt{height:32px;padding:0 10px;font-size:11px;min-width:86px}#phx-case-m .kr .kb .b5{height:24px;font-size:9.5px;background:transparent;color:inherit;border:1px solid rgba(253,75,3,.5);box-shadow:none}'
  + '#phx-case-m .kp .tot{text-align:center;font-size:11px;opacity:.65;margin-top:4px}'
  + '@media (max-width:900px){#phx-case-m.o .bx > .op{grid-template-columns:1fr}#phx-case-m .kp{position:static}#phx-case-m .sd{display:none}#phx-case-m .stage{height:210px}#phx-case-m .tp .stage .ch{width:180px!important;height:180px!important}#phx-case-m .stage:after{width:210px;margin-left:-105px}#phx-case-m .ac .go{min-width:0;width:100%}#phx-case-m .tp .nm{font-size:30px!important}}'
  + '#phx-case-m .it{background:radial-gradient(120% 80% at 50% 100%,color-mix(in srgb,var(--r) 55%,transparent) 0,transparent 72%),linear-gradient(180deg,color-mix(in srgb,var(--r) 24%,#17171c),#111115)!important;border:1px solid color-mix(in srgb,var(--r) 60%,transparent);border-bottom:3px solid var(--r)}'
  + 'html.phx-day #phx-case-m .it{background:radial-gradient(120% 80% at 50% 100%,color-mix(in srgb,var(--r) 40%,transparent) 0,transparent 72%),linear-gradient(180deg,color-mix(in srgb,var(--r) 14%,#fff),#fff)!important}'
  + '#phx-case-m .it span{color:#fff;text-shadow:0 1px 3px rgba(0,0,0,.6)}html.phx-day #phx-case-m .it span{color:#1c1c22;text-shadow:none}'
  + '#phx-case-m .tb .rw{background:linear-gradient(90deg,color-mix(in srgb,var(--r) 22%,transparent),transparent 80%)}'
  + '#phx-case-m .qn{display:inline-flex;align-items:center;gap:4px}#phx-case-m .qn .bt{width:40px;padding:0!important;font-size:18px}#phx-case-m .qn .qv{min-width:38px;text-align:center;font-weight:800;color:#FD4B03;font-size:15px}'
  + '#phx-case-m .pt{width:100%;text-align:center;font-size:12px;color:#ffb27a}#phx-case-m .pt b{color:#FD4B03}#phx-case-m .tb .pn{margin:-4px 0 10px;font-size:12px;color:#ffb27a}'
  + '#phx-case-m .mr.sq{display:flex;flex-direction:row;flex-wrap:wrap;justify-content:center;gap:6px;margin-top:10px}'
  + '#phx-case-m .mr.sq .q{width:74px;height:74px;border-radius:12px;border:1px dashed rgba(255,255,255,.18);display:flex;flex-direction:column;align-items:center;justify-content:center;font:700 16px/1 inherit;color:rgba(255,255,255,.35);overflow:hidden}'
  + '#phx-case-m .mr.sq .q.on{border:1px solid var(--r);border-bottom:3px solid var(--r);background:radial-gradient(100% 80% at 50% 100%,color-mix(in srgb,var(--r) 45%,transparent),transparent 70%),#141418;animation:phxcSw .4s}'
  + '#phx-case-m .mr.sq .q img{width:40px;height:40px;object-fit:contain}#phx-case-m .mr.sq .q span{font-size:9px;font-weight:600;color:#fff;text-align:center;line-height:1.1;padding:2px 3px;max-height:22px;overflow:hidden}'
  + 'html.phx-day #phx-case-m .mr.sq .q{border-color:rgba(0,0,0,.18);color:rgba(0,0,0,.3)}html.phx-day #phx-case-m .mr.sq .q.on{background:radial-gradient(100% 80% at 50% 100%,color-mix(in srgb,var(--r) 35%,transparent),transparent 70%),#fff}html.phx-day #phx-case-m .mr.sq .q span{color:#1c1c22}'
  + '#phx-case-m .hs{margin:0 0 14px;padding:12px 14px;border:1px solid rgba(253,75,3,.25);border-radius:14px;background:rgba(253,75,3,.06)}#phx-case-m .hs h4{margin:0 0 10px;font-size:14px}'
  + '#phx-case-m .hg{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}#phx-case-m .hg>div{display:flex;flex-direction:column;gap:3px;padding:8px 10px;border-radius:10px;background:rgba(255,255,255,.04);font-size:12px}#phx-case-m .hg i{font-style:normal;font-weight:800;color:#FD4B03}'
  + 'html.phx-day #phx-case-m .hg>div{background:rgba(0,0,0,.04)}@media (max-width:600px){#phx-case-m .hg{grid-template-columns:repeat(2,1fr)}}'
  + '#phx-case-m .dbn{margin:0 0 12px;padding:10px 12px;border-radius:12px;border:1px solid rgba(61,220,132,.35);background:rgba(61,220,132,.07);font-size:12px;line-height:1.45}#phx-case-m .dbn b{color:#3ddc84}'
  + '#phx-case-m .p .pcd{height:30px!important;padding:0 10px!important;font:700 12px/1 monospace!important;letter-spacing:.04em;margin:2px 0}'
  + '#phx-case-m .pcm{position:fixed;inset:0;z-index:30;display:none;align-items:center;justify-content:center;background:rgba(0,0,0,.6);backdrop-filter:blur(4px);}#phx-case-m .pcm.on{display:flex}'
  + '#phx-case-m .pcb{width:min(420px,92%);padding:22px;border-radius:18px;background:#16161b;border:1px solid #3ddc84;text-align:center;box-shadow:0 20px 60px rgba(0,0,0,.5);animation:phxcSw .35s}#phx-case-m .pcb h4{margin:0 0 12px;font-size:17px}'
  + '#phx-case-m .pcv{font:800 24px/1.2 monospace;letter-spacing:.08em;color:#3ddc84;padding:12px;border:1px dashed #3ddc84;border-radius:12px;margin-bottom:12px;user-select:all}#phx-case-m .pcb p{font-size:13px;margin:0 0 10px;opacity:.9}#phx-case-m .pcb .pcs{font-size:11px;opacity:.65}'
  + 'html.phx-day #phx-case-m .pcb{background:#fff;color:#1c1c22}'
  + '#phx-case-m .rw .ng{font-style:normal;color:#ffb27a;font-size:11px;opacity:.8}'
  + '#phx-case-m .rl .mk{transition:opacity .35s}#phx-case-m .rl.bl .mk{opacity:0!important;visibility:hidden}'
  + '#phx-case-m .tb .rw{position:relative;overflow:hidden;background:linear-gradient(90deg,color-mix(in srgb,var(--r) 38%,transparent) 0,color-mix(in srgb,var(--r) 14%,transparent) 45%,color-mix(in srgb,var(--r) 6%,transparent) 100%),#141418!important;border:1px solid color-mix(in srgb,var(--r) 40%,transparent)!important;border-left:4px solid var(--r)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.05),0 0 0 rgba(0,0,0,0);transition:transform .15s,box-shadow .15s}'
  + '#phx-case-m .tb .rw:after{content:"";position:absolute;inset:0;background:radial-gradient(60% 120% at 0 50%,color-mix(in srgb,var(--r) 30%,transparent),transparent 70%);pointer-events:none;opacity:.7}'
  + '#phx-case-m .tb .rw:hover{transform:translateX(2px);box-shadow:0 0 18px color-mix(in srgb,var(--r) 35%,transparent)}'
  + '#phx-case-m .tb .rw > *{position:relative;z-index:1}#phx-case-m .tb .rw img{filter:drop-shadow(0 0 8px color-mix(in srgb,var(--r) 70%,transparent))}'
  + '#phx-case-m .tb .rw b{padding:3px 8px;border-radius:999px;background:color-mix(in srgb,var(--r) 22%,rgba(0,0,0,.35));border:1px solid color-mix(in srgb,var(--r) 55%,transparent);color:#fff;font-size:12px}'
  + 'html.phx-day #phx-case-m .tb .rw{background:linear-gradient(90deg,color-mix(in srgb,var(--r) 26%,#fff) 0,color-mix(in srgb,var(--r) 9%,#fff) 50%,#fff 100%)!important;box-shadow:0 1px 3px rgba(0,0,0,.06)}'
  + 'html.phx-day #phx-case-m .tb .rw b{background:color-mix(in srgb,var(--r) 18%,#fff);color:#1c1c22}'
  + '#phx-case-m .bx:has(.stg[class*=" "]),#phx-case-m .bx:has(.rs.on){overflow:hidden!important}'
  + '#phx-case-m .stage .ch{transition:opacity .3s ease}#phx-case-m .stage .ch.hv{animation-play-state:paused!important;opacity:0}'
  + '#phx-case-m .stage .cho{position:absolute;z-index:3;object-fit:contain;pointer-events:none;opacity:0;transform:translateY(0) scale(1);transition:opacity .35s ease,transform .35s ease;filter:drop-shadow(0 0 30px rgba(255,190,90,.55))}#phx-case-m .stage .cho.on{opacity:1;transform:translateY(-4px) scale(1.03)}'
  + '#phx-case-m .stage .fth{position:absolute;z-index:4;pointer-events:none;filter:drop-shadow(0 0 8px rgba(255,170,80,.6))}#phx-case-m .stage .ash{position:absolute;z-index:3;border-radius:50%;pointer-events:none}'
  + '#phx-case-m .ac{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:10px;margin-top:16px}'
  + '#phx-case-m .tm{width:100%;text-align:center;font-size:12px;opacity:.7}'
  + '#phx-case-m .tb{margin-top:18px;display:none}#phx-case-m .tb.on{display:block}'
  + '#phx-case-m .tb h4{font:700 14px/1 ' + F + ';margin:0 0 10px;letter-spacing:.5px}#phx-case-m .tb .gr2{display:grid;grid-template-columns:repeat(2,1fr);gap:6px 14px}'
  + '#phx-case-m .tb .rw{display:flex;align-items:center;gap:10px;padding:6px 10px;border-radius:10px;background:rgba(128,128,128,.08);border-left:3px solid var(--r);font-size:13px}#phx-case-m .tb .rw img{width:30px;height:30px;object-fit:contain}#phx-case-m .tb .rw span{flex:1}#phx-case-m .tb .rw b{font-variant-numeric:tabular-nums}'
  + '#phx-case-m .tb .nt{margin-top:10px;font-size:11px;opacity:.6}'
  + '#phx-case-m .rs{position:absolute;inset:0;z-index:5;overflow:hidden;display:none;align-items:center;justify-content:center;background:rgba(5,5,8,.75);backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px);border-radius:22px}#phx-case-m .rs.on{display:flex;animation:phxcF .3s}'
  + 'html.phx-day #phx-case-m .rs{background:rgba(250,248,246,.8)}'
  + '#phx-case-m .rc{width:min(360px,90%);text-align:center;padding:26px 22px;border-radius:20px;border:1px solid var(--r);background:radial-gradient(80% 60% at 50% 30%,color-mix(in srgb,var(--r) 30%,transparent),transparent),#141418;box-shadow:0 0 50px color-mix(in srgb,var(--r) 45%,transparent);animation:phxcP .45s cubic-bezier(.2,1.4,.4,1)}'
  + 'html.phx-day #phx-case-m .rc{background:radial-gradient(80% 60% at 50% 30%,color-mix(in srgb,var(--r) 25%,transparent),transparent),#fff}'
  + '@keyframes phxcP{from{transform:scale(.6);opacity:0}to{transform:none;opacity:1}}'
  + '#phx-case-m .rc img{display:block;margin:0 auto;width:150px;height:150px;object-fit:contain;filter:drop-shadow(0 0 24px var(--r))}#phx-case-m .rc .rr{font:700 11px/1 Arial,sans-serif;letter-spacing:1.5px;text-transform:uppercase;color:var(--r);margin-top:8px}'
  + '#phx-case-m .rc .rn{font:700 20px/1.2 ' + F + ';margin:8px 0 6px}#phx-case-m .rc .rd{font-size:12px;opacity:.6;margin-bottom:16px}'
  + '@media (max-width:860px){#phx-case-m .ls{grid-template-columns:repeat(2,1fr);gap:10px}#phx-case-m .tb .gr2{grid-template-columns:1fr}}'
  + '@media (max-width:600px){#phx-case-m{padding:0}#phx-case-m .bx{max-height:100vh;height:100%;border-radius:0;padding:14px 12px 20px}#phx-case-m .tt{font-size:16px}#phx-case-m .nm{font-size:14px}#phx-case-m .pr{font-size:13px}#phx-case-m .cc{padding:10px 8px 12px}#phx-case-m .cc .bt{height:34px;font-size:11px;padding:0 8px}'
  + '#phx-case-m .tp{gap:12px}#phx-case-m .tp .ch{width:110px;height:110px}#phx-case-m .tp .nm{font-size:19px}#phx-case-m .rl{height:156px}#phx-case-m .it{width:118px;height:132px}#phx-case-m .it img{width:80px;height:80px}#phx-case-m .it span{font-size:11px}#phx-case-m .tr{top:12px}#phx-case-m .rl:before,#phx-case-m .rl:after{width:40px}#phx-case-m .rs{border-radius:0}}';
  try { var sh = new CSSStyleSheet(); sh.replaceSync(CSS); document.adoptedStyleSheets = document.adoptedStyleSheets.concat([sh]); }
  catch (e) { var st = document.createElement('style'); st.id = 'phx-case-css'; st.textContent = CSS; (document.head || document.documentElement).appendChild(st); }

  var M, cur = 0, busy = false, tick, multi = 1, qty = 1;
  /* keys + inventory: DEMO, kept in this browser. Live version = server (balance, keys, prizes, statuses). */
  function getJ(k, d){ try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function setJ(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function keys(){ var k = getJ('phxCaseKeys', null); return k && k.length === 4 ? k : [0, 0, 0, 0]; }
  function addKeys(i, n){ var k = keys(); k[i] = Math.max(0, (k[i] || 0) + n); setJ('phxCaseKeys', k); }
  function isDB(p){ return p && p.r && /^Deposit Bonus/.test(p.r[1]); }
  function mkCode(p){ var s = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', x = ''; for (var i = 0; i < 6; i++) x += s[Math.floor(Math.random() * s.length)]; var m = /(\d+)%/.exec(p.r[1]); return 'PHX-' + CASES[p.c].n.slice(0, 2) + (m ? m[1] : '') + '-' + x; }
  function pcPop(code, txt){
    var o = M.querySelector('.pcm'); if (!o) { o = document.createElement('div'); o.className = 'pcm'; M.appendChild(o); }
    o.innerHTML = '<div class="pcb"><h4>🎫 ' + T('Твой промокод', 'Your promo code') + '</h4><div class="pcv">' + code + '</div><p>' + txt + '</p><p class="pcs">' + T('Бонусы к депозиту не суммируются: один промокод — один депозит.', 'Deposit bonuses do not stack: one code — one deposit.') + '</p><div class="ac" style="margin:0;justify-content:center"><button class="bt gr pcd" type="button" data-c="' + code + '">' + T('Скопировать', 'Copy') + '</button><button class="bt gh pcx" type="button">' + T('Закрыть', 'Close') + '</button></div></div>';
    o.classList.add('on');
  }
  function inv(){ return getJ('phxCaseInv', []); }
  /* 25.12.2026: wins feed above the roulette — purple and orange wins; window.__phxCaseFeed (server, all players) when there is one, otherwise this browser's own wins */
  function fe(x){ return String(x == null ? '' : x).replace(/[<>&"]/g, ''); }
  function feedAdd(w, ci){ var f = getJ('phxCaseFeed', []); w.forEach(function(r){ if (rr(r) >= 2) f.unshift({ n: r[0], e: r[1], c: ci, t: Date.now() }); }); if (f.length > 20) f.length = 20; setJ('phxCaseFeed', f); }
  function feedR(){ if (!M) return; var ac = M.querySelector('.ac'); if (!ac) return; var fd = ac.querySelector('.fd'); if (!fd) { fd = document.createElement('div'); fd.className = 'fd'; ac.appendChild(fd); } var src = Array.isArray(window.__phxCaseFeed) && window.__phxCaseFeed.length ? window.__phxCaseFeed : getJ('phxCaseFeed', []); if (!src.length) { fd.innerHTML = ''; fd.style.display = 'none'; return; } fd.style.display = ''; fd.innerHTML = '<div>' + src.slice(0, 12).map(function(x){ return '🏆 ' + (x.u ? T('Игрок ', 'Player ') + fe(x.u) : T('Вы', 'You')) + ' · ' + (CASES[x.c] ? CASES[x.c].n : '') + ' · <b>' + fe(T(x.n, x.e || x.n)) + '</b>'; }).join('&nbsp;&nbsp;&nbsp;•&nbsp;&nbsp;&nbsp;') + '</div>'; }
  function spinN(n){ var m = n.match(/^(\d) бесплатн/); if (m) return +m[1]; if (/Double Case/.test(n)) return 2; if (/Restart|Бесплатное открытие/.test(n)) return 1; return 0; }
  function save(r, ci){ /* 25.12.2026: a key of the previous chest goes straight to the keys */ var km = /^k(\d)$/.exec(r[2]); if (km) { try { addKeys(+km[1] - 1, 1); } catch (e) {} } var a = inv(), sp = spinN(r[0]); a.unshift(sp ? { r: r, c: ci, t: Date.now(), sp: sp, u: 0 } : { r: r, c: ci, t: Date.now() }); if (km) a[0].k = 1; if (a.length > 300) a.length = 300; setJ('phxCaseInv', a); }
  function spins(ci){ var s = 0; inv().forEach(function(p){ if (p.sp && p.c === ci) s += p.sp - (p.u || 0); }); return s; }
  function useSpin(ci, idx){
    var a = inv(), j = -1;
    if (typeof idx === 'number' && a[idx] && a[idx].sp && a[idx].c === ci && a[idx].sp - (a[idx].u || 0) > 0) j = idx;
    else for (var q = a.length - 1; q >= 0; q--) { if (a[q].sp && a[q].c === ci && a[q].sp - (a[q].u || 0) > 0) { j = q; break; } }
    if (j < 0) return false; a[j].u = (a[j].u || 0) + 1; setJ('phxCaseInv', a); return true;
  }
  var lastSpin = false;
  var FAST = !!getJ('phxCaseFast', false);
  /* completed tree (18/18) -> 10 SPARK keys, once */
  function treeKey(){ try { if (getJ('phxTree22', []).length >= 18 && !localStorage.getItem('phxTreeKey22')) { localStorage.setItem('phxTreeKey22', '1'); addKeys(0, 10); return true; } } catch (e) {} return false; }
  /* prizes that are keys / free opens turn into keys */
  function effect(r, ci){
    var n = r[0], m = n.match(/^Ключ (SPARK|FLAME|BLAZE|PHOENIX)$/), ki = -1;
    if (m) CASES.forEach(function(c, q){ if (c.n === m[1]) ki = q; });
    if (ki >= 0) { addKeys(ki, 1); return T('🔑 Ключ ' + CASES[ki].n + ' добавлен', '🔑 ' + CASES[ki].n + ' key added'); }
    var sp = spinN(n);
    if (sp) return T('🎟 +' + sp + ' бесплатн. прокрут ' + CASES[ci].n + ' — в «Мои призы»', '🎟 +' + sp + ' free ' + CASES[ci].n + ' spin(s) — in «My prizes»');
    return '';
  }
  function ldate(t){ try { return new Intl.DateTimeFormat(RU ? 'ru-RU' : 'en-GB', { timeZone: 'Europe/London', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }).format(new Date(t)); } catch (e) { return ''; } }
  function freeTxt(){ return freeLeft() ? T('Бесплатный ключ сегодня', 'Free key today') : T('Бесплатный ключ через ', 'Free key in ') + untilMid(); }
  function list(){
    var k = keys();
    return CASES.map(function(c, i){
      var fr = i === 0 && freeLeft();
      return '<div class="cc" data-i="' + i + '" style="--c:' + c.c + '"><div class="im"><img src="' + B + c.img + '" alt=""></div><div class="nm">' + c.n + '</div><div class="pr">' + T('Ключ · ', 'Key · ') + money(c.p) + '</div>'
        + '<div class="sb' + (fr ? ' ok' : '') + '">' + (i === 0 ? freeTxt() : '🔑 ' + T('у тебя: ', 'you have: ') + (k[i] || 0)) + '</div>'
        + '<button class="bt" type="button">' + T('Открыть', 'Open') + '</button></div>';
    }).join('');
  }
  function build(){
    M = document.createElement('div'); M.id = 'phx-case-m';
    M.innerHTML = '<div class="bx"><div class="hd"><div class="tt">PHOINEXES <b>TREASURY</b><span class="dm">' + T('ДЕМО', 'DEMO') + '</span></div><div class="rt">'
      + '<button class="bt gh inb" type="button">🎁 <span>' + T('Мои призы', 'My prizes') + '</span> <b>0</b></button>'
      + '<button class="snd fst' + (FAST ? ' on' : '') + '" type="button" title="' + T('Быстрое открытие (без анимации)', 'Fast open (skip animation)') + '">⚡</button>'
      + '<button class="snd" type="button" aria-label="sound">' + (MUTE ? '🔇' : '🔊') + '</button><button class="x" type="button" aria-label="close">×</button></div></div>'
      + '<div class="ls"></div>'
      + '<div class="op"><div class="mn"><div class="tp"><div class="inf"><div class="nm"></div><div class="pr"></div><div class="sb"></div></div>'
      + '<div class="stage"><div class="ray"></div><img class="sd pv" alt=""><img class="ch" alt=""><img class="sd nx" alt=""><button class="ar l" type="button" aria-label="prev">‹</button><button class="ar r" type="button" aria-label="next">›</button></div>'
      + '<div class="dots">' + CASES.map(function(c, i){ return '<i data-i="' + i + '"></i>'; }).join('') + '</div><button class="bt gh bk" type="button">←</button></div>'
      + '<div class="rl bl"><div class="tr"></div><i class="mk"></i><div class="lk"><b>?</b>' + T('Открой сундук — узнаешь приз', 'Open the chest to reveal the prize') + '</div></div>'
      + '<div class="mr"></div>'
      + '<div class="ac"><button class="bt go" type="button"></button><button class="bt gr fs" type="button"></button><span class="qn"><button class="bt gh qm" type="button" aria-label="-">−</button><b class="qv">1</b><button class="bt gh qp" type="button" aria-label="+">+</button></span><button class="bt gh od" type="button">' + T('Шансы', 'Odds') + '</button><div class="tm"></div><div class="pt"></div></div>'
      + '<div class="by"><span class="kq"></span><button class="bt gh bu" data-n="1" type="button"></button><button class="bt gh bu" data-n="5" type="button"></button></div>'
      + '<div class="tb"></div></div><div class="kp"></div></div>'
      + '<div class="iv"></div>'
      + '<div class="ft">' + T('Демо-режим: ключи и призы для примера, средства не списываются и ничего не начисляется. Шансы предварительные.', 'Demo mode: keys and prizes are examples, nothing is charged or credited. Odds are preliminary.') + '</div>'
      + '<div class="rs"></div><div class="stg"><div class="ws"></div><div class="ry"></div><div class="fl"></div><div class="sp"></div><div class="cb"><img class="c1" alt=""><img class="c2" alt=""></div></div></div>';
    document.body.appendChild(M);
    M.addEventListener('mouseover', function(e){ var c = e.target.closest && e.target.closest('.stage .ch'); if (c) hovOn(); });
    M.addEventListener('mouseout', function(e){ var c = e.target.closest && e.target.closest('.stage .ch'); if (c && !(e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest('.stage .ch'))) hovOff(); });
    M.addEventListener('click', function(e){
      var t = e.target;
      if (t.closest('.fst')) { FAST = !FAST; setJ('phxCaseFast', FAST); t.closest('.fst').classList.toggle('on', FAST); return; }
      if (t.closest('.snd')) { MUTE = !MUTE; try { localStorage.setItem('phxCaseMute', MUTE ? '1' : '0'); } catch (x) {} t.closest('.snd').textContent = MUTE ? '🔇' : '🔊'; if (!MUTE) tone(880, .12, 'sine', .1); return; }
      if (t === M || t.closest('.x')) return closeM();
      if (t.closest('.inb') || t.closest('.ip')) { if (!busy) { M.querySelector('.rs').classList.remove('on'); showInv(); } return; }
      if (t.closest('.ib')) { M.classList.remove('i'); M.querySelector('.ls').innerHTML = list(); if (M.classList.contains('o')) goTxt(); return; }
      var cc = t.closest('.cc'); if (cc) return view(+cc.getAttribute('data-i'));
      if (t.closest('.bk')) { if (!busy) { M.classList.remove('o', 'mm'); M.querySelector('.ls').innerHTML = list(); } return; }
      if (t.closest('.od')) { M.querySelector('.tb').classList.toggle('on'); return; }
      var kb = t.closest('.kbuy'); if (kb) { buyK(+kb.getAttribute('data-i'), +kb.getAttribute('data-n')); return; }
      var kr = t.closest('.kr'); if (kr) { if (!busy) view(+kr.getAttribute('data-i')); return; }
      if (t.closest('.ar.l') || t.closest('.sd.pv')) { if (!busy) view((cur + 3) % 4); return; }
      if (t.closest('.ar.r') || t.closest('.sd.nx')) { if (!busy) view((cur + 1) % 4); return; }
      var dt = t.closest('.dots i'); if (dt) { if (!busy) view(+dt.getAttribute('data-i')); return; }
      if (t.closest('.fs')) return start(1, true);
      var dbx = t.closest('.dbx'); if (dbx) { var a2 = inv(), i2 = +dbx.getAttribute('data-i'), p2 = a2[i2]; if (!p2 || !isDB(p2)) return; if (!p2.pc) { p2.pc = mkCode(p2); p2.pa = Date.now(); setJ('phxCaseInv', a2); } showInv(); pcPop(p2.pc, T('Напиши в техподдержку и отправь этот промокод, чтобы получить «' + p2.r[0] + '» к депозиту.', 'Message support with this code to receive «' + p2.r[1] + '» on your deposit.')); return; }
      var pcd = t.closest('.pcd'); if (pcd) { var cd = pcd.getAttribute('data-c'); try { navigator.clipboard.writeText(cd); } catch (x) {} var old = pcd.innerHTML; pcd.innerHTML = '✅ ' + T('Скопировано', 'Copied'); setTimeout(function(){ pcd.innerHTML = old; }, 1400); return; }
      if (t.closest('.pcx') || t.classList.contains('pcm')) { var pm = M.querySelector('.pcm'); if (pm) pm.classList.remove('on'); return; }
      var us = t.closest('.us'); if (us) { if (busy) return; var a = inv(), ii = +us.getAttribute('data-i'); if (!a[ii]) return; view(a[ii].c); return start(1, true, ii); }
      if (t.closest('.qm')) { if (!busy && qty > 1) { qty--; goTxt(); } return; }
      if (t.closest('.qp')) { if (!busy && qty < 10) { qty++; goTxt(); } return; }
      if (t.closest('.go')) return start(qty);
      var mx = t.closest('.mx'); if (mx) return start(+mx.getAttribute('data-n'));
      if (t.closest('.ag')) { M.querySelector('.rs').classList.remove('on'); blurAll(); return start(multi, lastSpin); }
      if (t.closest('.cl')) { M.querySelector('.rs').classList.remove('on'); blurAll(); return; }
    });
    document.addEventListener('keydown', function(e){ if (e.key === 'Escape' && document.documentElement.classList.contains('phx-caseon')) closeM(); });
  }
  function blurAll(){ [].forEach.call(M.querySelectorAll('.op .rl'), function(r){ r.classList.add('bl'); }); }
  function badge(){ var b = M.querySelector('.inb b'); if (b) b.textContent = inv().length; }
  function goTxt(){
    var k = keys()[cur] || 0, fr = cur === 0 && freeLeft(), p = CASES[cur].p;
    var g = M.querySelector('.go'), tm = M.querySelector('.tm');
    tm.classList.remove('wl');
    g.classList.toggle('gr', fr);
    var fq = fr && qty === 1; g.classList.toggle('gr', fq);
    g.textContent = fq ? T('Открыть бесплатно', 'Open for free') : (k >= qty ? T('Открыть', 'Open') + (qty > 1 ? ' ×' + qty : '') + ' · 🔑 ' + qty : (qty > 1 ? T('Нужно ключей: ', 'Keys needed: ') + qty + ' 🔑' : T('Нужен ключ 🔑', 'Key needed 🔑')));
    g.disabled = busy || (!fq && k < qty);
    var qv = M.querySelector('.qv'); if (qv) qv.textContent = '×' + qty;
    [].forEach.call(M.querySelectorAll('.qm,.qp'), function(b){ b.disabled = busy || (b.classList.contains('qm') ? qty <= 1 : qty >= 10); });
    var pl = (cur === 0 ? 50 : 10) - (getJ('phxCasePity', [0, 0, 0, 0])[cur] || 0), pt = M.querySelector('.pt');
    if (pt) pt.innerHTML = '🔥 ' + (pl <= 1 ? T('Следующее открытие — <b>гарантированный легендарный приз</b>', 'Next opening — <b>guaranteed legendary prize</b>') : T('Гарантированный легендарный приз через <b>' + pl + '</b> откр.', 'Guaranteed legendary prize in <b>' + pl + '</b> openings')) + ' · ' + T('Открыто: ', 'Opened: ') + '<b>' + (getJ('phxCaseOpens', [0, 0, 0, 0])[cur] || 0) + '</b>';
    var sN = spins(cur), fsb = M.querySelector('.fs'); fsb.style.display = sN > 0 ? '' : 'none'; fsb.textContent = T('🎟 Бесплатное открытие', '🎟 Free open') + ' (' + sN + ')'; fsb.disabled = busy;
    [].forEach.call(M.querySelectorAll('.mx'), function(b){ var n = +b.getAttribute('data-n'); b.textContent = T('Открыть ×', 'Open ×') + n + ' · 🔑 ' + n; b.disabled = busy || k < n; });
    var ka = keys(), sig = ka.join(',') + '|' + cur + '|' + busy;
    var kp = M.querySelector('.kp');
    if (kp.getAttribute('data-s') !== sig) {
      kp.setAttribute('data-s', sig);
      kp.innerHTML = '<h4>' + T('КЛЮЧИ', 'KEYS') + '</h4>' + CASES.map(function(c, i){
        return '<div class="kr' + (i === cur ? ' on' : '') + '" data-i="' + i + '"><img src="' + B + 'k' + (i + 1) + '.webp" alt=""><div><div class="kn">' + T('Ключ ' + c.n, c.n + ' key') + '</div><div class="ks">' + T('открывает 1 сундук ', 'opens 1 ') + c.n + '</div><span class="kc">🔑 ×' + (ka[i] || 0) + '</span></div>'
          + '<div class="kb"><button class="bt kbuy" data-i="' + i + '" data-n="1" type="button"' + (busy ? ' disabled' : '') + '>' + money(c.p) + '</button><button class="bt kbuy b5" data-i="' + i + '" data-n="5" type="button"' + (busy ? ' disabled' : '') + '>×5 · ' + money(c.p * 5) + '</button></div></div>';
      }).join('') + '<div class="tot">' + T('1 ключ = 1 открытие сундука. Демо: без оплаты.', '1 key = 1 chest opening. Demo: no payment.') + '</div>';
    }
    [].forEach.call(M.querySelectorAll('.ar,.sd'), function(b){ b.style.pointerEvents = busy ? 'none' : ''; });
    tm.textContent = cur === 0 && !fr ? T('Бесплатный ключ через ', 'Next free key in ') + untilMid() + T(' (по Лондону)', ' (London time)') : '';
    var sb = M.querySelector('.tp .sb'); sb.className = 'sb' + (fr ? ' ok' : ''); sb.textContent = cur === 0 ? freeTxt() : T(ODDS[cur].length + ' призов', ODDS[cur].length + ' prizes');
    badge();
  }
  function buyK(i, n){
    if (busy) return; ac();
    addKeys(i, n); /* DEMO: no payment. Live: request to server, charge balance, then add keys */
    tone(1320, .12, 'triangle', .1); tone(1760, .16, 'sine', .08, .08);
    goTxt();
    var q = M.querySelector('.kr[data-i="' + i + '"] .kc'); if (q) { q.classList.remove('pl'); void q.offsetWidth; q.classList.add('pl'); }
  }
  function cell(r){ return '<div class="it" style="--r:' + rc(r) + '"><img src="' + ic(r[2]) + '" alt=""><span>' + T(r[0], r[1]) + '</span></div>'; }
  var WIN = 84;
  function stripIn(tr, win){
    var rows = ODDS[cur], h = '';
    for (var i = 0; i < 96; i++) h += cell(i === WIN && win ? win : tease(rows));
    tr.style.transition = 'none'; tr.style.transform = 'translateX(0)'; tr.innerHTML = h;
  }
  function park(rl){ var tr = rl.querySelector('.tr'), w = tr.firstChild.offsetWidth + 8; tr.style.transform = 'translateX(' + Math.round(rl.offsetWidth / 2 - 6 * w - (w - 8) / 2) + 'px)'; }
  function slide(d){
    hovOff();
    var st = M.querySelector('.stage'); if (!st || !st.animate) return false;
    var ch = M.querySelector('.ch'), pv = M.querySelector('.sd.pv'), nx = M.querySelector('.sd.nx');
    [].forEach.call(st.querySelectorAll('.phxg'), function(x){ x.remove(); }); clearTimeout(slide.t);
    [ch, pv, nx].forEach(function(e){ e.style.visibility = ''; e.style.opacity = ''; });
    if (!pv.offsetParent) { ch.animate([{ transform: 'translateX(' + d * 90 + 'px) scale(.85)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 420, easing: 'cubic-bezier(.2,.9,.3,1)' }); return true; }
    var sr = st.getBoundingClientRect();
    function bx(e){ var r = e.getBoundingClientRect(); return [r.left - sr.left, r.top - sr.top, r.width, r.height]; }
    var C = bx(ch), P = bx(pv), N = bx(nx), from = d > 0 ? N : P, to = d > 0 ? P : N, gone = d > 0 ? pv : nx, fresh = d > 0 ? nx : pv;
    var off = [to[0] - d * 150, to[1] + 10, to[2] * .8, to[3] * .8], DIM = 'saturate(.6) brightness(.75)', T0 = 600;
    function g(src, a, b, oa, ob, fa, fb, z){
      var im = document.createElement('img'); im.src = src; im.className = 'phxg'; im.alt = '';
      im.style.cssText = 'position:absolute;margin:0;left:' + a[0] + 'px;top:' + a[1] + 'px;width:' + a[2] + 'px;height:' + a[3] + 'px;object-fit:contain;transform-origin:0 0;pointer-events:none;z-index:' + z;
      st.appendChild(im);
      im.animate([{ transform: 'none', opacity: oa, filter: fa }, { transform: 'translate(' + (b[0] - a[0]) + 'px,' + (b[1] - a[1]) + 'px) scale(' + (b[2] / a[2]) + ',' + (b[3] / a[3]) + ')', opacity: ob, filter: fb }], { duration: T0, easing: 'cubic-bezier(.45,.05,.2,1)', fill: 'forwards' });
      return im;
    }
    var gs = [g(gone.src, to, off, .42, 0, DIM, DIM, 1), g(ch.src, C, to, 1, .42, 'brightness(1)', DIM, 2), g(fresh.src, from, C, +getComputedStyle(fresh).opacity || .42, 1, getComputedStyle(fresh).filter === 'none' ? 'brightness(1)' : DIM, 'brightness(1.08)', 3)];
    [ch, pv, nx].forEach(function(e){ e.style.visibility = 'hidden'; });
    slide.t = setTimeout(function(){
      gs.forEach(function(x){ x.remove(); }); ch.style.visibility = ''; gone.style.visibility = '';
      fresh.style.opacity = '0'; fresh.style.visibility = ''; requestAnimationFrame(function(){ requestAnimationFrame(function(){ fresh.style.opacity = ''; }); });
    }, T0);
    return true;
  }
  function bgfit(){
    var bx = M && M.querySelector('.bx'), st = M && M.querySelector('.stage'); if (!bx || !st || !st.offsetParent) return;
    var br = bx.getBoundingClientRect(), sr = st.getBoundingClientRect(), cx = sr.left + sr.width / 2 - br.left, cy = sr.top + sr.height / 2 - br.top + bx.scrollTop * 0, bw = bx.clientWidth, R = 1.788;
    var w = Math.max(2 * Math.max(cx, bw - cx), bw), h = Math.max(w / R, cy / .43); w = h * R;
    bx.style.setProperty('background-size', 'auto, ' + Math.round(w) + 'px ' + Math.round(h) + 'px', 'important');
    bx.style.setProperty('background-position', '0 0, ' + Math.round(cx - w / 2) + 'px ' + Math.round(cy - h * .43) + 'px', 'important');
  }
  if (!window.__phxBgFit) { window.__phxBgFit = 1; addEventListener('resize', function(){ clearTimeout(bgfit.t); bgfit.t = setTimeout(function(){ try { bgfit(); } catch (e) {} }, 120); }); }
  function view(i){
    setTimeout(function(){ try { bgfit(); } catch (e) {} }, 30);
    var dd = (i - cur + 4) % 4, sl = M.classList.contains('o') && (dd === 1 || dd === 3) && slide(dd === 1 ? 1 : -1);
    cur = i; var c = CASES[i]; try { new Image().src = openImg(c); } catch (e) {}
    M.classList.remove('i', 'mm'); M.classList.add('o'); var chI = M.querySelector('.ch'); chI.src = B + c.img; chI.classList.remove('swp'); if (!sl) { void chI.offsetWidth; chI.classList.add('swp'); }
    M.querySelector('.sd.pv').src = B + CASES[(i + 3) % 4].img; M.querySelector('.sd.nx').src = B + CASES[(i + 1) % 4].img;
    [].forEach.call(M.querySelectorAll('.dots i'), function(d, q){ d.classList.toggle('on', q === i); });
    M.querySelector('.tp .nm').textContent = c.n; M.querySelector('.tp .pr').textContent = T('Ключ · ', 'Key · ') + money(c.p);
    M.querySelector('.tb').innerHTML = '<h4>' + T('Шансы выпадения', 'Drop chances') + ' · ' + c.n + '</h4><div class="pn">🔥 ' + T('Каждое ' + (i === 0 ? '50' : '10') + '-е открытие этого сундука — гарантированный легендарный приз (оранжевые).', 'Every ' + (i === 0 ? '50' : '10') + 'th opening of this chest gives a guaranteed legendary prize (orange).') + T(' А ещё в каждых 10 открытиях: синий (редкий) приз — не позже 2-го открытия', ' Also in every 10 openings: a blue (rare) prize by the 2nd opening') + (i > 0 ? T(', фиолетовый (эпический) — не позже 6-го', ', a purple (epic) one by the 6th') : '') + '.' + '</div><div class="gr2">' + ODDS[i].map(function(r){
      var k = rr(r); return '<div class="rw" style="--r:' + rc(r) + '" title="' + T(RAR[k][0], RAR[k][1]) + '"><img src="' + ic(r[2]) + '" alt=""><span>' + T(r[0], r[1]) + (r[5] ? ' <i class="ng" title="' + T('Не входит в гарантию', 'Not part of the guarantee') + '">✦</i>' : '') + '</span><b>' + pct(r[3]) + '</b></div>';
    }).join('') + '</div><div class="nt">' + T('Предварительные шансы (демо). Финальные шансы утверждает компания.', 'Preliminary odds (demo). Final odds are set by the company.') + '</div>';
    var rl = M.querySelector('.mn > .rl'); stripIn(rl.querySelector('.tr'), null); rl.classList.add('bl'); park(rl);
    M.querySelector('.mr').innerHTML = ''; M.querySelector('.mr').classList.remove('sq');
    goTxt();
  }
  function sparks(el, col){
    var h = '';
    for (var i = 0; i < 30; i++) { var a = Math.random() * 6.283, d = 150 + Math.random() * 230; h += '<i style="--x:' + Math.round(Math.cos(a) * d) + 'px;--y:' + Math.round(Math.sin(a) * d) + 'px;--dl:' + (Math.random() * .18).toFixed(2) + 's"></i>'; }
    el.innerHTML = h; el.style.setProperty('--sc', col);
  }
  function openImg(c){ return B + c.img.replace('.webp', '-open.webp'); }
  /* hover on the main chest: it opens a little and phoenix feathers in the chest's colours fly out */
  var FC = [['#ff7a2f', '#ffcf6a', '#7a5a48'], ['#e6efff', '#9fc3ff', '#8a8f99'], ['#ffd36a', '#ff9b3a', '#d7c4ff'], ['#e8ccff', '#8fe9ff', '#ffffff']], HOV = { on: false, t: 0, el: null };
  /* ash and embers trailing behind a feather */
  function ash(st, x, y, cs){
    var a = document.createElement('i'), s = 2 + Math.random() * 3, c = cs[Math.floor(Math.random() * cs.length)];
    a.className = 'ash'; a.style.cssText = 'left:' + x + 'px;top:' + y + 'px;width:' + s + 'px;height:' + s + 'px;background:' + c + ';box-shadow:0 0 ' + (s * 2.5) + 'px ' + c;
    st.appendChild(a);
    var an = a.animate([{ transform: 'translate(-50%,-50%) scale(1)', opacity: .95 }, { transform: 'translate(calc(-50% + ' + ((Math.random() - .5) * 30) + 'px),' + (14 + Math.random() * 30) + 'px) scale(.3)', opacity: 0 }], { duration: 900 + Math.random() * 700, easing: 'ease-out' });
    an.onfinish = function(){ a.remove(); };
  }
  function feathers(){
    var st = M.querySelector('.stage'), ch = M.querySelector('.stage .ch'); if (!st || !ch || !HOV.on) return;
    var sr = st.getBoundingClientRect(), r = ch.getBoundingClientRect(), ci = cur, cs = FC[ci] || FC[0], n = Math.random() < .3 ? 2 : 1;
    for (var k = 0; k < n; k++) (function(){
      var f = document.createElement('img'), sz = 13 + Math.random() * 9; f.className = 'fth'; f.alt = ''; f.src = B + 'fe' + (ci + 1) + '.webp';
      var x = r.left - sr.left + r.width * (.3 + Math.random() * .4), y = r.top - sr.top + r.height * .38;
      f.style.cssText = 'left:' + x + 'px;top:' + y + 'px;width:' + sz + 'px;height:auto';
      st.appendChild(f);
      var dx = (Math.random() - .5) * 200, dy = -(110 + Math.random() * 120), D = 3400 + Math.random() * 1600, sw = 18 + Math.random() * 26, sg = Math.random() < .5 ? 1 : -1, r0 = (Math.random() - .5) * 40, kf = [];
      for (var q = 0; q <= 6; q++) { var p = q / 6, up = Math.sin(p * Math.PI * .5), xs = dx * p + sg * sw * Math.sin(p * Math.PI * 3), ys = dy * up + (p > .55 ? (p - .55) * 70 : 0), rt = r0 + sg * 28 * Math.sin(p * Math.PI * 3 + .6) + p * sg * 40;
        kf.push({ transform: 'translate(calc(-50% + ' + xs.toFixed(1) + 'px),' + ys.toFixed(1) + 'px) rotate(' + rt.toFixed(1) + 'deg) scale(' + (q === 0 ? .5 : 1 - p * .12).toFixed(2) + ')', opacity: q === 0 ? 0 : q === 6 ? 0 : q === 1 ? .9 : 1 - Math.max(0, p - .6) * 1.6 }); }
      var an = f.animate(kf, { duration: D, easing: 'ease-in-out' });
      var tr = setInterval(function(){ var fr = f.getBoundingClientRect(), s2 = st.getBoundingClientRect(); if (fr.width) ash(st, fr.left - s2.left + fr.width / 2, fr.top - s2.top + fr.height * .85, cs); }, 85);
      an.onfinish = function(){ clearInterval(tr); f.remove(); };
    })();
  }
  function hovOn(){
    if (HOV.on || busy || !(window.matchMedia && matchMedia('(hover:hover)').matches)) return;
    var st = M.querySelector('.stage'), ch = M.querySelector('.stage .ch'); if (!st || !ch || !ch.offsetParent || st.querySelector('.phxg')) return;
    HOV.on = true; ch.classList.add('hv');
    var sr = st.getBoundingClientRect(), r = ch.getBoundingClientRect(), o = document.createElement('img');
    o.className = 'cho'; o.alt = ''; o.src = openImg(CASES[cur]);
    o.style.cssText = 'left:' + (r.left - sr.left) + 'px;top:' + (r.top - sr.top) + 'px;width:' + r.width + 'px;height:' + r.height + 'px';
    st.appendChild(o); HOV.el = o; requestAnimationFrame(function(){ requestAnimationFrame(function(){ o.classList.add('on'); }); });
    feathers(); clearInterval(HOV.t); HOV.t = setInterval(function(){ if (Math.random() < .8) feathers(); }, 900);
  }
  function hovOff(){
    if (!HOV.on) return; HOV.on = false; clearInterval(HOV.t);
    var ch = M.querySelector('.stage .ch'); if (ch) ch.classList.remove('hv');
    var o = HOV.el; HOV.el = null; if (o) { o.classList.remove('on'); setTimeout(function(){ o.remove(); }, 400); }
  }
  function cover(el){ var bx = M.querySelector('.bx'); el.style.top = bx.scrollTop + 'px'; el.style.bottom = 'auto'; el.style.height = bx.clientHeight + 'px'; }
  function intro(cb){
    var sg = M.querySelector('.stg'), c = CASES[cur]; cover(sg);
    sg.querySelector('.c1').src = B + c.img; sg.querySelector('.c2').src = openImg(c);
    sparks(sg.querySelector('.sp'), '#ffcf6a');
    sg.querySelector('.ws').textContent = window.__phxWish || '';
    sg.className = 'stg'; void sg.offsetWidth; sg.className = 'stg on';
    setTimeout(function(){ sg.classList.add('sh'); SND.rattle(); }, 450);
    setTimeout(function(){ sg.classList.remove('sh'); sg.classList.add('opn'); void sg.offsetWidth; sg.classList.add('go2'); SND.open(); }, 1700);
    setTimeout(function(){ sg.classList.add('out'); }, 2900);
    setTimeout(function(){ sg.className = 'stg'; cb(); }, 3350);
  }
  function start(n, viaSpin, idx){
    if (busy) return; hovOff();
    var k = keys()[cur] || 0, fr = !viaSpin && n === 1 && cur === 0 && freeLeft();
    if (viaSpin) { n = 1; if (!useSpin(cur, idx)) return; }
    else if (!fr && k < n) return;
    busy = true; multi = n; lastSpin = !!viaSpin; ac();
    if (!viaSpin) { if (fr) useFree(); else addKeys(cur, -n); }
    var wins = [], gar = [], gpe = [], pc = getJ('phxCasePity', [0, 0, 0, 0]), ep = getJ('phxCaseEpic', [0, 0, 0, 0]);
    /* 24.12.2026: in every 10 openings of a chest — a blue (rare) prize by the 2nd opening, a purple (epic) one by the 6th (FLAME, BLAZE, PHOENIX), and the 10th is a guaranteed legendary; a colour that already dropped by itself in these 10 is not forced again */
    var bl = getJ('phxCaseBlue', [0, 0, 0, 0]);
    for (var i = 0; i < n; i++) { pc[cur] = (pc[cur] || 0) + 1; var w;
      var PT = cur === 0 ? 50 : 10, pos = (pc[cur] - 1) % 10 + 1; /* 28.12.2026: SPARK — guaranteed legendary every 50 openings (others every 10); blue/purple still every 10 */ if (pos === 1 && pc[cur] > 1) { ep[cur] = 0; bl[cur] = 0; }
      if (pc[cur] >= PT) { pc[cur] = 0; ep[cur] = 0; bl[cur] = 0; gar.push(i); w = pickLeg(ODDS[cur]); }
      else if (cur > 0 && pos >= 6 && !ep[cur]) { ep[cur] = 1; gpe.push(i); w = pickEpic(ODDS[cur]); }
      else if (pos >= 2 && !bl[cur]) { bl[cur] = 1; w = pickRare(ODDS[cur]); }
      else { w = pick(ODDS[cur]); var spn = /^(f0[456]|k\d)$/.test(w[2]); if (rr(w) === 2 && !spn) ep[cur] = 1; if (rr(w) === 1 && !spn) bl[cur] = 1; }
      wins.push(w); }
    setJ('phxCasePity', pc); setJ('phxCaseEpic', ep); setJ('phxCaseBlue', bl); try { feedAdd(wins, cur); setTimeout(feedR, 9000); } catch (e) {} var oc = getJ('phxCaseOpens', [0, 0, 0, 0]); oc[cur] = (oc[cur] || 0) + n; setJ('phxCaseOpens', oc);
    var wsh = WISH[Math.floor(Math.random() * WISH.length)]; window.__phxWish = T(wsh[0], wsh[1]);
    M.classList.remove('mm');
    goTxt(); M.querySelector('.bk').disabled = true;
    var rows, mr = M.querySelector('.mr');
    rows = [M.querySelector('.mn > .rl')]; mr.innerHTML = ''; mr.classList.toggle('sq', n > 1);
    if (n > 1) { var h = ''; for (var j = 0; j < n; j++) h += '<div class="q">' + (j + 1) + '</div>'; mr.innerHTML = h; }
    stripIn(rows[0].querySelector('.tr'), wins[0]); park(rows[0]);
    function go(){
      var tmw = M.querySelector('.tm'); tmw.textContent = window.__phxWish; tmw.classList.add('wl');
      var rl = rows[0], j = 0;
      function one(){
        if (n > 1) { tmw.textContent = T('Прокрут ', 'Spin ') + (j + 1) + T(' из ', ' of ') + n + (gar.indexOf(j) >= 0 ? T(' · 🔥 гарантированный легендарный', ' · 🔥 guaranteed legendary') : gpe.indexOf(j) >= 0 ? T(' · 💜 гарантированный фиолетовый', ' · 💜 guaranteed purple') : ''); }
        else if (gar.length) tmw.textContent = T('🔥 Гарантированный легендарный приз!', '🔥 Guaranteed legendary prize!'); else if (gpe.length) tmw.textContent = T('💜 Гарантированный фиолетовый приз!', '💜 Guaranteed purple prize!');
        if (j > 0) { stripIn(rl.querySelector('.tr'), wins[j]); park(rl); }
        roll(rl, wins[j], FAST ? (n > 1 ? 900 : 1300) : (n > 1 ? 3600 : 8500), true, function(){
          if (n > 1) { var q = mr.children[j], r = wins[j], kq = rr(r); if (q) { q.className = 'q on'; q.style.setProperty('--r', rc(r)); q.innerHTML = '<img src="' + ic(r[2]) + '" alt=""><span>' + T(r[0], r[1]) + '</span>'; } if (kq >= 1) SND.win(kq); }
          if (++j < n) setTimeout(one, FAST ? 250 : 700); else finish(wins);
        });
      }
      one();
    }
    try { var bx0 = M.querySelector('.bx'), rl0 = M.querySelector('.mn > .rl'), dy = rl0.getBoundingClientRect().top - bx0.getBoundingClientRect().top; if (dy < 0 || dy > bx0.clientHeight - 200) bx0.scrollTop += dy - Math.max(60, bx0.clientHeight * .4); } catch (e) {}
    if (FAST) { SND.open(); go(); } else intro(go);
  }
  function roll(rl, win, D, snd, cb){
    var tr = rl.querySelector('.tr'), mk = rl.querySelector('.mk'), cells = tr.children, w = cells[0].offsetWidth + 8, cw = w - 8;
    var mid = rl.offsetWidth / 2, start = mid - 6 * w - cw / 2;
    /* stop at a random spot of the prize cell (10–90 %), so the stop point is different every time */
    var frac = 0.1 + Math.random() * 0.8, end = mid - (WIN * w + cw * frac), t0 = 0, last = -1;
    var over = Math.min(cw * 0.06, 9), SET = D > 2000 ? 650 : 220; /* roll slightly past, then settle back softly */
    function ease(x){ return 1 - Math.pow(1 - x, 5); }
    function settle(x){ return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; }
    tr.style.transition = 'none'; tr.style.transform = 'translate3d(' + start + 'px,0,0)';
    rl.classList.remove('bl');
    function step(ts){
      if (!t0) t0 = ts;
      var el = ts - t0, p = Math.min(1, el / D), x;
      if (el < D) x = start + (end - over - start) * ease(p);
      else x = end - over + over * settle(Math.min(1, (el - D) / SET));
      tr.style.transform = 'translate3d(' + x.toFixed(2) + 'px,0,0)';
      var idx = Math.floor((mid - x) / w);
      if (idx !== last && idx >= 0 && idx < cells.length) {
        if (last >= 0 && cells[last]) cells[last].classList.remove('on');
        cells[idx].classList.add('on'); last = idx;
        mk.classList.remove('tk'); void mk.offsetWidth; mk.classList.add('tk');
        if (snd) SND.tick();
      }
      if (el < D + SET) requestAnimationFrame(step);
      else { tr.style.transform = 'translate3d(' + end + 'px,0,0)'; setTimeout(function(){ cells[WIN].classList.add('wn'); cb(); }, 300); }
    }
    requestAnimationFrame(step);
  }
  function finish(wins){
    setTimeout(function(){
      var efs = [];
      wins.forEach(function(r){ save(r, cur); var e = effect(r, cur); if (e) efs.push(e); });
      busy = false; M.querySelector('.bk').disabled = false; goTxt(); result(wins, efs);
    }, FAST ? 350 : 900);
  }
  function result(wins, efs){
    var best = 0; wins.forEach(function(r){ best = Math.max(best, rr(r)); });
    var rs = M.querySelector('.rs'), body;
    if (wins.length === 1) {
      var r = wins[0], k = rr(r);
      body = '<img src="' + ic(r[2]) + '" alt=""><div class="rr">' + T(RAR[k][0], RAR[k][1]) + ' · ' + pct(r[3]) + '</div><div class="rn">' + T(r[0], r[1]) + '</div>';
    } else {
      body = '<div class="rn">' + T('Твои призы ×', 'Your prizes ×') + wins.length + '</div><div class="rg">' + wins.map(function(r){ var k = rr(r); return '<div style="--r:' + rc(r) + '"><img src="' + ic(r[2]) + '" alt="">' + T(r[0], r[1]) + '</div>'; }).join('') + '</div>';
    }
    var kk = keys()[cur] || 0, can = lastSpin ? spins(cur) > 0 : (multi === 1 ? (kk >= 1 || (cur === 0 && freeLeft())) : kk >= multi);
    rs.innerHTML = '<div class="ry" style="--rc:' + RAR[best][2] + '66"></div><div class="sp"></div><div class="rc' + (wins.length > 1 ? ' wide' : '') + '" style="--r:' + RAR[best][2] + '">' + body
      + (efs.length ? '<div class="ef">' + efs.join(' · ') + '</div>' : '')
      + '<div class="rd">' + T('Демо — приз сохранён в «Мои призы», но не начисляется', 'Demo — saved to «My prizes», not credited') + '</div>'
      + '<div class="ac" style="margin:0">' + (can ? '<button class="bt ag" type="button">' + T('Ещё раз', 'Again') + (multi > 1 ? ' ×' + multi : '') + '</button>' : '')
      + '<button class="bt gh ip" type="button">🎁 ' + T('Мои призы', 'My prizes') + '</button><button class="bt gh cl" type="button">' + T('Закрыть', 'Close') + '</button></div></div>';
    sparks(rs.querySelector('.sp'), RAR[best][2]);
    SND.win(best);
    rs.classList.remove('go2'); cover(rs); rs.classList.add('on'); void rs.offsetWidth; rs.classList.add('go2');
  }
  function showInv(){
    M.classList.add('i');
    var k = keys(), a = inv();
    M.querySelector('.iv').innerHTML = '<div class="ivh"><button class="bt gh ib" type="button">← ' + T('Назад', 'Back') + '</button><h3>🎁 ' + T('Мои призы', 'My prizes') + '</h3></div>'
      + (function(){ var oc = getJ('phxCaseOpens', [0, 0, 0, 0]), pc = getJ('phxCasePity', [0, 0, 0, 0]), tot = oc.reduce(function(s, x){ return s + (x || 0); }, 0);
          return '<div class="hs"><h4>📜 ' + T('История открытий', 'Opening history') + ' · ' + T('всего ', 'total ') + tot + '</h4><div class="hg">' + CASES.map(function(c, i){ var w = a.filter(function(p){ return p.c === i && !p.sp; }).length, lg = a.filter(function(p){ return p.c === i && rr(p.r) === 3; }).length;
            return '<div><b style="color:' + c.c + '">' + c.n + '</b><span>' + T('Открыто: ', 'Opened: ') + '<i>' + (oc[i] || 0) + '</i></span><span>' + T('Легендарных: ', 'Legendary: ') + '<i>' + lg + '</i></span><span>🔥 ' + T('До гарантии: ', 'To guarantee: ') + '<i>' + (10 - (pc[i] || 0)) + '</i></span></div>'; }).join('') + '</div></div>'; })()
      + '<div class="kk">' + CASES.map(function(c, i){ return '<div><img src="' + B + c.img + '" alt=""><span>' + c.n + '<br><b>🔑 ' + (k[i] || 0) + '</b>' + (spins(i) ? ' <b style="color:#3ddc84">🎟 ' + spins(i) + '</b>' : '') + '</span></div>'; }).join('') + '</div>'
      + (a.some(isDB) ? '<div class="dbn">🎫 ' + T('Бонусы к депозиту <b>не суммируются</b>: каждый активируется отдельно по своему промокоду — один промокод на один депозит. Нажми «Активировать», получи промокод и напиши с ним в техподдержку, чтобы получить бонус.', 'Deposit bonuses <b>do not stack</b>: each one is activated separately with its own promo code — one code per deposit. Press «Activate», get the code and send it to support to receive the bonus.') + '</div>' : '')
      + (a.length ? '<div class="il">' + a.map(function(p){ var q = rr(p.r); return '<div class="p" style="--r:' + rc(p.r) + '"><img src="' + ic(p.r[2]) + '" alt=""><div>' + T(p.r[0], p.r[1]) + '</div><div class="d">' + CASES[p.c].n + ' · ' + ldate(p.t) + '</div>' + (p.sp ? (p.sp - (p.u || 0) > 0 ? '<div class="s ok">🎟 ' + T('Осталось: ', 'Left: ') + (p.sp - (p.u || 0)) + '</div><button class="bt gr us" type="button" data-i="' + a.indexOf(p) + '">' + T('Открыть', 'Open') + '</button>' : '<div class="s dn">✅ ' + T('Использовано', 'Used') + '</div>') : isDB(p) ? (p.pc ? '<div class="s ok">🎫 ' + T('Промокод:', 'Promo code:') + '</div><button class="bt gh pcd" type="button" data-c="' + p.pc + '" title="' + T('Скопировать', 'Copy') + '">' + p.pc + ' 📋</button><div class="s">' + T('Отправь в техподдержку', 'Send it to support') + '</div>' : '<button class="bt gr dbx" type="button" data-i="' + a.indexOf(p) + '">' + T('Активировать', 'Activate') + '</button>') : (p.k ? '<div class="s dn">🔑 ' + T('Ключ добавлен', 'Key added') + '</div>' : p.x ? '<div class="s dn">🔄 ' + T('Обменяно на ключ', 'Swapped for a key') + '</div>' : '<div class="s">⏳ ' + T('Ожидает зачисления (демо)', 'Pending (demo)') + '</div>')) + '</div>'; }).join('') + '</div>'
        : '<div class="em">' + T('Пока пусто — открой сундук!', 'Nothing yet — open a chest!') + '</div>')
      + '<div class="nt">' + T('Демо: список хранится в этом браузере. В рабочей версии призы, ключи и статусы будут с сервера.', 'Demo: kept in this browser. In the live version prizes, keys and statuses come from the server.') + '</div>';
  }
  function openM(i){
    if (CLOCK) { clockToast(); return; }
    if (!M) build(); try { feedR(); } catch (e) {}
    M.style.display = ''; document.documentElement.classList.add('phx-caseon');
    M.querySelector('.ls').innerHTML = list(); M.classList.remove('o', 'i', 'mm'); M.querySelector('.rs').classList.remove('on');
    badge();
    view(typeof i === 'number' ? i : cur);
    if (treeKey()) {
      var rs = M.querySelector('.rs');
      rs.innerHTML = '<div class="ry" style="--rc:#3ddc8466"></div><div class="sp"></div><div class="rc" style="--r:#3ddc84"><img src="' + B + CASES[0].img + '" alt=""><div class="rr">PHOINEXES TREE</div><div class="rn">' + T('Ёлка собрана! 🎄', 'Tree completed! 🎄') + '</div><div class="ef">' + T('🔑 10 ключей SPARK в подарок', '🔑 10 SPARK keys as a gift') + '</div><div class="ac" style="margin:0"><button class="bt cl" type="button">' + T('Отлично', 'Great') + '</button></div></div>';
      sparks(rs.querySelector('.sp'), '#3ddc84'); cover(rs); rs.classList.add('on'); void rs.offsetWidth; rs.classList.add('go2');
      M.querySelector('.ls').innerHTML = list();
    }
    clearInterval(tick); tick = setInterval(function(){ if (!M || M.style.display === 'none') return; if (M.classList.contains('o') && !M.classList.contains('i')) { if (!busy) goTxt(); } else { var s = M.querySelector('.cc .sb'); if (s) { s.textContent = freeTxt(); s.className = 'sb' + (freeLeft() ? ' ok' : ''); } } }, 1000);
  }
  function closeM(){ if (busy) return; if (M) M.style.display = 'none'; document.documentElement.classList.remove('phx-caseon'); clearInterval(tick); }
  /* 22.12.2026: outside test mode the Treasury is locked — blurred cards with a lock, «coming in the next updates»; ?phxcaselock=1 shows the locked look in test */
  var CLOCK = !window.__phxTestFile || /[?&]phxcaselock=1/.test(location.search);
  function clockToast(){ var t = document.getElementById('phx-clock-t'); if (!t) { t = document.createElement('div'); t.id = 'phx-clock-t'; document.body.appendChild(t); } t.textContent = '🔒 ' + T('Сокровищница откроется в ближайших обновлениях', 'The Treasury opens in one of the next updates'); t.classList.add('on'); clearTimeout(clockToast.t); clockToast.t = setTimeout(function(){ t.classList.remove('on'); }, 3500); }
  window.phxCasesOpen = openM;

  function btn(){
    var b = document.getElementById('phx-case-btn');
    if (!b) {
      b = document.createElement('button'); b.id = 'phx-case-btn'; b.type = 'button'; b.setAttribute('aria-label', 'PHOINEXES Treasury');
      b.innerHTML = '<img src="' + B + 'c3-gold.webp" alt=""><b>' + T('Сокровищница', 'Treasury') + '</b><i></i>';
      b.onclick = function(e){ e.preventDefault(); e.stopPropagation(); openM(); };
    }
    var h = document.getElementById('phx-hub');
    if (!h) { h = document.createElement('span'); h.id = 'phx-hub'; }
    var l = [].slice.call(document.querySelectorAll('.siteHeader .langContainer, .cabHeader .langContainer, .siteHeader .mainItem .fileLink, .cabHeader .fileLink')).filter(function(x){ return x.offsetParent; })[0];
    if (l) { if (h.nextElementSibling !== l) l.parentNode.insertBefore(h, l); h.classList.remove('fx'); }
    else if (!h.parentNode || !h.classList.contains('fx')) { document.body.appendChild(h); h.classList.add('fx'); }
    /* 24.12.2026: the tree icon is not moved into the (hidden) header hub */
    if (h.lastElementChild !== b) h.appendChild(b);
    b.classList.remove('fx');
    b.classList.toggle('new', freeLeft());
  }
  function cab(){
    var rc = document.querySelector('.cabRightContent'); var c = document.getElementById('phx-case-cab');
    var mob = innerWidth <= 1000, hero = document.querySelector('.phx-d2 > .hero');
    if (mob ? !(hero && hero.offsetParent) : (!rc || !rc.offsetParent)) { var hx = document.getElementById('phx-hubc'); if (hx) hx.remove(); if (c) c.remove(); return; }
    if (!c) {
      c = document.createElement('div'); c.id = 'phx-case-cab'; c.onclick = function(){ openM(); };
      c.innerHTML = '<img src="' + B + 'c3-gold.webp" alt=""><div><div class="t">' + T('СОКРОВИЩНИЦА', 'TREASURY') + '</div><div class="n"></div></div><span class="g">→</span>';
    }
    var hc = document.getElementById('phx-hubc');
    if (!hc) { hc = document.createElement('div'); hc.id = 'phx-hubc'; }
    if (mob) { hc.classList.add('mb'); if (hero.nextElementSibling !== hc) hero.after(hc); }
    else {
      hc.classList.remove('mb');
      var bef = rc.querySelector('.phx-pdfc') || rc.firstElementChild;
      if (bef && bef !== hc && hc.nextElementSibling !== bef) rc.insertBefore(hc, bef); else if (!bef && hc.parentNode !== rc) rc.appendChild(hc);
    }
    var tcd = document.getElementById('phx-tree-cab'); if (tcd && hc.firstElementChild !== tcd) hc.insertBefore(tcd, hc.firstChild);
    if (hc.lastElementChild !== c) hc.appendChild(c);
    var fr = freeLeft();
    c.querySelector('.n').innerHTML = '4<small> ' + T('сундука', 'chests') + '</small>' + (fr ? '<small class="ok"> · FREE</small>' : '');
  }
  function mount(){ try { btn(); cab(); [document.getElementById('phx-case-btn'), document.getElementById('phx-case-cab')].forEach(function(x){ if (x) x.classList.toggle('phx-clock', CLOCK); }); } catch (e) {} }
  mount(); var fastN = 0, fastT = setInterval(function(){ mount(); if (++fastN > 60) clearInterval(fastT); }, 100); setInterval(mount, 1000);
  try { if (/[?&]phxcases=1/.test(location.search)) setTimeout(function(){ openM(); }, 800); } catch (e) {}
})();


/* PHX-NOSNOWBTN 24.12.2026: the round ❄ snow on/off button (phx-ny-theme.js) is hidden */
;(function () { try { var st = document.createElement('style'); st.textContent = '#phx-ny-sw{display:none!important}'; document.head.appendChild(st); } catch (e) {} })();

/* PHX-CASEWIDE 25.12.2026: Treasury window (desktop) — the roulette and the results row run the full width under the keys; the keys panel is more compact and sits higher */
;(function () { try { var st = document.createElement('style'); st.textContent = '@media (min-width:1001px){#phx-case-m .op{grid-template-columns:minmax(0,1fr) 330px!important;grid-template-areas:"tp kp" "ac kp" "by kp" "rl rl" "mr mr" "tb tb";row-gap:0!important;align-items:start}#phx-case-m .op>.mn{display:contents!important}#phx-case-m .mn>.tp{grid-area:tp}#phx-case-m .mn>.ac{grid-area:ac}#phx-case-m .mn>.by{grid-area:by}#phx-case-m .mn>.rl{grid-area:rl;margin-top:4px}#phx-case-m .mn>.mr{grid-area:mr}#phx-case-m .mn>.tb{grid-area:tb}#phx-case-m .op>.kp{grid-area:kp;align-self:start}#phx-case-m .kp h4{margin:0 0 8px!important}#phx-case-m .kr{padding:6px 8px!important;margin-bottom:6px!important;column-gap:6px!important}#phx-case-m .kr img{height:44px!important;width:auto!important}#phx-case-m .kr .kn,#phx-case-m .kr .ks{white-space:nowrap}#phx-case-m .kr .ks{margin-top:2px!important;font-size:10px!important}#phx-case-m .kr .kc{margin-top:4px!important}#phx-case-m .kr .b5{white-space:nowrap;font-size:9.5px!important;padding-left:6px!important;padding-right:6px!important}}'; document.head.appendChild(st); } catch (e) {} })();

/* PHX-CASEPLUS 25.12.2026: Treasury — wins feed line above the roulette, cashback → key swap block in «Мои призы» */
;(function () { try { var st = document.createElement('style'); st.textContent = '#phx-case-m .ac{flex-wrap:wrap}#phx-case-m .ac .fd{flex:0 0 100%;width:100%;overflow:hidden;white-space:nowrap;font-size:11px;margin-top:6px;opacity:.9;-webkit-mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent);mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent)}#phx-case-m .ac .fd>div{display:inline-block;padding-left:100%;animation:phxFd 30s linear infinite}#phx-case-m .ac .fd b{color:#FD4B03}@keyframes phxFd{to{transform:translateX(-100%)}}#phx-case-m .xb{margin:10px 0;padding:10px 12px;border:1px solid rgba(61,220,132,.45);border-radius:12px}#phx-case-m .xb h4{margin:0 0 4px;font-size:13px}#phx-case-m .xb p{margin:0 0 8px;font-size:11px;opacity:.8}#phx-case-m .xb .xch{margin:0 6px 6px 0;height:auto;min-height:30px;padding:6px 10px;font-size:11px}#phx-case-m .xb .xch small{opacity:.7}'; document.head.appendChild(st); } catch (e) {} })();

/* PHX-CASEKP 25.12.2026: Treasury desktop — the keys panel scrolls with the page instead of sticking over the roulette */
;(function () { try { var st = document.createElement('style'); st.textContent = '@media (min-width:1001px){#phx-case-m .op>.kp{position:static!important;top:auto!important}}'; document.head.appendChild(st); } catch (e) {} })();

/* PHX-CASEIMG 25.12.2026: Treasury — hide stray pixels under some prize icons (Restart, Full Cashback, cashback, deposit bonus) */
;(function () { try { var st = document.createElement('style'); st.textContent = ''; /* 25.12.2026: new icons have no stray pixels — clipping off */ document.head.appendChild(st); } catch (e) {} })();

/* PHX-CASEQ 25.12.2026: Treasury multi-open tiles — room for 3 lines so long names show the full amount (Plan ETERNITY $10 000) */
;(function () { try { var st = document.createElement('style'); st.textContent = '#phx-case-m .mr.sq .q{width:82px!important;height:90px!important}#phx-case-m .mr.sq .q img{width:38px!important;height:38px!important;flex:0 0 auto}#phx-case-m .mr.sq .q span{font-size:8.5px!important;line-height:1.12!important;max-height:31px!important;padding:2px 2px 0!important}'; document.head.appendChild(st); } catch (e) {} })();

/* PHX-CASELID 25.12.2026: Treasury — the chosen chest opens its lid and feathers fly out by itself (no hover needed): on choosing a chest and again every 8 s */
;(function () {
  if (window.__phxLidOn) return; window.__phxLidOn = 1;
  try {
    var CUT = 46, last = '', next = 0, playing = 0;
    var FE = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 60"><defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#fff7de"/><stop offset=".55" stop-color="#ffc54d"/><stop offset="1" stop-color="#ff7a1a"/></linearGradient></defs><path d="M10 1C2 14 1 31 5 46c1.3 5 3.3 9 5 13 1.7-4 3.7-8 5-13 4-15 3-32-5-45z" fill="url(#g)"/><path d="M10 5v54" stroke="#9a4e00" stroke-width=".9" fill="none" opacity=".75"/></svg>');
    var st = document.createElement('style');
    st.textContent = '.phx-lidfx{position:absolute;z-index:3;pointer-events:none}'
      + '.phx-lidfx .lid{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:contain;clip-path:inset(0 0 ' + (100 - CUT) + '% 0);transform-origin:50% ' + CUT + '%;animation:phxLid 3.4s ease-in-out forwards;filter:drop-shadow(0 -6px 14px rgba(255,190,80,.45))}'
      + '.phx-lidfx .gl{position:absolute;left:12%;right:12%;top:' + (CUT - 12) + '%;height:22%;border-radius:50%;background:radial-gradient(closest-side,#fffbe9,rgba(255,206,90,.95) 40%,rgba(255,122,26,0) 100%);filter:blur(5px);opacity:0;animation:phxLidGl 3.4s ease-out forwards}'
      + '.phx-lidfx b{position:absolute;top:' + (CUT - 4) + '%;width:15px;height:44px;margin-left:-7px;background:url("' + FE + '") center/contain no-repeat;opacity:0;animation-name:phxFea;animation-timing-function:cubic-bezier(.2,.7,.3,1);animation-fill-mode:forwards;filter:drop-shadow(0 0 4px rgba(255,180,60,.7))}'
      + '@keyframes phxLid{0%{transform:none}16%{transform:translateY(-17%) rotate(-5deg) scaleY(.94)}24%{transform:translateY(-15%) rotate(-4deg) scaleY(.95)}72%{transform:translateY(-15%) rotate(-4deg) scaleY(.95)}90%,100%{transform:none}}'
      + '@keyframes phxLidGl{0%,8%{opacity:0;transform:scale(.6)}22%{opacity:1;transform:scale(1.15)}60%{opacity:.7}88%,100%{opacity:0;transform:scale(.8)}}'
      + '@keyframes phxFea{0%{opacity:0;transform:translate(0,0) rotate(0) scale(.3)}12%{opacity:1}100%{opacity:0;transform:translate(var(--dx),var(--dy)) rotate(var(--rt)) scale(var(--sc))}}';
    document.head.appendChild(st);
    function play(ch){
      var stg = ch.parentNode; if (playing || !stg || !ch.offsetWidth || !ch.complete) return; playing = 1;
      var w = ch.offsetWidth, h = ch.offsetHeight;
      var fx = document.createElement('div'); fx.className = 'phx-lidfx';
      fx.style.cssText = 'left:' + ch.offsetLeft + 'px;top:' + ch.offsetTop + 'px;width:' + w + 'px;height:' + h + 'px';
      var gl = document.createElement('i'); gl.className = 'gl'; fx.appendChild(gl);
      var lid = document.createElement('img'); lid.className = 'lid'; lid.alt = ''; lid.src = ch.src; fx.appendChild(lid);
      for (var i = 0; i < 18; i++) {
        var f = document.createElement('b');
        f.style.cssText = 'left:' + (38 + Math.random() * 24) + '%;--dx:' + Math.round((Math.random() * 2 - 1) * w * .8) + 'px;--dy:' + Math.round(-(h * .4 + Math.random() * h * .65)) + 'px;--rt:' + Math.round((Math.random() * 2 - 1) * 520) + 'deg;--sc:' + (.55 + Math.random() * .75).toFixed(2) + ';animation-duration:' + (1.7 + Math.random() * 1.1).toFixed(2) + 's;animation-delay:' + (.3 + Math.random() * .5).toFixed(2) + 's';
        fx.appendChild(f);
      }
      var ps = ch.style.animationPlayState; ch.style.animationPlayState = 'paused';
      var tf = getComputedStyle(ch).transform; if (tf && tf !== 'none') fx.style.transform = tf;
      ch.style.clipPath = 'inset(' + CUT + '% 0 0 0)';
      stg.appendChild(fx);
      setTimeout(function(){ try { fx.remove(); } catch (e) {} ch.style.clipPath = ''; ch.style.animationPlayState = ps; playing = 0; }, 3450);
    }
    setInterval(function(){
      try {
        var M = document.getElementById('phx-case-m');
        if (!M || !M.classList.contains('o') || M.classList.contains('i') || document.hidden) { last = ''; return; }
        var ch = M.querySelector('.stage img.ch'); if (!ch || !ch.offsetWidth) { last = ''; return; }
        var now = Date.now();
        if (ch.src !== last) { last = ch.src; next = now + 500; }
        else if (next && now >= next) { next = now + 8000; play(ch); }
      } catch (e) {}
    }, 250);
  } catch (e) {}
})();

/* PHX-GIFTPULSE 26.12.2026: hidden tree gifts pulse softly and glow so they are easier to spot */
;(function () { try { var st = document.createElement('style'); st.textContent = '.phx-gift{animation:phxGs 4s ease-in-out infinite,phxGp 1.8s ease-in-out infinite}.phx-gift img{animation:phxGg 1.8s ease-in-out infinite}@keyframes phxGp{0%,100%{scale:1}50%{scale:1.13}}@keyframes phxGg{0%,100%{filter:drop-shadow(0 2px 3px rgba(0,0,0,.35))}50%{filter:drop-shadow(0 0 6px rgba(255,180,70,.95)) drop-shadow(0 0 14px rgba(253,75,3,.6))}}#phx-tree-m .hn .zh{display:block;margin-top:6px;font-size:.92em;opacity:.95;line-height:1.45}'; document.head.appendChild(st); } catch (e) {} })();

/* PHX-FAQ-AML 27.12.2026: FAQ «Инвестирование» — 4 extra questions on AML / security (money laundering, withdrawal wallet, one account per person, reporting), in the visitor's language; released to everyone 27.12.2026 */
;(function () { try {
  if (location.pathname.indexOf('/faq') !== 0) return;
  if (window.__phxFaqAml) return; window.__phxFaqAml = 1;
  var D = {"ru":[["Как PHOINEXES относится к операциям с незаконными средствами?","PHOINEXES придерживается политики нулевой терпимости к операциям с незаконными средствами. Платформу запрещено использовать для легализации доходов, полученных незаконным путём, финансирования незаконной деятельности, а также для любых операций со средствами незаконного происхождения. Аккаунты, участвующие в таких операциях, блокируются без предварительного уведомления."],["Куда можно выводить средства?","Только на кошелёк, привязанный к вашему аккаунту. Сменить кошелёк для вывода можно только через техническую поддержку, после проверки."],["Можно ли иметь несколько аккаунтов?","Нет. Один человек — один аккаунт. Создавать несколько аккаунтов, чтобы обойти правила, получить лишние бонусы или искусственно увеличить реферальную структуру, запрещено. Такие аккаунты блокируются."],["Как сообщить о подозрительной активности?","Напишите в техническую поддержку и опишите ситуацию. Все обращения рассматриваются конфиденциально."]],"en":[["What is PHOINEXES’ position on operations with illegal funds?","PHOINEXES has a zero-tolerance policy towards operations with illegal funds. The platform may not be used to legalise proceeds obtained unlawfully, to finance illegal activity or for any operations with funds of illegal origin. Accounts involved in such operations are blocked without prior notice."],["Where can I withdraw funds?","Only to the wallet linked to your account. The withdrawal wallet can be changed only through technical support, after verification."],["Can I have several accounts?","No. One person — one account. Creating several accounts to get around the rules, receive extra bonuses or artificially grow a referral structure is prohibited. Such accounts are blocked."],["How do I report suspicious activity?","Write to technical support and describe the situation. All requests are handled confidentially."]],"vi":[["PHOINEXES có quan điểm thế nào về các giao dịch với tiền bất hợp pháp?","PHOINEXES áp dụng chính sách không khoan nhượng đối với các giao dịch với tiền bất hợp pháp. Nghiêm cấm sử dụng nền tảng để hợp pháp hóa thu nhập có được một cách bất hợp pháp, tài trợ cho hoạt động phi pháp hoặc thực hiện bất kỳ giao dịch nào với tiền có nguồn gốc bất hợp pháp. Các tài khoản tham gia vào những giao dịch như vậy sẽ bị khóa mà không cần thông báo trước."],["Tôi có thể rút tiền về đâu?","Chỉ về ví được liên kết với tài khoản của bạn. Chỉ có thể đổi ví rút tiền qua bộ phận hỗ trợ kỹ thuật, sau khi xác minh."],["Tôi có thể có nhiều tài khoản không?","Không. Mỗi người — một tài khoản. Nghiêm cấm tạo nhiều tài khoản để lách quy định, nhận thêm thưởng hoặc tăng ảo cấu trúc giới thiệu. Những tài khoản như vậy sẽ bị khóa."],["Làm thế nào để báo cáo hoạt động đáng ngờ?","Hãy viết cho bộ phận hỗ trợ kỹ thuật và mô tả tình huống. Mọi yêu cầu đều được xử lý bảo mật."]],"ms":[["Apakah pendirian PHOINEXES terhadap urus niaga dengan dana haram?","PHOINEXES mengamalkan dasar toleransi sifar terhadap urus niaga dengan dana haram. Platform ini tidak boleh digunakan untuk menghalalkan pendapatan yang diperoleh secara haram, membiayai aktiviti haram atau sebarang urus niaga dengan dana yang berasal daripada sumber haram. Akaun yang terlibat dalam urus niaga sedemikian disekat tanpa notis terlebih dahulu."],["Ke mana saya boleh mengeluarkan dana?","Hanya ke dompet yang dipautkan pada akaun anda. Dompet pengeluaran hanya boleh ditukar melalui sokongan teknikal, selepas pengesahan."],["Bolehkah saya mempunyai beberapa akaun?","Tidak. Seorang — satu akaun. Membuat beberapa akaun untuk mengelak peraturan, mendapatkan bonus tambahan atau menambah struktur rujukan secara palsu adalah dilarang. Akaun sedemikian akan disekat."],["Bagaimana untuk melaporkan aktiviti yang mencurigakan?","Tulis kepada sokongan teknikal dan terangkan situasinya. Semua permintaan dikendalikan secara sulit."]],"th":[["PHOINEXES มีจุดยืนอย่างไรต่อธุรกรรมที่ใช้เงินผิดกฎหมาย?","PHOINEXES มีนโยบายไม่ยอมรับธุรกรรมที่ใช้เงินผิดกฎหมายในทุกกรณี ห้ามใช้แพลตฟอร์มเพื่อทำให้รายได้ที่ได้มาโดยผิดกฎหมายดูถูกต้อง สนับสนุนทางการเงินแก่กิจกรรมที่ผิดกฎหมาย หรือทำธุรกรรมใดๆ กับเงินที่มีที่มาผิดกฎหมาย บัญชีที่เกี่ยวข้องกับธุรกรรมดังกล่าวจะถูกระงับโดยไม่แจ้งให้ทราบล่วงหน้า"],["ถอนเงินไปที่ใดได้บ้าง?","ถอนได้เฉพาะไปยังกระเป๋าเงินที่ผูกกับบัญชีของคุณเท่านั้น การเปลี่ยนกระเป๋าเงินสำหรับถอนทำได้ผ่านฝ่ายสนับสนุนทางเทคนิคหลังการตรวจสอบเท่านั้น"],["สามารถมีหลายบัญชีได้หรือไม่?","ไม่ได้ หนึ่งคน — หนึ่งบัญชี ห้ามสร้างหลายบัญชีเพื่อหลีกเลี่ยงกฎ รับโบนัสเพิ่ม หรือปั่นโครงสร้างการแนะนำ บัญชีลักษณะนี้จะถูกระงับ"],["จะแจ้งกิจกรรมที่น่าสงสัยได้อย่างไร?","เขียนถึงฝ่ายสนับสนุนทางเทคนิคและอธิบายสถานการณ์ ทุกคำร้องจะได้รับการพิจารณาเป็นความลับ"]],"pl":[["Jakie jest stanowisko PHOINEXES wobec operacji z nielegalnymi środkami?","PHOINEXES stosuje politykę zerowej tolerancji wobec operacji z nielegalnymi środkami. Platformy nie wolno wykorzystywać do legalizacji dochodów uzyskanych w sposób nielegalny, finansowania nielegalnej działalności ani do jakichkolwiek operacji ze środkami nielegalnego pochodzenia. Konta uczestniczące w takich operacjach są blokowane bez wcześniejszego powiadomienia."],["Dokąd mogę wypłacać środki?","Tylko na portfel powiązany z Twoim kontem. Zmiana portfela do wypłat jest możliwa wyłącznie przez wsparcie techniczne, po weryfikacji."],["Czy mogę mieć kilka kont?","Nie. Jedna osoba — jedno konto. Zakładanie kilku kont, aby obejść zasady, zdobyć dodatkowe bonusy lub sztucznie powiększyć strukturę poleceń, jest zabronione. Takie konta są blokowane."],["Jak zgłosić podejrzaną aktywność?","Napisz do wsparcia technicznego i opisz sytuację. Wszystkie zgłoszenia są rozpatrywane poufnie."]],"de":[["Wie steht PHOINEXES zu Geschäften mit illegalen Geldern?","PHOINEXES verfolgt eine Null-Toleranz-Politik gegenüber Geschäften mit illegalen Geldern. Die Plattform darf weder zur Legalisierung unrechtmäßig erlangter Einnahmen noch zur Finanzierung illegaler Aktivitäten oder für Geschäfte mit Geldern illegaler Herkunft genutzt werden. Konten, die an solchen Vorgängen beteiligt sind, werden ohne vorherige Ankündigung gesperrt."],["Wohin kann ich Gelder auszahlen?","Nur auf die mit Ihrem Konto verknüpfte Wallet. Die Auszahlungs-Wallet kann nur über den technischen Support und nach einer Prüfung geändert werden."],["Darf ich mehrere Konten haben?","Nein. Eine Person — ein Konto. Mehrere Konten zu erstellen, um Regeln zu umgehen, zusätzliche Boni zu erhalten oder eine Empfehlungsstruktur künstlich aufzublähen, ist verboten. Solche Konten werden gesperrt."],["Wie melde ich verdächtige Aktivitäten?","Schreiben Sie an den technischen Support und schildern Sie die Situation. Alle Anfragen werden vertraulich behandelt."]],"es":[["¿Cuál es la postura de PHOINEXES frente a las operaciones con fondos ilícitos?","PHOINEXES aplica una política de tolerancia cero frente a las operaciones con fondos ilícitos. La plataforma no puede utilizarse para legitimar ingresos obtenidos ilegalmente, financiar actividades ilegales ni realizar operaciones con fondos de origen ilícito. Las cuentas que participen en este tipo de operaciones se bloquean sin previo aviso."],["¿A dónde puedo retirar fondos?","Solo a la billetera vinculada a tu cuenta. La billetera de retiro solo se puede cambiar a través del soporte técnico, tras una verificación."],["¿Puedo tener varias cuentas?","No. Una persona, una cuenta. Está prohibido crear varias cuentas para eludir las reglas, obtener bonos extra o inflar una estructura de referidos. Esas cuentas se bloquean."],["¿Cómo informo de una actividad sospechosa?","Escribe al soporte técnico y describe la situación. Todas las solicitudes se tratan de forma confidencial."]],"fr":[["Quelle est la position de PHOINEXES sur les opérations avec des fonds illicites ?","PHOINEXES applique une politique de tolérance zéro à l’égard des opérations avec des fonds illicites. Il est interdit d’utiliser la plateforme pour légaliser des revenus obtenus illégalement, financer des activités illégales ou effectuer toute opération avec des fonds d’origine illicite. Les comptes impliqués dans de telles opérations sont bloqués sans préavis."],["Où puis-je retirer mes fonds ?","Uniquement vers le portefeuille lié à votre compte. Le portefeuille de retrait ne peut être modifié que via le support technique, après vérification."],["Puis-je avoir plusieurs comptes ?","Non. Une personne — un compte. Il est interdit de créer plusieurs comptes pour contourner les règles, obtenir des bonus supplémentaires ou gonfler une structure de parrainage. Ces comptes sont bloqués."],["Comment signaler une activité suspecte ?","Écrivez au support technique et décrivez la situation. Toutes les demandes sont traitées de manière confidentielle."]],"it":[["Qual è la posizione di PHOINEXES sulle operazioni con fondi illeciti?","PHOINEXES applica una politica di tolleranza zero verso le operazioni con fondi illeciti. La piattaforma non può essere usata per legalizzare redditi ottenuti illegalmente, finanziare attività illegali o compiere operazioni con fondi di origine illecita. Gli account coinvolti in tali operazioni vengono bloccati senza preavviso."],["Dove posso prelevare i fondi?","Solo sul wallet collegato al tuo account. Il wallet di prelievo può essere cambiato solo tramite il supporto tecnico, dopo una verifica."],["Posso avere più account?","No. Una persona, un account. È vietato creare più account per aggirare le regole, ottenere bonus extra o gonfiare una struttura di referral. Tali account vengono bloccati."],["Come segnalo un'attività sospetta?","Scrivi al supporto tecnico e descrivi la situazione. Tutte le richieste vengono gestite in modo riservato."]],"pt":[["Qual é a posição da PHOINEXES sobre operações com fundos ilícitos?","A PHOINEXES adota uma política de tolerância zero em relação a operações com fundos ilícitos. A plataforma não pode ser usada para legalizar rendimentos obtidos ilegalmente, financiar atividades ilegais ou realizar operações com fundos de origem ilícita. Contas envolvidas nessas operações são bloqueadas sem aviso prévio."],["Para onde posso sacar os fundos?","Somente para a carteira vinculada à sua conta. A carteira de saque só pode ser alterada pelo suporte técnico, após verificação."],["Posso ter várias contas?","Não. Uma pessoa — uma conta. É proibido criar várias contas para burlar as regras, receber bônus extras ou inflar uma estrutura de indicações. Essas contas são bloqueadas."],["Como denunciar uma atividade suspeita?","Escreva para o suporte técnico e descreva a situação. Todas as solicitações são tratadas de forma confidencial."]],"ar":[["ما موقف PHOINEXES من العمليات بالأموال غير المشروعة؟","تتبع PHOINEXES سياسة عدم التسامح مطلقًا مع العمليات بالأموال غير المشروعة. يُحظر استخدام المنصة لإضفاء الشرعية على الدخل المكتسب بطرق غير قانونية أو تمويل الأنشطة غير القانونية أو إجراء أي عمليات بأموال ذات مصدر غير مشروع. يتم حظر الحسابات المشاركة في مثل هذه العمليات دون إشعار مسبق."],["إلى أين يمكنني سحب الأموال؟","فقط إلى المحفظة المرتبطة بحسابك. لا يمكن تغيير محفظة السحب إلا عبر الدعم الفني وبعد التحقق."],["هل يمكنني امتلاك عدة حسابات؟","لا. شخص واحد — حساب واحد. يُمنع إنشاء عدة حسابات للتحايل على القواعد أو الحصول على مكافآت إضافية أو تضخيم هيكل الإحالة. يتم حظر هذه الحسابات."],["كيف أبلّغ عن نشاط مشبوه؟","راسل الدعم الفني واشرح الموقف. تتم معالجة جميع الطلبات بسرية."]],"fa":[["موضع PHOINEXES در برابر عملیات با وجوه غیرقانونی چیست؟","PHOINEXES سیاست عدم تسامح مطلق در برابر عملیات با وجوه غیرقانونی دارد. استفاده از پلتفرم برای قانونی جلوه دادن درآمدهایی که از راه غیرقانونی به دست آمده‌اند، تأمین مالی فعالیت‌های غیرقانونی یا هرگونه عملیات با وجوه دارای منشأ غیرقانونی ممنوع است. حساب‌هایی که در چنین عملیاتی دخیل باشند بدون اطلاع قبلی مسدود می‌شوند."],["وجوه را به کجا می‌توانم برداشت کنم؟","فقط به کیف پولی که به حساب شما متصل است. تغییر کیف پول برداشت فقط از طریق پشتیبانی فنی و پس از بررسی امکان‌پذیر است."],["آیا می‌توانم چند حساب داشته باشم؟","خیر. هر نفر — یک حساب. ایجاد چند حساب برای دور زدن قوانین، دریافت پاداش اضافی یا بزرگ‌نمایی ساختار معرفی ممنوع است. چنین حساب‌هایی مسدود می‌شوند."],["چگونه فعالیت مشکوک را گزارش دهم؟","به پشتیبانی فنی پیام دهید و موقعیت را شرح دهید. همه درخواست‌ها به‌صورت محرمانه بررسی می‌شوند."]],"hi":[["अवैध धन से जुड़े लेन-देन पर PHOINEXES का क्या रुख है?","PHOINEXES अवैध धन से जुड़े लेन-देन के प्रति शून्य सहनशीलता की नीति अपनाता है। अवैध तरीके से कमाई गई आय को वैध दिखाने, अवैध गतिविधियों के वित्तपोषण या अवैध स्रोत वाले धन से किसी भी लेन-देन के लिए प्लेटफ़ॉर्म का उपयोग प्रतिबंधित है। ऐसे लेन-देन में शामिल खाते बिना पूर्व सूचना के ब्लॉक कर दिए जाते हैं।"],["मैं पैसे कहाँ निकाल सकता हूँ?","केवल आपके खाते से जुड़े वॉलेट में। निकासी वॉलेट केवल तकनीकी सहायता के माध्यम से, जाँच के बाद ही बदला जा सकता है।"],["क्या मेरे कई खाते हो सकते हैं?","नहीं। एक व्यक्ति — एक खाता। नियमों से बचने, अतिरिक्त बोनस पाने या रेफ़रल संरचना को कृत्रिम रूप से बढ़ाने के लिए कई खाते बनाना प्रतिबंधित है। ऐसे खाते ब्लॉक कर दिए जाते हैं।"],["संदिग्ध गतिविधि की रिपोर्ट कैसे करें?","तकनीकी सहायता को लिखें और स्थिति बताएं। सभी अनुरोधों को गोपनीय रूप से देखा जाता है।"]],"ja":[["違法な資金を使った取引に対するPHOINEXESの方針は？","PHOINEXESは違法な資金を使った取引を一切容認しない方針をとっています。不正に得た収入の合法化、違法行為への資金提供、不正な出所の資金によるあらゆる取引にプラットフォームを利用することは禁止されています。こうした取引に関与したアカウントは事前の通知なくブロックされます。"],["資金はどこに出金できますか？","アカウントに紐づけられたウォレットのみです。出金用ウォレットの変更は、確認のうえテクニカルサポート経由でのみ可能です。"],["複数のアカウントを持てますか？","いいえ。1人につき1アカウントです。ルールの回避、ボーナスの不正取得、紹介構造の水増しのために複数のアカウントを作成することは禁止されています。そのようなアカウントはブロックされます。"],["不審な活動はどのように報告しますか？","テクニカルサポートに連絡し、状況を説明してください。すべてのお問い合わせは機密として扱われます。"]],"ko":[["불법 자금 거래에 대한 PHOINEXES의 입장은 무엇인가요?","PHOINEXES는 불법 자금 거래에 대해 무관용 정책을 시행합니다. 불법적으로 얻은 수입의 합법화, 불법 활동 자금 조달 또는 불법적인 출처의 자금과 관련된 모든 거래에 플랫폼을 사용하는 것은 금지되어 있습니다. 이러한 거래에 관여한 계정은 사전 통보 없이 차단됩니다."],["자금은 어디로 출금할 수 있나요?","계정에 연결된 지갑으로만 출금할 수 있습니다. 출금 지갑은 확인 후 기술 지원을 통해서만 변경할 수 있습니다."],["여러 개의 계정을 가질 수 있나요?","아니요. 한 사람당 한 계정입니다. 규칙을 우회하거나 추가 보너스를 받거나 추천 구조를 부풀리기 위해 여러 계정을 만드는 것은 금지되어 있습니다. 이러한 계정은 차단됩니다."],["의심스러운 활동은 어떻게 신고하나요?","기술 지원팀에 연락해 상황을 설명해 주세요. 모든 문의는 비밀로 처리됩니다."]],"fil":[["Ano ang paninindigan ng PHOINEXES sa mga transaksyon gamit ang ilegal na pera?","May zero-tolerance policy ang PHOINEXES sa mga transaksyon gamit ang ilegal na pera. Hindi maaaring gamitin ang platform para gawing legal ang kitang nakuha sa ilegal na paraan, pondohan ang ilegal na gawain o gumawa ng anumang transaksyon sa perang ilegal ang pinagmulan. Ang mga account na sangkot sa ganitong transaksyon ay iba-block nang walang paunang abiso."],["Saan ako maaaring mag-withdraw?","Sa wallet lamang na naka-link sa iyong account. Ang withdrawal wallet ay mapapalitan lamang sa pamamagitan ng technical support, pagkatapos ng beripikasyon."],["Maaari ba akong magkaroon ng ilang account?","Hindi. Isang tao — isang account. Ipinagbabawal ang paggawa ng ilang account para iwasan ang mga patakaran, makakuha ng dagdag na bonus o palakihin ang referral structure. Iba-block ang ganitong mga account."],["Paano mag-report ng kahina-hinalang aktibidad?","Sumulat sa technical support at ilarawan ang sitwasyon. Lahat ng kahilingan ay hinahawakan nang kumpidensyal."]],"ka":[["როგორია PHOINEXES-ის პოზიცია უკანონო თანხებით ოპერაციების მიმართ?","PHOINEXES უკანონო თანხებით ოპერაციების მიმართ ნულოვანი შემწყნარებლობის პოლიტიკას ატარებს. აკრძალულია პლატფორმის გამოყენება უკანონოდ მიღებული შემოსავლის ლეგალიზაციისთვის, უკანონო საქმიანობის დაფინანსებისთვის ან უკანონო წარმოშობის თანხებით ნებისმიერი ოპერაციისთვის. ასეთ ოპერაციებში ჩართული ანგარიშები წინასწარი შეტყობინების გარეშე იბლოკება."],["სად შემიძლია თანხის გატანა?","მხოლოდ თქვენს ანგარიშზე მიბმულ საფულეზე. გატანის საფულის შეცვლა შესაძლებელია მხოლოდ ტექნიკური მხარდაჭერის მეშვეობით, შემოწმების შემდეგ."],["შეიძლება თუ არა მქონდეს რამდენიმე ანგარიში?","არა. ერთი ადამიანი — ერთი ანგარიში. აკრძალულია რამდენიმე ანგარიშის შექმნა წესების გვერდის ავლით, დამატებითი ბონუსების მისაღებად ან რეფერალური სტრუქტურის ხელოვნურად გასაზრდელად. ასეთი ანგარიშები იბლოკება."],["როგორ შევატყობინო საეჭვო აქტივობის შესახებ?","მისწერეთ ტექნიკურ მხარდაჭერას და აღწერეთ სიტუაცია. ყველა მიმართვა განიხილება კონფიდენციალურად."]],"am":[["PHOINEXES በሕገ-ወጥ ገንዘብ በሚደረጉ ግብይቶች ላይ ያለው አቋም ምንድን ነው?","PHOINEXES በሕገ-ወጥ ገንዘብ ለሚደረጉ ግብይቶች ምንም ዓይነት መቻቻል የሌለው ፖሊሲ ይከተላል። መድረኩን በሕገ-ወጥ መንገድ የተገኘ ገቢን ሕጋዊ ለማስመሰል፣ ሕገ-ወጥ እንቅስቃሴን ለመደገፍ ወይም ምንጩ ሕገ-ወጥ በሆነ ገንዘብ ማንኛውንም ግብይት ለማድረግ መጠቀም የተከለከለ ነው። በእንደዚህ ዓይነት ግብይቶች የተሳተፉ መለያዎች ያለ ቅድመ ማስታወቂያ ይታገዳሉ።"],["ገንዘብ ወዴት ማውጣት እችላለሁ?","ከመለያዎ ጋር ወደተገናኘው ዋሌት ብቻ። የማውጫ ዋሌትን መቀየር የሚቻለው በቴክኒክ ድጋፍ በኩል ከማረጋገጫ በኋላ ብቻ ነው።"],["ብዙ መለያዎች ሊኖሩኝ ይችላሉ?","አይቻልም። አንድ ሰው — አንድ መለያ። ደንቦችን ለማለፍ፣ ተጨማሪ ጉርሻ ለማግኘት ወይም የሪፈራል መዋቅርን በሐሰት ለማሳደግ ብዙ መለያዎችን መፍጠር የተከለከለ ነው። እንደዚህ ያሉ መለያዎች ይታገዳሉ።"],["አጠራጣሪ እንቅስቃሴን እንዴት ሪፖርት አደርጋለሁ?","ለቴክኒክ ድጋፍ ይጻፉ እና ሁኔታውን ይግለጹ። ሁሉም ጥያቄዎች በሚስጥር ይስተናገዳሉ።"]]};
  var run = function () {
    var list = document.querySelector('#faq-investing .faqList'); if (!list || list.querySelector('.phx-faq-aml')) return;
    var srv = (document.documentElement.lang || '').slice(0, 2).toLowerCase(), L = srv;
    if (srv === 'en') { try { var x = localStorage.getItem('phxLang'); if (x && D[x]) L = x; } catch (e) {} }
    (D[L] || D.en).forEach(function (qa) {
      var item = document.createElement('div'); item.className = 'faqItem accordItem phx-faq-aml';
      item.innerHTML = '<div class="accordTitle faqTitle"><span class="cardCaption"></span></div><div class="accordContent faqContent"><div class="textContainer"></div></div>';
      item.querySelector('.cardCaption').textContent = qa[0];
      var p = document.createElement('p'); p.textContent = qa[1]; item.querySelector('.textContainer').appendChild(p);
      list.appendChild(item);
    });
    /* accordion for our items only (the state before the click: another FAQ script may toggle it too) */
    list.addEventListener('pointerdown', function (e) { var at = e.target.closest && e.target.closest('.phx-faq-aml > .accordTitle'); if (at) at.parentNode.__phxWas = at.parentNode.classList.contains('active'); }, true);
    list.addEventListener('click', function (e) {
      var at = e.target.closest && e.target.closest('.phx-faq-aml > .accordTitle'); if (!at) return; e.preventDefault(); e.stopPropagation();
      var it = at.parentNode, ac = it.querySelector('.accordContent'), was = it.__phxWas != null ? it.__phxWas : it.classList.contains('active'); it.__phxWas = null;
      setTimeout(function () { if (it.classList.contains('active') !== was) { ac.style.maxHeight = it.classList.contains('active') ? ac.scrollHeight + 'px' : ''; return; } var on = !was; it.classList.toggle('active', on); at.classList.toggle('active', on); ac.classList.toggle('active', on); ac.style.maxHeight = on ? ac.scrollHeight + 'px' : ''; }, 30);
    });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  setTimeout(run, 1500);
} catch (e) {} })();
