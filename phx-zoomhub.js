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
  var T = RU ? {
    nav: 'Zoom', title: 'PHOINEXES ZOOM', sub: 'Встречи, прямые трансляции и записи', next: 'Ближайшая встреча', live: 'СЕЙЧАС В ЭФИРЕ',
    starts: 'Начало через', yours: 'Ваше время', join: 'Войти в Zoom', web: 'Войти через браузер — без приложения', id: 'ID встречи',
    copy: 'Копировать', copied: 'Скопировано ✓', none: 'Новая встреча скоро — следите за анонсами в канале компании.',
    zones: 'Время встречи по странам', rec: 'Записи встреч', recNone: 'Записи прошлых встреч появятся здесь.', how: 'Как подключиться',
    h1: 'Нажмите «Войти в Zoom» — откроется приложение Zoom (если его нет, Zoom предложит установить).',
    h2: 'Нет приложения или не хотите ставить — «Войти через браузер», введите имя и нажмите «Войти».',
    h3: 'В имени укажите свой логин PHOINEXES — так вас узнают на встрече.',
    h4: 'Микрофон держите выключенным, вопросы пишите в чат встречи.',
    ch: 'Канал компании', gr: 'Группа компании', close: 'Закрыть', ended: 'Встреча прошла', watch: 'Смотреть', d: 'д', lt: 'Прямая трансляция'
  } : {
    nav: 'Zoom', title: 'PHOINEXES ZOOM', sub: 'Meetings, live streams and recordings', next: 'Next meeting', live: 'LIVE NOW',
    starts: 'Starts in', yours: 'Your time', join: 'Join Zoom', web: 'Join from browser — no app', id: 'Meeting ID',
    copy: 'Copy', copied: 'Copied ✓', none: 'A new meeting is coming soon — follow the announcements in the company channel.',
    zones: 'Meeting time by country', rec: 'Meeting recordings', recNone: 'Recordings of past meetings will appear here.', how: 'How to join',
    h1: 'Press «Join Zoom» — the Zoom app opens (if you do not have it, Zoom offers to install it).',
    h2: 'No app or do not want to install it — «Join from browser», type your name and press «Join».',
    h3: 'Put your PHOINEXES login in your name — so people know who you are.',
    h4: 'Keep your microphone off and write questions in the meeting chat.',
    ch: 'Company channel', gr: 'Company group', close: 'Close', ended: 'The meeting is over', watch: 'Watch', d: 'd', lt: 'Live stream'
  };
  /* time by country: [flag, country RU, country EN, IANA zone] */
  var Z = [
    ['🇲🇽', 'Мексика', 'Mexico City', 'America/Mexico_City', 'mx'], ['🇺🇸', 'Нью-Йорк', 'New York', 'America/New_York', 'us'], ['🇨🇦', 'Торонто', 'Toronto', 'America/Toronto', 'ca'],
    ['🇬🇭', 'Гана', 'Ghana', 'Africa/Accra', 'gh'], ['🇬🇧', 'Великобритания', 'United Kingdom', 'Europe/London', 'gb'], ['🇳🇬', 'Нигерия', 'Nigeria', 'Africa/Lagos', 'ng'],
    ['🇨🇲', 'Камерун', 'Cameroon', 'Africa/Douala', 'cm'], ['🇩🇪', 'Германия', 'Germany', 'Europe/Berlin', 'de'], ['🇺🇦', 'Украина', 'Ukraine', 'Europe/Kyiv', 'ua'],
    ['🇿🇼', 'Зимбабве', 'Zimbabwe', 'Africa/Harare', 'zw'], ['🇿🇦', 'ЮАР', 'South Africa', 'Africa/Johannesburg', 'za'], ['🇧🇼', 'Ботсвана', 'Botswana', 'Africa/Gaborone', 'bw'],
    ['🇿🇲', 'Замбия', 'Zambia', 'Africa/Lusaka', 'zm'], ['🇱🇸', 'Лесото', 'Lesotho', 'Africa/Maseru', 'ls'], ['🇷🇺', 'Москва', 'Moscow', 'Europe/Moscow', 'ru'],
    ['🇰🇪', 'Кения', 'Kenya', 'Africa/Nairobi', 'ke'], ['🇺🇬', 'Уганда', 'Uganda', 'Africa/Kampala', 'ug'], ['🇹🇲', 'Туркменистан', 'Turkmenistan', 'Asia/Ashgabat', 'tm'],
    ['🇮🇳', 'Индия', 'India', 'Asia/Kolkata', 'in'], ['🇹🇭', 'Таиланд', 'Thailand', 'Asia/Bangkok', 'th'], ['🇵🇭', 'Филиппины', 'Philippines', 'Asia/Manila', 'ph']
  ];
  var LOC = RU ? 'ru-RU' : 'en-GB';
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var tm = function (ms, tz) { try { return new Date(ms).toLocaleTimeString(LOC, { hour: '2-digit', minute: '2-digit', timeZone: tz }); } catch (e) { return ''; } };
  var dayDiff = function (ms, tz) { try { var a = new Date(ms).toLocaleDateString('en-CA', { timeZone: tz }), b = new Date(ms).toLocaleDateString('en-CA', { timeZone: 'Europe/London' }); return a > b ? 1 : a < b ? -1 : 0; } catch (e) { return 0; } };
  var ytId = function (u) { var m = /(?:youtu\.be\/|v=|\/embed\/|\/live\/|\/shorts\/)([\w-]{11})/.exec(u || ''); return m ? m[1] : (/^[\w-]{11}$/.test(u || '') ? u : ''); };
  var CAM = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="12" height="12" rx="2.5"/><path d="M15 10.5l5-3v9l-5-3z"/></svg>';
  var TG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21.4 3.6 2.9 10.8c-1.3.5-1.2 1.3-.2 1.6l4.7 1.5 1.8 5.6c.2.6.4.8.9.8.4 0 .6-.2.9-.4l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8l3.1-14.6c.3-1.3-.5-1.9-1.4-1.2zM8.4 13.6l9.2-5.8c.4-.3.8-.1.5.2l-7.6 6.9-.3 3.3-1.8-4.6z"/></svg>';
  var GLB = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"/></svg>';

  var css = '' +
  '.phx-zhl{position:relative}.phx-zhl .phx-zdot{position:absolute;top:2px;right:-8px;width:8px;height:8px;border-radius:50%;background:#ff7a2e;box-shadow:0 0 8px rgba(255,122,46,.9);display:none}' +
  '.phx-zhl .phx-zdot.on{display:block}.phx-zhl .phx-zdot.lv{background:#ff3b3b;box-shadow:0 0 10px rgba(255,59,59,.95);animation:phxZhP 1.2s ease-in-out infinite}' +
  '#phx-zh{position:fixed;inset:0;z-index:2147483600;display:flex;justify-content:center;overflow-y:auto;padding:24px 14px;box-sizing:border-box;background:radial-gradient(ellipse at 50% 0%,rgba(80,26,0,.55),rgba(0,0,0,.94) 60%);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);font-family:Arial,sans-serif;color:#e8e8ee;animation:phxZhF .3s ease both}' +
  '#phx-zh *{box-sizing:border-box}html.phx-zh-on{overflow:hidden!important}html.phx-zh-on jdiv{visibility:hidden!important}' +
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
  '#phx-zh .cd{display:inline-flex;flex-direction:column;gap:6px;margin-bottom:16px}#phx-zh .cd .l{font:700 11px/1 Arial,sans-serif;letter-spacing:1.5px;text-transform:uppercase;color:#ffb27a}' +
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
      DATA = j || { meetings: [], records: [] }; var w = wait; wait = []; w.forEach(function (f) { f(DATA); });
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
      if (ul.querySelector('.phx-zhl')) return;
      var c = ul.querySelector('a[href="/contacts/"]'); if (!c) return;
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
      if (c && c.querySelector('.phx-ni')) { var i = document.createElement('i'); i.className = 'phx-ni'; i.innerHTML = CAM; a.insertBefore(i, a.firstChild); if (c.className.trim() && a.className.indexOf(c.className.trim()) < 0) a.className = c.className.trim() + ' phx-zhl'; }
    });
  };
  var markDots = function () {
    load(function (d) {
      var p = pick(d), now = Date.now();
      dots.forEach(function (x) { x.className = 'phx-zdot' + (p ? (now >= p.s ? ' on lv' : (p.s - now < 864e5 ? ' on' : '')) : ''); });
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
    ov = document.createElement('div'); ov.id = 'phx-zh'; ov.className = 'phx-xl'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', T.title);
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
        '<div class="in"><h3>' + esc(m.title) + '</h3>' + ((RU && m.sub_ru) || m.sub ? '<p class="s">' + esc((RU && m.sub_ru) || m.sub) + '</p>' : '') + ((RU && m.about_ru) || m.about ? '<p class="ab">' + esc((RU && m.about_ru) || m.about) + '</p>' : '') +
        '<div class="tm"><span>' + T.yours + ': <b class="lt"></b></span><span>London: <b>' + tm(p.s, 'Europe/London') + '</b></span><span>New York: <b>' + tm(p.s, 'America/New_York') + '</b></span></div>' +
        '<div class="cd' + (isLive ? ' lv' : '') + '"><span class="l">' + (isLive ? '' : T.starts) + '</span><div class="dg"></div></div>' +
        '<div class="bt"><a class="j" href="' + esc(m.link) + '" target="_blank" rel="noopener">' + CAM + '<span>' + T.join + '</span></a>' +
        (m.web ? '<a class="b" href="' + esc(m.web) + '" target="_blank" rel="noopener">' + GLB + '<span>' + T.web + '</span></a>' : '') + '</div>' +
        (m.id ? '<div class="idl">' + T.id + ': <b>' + esc(m.id) + '</b><button type="button" data-c="' + esc(m.id.replace(/\s/g, '')) + '">' + T.copy + '</button></div>' : '') +
        '</div></div></div>';
      /* 2. time by country */
      var myTz = ''; try { myTz = Intl.DateTimeFormat().resolvedOptions().timeZone.replace('Europe/Kiev', 'Europe/Kyiv'); } catch (e) {}
      h += '<div class="card"><div class="ct">' + T.zones + '</div><div class="zn">' + Z.map(function (z) {
        var dd = dayDiff(p.s, z[3]);
        return '<div' + (z[3] === myTz ? ' class="me"' : '') + '><img class="f" src="https://flagcdn.com/w40/' + z[4] + '.png" alt="" width="22" height="16" loading="lazy"><span class="n">' + esc(RU ? z[1] : z[2]) + '</span><b>' + tm(p.s, z[3]) + '</b>' + (dd ? '<sup>' + (dd > 0 ? '+1' : '−1') + T.d + '</sup>' : '') + '</div>';
      }).join('') + '</div></div>';
    } else {
      h += '<div class="card"><div class="ct">' + T.next + '</div><div class="em">' + T.none + '</div></div>';
    }
    /* 3. recordings */
    var rec = (d.records || []).filter(function (r) { return ytId(r.yt); });
    h += '<div class="card"><div class="ct">' + T.rec + '</div>' + (rec.length ? '<div class="rc">' + rec.map(function (r) {
      var id = ytId(r.yt);
      return '<div class="v"><button type="button" class="th" data-yt="' + id + '" aria-label="' + esc(T.watch + ': ' + (r.title || '')) + '" style="background-image:url(https://i.ytimg.com/vi/' + id + '/hqdefault.jpg)"></button>' +
        '<div class="m"><b>' + esc(r.title || 'PHOINEXES Zoom') + '</b><span>' + esc(r.date || '') + '</span></div></div>';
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
      var t = Math.floor(ms / 1000), dd = Math.floor(t / 86400), hh = Math.floor(t / 3600) % 24;
      dg.innerHTML = (dd ? '<b>' + dd + '</b><small>' + T.d + '</small>' : '') + '<b>' + p2(hh) + '</b><i>:</i><b>' + p2(Math.floor(t / 60) % 60) + '</b><i>:</i><b>' + p2(t % 60) + '</b>';
    };
    clearInterval(tiv); tiv = setInterval(tick, 1000); tick();
  };

  var boot = function () {
    addNav(); fixIcons(); markDots(); setInterval(markDots, 60000); setTimeout(fixIcons, 1500); setTimeout(fixIcons, 4000);
    var dt = 0; new MutationObserver(function () { clearTimeout(dt); dt = setTimeout(function () { var n = dots.length; addNav(); fixIcons(); if (dots.length > n) markDots(); }, 400); }).observe(document.body, { childList: true, subtree: true });
    if (location.hash === '#zoom') setTimeout(open, 600);
    window.addEventListener('hashchange', function () { if (location.hash === '#zoom') open(); });
    window.phxZoomHubOpen = open;
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
