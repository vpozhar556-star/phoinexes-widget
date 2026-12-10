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
      if (im.closest('#phx-wn, footer, .footer, .siteFooter')) return false;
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

  /* 09.12.2026 (test mode only for now): the AI AGENT chip in the cabinet profile card gets the same knitted hat on its top-right corner */
  var testOn = false; try { testOn = localStorage.getItem('phxTest') === '1'; } catch (e) {}
  if (testOn) {
    var HAT = 'https://d2ol7oe51mr4n9.cloudfront.net/user_3Ix2XMxLLPn4NjIcpR41SIqQtWk/7f43c663-505a-4bff-a6b7-beb614410bf4.png';
    st.textContent += '.phx-agent .phx-chat{position:absolute;left:27.5px;top:-5.9px;width:39px;height:auto;max-width:none!important;pointer-events:none;z-index:3;filter:drop-shadow(0 2px 3px rgba(0,0,0,.5))}';
    var chip = function () { [].forEach.call(document.querySelectorAll('.phx-agent'), function (c) { if (c.querySelector('.phx-chat')) return; var h = document.createElement('img'); h.className = 'phx-chat'; h.alt = ''; h.src = HAT; c.appendChild(h); }); };
    chip(); setTimeout(chip, 1500); setTimeout(chip, 4000); setTimeout(chip, 8000);

    /* 09.12.2026 (test mode): «Invest» — winter pictures on Medium / Pulse + / Pulse Pro (the operator's design) and a 4th card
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
      'html .planTabs>.tabsList li a.phx-nyt .linkInner{position:relative;z-index:1;color:#efe4d4!important;text-shadow:none!important;filter:blur(1.4px);opacity:1;font-size:clamp(18px,1.9vw,38px)!important;white-space:nowrap;line-height:1.1!important}' +
      '.planTabs>.tabsList a.phx-nyt .phx-nybg{position:absolute;inset:-6px;background-position:right center;background-size:cover;background-repeat:no-repeat;filter:blur(2px) brightness(.85);transform:scale(1.02);z-index:0}' +
      '@media (max-width:700px){.planTabs>.tabsList a.phx-nyt .phx-nybg{background-size:contain;background-position:center}}' +
      '.planTabs>.tabsList a.phx-nyt .phx-nyk{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;z-index:3;pointer-events:none;color:#ffe2a8;font:700 11px/1 Arial,sans-serif;letter-spacing:.16em;text-transform:uppercase;text-shadow:0 0 10px rgba(0,0,0,.9);background:radial-gradient(60% 70% at 50% 50%,rgba(0,0,0,.45),transparent)}' +
      '.planTabs>.tabsList a.phx-nyt .phx-nyk svg{width:32px;height:32px;filter:drop-shadow(0 0 10px rgba(255,190,80,.85))}' +
      /* 10.12.2026: falling snow over the card + a soft snow drift along the bottom */
      '.phx-nysn{position:absolute;inset:0;z-index:2;pointer-events:none;overflow:hidden;border-radius:inherit}' +
      '.phx-nysn::before,.phx-nysn::after{content:"";position:absolute;inset:-130px 0 0 0;background-repeat:repeat;opacity:.9}' +
      '.phx-nysn::before{background-image:radial-gradient(circle at 12% 18%,#fff 0 1.6px,transparent 2.2px),radial-gradient(circle at 37% 62%,#fff 0 1.2px,transparent 1.8px),radial-gradient(circle at 63% 31%,#fff 0 1.8px,transparent 2.4px),radial-gradient(circle at 84% 74%,#fff 0 1.3px,transparent 1.9px),radial-gradient(circle at 52% 90%,#fff 0 1px,transparent 1.6px);background-size:130px 130px;animation:phxSnowA 7s linear infinite}' +
      '.phx-nysn::after{background-image:radial-gradient(circle at 22% 40%,rgba(255,255,255,.85) 0 2.4px,transparent 3px),radial-gradient(circle at 71% 12%,rgba(255,255,255,.8) 0 2px,transparent 2.6px),radial-gradient(circle at 90% 55%,rgba(255,255,255,.75) 0 2.6px,transparent 3.2px);background-size:180px 130px;animation:phxSnowB 10s linear infinite;filter:blur(.4px)}' +
      '@keyframes phxSnowA{from{transform:translate(0,0)}to{transform:translate(14px,130px)}}@keyframes phxSnowB{from{transform:translate(0,0)}to{transform:translate(-18px,130px)}}' +
      '.phx-nysd{position:absolute;left:-4px;right:-4px;bottom:-2px;height:16px;z-index:2;pointer-events:none;background:radial-gradient(18px 10px at 8% 100%,rgba(255,255,255,.75),transparent 70%),radial-gradient(26px 12px at 27% 100%,rgba(255,255,255,.7),transparent 70%),radial-gradient(22px 9px at 49% 100%,rgba(255,255,255,.65),transparent 70%),radial-gradient(30px 13px at 72% 100%,rgba(255,255,255,.72),transparent 70%),radial-gradient(20px 10px at 93% 100%,rgba(255,255,255,.7),transparent 70%),linear-gradient(to top,rgba(255,255,255,.35),transparent)}' +
      '@media (prefers-reduced-motion:reduce){.phx-nysn::before,.phx-nysn::after{animation:none}}' +
      /* 10.12.2026: every plan card is alive — embers rise, a light sheen passes, Pulse Pro's eye glows */
      'html .planTabs>.tabsList li a.phx-nyp{position:relative!important;overflow:hidden!important}' +
      '.phx-emb{position:absolute;inset:0;z-index:1;pointer-events:none;overflow:hidden;border-radius:inherit}' +
      '.phx-emb::before,.phx-emb::after{content:"";position:absolute;left:0;right:0;top:0;bottom:-140px;background-repeat:repeat}' +
      '.phx-emb::before{background-image:radial-gradient(circle at 15% 30%,rgba(255,150,40,.95) 0 1.4px,transparent 2.2px),radial-gradient(circle at 48% 70%,rgba(255,190,80,.9) 0 1.1px,transparent 1.8px),radial-gradient(circle at 72% 20%,rgba(255,120,20,.95) 0 1.7px,transparent 2.5px),radial-gradient(circle at 90% 60%,rgba(255,170,60,.9) 0 1.2px,transparent 1.9px);background-size:140px 140px;animation:phxEmbA 6s linear infinite,phxFlick 1.6s ease-in-out infinite alternate}' +
      '.phx-emb::after{background-image:radial-gradient(circle at 30% 50%,rgba(255,110,10,.8) 0 2.2px,transparent 3px),radial-gradient(circle at 80% 85%,rgba(255,160,50,.75) 0 1.8px,transparent 2.6px);background-size:200px 140px;animation:phxEmbB 9s linear infinite;filter:blur(.5px)}' +
      '@keyframes phxEmbA{from{transform:translate(0,0)}to{transform:translate(18px,-140px)}}@keyframes phxEmbB{from{transform:translate(0,0)}to{transform:translate(-22px,-140px)}}@keyframes phxFlick{from{opacity:.55}to{opacity:1}}' +
      '.phx-shn{position:absolute;top:-20%;bottom:-20%;left:-40%;width:28%;z-index:1;pointer-events:none;background:linear-gradient(100deg,transparent,rgba(255,235,200,.16),transparent);transform:skewX(-18deg);animation:phxShn 7s ease-in-out infinite}' +
      '@keyframes phxShn{0%,62%{left:-40%}100%{left:120%}}' +
      '.phx-eye{position:absolute;right:6%;top:50%;width:26%;aspect-ratio:1;transform:translateY(-50%);z-index:1;pointer-events:none;border-radius:50%;background:radial-gradient(circle,rgba(255,140,20,.55),rgba(255,90,0,.18) 45%,transparent 70%);mix-blend-mode:screen;animation:phxEye 2.8s ease-in-out infinite}' +
      '@keyframes phxEye{0%,100%{opacity:.25;transform:translateY(-50%) scale(.9)}50%{opacity:.9;transform:translateY(-50%) scale(1.08)}}' +
      '@media (prefers-reduced-motion:reduce){.phx-emb::before,.phx-emb::after,.phx-shn,.phx-eye{animation:none}}' +
      '.phx-nyt-tip{position:absolute;left:50%;bottom:-36px;transform:translateX(-50%);padding:6px 12px;border-radius:10px;background:#1a1208;border:1px solid rgba(255,196,90,.7);color:#fff;font:600 12px Arial,sans-serif;white-space:nowrap;z-index:5;pointer-events:none}';
    var nyCard = function () {
      var ul = document.querySelector('.planTabs > .tabsList'); if (!ul) return;
      [].forEach.call(ul.querySelectorAll(':scope > li > a:not(.phx-nyt)'), function (a) {
        if (a.classList.contains('phx-nyp')) return; var t = a.textContent.replace(/\s+/g, ' ');
        PIC.some(function (p) { if (!p[0].test(t)) return false; a.classList.add('phx-nyp'); a.style.setProperty('background-image', 'url("' + NB + p[1] + '")', 'important');
          var em = document.createElement('span'); em.className = 'phx-emb'; a.appendChild(em);
          var sh = document.createElement('span'); sh.className = 'phx-shn'; sh.style.animationDelay = (PIC.indexOf(p) * 1.3) + 's'; a.appendChild(sh);
          if (/pro/i.test(p[1])) { var ey = document.createElement('span'); ey.className = 'phx-eye'; a.appendChild(ey); }
          return true; });
      });
      if (ul.querySelector('.phx-nyt')) return;
      var src = ul.lastElementChild; if (!src || !src.querySelector('a')) return;
      var li = src.cloneNode(true); li.classList.remove('active'); li.removeAttribute('id');
      var a = li.querySelector('a'); a.classList.remove('active', 'phx-nyp'); a.classList.add('phx-nyt', 'phx-gl'); li.classList.add('phx-nyli'); /* phx-gl: same card look as the others even if the clone was taken before the cabinet styled them */ a.removeAttribute('style'); a.setAttribute('href', '#phx-ny'); a.removeAttribute('data-toggle'); a.removeAttribute('aria-controls');
      [].forEach.call(a.querySelectorAll('em, small, .ss, .ri'), function (x) { x.remove(); });
      var inner = a.querySelector('.linkInner') || a; inner.textContent = 'Day-to-day Pulse';
      var bg = document.createElement('span'); bg.className = 'phx-nybg'; bg.style.backgroundImage = 'url("' + NB + 'ny-alldays.webp")'; a.insertBefore(bg, a.firstChild);
      var k = document.createElement('span'); k.className = 'phx-nyk';
      k.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="#ffe2a8" stroke-width="1.8" stroke-linecap="round"><rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="rgba(255,190,80,.25)"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/><circle cx="12" cy="15.5" r="1.4" fill="#ffe2a8"/></svg><span>' + (RU ? 'Скоро' : 'Coming soon') + '</span>';
      a.appendChild(k);
      var sn = document.createElement('span'); sn.className = 'phx-nysn'; a.appendChild(sn);
      var sd = document.createElement('span'); sd.className = 'phx-nysd'; a.appendChild(sd);
      a.addEventListener('click', function (e) {
        e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation && e.stopImmediatePropagation();
        if (li.querySelector('.phx-nyt-tip')) return; li.style.position = 'relative';
        var t = document.createElement('span'); t.className = 'phx-nyt-tip'; t.textContent = RU ? '🎁 Новогодние планы Day-to-day Pulse откроются скоро' : '🎁 Day-to-day Pulse plans open soon'; li.appendChild(t);
        setTimeout(function () { t.remove(); }, 2200);
      }, true);
      ul.appendChild(li); ul.classList.add('phx-has-ny');
      fit();
    };
    /* the copied card lost the rank pictures of the original, so it came out lower: take the height of the real cards */
    /* height: the grid row gives every card the same height (CSS below), so nothing is measured */
    var fit = function () {};
    window.addEventListener('resize', function () { clearTimeout(fit.t); fit.t = setTimeout(fit, 150); });
    nyCard(); setTimeout(nyCard, 1500); setTimeout(nyCard, 4000); setTimeout(fit, 2500); setTimeout(fit, 6000);
  }
})();
