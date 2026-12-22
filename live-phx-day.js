/* PHOINEXES — day / night switch on the public pages (test mode): same palette engine as the cabinet, same saved choice (phxTheme) */
(function () {
  'use strict';
  if (window.__phxDayP) return; window.__phxDayP = true;
  var RU = /^ru/i.test(document.documentElement.lang || '');
  var st = document.createElement('style'); st.id = 'phx-daybtn';
  st.textContent = ".phx-dn{position:relative;flex:none;align-self:center;display:inline-block;vertical-align:middle;width:60px;height:30px;margin:0 14px;padding:0;border-radius:999px;border:1px solid rgba(255,255,255,.16);background:linear-gradient(180deg,#17171c,#0c0c10);box-shadow:inset 0 1px 4px rgba(0,0,0,.65);cursor:pointer;transition:border-color .25s,background .3s}\n.phx-dn:hover{border-color:rgba(253,75,3,.7)}\n.phx-dn::before{content:\"\";position:absolute;top:2px;left:2px;width:24px;height:24px;border-radius:50%;background:linear-gradient(145deg,#ff9a55,#fd4b03);box-shadow:0 0 10px rgba(253,75,3,.55),inset 0 1px 1px rgba(255,255,255,.35);transition:transform .38s cubic-bezier(.3,1.35,.5,1),background .3s}\n.phx-dn.on::before{transform:translateX(30px);background:linear-gradient(145deg,#ffd27a,#ff9a1b);box-shadow:0 0 12px rgba(255,170,40,.6),inset 0 1px 1px rgba(255,255,255,.5)}\n.phx-dn svg{position:absolute;top:7px;z-index:1;width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;transition:color .3s;pointer-events:none}\n.phx-dn .moon{left:6px;fill:currentColor;stroke:none;color:#fff}.phx-dn .sun{right:6px;color:#6f6f78}\n.phx-dn.on .moon{color:#a39a93}.phx-dn.on .sun{color:#fff}\n.phx-dn.fx{position:fixed;left:16px;bottom:70px;z-index:9990}\n@media (max-width:700px){.phx-dn{width:54px;height:28px;margin:0 8px}.phx-dn::before{width:22px;height:22px}.phx-dn.on::before{transform:translateX(26px)}.phx-dn svg{top:6px;width:15px;height:15px}.phx-dn .moon{left:5px}.phx-dn .sun{right:5px}}";
  document.head.appendChild(st);
  /* in the public header the switch wears the same cut-corner frame as the PDF / YouTube / language / Telegram buttons */
  var st2 = document.createElement('style'); st2.id = 'phx-daybtn2';
  st2.textContent = 'header.siteHeader .phx-dn{width:66px;height:34px;margin:0 10px;border:0;border-radius:0;background:#141418;box-shadow:inset 0 0 0 1px rgba(255,255,255,.16);clip-path:polygon(7px 0,100% 0,100% calc(100% - 7px),calc(100% - 7px) 100%,0 100%,0 7px)}' +
    'header.siteHeader .phx-dn:hover{box-shadow:inset 0 0 0 1px rgba(253,75,3,.75)}' +
    'header.siteHeader .phx-dn::before{top:4px;left:4px;width:26px;height:26px;border-radius:0;clip-path:polygon(5px 0,100% 0,100% calc(100% - 5px),calc(100% - 5px) 100%,0 100%,0 5px)}' +
    'header.siteHeader .phx-dn.on::before{transform:translateX(32px)}' +
    'header.siteHeader .phx-dn svg{top:9px}header.siteHeader .phx-dn .moon{left:9px}header.siteHeader .phx-dn .sun{right:9px}' +
    'html.phx-day header.siteHeader .phx-dn{background:#fff;box-shadow:inset 0 0 0 1px rgba(60,40,25,.22)}' +
    '@media (max-width:700px){header.siteHeader .phx-dn{width:58px;height:30px;margin:0 6px}header.siteHeader .phx-dn::before{width:22px;height:22px}header.siteHeader .phx-dn.on::before{transform:translateX(28px)}header.siteHeader .phx-dn svg{top:7px}}';
  document.head.appendChild(st2);
  (function () {
    var R = document.documentElement, K = 'phxTheme', V = 'phxDayPub3', day = false, b = null;
    /* day / night stays only in the cabinet: the public pages are always night (the switch is not shown here) */
    var cl = function (v, a, z) { return Math.max(a, Math.min(z, v)); };
    var hsl = function (r, g, bb) {
      r /= 255; g /= 255; bb /= 255; var mx = Math.max(r, g, bb), mn = Math.min(r, g, bb), h = 0, s = 0, l = (mx + mn) / 2, d = mx - mn;
      if (d) { s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === r ? (g - bb) / d + (g < bb ? 6 : 0) : mx === g ? (bb - r) / d + 2 : (r - g) / d + 4; h *= 60; }
      return [h, s, l];
    };
    var out = function (h, s, l, a) { return 'hsla(' + Math.round(h) + ',' + Math.round(s * 100) + '%,' + Math.round(l * 1000) / 10 + '%,' + Math.round(a * 1000) / 1000 + ')'; };
    var NM = { white: [255, 255, 255, 1], black: [0, 0, 0, 1] };
    /* k: 'bg' | 'tx' | 'ln' (borders, outlines, svg fill/stroke) | 'sh' (shadows) */
    var mapC = function (r, g, bb, a, k, onAcc) {
      if (!a) return null;
      var t = hsl(r, g, bb), h = t[0], s = t[1], l = t[2], acc = s > 0.3 && l > 0.2 && l < 0.86;
      if (k === 'sh') { if (acc) return out(h, s, l, a * 0.55); if (l < 0.5) return out(h, s * 0.3, cl(l, 0, 0.3), a * 0.3); return null; }
      if (k === 'tx') {
        if (acc) return l > 0.5 ? out(h, s, Math.max(0.36, l - 0.19), a) : null;
        if (onAcc && l > 0.85) return null; /* white text on an orange button stays white */
        return out(h, Math.min(s, 0.12), l > 0.9 ? 0.11 : cl(1.06 - l, 0.12, 0.78), a);
      }
      if (k === 'bg' || k === 'bgf') {
        if (acc) return null;
        if (k === 'bgf' && l < 0.5 && a < 0.95) return null; /* dark fades over pictures (gradients into transparent) stay */
        if (l < 0.5) return a >= 0.75 ? out(h, Math.min(s, 0.5) * 0.35, cl(0.91 + l, 0, 1), a) : out(0, 0, 1, cl(a + 0.4, 0.55, 0.94));
        if (a < 0.5) return out(25, 0.35, 0.18, cl(a * 0.85, 0.022, 0.12));
        return null;
      }
      /* ln */
      if (acc) return null;
      if (l >= 0.5) return a < 0.6 ? out(25, 0.3, 0.18, cl(a * 1.45, 0.06, 0.24)) : out(h, Math.min(s, 0.12), cl(1.07 - l, 0.12, 0.6), a);
      return out(h, Math.min(s, 0.4) * 0.3, cl(0.86 + l * 0.4, 0, 0.95), a);
    };
    var CRE = /rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:\s*[,\/]\s*([\d.]+%?))?\s*\)|#([0-9a-f]{3,8})\b|\b(white|black)\b/gi;
    var mapV = function (v, k, onAcc) {
      var ch = false;
      var r = v.replace(CRE, function (m, a1, a2, a3, a4, hx, nm) {
        var c;
        if (nm) c = NM[nm.toLowerCase()];
        else if (hx) { var x = hx.length < 6 ? hx.split('').map(function (q) { return q + q; }).join('') : hx; c = [parseInt(x.slice(0, 2), 16), parseInt(x.slice(2, 4), 16), parseInt(x.slice(4, 6), 16), x.length === 8 ? parseInt(x.slice(6, 8), 16) / 255 : 1]; }
        else c = [+a1, +a2, +a3, a4 == null ? 1 : (/%$/.test(a4) ? parseFloat(a4) / 100 : +a4)];
        var n = mapC(c[0], c[1], c[2], c[3], k, onAcc); if (n == null) return m; ch = true; return n;
      });
      return ch ? r : null;
    };
    var PK = { 'background-color': 'bg', 'background-image': 'bgi', color: 'tx', 'border-top-color': 'ln', 'border-right-color': 'ln', 'border-bottom-color': 'ln', 'border-left-color': 'ln', 'outline-color': 'ln', fill: 'ln', stroke: 'ln', 'box-shadow': 'sh', 'text-shadow': 'sh', 'caret-color': 'tx', '-webkit-text-fill-color': 'tx', 'column-rule-color': 'ln' };
    var SKIP = /phx-day|phx-cs|\.cs[A-Z]|phx-dn|\.hero|phx-hfl|phx-cspost|#jivo|jdiv|phx-ctip|balanceCard/;
    var pre = function (sel) {
      return sel.split(/,(?![^(]*\))/).map(function (x) {
        x = x.trim(); if (!x) return x;
        var m = x.match(/^(html|:root)((?:[.#:\[][^\s>+~]*)?)(.*)$/i);
        if (m) return m[1] + m[2] + ':where(.phx-day)' + m[3];
        /* blocks drawn on a dark picture (marked .phx-dz) keep their night colours */
        var pe = /(::?(?:before|after|placeholder|selection|marker|first-line|first-letter|-webkit-[\w-]+|-moz-[\w-]+)(?:\([^)]*\))?)$/i.exec(x), bs = pe ? x.slice(0, -pe[1].length) : x;
        return ':where(html.phx-day) ' + bs + ':not(:where(.phx-dz,.phx-dz *))' + (pe ? pe[1] : '');
      }).join(',');
    };
    var one = function (st) {
      var o = '', bgAcc = false, c0 = st.getPropertyValue('background-color') + ' ' + st.getPropertyValue('background-image');
      c0.replace(CRE, function (m, a1, a2, a3, a4, hx) { var c = hx ? null : [+a1, +a2, +a3]; if (c) { var t = hsl(c[0], c[1], c[2]); if (t[1] > 0.45 && t[2] > 0.3 && t[2] < 0.75) bgAcc = true; } return m; });
      for (var i = 0; i < st.length; i++) {
        var p = st[i], k = PK[p]; if (!k) continue;
        var v = st.getPropertyValue(p); if (!v || /url\(/.test(v) && k === 'bgi' && !/gradient/.test(v)) continue;
        var n = mapV(v, k === 'bgi' ? (/transparent|rgba\(0, 0, 0, 0\)/.test(v) ? 'bgf' : 'bg') : k, bgAcc); if (n == null) continue;
        o += p + ':' + n + (st.getPropertyPriority(p) ? '!important' : '') + ';';
      }
      return o;
    };
    var walk = function (rules, acc) {
      for (var i = 0; i < rules.length; i++) {
        var r = rules[i];
        if (r.type === 1) { if (SKIP.test(r.selectorText)) continue; var d = one(r.style); if (d) acc.push(pre(r.selectorText) + '{' + d + '}'); }
        else if (r.type === 4 || r.type === 12) { var sub = []; walk(r.cssRules, sub); if (sub.length) acc.push((r.type === 4 ? '@media ' + r.media.mediaText : '@supports ' + r.conditionText) + '{' + sub.join('') + '}'); }
      }
    };
    var sheets = function () { return [].slice.call(document.styleSheets).filter(function (s) { return !s.ownerNode || s.ownerNode.id !== 'phx-daycss'; }); };
    var sig = function () { return sheets().map(function (s) { var n = 0; try { n = s.cssRules.length; } catch (e) { n = -1; } return (s.href || 'i') + ':' + n; }).join('|'); };
    var build = function (done) {
      var list = sheets(), parts = new Array(list.length), left = list.length;
      var fin = function () { if (--left > 0) return; done(parts.join('\n')); };
      if (!left) return done('');
      list.forEach(function (s, i) {
        var rules = null; try { rules = s.cssRules; } catch (e) {}
        if (rules) { var a = []; walk(rules, a); parts[i] = a.join('\n'); return fin(); }
        if (!s.href) { parts[i] = ''; return fin(); }
        fetch(s.href).then(function (r) { return r.text(); }).then(function (t) {
          var cs = new CSSStyleSheet(); cs.replaceSync(t.replace(/@import[^;]+;/g, '')); var a = []; walk(cs.cssRules, a); parts[i] = a.join('\n');
        }).catch(function () { parts[i] = ''; }).then(fin);
      });
    };
    /* hand-tuned touches on top of the palette */
    var EXTRA = 'html.phx-day{background:#f3f1ee}html.phx-day body{background-color:#f3f1ee;background-image:none}' +
      'html.phx-day .phx-dn{border-color:rgba(60,40,25,.18);background:#fff;color:#fd4b03;box-shadow:0 2px 8px rgba(60,40,25,.1)}' +
      'html.phx-day ::selection{background:#fd4b03;color:#fff}html.phx-day .phx-d2 .hero{color:#fff}' +
      /* the tinted wallet cards and the SUPPORT button stay dark tiles — their text stays light */
      'html.phx-day .balanceCard .cabValue{color:#fff!important}html.phx-day .balanceCard .cabLabel{color:rgba(255,255,255,.62)!important}' +
      'html.phx-day #phx-support-btn,html.phx-day #phx-support-btn *{color:#fff!important}' +
      /* public header: Telegram button in its own blue (its icon is white) */
      'html.phx-day header.siteHeader .phx-tgb{background:#229ED9!important;border-color:#229ED9!important}' +
      /* page banners (hero): their dark fades sit on a dark base, as at night */
      'html.phx-day.phx-day section.hero.phx-dz .layoutItem{background-color:#0d0d10!important}' +
      /* page title banners without a picture: a light banner of their own, dark title */
      'html.phx-day.phx-day section.hero.phx-dz .layoutItem.phx-hday{background:#f3f1ee url(https://vpozhar556-star.github.io/phoinexes-widget/phx-hero-pub-day.webp) 70% center/cover no-repeat!important}' +
      'html.phx-day section.hero .phx-hday .heroTitle,html.phx-day section.hero .phx-hday h1{color:#1c1410!important;text-shadow:0 1px 0 rgba(255,255,255,.6)!important}' +
      'html.phx-day section.hero .phx-hday::before{opacity:.25}';
    /* the header logo: its white wordmark turns dark in day mode (the orange mark stays) */
    var LG = null;
    var logo = function (v) {
      var im = document.querySelector('header.siteHeader .logoContainer img'); if (!im) return;
      if (!im.dataset.phxN) im.dataset.phxN = im.getAttribute('src');
      if (!v) { im.src = im.dataset.phxN; return; }
      if (LG) { im.src = LG; return; }
      fetch(im.dataset.phxN).then(function (r) { return r.text(); }).then(function (t) {
        LG = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(t.replace(/fill:#FFFFFF/gi, 'fill:#1c1410').replace(/fill="#fff(fff)?"/gi, 'fill="#1c1410"'));
        if (day) im.src = LG;
      }).catch(function () {});
    };
    var tag = null;
    var apply = function (css) {
      if (!tag) { tag = document.createElement('style'); tag.id = 'phx-daycss'; }
      tag.textContent = css + '\n' + EXTRA; document.head.appendChild(tag);
    };
    var ensure = function () {
      var c = null, sg = sig(); try { c = JSON.parse(localStorage.getItem(V) || 'null'); } catch (e) {}
      if (c && c.css) apply(c.css);
      if (c && c.sig === sg) return;
      build(function (css) { if (!day) return; apply(css); try { localStorage.setItem(V, JSON.stringify({ sig: sg, css: css })); } catch (e) {} });
    };
    /* the orange banner keeps exactly its night look: its own background is fixed in place before the page turns light */
    var freeze = function () { if (R.classList.contains('phx-day')) return; [].forEach.call(document.querySelectorAll('.phx-d2 .hero'), function (el) { if (el.dataset.phxFz) return; var cs = getComputedStyle(el); el.style.setProperty('background-color', cs.backgroundColor, 'important'); el.style.setProperty('background-image', cs.backgroundImage, 'important'); el.dataset.phxFz = '1'; }); };
    /* site pictures redrawn for PHOINEXES: a night and a day version of each (phx-n-*.webp / phx-d-*.webp), switched with the theme */
    var IMG = { 'hero-about': 'about', 'hero-industry': 'industry', 'hero-investors': 'investors', 'hero-partners': 'partners', 'hero-faq': 'faq', 'hero-contacts': 'contacts' };
    /* section pictures redrawn in one dark style (phx-s-<name>.webp), the same in both themes */
    'back-management-1 back-management-2 back-management-3 back-management-4 back-about back-about-2 image-about back-bullet-1 back-bullet-2 back-bullet-3 back-bullet-4 image-roadmap-1 image-roadmap-2 image-roadmap-3 image-roadmap-4 image-roadmap-5 image-roadmap-6 image-roadmap-7 image-roadmap-8 image-advantage-1 image-advantage-2 back-step-1 back-step-2 back-step-3 back-footer back-investing back-program-1 back-program-2'.split(' ').forEach(function (k) { IMG[k] = '*'; });
    var IB = 'https://vpozhar556-star.github.io/phoinexes-widget/phx-', BGL = null;
    var RX = /\/img\/([\w-]+)\.(?:jpe?g|png|webp)/;
    var pics = function () {
      var v = day ? 'd' : 'n', url = function (k) { return IMG[k] === '*' ? IB + 's-' + k + (k === 'back-about' && window.innerWidth >= 1800 ? '-c' : '') + '.webp?v=4' : IB + v + '-' + IMG[k] + '.webp'; };
      [].forEach.call(document.querySelectorAll('img'), function (im) {
        var o = im.dataset.phxO || im.getAttribute('src') || '', m = RX.exec(o); if (!m || !IMG[m[1]]) return;
        im.dataset.phxO = o; im.removeAttribute('srcset'); var u = url(m[1]); if (im.getAttribute('src') !== u) im.src = u;
      });
      if (!BGL) { BGL = []; [].forEach.call(document.querySelectorAll('.pageWrapper section, .pageWrapper section div, .pageWrapper section a, [class*=Section], [class*=Section] div, .sectionBack, footer, footer div'), function (e) { var m = RX.exec(getComputedStyle(e).backgroundImage || ''); if (m && IMG[m[1]]) BGL.push([e, m[1]]); }); }
      BGL.forEach(function (x) { x[0].style.setProperty('background-image', 'url("' + url(x[1]) + '")', 'important'); x[0].classList.add('phx-bg-' + x[1]); if (x[1] === 'hero-investors') x[0].style.setProperty('background-position', 'center 18%', 'important'); });
    };
    var set = function (v) {
      if (v) { freeze(); mark(); }
      day = v; R.classList.toggle('phx-day', v); if (v) ensure(); else if (tag && tag.parentNode) tag.parentNode.removeChild(tag);
      logo(v); pics();
      try { localStorage.setItem(K, v ? 'day' : 'night'); } catch (e) {}
      if (b) { b.classList.toggle('on', v); b.title = v ? (RU ? 'Ночной режим' : 'Night mode') : (RU ? 'Дневной режим' : 'Day mode'); }
    };
    var mount = function () {
      if (document.querySelector('.phx-dn')) return;
      var lh = document.querySelector('header.siteHeader .headerRight .langContainer'); if (lh && !lh.offsetWidth) lh = null;
      b = document.createElement('button'); b.type = 'button'; b.className = 'phx-dn' + (lh ? '' : ' fx');
      b.innerHTML = '<svg class="sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg><svg class="moon" viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>';
      b.addEventListener('click', function () { set(!day); });
      if (lh) lh.parentNode.insertBefore(b, lh); else document.body.appendChild(b);
      set(day);
    };
    /* dark-picture zones: the hero, the plan slider and any block whose background is a photo */
    var mark = function () {
      [].forEach.call(document.querySelectorAll('section.hero, .planSlider, .sliderItem'), function (e) { e.classList.add('phx-dz'); });
      if (!document.querySelector('.homeWrapper')) [].forEach.call(document.querySelectorAll('section.hero .layoutItem.contentItem'), function (e) { if (!e.classList.contains('phx-hday') && !/url\(/.test(getComputedStyle(e).backgroundImage) && !e.querySelector('img,video')) e.classList.add('phx-hday'); });
      [].forEach.call(document.querySelectorAll('.pageWrapper section, .pageWrapper section div, .pageWrapper section a'), function (e) {
        if (e.classList.contains('phx-dz') || e.offsetHeight < 120 || e.offsetWidth < 160) return;
        var bi = getComputedStyle(e).backgroundImage; if (/url\(/.test(bi) && !/\.svg|data:image\/svg/i.test(bi)) e.classList.add('phx-dz');
      });
    };
    /* 12.12.2026 (test): the switch is shown next to the language and the last choice is remembered on this device */
    /* live: only where day / night is switched on (PHX-DAYBETA); the test copy always */
    if (window.__phxDayOn || window.__phxTestFile) { try { day = localStorage.getItem(K) === 'day'; } catch (e) {}
    mount(); setTimeout(mount, 1200); }
    if (day) { mark(); setTimeout(mark, 1500); setTimeout(mark, 4000); set(true); }
    pics(); setTimeout(pics, 1500);
    /* styles added later by other parts (team page, widgets): rebuild once things settle */
    if (day) setTimeout(function () { if (day) ensure(); }, 3500);
    /* 22.12.2026: after a normal (cached) reload the palette was sometimes built before every site stylesheet was ready, so some blocks stayed dark with white labels until Ctrl+F5 — rebuild once the page has fully loaded */
    var late = function () { setTimeout(function () { if (!day) return; build(function (css) { if (!day) return; apply(css); try { localStorage.setItem(V, JSON.stringify({ sig: sig(), css: css })); } catch (e) {} }); }, 400); };
    if (document.readyState === 'complete') late(); else window.addEventListener('load', late);
  })();
})();
