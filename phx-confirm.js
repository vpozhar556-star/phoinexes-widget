/* PHOINEXES · «Подтверждение регистрации» (test build, 07.12.2026): one card in the sign-up style, a big code field
   (digits only, paste cleaned, «Paste code» button), a 60-second «code didn't come?» timer with tips (Spam folder, wrong e-mail, support).
   Nothing is sent by this script: the code goes only through the site's own form. */
(function () {
  if (!/^\/signup-confirm\/?$/.test(location.pathname)) return;
  var fm = document.querySelector('form#signup-confirm-form') || document.querySelector('.signContent form.signForm');
  if (!fm || fm.__phxCf) return; fm.__phxCf = true;
  var inp = fm.querySelector('input[name$="[code]"]'); if (!inp) return;
  var R = document.documentElement, RU = /^ru/i.test(R.lang || '') || /RU/.test((document.querySelector('.langHead') || {}).textContent || '');
  var T = RU ? {
    k: 'PHOINEXES · ПОСЛЕДНИЙ ШАГ', t: 'Подтвердите e-mail', s: 'Мы отправили код на вашу почту. Введите его ниже — и аккаунт будет активирован.',
    lab: 'Код из письма', ph: 'Введите код', paste: 'Вставить код', ok: 'Подтвердить', wait: 'Код не пришёл? Подсказки появятся через', sec: 'сек',
    no: 'Код не пришёл?', t1: 'Проверьте папки «Спам» и «Промоакции» — письмо могло попасть туда.', t2: 'Письмо обычно приходит за 1–2 минуты. Подождите немного.',
    t3: 'Ошиблись в e-mail? Зарегистрируйтесь заново с правильной почтой.', t3a: 'Новая регистрация →', t4: 'Не помогло — напишите в поддержку:', sp: 'Только цифры, без пробелов'
  } : {
    k: 'PHOINEXES · LAST STEP', t: 'Confirm your e-mail', s: 'We sent a code to your e-mail. Enter it below and your account will be activated.',
    lab: 'Code from the e-mail', ph: 'Enter the code', paste: 'Paste code', ok: 'Confirm', wait: 'No code? Tips will appear in', sec: 's',
    no: 'Didn’t get the code?', t1: 'Check the «Spam» and «Promotions» folders — the e-mail may be there.', t2: 'The e-mail usually arrives within 1–2 minutes. Please wait a little.',
    t3: 'Typo in the e-mail? Sign up again with the correct address.', t3a: 'New sign-up →', t4: 'Still nothing — contact support:', sp: 'No spaces — digits only'
  };
  var css = document.createElement('style'); css.id = 'phx-cf-css';
  css.textContent = [
    'html.phx-cf .signWrapper .signTitle{display:none!important}',
    'html.phx-cf .signWrapper .signInner{display:block!important;grid-template-columns:none!important;max-width:560px;margin:0 auto!important;padding:28px 16px 48px!important}',
    'html.phx-cf .signWrapper .signContent{display:block!important;width:100%!important;max-width:none!important;padding:0!important;background:none!important;border:0!important;box-shadow:none!important}',
    'html.phx-cf .signWrapper .signContent>.sectionBack,html.phx-cf .signWrapper .signInner::before,html.phx-cf .signWrapper .signInner::after,html.phx-cf .signWrapper .signContent::before,html.phx-cf .signWrapper .signContent::after,html.phx-cf form.signForm::before,html.phx-cf form.signForm::after{display:none!important}',
    'html.phx-cf body{background:radial-gradient(60% 50% at 50% 0%,rgba(253,75,3,.14),transparent 60%),#0f0a08!important}',
    '.phx-cfc{position:relative;padding:30px 30px 26px;border-radius:24px;background:linear-gradient(160deg,rgba(28,14,8,.97),rgba(12,7,5,.97));border:1px solid rgba(253,75,3,.38);box-shadow:0 30px 80px -40px rgba(253,75,3,.65),inset 0 1px 0 rgba(255,255,255,.05);text-align:center}',
    '.phx-cfc .ic{width:68px;height:68px;margin:0 auto 14px;border-radius:20px;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#ff8a3d,#fd4b03);box-shadow:0 10px 30px -8px rgba(253,75,3,.8)}',
    '.phx-cfc .ic svg{width:34px;height:34px}',
    '.phx-cfc .k{font-size:11px;letter-spacing:.22em;color:#ff8a3d;font-weight:700;margin-bottom:8px}',
    '.phx-cfc .tt{font-size:30px;line-height:1.15;color:#fff;margin:0 0 10px}',
    '.phx-cfc .ss{font-size:14px;line-height:1.55;color:#c9c9d1;margin:0 auto 22px;max-width:400px}',
    'html.phx-cf form.signForm{display:block!important;width:100%!important;margin:0!important;padding:0!important;background:none!important;border:0!important;box-shadow:none!important}',
    'html.phx-cf form.signForm .formContent{display:block!important;width:100%!important;max-width:none!important;margin:0!important;padding:0!important;background:none!important}',
    'html.phx-cf form.signForm .formItem{margin:0 0 8px!important;width:auto!important;text-align:left}',
    'html.phx-cf form.signForm .itemLabel{display:block!important;position:static!important;transform:none!important;font-size:12px!important;color:#a9a9b3!important;margin:0 0 8px!important;text-align:center}',
    'html.phx-cf form.signForm .inputContainer{position:relative}',
    'html.phx-cf form.signForm input[name$="[code]"]{width:100%!important;height:64px!important;border-radius:14px!important;background:rgba(253,75,3,.10)!important;border:1px solid rgba(253,75,3,.5)!important;color:#fff!important;font-size:30px!important;font-weight:700!important;letter-spacing:.45em!important;text-align:center!important;padding:0 12px 0 calc(12px + .45em)!important;font-variant-numeric:tabular-nums;transition:border-color .2s,box-shadow .2s,background .2s}',
    'html.phx-cf form.signForm input[name$="[code]"]::placeholder{font-size:16px;letter-spacing:.08em;font-weight:500;color:rgba(255,255,255,.35)}',
    'html.phx-cf form.signForm input[name$="[code]"]:focus{outline:0!important;border-color:#ff7a3d!important;background:rgba(253,75,3,.16)!important;box-shadow:0 0 0 3px rgba(253,75,3,.22),0 0 22px rgba(253,75,3,.35)!important}',
    'html.phx-cf form.signForm .error-form{text-align:center;font-size:13px;color:#f87171;margin-top:6px}',
    '.phx-cfr{display:flex;justify-content:space-between;align-items:center;gap:10px;margin:2px 0 16px;font-size:12px;color:#8f8f99}',
    '.phx-cfr button{white-space:nowrap;cursor:pointer;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.04);color:#ffd9c2;font-size:12px;font-weight:600;padding:7px 12px;border-radius:10px}',
    '.phx-cfr button:hover{border-color:#fd4b03;color:#fff}',
    'html.phx-cf form.signForm .btnContainer{display:flex!important;justify-content:center!important;margin:6px 0 0!important}',
    'html.phx-cf form.signForm .btnContainer .btnParent{width:100%;max-width:340px}',
    'html.phx-cf form.signForm button.themeBtn{width:100%!important}',
    'html.phx-cf form.signForm .formLinks{display:flex!important;justify-content:center!important;align-items:center!important;gap:8px 24px!important;margin-top:18px!important;flex-wrap:wrap;position:static!important}',
    'html.phx-cf form.signForm .formLinks .formLink{margin:0!important;padding:0!important;position:static!important;transform:none!important;width:auto!important;text-align:center!important}',
    'html.phx-cf form.signForm .formLinks .themeLink{font-size:14px!important}',
    '.phx-cfh{margin-top:20px;padding:14px 16px;border-radius:16px;background:rgba(255,255,255,.035);border:1px solid rgba(255,255,255,.09);text-align:left;font-size:13px;line-height:1.5;color:#c9c9d1}',
    '.phx-cfh .w{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px}.phx-cfh .w i{flex-basis:100%!important}.phx-cfh .w b{color:#ff8a3d;font-variant-numeric:tabular-nums}',
    '.phx-cfh .w i{flex:1;height:4px;border-radius:99px;background:rgba(255,255,255,.08);position:relative;overflow:hidden}.phx-cfh .w i::after{content:"";position:absolute;inset:0 auto 0 0;width:var(--p,0%);background:linear-gradient(90deg,#fd4b03,#ffb347);transition:width 1s linear}',
    '.phx-cfh h4{margin:0 0 8px;font-size:14px;color:#fff}.phx-cfh ul{margin:0;padding:0;list-style:none}.phx-cfh li{position:relative;padding-left:22px;margin:7px 0}',
    '.phx-cfh li::before{content:"";position:absolute;left:4px;top:7px;width:7px;height:7px;border-radius:2px;background:#fd4b03}',
    '.phx-cfh a{color:#ff8a3d;font-weight:600;text-decoration:none}.phx-cfh a:hover{text-decoration:underline}',
    'html.phx-cf .alert{border-radius:12px!important;font-size:13px!important;margin-bottom:12px!important;text-align:left}',
    '@media (max-width:560px){.phx-cfc{padding:22px 16px 20px}.phx-cfc .tt{font-size:24px}html.phx-cf form.signForm input[name$="[code]"]{font-size:24px!important;letter-spacing:.3em!important}}'
  ].join('\n');
  document.head.appendChild(css);
  R.classList.add('phx-cf');

  var si = document.querySelector('.signWrapper .signInner') || fm.parentNode, sc = fm.closest('.signContent') || fm.parentNode;
  var card = document.createElement('div'); card.className = 'phx-cfc';
  card.innerHTML = '<div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg></div><div class="k"></div><h2 class="tt"></h2><p class="ss"></p>';
  card.querySelector('.k').textContent = T.k; card.querySelector('.tt').textContent = T.t; card.querySelector('.ss').textContent = T.s;
  sc.insertBefore(card, sc.firstChild); card.appendChild(fm);

  /* the code field */
  var lb = fm.querySelector('.itemLabel'); if (lb) lb.textContent = T.lab;
  inp.setAttribute('inputmode', 'numeric'); inp.setAttribute('autocomplete', 'one-time-code'); inp.setAttribute('placeholder', T.ph); inp.setAttribute('spellcheck', 'false');
  var clean = function (v) { return String(v || '').replace(/[\s\-–—.]/g, ''); };
  inp.addEventListener('input', function () { var c = clean(inp.value); if (c !== inp.value) inp.value = c; });
  inp.addEventListener('paste', function (e) { var t = ((e.clipboardData || window.clipboardData) || { getData: function () { return ''; } }).getData('text'); var m = /\d{4,8}/.exec(t || ''); if (m) { e.preventDefault(); inp.value = m[0]; inp.dispatchEvent(new Event('input', { bubbles: true })); } });
  var row = document.createElement('div'); row.className = 'phx-cfr'; row.innerHTML = '<span></span>';
  row.querySelector('span').textContent = T.sp;
  if (navigator.clipboard && navigator.clipboard.readText) {
    var pb = document.createElement('button'); pb.type = 'button'; pb.textContent = '⎘ ' + T.paste; row.appendChild(pb);
    pb.addEventListener('click', function () { navigator.clipboard.readText().then(function (t) { var m = /\d{4,8}/.exec(t || '') || [clean(t)]; if (m[0]) { inp.value = m[0]; inp.dispatchEvent(new Event('input', { bubbles: true })); } inp.focus(); }).catch(function () { inp.focus(); }); });
  }
  var it = inp.closest('.formItem'); if (it) it.parentNode.insertBefore(row, it.nextSibling);
  /* the «Confirm» button in the e-mail opens /signup-confirm/?code=1234567 — put that code in the field */
  try { var qc = /[?&]code=(\d{4,10})/.exec(location.search); if (qc && !inp.value) { inp.value = qc[1]; inp.dispatchEvent(new Event('input', { bubbles: true })); } } catch (x) {}
  setTimeout(function () { try { if (!inp.value) inp.focus({ preventScroll: true }); } catch (x) {} }, 300);

  /* «didn't get the code?» — a 60-second timer, then the tips */
  var tg = (document.querySelector('.fixedSocials2 a[href*="t.me"]') || {}).href || 'https://t.me/phoinexessupportreserve';
  var hb = document.createElement('div'); hb.className = 'phx-cfh'; card.appendChild(hb);
  var K = 'phxCfT0', t0 = 0; try { t0 = +sessionStorage.getItem(K) || 0; if (!t0) { t0 = Date.now(); sessionStorage.setItem(K, t0); } } catch (x) { t0 = Date.now(); }
  var tips = function () {
    hb.innerHTML = '<h4></h4><ul><li></li><li></li><li><span></span> <a href="/signup/"></a></li><li><span></span> <a target="_blank" rel="noopener"></a></li></ul>';
    hb.querySelector('h4').textContent = T.no; var L = hb.querySelectorAll('li');
    L[0].textContent = T.t1; L[1].textContent = T.t2;
    L[2].querySelector('span').textContent = T.t3; L[2].querySelector('a').textContent = T.t3a;
    L[3].querySelector('span').textContent = T.t4; var a = L[3].querySelector('a'); a.href = tg; a.textContent = '@' + tg.replace(/\/+$/, '').split('/').pop();
  };
  var tick = function () {
    var left = Math.max(0, 60 - Math.floor((Date.now() - t0) / 1000));
    if (!left) { tips(); return; }
    if (!hb.querySelector('.w')) { hb.innerHTML = '<div class="w"><span></span><b></b><i></i></div>'; hb.querySelector('span').textContent = T.wait; }
    hb.querySelector('b').textContent = left + ' ' + T.sec; hb.querySelector('i').style.setProperty('--p', ((60 - left) / 60 * 100) + '%');
    setTimeout(tick, 1000);
  };
  tick();
})();
