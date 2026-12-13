/* PHOINEXES — public site header (test mode): glass bar, active pill, hover line, icons, buttons,
   sticky compact bar on scroll, «Инвесторам» / «Партнёрам» drop-down cards, full-screen phone menu */
(function () {
  'use strict';
  var H = document.querySelector('header.siteHeader');
  if (!H || window.__phxNavOn) return; window.__phxNavOn = 1; /* a flag, not the class: the site's <html> may already carry phx-nav */
  document.documentElement.classList.add('phx-nav');
  /* «Соглашение» in the top menu too (the same link as in the footer menu) */
  (function () { var ml = H.querySelector('.menuList'); if (!ml || ml.querySelector('a[href*="agreement"]')) return; var src = document.querySelector('a[href*="/agreements"]'); if (!src) return; var li = document.createElement('li'), a = document.createElement('a'); a.href = src.getAttribute('href'); a.textContent = (src.textContent || '').trim(); li.appendChild(a); ml.appendChild(li); })();
  /* «О нас» · company documents: cards in the cabinet's style, a caption under each document */
  (function () {
    var ds = document.querySelector('.docSection'); if (!ds) return;
    document.documentElement.classList.add('phx-docs');
    var RU = /^ru/i.test(document.documentElement.lang || '');
    var N = RU ? ['Свидетельство о регистрации компании', 'Выписка из реестра ASIC', 'Протокол собрания учредителей'] : ['Certificate of Registration', 'Current Company Extract (ASIC)', 'Minutes of the first meeting'];
    [].forEach.call(ds.querySelectorAll('.docItem'), function (it, i) {
      if (it.querySelector('.phx-dcap') || !N[i]) return;
      var c = document.createElement('div'); c.className = 'phx-dcap'; c.innerHTML = '<b></b><span></span>';
      c.querySelector('b').textContent = N[i]; c.querySelector('span').textContent = RU ? 'PDF · ОТКРЫТЬ' : 'PDF · OPEN'; it.appendChild(c);
    });
  })();
  /* main page in the cabinet's style (test build): rounded panels with gaps between them, text panels as dark glass cards */
  (function () {
    if (location.pathname !== '/') return;
    document.documentElement.classList.add('phx-home');
    var mk = function () {
      [].forEach.call(document.querySelectorAll('section.padSection .layoutItem'), function (e) {
        if (e.querySelector('.layoutItem') || /url\(/.test(getComputedStyle(e).backgroundImage) || e.querySelector(':scope > img')) return;
        if (e.innerText.replace(/\s+/g, '').length > 20) e.classList.add('phx-tx');
        /* empty grey filler tiles disappear */
        else if (!e.innerText.trim() && !e.querySelector('img, video, svg, canvas, iframe, a, button, input')) e.classList.add('phx-emp');
      });
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mk); else mk();
    setTimeout(mk, 1500);
  })();
  /* main page calculator: big numbers with thousands commas (200,000.00) */
  (function () {
    if (location.pathname !== '/') return;
    var fmt = function (s) { return s.replace(/(^|[^\d,.])(\d{4,})(?=(\.\d+)?(?!\d))/g, function (m, p, d) { return p + d.replace(/\B(?=(\d{3})+(?!\d))/g, ','); }); };
    var run = function () {
      [].forEach.call(document.querySelectorAll('.calcSection'), function (c) {
        var w = document.createTreeWalker(c, NodeFilter.SHOW_TEXT), n;
        while ((n = w.nextNode())) { if (/\d{4,}/.test(n.nodeValue) && !(n.parentNode && n.parentNode.closest && n.parentNode.closest('.phx-gen, script, style'))) { var t = fmt(n.nodeValue); if (t !== n.nodeValue) n.nodeValue = t; } }
      });
    };
    var go = function () { run(); [].forEach.call(document.querySelectorAll('.calcSection'), function (c) { var tm; new MutationObserver(function () { clearTimeout(tm); tm = setTimeout(run, 30); }).observe(c, { childList: true, subtree: true, characterData: true }); }); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
    setTimeout(run, 1500);
  })();
  var RU = /^ru/i.test(document.documentElement.lang || '') || /\bru\b/i.test(((H.querySelector('.langHead') || {}).textContent || '').trim());
  var T = RU ? {
    inv: 'Планы с ежедневными начислениями, калькулятор дохода и вывод в USDT и криптовалюте.', invB: 'Смотреть планы',
    par: 'Доход с депозитов вашей структуры, ранги и бонусы за рост команды.', parB: 'Подробнее',
    tg: 'Telegram-канал', sup: 'Поддержка', menu: 'Меню', close: 'Закрыть'
  } : {
    inv: 'Plans with daily accruals, an income calculator and withdrawals in USDT and crypto.', invB: 'See the plans',
    par: 'Income from your structure’s deposits, ranks and bonuses as your team grows.', parB: 'Learn more',
    tg: 'Telegram channel', sup: 'Support', menu: 'Menu', close: 'Close'
  };
  /* pictures for the drop-down cards (made in Higgsfield, with the PHOINEXES logo) */
  var IMG = { inv: 'https://vpozhar556-star.github.io/phoinexes-widget/phx-nav-inv.webp?v=1', par: 'https://vpozhar556-star.github.io/phoinexes-widget/phx-nav-par.webp?v=1' };

  var SV = function (p) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>'; };
  var IC = {
    about: SV('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>'),
    industry: SV('<path d="M4 19h16M7 16v-5M12 16V6M17 16v-3"/>'),
    investors: SV('<path d="M6 4h12l3 5-9 11L3 9z"/><path d="M3 9h18M9 4l3 16M15 4l-3 16"/>'),
    partners: SV('<circle cx="9" cy="8" r="3"/><path d="M3 19c0-3 2.7-5 6-5s6 2 6 5"/><path d="M16 5a3 3 0 0 1 0 6M18 14c1.8.6 3 2.4 3 5"/>'),
    game: SV('<rect x="3" y="8" width="18" height="10" rx="4"/><path d="M8 11v4M6 13h4M15.5 12.5h.01M18 14.5h.01"/>'),
    faq: SV('<circle cx="12" cy="12" r="9"/><path d="M9.6 9.5a2.5 2.5 0 1 1 3.4 2.3c-.6.3-1 .8-1 1.4V14M12 17h.01"/>'),
    contacts: SV('<path d="M4 5h16v11H9l-5 4z"/>'),
    agr: SV('<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h4"/>'),
    home: SV('<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>'),
    tg: SV('<path d="M21 4L3 11l6 2 2 6 3-4 5 4z"/><path d="M9 13l9-7"/>'),
    sup: SV('<path d="M4 13a8 8 0 0 1 16 0"/><rect x="3" y="13" width="4" height="6" rx="2"/><rect x="17" y="13" width="4" height="6" rx="2"/><path d="M19 19c0 1.5-2 2-5 2"/>')
  };
  var kind = function (a) {
    var h = a.getAttribute('href') || '';
    if (/t\.me\//i.test(h)) return 'game';
    var p = ''; try { p = new URL(h, location.href).pathname; } catch (e) { p = h; }
    if (/^\/about/.test(p)) return 'about';
    if (/^\/industry|^\/methodolog/.test(p)) return 'industry';
    if (/^\/investors/.test(p)) return 'investors';
    if (/^\/partners/.test(p)) return 'partners';
    if (/^\/faq/.test(p)) return 'faq';
    if (/^\/contacts/.test(p)) return 'contacts';
    if (/^\/agreement/.test(p)) return 'agr';
    if (p === '/') return 'home';
    return '';
  };
  var links = function () { return [].slice.call(H.querySelectorAll('.menuList li:not(.phx-la) > a')); };

  /* 2 · 4 — icons and the active item */
  var here = location.pathname.replace(/\/+$/, '/') || '/';
  var deco = function () {
    links().forEach(function (a) {
      var k = kind(a); if (!k) return;
      a.classList.add('phx-nl'); a.setAttribute('data-k', k);
      if (!a.querySelector('.phx-ni')) { var i = document.createElement('i'); i.className = 'phx-ni'; i.innerHTML = IC[k] || ''; a.insertBefore(i, a.firstChild); }
      var p = ''; try { p = new URL(a.href, location.href).pathname; } catch (e) {}
      a.classList.toggle('phx-on', (a.getAttribute('href') || '').charAt(0) !== '#' && !!p && p !== '/' && here.indexOf(p) === 0); /* 08.12.2026: hash links (#learn, #zoom, #winners) are never the active page */
    });
  };
  deco();

  /* 5 — sign-up filled, log-in outlined */
  [].forEach.call(H.querySelectorAll('.headerRight .themeBtn'), function (b) {
    var h = b.getAttribute('href') || '';
    if (/signup/.test(h)) b.classList.add('phx-bsu'); else if (/login/.test(h)) b.classList.add('phx-bli');
  });

  /* 6 — sticky compact bar: after the header scrolls away it comes back fixed on top, lower and blurred */
  var ph = document.createElement('div'); ph.className = 'phx-hph'; H.parentNode.insertBefore(ph, H);
  var fixed = false, hh = 0, tick = false;
  var onScroll = function () {
    tick = false;
    var y = window.pageYOffset || document.documentElement.scrollTop || 0;
    if (!fixed) hh = H.offsetHeight || hh;
    var want = y > hh + 40;
    if (want === fixed) return;
    fixed = want; ph.style.height = fixed ? hh + 'px' : '0px';
    H.classList.toggle('phx-hfix', fixed);
    if (!fixed) mmHide(true);
  };
  window.addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  /* 7 — drop-down cards under «Инвесторам» / «Партнёрам» (computers only) */
  var FINE = !!(window.matchMedia && matchMedia('(pointer:fine)').matches);
  var mm = document.createElement('div'); mm.className = 'phx-mm'; mm.setAttribute('role', 'menu');
  mm.innerHTML = '<div class="pic"></div><div class="tx"><b></b><p></p><div class="bt"><a class="go"></a><a class="su"></a></div></div>';
  document.body.appendChild(mm);
  var mmT = 0, mmFor = null;
  var mmHide = function (now) { clearTimeout(mmT); var f = function () { mm.classList.remove('on'); mmFor = null; }; if (now) f(); else mmT = setTimeout(f, 180); };
  var su = H.querySelector('.headerRight .phx-bsu');
  var mmShow = function (a) {
    clearTimeout(mmT);
    var k = a.getAttribute('data-k'), inv = k === 'investors';
    if (mmFor !== a) {
      mmFor = a;
      var pic = mm.querySelector('.pic'), src = inv ? IMG.inv : IMG.par;
      pic.style.backgroundImage = src ? 'url("' + src + '")' : ''; pic.classList.toggle('none', !src); pic.setAttribute('data-k', k);
      mm.querySelector('b').textContent = (a.textContent || '').trim();
      mm.querySelector('p').textContent = inv ? T.inv : T.par;
      var go = mm.querySelector('.go'); go.href = a.href; go.textContent = (inv ? T.invB : T.parB) + ' →';
      var s = mm.querySelector('.su'); if (su) { s.href = su.href; s.textContent = (su.textContent || '').trim(); s.style.display = ''; } else s.style.display = 'none';
    }
    var r = a.getBoundingClientRect(), w = 420;
    mm.style.left = Math.round(Math.max(12, Math.min(innerWidth - w - 12, r.left + r.width / 2 - w / 2))) + 'px';
    mm.style.top = Math.round(r.bottom + 14) + 'px';
    mm.classList.add('on');
  };
  if (FINE) {
    links().forEach(function (a) {
      var k = a.getAttribute('data-k'); if (k !== 'investors' && k !== 'partners') return;
      a.addEventListener('mouseenter', function () { if (innerWidth > 1100) mmShow(a); });
      a.addEventListener('mouseleave', function () { mmHide(); });
      a.addEventListener('focus', function () { if (innerWidth > 1100) mmShow(a); });
    });
    mm.addEventListener('mouseenter', function () { clearTimeout(mmT); });
    mm.addEventListener('mouseleave', function () { mmHide(); });
    window.addEventListener('scroll', function () { if (mmFor) mmHide(true); }, { passive: true });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') mmHide(true); });
  }

  /* 8 — phones: the burger opens a full-screen menu with big items, the buttons, Telegram and support */
  var burger = H.querySelector('.burger');
  if (burger) {
    var fm = document.createElement('div'); fm.className = 'phx-fm'; fm.setAttribute('aria-hidden', 'true');
    var logo = H.querySelector('.logoLink img');
    fm.innerHTML = '<div class="tp"><a class="lg" href="/"></a><button type="button" class="x"></button></div><nav class="ls"></nav><div class="bb"></div><div class="ft"><a class="tg" target="_blank" rel="noopener"></a><button type="button" class="sp"></button></div>';
    if (logo) { var li = logo.cloneNode(); fm.querySelector('.lg').appendChild(li); }
    fm.querySelector('.x').setAttribute('aria-label', T.close); fm.querySelector('.x').innerHTML = '&times;';
    var ls = fm.querySelector('.ls');
    links().forEach(function (a, n) {
      var k = a.getAttribute('data-k') || kind(a), c = document.createElement('a');
      c.href = a.href; if (a.target) { c.target = a.target; c.rel = 'noopener'; }
      c.className = 'it' + (a.classList.contains('phx-on') ? ' on' : ''); c.style.setProperty('--d', (n * 40) + 'ms');
      c.innerHTML = '<i>' + (IC[k] || IC.home) + '</i><span></span><em>→</em>';
      c.querySelector('span').textContent = (a.textContent || '').trim();
      ls.appendChild(c);
    });
    var bb = fm.querySelector('.bb');
    [].forEach.call(H.querySelectorAll('.headerRight .themeBtn'), function (b) {
      var c = document.createElement('a'); c.href = b.href; c.className = b.classList.contains('phx-bsu') ? 'fill' : 'line'; c.textContent = (b.textContent || '').trim(); bb.appendChild(c);
    });
    /* languages inside the phone menu (the floating language pill over the page is hidden on phones) */
    var seenL = {}, lgs = [].slice.call(H.querySelectorAll('.langMenu a')).filter(function (a) { var k = a.getAttribute('href'); if (!k || seenL[k]) return false; seenL[k] = 1; return true; });
    if (lgs.length > 1) {
      var lw = document.createElement('div'); lw.className = 'lgs';
      lgs.forEach(function (a) { var c = a.cloneNode(true); c.removeAttribute('id'); c.className = a.classList.contains('active') ? 'on' : ''; lw.appendChild(c); });
      bb.parentNode.insertBefore(lw, bb.nextSibling); document.documentElement.classList.add('phx-fmlg');
    }
    var tgA = fm.querySelector('.tg'); tgA.href = 'https://t.me/phoinexesofficial'; tgA.innerHTML = IC.tg + '<span></span>'; tgA.querySelector('span').textContent = T.tg;
    var sp = fm.querySelector('.sp'); sp.innerHTML = IC.sup + '<span></span>'; sp.querySelector('span').textContent = T.sup;
    sp.addEventListener('click', function () { close(); if (window.jivo_api) window.jivo_api.open(); else window.open('https://t.me/phoinexessupportreserve', '_blank'); });
    document.body.appendChild(fm);
    var open = function () { fm.classList.add('on'); fm.setAttribute('aria-hidden', 'false'); document.documentElement.classList.add('phx-fmo'); };
    var close = function () { fm.classList.remove('on'); fm.setAttribute('aria-hidden', 'true'); document.documentElement.classList.remove('phx-fmo'); };
    fm.querySelector('.x').addEventListener('click', close);
    [].forEach.call(fm.querySelectorAll('.ls a,.bb a'), function (a) { a.addEventListener('click', function () { setTimeout(close, 50); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && fm.classList.contains('on')) close(); });
    burger.addEventListener('click', function (e) {
      if (innerWidth > 1100) return;
      e.preventDefault(); e.stopImmediatePropagation(); open();
    }, true);
  }
  /* the site adds menu items later (e.g. while the PULSE panel is open): decorate them too */
  try { new MutationObserver(function () { deco(); }).observe(H.querySelector('.menuList') || H, { childList: true, subtree: false }); } catch (e) {}
})();

/* «Партнёрам» (public, test mode): the rank tabs, the status card and the level grid in the cabinet's style — crystal rank icons, glass cards, level tiles warmer the higher the reward */
(function () {
  'use strict';
  var pt = document.querySelector('.programTabs'); if (!pt || pt.__phxRk) return; pt.__phxRk = 1;
  document.documentElement.classList.add('phx-prg');
  var heat = function () {
    [].forEach.call(pt.querySelectorAll('.levelList'), function (ll) {
      var cs = [].slice.call(ll.querySelectorAll('.levelCard')), v = cs.map(function (c) { return parseFloat(((c.querySelector('.percent') || {}).textContent || '').replace(',', '.')) || 0; }), mx = Math.max.apply(null, v.concat([0.0001]));
      cs.forEach(function (c, i) { c.style.setProperty('--k', Math.sqrt(v[i] / mx).toFixed(3)); if (i === 0) c.classList.add('phx-l1'); });
    });
  };
  heat();
  var put = function (r) {
    [].forEach.call(pt.querySelectorAll('img[src*="/img/rank-"]'), function (im) { var m = /rank-(\d)\.svg/.exec(im.getAttribute('src') || ''); if (m && r[+m[1] - 1]) { im.src = r[+m[1] - 1]; im.classList.add('phx-rk'); } });
    [].forEach.call(pt.querySelectorAll('.tabsList a'), function (a, i) { if (a.querySelector('.ri') || !r[i]) return; var im = document.createElement('img'); im.className = 'ri'; im.alt = ''; im.src = r[i]; a.insertBefore(im, a.firstChild); });
  };
  var c = null; try { c = JSON.parse(localStorage.getItem('phxRk1') || 'null'); } catch (e) {}
  if (c && c.r) put(c.r);
  else fetch('https://vpozhar556-star.github.io/phoinexes-widget/phx-ranks.json').then(function (x) { return x.json(); }).then(function (j) { try { localStorage.setItem('phxRk1', JSON.stringify(j)); } catch (e) {} put(j.r); }).catch(function () {});
})();

/* «Инвесторам» / main page plan tabs (public, test mode): Pulse + and Pulse Pro leaf through one plan at a time like Medium —
   picture, plan facts, an amount box with the plan's own min / max and the profit worked out from the plan's daily % and term */
(function () {
  'use strict';
  var RU = /^ru/i.test(document.documentElement.lang || '');
  var L = RU ? { am: 'Сумма:', mm: 'Мин. - Макс. сумма:', bad: 'Сумма вне лимитов плана', d: 'Ежедневная прибыль:', d5: 'Прибыль за 5 дней:', t: 'Общая прибыль:', tc: 'Общая прибыль + Инвестиционный капитал:', tp: 'Всего к получению (депозит включён в начисления):', term: 'Срок работы:', acc: 'Начисления:', accV: 'Каждые 24 часа', ret: 'Возврат капитала:', inv: 'Инвестировать' }
    : { am: 'Amount:', mm: 'Min. - Max. amount:', bad: 'Amount is outside the plan limits', d: 'Daily profit:', d5: '5 days profit:', t: 'Total profit:', tc: 'Total Profit + Investment Capital:', tp: 'Total payout (the deposit is part of the accruals):', term: 'Term of work:', acc: 'Accruals:', accV: 'Every 24 hours', ret: 'Capital is returned:', inv: 'Invest' };
  var tx = function (e) { return e ? e.textContent.replace(/\s+/g, ' ').trim() : ''; };
  var num = function (s) { return parseFloat(String(s || '').replace(/,/g, '.').replace(/[^\d.]/g, '')) || 0; };
  var f2 = function (v) { return v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };
  var go = function () {
    /* 13.12.2026: + the New Year plans (tab «Day-to-day Pulse», pane #phx-ny) */
    [].forEach.call(document.querySelectorAll('#plans-pulse .tarifsList, #plans-pulsepro .tarifsList, #phx-ny .tarifsList'), function (list) {
      if (list.__phxPs) return;
      var cards = [].slice.call(list.querySelectorAll('.tarifCard')); if (!cards.length) return; list.__phxPs = 1;
      var P = cards.map(function (c) {
        var it = c.querySelectorAll('.planCharItem'), v = function (i) { return it[i] ? [].map.call(it[i].querySelectorAll('.value'), tx) : []; }, a = c.querySelector('.cardResult a[href]');
        return { end: /^(aurora|eternity)$/i.test(tx(c.querySelector('.planHead .name'))), c: c, n: tx(c.querySelector('.planHead .name')), pr: tx(c.querySelector('.planHead .profit')), d: num(v(0)[0]), term: v(1)[0] || '', days: num(v(1)[0]), mn: num(v(2)[0]), mx: num(v(2)[1]), ret: v(3)[0] || '', href: a ? a.getAttribute('href') : '/account/' };
      });
      var w = document.createElement('div'); w.className = 'phx-ps';
      w.innerHTML = '<button type="button" class="ar l" aria-label="‹"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button>' +
        '<div class="sl"><div class="im"><img alt=""></div>' +
        '<div class="in"><div class="nm"><b></b><span></span></div>' +
        '<div class="rw"><i class="themeIcon icon-calendar"></i><div><span>' + L.term + '</span><b class="v1"></b></div></div>' +
        '<div class="rw"><i class="themeIcon icon-dollar"></i><div><span>' + L.acc + '</span><b>' + L.accV + '</b></div></div>' +
        '<div class="rw"><i class="themeIcon icon-refresh"></i><div><span>' + L.ret + '</span><b class="v3"></b></div></div>' +
        '<div class="amt"><label>' + L.am + '</label><div class="ip"><input type="text" inputmode="decimal" autocomplete="off"><span>USDT</span></div><small></small></div></div>' +
        '<div class="rs"><div><span>' + L.d + '</span><b class="r1"></b></div><div><span>' + L.d5 + '</span><b class="r2"></b></div><div><span>' + L.t + '</span><b class="r3"></b></div><div><span class="l4"></span><b class="r4"></b></div>' +
        '<a class="go"></a></div></div>' +
        '<button type="button" class="ar r" aria-label="›"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button><div class="dots"></div>';
      var q = function (s) { return w.querySelector(s); }, cur = 0, inp = q('.ip input');
      P.forEach(function (_, i) { var b = document.createElement('button'); b.type = 'button'; b.addEventListener('click', function () { show(i); }); q('.dots').appendChild(b); });
      var calc = function () {
        var p = P[cur], a = num(inp.value), ok = a >= p.mn && (!p.mx || a <= p.mx), dl = a * p.d / 100, tot = dl * p.days, back = /конц|end/i.test(p.ret);
        q('.r1').textContent = f2(dl) + ' USDT'; q('.r2').textContent = f2(dl * 5) + ' USDT'; q('.r3').textContent = f2(tot) + ' USDT';
        q('.l4').textContent = back ? L.tc : L.tp; q('.r4').textContent = f2(back ? tot + a : tot) + ' USDT';
        /* AURORA / ETERNITY: everything in one sum at the end — no daily / 5-day lines */
        q('.r1').parentNode.style.display = p.end ? 'none' : ''; q('.r2').parentNode.style.display = p.end ? 'none' : ''; if (p.end) { q('.l4').textContent = RU ? 'Всего к получению в конце срока (тело + прибыль):' : 'Total paid at the end of the term (capital + profit):'; q('.r4').textContent = f2(tot + a) + ' USDT'; }
        q('.amt small').innerHTML = ok ? L.mm + ' <b>' + f2(p.mn) + ' USDT - ' + f2(p.mx) + ' USDT</b>' : '<em>' + L.bad + ': ' + f2(p.mn) + ' - ' + f2(p.mx) + ' USDT</em>';
        w.classList.toggle('bad', !ok);
      };
      var show = function (i) {
        cur = (i + P.length) % P.length; var p = P[cur], im = p.c.querySelector('.imageContainer img');
        q('.im img').src = im ? (im.currentSrc || im.src) : ''; q('.im img').alt = p.n;
        q('.nm b').textContent = p.n; q('.nm span').textContent = p.pr; q('.v1').textContent = p.term; q('.v3').textContent = p.ret;
        w.querySelectorAll('.in .rw')[1].querySelector('b').textContent = p.end ? (RU ? 'Одной суммой в конце срока' : 'One sum at the end of the term') : L.accV;
        var go2 = q('.go'); go2.href = p.href; go2.textContent = L.inv;
        inp.value = String(p.mn); calc();
        [].forEach.call(q('.dots').children, function (d, k) { d.classList.toggle('on', k === cur); });
        var sl = q('.sl'); sl.classList.remove('fx'); void sl.offsetWidth; sl.classList.add('fx');
      };
      q('.ar.l').addEventListener('click', function () { show(cur - 1); }); q('.ar.r').addEventListener('click', function () { show(cur + 1); });
      inp.addEventListener('input', function () { inp.value = inp.value.replace(/[^\d.,]/g, ''); calc(); });
      var x0 = null; w.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
      w.addEventListener('touchend', function (e) { if (x0 == null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 50 && !(e.target && e.target.tagName === 'INPUT')) show(cur + (dx < 0 ? 1 : -1)); });
      list.parentNode.insertBefore(w, list); list.classList.add('phx-psH');
      show(0); setTimeout(function () { show(cur); }, 1800); /* the plan pictures are swapped for the eye pictures a moment later */
    });
  };
  go(); setTimeout(go, 1200);
})();

/* «Инвесторам» / main page, Medium tab (public, test mode): the same one-plan-at-a-time look as Pulse + / Pulse Pro, with Medium's own
   pictures; the numbers come from the site's own Medium calculator (kept hidden, the amount is passed to it and its results are read back) */
(function () {
  'use strict';
  var RU = /^ru/i.test(document.documentElement.lang || '');
  var L = RU ? { bad: 'Сумма вне лимитов плана', inv: 'Инвестировать' } : { bad: 'Amount is outside the plan limits', inv: 'Invest' };
  var tx = function (e) { return e ? e.textContent.replace(/\s+/g, ' ').trim() : ''; };
  var num = function (s) { return parseFloat(String(s || '').replace(/,/g, '').replace(/[^\d.]/g, '')) || 0; };
  var el = function (t, c, s) { var e = document.createElement(t); if (c) e.className = c; if (s != null) e.textContent = s; return e; };
  var setV = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
  var go = function () {
    var sw = document.querySelector('#plans-medium .tabsPlanSlider'); if (!sw || sw.__phxPs || sw.closest('.cabContent')) return;
    var S = [].filter.call(sw.querySelectorAll('.swiper-slide'), function (s) { return !s.classList.contains('swiper-slide-duplicate') && s.querySelector('.cardResult') && s.querySelector('input[type=number]'); });
    if (!S.length) return; sw.__phxPs = 1;
    var w = el('div', 'phx-ps phx-psM');
    w.innerHTML = '<button type="button" class="ar l" aria-label="‹"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button>' +
      '<div class="sl"><div class="im"><img alt=""></div>' +
      '<div class="in"><div class="nm"><b></b><span></span></div><div class="rws"></div>' +
      '<div class="amt"><label></label><div class="ip"><input type="text" inputmode="decimal" autocomplete="off"><span>USDT</span></div><small></small></div></div>' +
      '<div class="rs"><div class="res"></div><a class="go"></a></div></div>' +
      '<button type="button" class="ar r" aria-label="›"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button><div class="dots"></div>';
    var q = function (s) { return w.querySelector(s); }, cur = 0, inp = q('.ip input'), lim = [0, 0];
    S.forEach(function (_, i) { var b = document.createElement('button'); b.type = 'button'; b.addEventListener('click', function () { show(i); }); q('.dots').appendChild(b); });
    var read = function () {
      var s = S[cur], res = q('.res'); res.textContent = '';
      [].forEach.call(s.querySelectorAll('.calcResultLine'), function (ln) { var d = el('div'); d.appendChild(el('span', '', tx(ln.querySelector('.itemLabel')))); d.appendChild(el('b', '', tx(ln.querySelector('.value')))); res.appendChild(d); });
      var a = num(inp.value), ok = a >= lim[0] && (!lim[1] || a <= lim[1]), sm = q('.amt small'); sm.textContent = '';
      if (ok) { sm.appendChild(document.createTextNode(tx(s.querySelector('.formNote .caption')).replace(/:?$/, ': '))); sm.appendChild(el('b', '', tx(s.querySelector('.formNote .values')))); }
      else sm.appendChild(el('em', '', L.bad + ': ' + tx(s.querySelector('.formNote .values'))));
      w.classList.toggle('bad', !ok);
    };
    var calc = function () {
      var ni = S[cur].querySelector('input[type=number]'), v = String(num(inp.value) || '');
      setV.call(ni, v); ['input', 'keyup', 'change'].forEach(function (t) { ni.dispatchEvent(new Event(t, { bubbles: true })); });
      read(); setTimeout(read, 80);
    };
    var show = function (i) {
      cur = (i + S.length) % S.length; var s = S[cur], im = s.querySelector('.imageContainer img'), a = s.querySelector('.cardResult a[href]');
      q('.im img').src = im ? (im.currentSrc || im.src) : ''; q('.im img').alt = tx(s.querySelector('.planHead .name'));
      q('.nm b').textContent = tx(s.querySelector('.planHead .name')); q('.nm span').textContent = tx(s.querySelector('.planHead .profit'));
      var rws = q('.rws'); rws.textContent = '';
      [].forEach.call(s.querySelectorAll('.planCharItem'), function (it) {
        var r = el('div', 'rw' + (it.querySelector('.accent') ? ' ac' : '')), ic = it.querySelector('i'), d = el('div');
        r.appendChild(el('i', ic ? ic.className : 'themeIcon')); d.appendChild(el('span', '', tx(it.querySelector('.caption')))); d.appendChild(el('b', '', tx(it.querySelector('.value')))); r.appendChild(d); rws.appendChild(r);
      });
      q('.amt label').textContent = tx(s.querySelector('.formItem .itemLabel'));
      var vs = tx(s.querySelector('.formNote .values')).split(/\s+-\s+/); lim = [num(vs[0]), num(vs[1])];
      var g = q('.go'); g.href = a ? a.getAttribute('href') : '/account/'; g.textContent = a ? tx(a) || L.inv : L.inv;
      inp.value = String(lim[0] || num(s.querySelector('input[type=number]').value) || ''); calc();
      [].forEach.call(q('.dots').children, function (d, k) { d.classList.toggle('on', k === cur); });
      var sl = q('.sl'); sl.classList.remove('fx'); void sl.offsetWidth; sl.classList.add('fx');
    };
    q('.ar.l').addEventListener('click', function () { show(cur - 1); }); q('.ar.r').addEventListener('click', function () { show(cur + 1); });
    inp.addEventListener('input', function () { inp.value = inp.value.replace(/[^\d.,]/g, ''); calc(); });
    var x0 = null; w.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    w.addEventListener('touchend', function (e) { if (x0 == null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 50 && !(e.target && e.target.tagName === 'INPUT')) show(cur + (dx < 0 ? 1 : -1)); });
    sw.parentNode.insertBefore(w, sw); sw.classList.add('phx-psH');
    show(0); setTimeout(function () { show(cur); }, 1800);
  };
  go(); setTimeout(go, 1200);
})();

/* «Партнёрам»: the level grid shows only the levels the chosen rank opens; the locked ones fold into one line */
(function () {
  'use strict';
  var RU = /^ru/i.test(document.documentElement.lang || '');
  var pl = function (n) { var a = n % 10, b = n % 100; return a === 1 && b !== 11 ? 'уровень' : (a >= 2 && a <= 4 && (b < 12 || b > 14) ? 'уровня' : 'уровней'); };
  var go = function () {
    [].forEach.call(document.querySelectorAll('.levelList'), function (l) {
      if (l.__phxLk || l.closest('.cabContent')) return;
      var lk = [].filter.call(l.children, function (c) { return c.classList.contains('levelCard') && c.querySelector('.lock'); });
      if (!lk.length) return; l.__phxLk = 1;
      lk.forEach(function (c) { c.classList.add('phx-lkH'); });
      var n = document.createElement('div'); n.className = 'phx-lkN';
      n.textContent = RU ? 'Ещё ' + lk.length + ' ' + pl(lk.length) + ' открываются на следующих рангах' : lk.length + ' more levels open on the next ranks';
      l.appendChild(n);
    });
  };
  go(); setTimeout(go, 1500);
})();

/* «О нас», company card: the director's date of birth is not shown (personal data) */
(function () {
  var go = function () { [].forEach.call(document.querySelectorAll('.textItem .textValue'), function (p) { if (/^\s*\d{2}\.\d{2}\.\d{4}\s*$/.test(p.textContent)) p.style.display = 'none'; }); };
  go(); setTimeout(go, 1500);
})();

/* header on computers: if the menu words (any language) do not fit, step down — icons aside, tighter, smaller, then scale — so nothing overlaps */
(function () {
  var H = document.querySelector('.siteHeader'); if (!H) return;
  var R = document.documentElement, ST = ['phx-mt1', 'phx-mt2', 'phx-mt3'];
  var fit = function () {
    var ml = H.querySelector('.menuList'), mc = H.querySelector('.menuContainer'); if (!ml || !mc) return;
    ST.forEach(function (c) { R.classList.remove(c); }); ml.style.zoom = '';
    if (innerWidth < 992) return;
    for (var i = 0; i < ST.length && ml.scrollWidth > mc.clientWidth + 1; i++) R.classList.add(ST[i]);
    if (ml.scrollWidth > mc.clientWidth + 1) ml.style.zoom = Math.max(.7, (mc.clientWidth - 2) / ml.scrollWidth).toFixed(3);
  };
  var t; window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(fit, 120); });
  fit(); setTimeout(fit, 600); setTimeout(fit, 2000);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
})();

/* no grey «graffiti» glyph layers on any page: they lay over the pictures like a grey pixel fog; picture cells lose their grey frame */
(function () {
  var go = function () {
    [].forEach.call(document.querySelectorAll('.pageWrapper section, .pageWrapper section div, .pageWrapper > div, footer, footer div'), function (e) {
      var b = getComputedStyle(e).backgroundImage;
      if (b && b.indexOf('graffiti') > -1) {
        var keep = b.split(/,(?=\s*(?:url|linear|radial))/).filter(function (x) { return x.indexOf('graffiti') < 0; }).join(',');
        e.style.setProperty('background-image', keep || 'none', 'important');
      }
      if (e.classList.contains('layoutItem') && (e.querySelector(':scope > .sectionBack') || /url\(/.test(b || ''))) e.classList.add('phx-hasimg');
    });
    [].forEach.call(document.querySelectorAll('img[src*="graffiti"]'), function (i) { i.style.display = 'none'; });
  };
  go(); setTimeout(go, 1500); setTimeout(go, 4000);
})();
