/* PHOINEXES · «Регистрация» (test build): one clean card in three sections, live checks for every field, password strength and match,
   Telegram cleaned to @username, the sponsor shown as a plate, the financial code with auto-advance / show-hide and a «saved it» tick,
   the button explains what is missing, and a «what you get» side panel. Everything is sent only by the site's own form. */
(function () {
  if (!/^\/signup\/?$/.test(location.pathname)) return;
  var fm = document.querySelector('form.regForm'); if (!fm || fm.__phxSu) return; fm.__phxSu = true;
  var R = document.documentElement, RU = /^ru/i.test(R.lang || '') || /RU/.test((document.querySelector('.langHead') || {}).textContent || '');
  R.classList.add('phx-su');
  var T = RU ? {
    s1: 'Личные данные', s2: 'Аккаунт', s3: 'Финансовый код', prog: 'Заполнено', of: 'из',
    ok: '✓', need: 'Заполните поле', name: 'Только буквы, от 2 символов', mail: 'Проверьте e-mail — пример: name@mail.com', tmp: 'Одноразовая почта не принимается — укажите обычный e-mail', phone: 'Номер слишком короткий',
    user: 'Латиница, цифры, «_» и «-», от 3 до 30 символов', pw: ['Слишком короткий — от 6 символов', 'Слабый', 'Средний', 'Надёжный'], pwT: 'Надёжность пароля',
    rp: 'Пароли не совпадают', rpOk: 'Пароли совпадают', tg: 'Telegram — по желанию', tgOpt: ' (по желанию)', tgFix: 'исправлено на',
    sp: 'Вас пригласил', spNo: 'Кто вас пригласил? Введите логин спонсора', pin: 'Введите все 6 цифр', pinShow: 'Показать', pinHide: 'Скрыть',
    saved: 'Я записал(а) финансовый код — восстановить его нельзя', agree: 'Примите пользовательское соглашение', miss: 'Проверьте поля:', go: 'Поправить →',
    sideH: 'Что вы получаете', b1: 'Инвестиционные планы', b1t: 'NOVA, HELIX, QUANTUM, TITAN, GENESIS, ELYSIUM — от 0.7% до 5% в день, старт от $10',
    b2: 'Партнёрская программа', b2t: 'Доход с депозитов вашей структуры — до 50 уровней с ростом ранга', b3: 'Вывод в USDT и криптовалюте', b3t: 'BEP20, TRC20, ERC20, BTC, ETH, SOL, TON и другие',
    b4: 'Поддержка онлайн', b4t: 'Чат поддержки на сайте и Telegram-канал компании', tgc: 'Telegram-канал →', have: 'Уже есть аккаунт? Войти →'
  } : {
    s1: 'Personal details', s2: 'Account', s3: 'Financial code', prog: 'Filled', of: 'of',
    ok: '✓', need: 'Fill in this field', name: 'Letters only, at least 2', mail: 'Check the e-mail — e.g. name@mail.com', tmp: 'Temporary e-mail addresses are not accepted — use a regular one', phone: 'The number is too short',
    user: 'Latin letters, digits, «_» and «-», 3 to 30 characters', pw: ['Too short — at least 6 characters', 'Weak', 'Medium', 'Strong'], pwT: 'Password strength',
    rp: 'Passwords do not match', rpOk: 'Passwords match', tg: 'Telegram — optional', tgOpt: ' (optional)', tgFix: 'changed to',
    sp: 'Invited by', spNo: 'Who invited you? Enter your sponsor login', pin: 'Enter all 6 digits', pinShow: 'Show', pinHide: 'Hide',
    saved: 'I wrote the financial code down — it cannot be restored', agree: 'Accept the user agreement', miss: 'Check the fields:', go: 'Fix →',
    sideH: 'What you get', b1: 'Investment plans', b1t: 'NOVA, HELIX, QUANTUM, TITAN, GENESIS, ELYSIUM — 0.7% to 5% a day, from $10',
    b2: 'Partner program', b2t: 'Income from your structure’s deposits — up to 50 levels as your rank grows', b3: 'Withdrawals in USDT and crypto', b3t: 'BEP20, TRC20, ERC20, BTC, ETH, SOL, TON and more',
    b4: 'Online support', b4t: 'Support chat on the site and the company Telegram channel', tgc: 'Telegram channel →', have: 'Have an account? Log in →'
  };
  var q = function (n) { return fm.querySelector('[name="SignupForm[' + n + ']"]'); };
  var F = { first_name: q('first_name'), last_name: q('last_name'), email: q('email'), phone: q('phone'), username: q('username'), password: q('password'), password_repeat: q('password_repeat'), telegram: q('telegram'), referral: q('referral') };
  var pins = [].slice.call(fm.querySelectorAll('input[name^="SignupForm[pin]"]')), agree = fm.querySelector('#agree-signup'), sb = fm.querySelector('button[type=submit]');
  var parts = [].slice.call(fm.querySelectorAll(':scope > .formContent')), cr = fm.querySelector('.checkRow');

  /* card + section heads + progress */
  var card = document.createElement('div'); card.className = 'phx-suc';
  var head = document.createElement('div'); head.className = 'phx-suh';
  var h1 = document.querySelector('.signTitle .heroTitle');
  head.innerHTML = '<div class="tt"></div><div class="pg"><span></span><b></b></div>';
  head.querySelector('.tt').textContent = h1 ? h1.textContent.trim() : (RU ? 'Регистрация' : 'Sign up');
  fm.parentNode.insertBefore(card, fm); card.appendChild(head); card.appendChild(fm);
  var sec = function (el, n, t) { if (!el) return; var h = document.createElement('div'); h.className = 'phx-sus'; h.innerHTML = '<i></i><b></b>'; h.querySelector('i').textContent = n; h.querySelector('b').textContent = t; el.parentNode.insertBefore(h, el); el.classList.add('phx-sub'); };
  sec(parts[0], 1, T.s1); sec(parts[1], 2, T.s2); sec(cr || (pins[0] && pins[0].closest('.formItem')), 3, T.s3);

  /* side panel «what you get» */
  var side = document.createElement('aside'); side.className = 'phx-sua';
  side.innerHTML = '<div class="h"></div>' + [['◆', T.b1, T.b1t], ['★', T.b2, T.b2t], ['↑', T.b3, T.b3t], ['✆', T.b4, T.b4t]].map(function (x) { return '<div class="it"><i>' + x[0] + '</i><div><b></b><span></span></div></div>'; }).join('') + '<div class="ln"><a class="tg" href="https://t.me/phoinexesofficial" target="_blank" rel="noopener"></a><a class="lg" href="/login/"></a></div>';
  side.querySelector('.h').textContent = T.sideH;
  [[T.b1, T.b1t], [T.b2, T.b2t], [T.b3, T.b3t], [T.b4, T.b4t]].forEach(function (x, i) { var it = side.querySelectorAll('.it')[i]; it.querySelector('b').textContent = x[0]; it.querySelector('span').textContent = x[1]; });
  side.querySelector('.tg').textContent = T.tgc; side.querySelector('.lg').textContent = T.have;
  /* quote of the day before the big step */
  var QQ = [
    ['Robert Kiyosaki', 'The single most powerful asset we all have is our mind.', 'Самый сильный актив, который есть у каждого из нас, — это наш разум.'],
    ['Robert Kiyosaki', "It's not how much money you make, but how much money you keep.", 'Важно не то, сколько денег вы зарабатываете, а то, сколько сохраняете.'],
    ['Warren Buffett', "Someone's sitting in the shade today because someone planted a tree a long time ago.", 'Кто-то сидит сегодня в тени, потому что кто-то давно посадил дерево.'],
    ['Lao Tzu', 'The journey of a thousand miles begins with one step.', 'Путь в тысячу ли начинается с первого шага.'],
    ['Benjamin Franklin', 'An investment in knowledge pays the best interest.', 'Вложения в знания приносят наибольший доход.'],
    ['Napoleon Hill', 'Whatever the mind can conceive and believe, it can achieve.', 'Всё, что разум может представить и во что может поверить, он может достичь.'],
    ['Jim Rohn', 'Formal education will make you a living; self-education will make you a fortune.', 'Образование даст вам на жизнь, самообразование — состояние.'],
    ['Henry Ford', "Whether you think you can, or you think you can't — you're right.", 'Думаете, что можете, или думаете, что не можете, — вы правы в обоих случаях.'],
    ['Walt Disney', 'The way to get started is to quit talking and begin doing.', 'Чтобы начать, нужно перестать говорить и начать делать.']
  ];
  var qi = Math.floor(Date.now() / 864e5) % QQ.length; /* one quote a day, the next one from midnight (London) */
  var qb = document.createElement('div'); qb.className = 'phx-suq';
  qb.innerHTML = '<div class="qh"><span></span></div><p></p><b></b>';
  qb.querySelector('.qh span').textContent = RU ? 'Цитата дня — перед большим шагом' : 'Quote of the day — before a big step';
  var qput = function () { var q = QQ[qi]; qb.querySelector('p').textContent = '«' + (RU ? q[2] : q[1]) + '»'; qb.querySelector('b').textContent = '— ' + q[0]; qb.classList.remove('on'); void qb.offsetWidth; qb.classList.add('on'); };
  qput(); side.insertBefore(qb, side.querySelector('.ln'));
  /* support contact */
  var sTg = (document.querySelector('.fixedSocials2 a[href*="t.me"]') || {}).href || 'https://t.me/phoinexessupportreserve';
  var sp = document.createElement('div'); sp.className = 'phx-suh2';
  sp.innerHTML = '<b></b><span></span><div class="bt"><button type="button" class="ch"></button><a class="tq" target="_blank" rel="noopener"></a></div>';
  sp.querySelector('b').textContent = RU ? 'Нужна помощь с регистрацией?' : 'Need help signing up?';
  sp.querySelector('span').textContent = RU ? 'Поддержка ответит в чате на сайте или в Telegram' : 'Support will answer in the site chat or on Telegram';
  sp.querySelector('.ch').textContent = RU ? '💬 Чат поддержки' : '💬 Support chat';
  sp.querySelector('.ch').addEventListener('click', function () { if (window.jivo_api) jivo_api.open(); else window.open(sTg, '_blank'); });
  sp.querySelector('.tq').href = sTg; sp.querySelector('.tq').textContent = '✈ @' + sTg.replace(/\/+$/, '').split('/').pop();
  side.insertBefore(sp, side.querySelector('.ln'));
  var wrap = document.createElement('div'); wrap.className = 'phx-suw'; card.parentNode.insertBefore(wrap, card); wrap.appendChild(card); wrap.appendChild(side);

  /* a hint line under every field */
  if (F.telegram) { F.telegram.removeAttribute('required'); F.telegram.removeAttribute('aria-required'); var tgL = (F.telegram.closest('.formItem') || {}).querySelector ? F.telegram.closest('.formItem').querySelector('.itemLabel') : null; if (tgL && tgL.textContent.indexOf(T.tgOpt.trim()) < 0) tgL.appendChild(document.createTextNode(T.tgOpt)); }
  Object.keys(F).forEach(function (k) { var i = F[k]; if (i) { i.removeAttribute('maxlength'); i.removeAttribute('minlength'); i.removeAttribute('pattern'); } });
  var hint = function (inp) { if (!inp) return null; var c = inp.closest('.formItem') || inp.parentNode, h = c.querySelector(':scope > .phx-sv'); if (!h) { h = document.createElement('div'); h.className = 'phx-sv'; c.appendChild(h); } return h; };
  var put = function (inp, st, txt) { var h = hint(inp); if (!h) return; h.className = 'phx-sv ' + (st || ''); h.textContent = txt || ''; var ic = inp.closest('.inputContainer'); if (ic) { ic.classList.toggle('phx-ok', st === 'ok'); ic.classList.toggle('phx-bad', st === 'bad'); } };
  var touched = {};

  /* password strength meter */
  var pm = document.createElement('div'); pm.className = 'phx-pwm'; pm.innerHTML = '<span></span><div><i></i><i></i><i></i></div><b></b>'; pm.querySelector('span').textContent = T.pwT;
  if (F.password) { var pc = F.password.closest('.formItem'); pc.appendChild(pm); }
  var score = function (p) { if (p.length < 6) return 0; var s = 0; if (p.length >= 8) s++; if (p.length >= 12) s++; if (/[a-z]/.test(p) && /[A-Z]/.test(p)) s++; if (/\d/.test(p)) s++; if (/[^A-Za-z0-9]/.test(p)) s++; return s <= 1 ? 1 : s <= 3 ? 2 : 3; };

  /* sponsor plate */
  var spP = document.createElement('div'); spP.className = 'phx-spn';
  if (F.referral) F.referral.closest('.formItem').insertBefore(spP, F.referral.closest('.formItem').firstChild);

  /* Telegram: links and «@name» become a plain username (04.12.2026: the site rejected the «@» — so it is removed) */
  var tgClean = function (v) { v = String(v || '').trim(); var m = /(?:t\.me|telegram\.me)\/([A-Za-z0-9_]{3,})/i.exec(v); if (m) v = m[1]; v = v.replace(/@/g, '').replace(/\s+/g, ''); return v; };
  if (F.telegram) F.telegram.addEventListener('blur', function () { var a = F.telegram.value, b = tgClean(a); if (a && b !== a) { F.telegram.value = b; F.telegram.dispatchEvent(new Event('input', { bubbles: true })); F.telegram.dispatchEvent(new Event('change', { bubbles: true })); } });

  /* financial code: auto-advance, back on Backspace, paste of 6 digits, show / hide, «saved it» tick */
  pins.forEach(function (p, i) {
    p.setAttribute('inputmode', 'numeric'); p.setAttribute('autocomplete', 'off');
    p.addEventListener('input', function () { var v = String(p.value || '').replace(/\D/g, ''); if (v.length > 1) { if (v.length >= pins.length - i) { v.split('').slice(0, pins.length - i).forEach(function (d, k) { pins[i + k].value = d; }); (pins[Math.min(pins.length - 1, i + v.length - 1)]).focus(); check(); return; } v = v.slice(-1); } p.value = v; if (v && pins[i + 1]) pins[i + 1].focus(); check(); });
    p.addEventListener('keydown', function (e) { if (e.key === 'Backspace' && !p.value && pins[i - 1]) { pins[i - 1].focus(); pins[i - 1].value = ''; e.preventDefault(); check(); } if (e.key === 'ArrowLeft' && pins[i - 1]) pins[i - 1].focus(); if (e.key === 'ArrowRight' && pins[i + 1]) pins[i + 1].focus(); });
    p.addEventListener('paste', function (e) { var t = ((e.clipboardData || window.clipboardData) || { getData: function () { return ''; } }).getData('text').replace(/\D/g, ''); if (t.length > 1) { e.preventDefault(); t.split('').slice(0, pins.length - i).forEach(function (d, k) { pins[i + k].value = d; }); pins[Math.min(pins.length - 1, i + t.length - 1)].focus(); check(); } });
  });
  var pinBox = pins[0] && pins[0].closest('.codeInput'), shown = true;
  var eye = document.createElement('button'); eye.type = 'button'; eye.className = 'phx-pine'; eye.textContent = T.pinHide;
  if (pinBox) { pinBox.parentNode.insertBefore(eye, pinBox.nextSibling); eye.addEventListener('click', function () { shown = !shown; pins.forEach(function (p) { p.type = shown ? 'number' : 'password'; }); eye.textContent = shown ? T.pinHide : T.pinShow; }); }
  var sv = document.createElement('label'); sv.className = 'phx-pins'; sv.innerHTML = '<input type="checkbox"><span></span>'; sv.querySelector('span').textContent = T.saved;
  var note = cr && cr.querySelector('.codeItem .formNote'); if (note) note.parentNode.insertBefore(sv, note.nextSibling); else if (pinBox) pinBox.parentNode.appendChild(sv);
  var svB = sv.querySelector('input');

  /* the checks */
  var RX = { name: /^[\p{L}][\p{L}\s'’.-]{1,}$/u, mail: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, user: /^[A-Za-z0-9_-]{3,30}$/, tg: /^@[A-Za-z0-9_]{5,32}$/ };
  var probs = [];
  var check = function () {
    probs = []; var fill = 0, all = 0;
    var one = function (k, inp, ok, bad, okTxt) { if (!inp) return; all++; var v = String(inp.value || '').trim(); if (v) fill++; var st = !v ? '' : ok(v) ? 'ok' : 'bad'; if (!v) { if (touched[k]) { put(inp, 'bad', T.need); probs.push([inp, T.need]); } else put(inp, '', ''); if (!touched[k]) probs.push([inp, T.need]); return; } put(inp, st, st === 'ok' ? (okTxt || T.ok) : bad); if (st === 'bad') probs.push([inp, bad]); };
    one('first_name', F.first_name, function (v) { return v.length > 0; }, T.need);
    one('last_name', F.last_name, function (v) { return v.length > 0; }, T.need);
    /* 04.12.2026: throwaway mailboxes (used for fake sign-ups) are refused */
    var TMP = /@(?:[\w-]+\.)*(?:euploading\.com|eupladdaoading\.com|mailinator\.com|guerrillamail\.(?:com|net|org|info|biz|de)|sharklasers\.com|grr\.la|10minutemail\.(?:com|net)|temp-mail\.(?:org|io)|tempmail\.(?:com|net|plus|dev)|tempmailo\.com|tempail\.com|tempr\.email|yopmail\.(?:com|net|fr)|trashmail\.(?:com|de|net)|getnada\.com|nada\.email|dispostable\.com|maildrop\.cc|mohmal\.com|emailondeck\.com|fakeinbox\.com|throwawaymail\.com|mintemail\.com|mail\.tm|1secmail\.(?:com|org|net)|moakt\.com|discard\.email|spamgourmet\.com|burnermail\.io|mailnesia\.com|mytemp\.email|tmpmail\.(?:org|net)|minuteinbox\.com|emailfake\.com|tmail\.ws|inboxkitten\.com|33mail\.com|guerrillamailblock\.com|spambox\.us|mailpoof\.com|linshiyouxiang\.net|tempinbox\.com)$/i;
    one('email', F.email, function (v) { return RX.mail.test(v) && !TMP.test(v); }, TMP.test(String((F.email && F.email.value) || '').trim()) ? T.tmp : T.mail);
    one('phone', F.phone, function (v) { return /\d/.test(v); }, T.phone);
    one('username', F.username, function (v) { return v.length > 0; }, T.need);
    if (F.password) {
      all++; var p = F.password.value; if (p) fill++; var s = score(p);
      pm.className = 'phx-pwm s' + (p ? s : 'x'); pm.querySelector('b').textContent = p ? T.pw[s] : '';
      if (!p) { put(F.password, touched.password ? 'bad' : '', touched.password ? T.need : ''); probs.push([F.password, T.need]); } else put(F.password, 'ok', '');
    }
    if (F.password_repeat) {
      all++; var r = F.password_repeat.value; if (r) fill++;
      if (!r) { put(F.password_repeat, touched.password_repeat ? 'bad' : '', touched.password_repeat ? T.need : ''); probs.push([F.password_repeat, T.need]); }
      else if (r !== (F.password ? F.password.value : '')) { put(F.password_repeat, 'bad', T.rp); probs.push([F.password_repeat, T.rp]); } else put(F.password_repeat, 'ok', '✓ ' + T.rpOk);
    }
    /* Telegram is optional: never blocks the button and is not counted in the progress */
    if (F.telegram) { var tv = String(F.telegram.value || '').trim(); put(F.telegram, tv ? 'ok' : '', tv ? T.ok : T.tg); }
    if (F.referral) {
      /* 07.12.2026: sponsor is optional — empty when the visitor did not come by a referral link */
      var rv = F.referral.value.trim(); if (rv) { all++; fill++; }
      spP.style.setProperty('display', rv ? '' : 'none', rv ? '' : 'important'); spP.className = 'phx-spn' + (rv ? ' on' : ''); spP.innerHTML = rv ? '<i>✓</i><span></span><b></b>' : '';
      if (rv) { spP.querySelector('span').textContent = T.sp + ':'; spP.querySelector('b').textContent = rv; }
    }
    if (pins.length) { all++; var pf = pins.every(function (x) { return /^\d$/.test(String(x.value)); }); if (pf) fill++; else probs.push([pins[0], T.pin]); if (pinBox) pinBox.classList.toggle('phx-ok', pf); }
    all++; if (svB.checked) fill++; else probs.push([svB, T.saved]);
    if (agree) { all++; if (agree.checked) fill++; else probs.push([agree, T.agree]); }
    head.querySelector('.pg span').style.setProperty('--p', (fill / all * 100).toFixed(1) + '%'); head.querySelector('.pg b').textContent = T.prog + ' ' + fill + ' ' + T.of + ' ' + all;
    if (sb) sb.classList.toggle('phx-off2', probs.length > 0);
  };
  Object.keys(F).forEach(function (k) { var inp = F[k]; if (!inp) return; inp.addEventListener('input', check); inp.addEventListener('change', check); inp.addEventListener('blur', function () { touched[k] = true; check(); }); });
  svB.addEventListener('change', check); if (agree) agree.addEventListener('change', check);
  check(); setTimeout(check, 800); setTimeout(check, 2500);

  /* the button: when something is missing it lists it and goes to the first one (the site's own checks still run after) */
  var box = document.createElement('div'); box.className = 'phx-sum'; if (sb) sb.parentNode.insertBefore(box, sb);
  document.addEventListener('submit', function (e) {
    if (e.target !== fm) return; if (F.telegram && /@|\s|t\.me/i.test(F.telegram.value)) F.telegram.value = tgClean(F.telegram.value); Object.keys(F).forEach(function (k) { touched[k] = true; }); check();
    if (!probs.length) { box.innerHTML = ''; return; }
    e.preventDefault(); e.stopPropagation(); if (e.stopImmediatePropagation) e.stopImmediatePropagation();
    var seen = [], L = probs.filter(function (p) { if (seen.indexOf(p[0]) >= 0) return false; seen.push(p[0]); return true; });
    box.innerHTML = '<b></b><ul></ul>'; box.querySelector('b').textContent = T.miss;
    L.slice(0, 6).forEach(function (p) { var li = document.createElement('li'), lb = p[0].closest('.formItem'), lt = lb && lb.querySelector('.itemLabel'); li.textContent = (lt ? lt.textContent.replace(/[:：]\s*$/, '').trim() + ' — ' : '') + p[1]; li.addEventListener('click', function () { p[0].scrollIntoView({ block: 'center', behavior: 'smooth' }); setTimeout(function () { try { p[0].focus(); } catch (x) {} }, 300); }); box.querySelector('ul').appendChild(li); });
    var f0 = L[0][0]; f0.scrollIntoView({ block: 'center', behavior: 'smooth' }); setTimeout(function () { try { f0.focus(); } catch (x) {} }, 350);
  }, true);
})();
