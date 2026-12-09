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
  }
})();
