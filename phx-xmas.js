/* PHOINEXES · holiday logo (09.12.2026, test build): the site logo in the top-left corner gets a red knitted Santa hat.
   The phoenix part of the logo is covered by the same phoenix wearing the hat; the PHOINEXES word stays as it is.
   Nothing else on the page changes. If the picture does not load, the normal logo stays. */
(function () {
  if (window.__phxXmas) return; window.__phxXmas = 1;
  var SRC = 'https://d2ol7oe51mr4n9.cloudfront.net/user_3Ix2XMxLLPn4NjIcpR41SIqQtWk/6d72833f-a1bc-4f1e-9577-3b750dc45860.png';
  /* where the phoenix sits inside the hat picture, in phoenix widths: left, top, picture width */
  var OX = -0.0062, OY = -0.188, OW = 1.129;
  /* the phoenix is the left 303/1466 of the full logo (146.6 × 30.1) */
  var ICON = 303 / 1466, CUT = 21;
  var st = document.createElement('style');
  st.textContent = '.phx-xh{position:absolute;pointer-events:none;z-index:3;max-width:none!important;height:auto!important;opacity:0;transition:opacity .6s}.phx-xh.on{opacity:1}' +
    'img.phx-xl{clip-path:inset(0 0 0 ' + CUT + '%)}img.phx-xi{opacity:0!important}';
  (document.head || document.documentElement).appendChild(st);
  var pic = new Image(), ok = false; pic.onload = function () { ok = true; run(); }; pic.src = SRC;
  var logos = function () {
    return [].filter.call(document.querySelectorAll('img[src*="logo"]'), function (im) {
      if (im.closest('#phx-wn, footer, .footer, .siteFooter, .cabWrapper')) return false; /* 10.12.2026: not in the cabinet — its logo there is hidden on purpose */
      for (var e = im; e && e !== document.body; e = e.parentElement) { var cs = getComputedStyle(e); if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity < 0.05) return false; }
      var r = im.getBoundingClientRect(); return r.width > 12 && r.height > 12 && r.top < 140 && r.left < 400;
    });
  };
  var place = function (im) {
    /* the hat sticks out above the logo: hang it on the nearest box that does not cut its content (on phones the logo link is clipped) */
    var par = im.parentNode; if (!par) return;
    while (par.parentNode && par !== document.body && getComputedStyle(par).overflow !== 'visible') par = par.parentNode;
    if (getComputedStyle(par).position === 'static') par.style.position = 'relative';
    var h = im.__phxH; if (!h || !h.isConnected) { h = document.createElement('img'); h.className = 'phx-xh'; h.alt = ''; h.src = SRC; par.appendChild(h); im.__phxH = h; requestAnimationFrame(function () { h.classList.add('on'); }); }
    var wide = im.offsetWidth / Math.max(1, im.offsetHeight) > 2.5;
    var iw = wide ? im.offsetHeight * 303 / 301 : im.offsetWidth;
    im.classList.toggle('phx-xl', wide); im.classList.toggle('phx-xi', !wide);
    var pr = par.getBoundingClientRect(), ir = im.getBoundingClientRect();
    if (wide) { h.style.left = (ir.left - pr.left + OX * iw) + 'px'; h.style.top = (ir.top - pr.top + OY * iw) + 'px'; h.style.width = (OW * iw) + 'px'; }
    else { /* icon-only logo (phones): its box can cut what sticks out, so the phoenix with the hat fits inside the same box */
      var pw = im.offsetHeight * 726 / 765; h.style.left = (ir.left - pr.left + (im.offsetWidth - pw) / 2) + 'px'; h.style.top = (ir.top - pr.top) + 'px'; h.style.width = pw + 'px'; }
  };
  var run = function () { if (!ok) return; logos().forEach(place); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  window.addEventListener('load', run); window.addEventListener('resize', run);
  setTimeout(run, 1500); setTimeout(run, 4000);

  /* 09.12.2026 (live since 10.12.2026): the AI AGENT chip in the cabinet profile card gets the same knitted hat on its top-right corner */
  var testOn = false; try { testOn = localStorage.getItem('phxTest') === '1'; } catch (e) {}
  {
    var HAT = 'https://d2ol7oe51mr4n9.cloudfront.net/user_3Ix2XMxLLPn4NjIcpR41SIqQtWk/7f43c663-505a-4bff-a6b7-beb614410bf4.png';
    st.textContent += '.phx-agent .phx-chat{position:absolute;left:25px;top:-5px;width:34px;height:auto;max-width:none!important;pointer-events:none;z-index:3;filter:drop-shadow(0 2px 3px rgba(0,0,0,.5))}';
    var chip = function () { [].forEach.call(document.querySelectorAll('.phx-agent'), function (c) { if (c.querySelector('.phx-chat')) return; var h = document.createElement('img'); h.className = 'phx-chat'; h.alt = ''; h.src = HAT; c.appendChild(h); }); };
    chip(); setTimeout(chip, 1500); setTimeout(chip, 4000); setTimeout(chip, 8000);

  }
  if (true) {
    /* 09.12.2026 (test mode) → 10.12.2026 live for everyone, card stays locked: «Invest» — winter pictures on Medium / Pulse + / Pulse Pro (the operator's design) and a 4th card
       «Day-to-day Pulse» (New Year plans) — lightly blurred under a padlock until the New Year plans are opened (the operator says when) */
    var RU = /^ru/i.test(document.documentElement.lang || ''), NB = 'https://vpozhar556-star.github.io/phoinexes-widget/';
    var PIC = [[/medium/i, 'ny-medium.webp'], [/pulse\s*\+|pulse\s*plus/i, 'ny-pulseplus.webp'], [/pulse\s*pro/i, 'ny-pulsepro.webp']];
    st.textContent += 'html.phx-inv .planTabs>.tabsList.phx-has-ny{grid-template-columns:repeat(4,minmax(0,1fr))!important;align-items:stretch!important}' +
      'html .planTabs>.tabsList>li.phx-nyli{display:flex!important;align-self:stretch!important}html .planTabs>.tabsList>li.phx-nyli>a.phx-nyt{flex:1 1 auto!important;height:auto!important;min-height:100%!important;width:100%!important;align-items:flex-start!important;justify-content:center!important}' +
      '@media (max-width:700px){html.phx-inv .planTabs>.tabsList.phx-has-ny{grid-template-columns:repeat(2,minmax(0,1fr))!important}}' +
      /* the picture already carries the plan name, so the site text is hidden (the underline stays) */
      'html.phx-inv .planTabs>.tabsList li a.phx-gl.phx-nyp .linkInner,html .planTabs>.tabsList li a.phx-nyp .linkInner{color:transparent!important;text-shadow:none!important}' +
      'html.phx-inv .planTabs>.tabsList li a.phx-gl.phx-nyp,html .planTabs>.tabsList li a.phx-nyp{background-position:left center!important;background-size:cover!important;background-repeat:no-repeat!important}' +
      '@media (max-width:700px){html.phx-inv .planTabs>.tabsList li a.phx-gl.phx-nyp,html .planTabs>.tabsList li a.phx-nyp{background-size:contain!important;background-color:#070505!important}}' +
      'html.phx-inv .planTabs>.tabsList li a.phx-gl.phx-nyt,html .planTabs>.tabsList li a.phx-nyt{position:relative;overflow:hidden;box-sizing:border-box!important;cursor:not-allowed!important;border-color:rgba(255,196,90,.75)!important;box-shadow:0 0 18px -4px rgba(255,190,80,.55)!important;background:#070505!important}' +
      'html .planTabs>.tabsList li a.phx-nyt{justify-content:flex-start!important}html .planTabs>.tabsList li a.phx-nyt .linkInner{text-align:left!important;margin-left:6%!important;margin-right:0!important}' +
      'html .planTabs>.tabsList li a.phx-nyt .linkInner{position:relative;z-index:1;color:#efe4d4!important;text-shadow:none!important;filter:blur(1.4px);opacity:1;font-size:clamp(18px,1.9vw,38px)!important;white-space:nowrap;line-height:1.02!important}' +
      '.planTabs>.tabsList a.phx-nyt .phx-nybg{position:absolute;inset:-6px;background-position:right center;background-size:cover;background-repeat:no-repeat;filter:blur(2px) brightness(.85);transform:scale(1.02);z-index:0}' +
      '@media (max-width:700px){.planTabs>.tabsList a.phx-nyt .phx-nybg{background-size:contain;background-position:center}}' +
      '.planTabs>.tabsList a.phx-nyt .phx-nyk{position:absolute;top:0;bottom:0;left:auto;right:3%;width:30%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;z-index:3;pointer-events:none;color:#ffe2a8;font:700 11px/1 Arial,sans-serif;letter-spacing:.16em;text-transform:uppercase;text-shadow:0 0 10px rgba(0,0,0,.9)}' +
      '.planTabs>.tabsList a.phx-nyt .phx-nyk svg{width:54px;height:54px;opacity:.45;filter:drop-shadow(0 0 12px rgba(255,190,80,.7))}' +
      /* 10.12.2026: falling snow over the card + a soft snow drift along the bottom */
      '.phx-nysn{position:absolute;inset:0;z-index:2;pointer-events:none;overflow:hidden;border-radius:inherit}' +
      '.phx-nysd{position:absolute;left:-4px;right:-4px;bottom:-2px;height:16px;z-index:2;pointer-events:none;background:radial-gradient(18px 10px at 8% 100%,rgba(255,255,255,.75),transparent 70%),radial-gradient(26px 12px at 27% 100%,rgba(255,255,255,.7),transparent 70%),radial-gradient(22px 9px at 49% 100%,rgba(255,255,255,.65),transparent 70%),radial-gradient(30px 13px at 72% 100%,rgba(255,255,255,.72),transparent 70%),radial-gradient(20px 10px at 93% 100%,rgba(255,255,255,.7),transparent 70%),linear-gradient(to top,rgba(255,255,255,.35),transparent)}' +
      /* 10.12.2026: every plan card is alive — embers rise, a light sheen passes, Pulse Pro's eye glows */
      'html .planTabs>.tabsList li a.phx-nyp{position:relative!important;overflow:hidden!important}' +
      '.phx-emb{position:absolute;inset:0;z-index:1;pointer-events:none;overflow:hidden;border-radius:inherit}' +
      /* 10.12.2026 v2: single particles instead of moving patterns — each flake/ember lives its own life (appears, travels, fades), so nothing jumps when the loop restarts */
      '.phx-pt{position:absolute;border-radius:50%;pointer-events:none;will-change:transform,opacity;opacity:0}' +
      '.phx-nysn .phx-pt{top:-6px;background:#fff;box-shadow:0 0 4px rgba(255,255,255,.8);animation:phxFall var(--d) linear var(--dl) infinite}' +
      '.phx-emb .phx-pt{bottom:-6px;background:radial-gradient(circle,#ffd29a 0,#ff8a1e 45%,rgba(255,80,0,0) 72%);animation:phxRise var(--d) ease-out var(--dl) infinite}' +
      '@keyframes phxFall{0%{transform:translate(0,0);opacity:0}12%{opacity:var(--o)}80%{opacity:var(--o)}100%{transform:translate(var(--dx),var(--h));opacity:0}}' +
      '@keyframes phxRise{0%{transform:translate(0,0) scale(1);opacity:0}15%{opacity:var(--o)}60%{opacity:calc(var(--o) * .8)}100%{transform:translate(var(--dx),calc(var(--h) * -1)) scale(.4);opacity:0}}' +
      '.phx-shn{position:absolute;top:-20%;bottom:-20%;left:-40%;width:28%;z-index:1;pointer-events:none;background:linear-gradient(100deg,transparent,rgba(255,235,200,.16),transparent);transform:skewX(-18deg);animation:phxShn 7s ease-in-out infinite}' +
      '@keyframes phxShn{0%,62%{left:-40%}100%{left:120%}}' +
      /* Pulse Pro: the glow takes the shape of the dragon eye in the picture (an almond tilted like the eye), placed on it by the script */
      '.phx-eye{position:absolute;z-index:1;pointer-events:none;border-radius:50%;background:radial-gradient(ellipse at 50% 52%,rgba(255,190,60,.6) 0,rgba(255,120,0,.3) 42%,rgba(255,80,0,.08) 62%,transparent 72%);mix-blend-mode:screen;animation:phxEye 2.8s ease-in-out infinite}' +
      '@keyframes phxEye{0%,100%{opacity:.3;transform:rotate(-8deg) scale(.9)}50%{opacity:1;transform:rotate(-8deg) scale(1.07)}}' +
      '@media (prefers-reduced-motion:reduce){.phx-pt,.phx-shn,.phx-eye{animation:none!important;opacity:0}}' +
      '.phx-nyt-tip{position:absolute;left:0;top:0;right:0;bottom:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;text-align:center;padding:8px 14px;border-radius:inherit;background:radial-gradient(120% 90% at 50% 0,rgba(70,40,12,.94),rgba(14,9,5,.95) 70%);border:1px solid rgba(255,196,90,.5);box-shadow:inset 0 0 18px rgba(255,170,60,.12);font-family:"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;white-space:normal;z-index:6;pointer-events:none;animation:phxTipIn .3s ease-out}.phx-nyt-tip b{font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#ffcf7a;text-shadow:0 0 10px rgba(255,170,60,.45)}.phx-nyt-tip span{font-size:14px;font-weight:500;line-height:1.3;color:#f6eee2;letter-spacing:.01em}@keyframes phxTipIn{from{opacity:0;transform:scale(.98)}to{opacity:1;transform:none}}';
    /* particles: n single flakes (snow, falling) or embers (rising), random size / speed / start */
    var parts = function (box, n, kind) {
      var h = Math.max(70, (box.parentNode && box.parentNode.offsetHeight) || 100) + 12;
      for (var i = 0; i < n; i++) {
        var p = document.createElement('i'), sz = kind === 'snow' ? 1.6 + Math.random() * 2.6 : 2 + Math.random() * 3.2, d = kind === 'snow' ? 4.5 + Math.random() * 4.5 : 3.2 + Math.random() * 3.5;
        p.className = 'phx-pt'; p.style.left = (Math.random() * 100).toFixed(1) + '%'; p.style.width = p.style.height = sz.toFixed(1) + 'px';
        p.style.setProperty('--d', d.toFixed(2) + 's'); p.style.setProperty('--dl', (-Math.random() * d).toFixed(2) + 's');
        p.style.setProperty('--h', h + 'px'); p.style.setProperty('--dx', ((Math.random() - .5) * (kind === 'snow' ? 30 : 24)).toFixed(0) + 'px');
        p.style.setProperty('--o', (kind === 'snow' ? .55 + Math.random() * .4 : .6 + Math.random() * .4).toFixed(2));
        box.appendChild(p);
      }
    };
    /* the eye sits at 750×145 (iris centre), 184×148 big, in the 906×262 Pulse Pro picture; the card shows the picture left-aligned, cover (phones: contain) */
    var eyes = [], placeEyes = function () {
      eyes.forEach(function (e) {
        var a = e[0], ey = e[1], w = a.clientWidth, h = a.clientHeight; if (!w || !h) return;
        var bs = getComputedStyle(a).backgroundSize || '', s = /contain/.test(bs) ? Math.min(w / 906, h / 262) : Math.max(w / 906, h / 262);
        var yo = (h - 262 * s) / 2, ew = 184 * s, eh = 148 * s;
        ey.style.width = ew + 'px'; ey.style.height = eh + 'px'; ey.style.left = (750 * s - ew / 2) + 'px'; ey.style.top = (yo + 145 * s - eh / 2) + 'px';
      });
    };
    window.addEventListener('resize', function () { clearTimeout(placeEyes.t); placeEyes.t = setTimeout(placeEyes, 150); });
    setTimeout(placeEyes, 1500); setTimeout(placeEyes, 4000);
    /* 12.12.2026 (test) → 12.12.2026 live for everyone: the New Year plans are on the server now (tab «Pro», pane #plans-pro) — that real tab becomes the «Day-to-day Pulse» card
       (gift picture, open, no padlock) and the locked copy is no longer made, so the card is not shown twice; four cards in one row (phones: two by two) */
    st.textContent += 'html .planTabs>.tabsList.phx-has-ny5{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;align-items:stretch!important}html .planTabs .tabsList.phx-has-ny5>li{width:auto!important;max-width:none!important;min-width:0!important}' +
      '@media (max-width:700px){html .planTabs>.tabsList.phx-has-ny5{grid-template-columns:repeat(2,minmax(0,1fr))!important}}' +
      /* 13.12.2026: no yellow blinking glow on the plan cards */ 'html.phx-inv.phx-inv.phx-inv .planTabs.planTabs>.tabsList>li:nth-child(n){animation:none!important;filter:none!important}html.phx-inv.phx-inv.phx-inv .planTabs.planTabs>.tabsList>li:nth-child(n)>a.phx-gl:not(.active)::after{animation:none!important;opacity:0!important}' +
      /* same width and height as the other plan cards */ 'html .planTabs>.tabsList>li.phx-nyli>a.phx-nyr{flex:1 1 auto!important;width:100%!important;height:auto!important;min-height:100%!important;margin:0!important}' +
      'html .planTabs>.tabsList li a.phx-nyr{position:relative;overflow:hidden;box-sizing:border-box!important;background:#070505!important;justify-content:flex-start!important;align-items:center!important}' +
      '.planTabs>.tabsList a.phx-nyr .phx-nybg{position:absolute;inset:0;background-position:right center;background-size:cover;background-repeat:no-repeat;z-index:0;pointer-events:none}' +
      '@media (max-width:700px){.planTabs>.tabsList a.phx-nyr .phx-nybg{background-size:cover;background-position:right center}}' +
      'html .planTabs>.tabsList li a.phx-nyr .linkInner{position:relative;z-index:1;color:#f4ead9!important;-webkit-text-fill-color:#f4ead9!important;background:none!important;text-align:left!important;margin-left:6%!important;margin-right:0!important;font-size:clamp(18px,1.9vw,38px)!important;white-space:nowrap;line-height:1.02!important;text-shadow:0 2px 12px rgba(0,0,0,.85)!important;filter:none!important}' +
      '@media (max-width:700px){html .planTabs>.tabsList li a.phx-nyr .linkInner{font-size:22px!important}}' +
      'html .planTabs>.tabsList li a.phx-nyr>:not(.phx-nybg):not(.linkInner):not(.phx-nysd):not(.phx-shn):not(.phx-emb){position:relative;z-index:1}';
    var realNy = function (ul) {
      /* the developer's New Year tab: the pane that holds a real plan form VACUUM / SKYLINE / … and the site tab that opens it (its id may change: #plans-pro, #phx-ny …) */
      /* cabinet: form.tarifCard; «Инвесторам»: div.tarifCard (13.12.2026) — not our own preview copies (.phx-nyc) */
      var f = [].filter.call(document.querySelectorAll('.planTabs .tarifCard'), function (x) { return !x.classList.contains('phx-nyc') && /^(vacuum|skyline|immortal|radiance|aurora|eternity)$/i.test((((x.querySelector('.planHead .name') || {}).textContent) || '').trim()); })[0];
      var rp = f && f.closest('.tabContent'); if (!rp || !rp.id) return null;
      return [].filter.call(ul.querySelectorAll(':scope > li > a'), function (a) { return !a.classList.contains('phx-nyt') && (a.getAttribute('href') || '').split('#')[1] === rp.id; })[0] || null;
    };
    var nyReal = function (ul, a) {
      [].forEach.call(ul.querySelectorAll(':scope > li.phx-nyli'), function (x) { if (!x.contains(a)) x.remove(); });
      ul.classList.remove('phx-has-ny'); ul.classList.add('phx-has-ny5'); a.parentNode.classList.add('phx-nyli');
      if (a.classList.contains('phx-nyr')) return;
      a.classList.add('phx-nyr'); a.classList.remove('phx-nyp');
      [].forEach.call(a.querySelectorAll('.phx-nyk, .phx-nyt-tip'), function (x) { x.remove(); });
      var inner = a.querySelector('.linkInner') || a; inner.innerHTML = 'Day-to-day<br>Pulse';
      var bg = document.createElement('span'); bg.className = 'phx-nybg'; bg.style.backgroundImage = 'url("' + NB + 'ny-alldays.webp")'; a.insertBefore(bg, a.firstChild);
      var sh = document.createElement('span'); sh.className = 'phx-shn'; sh.style.animationDelay = '3.9s'; a.appendChild(sh);
      var sd = document.createElement('span'); sd.className = 'phx-nysd'; a.appendChild(sd);
      /* 13.12.2026: the New Year plans are the ones in force — «Инвестировать» opens on them (unless a link asked for another tab) */
      var h = (location.hash || '').slice(1), id = (a.getAttribute('href') || '').split('#')[1];
      if (location.pathname.indexOf('/invest/') === 0 && (!h || h === id) && !a.classList.contains('active')) setTimeout(function () { a.click(); }, 0);
    };
    var nyCard = function () {
      var ul = document.querySelector('.planTabs > .tabsList'); if (!ul) return;
      var ra = realNy(ul);
      [].forEach.call(ul.querySelectorAll(':scope > li > a:not(.phx-nyt)'), function (a) {
        if (a === ra || a.classList.contains('phx-nyp')) return; var t = a.textContent.replace(/\s+/g, ' ');
        PIC.some(function (p) { if (!p[0].test(t)) return false; a.classList.add('phx-nyp'); a.style.setProperty('background-image', 'url("' + NB + p[1] + '")', 'important');
          var em = document.createElement('span'); em.className = 'phx-emb'; a.appendChild(em); parts(em, 16, 'ember');
          var sh = document.createElement('span'); sh.className = 'phx-shn'; sh.style.animationDelay = (PIC.indexOf(p) * 1.3) + 's'; a.appendChild(sh);
          if (/pro/i.test(p[1])) { var ey = document.createElement('span'); ey.className = 'phx-eye'; a.appendChild(ey); eyes.push([a, ey]); placeEyes(); }
          return true; });
      });
      if (ra) { nyReal(ul, ra); return; }
      if (ul.querySelector('.phx-nyt')) return;
      var src = ul.lastElementChild; if (!src || !src.querySelector('a')) return;
      var li = src.cloneNode(true); li.classList.remove('active'); li.removeAttribute('id');
      var a = li.querySelector('a'); a.classList.remove('active', 'phx-nyp'); a.classList.add('phx-nyt', 'phx-gl'); li.classList.add('phx-nyli'); /* phx-gl: same card look as the others even if the clone was taken before the cabinet styled them */ a.removeAttribute('style'); a.setAttribute('href', '#phx-ny'); a.removeAttribute('data-toggle'); a.removeAttribute('aria-controls');
      [].forEach.call(a.querySelectorAll('em, small, .ss, .ri'), function (x) { x.remove(); });
      var inner = a.querySelector('.linkInner') || a; inner.innerHTML = 'Day-to-day<br>Pulse';
      var bg = document.createElement('span'); bg.className = 'phx-nybg'; bg.style.backgroundImage = 'url("' + NB + 'ny-alldays.webp")'; a.insertBefore(bg, a.firstChild);
      var k = document.createElement('span'); k.className = 'phx-nyk';
      k.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="#ffe2a8" stroke-width="1.8" stroke-linecap="round"><rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="rgba(255,190,80,.25)"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/><circle cx="12" cy="15.5" r="1.4" fill="#ffe2a8"/></svg><span>' + (RU ? 'Скоро' : 'Coming soon') + '</span>';
      a.appendChild(k);
      /* 10.12.2026: no falling white particles («ash») on this card — the operator asked to remove them */
      var sd = document.createElement('span'); sd.className = 'phx-nysd'; a.appendChild(sd);
      a.addEventListener('click', function (e) {
        e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation && e.stopImmediatePropagation();
        if (li.querySelector('.phx-nyt-tip')) return; li.style.position = 'relative';
        var t = document.createElement('span'); t.className = 'phx-nyt-tip'; t.innerHTML = RU ? '<b>Новогодние планы</b><span>Day-to-day Pulse откроются скоро</span>' : '<b>New Year plans</b><span>Day-to-day Pulse opens soon</span>'; a.appendChild(t); /* 10.12.2026: the note is shown inside the card, it no longer covers the plans below */
        setTimeout(function () { t.remove(); }, 2200);
      }, true);
      ul.appendChild(li); ul.classList.add('phx-has-ny');
      /* 10.12.2026: the padlock sits on the right, over the gift — the title is sized to fit the free left part, so «Pulse» is never covered or cut */
      var fitT = function () { if (!inner.isConnected) return; /* 10.12.2026: same height as the other plan cards (on wide screens the two-line title made it taller) */ var ref = [].filter.call(ul.querySelectorAll(':scope>li>a'), function (x) { return x !== a && x.offsetHeight; })[0]; var refH = ref ? ref.offsetHeight : 0; if (refH) ['height', 'min-height', 'max-height'].forEach(function (p) { a.style.setProperty(p, refH + 'px', 'important'); }); inner.style.removeProperty('font-size'); var rg = document.createRange(); rg.selectNodeContents(inner); var tr = rg.getBoundingClientRect(); if (!tr.width) return; var cs = getComputedStyle(a), zz = (a.getBoundingClientRect().height / (a.offsetHeight || 1)) || 1; var room = k.getBoundingClientRect().left - tr.left - 6, hroom = ((refH || a.clientHeight) - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom) - 8) * zz; var fs = parseFloat(getComputedStyle(inner).fontSize) || 18; var sc = Math.min(1, room / tr.width, hroom / tr.height); if (sc > 0 && sc < 1) inner.style.setProperty('font-size', Math.max(11, fs * sc).toFixed(1) + 'px', 'important'); };
      fitT(); setTimeout(fitT, 600); setTimeout(fitT, 2000); window.addEventListener('resize', fitT);
      fit();
    };
    /* the copied card lost the rank pictures of the original, so it came out lower: take the height of the real cards */
    /* height: the grid row gives every card the same height (CSS below), so nothing is measured */
    var fit = function () {};
    window.addEventListener('resize', function () { clearTimeout(fit.t); fit.t = setTimeout(fit, 150); });
    nyCard(); setTimeout(nyCard, 1500); setTimeout(nyCard, 4000); setTimeout(fit, 2500); setTimeout(fit, 6000);
  }
})();

