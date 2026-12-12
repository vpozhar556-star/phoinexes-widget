/* PHOINEXES — «Моя команда»: 3D constellation of the real structure (test build).
   Data: the site's own "My structure" modal (#modal-structure .structureList li[data-name]). Read-only: nothing is sent anywhere. */
(function () {
  if (window.__phxTeam3d) return; window.__phxTeam3d = true;
  /* «Моя команда», and the home page «Мой офис» (in place of the BTC chart; there the structure is read from /partner/) */
  var HOME = /^\/account\/?$/.test(location.pathname);
  if (location.pathname.indexOf('/partner/') !== 0 && !HOME) return;
  var main = function () {
  var modal = document.getElementById('modal-structure'), content = document.querySelector('.cabContent'), slot = HOME ? document.querySelector('.cabContent .chartInfo') : null;
  if (!modal || !content || (HOME && !slot)) return;

  var RU = /^ru/i.test(document.documentElement.lang || '');
  var T = RU ? {
    title: 'Созвездие вашей структуры', sub: function (n, a, l) { return n + ' партнёров · ' + a + ' активных · ' + l + ' ур.'; },
    search: 'Поиск по нику', only: 'Только активные', zin: 'Приблизить', zout: 'Отдалить', reset: 'Сбросить вид',
    lvl: 'Уровень', you: 'Вы · центр структуры', act: 'активен', inact: 'неактивен', dep: 'Депозит', tov: 'Оборот', bonus: 'Ваш бонус',
    reg: 'Регистрация', kids: 'Партнёров', up: 'Пригласил', team: 'Показать команду', hide: 'Скрыть команду', noteam: 'Команды пока нет',
    close: 'Скрыть карточку', hint: 'Тяните — вращать · колесо или два пальца — масштаб · нажмите на звезду', partners: 'партнёров', a1: 'Активный', a0: 'Неактивный', youL: 'Вы'
  } : {
    title: 'Your structure constellation', sub: function (n, a, l) { return n + ' partners · ' + a + ' active · ' + l + ' levels'; },
    search: 'Search by nickname', only: 'Active only', zin: 'Zoom in', zout: 'Zoom out', reset: 'Reset view',
    lvl: 'Level', you: 'You · structure core', act: 'active', inact: 'inactive', dep: 'Deposit', tov: 'Turnover', bonus: 'Your bonus',
    reg: 'Registered', kids: 'Partners', up: 'Invited by', team: 'Show team', hide: 'Hide team', noteam: 'No team yet',
    close: 'Hide card', hint: 'Drag to rotate · wheel or two fingers to zoom · tap a star', partners: 'partners', a1: 'Active', a0: 'Inactive', youL: 'You'
  };

  /* ---------- data ---------- */
  var meEl = document.querySelector('.cabLeftContent .welcomePanel .name') || document.querySelector('.welcomePanel .name');
  var me = ((meEl && meEl.textContent) || 'YOU').trim();
  var N = [{ id: '__root', name: me, lvl: 0, par: null, act: true, dep: 0, tov: 0, pr: 0, reg: '' }];
  var byName = {};
  [].forEach.call(modal.querySelectorAll('.structureList li[data-name]'), function (li) {
    var d = li.dataset, nm = d.name;
    if (!nm || byName[nm]) return;
    var n = { id: nm, name: nm, lvl: parseInt(String(d.careerSearchLevel || '').replace(/\D/g, ''), 10) || 1, up: d.upline || '',
      st: d.status || '', act: false, dep: +d.personal || 0, tov: +d.turnover || 0, pr: +d.profit || 0, reg: d.careerSearchDate || '' };
    byName[nm] = n; N.push(n);
  });
  if (N.length < 2) return;
  var root = N[0]; byName.__root = root;
  /* the status text is translated (Active / Активный / …): learn which value means "active" from the per-level active counters */
  (function () {
    var need = {}, tot = 0, has = false, vals = {};
    [].forEach.call(document.querySelectorAll('.structureLevelsList .level[data-level]'), function (l) {
      var k = parseInt(String(l.getAttribute('data-level')).replace(/\D/g, ''), 10), a = parseInt(l.getAttribute('data-active'), 10);
      if (k && !isNaN(a)) { need[k] = a; tot += a; has = true; } });
    N.forEach(function (n) { if (n !== root) vals[n.st] = 1; });
    var best = null, bs = 1e9;
    Object.keys(vals).forEach(function (v) { var sc = 0;
      Object.keys(need).forEach(function (k) { var c = 0; N.forEach(function (n) { if (n !== root && n.lvl === +k && n.st === v) c++; }); sc += Math.abs(c - need[k]); });
      if (sc < bs) { bs = sc; best = v; } });
    var re = /^\s*(active|актив|activ|aktiv|attiv|ativ)/i;
    N.forEach(function (n) { if (n === root) return;
      n.act = has ? (Object.keys(vals).length === 1 && tot === 0 ? false : n.st === best) : re.test(n.st); });
  })();
  N.forEach(function (n) { if (n === root) return; n.par = n.lvl === 1 || !byName[n.up] || byName[n.up] === n ? '__root' : n.up; });
  N.forEach(function (n) { n.kids = 0; n.hasAct = false; });
  N.forEach(function (n) { if (n.par) byName[n.par].kids++; });
  N.forEach(function (n) { if (n.act && n !== root) { var p = n; while (p) { p.hasAct = true; p = p.par ? byName[p.par] : null; } } });
  root.hasAct = true;
  var desc = function (n) { var c = 0; N.forEach(function (m) { var p = m.par; while (p) { if (p === n.id) { c++; break; } p = byName[p].par; } }); return c; };
  var bad = function (n) { var p = n.par; while (p && p !== '__root') { if (!byName[p].act) return true; p = byName[p].par; } return false; };
  var inTeam = function (n, team) { var p = n.id; while (p) { if (p === team) return true; p = byName[p].par; } return false; };
  var maxLvl = 0, actCount = 0; N.forEach(function (n) { if (n.lvl > maxLvl) maxLvl = n.lvl; if (n.act && n !== root) actCount++; });
  root.tov = (function () { var e = document.querySelectorAll('.rankInfo .cabIconItem .cabValue'); var v = e.length ? e[e.length - 1].textContent : ''; return parseFloat(String(v).replace(/[^0-9.]/g, '')) || 0; })();

  /* ---------- 3D layout ---------- */
  var seed = 7, rnd = function () { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  var norm = function (v) { var l = Math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
  root.p = [-170, 0, 0];
  var l1raw = N.filter(function (n) { return n.lvl === 1 || n.par === '__root'; }), l1 = new Array(l1raw.length);
  var hot = l1raw.filter(function (n) { return n.hasAct; }), cold = l1raw.filter(function (n) { return !n.hasAct; });
  hot.forEach(function (n, k) { var i = Math.min(l1.length - 1, Math.floor((k + .5) * l1.length / hot.length)); while (l1[i]) i = (i + 1) % l1.length; l1[i] = n; });
  cold.forEach(function (n) { var i = 0; while (l1[i]) i++; l1[i] = n; });
  l1.forEach(function (n, i) {
    var y = 1 - 2 * (i + .5) / l1.length, r = Math.sqrt(1 - y * y), th = i * 2.39996 + .5;
    var d = norm([.35 + .75 * Math.abs(Math.cos(th)) * r, y * .9, Math.sin(th) * r]);
    var R = n.hasAct ? 175 : 205 + rnd() * 40;
    n.p = [root.p[0] + d[0] * R, d[1] * R, d[2] * R];
  });
  var placed = {}; l1.forEach(function (n) { placed[n.id] = 1; }); placed.__root = 1;
  for (var guard = 0; guard < 20; guard++) {
    N.forEach(function (n) {
      if (placed[n.id] || !placed[n.par]) return;
      var p = byName[n.par].p, g = norm([p[0] - root.p[0], p[1] - root.p[1], p[2] - root.p[2]]);
      n.p = [p[0] + g[0] * 85 + (rnd() - .5) * 60, p[1] + g[1] * 85 + (rnd() - .5) * 60, p[2] + g[2] * 85 + (rnd() - .5) * 60];
      placed[n.id] = 1;
    });
  }
  N.forEach(function (n) { if (!n.p) n.p = [0, 0, 0]; });
  /* big structures: only the most important stars become buttons (with labels); the rest is light "dust" drawn on the canvas */
  var CAP = +(/[?&]phxcap=(\d+)/.exec(location.search) || [])[1] || (window.innerWidth < 700 ? 90 : 180), BIG = N.length - 1 > CAP, keep = { __root: 1 }, kept = 1;
  var addChain = function (n) { while (n && !keep[n.id]) { keep[n.id] = 1; kept++; n = n.par ? byName[n.par] : null; } };
  if (BIG) {
    var score = function (n) { return (n.act ? 1e12 : 0) + (n.hasAct ? 1e10 : 0) + n.dep * 100 + n.kids; };
    l1.slice().sort(function (a, b) { return score(b) - score(a); }).slice(0, Math.round(CAP * .3)).forEach(addChain);
    var rest = N.filter(function (n) { return !keep[n.id]; }).sort(function (a, b) { return score(b) - score(a); });
    for (var ri = 0; ri < rest.length && kept < CAP; ri++) addChain(rest[ri]);
  } else N.forEach(function (n) { keep[n.id] = 1; });
  var dustA = [], dustI = [];
  if (BIG) { var dmax = window.innerWidth < 700 ? 500 : 1400, dl = N.filter(function (n) { return !keep[n.id]; }), dstep = Math.max(1, dl.length / dmax);
    for (var di = 0; di < dl.length; di += dstep) { var dn = dl[Math.floor(di)]; (dn.act ? dustA : dustI).push(dn); } }
  /* 2D map (default): a flat radial tree that does not rotate — drag moves it, wheel / buttons zoom; 3D is one click away */
  /* everyone starts in 2D; 3D is one tap away on computers and phones alike */
  var MOB = false; try { MOB = matchMedia('(max-width:1024px), (pointer:coarse)').matches; } catch (e) {}
  var flat = true;
  (function () {
    var hj = function (s, k) { var x = 0; for (var i = 0; i < s.length; i++) x = (x * 31 + s.charCodeAt(i)) % 100003; var v = Math.sin(x * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); };
    var dep = { __root: 0 }, dOf = function (n) { if (dep[n.id] != null) return dep[n.id]; var c = [], p = n; while (p && dep[p.id] == null) { c.push(p); p = p.par ? byName[p.par] : null; } var b = p ? dep[p.id] : 0; for (var i = c.length - 1; i >= 0; i--) dep[c[i].id] = ++b; return dep[n.id]; };
    var ch = {}; N.forEach(function (n) { if (n !== root && keep[n.id]) (ch[n.par] = ch[n.par] || []).push(n); });
    var lc = {}, cnt = function (n) { var c = ch[n.id], t = 0; if (c) c.forEach(function (m) { t += cnt(m); }); return (lc[n.id] = Math.max(1, t)); };
    cnt(root);
    var rad = function (d) { return d ? 110 + (d - 1) * 72 : 0; };
    var walk = function (n, a0, a1) {
      n.a0 = a0; n.a1 = a1; var a = (a0 + a1) / 2, r = rad(dOf(n));
      n.p2 = n === root ? root.p.slice() : [root.p[0] + r * Math.cos(a), r * Math.sin(a), 0];
      var c = ch[n.id]; if (!c) return;
      c.sort(function (x, y) { return (y.hasAct - x.hasAct) || (y.dep - x.dep); });
      var t = a0; c.forEach(function (m) { var w = (a1 - a0) * lc[m.id] / lc[n.id]; walk(m, t, t + w); t += w; });
    };
    walk(root, -Math.PI * .78, Math.PI * .78);
    N.forEach(function (n) {
      n.p3 = n.p; if (n.p2) return;
      var a = n; while (a && !a.p2) a = a.par ? byName[a.par] : null; a = a || root;
      var ang = a === root ? (hj(n.id, 4) - .5) * Math.PI * 1.5 : a.a0 + hj(n.id, 4) * (a.a1 - a.a0), r = rad(dOf(n)) + (hj(n.id, 5) - .5) * 30;
      n.p2 = [root.p[0] + r * Math.cos(ang), r * Math.sin(ang), 0];
    });
  })();
  var setDim = function () { N.forEach(function (n) { n.p = flat ? n.p2 : n.p3; }); };
  setDim();
  var CHIP = [root.p[0] - 165, 0, 0], SRV = [CHIP[0] - 150, 0, 0], devRows = null;
  /* visitor's country for the "server" node: from the device time zone, else from the browser language (nothing is sent anywhere) */
  var CC = (function () {
    var tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
    var M = { 'Europe/Kiev': 'UA', 'Europe/Kyiv': 'UA', 'Europe/Uzhgorod': 'UA', 'Europe/Zaporozhye': 'UA', 'Europe/Moscow': 'RU', 'Europe/Samara': 'RU', 'Asia/Yekaterinburg': 'RU', 'Asia/Novosibirsk': 'RU', 'Asia/Krasnoyarsk': 'RU', 'Asia/Irkutsk': 'RU', 'Asia/Vladivostok': 'RU', 'Europe/Kaliningrad': 'RU',
      'Europe/Minsk': 'BY', 'Europe/Warsaw': 'PL', 'Europe/Berlin': 'DE', 'Europe/Vienna': 'AT', 'Europe/Zurich': 'CH', 'Europe/Paris': 'FR', 'Europe/Madrid': 'ES', 'Europe/Rome': 'IT', 'Europe/Lisbon': 'PT', 'Europe/London': 'GB', 'Europe/Dublin': 'IE', 'Europe/Amsterdam': 'NL', 'Europe/Brussels': 'BE', 'Europe/Prague': 'CZ', 'Europe/Bratislava': 'SK', 'Europe/Budapest': 'HU', 'Europe/Bucharest': 'RO', 'Europe/Sofia': 'BG', 'Europe/Belgrade': 'RS', 'Europe/Zagreb': 'HR', 'Europe/Athens': 'GR', 'Europe/Istanbul': 'TR', 'Europe/Chisinau': 'MD', 'Europe/Riga': 'LV', 'Europe/Vilnius': 'LT', 'Europe/Tallinn': 'EE', 'Europe/Helsinki': 'FI', 'Europe/Stockholm': 'SE', 'Europe/Oslo': 'NO', 'Europe/Copenhagen': 'DK',
      'Asia/Tbilisi': 'GE', 'Asia/Yerevan': 'AM', 'Asia/Baku': 'AZ', 'Asia/Almaty': 'KZ', 'Asia/Tashkent': 'UZ', 'Asia/Bishkek': 'KG', 'Asia/Dubai': 'AE', 'Asia/Riyadh': 'SA', 'Asia/Qatar': 'QA', 'Asia/Tehran': 'IR', 'Asia/Jerusalem': 'IL', 'Asia/Kolkata': 'IN', 'Asia/Calcutta': 'IN', 'Asia/Karachi': 'PK', 'Asia/Dhaka': 'BD', 'Asia/Bangkok': 'TH', 'Asia/Ho_Chi_Minh': 'VN', 'Asia/Saigon': 'VN', 'Asia/Jakarta': 'ID', 'Asia/Kuala_Lumpur': 'MY', 'Asia/Singapore': 'SG', 'Asia/Manila': 'PH', 'Asia/Shanghai': 'CN', 'Asia/Hong_Kong': 'HK', 'Asia/Tokyo': 'JP', 'Asia/Seoul': 'KR',
      'Africa/Lagos': 'NG', 'Africa/Accra': 'GH', 'Africa/Nairobi': 'KE', 'Africa/Johannesburg': 'ZA', 'Africa/Cairo': 'EG', 'Africa/Casablanca': 'MA', 'Africa/Addis_Ababa': 'ET', 'Africa/Kampala': 'UG', 'Africa/Dar_es_Salaam': 'TZ', 'Africa/Abidjan': 'CI', 'Africa/Douala': 'CM', 'Africa/Lome': 'TG',
      'America/New_York': 'US', 'America/Chicago': 'US', 'America/Denver': 'US', 'America/Los_Angeles': 'US', 'America/Phoenix': 'US', 'America/Toronto': 'CA', 'America/Vancouver': 'CA', 'America/Mexico_City': 'MX', 'America/Bogota': 'CO', 'America/Lima': 'PE', 'America/Santiago': 'CL', 'America/Argentina/Buenos_Aires': 'AR', 'America/Sao_Paulo': 'BR', 'Australia/Sydney': 'AU', 'Australia/Melbourne': 'AU', 'Australia/Perth': 'AU', 'Australia/Brisbane': 'AU', 'Pacific/Auckland': 'NZ' };
    if (M[tz]) return M[tz];
    var m = /-([A-Z]{2})$/.exec(navigator.language || ''); return m ? m[1] : (tz.split('/').pop() || '').replace(/_/g, ' ').slice(0, 10).toUpperCase() || 'NET';
  })();

  /* ---------- styles ---------- */
  var css = '' +
  '.cabContent .phx-cs{position:relative;padding:16px!important;display:flex;flex-direction:column;gap:12px;flex:0 0 100%!important;width:100%!important;max-width:100%!important;box-sizing:border-box}' +
  '.phx-cs .csH{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px}' +
  '.phx-cs .csT{display:flex;flex-direction:column;gap:9px}.phx-cs .csT b{display:flex;align-items:center;gap:10px;font-size:20px;line-height:1.1;letter-spacing:.02em;color:#fff;text-shadow:0 0 18px rgba(253,75,3,.25)}' +
  '.phx-cs .csT b::before{content:"";flex:none;width:8px;height:8px;border-radius:50%;background:#fd4b03;box-shadow:0 0 10px #fd4b03,0 0 22px rgba(253,75,3,.6)}' +
  '.phx-cs .csT span{display:flex;flex-wrap:wrap;gap:6px}.phx-cs .csT span i{font:600 11px/1 Arial,sans-serif;font-style:normal;padding:6px 11px;border-radius:999px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);color:#d4d4da}' +
  '.phx-cs .csT span i.a{color:#34d399;border-color:rgba(52,211,153,.35);background:rgba(52,211,153,.08)}.phx-cs .csT span i.l{color:#ffb07a;border-color:rgba(253,75,3,.35);background:rgba(253,75,3,.08)}' +
  '.phx-cs .csTools{display:flex;flex-wrap:wrap;align-items:center;gap:8px}' +
  '.phx-cs .csTools input[type=text]{height:40px;box-sizing:border-box;padding:0 12px;border-radius:10px;border:1px solid #2a2a30;background:#141418;color:#fff;font:14px Arial,sans-serif;width:150px;outline:none}' +
  '.phx-cs .csChk{display:flex;align-items:center;gap:8px;height:40px;padding:0 12px;border-radius:10px;border:1px solid #2a2a30;background:#141418;color:#d8d8de;font:13px Arial,sans-serif;cursor:pointer}' +
  '.phx-cs .csChk input{accent-color:#fd4b03;width:16px;height:16px}' +
  '.phx-cs .csB{width:40px;height:40px;border-radius:10px;border:1px solid #2a2a30;background:#141418;color:#fff;font:600 18px/1 Arial,sans-serif;cursor:pointer}' +
  '.phx-cs .csB:hover,.phx-cs .csChk:hover{border-color:rgba(253,75,3,.6)}' +
  '.phx-cs .csV{position:relative;isolation:isolate;z-index:0;height:540px;border-radius:16px;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;cursor:grab;' +
    'background:radial-gradient(60% 70% at 25% 50%,rgba(253,75,3,.16),transparent 60%),radial-gradient(50% 60% at 82% 40%,rgba(120,60,255,.10),transparent 60%),#050507}' +
  '.phx-cs .csV.drag{cursor:grabbing}' +
  '.phx-cs canvas{position:absolute;inset:0;width:100%;height:100%}' +
  '.phx-cs .csN{position:absolute;left:0;top:0;width:30px;height:30px;margin:-15px 0 0 -15px;padding:0;border:0;background:transparent;cursor:pointer;display:flex;align-items:center;justify-content:center;will-change:transform}' +
  '.phx-cs .csN i{display:block;border-radius:50%;flex:none}' +
  '.phx-cs .csN .lb{position:absolute;left:100%;top:50%;transform:translateY(-50%);margin-left:2px;white-space:nowrap;text-align:left;font:600 11px/1.25 Arial,sans-serif;color:#b9b9c4;text-shadow:0 1px 3px #000;pointer-events:none;display:none}' +
  '.phx-cs .csN .lb small{display:block;font-weight:500;font-size:10px}' +
  '.phx-cs .csN.sh .lb,.phx-cs .csN:hover .lb{display:block}' +
  '.phx-cs .csN.lf .lb{left:auto;right:100%;margin:0 2px 0 0;text-align:right}.phx-cs .csN.sh:not(.sel) .lb{padding:2px 7px;border-radius:7px;background:rgba(6,6,10,.74);border:1px solid rgba(255,255,255,.07);box-shadow:0 4px 12px rgba(0,0,0,.45)}.phx-cs .csN:hover{z-index:2000!important}' +
  '.phx-cs .csN.sel i{background:radial-gradient(circle at 35% 32%,#e0f2fe 0,#7dd3fc 28%,#0ea5e9 62%,#0369a1 100%)!important;box-shadow:0 0 0 3px rgba(186,230,253,.95),0 0 22px rgba(56,189,248,.95),0 0 46px rgba(56,189,248,.45)!important}' +
  '.phx-cs .csV.csFoc .csBub,.phx-cs .csV.csFoc .csFeed,.phx-cs .csV.csFoc .csLogo,.phx-cs .csV.csFoc .csSrv,.phx-cs .csV.csFoc .csChip{opacity:.15!important;transition:opacity .3s}.phx-cs .csN.sel{z-index:100000!important}.phx-cs .csN.sel i{transform:scale(1.7);transition:transform .3s}' +
  '.phx-cs .csN.sel .lb{display:block!important;margin-left:14px;padding:6px 10px;border-radius:10px;background:rgba(6,10,16,.98);border:1px solid rgba(56,189,248,.75);box-shadow:0 8px 24px rgba(0,0,0,.6);color:#fff;font-size:12px;text-shadow:none}' +
  '.phx-cs .csN.rt{width:70px;height:70px;margin:-35px 0 0 -35px}' +
  '.phx-cs .csN.rt i{width:64px;height:64px;background:radial-gradient(circle,#fff 0,#ffb07a 25%,#fd4b03 55%,#5a1400);box-shadow:0 0 46px rgba(253,90,10,.9),0 0 100px rgba(253,75,3,.4);display:flex;align-items:center;justify-content:center;font:800 12px Arial,sans-serif;color:#2a0a00;overflow:hidden}' +
  '.phx-cs .csN.rt.nl .lb{display:none!important}' +
  '.phx-cs .csN.rt .lb{display:block;left:50%;top:100%;transform:translateX(-50%);margin:10px 0 0;font-weight:500;color:#c9c9d1}' +
  '.phx-cs .csChip{position:absolute;left:0;top:0;width:120px;height:150px;margin:-60px 0 0 -60px;pointer-events:none;display:flex;flex-direction:column;align-items:center;will-change:transform}' +
  '.phx-cs .csChip .pn{position:relative;width:120px;height:120px}' +
  '.phx-cs .csChip .pn s{position:absolute;filter:drop-shadow(0 0 3px #2ee66b)}' +
  '.phx-cs .csChip .h{left:24px;right:24px;height:10px;background:repeating-linear-gradient(90deg,#2ee66b 0 4px,transparent 4px 9px)}' +
  '.phx-cs .csChip .v{top:24px;bottom:24px;width:10px;background:repeating-linear-gradient(180deg,#2ee66b 0 4px,transparent 4px 9px)}' +
  '.phx-cs .csChip .core{position:absolute;left:12px;top:12px;width:96px;height:96px;box-sizing:border-box;border:2.5px solid #2ee66b;border-radius:14px;background:linear-gradient(160deg,#0a2214,#04100a);box-shadow:0 0 18px rgba(46,230,107,.55),inset 0 0 18px rgba(46,230,107,.18);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;text-align:center;animation:phxChipG 2.4s ease-in-out infinite}' +
  '.phx-cs .csChip .core b{font:800 30px/1 Arial,sans-serif;color:#b9ffd0;text-shadow:0 0 10px #2ee66b}' +
  '.phx-cs .csChip .core em{font:700 8.5px/1.25 Arial,sans-serif;letter-spacing:.06em;color:#c9ffdb;font-style:normal}' +
  '.phx-cs .csChip .fl{position:absolute;inset:-30px;border-radius:50%;background:radial-gradient(circle,rgba(160,255,200,.75),rgba(46,230,107,.35) 40%,transparent 70%);opacity:0}' +
  '.phx-cs .csGep{position:absolute;left:0;top:0;width:90px;margin:-6px 0 0 -45px;display:flex;flex-direction:column;align-items:center;gap:4px;pointer-events:none;will-change:transform;font:700 9px/1 Arial,sans-serif;letter-spacing:.24em;color:rgba(160,160,172,.75)}' +
  '.phx-cs .csGep::before{content:"";width:0;height:22px;border-left:2px dashed rgba(150,150,165,.45);margin-bottom:2px}' +
  '.phx-cs .csGep .bx{width:40px;height:40px;display:grid;place-items:center;border:1.5px dashed rgba(150,150,165,.6);border-radius:10px;background:linear-gradient(160deg,#1a1a20,#0c0c10);box-shadow:inset 0 0 12px rgba(0,0,0,.6)}' +
  '.phx-cs .csGep svg{width:20px;height:20px;fill:none;stroke:#a0a0ac;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}' +
  '.phx-cs .csGep b{font-size:11px;letter-spacing:.3em;color:#c4c4ce}.phx-cs .csGep span{font-size:8px;letter-spacing:.08em;text-transform:uppercase;color:#7c7c88}' +
  '.phx-cs .csV.csFoc .csGep{opacity:.15}' +
  '.phx-cs .csChip>span{margin-top:4px;font:700 9px Arial,sans-serif;letter-spacing:.32em;color:rgba(46,230,107,.75)}' +
  '@keyframes phxChipG{0%,100%{box-shadow:0 0 18px rgba(46,230,107,.55),inset 0 0 18px rgba(46,230,107,.18)}50%{box-shadow:0 0 30px rgba(46,230,107,.85),inset 0 0 24px rgba(46,230,107,.3)}}' +
  '.phx-cs .csCard{position:absolute;right:14px;top:14px;width:232px;z-index:3001;padding:14px;border-radius:14px;background:rgba(12,12,16,.9);border:1px solid rgba(253,75,3,.6);box-shadow:0 0 40px rgba(253,75,3,.22);display:none;flex-direction:column;gap:6px;font:12px/1.35 Arial,sans-serif;color:#e8e8ec;cursor:default}' +
  '.phx-cs .csCard.on{display:flex}' +
  '.phx-cs .csCard .k{font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:#fd4b03;padding-right:38px}' +
  '.phx-cs .csCard .nm{font-size:17px;font-weight:800;color:#fff;padding-right:34px;word-break:break-all}' +
  '.phx-cs .csCard .g{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;color:#9a9aa4}' +
  '.phx-cs .csCard .g div{padding:7px 8px;border-radius:9px;background:rgba(255,255,255,.05)}.phx-cs .csCard .g b{display:block;color:#fff;font-size:13px}' +
  '.phx-cs .csCard .x{position:absolute;right:8px;top:8px;width:32px;height:32px;border-radius:9px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.06);color:#fff;font:400 18px/1 Arial,sans-serif;cursor:pointer}' +
  '.phx-cs .csCard .tb{min-height:40px;border-radius:10px;border:0;background:#fd4b03;color:#fff;font:700 12.5px Arial,sans-serif;cursor:pointer}' +
  '.phx-cs .csCard .tb.off{background:transparent;border:1px solid #fd4b03}.phx-cs .csCard .tb[disabled]{opacity:.5;cursor:default}' +
  '.phx-cs .csLg{position:absolute;left:10px;bottom:10px;z-index:3000;display:flex;flex-wrap:wrap;gap:14px;padding:5px 10px;border-radius:9px;background:rgba(8,8,12,.78);font:11px Arial,sans-serif;color:#9a9aa4;pointer-events:none}' +
  '@media (max-width:700px){.phx-cs .csV{height:440px}.phx-cs .csCard{left:8px;right:8px;top:auto;bottom:8px;width:auto}.phx-cs .csLg{display:none}.phx-cs .csTools{width:100%}.phx-cs .csTools input[type=text]{flex:1 1 100%;width:auto;min-width:0}}' +
  '@media (prefers-reduced-motion:reduce){.phx-cs .csChip .core{animation:none}}' +
  '.phx-cs.off .csChip .pn,.phx-cs.off .csChip>span,.phx-cs.off .csSrv{filter:grayscale(1) brightness(.6);transition:filter .4s}.phx-cs.off .csChip .core{animation:none!important;box-shadow:none!important}.phx-cs.off .csChip .fl{display:none}' +
  '.phx-cs.off .csN.rt i{background:radial-gradient(circle,#e4e4e8 0,#8a8a94 35%,#45454d 65%,#1c1c20)!important;box-shadow:0 0 12px rgba(255,255,255,.12)!important;color:#111}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  /* ---------- markup ---------- */
  var sec = document.createElement('section');
  sec.className = 'cabPanel w-full phx-cs phx-xl'; sec.setAttribute('translate', 'no');
  sec.innerHTML = '<div class="csH"><div class="csT"><b></b><span></span></div><div class="csTools">' +
    '<input type="text" aria-label="" placeholder="">' +
    '<label class="csChk"><input type="checkbox" checked><span></span></label>' +
    '<button type="button" class="csB csDim" data-a="dim">3D</button><button type="button" class="csB" data-a="zout">−</button><button type="button" class="csB" data-a="zin">+</button><button type="button" class="csB" data-a="reset">⟲</button><button type="button" class="csB" data-a="fs">⛶</button></div></div>' +
    '<div class="csV"><canvas></canvas><div class="csChip" aria-hidden="true"><div class="pn"><div class="fl"></div><s class="h" style="top:2px"></s><s class="h" style="bottom:2px"></s><s class="v" style="left:2px"></s><s class="v" style="right:2px"></s>' +
    '<div class="core"><b>AI</b><em>PHOINEXES<br>PULSE</em></div></div><span>PHOINEXES</span></div>' +
    '<div class="csGep" aria-hidden="true"><div class="bx"><svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg></div><b>GEP</b><span></span></div>' +
    '<div class="csSrv"><div class="rk"><i></i><i></i><i></i></div><b>SERVER</b><span class="cc"></span><span class="pg">…</span><div class="sd"></div></div>' +
    '<div class="csCard" role="dialog"><button type="button" class="x">×</button><span class="k"></span><span class="nm"></span><span class="stt"></span><div class="g"></div><span class="upl" style="color:#9a9aa4"></span><button type="button" class="tb"></button></div>' +
    '<div class="csLg"><span><b style="color:#ff8a4c">●</b> ' + T.a1 + '</span><span><b style="color:#9a9aa4">●</b> ' + T.a0 + '</span><span><b style="color:#fd4b03">●</b> ' + T.youL + '</span><span><b style="color:#ff8a4c">✦</b> ' + (RU ? 'искры — депозиты партнёров работают в обороте вашей структуры (больше депозит — ярче)' : 'sparks — partner deposits working in your structure turnover (bigger deposit — brighter)') + '</span><span>' + T.hint + '</span></div></div>';
  var q = function (s) { return sec.querySelector(s); };
  q('.csT b').textContent = T.title; (function () { var sp = q('.csT span'), parts = T.sub(N.length - 1, actCount, maxLvl).split(' · '), cls = ['', 'a', 'l']; sp.textContent = ''; parts.forEach(function (t, i) { var c = document.createElement('i'); c.className = cls[i] || ''; c.textContent = t; sp.appendChild(c); }); })();
  q('input[type=text]').placeholder = T.search; q('input[type=text]').setAttribute('aria-label', T.search);
  q('.csChk span').textContent = T.only;
  q('[data-a=zout]').setAttribute('aria-label', T.zout); q('[data-a=zin]').setAttribute('aria-label', T.zin); q('[data-a=reset]').setAttribute('aria-label', T.reset);
  q('.csCard .x').setAttribute('aria-label', T.close);
  content.insertBefore(sec, content.firstChild);
  if (slot) { slot.parentNode.insertBefore(sec, slot); slot.style.setProperty('display', 'none', 'important'); sec.classList.add('phx-cshome'); }

  var view = q('.csV'), cv = q('canvas'), g = cv.getContext('2d'), chipEl = q('.csChip'), chipFl = q('.csChip .fl'), card = q('.csCard'), srvEl = q('.csSrv');
  srvEl.querySelector('.cc').textContent = CC;
  var gepEl = q('.csGep'); gepEl.querySelector('span').textContent = RU ? 'не подключён' : 'not connected'; gepEl.title = RU ? 'GEP — скоро' : 'GEP — coming soon';
  /* the account itself: no active deposit -> chip, server line and the "you" core go grey and stop glowing */
  var meOff = false;
  (function () {
    var setOff = function (v) { meOff = !!v; sec.classList.toggle('off', meOff); };
    try { var c0 = JSON.parse(sessionStorage.getItem('phxMeAct') || 'null'); if (c0 && c0.t > Date.now() - 3e5) { setOff(!c0.a); return; } } catch (e) {}
    fetch('/deposits/', { credentials: 'same-origin' }).then(function (r) { return r.ok ? r.text() : ''; }).then(function (h) {
      if (!h) return; var d = new DOMParser().parseFromString(h, 'text/html'); if (!d.querySelector('.cabContent')) return;
      var a0 = d.querySelector('.tabsList a'), pn = null; try { pn = a0 ? d.querySelector(a0.getAttribute('href')) : null; } catch (e) {}
      var a = (pn || d).querySelectorAll('.assetsCard').length;
      try { sessionStorage.setItem('phxMeAct', JSON.stringify({ t: Date.now(), a: a })); } catch (e) {}
      setOff(!a);
    }).catch(function () {});
  })();
  (function () { var st3 = document.createElement('style'); st3.textContent =
    '.phx-cs .csSrv{position:absolute;left:0;top:0;width:86px;margin:-34px 0 0 -43px;display:flex;flex-direction:column;align-items:center;gap:4px;pointer-events:none;will-change:transform;font:700 9px/1 Arial,sans-serif;letter-spacing:.24em;color:rgba(46,230,107,.8)}' +
    '.phx-cs .csSrv .rk{width:46px;display:flex;flex-direction:column;gap:3px;padding:4px;border:1.5px solid #2ee66b;border-radius:7px;background:linear-gradient(160deg,#0a2214,#04100a);box-shadow:0 0 14px rgba(46,230,107,.45)}' +
    '.phx-cs .csSrv .rk i{display:block;height:7px;border-radius:2px;background:rgba(46,230,107,.18);position:relative}' +
    '.phx-cs .csSrv .rk i::after{content:"";position:absolute;right:3px;top:2px;width:3px;height:3px;border-radius:50%;background:#2ee66b;box-shadow:0 0 5px #2ee66b;animation:phxLed 1.4s steps(2) infinite}' +
    '.phx-cs .csSrv .rk i:nth-child(2)::after{animation-delay:.45s}.phx-cs .csSrv .rk i:nth-child(3)::after{animation-delay:.9s}' +
    '.phx-cs .csSrv .cc{padding:2px 7px;border-radius:6px;background:rgba(46,230,107,.14);border:1px solid rgba(46,230,107,.45);color:#c9ffdb;letter-spacing:.1em;font-size:10px}' +
    '@keyframes phxLed{50%{opacity:.25}}@media (prefers-reduced-motion:reduce){.phx-cs .csSrv .rk i::after{animation:none}}';
    document.head.appendChild(st3); })();
  /* connection details for the server node: region (time zone), live ping to phoinexes.com, network type, online state — measured in this browser only */
  (function () {
    var L2 = RU ? { reg: 'Регион', tz: 'Часовой пояс', ping: 'Пинг до сервера', net: 'Сеть', sp: 'Скорость', st: 'Статус', on: 'онлайн', off: 'нет связи', q: ['отличная', 'хорошая', 'средняя', 'слабая'], ms: 'мс', mb: 'Мбит/с', hint: 'нажмите — подробнее', sig: 'Последняя точка сигнала', ld: 'Нагрузка (по отклику)', lv: ['низкая', 'средняя', 'высокая'], tt: 'Отклик сервера', pl: 'Загрузка страницы', s: 'с', jt: 'Джиттер', stb: 'Стабильность', pr: 'Протокол', sec: 'Шифрование', yes: 'TLS ✓' }
                  : { reg: 'Region', tz: 'Time zone', ping: 'Ping to server', net: 'Network', sp: 'Speed', st: 'Status', on: 'online', off: 'offline', q: ['excellent', 'good', 'fair', 'weak'], ms: 'ms', mb: 'Mbps', hint: 'tap for details', sig: 'Last signal point', ld: 'Load (by response)', lv: ['low', 'medium', 'high'], tt: 'Server response', pl: 'Page load', s: 's', jt: 'Jitter', stb: 'Stability', pr: 'Protocol', sec: 'Encryption', yes: 'TLS ✓' };
    var st4 = document.createElement('style'); st4.textContent =
      '.phx-cs .csSrv{pointer-events:auto!important;cursor:pointer}' +
      '.phx-cs .csSrv .pg{padding:2px 7px;border-radius:6px;font:700 10px/1.2 Arial,sans-serif;letter-spacing:.04em;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);color:#e8e8ec}' +
      '.phx-cs .csSrv .pg i{display:inline-block;width:6px;height:6px;border-radius:50%;margin-right:5px;vertical-align:0;box-shadow:0 0 6px currentColor;background:currentColor}' +
      '.phx-cs .csSrv.open{z-index:4000!important}.phx-cs .csSrv .sd{display:none;position:absolute;left:100%;top:50%;margin:0 0 0 12px;transform:translateY(-50%);min-width:190px;padding:10px 12px;border-radius:12px;background:rgba(8,14,11,.94);border:1px solid rgba(46,230,107,.45);box-shadow:0 10px 30px rgba(0,0,0,.5),0 0 18px rgba(46,230,107,.2);font:11px/1.5 Arial,sans-serif;letter-spacing:0;color:#cfd8d3;text-align:left;cursor:default}' +
      '.phx-cs .csSrv.open .sd{display:block}' +
      '.phx-cs .csSrv .sd div{display:flex;justify-content:space-between;gap:12px}.phx-cs .csSrv .sd b{color:#fff;letter-spacing:0;font-size:11px}' +
      '.phx-cs .csSrv .sd .ldb{display:block;height:6px;margin:3px 0 7px;border-radius:4px;background:rgba(255,255,255,.08);overflow:hidden}.phx-cs .csSrv .sd .ldb i{display:block;height:100%;border-radius:4px;background:linear-gradient(90deg,#34d399,#fbbf24,#ff5a4c);background-size:200px 100%;transition:width .8s}' +
      '.phx-cs .csSrv .sd hr{border:0;border-top:1px solid rgba(255,255,255,.08);margin:6px 0}';
    document.head.appendChild(st4);
    var pgEl = srvEl.querySelector('.pg'), sd = srvEl.querySelector('.sd'), last = null, tzn = '', samples = [], tries = 0, oks = 0;
    var nav = (performance.getEntriesByType && performance.getEntriesByType('navigation')[0]) || null;
    var ttfb = nav && nav.responseStart > 0 ? Math.round(nav.responseStart - nav.requestStart) : null;
    var proto = nav && nav.nextHopProtocol ? String(nav.nextHopProtocol).toUpperCase().replace('H2', 'HTTP/2').replace('H3', 'HTTP/3') : '';
    var plt = function () { return nav && nav.loadEventEnd > 0 ? (nav.loadEventEnd / 1000).toFixed(1) : null; };
    try { tzn = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
    srvEl.title = L2.hint;
    /* the same "signal" profile, shown in your own card when you tap your node (TAP) */
    devRows = function () {
      var ua = navigator.userAgent || '', cn = navigator.connection || {}, on = navigator.onLine !== false;
      var os = /Windows/.test(ua) ? 'Windows' : /Android/.test(ua) ? 'Android' : /iPhone|iPad|iPod/.test(ua) ? 'iOS' : /Mac OS X/.test(ua) ? 'macOS' : /Linux/.test(ua) ? 'Linux' : '—';
      var br = /YaBrowser/.test(ua) ? 'Yandex' : /Edg\//.test(ua) ? 'Edge' : /OPR\//.test(ua) ? 'Opera' : /Firefox\//.test(ua) ? 'Firefox' : /Chrome\//.test(ua) ? 'Chrome' : /Safari\//.test(ua) ? 'Safari' : '—';
      var o = -new Date().getTimezoneOffset(), city = (tzn.split('/').pop() || '').replace(/_/g, ' ');
      var utc = 'UTC' + (o >= 0 ? '+' : '-') + Math.floor(Math.abs(o) / 60) + (Math.abs(o) % 60 ? ':' + ('0' + Math.abs(o) % 60).slice(-2) : '');
      var r = [[L2.sig, (city ? city + ' · ' : '') + utc], [L2.reg, CC], [L2.ping, last == null ? '…' : last + ' ' + L2.ms]];
      if (cn.effectiveType) r.push([L2.net, String(cn.effectiveType).toUpperCase() + (cn.downlink ? ' · ≈ ' + cn.downlink + ' ' + L2.mb : '')]);
      r.push([RU ? 'Устройство' : 'Device', os + ' · ' + br]);
      r.push([RU ? 'Экран' : 'Screen', screen.width + '×' + screen.height]);
      r.push([L2.st, (on ? '● ' + L2.on : '● ' + L2.off)]);
      return r;
    };
    var qual = function (ms) { return ms == null ? -1 : ms < 80 ? 0 : ms < 200 ? 1 : ms < 400 ? 2 : 3; };
    var col = ['#34d399', '#a3e635', '#fbbf24', '#ff5a4c'];
    var paint = function () {
      var on = navigator.onLine !== false, k = on ? qual(last) : 3, c = col[k < 0 ? 0 : k];
      pgEl.innerHTML = '<i style="color:' + c + '"></i>' + (!on ? L2.off : last == null ? '…' : last + ' ' + L2.ms);
      var cn = navigator.connection || {}, rows = [[L2.reg, CC], [L2.sig, (function () { var o = -new Date().getTimezoneOffset(), h = Math.floor(Math.abs(o) / 60), m = Math.abs(o) % 60, city = (tzn.split('/').pop() || '').replace(/_/g, ' '); return (city ? city + ' · ' : '') + 'UTC' + (o >= 0 ? '+' : '-') + h + (m ? ':' + ('0' + m).slice(-2) : ''); })()], [L2.ping, last == null ? '…' : last + ' ' + L2.ms + (k >= 0 ? ' · ' + L2.q[k] : '')]];
      if (cn.effectiveType) rows.push([L2.net, String(cn.effectiveType).toUpperCase() + (cn.rtt ? ' · ' + cn.rtt + ' ' + L2.ms : '')]);
      if (cn.downlink) rows.push([L2.sp, '≈ ' + cn.downlink + ' ' + L2.mb]);
      rows.push([L2.st, '<span style="color:' + (on ? '#34d399' : '#ff5a4c') + '">● ' + (on ? L2.on : L2.off) + '</span>']);
      var jit = null; if (samples.length > 1) { var sum = 0; for (var i = 1; i < samples.length; i++) sum += Math.abs(samples[i] - samples[i - 1]); jit = Math.round(sum / (samples.length - 1)); }
      var rt = ttfb != null ? ttfb : last, lvl = rt == null ? -1 : rt < 300 ? 0 : rt < 800 ? 1 : 2, w = rt == null ? 0 : Math.min(100, Math.max(6, rt / 12));
      var rows2 = [];
      if (ttfb != null) rows2.push([L2.tt, ttfb + ' ' + L2.ms]);
      if (plt()) rows2.push([L2.pl, plt() + ' ' + L2.s]);
      if (jit != null) rows2.push([L2.jt, jit + ' ' + L2.ms]);
      if (tries) rows2.push([L2.stb, Math.round(oks / tries * 100) + '%']);
      if (proto) rows2.push([L2.pr, proto]);
      if (location.protocol === 'https:') rows2.push([L2.sec, L2.yes]);
      var row = function (r) { return '<div><span>' + r[0] + '</span><b>' + r[1] + '</b></div>'; };
      sd.innerHTML = rows.map(row).join('') + '<hr>' +
        (lvl >= 0 ? '<div><span>' + L2.ld + '</span><b style="color:' + ['#34d399', '#fbbf24', '#ff5a4c'][lvl] + '">' + L2.lv[lvl] + '</b></div><span class="ldb"><i style="width:' + w + '%;background-position:-' + (w * 1.5) + 'px 0"></i></span>' : '') +
        rows2.map(row).join('');
    };
    var ping = function () {
      if (document.hidden || navigator.onLine === false) { paint(); return; }
      var t = performance.now();
      fetch('/favicon.ico?phxping=' + Date.now(), { method: 'HEAD', cache: 'no-store', credentials: 'omit' })
        .then(function () { var ms = Math.round(performance.now() - t); tries++; oks++; samples.push(ms); if (samples.length > 8) samples.shift(); last = last == null ? ms : Math.round(last * .5 + ms * .5); paint(); })
        .catch(function () { tries++; paint(); });
    };
    srvEl.addEventListener('click', function (e) { e.stopPropagation(); srvEl.classList.toggle('open'); paint(); });
    window.addEventListener('online', paint); window.addEventListener('offline', paint);
    paint(); ping(); setTimeout(ping, 1500); setTimeout(ping, 3000); setTimeout(ping, 4500); setInterval(ping, 20000);
  })();
  /* PULSE chip: click -> lock + red "access error" (the AI core is closed for users) */
  (function () {
    var LK = RU ? { e: 'ОШИБКА ВХОДА', d: 'доступ закрыт' } : { e: 'ACCESS DENIED', d: 'restricted area' };
    var st5 = document.createElement('style'); st5.textContent =
      '.phx-cs .csChip{pointer-events:auto!important;cursor:pointer}' +
      '.phx-cs .csChip .lk{position:absolute;left:12px;top:12px;width:96px;height:96px;border-radius:14px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;background:rgba(40,4,4,.88);border:2.5px solid #ff3b3b;box-shadow:0 0 26px rgba(255,59,59,.7),inset 0 0 18px rgba(255,59,59,.3);opacity:0;pointer-events:none;transition:opacity .2s}' +
      '.phx-cs .csChip .lk svg{width:30px;height:30px;filter:drop-shadow(0 0 6px #ff3b3b)}' +
      '.phx-cs .csChip .lk b{font:800 9px/1.1 Arial,sans-serif;letter-spacing:.08em;color:#ff5a5a;text-align:center;text-shadow:0 0 8px rgba(255,59,59,.8)}' +
      '.phx-cs .csChip .lk em{font:600 7.5px/1 Arial,sans-serif;font-style:normal;letter-spacing:.06em;color:#ffb3b3}' +
      '.phx-cs .csChip.locked .lk{opacity:1}.phx-cs .csChip.locked .pn{animation:phxShake .45s ease-in-out 2}' +
      '.phx-cs .csChip.locked>span{color:#ff5a5a!important;text-shadow:0 0 8px rgba(255,59,59,.8)}' +
      '.phx-cs .csChip.locked .pn s{background-color:transparent;filter:drop-shadow(0 0 3px #ff3b3b) hue-rotate(-120deg) saturate(2)}' +
      '@keyframes phxShake{0%,100%{transform:translateX(0)}20%{transform:translateX(-4px)}40%{transform:translateX(4px)}60%{transform:translateX(-3px)}80%{transform:translateX(3px)}}' +
      '@media (prefers-reduced-motion:reduce){.phx-cs .csChip.locked .pn{animation:none}}';
    document.head.appendChild(st5);
    var lk = document.createElement('div'); lk.className = 'lk';
    lk.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="#ff5a5a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/><circle cx="12" cy="16" r="1.3" fill="#ff5a5a"/></svg><b>' + LK.e + '</b><em>' + LK.d + '</em>';
    chipEl.querySelector('.pn').appendChild(lk);
    var cap = chipEl.querySelector(':scope > span'), capTxt = cap ? cap.textContent : '', tmr = 0;
    chipEl.addEventListener('click', function (e) {
      e.stopPropagation(); if (moved > 6) return;
      chipEl.classList.remove('locked'); void chipEl.offsetWidth; chipEl.classList.add('locked');
      if (cap) cap.textContent = LK.e;
      clearTimeout(tmr); tmr = setTimeout(function () { chipEl.classList.remove('locked'); if (cap) cap.textContent = capTxt; }, 2600);
    });
  })();
  var E = [], mk = function (n) {
    if (n.el) return;
    var b = document.createElement('button'); b.type = 'button'; b.className = 'csN' + (n === root ? ' rt' : '');
    var size = n === root ? 64 : n.lvl === 1 ? (n.act ? 20 : 12) : (n.act ? 13 : 8); n.sz = size;
    var dot = document.createElement('i');
    if (n !== root) { dot.style.width = dot.style.height = size + 'px';
      dot.style.background = n.act ? (n.lvl === 1 ? 'radial-gradient(circle,#fff,#ff8a4c 45%,#c43800)' : '#ffb07a') : (n.lvl === 1 ? 'radial-gradient(circle,#e8e8ec,#6a6a74)' : '#9a9aa4');
      dot.style.boxShadow = n.act ? '0 0 ' + Math.round(size * 1.3) + 'px rgba(253,110,30,.95)' : '0 0 ' + Math.round(size * .8) + 'px rgba(255,255,255,.35)'; }
    else dot.textContent = n.name.length > 7 ? n.name.slice(0, 6) + '…' : n.name;
    b.appendChild(dot);
    var lb = document.createElement('span'); lb.className = 'lb';
    if (n === root) lb.textContent = T.youL + ' · ' + (N.length - 1) + ' ' + T.partners;
    else { lb.textContent = n.name; var sm = document.createElement('small'); sm.style.color = n.act ? '#34d399' : '#7d7d87'; sm.textContent = '$' + n.dep + ' · ' + T.lvl.toLowerCase() + ' ' + n.lvl; lb.appendChild(sm); }
    b.appendChild(lb);
    b.setAttribute('aria-label', n === root ? T.you : n.name + ', ' + T.lvl + ' ' + n.lvl + ', ' + (n.act ? T.act : T.inact));
    b.addEventListener('click', function () { if (moved > 6) return; pick(n); });
    view.appendChild(b); n.el = b; E.push(n);
  };
  N.forEach(function (n) { if (keep[n.id]) mk(n); });
  var ensure = function (n) { while (n) { if (!n.el) { mk(n); n.lw = 0; } n = n.par ? byName[n.par] : null; } };
  var LBL = {}; if (BIG) E.filter(function (n) { return n !== root && n.act; }).sort(function (a, b) { return b.dep - a.dep; }).slice(0, 40).forEach(function (n) { LBL[n.id] = 1; });

  /* ---------- state ---------- */
  var W = 0, H = 0, dpr = 1, rx = 0, ry = 0, zoom = 1, tz = 1, cam = [0, 0, 0], tc = [0, 0, 0], home = [0, 0, 0], fitted = false, base = 1;
  var only = true, team = null, TS = null, sel = null, dirty = true, moved = 0, drag = null, ptrs = {}, pinch = 0;
  var RM = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches), visible = true, raf = 0, t0 = performance.now();
  /* phones / weak devices: lower canvas resolution and ~30 fps while idle */
  var LITE = !!((window.matchMedia && (matchMedia('(max-width: 900px)').matches || matchMedia('(pointer: coarse)').matches)) || (navigator.deviceMemory && navigator.deviceMemory <= 4) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4)), lastF = 0;
  /* perf: static layer (dust, links, chip traces) is cached in an offscreen canvas and only redrawn when the view changes; glows are pre-rendered sprites (no shadowBlur per frame) */
  var sc = document.createElement('canvas'), sg = sc.getContext('2d'), stD = true, stT = 0;
  var mkSpr = function (c, core) { var k = document.createElement('canvas'); k.width = k.height = 40; var x = k.getContext('2d'), gr = x.createRadialGradient(20, 20, 0, 20, 20, 20);
    gr.addColorStop(0, core); gr.addColorStop(.16, core); gr.addColorStop(.3, 'rgba(' + c + ',.75)'); gr.addColorStop(1, 'rgba(' + c + ',0)'); x.fillStyle = gr; x.fillRect(0, 0, 40, 40); return k; };
  var SPR = { o: mkSpr('253,110,30', '#ffe2cc'), g: mkSpr('46,230,107', '#eafff1'), G: mkSpr('52,211,153', '#f3fff7') };
  var mkFl = function (c) { var k = document.createElement('canvas'); k.width = k.height = 64; var x = k.getContext('2d'), gr = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(' + c + ',.55)'); gr.addColorStop(1, 'rgba(' + c + ',0)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64); return k; };
  var FL = { o: mkFl('253,110,30'), g: mkFl('46,230,107') };
  var vis = function (n) { return !!n.el && (n === root || (team && inTeam(n, team)) || (only ? (n.hasAct || n.xv || n.xw) : true)); };
  var size = function () {
    /* layout size (not the zoomed on-screen size) so labels, ring and stars line up when the page uses CSS zoom */
    var r = view.getBoundingClientRect(); W = view.clientWidth || r.width; H = view.clientHeight || r.height; dpr = Math.min(window.devicePixelRatio || 1, LITE ? 1.25 : 1.5);
    cv.width = sc.width = Math.round(W * dpr); cv.height = sc.height = Math.round(H * dpr); stD = true;
    fit();
  };
  var fit = function () {
    /* frame the visible stars + chip: centre on their bounding box so small screens use the full width */
    var x0 = 1e9, x1 = -1e9, my = 1; E.filter(vis).concat([{ p: CHIP }, { p: SRV }]).forEach(function (n) { x0 = Math.min(x0, n.p[0]); x1 = Math.max(x1, n.p[0]); my = Math.max(my, Math.abs(n.p[1]), Math.abs(n.p[2])); });
    home = [(x0 + x1) / 2, 0, 0];
    base = Math.min((W / 2 - 75) / ((x1 - x0) / 2 + 40), (H / 2 - 40) / (my + 40), 1.6); dirty = true;
    if (!sel) { tc = home.slice(); if (!fitted) cam = home.slice(); } fitted = true;
  };
  var P = {};
  /* 3D: the eye stays outside the whole constellation whatever way it is turned (big teams used to swallow the eye and break into long lines);
     anything that still ends up behind the eye is not drawn */
  var DPV = 0, dpv = function () { if (DPV) return DPV; var r = 0; N.forEach(function (n) { var q = n.p3 || n.p; if (q) r = Math.max(r, Math.hypot(q[0] - root.p[0], q[1], q[2])); }); return (DPV = Math.max(900, r * 1.35 + 250)); };
  var proj = function (p) {
    var X0 = p[0] - cam[0], Y0 = p[1] - cam[1], Z0 = p[2] - cam[2], cy = Math.cos(ry), sy = Math.sin(ry), cx = Math.cos(rx), sx = Math.sin(rx);
    var x = X0 * cy - Z0 * sy, z = X0 * sy + Z0 * cy, y = Y0 * cx - z * sx; z = Y0 * sx + z * cx;
    var D = flat ? 900 : dpv(), bh = z < -D * .8, f = D / (D + (bh ? -D * .8 : z)), k = f * zoom * base; return { X: W / 2 + x * k, Y: H / 2 + y * k, f: f, z: z, k: k, bh: bh };
  };
  var hh = function (s, k) { var x = 0; for (var i = 0; i < s.length; i++) x = (x * 31 + s.charCodeAt(i)) % 100003; var v = Math.sin(x * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); };
  var loc = function (id, ph) { var Pp = 5500 + hh(id, 1) * 6500; return (ph + hh(id, 2) * Pp) % Pp; };

  /* labels never cover other stars, the chip or each other: flip to the left side, else hide (still shown on hover) */
  var hit = function (a, b) { return a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1]; };
  var declutter = function (c, ck) {
    var vs = E.filter(vis), obs = [], done = [], rootLb = null;
    vs.forEach(function (n) { var p = P[n.id], r;
      if (n === root) { var rs = Math.max(.4, Math.min(1.6, p.f * zoom * Math.min(1, base * 1.3))); r = 35 * rs; obs.push([p.X - r, p.Y - r, p.X + r, p.Y + r, n]);
        var rw = (root.rlw = root.rlw || root.el.lastChild.offsetWidth || 90) / 2 + 2; rootLb = [p.X - rw, p.Y + 35 + 8, p.X + rw, p.Y + 35 + 26]; }
      else { r = (n.sz || 10) * Math.max(.45, Math.min(2.2, p.f * zoom * Math.sqrt(base * 1.4))) / 2 * 1.45 + 6; obs.push([p.X - r, p.Y - r, p.X + r, p.Y + r, n]); } }); /* the glow round a star counts too */
    obs.push([c.X - 75 * ck, c.Y - 72 * ck, c.X + 75 * ck, c.Y + 80 * ck, null]);
    if (P.__srv) obs.push([P.__srv.X - 45 * ck, P.__srv.Y - 36 * ck, P.__srv.X + 45 * ck, P.__srv.Y + 40 * ck, null]);
    var rlOk = rootLb && !obs.some(function (o) { return o[4] !== root && hit(rootLb, o); });
    root.el.classList.toggle('nl', !rlOk); if (rlOk) done.push(rootLb);
    var cand = vs.filter(function (n) { return n !== root && n.el.classList.contains('sh'); });
    cand.sort(function (a, b) { return (b.id === sel) - (a.id === sel) || (b.act - a.act) || (a.lvl - b.lvl) || (P[a.id].z - P[b.id].z); });
    cand.forEach(function (n) {
      var p = P[n.id], el = n.el;
      if (!n.lw) { el.classList.remove('lf'); n.lw = el.lastChild.offsetWidth || 70; n.lh = el.lastChild.offsetHeight || 28; }
      var sides = [[p.X + 17, p.Y - n.lh / 2, p.X + 17 + n.lw, p.Y + n.lh / 2], [p.X - 17 - n.lw, p.Y - n.lh / 2, p.X - 17, p.Y + n.lh / 2]], ok = -1;
      for (var k = 0; k < 2 && ok < 0; k++) {
        var R = sides[k], bad = R[0] < 2 || R[2] > W - 2;
        for (var i = 0; !bad && i < obs.length; i++) if (obs[i][4] !== n && hit(R, obs[i])) bad = true;
        for (i = 0; !bad && i < done.length; i++) if (hit(R, done[i])) bad = true;
        if (!bad) ok = k;
      }
      if (ok < 0 && n.id === sel) ok = 0;
      el.classList.toggle('lf', ok === 1);
      if (ok < 0) el.classList.remove('sh'); else done.push(sides[ok]);
    });
  };
  var layoutDom = function () {
    stD = true;
    E.forEach(function (n) { P[n.id] = proj(n.p); });
    var many = E.filter(vis).length > 22;
    E.forEach(function (n) {
      var p = P[n.id], v = vis(n) && !(p.bh && n !== root), el = n.el;
      if (!v) { el.style.display = 'none'; return; }
      el.style.display = 'flex';
      var s = n === root ? Math.max(.4, Math.min(1.6, p.f * zoom * Math.min(1, base * 1.3))) : Math.max(.45, Math.min(2.2, p.f * zoom * Math.sqrt(base * 1.4)));
      el.style.transform = 'translate3d(' + p.X.toFixed(1) + 'px,' + p.Y.toFixed(1) + 'px,0)';
      el.firstChild.style.transform = 'scale(' + s.toFixed(3) + ')';
      /* the chosen partner is always on top of every other star, fully visible */
      el.style.zIndex = n.id === sel ? '99999' : TS && TS[n.id] ? String(2000 - Math.round(p.z)) : String(Math.round(1000 - p.z));
      /* a partner picked (no team shown): only he stays bright, the rest fades back so nothing covers him */
      var foc = sel && !TS && byName[sel] !== root;
      el.style.opacity = n.id === sel || (TS && TS[n.id]) ? '1' : foc ? (n === root || n.id === (byName[sel] || {}).par ? '0.35' : '0.08') : n === root ? '1' : TS ? '0.12' : Math.max(.3, Math.min(1, (p.f - .55) * 1.9)).toFixed(2);
      el.classList.toggle('sh', n !== root && (foc ? n.id === sel : (n.isNew || n.wk || (n.act && (!BIG || LBL[n.id] || n.lvl === 1)) || n.id === sel || !!(TS && TS[n.id]) || (!many && (n.lvl <= 2 || team)))));
      el.classList.toggle('sel', n.id === sel);
    });
    var c = proj(CHIP), ck = Math.max(.35, Math.min(1.3, c.f * zoom * Math.min(1, base * 1.25)));
    chipEl.style.transform = 'translate3d(' + c.X.toFixed(1) + 'px,' + c.Y.toFixed(1) + 'px,0) scale(' + ck.toFixed(3) + ')';
    chipEl.style.zIndex = String(Math.round(1000 - c.z)); P.__chip = c; P.__chip.ck = ck;
    var sv = proj(SRV); sv.ck = ck; P.__srv = sv;
    srvEl.style.transform = 'translate3d(' + sv.X.toFixed(1) + 'px,' + sv.Y.toFixed(1) + 'px,0) scale(' + ck.toFixed(3) + ')'; srvEl.style.zIndex = String(Math.round(1000 - sv.z));
    /* GEP module under the chip: shown, locked, not connected yet */
    gepEl.style.transform = 'translate3d(' + c.X.toFixed(1) + 'px,' + (c.Y + 118 * ck).toFixed(1) + 'px,0) scale(' + ck.toFixed(3) + ')'; gepEl.style.zIndex = String(Math.round(1000 - c.z));
    declutter(c, ck);
  };

  var draw = function (now) {
    var ph = RM ? 0 : now - t0, WL = 560;
    if (stD || now - stT > 1500) { stD = false; stT = now; drawStatic(); }
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height); g.drawImage(sc, 0, 0); g.setTransform(dpr, 0, 0, dpr, 0, 0);
    var shown = E.filter(vis), rp = P.__root, rr = 32 * Math.max(.4, Math.min(1.6, rp.f * zoom * Math.min(1, base * 1.3)));
    /* chip -> core traces: soft curved "veiled" lines that fade toward the core */
    var c = P.__chip, ck = c.ck, chipF = 0, rootF = -1;
    /* server (visitor's country) -> chip: dashed data line with flowing packets */
    var sv = P.__srv, GC = meOff ? '120,120,130' : '46,230,107';
    if (sv) {
      var sx = sv.X + 28 * ck, sy = sv.Y - 6 * ck, ex = c.X - 62 * ck, ey = c.Y, qx = (sx + ex) / 2, qy = sy - 26 * ck;
      g.save(); g.setLineDash([4, 6]); g.lineDashOffset = RM ? 0 : -ph / 45; g.strokeStyle = 'rgba(' + GC + ',.55)'; g.lineWidth = 1.4;
      g.beginPath(); g.moveTo(sx, sy); g.quadraticCurveTo(qx, qy, ex, ey); g.stroke(); g.restore();
      if (!RM && !meOff) { var tp = (ph % 2600) / 2600, up = 1 - tp; spark(up * up * sx + 2 * up * tp * qx + tp * tp * ex, up * up * sy + 2 * up * tp * qy + tp * tp * ey, 'g'); }
    }
    var bz = function (t, a, b, cc, d) { var u = 1 - t; return u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * cc + t * t * t * d; };
    [-14, 0, 14].forEach(function (o, i) {
      var x1 = c.X + 60 * ck, y1 = c.Y + o * ck, x2 = rp.X - rr * .85, y2 = rp.Y + o * .35, dx = x2 - x1;
      var ax = x1 + dx * .35, ay = y1 + o * ck * 2.4 + (i - 1) * 5, bx = x1 + dx * .68, by = y2 - o * 1.8 - (i - 1) * 3;
      if (accFx && !meOff) { var t = now - accFx.t0 - i * 140;
        if (t >= 0 && t < 700) { var f = t / 700; spark(bz(f, x1, ax, bx, x2), bz(f, y1, ay, by, y2), 'g'); spark(bz(Math.max(0, f - .06), x1, ax, bx, x2), bz(Math.max(0, f - .06), y1, ay, by, y2), 'g'); }
        if (t >= 0 && t < 350) chipF = Math.max(chipF, 1 - t / 350); if (t >= 700 && t < 1150) rootF = Math.max(rootF, (t - 700) / 450); }
    });
    chipFl.style.opacity = chipF.toFixed(2);
    if (accFx && now - accFx.t0 > 1600) accFx = null;
    /* green impulses = real referral payouts (flowDraw); small orange signals = ambient life of the active branches (ambDraw) */
    if (rootF >= 0) flash(rp, 1 - rootF, false, 2.2);
    if (flowDraw) flowDraw(now);
    if (!RM && !meOff) ambDraw(now);
  };
  /* ambient signals: small orange impulses run from active partners up their links to you, a few at a time */
  var amb = [], ambT = 0;
  var ambDraw = function (now) {
    if (now > ambT && amb.length < (LITE ? 2 : 5)) {
      ambT = now + 600 + Math.random() * 900;
      var pool = E.filter(function (n) { return n.par && n.act && vis(n) && P[n.id] && !P[n.id].bh; });
      if (pool.length) {
        /* a spark = a partner's active deposit working in your structure turnover: bigger deposits send sparks more often and brighter */
        var tw = 0; pool.forEach(function (n) { tw += Math.sqrt(Math.max(1, n.dep)); }); var r0 = Math.random() * tw, n0 = pool[0], ch = [];
        for (var pi = 0; pi < pool.length; pi++) { r0 -= Math.sqrt(Math.max(1, pool[pi].dep)); if (r0 <= 0) { n0 = pool[pi]; break; } }
        for (var m = n0; m && m.par; m = m.par === '__root' ? null : byName[m.par]) ch.push([m.id, m.par]);
        amb.push({ ch: ch, t0: now, sp: 380 + Math.random() * 220, sz: Math.min(30, 12 + Math.log(Math.max(10, n0.dep)) / Math.LN10 * 4) });
      }
    }
    var rp = P.__root;
    amb = amb.filter(function (s) {
      var k = (now - s.t0) / s.sp, i = Math.floor(k);
      if (i >= s.ch.length) { var fa = 1 - (k - s.ch.length) / .7; if (fa <= 0) return false; if (rp) flash(rp, fa * .45, true, 1.3); return true; }
      var L = s.ch[i], a = P[L[0]], b = P[L[1]]; if (!a || !b || a.bh || b.bh) return false;
      var pt = function (f) {
        if (L[1] !== '__root') return [a.X + (b.X - a.X) * f, a.Y + (b.Y - a.Y) * f];
        var qx = (a.X + b.X) / 2, qy = (a.Y + b.Y) / 2 - 30 * b.f * zoom, u = 1 - f;
        return [u * u * a.X + 2 * u * f * qx + f * f * b.X, u * u * a.Y + 2 * u * f * qy + f * f * b.Y];
      };
      var f = k - i, p1 = pt(f), p2 = pt(Math.max(0, f - .1));
      g.globalAlpha = .4; spark(p2[0], p2[1], 'o', s.sz * .8); g.globalAlpha = .95; spark(p1[0], p1[1], 'o', s.sz); g.globalAlpha = 1;
      return true;
    });
  };
  var spark = function (x, y, kind, sz) { sz = sz || 20; g.drawImage(SPR[kind] || SPR.g, x - sz / 2, y - sz / 2, sz, sz); };
  var flash = function (p, a, orange, mul) {
    var r = (14 + 12 * a) * (mul || 1) * Math.max(.6, p.f * zoom); if (a <= 0) return;
    g.globalAlpha = Math.min(1, a); g.drawImage(orange ? FL.o : FL.g, p.X - r, p.Y - r, r * 2, r * 2); g.globalAlpha = 1;
  };
  /* static layer: dust, links (batched by style), chip -> core traces */
  var drawStatic = function () {
    var G = sg; G.setTransform(1, 0, 0, 1, 0, 0); G.clearRect(0, 0, sc.width, sc.height); G.setTransform(dpr, 0, 0, dpr, 0, 0);
    var c = P.__chip, rp = P.__root; if (!c || !rp) return;
    var ck = c.ck, rr = 32 * Math.max(.4, Math.min(1.6, rp.f * zoom * Math.min(1, base * 1.3))), GC = meOff ? '120,120,130' : '46,230,107';
    [-14, 0, 14].forEach(function (o, i) {
      var x1 = c.X + 60 * ck, y1 = c.Y + o * ck, x2 = rp.X - rr * .85, y2 = rp.Y + o * .35, dx = x2 - x1;
      var ax = x1 + dx * .35, ay = y1 + o * ck * 2.4 + (i - 1) * 5, bx = x1 + dx * .68, by = y2 - o * 1.8 - (i - 1) * 3;
      var path = function () { G.beginPath(); G.moveTo(x1, y1); G.bezierCurveTo(ax, ay, bx, by, x2, y2); };
      G.strokeStyle = 'rgba(' + GC + ',.09)'; G.lineWidth = 7; path(); G.stroke();
      var gr = G.createLinearGradient(x1, y1, x2, y2); gr.addColorStop(0, 'rgba(' + GC + ',.6)'); gr.addColorStop(.55, 'rgba(' + GC + ',.28)'); gr.addColorStop(1, meOff ? 'rgba(120,120,130,.15)' : 'rgba(255,150,70,.18)');
      G.strokeStyle = gr; G.lineWidth = i === 1 ? 1.5 : 1; G.shadowColor = 'rgba(' + GC + ',.55)'; G.shadowBlur = meOff ? 0 : 8; path(); G.stroke(); G.shadowBlur = 0;
    });
    if (dustA.length || dustI.length) {
      var dd = function (arr, col) { G.fillStyle = col; for (var i = 0; i < arr.length; i++) { var pp = proj(arr[i].p); if (pp.f < .35 || pp.bh) continue; var s2 = Math.max(1, 1.7 * pp.f * zoom); G.fillRect(pp.X - s2 / 2, pp.Y - s2 / 2, s2, s2); } };
      G.globalAlpha = .7; dd(dustA, '#ff9a5c'); if (!only || team) { G.globalAlpha = .35; dd(dustI, '#c8c8d2'); } G.globalAlpha = 1;
    }
    /* links grouped into a few paths: (hot / cold) x 4 opacity buckets */
    var B = {};
    E.filter(vis).forEach(function (n) {
      if (!n.par) return;
      var a = P[n.par], b = P[n.id]; if (!a || !b || a.bh || b.bh) return;
      var hot = n.act || n.id === sel || n.par === sel, op = Math.max(.2, Math.min(1, ((a.f + b.f) / 2 - .55) * 1.9)), k = (hot ? 'h' : 'c') + Math.round(op * 4);
      (B[k] = B[k] || []).push([a, b, n.par === '__root']);
    });
    Object.keys(B).forEach(function (k) {
      var hot = k.charAt(0) === 'h'; G.globalAlpha = +k.slice(1) / 4; G.strokeStyle = hot ? 'rgba(253,75,3,.85)' : 'rgba(255,255,255,.13)'; G.lineWidth = hot ? 1.6 : 1;
      G.beginPath(); B[k].forEach(function (L) { var a = L[0], b = L[1]; G.moveTo(a.X, a.Y); if (L[2]) G.quadraticCurveTo((a.X + b.X) / 2, (a.Y + b.Y) / 2 - 30 * a.f * zoom, b.X, b.Y); else G.lineTo(b.X, b.Y); }); G.stroke();
    });
    G.globalAlpha = 1;
  };

  /* ---------- referral income: impulse from the paying partner up the chain to you, ▲ / ▼ marks ---------- */
  var flowDraw = null, accFx = null;
  (function () {
    var T2 = RU ? { toYou: 'вам', from: 'от', up: 'доход от партнёра', down: 'депозит партнёра уменьшился', got: 'принёс', ref: 'реферальный бонус' }
                : { toYou: 'to you', from: 'from', up: 'income from a partner', down: 'partner deposit went down', got: 'earned you', ref: 'referral bonus' };
    var fmtO = function (amt) { var p = String(amt).split(' '), v = parseFloat(p[0]) || 0, a = Math.abs(v); return (a >= 1 || !a ? String(Math.round(v * 100) / 100) : String(+v.toPrecision(3))) + ' ' + (p[1] || ''); };
    var st2 = document.createElement('style');
    st2.textContent = '.phx-cs .csN .lb .ar{display:block;font-weight:700;font-size:10px;line-height:1.3}.phx-cs .csN .lb .ar.u{color:#34d399}.phx-cs .csN .lb .ar.d{color:#ff5a4c}' +
      '.phx-cs .csBub{position:absolute;left:0;top:0;z-index:2500;pointer-events:none;display:flex;align-items:center;gap:9px;padding:6px 14px 6px 6px;border-radius:999px;background:linear-gradient(135deg,rgba(12,34,22,.94),rgba(6,14,10,.94));border:1px solid rgba(52,211,153,.55);box-shadow:0 0 24px rgba(52,211,153,.35),inset 0 1px 0 rgba(255,255,255,.08);white-space:nowrap;transform:translate(-50%,-100%);animation:phxBub 3s ease-out forwards}' +
      '.phx-cs .csBub .ic{flex:none;width:24px;height:24px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#b8ffd9,#34d399 60%,#0f7a4c);color:#04130b;display:flex;align-items:center;justify-content:center;font:900 11px/1 Arial,sans-serif;box-shadow:0 0 12px rgba(52,211,153,.8)}' +
      '.phx-cs .csBub .tx{display:flex;flex-direction:column;gap:2px}' +
      '.phx-cs .csBub .tx b{font:800 13px/1 Arial,sans-serif;color:#fff;letter-spacing:.02em}' +
      '.phx-cs .csBub .tx small{font:11px/1 Arial,sans-serif;color:#9be9c4}' +
      '@keyframes phxBub{0%{opacity:0;margin-top:6px}12%{opacity:1;margin-top:0}75%{opacity:1;margin-top:-16px}100%{opacity:0;margin-top:-26px}}' +
      '@media (prefers-reduced-motion:reduce){.phx-cs .csBub{animation:none}}';
    document.head.appendChild(st2);
    var lg = q('.csLg'); if (lg) { var sp = document.createElement('span'); sp.innerHTML = '<b style="color:#34d399">▲</b> ' + T2.up + ' &nbsp;<b style="color:#ff5a4c">▼</b> ' + T2.down; lg.insertBefore(sp, lg.lastChild); }
    var mny = function (v) { return '$' + (Math.round(v * 100) / 100).toLocaleString('en-US'); };
    var addMark = function (n, cls, txt) { var lb = n.el && n.el.lastChild; if (!lb) return; var a = document.createElement('span'); a.className = 'ar ' + cls; a.textContent = txt; lb.appendChild(a); n.lw = 0; };

    /* ▲: referral payments you received from this partner (your own history, read-only) */
    var payers = [], flow = null, next = 0, queue = [], SK = 'phxSeenPay:' + me, seen = {}, refRows = [], accRows = [];
    try { seen = JSON.parse(localStorage.getItem(SK) || '{}') || {}; } catch (e) {}
    /* the impulse runs only for a NEW referral payout (last 24 h, not shown before on this device) — no replays */
    var enqueue = function (rows) {
      rows.forEach(function (r) {
        var n = byName[r.user], m = /^(\d{1,2})\.(\d{1,2})\.(\d{4})(?:\D+(\d{1,2}):(\d{2}))?/.exec(r.date || '');
        if (!n || n === root || !m) return;
        var t = Date.UTC(+m[3], m[2] - 1, +m[1], +(m[4] || 0), +(m[5] || 0)), k = r.date + '|' + r.user + '|' + r.amt;
        if (Date.now() - t > 864e5 || seen[k] || queue.some(function (q) { return q.k === k; })) return;
        var a = parseFloat(r.amt) || 0, cur = String(r.amt).split(' ').pop();
        queue.push({ n: n, k: k, t: t, lbl: /^(USDT|USD|\$)$/i.test(cur) ? '+' + mny(a) : '+' + fmtO(r.amt) });
      });
      queue.sort(function (a, b) { return a.t - b.t; }); queue = queue.slice(-15); queue.forEach(function (it) { ensure(it.n); });
      if (queue.length) { dirty = true; if (typeof kick === 'function') kick(); }
    };
    var parseTx = function (h) {
      var d = new DOMParser().parseFromString(h, 'text/html'), out = [];
      [].forEach.call(d.querySelectorAll('.historyTable .accordItem'), function (it) {
        var v = [].map.call(it.querySelectorAll('.accordTitle .item .cabValue'), function (x) { return x.textContent.replace(/\s+/g, ' ').trim(); });
        var u = [].filter.call(it.querySelectorAll('.accordContent .item'), function (x) { return /user|пользов/i.test((x.querySelector('.cabLabel') || {}).textContent || ''); })[0];
        out.push({ date: v[2] || '', amt: v[3] || '', user: u ? ((u.querySelector('.cabValue span') || {}).textContent || '').trim() : '' });
      });
      return out;
    };
    /* daily deposit accruals: impulse from the AI chip to you — only for a NEW accrual (last 24 h, not shown before on this device) */
    var accQ = [], accNext = 0, AK = 'phxSeenAcc:' + me, seenA = {};
    try { seenA = JSON.parse(localStorage.getItem(AK) || '{}') || {}; } catch (e) {}
    var accUrl = '/transactions/?Filter%5Bfrom%5D=&Filter%5Bto%5D=&Filter%5Btype%5D=DEPOSIT_ACCRUAL&Filter%5Bstatus%5D=COMPLETED&page=1';
    var accAdd = function (rows) {
      accRows = rows; if (typeof dayUpd === 'function') dayUpd();
      rows.forEach(function (r) {
        var m = /^(\d{1,2})\.(\d{1,2})\.(\d{4})(?:\D+(\d{1,2}):(\d{2}))?/.exec(r.date || ''); if (!m) return;
        var t = Date.UTC(+m[3], m[2] - 1, +m[1], +(m[4] || 0), +(m[5] || 0)), k = r.date + '|' + r.amt;
        if (Date.now() - t > 864e5 || seenA[k] || accQ.some(function (q) { return q.k === k; })) return;
        var a = parseFloat(r.amt) || 0, cur = String(r.amt).split(' ').pop(); if (!a) return;
        accQ.push({ k: k, t: t, lbl: /^(USDT|USD|\$)$/i.test(cur) ? '+' + mny(a) : '+' + fmtO(r.amt) });
      });
      accQ.sort(function (a, b) { return a.t - b.t; }); accQ = accQ.slice(-5);
      if (accQ.length && typeof kick === 'function') kick();
    };
    var accGet = function () { fetch(accUrl, { credentials: 'same-origin' }).then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (h) { accAdd(parseTx(h)); }).catch(function () {}); };
    accGet();
    var accRun = function (now) {
      if (RM || accFx || !accQ.length || now < accNext) return;
      var it = accQ.shift(); seenA[it.k] = 1; try { localStorage.setItem(AK, JSON.stringify(seenA)); } catch (e) {}
      accFx = { t0: now }; accNext = now + 5000;
      setTimeout(function () { var rpp = P[root.id]; if (!rpp) return;
        bubble(rpp.X, rpp.Y - 30 * Math.max(.6, rpp.f * zoom), '<span class="ic">▲</span><span class="tx"><b>' + String(it.lbl).replace(/[<>&]/g, '') + '</b><small>' + (RU ? 'начисление по депозиту' : 'deposit accrual') + '</small></span>'); }, 1150);
    };
    /* while the page is open: check the newest referral payouts every 30 s */
    setInterval(function () {
      if (document.hidden) return;
      fetch('/transactions/?Filter%5Bfrom%5D=&Filter%5Bto%5D=&Filter%5Btype%5D=REFERRAL&Filter%5Bstatus%5D=COMPLETED&page=1', { credentials: 'same-origin' })
        .then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (h) { enqueue(parseTx(h)); }).catch(function () {});
      accGet();
    }, 30000);
    var useRows = function (rows) {
      refRows = rows; if (typeof onRef === 'function') onRef(rows);
      rows.forEach(function (r) {
        var n = byName[r.user], a = parseFloat(r.amt) || 0, cur = String(r.amt).split(' ').pop();
        if (!n || n === root || !a) return;
        if (/^(USDT|USD|\$)$/i.test(cur)) { n.inc = (n.inc || 0) + a; } else { n.incO = (n.incO ? n.incO + ', ' : '') + '+' + fmtO(r.amt); }
        n.incN = (n.incN || 0) + 1;
      });
      N.forEach(function (n) { if (n.incN) payers.push(n); });
      if (BIG) { payers.sort(function (a, b) { return (b.inc || 0) - (a.inc || 0) || b.incN - a.incN; }); payers = payers.slice(0, 40); }
      payers.forEach(function (n) { ensure(n); LBL[n.id] = 1; addMark(n, 'u', '▲ ' + (n.inc ? '+' + mny(n.inc) : n.incO)); });
      enqueue(rows);
      dirty = true; if (typeof kick === 'function') kick();
    };
    var CK = 'phxRefTx', cached = null;
    try { cached = JSON.parse(sessionStorage.getItem(CK) || 'null'); } catch (e) {}
    if (cached && cached.t > Date.now() - 10 * 60e3) useRows(cached.rows || []);
    else {
      var rows = [], qs = function (o) { return Object.keys(o).map(function (k) { return encodeURIComponent(k) + '=' + encodeURIComponent(o[k]); }).join('&'); };
      var page = function (p, pages) {
        return fetch('/transactions/?' + qs({ 'Filter[from]': '', 'Filter[to]': '', 'Filter[type]': 'REFERRAL', 'Filter[status]': 'COMPLETED', page: p }), { credentials: 'same-origin' })
          .then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (h) {
            var d = new DOMParser().parseFromString(h, 'text/html');
            if (p === 1) [].forEach.call(d.querySelectorAll('.pagination a'), function (a) { var k = +(new URL(a.href, location.origin).searchParams.get('page') || 1); if (k > pages) pages = k; });
            [].forEach.call(d.querySelectorAll('.historyTable .accordItem'), function (it) {
              var v = [].map.call(it.querySelectorAll('.accordTitle .item .cabValue'), function (x) { return x.textContent.replace(/\s+/g, ' ').trim(); });
              var u = [].filter.call(it.querySelectorAll('.accordContent .item'), function (x) { return /user|пользов/i.test((x.querySelector('.cabLabel') || {}).textContent || ''); })[0];
              rows.push({ date: v[2] || '', amt: v[3] || '', user: u ? ((u.querySelector('.cabValue span') || {}).textContent || '').trim() : '' });
            });
            if (p < pages && p < 15) return page(p + 1, pages);
          });
      };
      page(1, 1).then(function () { try { sessionStorage.setItem(CK, JSON.stringify({ t: Date.now(), rows: rows })); } catch (e) {} useRows(rows); }).catch(function () {});
    }

    var chainOf = function (n) { var c = [n]; while (n.par) { n = byName[n.par]; c.push(n); } return c; };
    /* event pop-ups go into a small feed at the BOTTOM-left, above the legend (newest at the bottom, max 4) — they no longer cover the constellation */
    var feed = document.createElement('div'); feed.className = 'csFeed'; view.appendChild(feed);
    /* 10.12.2026: the legend under the map can wrap into 2–3 lines — the feed always sits just above it, so the pop-ups never cover its text */
    var placeFeed = function () { try { var lg = view.querySelector('.csLg'); if (!lg || !lg.offsetHeight) return; var vr = view.getBoundingClientRect(), lr = lg.getBoundingClientRect(); feed.style.setProperty('bottom', Math.max(44, Math.round(vr.bottom - lr.top + 8)) + 'px', 'important'); } catch (e) {} };
    setTimeout(placeFeed, 600); setTimeout(placeFeed, 3000); window.addEventListener('resize', function () { clearTimeout(placeFeed.t); placeFeed.t = setTimeout(placeFeed, 200); });
    var fst = document.createElement('style');
    fst.textContent = '.phx-cs .csFeed{position:absolute;left:10px;top:auto;bottom:44px;z-index:2600;width:250px;max-width:calc(100% - 20px);display:flex;flex-direction:column-reverse;gap:6px;pointer-events:none}' +
      '.phx-cs .csFeed .csBub{position:relative!important;left:auto!important;top:auto!important;transform:none!important;animation:phxFeedIn .35s ease-out both!important;white-space:normal;padding:5px 12px 5px 5px;transition:opacity .5s,transform .5s}' +
      '.phx-cs .csFeed .csBub.out{opacity:0;transform:translateX(-14px)!important}' +
      '.phx-cs .csFeed .csBub .tx small{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:190px;display:block}' +
      '@keyframes phxFeedIn{0%{opacity:0;transform:translateX(-16px)}100%{opacity:1;transform:none}}' +
      '.phx-cs .csN.rt.bdg{z-index:99998!important}' +
      '.phx-cs .csLogo{position:absolute;left:50%;bottom:100%;margin-bottom:8px;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:4px;pointer-events:none;animation:phxLogoIn .6s cubic-bezier(.2,.9,.3,1.3) both;transition:opacity .45s,transform .45s}' +
      '.phx-cs .csLogo .ic{width:40px;height:40px;border-radius:50%;display:flex;align-items:center;justify-content:center;animation:phxLogoGlow 1.2s ease-in-out infinite alternate}' +
      '.phx-cs .csLogo.pr .ic{background:radial-gradient(circle at 35% 30%,#1d4636,#07130e 75%);box-shadow:0 0 0 2px rgba(52,211,153,.95),0 0 20px rgba(52,211,153,.75)}' +
      '.phx-cs .csLogo.pr svg{width:24px;height:24px;fill:#4ade80}' +
      '.phx-cs .csLogo.cn{gap:5px;z-index:5}.phx-cs .csLogo.cn b{order:-1}.phx-cs .csLogo.cn .ic{position:relative;width:26px;height:26px;background:radial-gradient(circle at 34% 28%,#f0fdff 0,#67e8f9 22%,#3b82f6 60%,#3730a3 100%);box-shadow:0 0 0 1.5px rgba(165,243,252,.9),0 0 12px rgba(56,189,248,.65);animation:phxCoinFlip 2.4s ease-in-out infinite}.phx-cs .csLogo.cn .ic::after{content:"";position:absolute;inset:-7px;border-radius:50%;border:1.5px solid rgba(165,243,252,.6);border-left-color:transparent;border-right-color:transparent;animation:phxCoinOrb 1.4s linear infinite}@keyframes phxCoinFlip{0%,100%{transform:rotateY(0)}50%{transform:rotateY(180deg)}}@keyframes phxCoinOrb{to{transform:rotate(360deg)}}' +
      '.phx-cs .csLogo.cn .ic em{font:900 14px/1 Arial,sans-serif;font-style:normal;color:#fff;text-shadow:0 0 6px rgba(15,23,80,.9)}' +
      '.phx-cs .csLogo b{font:700 12px/1.2 Arial,sans-serif;color:#4ade80;background:rgba(5,6,9,.9);padding:2px 8px;border-radius:8px;white-space:nowrap}' +
      '.phx-cs .csLogo.cn b{color:#a5f3fc;background:rgba(5,8,18,.96);border:1px solid rgba(56,189,248,.55);box-shadow:0 0 10px rgba(56,189,248,.35)}' +
      '.phx-cs .csLogo.out{opacity:0;transform:translateX(-50%) translateY(-12px)}' +
      '@keyframes phxLogoIn{0%{opacity:0;transform:translateX(-50%) translateY(16px) scale(.4)}100%{opacity:1;transform:translateX(-50%)}}' +
      '@keyframes phxLogoGlow{to{filter:brightness(1.25)}}' +
      '@media (max-width:700px){.phx-cs .csFeed{width:210px;top:auto;bottom:44px;flex-direction:column-reverse}.phx-cs .csFeed .csBub .tx small{max-width:150px}}';
    document.head.appendChild(fst);
    /* an impulse reached YOU: above your circle pops up a partner silhouette (referral payout) or a coin (deposit accrual / partner deposit) with the amount; the details stay in the feed on the left */
    var rootBadge = function (html, cls) {
      var el = root.el; if (!el || !el.firstChild) return; var old = el.querySelector('.csLogo'); if (old) old.remove();
      var tmp = document.createElement('div'); tmp.innerHTML = html; var amt = ((tmp.querySelector('b') || {}).textContent || '').trim();
      /* icon by meaning: deposit accrual / partner deposit -> a coin, referral payout -> a partner silhouette */
      var coin = cls === 'o' || cls === undefined; /* accrual pop-ups come without a class, referral ones with '' */
      var d = document.createElement('div'); d.className = 'csLogo ' + (coin ? 'cn' : 'pr');
      d.innerHTML = '<span class="ic">' + (coin ? '<em class="cs-d">$</em>' : '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4.2"/><path d="M3.8 21c.6-4.6 4-7.4 8.2-7.4s7.6 2.8 8.2 7.4z"/></svg>') + '</span><b></b>'; d.querySelector('b').textContent = amt;
      el.insertBefore(d, el.firstChild.nextSibling); el.classList.add('bdg');
      clearTimeout(rootBadge.t); rootBadge.t = setTimeout(function () { d.classList.add('out'); setTimeout(function () { d.remove(); if (!el.querySelector('.csLogo')) el.classList.remove('bdg'); }, 460); }, 3400);
    };
    var bubble = function (x, y, html, cls) {
      var rp0 = P[root.id]; if (rp0 && Math.abs(x - rp0.X) < 0.5 && y < rp0.Y) rootBadge(html, cls);
      var b = document.createElement('div'); b.className = 'csBub' + (cls ? ' ' + cls : ''); b.innerHTML = html;
      feed.insertBefore(b, feed.firstChild); placeFeed();
      while (feed.children.length > 4) feed.removeChild(feed.lastChild);
      setTimeout(function () { b.classList.add('out'); setTimeout(function () { b.remove(); }, 520); }, 4200);
    };
    /* ================= live team feed: real pulses only, new partners, sleeping branches, today's summary, rank ring, day replay ================= */
    var T3 = RU ? { nw: 'новый', nwB: 'Новый партнёр', dep: 'пополнил депозит', dn: 'депозит уменьшился', clB: 'Депозит закрыт', today: 'Сегодня', newP: 'Новые партнёры', ref: 'Реферальные', ups: 'Пополнения', cls: 'Закрытия', acc: 'Начислено вам',
        wake: 'Реактивация', wakeH: 'Неактивные с командой', wakeS: 'кому написать в первую очередь — под ними больше всего партнёров', under: 'под ним', tov: 'оборот', none: 'Спящих веток нет — все с командой активны', rp: '▶ Повтор дня', rpN: 'За последние 24 часа событий нет', ev: 'событий', to: 'до', left: 'осталось', top: 'максимальный ранг', live: 'искры — события за сутки', acB: 'начисление по депозиту', quiet: 'пока тихо' }
      : { nw: 'new', nwB: 'New partner', dep: 'topped up a deposit', dn: 'deposit went down', clB: 'Deposit closed', today: 'Today', newP: 'New partners', ref: 'Referral', ups: 'Top-ups', cls: 'Closed', acc: 'Accrued to you',
        wake: 'Reactivation', wakeH: 'Inactive with a team', wakeS: 'who to message first — the biggest teams under them', under: 'under', tov: 'turnover', none: 'No sleeping branches — everyone with a team is active', rp: '▶ Replay the day', rpN: 'No events in the last 24 hours', ev: 'events', to: 'to', left: 'left', top: 'top rank', live: 'sparks = events of the last 24 h', acB: 'deposit accrual', quiet: 'quiet so far' };
    var esc3 = function (x) { return String(x == null ? '' : x).replace(/[<>&"]/g, ''); };
    function ltime(s) { var m = /^(\d{1,2})\.(\d{1,2})\.(\d{4})(?:\D+(\d{1,2}):(\d{2}))?/.exec(s || ''); return m ? new Date(+m[3], m[2] - 1, +m[1], +(m[4] || 0), +(m[5] || 0)).getTime() : 0; }
    function sodT() { var d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime(); }
    function upAll(n, f) { while (n) { n[f] = true; n = n.par ? byName[n.par] : null; } }
    function usd(amt) { var a = String(amt || '').trim().split(' '); return /^(USDT|USD|\$)$/i.test(a[a.length - 1]) ? (parseFloat(String(a[0]).replace(/[^0-9.\-]/g, '')) || 0) : 0; }
    var FLR = mkFl('255,80,60');
    var st6 = document.createElement('style'); st6.textContent =
      '.phx-cs .csN .lb .ar.o{color:#ff8a4c}.phx-cs .csN .lb .ar.n{color:#fff}' +
      '.phx-cs .csN.nw i{background:radial-gradient(circle,#fff,#ffd0a8 50%,#fd6a1f)!important;animation:phxNw 1.8s ease-in-out infinite}' +
      '@keyframes phxNw{0%,100%{box-shadow:0 0 10px #fff,0 0 20px rgba(253,110,30,.8)}50%{box-shadow:0 0 18px #fff,0 0 40px rgba(253,110,30,1)}}' +
      '.phx-cs .csN.wk i{animation:phxWk 1.4s ease-in-out infinite}' +
      '@keyframes phxWk{0%,100%{box-shadow:0 0 0 2px rgba(255,176,32,.9),0 0 10px rgba(255,176,32,.6)}50%{box-shadow:0 0 0 6px rgba(255,176,32,.3),0 0 26px rgba(255,176,32,.95)}}' +
      '.phx-cs .csN.rt .lb .rkl{display:block;margin-top:3px;font:600 10.5px Arial,sans-serif;color:#ffb020}' +
      '.phx-cs .csBub.o{background:linear-gradient(135deg,rgba(44,18,6,.95),rgba(18,8,4,.95));border-color:rgba(253,110,30,.6);box-shadow:0 0 24px rgba(253,110,30,.35)}.phx-cs .csBub.o .ic{background:radial-gradient(circle at 35% 30%,#ffd9bd,#fd6a1f 60%,#8a2a00);color:#1a0600;box-shadow:0 0 12px rgba(253,110,30,.8)}.phx-cs .csBub.o .tx small{color:#ffc9a3}' +
      '.phx-cs .csBub.r{background:linear-gradient(135deg,rgba(44,8,8,.95),rgba(18,4,4,.95));border-color:rgba(255,80,60,.6);box-shadow:0 0 24px rgba(255,80,60,.35)}.phx-cs .csBub.r .ic{background:radial-gradient(circle at 35% 30%,#ffc4bd,#ff5a4c 60%,#7a1208);color:#1a0302;box-shadow:0 0 12px rgba(255,80,60,.8)}.phx-cs .csBub.r .tx small{color:#ffb3aa}' +
      '.phx-cs .csW{height:40px;padding:0 12px;border-radius:10px;border:1px solid #2a2a30;background:#141418;color:#fff;font:600 12.5px Arial,sans-serif;cursor:pointer;white-space:nowrap}.phx-cs .csW:hover{border-color:rgba(253,75,3,.6)}.phx-cs .csW.on{border-color:#fd4b03;background:rgba(253,75,3,.16)}' +
      '.phx-cs .csDay{display:flex;flex-wrap:wrap;align-items:center;gap:6px;font:12px Arial,sans-serif;color:#9a9aa4}.phx-cs .csDay b.h{color:#fff;font-size:13px;margin-right:4px}' +
      '.phx-cs .csDay span{padding:6px 11px;border-radius:999px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08)}.phx-cs .csDay span em{font-style:normal;font-weight:700;color:#fff;margin-left:5px}' +
      '.phx-cs .csDay .g em{color:#34d399}.phx-cs .csDay .o em{color:#ff8a4c}.phx-cs .csDay .r em{color:#ff5a4c}.phx-cs .csDay .w em{color:#fff}' +
      '.phx-cs .csWk{position:absolute;left:14px;top:14px;z-index:3002;width:280px;max-height:calc(100% - 28px);overflow:auto;box-sizing:border-box;padding:12px;border-radius:14px;background:rgba(12,12,16,.95);border:1px solid rgba(255,176,32,.5);box-shadow:0 0 30px rgba(255,176,32,.18);display:none;flex-direction:column;gap:6px;font:12px Arial,sans-serif;color:#d8d8de;cursor:default;scrollbar-width:thin}' +
      '.phx-cs .csWk.on{display:flex}.phx-cs .csWk .h{padding-right:34px}.phx-cs .csWk .h b{display:block;color:#fff;font-size:14px}.phx-cs .csWk .h span{display:block;margin-top:3px;color:#8f8f9a;font-size:11px;line-height:1.35}' +
      '.phx-cs .csWk .r{display:flex;justify-content:space-between;align-items:center;gap:8px;width:100%;box-sizing:border-box;text-align:left;padding:8px 10px;border-radius:10px;border:1px solid rgba(255,255,255,.07);background:rgba(255,255,255,.03);color:#fff;cursor:pointer;font:600 12.5px Arial,sans-serif}' +
      '.phx-cs .csWk .r:hover{border-color:rgba(255,176,32,.6)}.phx-cs .csWk .r small{display:block;font-weight:400;color:#8f8f9a;font-size:10.5px;margin-top:2px}.phx-cs .csWk .r em{font-style:normal;color:#ffb020;font-weight:700;white-space:nowrap}' +
      '.phx-cs .csWk .x,.phx-cs .csRp .x{position:absolute;right:8px;top:8px;width:30px;height:30px;border-radius:9px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.06);color:#fff;font:400 17px/1 Arial,sans-serif;cursor:pointer}' +
      '.phx-cs .csRp{position:absolute;left:50%;bottom:44px;transform:translateX(-50%);z-index:3002;display:none;align-items:center;gap:10px;width:min(600px,calc(100% - 24px));box-sizing:border-box;padding:8px 48px 8px 10px;border-radius:14px;background:rgba(10,10,14,.94);border:1px solid rgba(253,75,3,.5);box-shadow:0 0 26px rgba(253,75,3,.25);cursor:default}' +
      '.phx-cs .csRp.on{display:flex}.phx-cs .csRp .pp{flex:none;width:34px;height:34px;border-radius:10px;border:0;background:#fd4b03;color:#fff;font:700 13px Arial,sans-serif;cursor:pointer}.phx-cs .csRp .x{top:50%;margin-top:-15px}' +
      '.phx-cs .csRp input{flex:1 1 auto;min-width:0;accent-color:#fd4b03}.phx-cs .csRp .tm{flex:none;font:700 14px Arial,sans-serif;color:#fff;min-width:44px}.phx-cs .csRp .ct{flex:none;font:11px Arial,sans-serif;color:#9a9aa4;white-space:nowrap}' +
      '@media (max-width:700px){.phx-cs .csWk{left:8px;right:8px;width:auto}.phx-cs .csRp{bottom:10px}.phx-cs .csRp .ct{display:none}}';
    document.head.appendChild(st6);
    var lg6 = q('.csLg'); if (lg6) { var sp6 = document.createElement('span'); sp6.innerHTML = '<b style="color:#ffe2cc">✦</b> ' + T3.live; lg6.insertBefore(sp6, lg6.lastChild); }

    /* ---- 1. deposits compared with the previous visit on this device: ▲ top-up (orange pulse to you), ▼ went down / closed (red flash); every change is logged for today ---- */
    var EVK = 'phxEv:' + me, evs = [], nowT = Date.now();
    try { evs = (JSON.parse(localStorage.getItem(EVK) || '[]') || []).filter(function (e) { return nowT - e.t < 2 * 864e5; }); } catch (e) {}
    try {
      var KEY = 'phxDep:' + me, prevS = localStorage.getItem(KEY), prev = JSON.parse(prevS || '{}') || {}, curD = {};
      N.forEach(function (n) { if (n === root) return; curD[n.id] = n.dep; var p0 = prev[n.id]; if (!prevS || p0 == null) return;
        if (n.dep > p0 + 0.009) evs.push({ t: nowT, k: 'up', n: n.id, v: n.dep - p0, f: 1 });
        else if (n.dep < p0 - 0.009) evs.push({ t: nowT, k: n.dep < 0.01 ? 'close' : 'down', n: n.id, v: p0 - n.dep, f: 1 }); });
      localStorage.setItem(KEY, JSON.stringify(curD));
      localStorage.setItem(EVK, JSON.stringify(evs.map(function (e) { return { t: e.t, k: e.k, n: e.n, v: e.v }; })));
    } catch (e) {}
    var agg = {};
    evs.forEach(function (e) { if (nowT - e.t > 864e5) return; var n = byName[e.n]; if (!n || n === root) return; var a = agg[e.n] = agg[e.n] || { n: n, up: 0, dn: 0, cl: 0 };
      if (e.k === 'up') a.up += e.v; else if (e.k === 'down') a.dn += e.v; else a.cl = 1;
      if (e.f) queue.push(e.k === 'up' ? { n: n, kind: 'dep', b: '+' + mny(e.v), s: T3.dep + ' · ' + n.name, t: e.t, k: 'ev' }
        : { n: n, kind: e.k, b: e.k === 'close' ? T3.clB : '−' + mny(e.v), s: (e.k === 'close' ? '' : T3.dn + ' · ') + n.name, t: e.t, k: 'ev' }); });
    Object.keys(agg).forEach(function (id) { var a = agg[id], n = a.n; ensure(n);
      if (a.up) { addMark(n, 'o', '▲ +' + mny(a.up)); upAll(n, 'live'); upAll(n, 'xv'); }
      if (a.dn) addMark(n, 'd', '▼ −' + mny(a.dn));
      if (a.cl) addMark(n, 'd', '✕ ' + T3.clB.toLowerCase()); });

    /* ---- 2. partners registered today: white-hot star, «new» label, one flash per device ---- */
    var td = (function () { var d = new Date(); return ('0' + d.getDate()).slice(-2) + '.' + ('0' + (d.getMonth() + 1)).slice(-2) + '.' + d.getFullYear(); })();
    var NW = N.filter(function (n) { return n !== root && n.reg === td; }), NK = 'phxSeenNew:' + me, seenN = {};
    try { seenN = JSON.parse(localStorage.getItem(NK) || '{}') || {}; } catch (e) {}
    NW.forEach(function (n, i) { n.isNew = true; ensure(n); upAll(n, 'xv'); upAll(n, 'live'); if (n.el) n.el.classList.add('nw'); addMark(n, 'n', '● ' + T3.nw);
      if (!seenN[n.id]) { seenN[n.id] = 1; queue.push({ n: n, kind: 'new', b: T3.nwB, s: n.name, t: nowT + i, k: 'ev' }); } });
    try { localStorage.setItem(NK, JSON.stringify(seenN)); } catch (e) {}
    queue.forEach(function (it) { ensure(it.n); });

    /* referral payouts of the last 24 h light their chain (real activity → sparks on those links) */
    var onRef = function (rows) { var c = Date.now() - 864e5; rows.forEach(function (r) { var n = byName[r.user]; if (n && n !== root && ltime(r.date) >= c) { ensure(n); upAll(n, 'live'); } }); dirty = true; if (typeof dayUpd === 'function') dayUpd(); };
    if (refRows.length) onRef(refRows);

    /* ---- 4. today in one line under the constellation ---- */
    var dayEl = document.createElement('div'); dayEl.className = 'csDay'; view.parentNode.insertBefore(dayEl, view.nextSibling);
    var dayUpd = function () {
      var sod = sodT(), ref = 0, refN = 0, acc = 0, up = 0, upN = 0, cl = 0;
      refRows.forEach(function (r) { if (ltime(r.date) >= sod) { ref += usd(r.amt); refN++; } });
      accRows.forEach(function (r) { if (ltime(r.date) >= sod) acc += usd(r.amt); });
      evs.forEach(function (e) { if (e.t < sod) return; if (e.k === 'up') { up += e.v; upN++; } else if (e.k === 'close') cl++; });
      var it = function (c, l, v) { return '<span class="' + c + '">' + l + '<em>' + v + '</em></span>'; };
      var h = '<b class="h">' + T3.today + ':</b>';
      if (NW.length) h += it('w', T3.newP, '+' + NW.length);
      if (refN) h += it('g', T3.ref, '+' + mny(ref) + ' (' + refN + ')');
      if (upN) h += it('o', T3.ups, upN + ' · +' + mny(up));
      if (cl) h += it('r', T3.cls, String(cl));
      if (acc) h += it('g', T3.acc, '+' + mny(acc));
      if (!NW.length && !refN && !upN && !cl && !acc) h += '<span>' + T3.quiet + '</span>';
      dayEl.innerHTML = h;
    };
    dayUpd();

    /* ---- 5. rank ring around you: progress of the structure turnover to the next rank (from «Партнёрская программа») ---- */
    var RK = null;
    (function () {
      var CK = 'phxRank:' + me, c = null; try { c = JSON.parse(sessionStorage.getItem(CK) || 'null'); } catch (e) {}
      var use = function (x) { if (!x) return; RK = x; var lb = root.el && root.el.lastChild; if (!lb || lb.querySelector('.rkl')) return;
        var s0 = document.createElement('small'); s0.className = 'rkl'; s0.textContent = x.top ? '★ ' + x.nm + ' · ' + T3.top : T3.to + ' ' + x.nm + ' · ' + Math.floor(x.pc * 100) + '%' + (x.left > 0 ? ' · ' + T3.left + ' ' + mny(x.left) : '');
        lb.appendChild(s0); root.rlw = 0; dirty = true; };
      if (c && c.t > Date.now() - 6e5) return use(c.r);
      var num = function (s) { return parseFloat(String(s || '').replace(/[^0-9.]/g, '')) || 0; };
      fetch('/partner-info/', { credentials: 'same-origin' }).then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (h) {
        var d = new DOMParser().parseFromString(h, 'text/html'), tabs = d.querySelector('.programTabs'); if (!tabs) return;
        var links = [].slice.call(tabs.querySelectorAll('.tabsList a')), cur = -1; links.forEach(function (a, i) { if (cur < 0 && a.classList.contains('active')) cur = i; });
        var nm = function (a) { return (a.textContent || '').replace(/\s+/g, ' ').trim(); }, r = null;
        if (cur >= 0 && cur === links.length - 1) r = { nm: nm(links[cur]), pc: 1, left: 0, top: 1 };
        else { var nx = links[cur + 1], pane = null; try { pane = nx && tabs.querySelector(nx.getAttribute('href')); } catch (e) {}
          var pl = pane && pane.querySelector('.rankPlate'); if (!pl) return;
          var v = num((pl.querySelector('.turnoverInfo .value') || {}).textContent), need = num((pl.querySelector('.conditionInfo .infoItem .value') || {}).textContent);
          r = { nm: nm(nx), pc: need ? Math.min(1, v / need) : 0, left: Math.max(0, need - v) }; }
        try { sessionStorage.setItem(CK, JSON.stringify({ t: Date.now(), r: r })); } catch (e) {}
        use(r);
      }).catch(function () {});
    })();
    var drawRing = function () {
      if (!RK) return; var rp = P[root.id]; if (!rp) return;
      var s = Math.max(.4, Math.min(1.6, rp.f * zoom * Math.min(1, base * 1.3))), r = 32 * s + 7, a0 = -1.5708;
      g.lineWidth = 3; g.strokeStyle = 'rgba(255,255,255,.12)'; g.beginPath(); g.arc(rp.X, rp.Y, r, 0, 6.2832); g.stroke();
      g.strokeStyle = RK.top || RK.pc >= 1 ? '#34d399' : '#ffb020'; g.lineCap = 'round'; g.beginPath(); g.arc(rp.X, rp.Y, r, a0, a0 + 6.2832 * Math.max(.02, RK.pc)); g.stroke(); g.lineCap = 'butt';
    };

    /* ---- 3. sleeping branches: inactive partners with the biggest teams under them ---- */
    var tools = q('.csTools'), dimB = q('[data-a=dim]');
    var wkB = document.createElement('button'); wkB.type = 'button'; wkB.className = 'csW'; wkB.textContent = '⚡ ' + T3.wake;
    var rpB = document.createElement('button'); rpB.type = 'button'; rpB.className = 'csW'; rpB.textContent = T3.rp;
    tools.insertBefore(wkB, dimB); tools.insertBefore(rpB, dimB);
    var wk = document.createElement('div'); wk.className = 'csWk'; view.appendChild(wk);
    ['pointerdown', 'wheel'].forEach(function (ev) { wk.addEventListener(ev, function (e) { e.stopPropagation(); }, { passive: true }); });
    var subC = null, sub = function () { if (subC) return subC; subC = {}; N.forEach(function (m) { var p = m.par; while (p) { subC[p] = (subC[p] || 0) + 1; p = byName[p] ? byName[p].par : null; } }); return subC; };
    var wkClose = function () { wk.classList.remove('on'); wkB.classList.remove('on'); N.forEach(function (n) { if (n.wk || n.xw) { n.wk = n.xw = false; if (n.el) n.el.classList.remove('wk'); } }); fit(); kick(); };
    wkB.addEventListener('click', function () {
      if (wk.classList.contains('on')) return wkClose();
      var sc2 = sub(), L = N.filter(function (n) { return n !== root && !n.act && (sc2[n.id] || 0) > 0; }).sort(function (a, b) { return (sc2[b.id] - sc2[a.id]) || (b.tov - a.tov); }).slice(0, 20);
      wk.innerHTML = '<button type="button" class="x" aria-label="×">×</button><div class="h"><b>' + T3.wakeH + '</b><span>' + T3.wakeS + '</span></div>';
      if (!L.length) { var e0 = document.createElement('div'); e0.style.cssText = 'padding:10px 2px;color:#8f8f9a'; e0.textContent = T3.none; wk.appendChild(e0); }
      L.forEach(function (n) {
        ensure(n); n.wk = true; upAll(n, 'xw'); if (n.el) n.el.classList.add('wk');
        var r = document.createElement('button'); r.type = 'button'; r.className = 'r';
        r.innerHTML = '<span><span class="nm"></span><small></small></span><em></em>';
        r.querySelector('.nm').textContent = n.name; r.querySelector('small').textContent = T.lvl + ' ' + n.lvl + ' · ' + T3.tov + ' ' + mny(n.tov) + (n.par && n.par !== '__root' ? ' · ' + T.up + ' ' + n.par : '');
        r.querySelector('em').textContent = T3.under + ' ' + sc2[n.id];
        r.addEventListener('click', function () { pick(n); });
        wk.appendChild(r);
      });
      wk.querySelector('.x').addEventListener('click', wkClose);
      wk.classList.add('on'); wkB.classList.add('on'); card.classList.remove('on'); fit(); kick();
    });

    /* ---- pulses: several at a time; referral (green, up the chain to you), top-up (orange, up the chain), went down / closed (red flash), new partner (white flash) ---- */
    var flows = [], RP = null;
    var startFlow = function (it, now, fast) {
      var n = it.n; if (!n) return; ensure(n);
      var b = it.b || it.lbl, s = it.s || (T2.ref + ' · ' + T2.from + ' ' + n.name), kind = it.kind || 'ref';
      if (kind === 'down' || kind === 'close' || kind === 'new') {
        var tg = chainOf(n).filter(vis)[0] || root; flows.push({ pt: 1, n: n, tg: tg, t0: now, kind: kind, b: b, s: s }); return;
      }
      var ch = chainOf(n); if (!ch.every(vis)) { ch.forEach(function (m) { m.xv = true; ensure(m); }); dirty = true; }
      flows.push({ n: n, ch: ch, t0: now, seg: fast ? 230 : 650, kind: kind, b: b, s: s });
    };
    var bubHtml = function (ic, b, s) { return '<span class="ic">' + ic + '</span><span class="tx"><b>' + esc3(b) + '</b><small>' + esc3(s) + '</small></span>'; };
    var stepFlow = function (f, now) {
      if (f.pt) {
        var p = P[f.tg.id]; if (!p) return (now - f.t0) < 3000;
        var a = 1 - (now - f.t0) / 1500; if (a <= 0) return false;
        if (!f.bub) { f.bub = 1; bubble(p.X, p.Y - 22, bubHtml(f.kind === 'new' ? '★' : '▼', f.b, f.s), f.kind === 'new' ? 'o' : 'r'); }
        var r = (14 + 22 * (1 - a)) * Math.max(.6, p.f * zoom); g.globalAlpha = a; g.drawImage(f.kind === 'new' ? FL.o : FLR, p.X - r, p.Y - r, r * 2, r * 2); g.globalAlpha = 1;
        return true;
      }
      var k = (now - f.t0) / f.seg, i = Math.floor(k), t = k - i, og = f.kind === 'dep';
      if (i >= f.ch.length - 1) {
        var rpp = P[root.id]; if (rpp) { flash(rpp, 1, og, og ? 1.3 : 2.4); bubble(rpp.X, rpp.Y - 30 * Math.max(.6, rpp.f * zoom), bubHtml('▲', f.b, f.s), og ? 'o' : ''); }
        return false;
      }
      var B = P[f.ch[i].id], A = P[f.ch[i + 1].id]; if (!A || !B) return true;
      var curve = f.ch[i].par === '__root', mx = (A.X + B.X) / 2, my = (A.Y + B.Y) / 2 - 30 * A.f * zoom;
      var e = t * t * (3 - 2 * t), u = 1 - e;
      var x = curve ? e * e * A.X + 2 * u * e * mx + u * u * B.X : B.X + (A.X - B.X) * e, y = curve ? e * e * A.Y + 2 * u * e * my + u * u * B.Y : B.Y + (A.Y - B.Y) * e;
      if (i === 0 && t < .3) flash(B, 1 - t / .3, og, 1.4);
      g.drawImage(og ? SPR.o : SPR.G, x - 13, y - 13, 26, 26);
      return true;
    };

    /* ---- 6. replay of today: every event of the day as a pulse, with a time slider ---- */
    var rp = document.createElement('div'); rp.className = 'csRp';
    rp.innerHTML = '<button type="button" class="pp">▶</button><input type="range" min="0" max="1000" value="0"><span class="tm">00:00</span><span class="ct"></span><button type="button" class="x" aria-label="×">×</button>';
    view.appendChild(rp);
    ['pointerdown', 'wheel'].forEach(function (ev) { rp.addEventListener(ev, function (e) { e.stopPropagation(); }, { passive: true }); });
    var rpIn = rp.querySelector('input'), rpPP = rp.querySelector('.pp'), hm = function (t) { var d = new Date(t); return ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); };
    var rpUi = function () { if (!RP) return; rpPP.textContent = RP.play ? '❚❚' : '▶'; rpIn.value = String(Math.round((RP.vt - RP.t0) / Math.max(1, RP.t1 - RP.t0) * 1000)); rp.querySelector('.tm').textContent = hm(RP.vt);
      rp.querySelector('.ct').textContent = RP.ev.length ? RP.ev.filter(function (e) { return e.f; }).length + ' / ' + RP.ev.length + ' ' + T3.ev : T3.rpN; };
    var rpFire = function (e, now) {
      if (e.kind === 'acc') { if (!accFx) accFx = { t0: now }; var rpp = P[root.id]; if (rpp) setTimeout(function () { bubble(rpp.X, rpp.Y - 30 * Math.max(.6, rpp.f * zoom), bubHtml('▲', e.b, T3.acB)); }, 1150); return; }
      if (flows.length < 14) startFlow(e, now, true);
    };
    var rpOpen = function () {
      var sod = Date.now() - 864e5, ev = []; /* 12.12.2026: replay = the last 24 hours (since the viewer's midnight it was often empty and the slider just ran through) */
      refRows.forEach(function (r) { var t = ltime(r.date), n = byName[r.user]; if (t >= sod && n && n !== root) ev.push({ t: t, kind: 'ref', n: n, b: '+' + (usd(r.amt) ? mny(usd(r.amt)) : fmtO(r.amt)), s: T2.ref + ' · ' + T2.from + ' ' + n.name }); });
      accRows.forEach(function (r) { var t = ltime(r.date); if (t >= sod) ev.push({ t: t, kind: 'acc', b: '+' + (usd(r.amt) ? mny(usd(r.amt)) : fmtO(r.amt)) }); });
      evs.forEach(function (x) { var n = byName[x.n]; if (x.t < sod || !n) return; ev.push(x.k === 'up' ? { t: x.t, kind: 'dep', n: n, b: '+' + mny(x.v), s: T3.dep + ' · ' + n.name } : { t: x.t, kind: x.k, n: n, b: x.k === 'close' ? T3.clB : '−' + mny(x.v), s: n.name }); });
      NW.forEach(function (n, i) { ev.push({ t: sod + 6e4 * (i + 1), kind: 'new', n: n, b: T3.nwB, s: n.name }); });
      ev.sort(function (a, b) { return a.t - b.t; });
      var t1 = Date.now(), D = Math.max(12000, Math.min(45000, ev.length * 700));
      RP = { ev: ev, t0: sod, t1: t1, vt: sod, rate: (t1 - sod) / D, play: !!ev.length, last: 0 };
      flows = []; rp.classList.add('on'); rpB.classList.add('on'); rpUi(); kick();
    };
    var rpClose = function () { RP = null; flows = []; rp.classList.remove('on'); rpB.classList.remove('on'); };
    rpB.addEventListener('click', function () { if (RP) rpClose(); else rpOpen(); });
    rp.querySelector('.x').addEventListener('click', rpClose);
    rpPP.addEventListener('click', function () { if (!RP) return; if (RP.vt >= RP.t1) { RP.vt = RP.t0; RP.ev.forEach(function (e) { e.f = 0; }); } RP.play = !RP.play; RP.last = 0; rpUi(); kick(); });
    rpIn.addEventListener('input', function () { if (!RP) return; RP.vt = RP.t0 + (RP.t1 - RP.t0) * (+rpIn.value) / 1000; RP.ev.forEach(function (e) { e.f = e.t <= RP.vt ? 1 : 0; }); flows = []; RP.last = 0; rpUi(); });
    var rpStep = function (now) {
      if (!RP.play) return;
      var dt = RP.last ? Math.min(100, now - RP.last) : 0; RP.last = now; RP.vt = Math.min(RP.t1, RP.vt + dt * RP.rate);
      RP.ev.forEach(function (e) { if (!e.f && e.t <= RP.vt) { e.f = 1; rpFire(e, now); } });
      if (RP.vt >= RP.t1) RP.play = false;
      rpUi();
    };

    flowDraw = function (now) {
      accRun(now); drawRing();
      if (RM) return;
      if (RP) rpStep(now);
      else if (queue.length && !flows.length) {
        if (!next) next = now + 2500;
        if (now >= next) { var it = queue.shift(); next = now + 3500; if (it.k !== 'ev') { seen[it.k] = 1; try { localStorage.setItem(SK, JSON.stringify(seen)); } catch (e) {} } startFlow(it, now, false); }
      }
      if (flows.length) flows = flows.filter(function (f) { return stepFlow(f, now); });
    };
  })();

  var loop = function (now) {
    raf = 0;
    if (!visible || document.hidden) return;
    if (!drag && now - lastF < (LITE ? 40 : 32)) { raf = requestAnimationFrame(loop); return; }
    lastF = now;
    var k = .14, mv = Math.abs(tc[0] - cam[0]) + Math.abs(tc[1] - cam[1]) + Math.abs(tc[2] - cam[2]) > .3 || Math.abs(tz - zoom) > .002;
    if (mv) { cam = [cam[0] + (tc[0] - cam[0]) * k, cam[1] + (tc[1] - cam[1]) * k, cam[2] + (tc[2] - cam[2]) * k]; zoom += (tz - zoom) * k; dirty = true; }
    if (dirty) { layoutDom(); dirty = false; }
    draw(now);
    if (!RM || mv) raf = requestAnimationFrame(loop);
  };
  var kick = function () { dirty = true; if (!raf) raf = requestAnimationFrame(loop); };

  /* ---------- card ---------- */
  var money = function (v) { return '$' + (Math.round(v * 100) / 100).toLocaleString('en-US'); };
  var showCard = function (n) {
    var isR = n === root, dn = desc(n);
    q('.csCard .k').textContent = isR ? T.you : T.lvl + ' ' + n.lvl;
    q('.csCard .nm').textContent = n.name;
    var s = q('.csCard .stt'); s.textContent = '● ' + (n.act ? T.act : T.inact); s.style.color = n.act ? '#34d399' : '#8d8d97'; s.style.display = isR ? 'none' : '';
    if (!isR && (n.inc || n.incO)) s.textContent += '   ▲ ' + (n.inc ? money(n.inc) : n.incO);
    var gd = q('.csCard .g'); gd.textContent = '';
    (isR ? [[T.tov, money(root.tov)], [T.kids, String(N.length - 1)]] : [[T.dep, money(n.dep)], [T.tov, money(n.tov)], [T.bonus, money(n.pr)], [T.kids, String(n.kids)]]).forEach(function (r) {
      var d = document.createElement('div'); d.textContent = r[0]; var b = document.createElement('b'); b.textContent = r[1]; d.appendChild(b); gd.appendChild(d); });
    var up = q('.csCard .upl'); up.textContent = isR ? '' : T.reg + ' ' + n.reg + (n.par && n.par !== '__root' ? ' · ' + T.up + ' ' + n.par : ''); up.style.display = isR ? 'none' : '';
    if (isR && devRows) {
      up.style.display = 'block';
      devRows().forEach(function (r) { var d = document.createElement('span'); d.style.cssText = 'display:flex;justify-content:space-between;gap:10px;padding:3px 0;border-top:1px solid rgba(255,255,255,.06)';
        var a = document.createElement('span'); a.textContent = r[0]; var b = document.createElement('b'); b.style.color = /●/.test(r[1]) ? (/online|онлайн/.test(r[1]) ? '#34d399' : '#ff5a4c') : '#fff'; b.textContent = r[1]; d.appendChild(a); d.appendChild(b); up.appendChild(d); });
    }
    var tb = q('.csCard .tb'); tb.disabled = !dn; tb.classList.toggle('off', team === n.id);
    /* a partner on your deepest open level may have a team below it — those levels are not visible to you, so say that instead of «no team» */
    tb.textContent = !dn ? (n !== root && n.lvl >= maxLvl ? (RU ? 'Его команда — глубже ваших открытых уровней' : 'Their team is below your open levels') : T.noteam) : team === n.id ? T.hide : T.team + ' (' + dn + ')';
    card.classList.add('on');
  };
  var pick = function (n) {
    sel = n.id; tc = n === root ? home.slice() : n.p.slice(); tz = n === root ? 1 : 4.6; view.classList.toggle('zm', n !== root); view.classList.toggle('csFoc', n !== root && !TS);
    showCard(n); kick();
  };
  q('.csCard .tb').addEventListener('click', function () {
    var n = byName[sel]; if (!n) return;
    view.classList.remove('csFoc');
    if (team === n.id) { team = null; TS = null; tz = n === root ? 1 : 1.6; } else { team = n.id; tz = n === root ? 1 : 1.15;
      if (BIG && n !== root) N.filter(function (m) { return !m.el && inTeam(m, n.id); }).sort(function (a, b) { return (b.act - a.act) || b.dep - a.dep; }).slice(0, 120).forEach(ensure);
      /* the team stands out: everyone else dims, the camera frames the partner and the whole team, every name is shown */
      TS = {}; TS[n.id] = 1; var mem = N.filter(function (m) { return m !== n && inTeam(m, n.id); }); mem.forEach(function (m) { TS[m.id] = 1; });
      if (n !== root) { var pts = [n].concat(mem).filter(function (m) { return m.p; }), cx = 0, cy = 0, cz = 0; pts.forEach(function (m) { cx += m.p[0]; cy += m.p[1]; cz += m.p[2]; }); cx /= pts.length; cy /= pts.length; cz /= pts.length;
        var dmax = 0; pts.forEach(function (m) { dmax = Math.max(dmax, Math.hypot(m.p[0] - cx, m.p[1] - cy, m.p[2] - cz)); });
        var R0 = 1; N.forEach(function (m) { if (m.p) R0 = Math.max(R0, Math.hypot(m.p[0], m.p[1], m.p[2])); });
        tc = [cx, cy, cz]; tz = Math.max(1.3, Math.min(4.5, .55 * R0 / Math.max(dmax, R0 * .06))); }
    }
    showCard(n); kick();
  });
  /* «← Общий вид»: back from a zoomed-in partner to the whole constellation */
  var backB = document.createElement('button'); backB.type = 'button'; backB.className = 'csBack'; backB.textContent = RU ? '← Общий вид' : '← Full view'; view.appendChild(backB);
  backB.addEventListener('click', function (e) { e.stopPropagation(); rx = 0; ry = 0; tz = 1; tc = home.slice(); sel = null; team = null; TS = null; card.classList.remove('on'); view.classList.remove('zm', 'csFoc'); kick(); });
  backB.addEventListener('pointerdown', function (e) { e.stopPropagation(); });
  q('.csCard .x').addEventListener('click', function () { view.classList.remove('zm', 'csFoc'); card.classList.remove('on'); sel = null; team = null; TS = null; tc = home.slice(); tz = 1; kick(); });

  /* ---------- controls ---------- */
  q('.csChk input').addEventListener('change', function (e) { only = e.target.checked; fit(); kick(); });
  q('[data-a=zin]').addEventListener('click', function () { tz = Math.min(5, tz * 1.25); kick(); });
  q('[data-a=zout]').addEventListener('click', function () { tz = Math.max(.5, tz / 1.25); kick(); });
  q('[data-a=reset]').addEventListener('click', function () { try { localStorage.removeItem(V3); } catch (e) {} view.classList.remove('zm', 'csFoc'); rx = 0; ry = 0; tz = 1; tc = home.slice(); sel = null; team = null; TS = null; card.classList.remove('on'); kick(); });
  q('[data-a=dim]').textContent = flat ? '3D' : '2D';
  q('[data-a=fs]').title = RU ? 'Во весь экран' : 'Full screen'; q('[data-a=fs]').addEventListener('click', function () { if (window.__phxCsFull) window.__phxCsFull(); });
  var hintUpd = function () { var l = q('.csLg'); if (l && l.lastChild) l.lastChild.textContent = flat ? (RU ? 'Тяните — двигать карту · колесо или два пальца — масштаб · нажмите на звезду' : 'Drag to move · wheel or two fingers to zoom · tap a star') : MOB ? (RU ? 'Один палец — вращать · два пальца — масштаб · нажмите на звезду' : 'One finger to rotate · two fingers to zoom · tap a star') : (RU ? 'Тяните — вращать в любую сторону · Shift или правая кнопка — двигать · колесо — масштаб · вид запоминается' : 'Drag to rotate freely · Shift or right button to move · wheel to zoom · the view is remembered'); };
  hintUpd();
  q('[data-a=dim]').addEventListener('click', function (e) {
    flat = !flat;
    e.currentTarget.textContent = flat ? '3D' : '2D'; setDim(); hintUpd(); rx = 0; ry = 0; tz = 1; sel = null; card.classList.remove('on'); fitted = false; fit(); cam = home.slice(); tc = home.slice(); if (!flat) load3d(); kick();
  });
  q('input[type=text]').addEventListener('keydown', function (e) {
    if (e.key !== 'Enter') return; e.preventDefault();
    var s = e.target.value.trim().toLowerCase(); if (!s) return;
    var n = N.filter(function (m) { return m !== root && m.name.toLowerCase() === s; })[0] || N.filter(function (m) { return m !== root && m.name.toLowerCase().indexOf(s) >= 0; })[0];
    if (n) { ensure(n); if (!vis(n)) { only = false; q('.csChk input').checked = false; fit(); } pick(n); }
  });
  view.addEventListener('pointerdown', function (e) {
    if (e.target.closest && e.target.closest('.csCard')) return;
    ptrs[e.pointerId] = { x: e.clientX, y: e.clientY }; moved = 0;
    var ids = Object.keys(ptrs); if (ids.length === 2) { var a = ptrs[ids[0]], b = ptrs[ids[1]]; pinch = Math.hypot(a.x - b.x, a.y - b.y); }
    drag = { x: e.clientX, y: e.clientY, btn: e.button, sh: e.shiftKey }; view.classList.add('drag');
  });
  view.addEventListener('pointermove', function (e) {
    if (!ptrs[e.pointerId]) return;
    ptrs[e.pointerId] = { x: e.clientX, y: e.clientY };
    var ids = Object.keys(ptrs);
    if (ids.length === 2 && pinch) { var a = ptrs[ids[0]], b = ptrs[ids[1]], d = Math.hypot(a.x - b.x, a.y - b.y); tz = zoom = Math.max(.5, Math.min(5, zoom * d / pinch)); pinch = d; moved += 10; kick(); return; }
    var dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.x = e.clientX; drag.y = e.clientY; moved += Math.abs(dx) + Math.abs(dy);
    if (flat) { var kk = zoom * base || 1; cam = [cam[0] - dx / kk, cam[1] - dy / kk, cam[2]]; tc = cam.slice(); }
    else if (drag.btn === 1 || drag.btn === 2 || drag.sh || e.shiftKey) {
      /* 3D: Shift / right / middle button moves the whole constellation along the screen */
      var k3 = zoom * base || 1, cy3 = Math.cos(ry), sy3 = Math.sin(ry), cx3 = Math.cos(rx), sx3 = Math.sin(rx);
      cam = [cam[0] - (dx * cy3 - dy * sy3 * sx3) / k3, cam[1] - (dy * cx3) / k3, cam[2] - (-dx * sy3 - dy * cy3 * sx3) / k3]; tc = cam.slice();
    }
    else { ry += dx * .008; rx += dy * .006; }
    if (!flat) save3d();
    kick();
  });
  /* 3D view (angle, zoom, position) is remembered on this device */
  var V3 = 'phx3dV:' + root.name, s3t = 0;
  var save3d = function () { clearTimeout(s3t); s3t = setTimeout(function () { try { localStorage.setItem(V3, JSON.stringify({ rx: rx, ry: ry, z: tz, c: cam })); } catch (e) {} }, 300); };
  var load3d = function () { try { var v = JSON.parse(localStorage.getItem(V3) || 'null'); if (v && v.c) { rx = v.rx; ry = v.ry; tz = zoom = v.z || 1; cam = v.c.slice(); tc = v.c.slice(); return true; } } catch (e) {} return false; };
  view.addEventListener('contextmenu', function (e) { if (!flat) e.preventDefault(); });
  var up = function (e) { delete ptrs[e.pointerId]; if (!Object.keys(ptrs).length) { drag = null; pinch = 0; view.classList.remove('drag'); } };
  view.addEventListener('pointerup', up); view.addEventListener('pointercancel', up); view.addEventListener('pointerleave', up);
  view.addEventListener('wheel', function (e) { e.preventDefault(); tz = Math.max(.5, Math.min(5, tz * (e.deltaY < 0 ? 1.12 : 1 / 1.12))); if (!flat) save3d(); kick(); }, { passive: false });

  /* ---------- run only while on screen ---------- */
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { visible = es[0].isIntersecting; if (visible) kick(); }).observe(view);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) kick(); });
  window.addEventListener('resize', function () { size(); kick(); });
  size(); kick();
  /* came from «История → Найти в структуре»: open that partner */
  (function () {
    var f = ''; try { f = sessionStorage.getItem('phxFocus') || ''; sessionStorage.removeItem('phxFocus'); } catch (e) {}
    if (!f && location.hash.indexOf('#phxf=') === 0) f = decodeURIComponent(location.hash.slice(6));
    if (!f || HOME) return; var s = f.toLowerCase();
    var n = N.filter(function (m) { return m !== root && m.name.toLowerCase() === s; })[0]; if (!n) return;
    setTimeout(function () {
      try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
      var ip = q('input[type=text]'); ip.value = n.name;
      ensure(n); if (!vis(n)) { only = false; q('.csChk input').checked = false; fit(); } pick(n);
      var r = view.getBoundingClientRect(); window.scrollTo({ top: Math.max(0, window.pageYOffset + r.top - 90), behavior: 'smooth' });
    }, 700);
  })();
  if (window.__phxCsMount) window.__phxCsMount(sec);
  };
  /* the constellation is not built until the user enters it (see the end of this file): phones open it full screen, computers in place */
  var GATE = true, MOBG = false; try { MOBG = matchMedia('(max-width:1024px), (pointer:coarse)').matches; } catch (e) {}
  if (!HOME && !GATE) return main();
  var go = function () {
    fetch('/partner/', { credentials: 'same-origin' }).then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (h) {
      var d = new DOMParser().parseFromString(h, 'text/html'), m = d.getElementById('modal-structure'); if (!m) return;
      [].forEach.call(d.querySelectorAll('#modal-structure img, .structureLevelsList img'), function (i) { i.remove(); });
      var box = document.createElement('div'); box.hidden = true; box.className = 'phx-csdata';
      box.appendChild(document.importNode(m, true));
      [].forEach.call(d.querySelectorAll('.structureLevelsList'), function (x) { box.appendChild(document.importNode(x, true)); });
      document.body.appendChild(box); main();
    }).catch(function () {});
  };
  var boot = function () {
    if (!HOME) return main();
    /* wait until the dashboard is built (its chart panel exists) */
    var tries = 0; (function w() { if (document.querySelector('.cabContent .chartInfo')) go(); else if (++tries < 30) setTimeout(w, 300); })();
  };
  if (!GATE) return boot();
  /* phones / tablets: a light poster instead of the constellation, so the page scrolls freely and nothing runs in the background;
     opened, the constellation fills the screen; closed, it is hidden and stops drawing */
  var RUg = /^ru/i.test(document.documentElement.lang || ''), G = RUg ? { t: 'Созвездие команды', s: 'Вся ваша структура в 3D и 2D', b: '✦ Войти в созвездие', p: 'партнёров', x: 'Закрыть', l: 'Загрузка…' }
    : { t: 'Team constellation', s: 'Your whole structure in 3D and 2D', b: '✦ Enter the constellation', p: 'partners', x: 'Close', l: 'Loading…' };
  /* phones / tablets: there is no 3D mode there — the poster says so */
  var gst = document.createElement('style');
  gst.textContent = '.phx-cspost::before{content:"";position:absolute;inset:-30px;z-index:0;background:radial-gradient(3px 3px at 48% 40%,#ff9a5c,transparent 5px),radial-gradient(3px 3px at 52% 46%,#ffb07a,transparent 5px),radial-gradient(3px 3px at 45% 52%,#ff8a4c,transparent 5px),radial-gradient(4px 4px at 55% 35%,#ff7a2f,transparent 6px),radial-gradient(3px 3px at 60% 50%,#ffc59a,transparent 5px),radial-gradient(3px 3px at 40% 30%,#ff8a4c,transparent 5px),radial-gradient(3px 3px at 65% 28%,#ff9a5c,transparent 5px),radial-gradient(3px 3px at 35% 60%,#9a9aa4,transparent 5px),radial-gradient(3px 3px at 70% 62%,#9a9aa4,transparent 5px),radial-gradient(30% 35% at 52% 42%,rgba(253,110,40,.35),transparent 70%);filter:blur(5px);opacity:.9}' +
    '.phx-cspost>.pp{position:relative;z-index:1;padding:22px 26px;border-radius:18px;background:rgba(8,8,12,.55);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);border:1px solid rgba(255,255,255,.08)}' +
    '@media (min-width:1025px){.phx-cspost{min-height:560px}}' +
    '.phx-cspost{position:relative;overflow:hidden;min-height:220px;display:flex!important;align-items:center;justify-content:center;text-align:center;padding:26px 18px!important;border-radius:20px!important;background:radial-gradient(60% 70% at 50% 55%,rgba(253,90,10,.28),transparent 70%),radial-gradient(2px 2px at 22% 30%,#ffb07a,transparent 3px),radial-gradient(2px 2px at 70% 22%,#ff8a4c,transparent 3px),radial-gradient(1.5px 1.5px at 80% 70%,#ffc59a,transparent 3px),radial-gradient(1.5px 1.5px at 30% 75%,#ff9a5c,transparent 3px),radial-gradient(2px 2px at 55% 40%,#fff,transparent 3px),linear-gradient(180deg,#120a07,#07070a)!important;border:1px solid rgba(253,110,40,.35)!important}' +
    '.phx-cspost .pp{display:flex;flex-direction:column;align-items:center;gap:8px}.phx-cspost .pp b{font-size:20px;color:#fff}.phx-cspost .pp span{font:13px/1.4 Arial,sans-serif;color:#c9c9d1;max-width:300px}.phx-cspost .pp em{font:700 12px Arial,sans-serif;font-style:normal;color:#ffb07a}' +
    '.phx-cspost .go{margin-top:8px;height:46px;padding:0 22px;border:0;border-radius:13px;background:linear-gradient(135deg,#ff7a1f,#fd4b03);color:#fff;font:700 14px Arial,sans-serif;box-shadow:0 10px 24px -10px rgba(253,75,3,.9);cursor:pointer}' +
    '.phx-csfs{position:fixed;inset:0;z-index:2147483000;display:none;flex-direction:column;padding:10px;padding-top:max(10px,env(safe-area-inset-top));padding-bottom:max(10px,env(safe-area-inset-bottom));background:#050507}.phx-csfs.on{display:flex}' +
    '.phx-csfs>.phx-cs{flex:1 1 auto;min-height:0;margin:0!important;width:100%!important;max-width:100%!important;box-sizing:border-box;display:flex!important;flex-direction:column;gap:10px;padding:12px!important;position:relative}.phx-csfs>.phx-cs .csV{flex:1 1 auto;height:auto!important;min-height:320px}' +
    '.phx-csfs>.xx{position:absolute;top:max(14px,env(safe-area-inset-top));right:14px;z-index:5;width:42px;height:42px;border-radius:50%;border:1px solid rgba(255,255,255,.2);background:rgba(10,10,14,.85);color:#fff;font:400 24px/1 Arial,sans-serif;cursor:pointer}' +
    '.phx-csfs>.phx-cs .csH{padding-right:52px}.phx-csfs .ld{margin:auto;font:13px Arial,sans-serif;color:#a9a9b3}html.phx-csopen,html.phx-csopen body{overflow:hidden!important}';
  document.head.appendChild(gst);
  var post = document.createElement('section'); post.className = 'cabPanel phx-cs phx-cspost'; post.setAttribute('translate', 'no');
  post.innerHTML = '<div class="pp"><b></b><em></em><span></span><button type="button" class="go"></button></div>';
  post.querySelector('b').textContent = G.t; post.querySelector('span').textContent = G.s; post.querySelector('.go').textContent = G.b;
  var cnt = document.querySelectorAll('#modal-structure .structureList li[data-name]').length; if (cnt) post.querySelector('em').textContent = cnt + ' ' + G.p;
  var fs = document.createElement('div'); fs.className = 'phx-csfs'; fs.innerHTML = '<button type="button" class="xx">×</button><div class="ld"></div>';
  fs.querySelector('.xx').setAttribute('aria-label', G.x); fs.querySelector('.ld').textContent = G.l; document.body.appendChild(fs);
  var booted = false, pend = '', live = null;
  var find = function (nm) { var ip = live && live.querySelector('.csTools input[type=text]'); if (!ip || !nm) return; ip.value = nm; setTimeout(function () { ip.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true })); }, 400); };
  var open = function () {
    if (!MOBG) { if (!booted) { booted = true; post.querySelector('.go').textContent = G.l; post.querySelector('.go').disabled = true; boot(); } return; }
    fs.classList.add('on'); document.documentElement.classList.add('phx-csopen');
    if (!booted) { booted = true; boot(); } else window.dispatchEvent(new Event('resize'));
  };
  /* full screen: phones get the browser's own full screen over the open constellation, computers move it into the full-screen layer and back */
  var ph = null, nfs = function () { return document.fullscreenElement || document.webkitFullscreenElement; };
  var exitN = function () { try { if (nfs()) (document.exitFullscreen || document.webkitExitFullscreen).call(document); } catch (e) {} };
  var reqN = function () { try { var r = fs.requestFullscreen || fs.webkitRequestFullscreen; if (r) { var p = r.call(fs); if (p && p.catch) p.catch(function () {}); } } catch (e) {} };
  var rsz = function (ms) { setTimeout(function () { window.dispatchEvent(new Event('resize')); }, ms || 60); };
  var close = function () {
    exitN(); fs.classList.remove('on'); document.documentElement.classList.remove('phx-csopen');
    if (!MOBG && live && ph && live.parentNode === fs) { ph.parentNode.replaceChild(live, ph); ph = null; }
    rsz();
  };
  window.__phxCsFull = function () {
    if (!live) return;
    if (MOBG) { if (nfs()) exitN(); else reqN(); rsz(250); return; }
    if (live.parentNode === fs) { close(); return; }
    var ld = fs.querySelector('.ld'); if (ld) ld.remove();
    ph = document.createElement('div'); live.parentNode.replaceChild(ph, live); fs.appendChild(live);
    fs.classList.add('on'); document.documentElement.classList.add('phx-csopen'); reqN(); rsz();
  };
  document.addEventListener('fullscreenchange', function () { rsz(150); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && fs.classList.contains('on') && !MOBG) close(); });
  fs.querySelector('.xx').addEventListener('click', close);
  post.querySelector('.go').addEventListener('click', open);
  window.__phxCsMount = function (sec) {
    live = sec;
    if (!MOBG) { if (post.parentNode) { post.parentNode.replaceChild(sec, post); } setTimeout(function () { window.dispatchEvent(new Event('resize')); }, 30); if (pend) { find(pend); pend = ''; } return; }
    var ld = fs.querySelector('.ld'); if (ld) ld.remove(); fs.appendChild(sec);
    setTimeout(function () { window.dispatchEvent(new Event('resize')); }, 30);
    if (pend) { find(pend); pend = ''; }
  };
  /* other blocks («найти в созвездии»): open it and look the partner up */
  window.__phxCsOpen = function (nm) { if (live) { open(); find(nm); if (!MOBG) live.scrollIntoView({ behavior: 'smooth', block: 'center' }); } else { pend = nm || ''; open(); } };
  var put = function () {
    var content = document.querySelector('.cabContent'); if (!content) return false;
    if (HOME) { var sl = content.querySelector('.chartInfo'); if (!sl) return false; sl.parentNode.insertBefore(post, sl); sl.style.setProperty('display', 'none', 'important'); post.classList.add('phx-cshome'); }
    else content.insertBefore(post, content.firstChild);
    return true;
  };
  var pt = 0; (function w2() { if (!put() && ++pt < 30) setTimeout(w2, 300); })();
  /* came from «Найти в структуре»: open right away */
  var wantF = false; try { wantF = !!sessionStorage.getItem('phxFocus') || location.hash.indexOf('#phxf=') === 0; } catch (e) {}
  if (wantF && !HOME) setTimeout(open, 300);
})();
