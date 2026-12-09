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

    /* 09.12.2026 (test mode): «Invest» — a 4th plan card «New Year» next to Medium / Pulse + / Pulse Pro, blurred under a padlock.
       It opens nothing yet; it is switched on later by the operator. */
    var RU = /^ru/i.test(document.documentElement.lang || '');
    st.textContent += 'html.phx-inv .planTabs>.tabsList.phx-has-ny{grid-template-columns:repeat(4,minmax(0,1fr))!important}' +
      '@media (max-width:700px){html.phx-inv .planTabs>.tabsList.phx-has-ny{grid-template-columns:repeat(2,minmax(0,1fr))!important}}' +
      '.planTabs>.tabsList a.phx-nyt{--gc:#e5383b!important;position:relative;cursor:not-allowed!important;border-color:rgba(229,56,59,.45)!important;background:linear-gradient(135deg,rgba(229,56,59,.16),rgba(255,255,255,.02))!important}' +
      '.planTabs>.tabsList a.phx-nyt .linkInner{filter:blur(6px);opacity:.75;user-select:none}' +
      '.planTabs>.tabsList a.phx-nyt .phx-nyk{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;z-index:3;pointer-events:none;color:#fff;font:700 11px/1 Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase;text-shadow:0 0 10px rgba(0,0,0,.8)}' +
      '.planTabs>.tabsList a.phx-nyt .phx-nyk svg{width:30px;height:30px;filter:drop-shadow(0 0 10px rgba(229,56,59,.8))}' +
      '.planTabs>.tabsList a.phx-nyt .phx-nyk img{position:absolute;top:-6px;right:-4px;width:46px;height:auto;transform:rotate(14deg);opacity:.95}' +
      '.phx-nyt-tip{position:absolute;left:50%;bottom:-36px;transform:translateX(-50%);padding:6px 12px;border-radius:10px;background:#1b0b0b;border:1px solid rgba(229,56,59,.6);color:#fff;font:600 12px Arial,sans-serif;white-space:nowrap;z-index:5;pointer-events:none}';
    var nyCard = function () {
      var ul = document.querySelector('.planTabs > .tabsList'); if (!ul || ul.querySelector('.phx-nyt')) return;
      var src = ul.lastElementChild; if (!src || !src.querySelector('a')) return;
      var li = src.cloneNode(true); li.classList.remove('active'); li.removeAttribute('id');
      var a = li.querySelector('a'); a.classList.remove('active'); a.classList.add('phx-nyt'); a.setAttribute('href', '#phx-ny'); a.removeAttribute('data-toggle'); a.removeAttribute('aria-controls');
      [].forEach.call(a.querySelectorAll('em, small, .ss'), function (x) { x.remove(); });
      var inner = a.querySelector('.linkInner') || a; inner.textContent = 'New Year';
      var k = document.createElement('span'); k.className = 'phx-nyk';
      k.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"><rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="rgba(229,56,59,.35)"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/><circle cx="12" cy="15.5" r="1.4" fill="#fff"/></svg><span>' + (RU ? 'Скоро' : 'Soon') + '</span><img alt="" src="' + HAT + '">';
      a.appendChild(k);
      a.addEventListener('click', function (e) {
        e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation && e.stopImmediatePropagation();
        if (li.querySelector('.phx-nyt-tip')) return; li.style.position = 'relative';
        var t = document.createElement('span'); t.className = 'phx-nyt-tip'; t.textContent = RU ? '🎄 Новогодний план откроется скоро' : '🎄 The New Year plan opens soon'; li.appendChild(t);
        setTimeout(function () { t.remove(); }, 2200);
      }, true);
      ul.appendChild(li); ul.classList.add('phx-has-ny');
    };
    nyCard(); setTimeout(nyCard, 1500); setTimeout(nyCard, 4000);
  }
})();