/* 10.12.2026: light frost on the locked New Year card «Day-to-day Pulse» (live) */
;(function () { try { if (document.getElementById('phx-nyfrost')) return; var s = document.createElement('style'); s.id = 'phx-nyfrost'; s.textContent = "html .planTabs>.tabsList>li.phx-nyli>a.phx-nyt{position:relative!important}html .planTabs>.tabsList>li.phx-nyli>a.phx-nyt::after{content:'';position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:4;background:radial-gradient(70px 46px at 0 0,rgba(228,244,255,.55),rgba(190,225,255,.16) 45%,transparent 75%),radial-gradient(80px 50px at 100% 100%,rgba(228,244,255,.45),rgba(190,225,255,.14) 45%,transparent 75%),radial-gradient(46px 32px at 100% 0,rgba(228,244,255,.32),transparent 70%),radial-gradient(50px 32px at 0 100%,rgba(228,244,255,.32),transparent 70%),linear-gradient(180deg,rgba(205,232,255,.09),rgba(205,232,255,.03));box-shadow:inset 0 0 16px rgba(190,225,255,.38),inset 0 0 2px rgba(236,248,255,.7);mix-blend-mode:screen;animation:phxFrost 5s ease-in-out infinite alternate}@keyframes phxFrost{from{opacity:.7}to{opacity:1}}@media (prefers-reduced-motion:reduce){html .planTabs>.tabsList>li.phx-nyli>a.phx-nyt::after{animation:none}}"; (document.head || document.documentElement).appendChild(s); } catch (e) {} })();
