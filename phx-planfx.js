/* PHOINEXES — main page plan slider (test mode): every plan card gets its own live effect in the style of its picture.
   One small canvas sits on the active card only; it runs only while the slider is on screen; colours are taken from the picture itself. */
(function () {
  'use strict';
  var SL = document.querySelector('.planSlider');
  if (!SL || SL.__phxFx) return; SL.__phxFx = true;
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var MOB = !!(window.matchMedia && (matchMedia('(max-width: 900px)').matches || matchMedia('(pointer: coarse)').matches));
  /* which effect for which plan */
  var KIND = {
    firebird: 'embers', pyrogenesis: 'embers', wildfire: 'wild', prometheus: 'flame',
    alfa: 'rain', alpha: 'rain', enigma: 'mist', pulsar: 'rings', prime: 'twinkle', supreme: 'crown',
    triumph: 'rays', solaris: 'sun', titanus: 'arcs',
    nova: 'twinkle', helix: 'rain', quantum: 'rings', titan: 'arcs', genesis: 'embers', elysium: 'crown'
  };
  /* fallback colours when the picture cannot be read */
  var COL = { embers: [255, 120, 30], wild: [255, 70, 20], flame: [255, 140, 40], rain: [52, 211, 153], mist: [168, 85, 247], rings: [80, 180, 255], twinkle: [255, 210, 120], crown: [255, 200, 90], rays: [255, 190, 80], sun: [255, 170, 60], arcs: [150, 200, 255] };

  var cv = document.createElement('canvas'); cv.className = 'phx-pfx'; cv.setAttribute('aria-hidden', 'true');
  var st = document.createElement('style');
  st.textContent = '.planSlider .planCard .imageContainer canvas.phx-pfx{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:1;mix-blend-mode:screen}' +
    '';
  document.head.appendChild(st);
  var cx = cv.getContext('2d'), W = 0, H = 0, DPR = Math.min(window.devicePixelRatio || 1, MOB ? 1.25 : 1.5);
  var kind = 'twinkle', col = COL.twinkle, P = [], t0 = performance.now(), raf = 0, onScreen = true, card = null, colCache = {};

  /* the site scrambles the title for a moment when a slide changes: read the original text it keeps on the text node */
  var nameOf = function (c) { var n = c && c.querySelector('.planHead .name'); if (!n) return ''; var tn = n.firstChild; return String((tn && tn.__phx) || n.textContent).trim().toLowerCase(); };
  var rnd = function (a, b) { return a + Math.random() * (b - a); };
  var rgba = function (c, a) { return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a.toFixed(3) + ')'; };
  var lighten = function (c, k) { return [Math.round(c[0] + (255 - c[0]) * k), Math.round(c[1] + (255 - c[1]) * k), Math.round(c[2] + (255 - c[2]) * k)]; };

  /* the brightest strong colour of the picture's middle, read from a CORS copy of it */
  var sample = function (src, k, cb) {
    if (colCache[src]) return cb(colCache[src]);
    var im = new Image(); im.crossOrigin = 'anonymous';
    im.onload = function () {
      try {
        var c = document.createElement('canvas'), s = 48; c.width = s; c.height = s;
        var g = c.getContext('2d'); g.drawImage(im, im.naturalWidth * .25, im.naturalHeight * .15, im.naturalWidth * .6, im.naturalHeight * .7, 0, 0, s, s);
        var d = g.getImageData(0, 0, s, s).data, best = null, bs = 0;
        for (var i = 0; i < d.length; i += 4) {
          var r = d[i], gg = d[i + 1], b = d[i + 2], mx = Math.max(r, gg, b), mn = Math.min(r, gg, b), sat = mx ? (mx - mn) / mx : 0, sc = sat * mx;
          if (sc > bs) { bs = sc; best = [r, gg, b]; }
        }
        colCache[src] = best && bs > 40 ? best : COL[k]; cb(colCache[src]);
      } catch (e) { cb(COL[k]); }
    };
    im.onerror = function () { cb(COL[k]); };
    im.src = src;
  };

  var N = function (n) { return MOB ? Math.round(n * .5) : n; };
  var spawn = function (fresh) {
    var p = { x: rnd(0, W), y: fresh ? rnd(0, H) : H + 10, a: 0, life: 0 };
    switch (kind) {
      case 'embers': case 'flame': p.r = rnd(1, 2.8); p.vx = rnd(-.25, .25); p.vy = rnd(-1.4, -.5); p.max = rnd(120, 240); break;
      case 'wild': p.r = rnd(1, 2.4); p.vx = rnd(.4, 1.6); p.vy = rnd(-1.8, -.7); p.max = rnd(80, 160); p.x = rnd(-W * .2, W); break;
      case 'rain': p.r = rnd(1, 1.8); p.vx = 0; p.vy = rnd(1.4, 3.2); p.y = fresh ? rnd(0, H) : -10; p.max = 9999; p.len = rnd(8, 26); break;
      case 'mist': p.r = rnd(30, 80); p.vx = rnd(-.25, .25); p.vy = rnd(-.2, .2); p.y = rnd(0, H); p.max = rnd(400, 700); break;
      case 'twinkle': case 'crown': p.r = rnd(.8, 2.2); p.vx = 0; p.vy = kind === 'crown' ? rnd(-.25, -.05) : 0; p.y = rnd(0, H); p.max = rnd(90, 200); break;
      default: p.r = rnd(.8, 2); p.vx = rnd(-.3, .3); p.vy = rnd(-.6, -.1); p.y = rnd(0, H); p.max = rnd(120, 220);
    }
    if (fresh) p.life = rnd(0, p.max);
    return p;
  };
  var reset = function () {
    var n = { embers: 70, flame: 80, wild: 90, rain: 70, mist: 10, twinkle: 60, crown: 60, rings: 30, rays: 40, sun: 40, arcs: 26 }[kind] || 50;
    P = []; for (var i = 0; i < N(n); i++) P.push(spawn(true));
  };
  var size = function () {
    if (!card) return; var b = cv.parentNode && cv.parentNode.getBoundingClientRect(); if (!b || !b.width) return;
    W = Math.round(b.width); H = Math.round(b.height); cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR); cx.setTransform(DPR, 0, 0, DPR, 0, 0);
  };

  /* little lightning bolt for «arcs» */
  var bolt = function (x1, y1, x2, y2, c, a) {
    cx.strokeStyle = rgba(c, a); cx.lineWidth = 1.4; cx.shadowColor = rgba(c, a); cx.shadowBlur = 12; cx.beginPath(); cx.moveTo(x1, y1);
    var seg = 7; for (var i = 1; i < seg; i++) { var k = i / seg; cx.lineTo(x1 + (x2 - x1) * k + rnd(-14, 14), y1 + (y2 - y1) * k + rnd(-14, 14)); }
    cx.lineTo(x2, y2); cx.stroke(); cx.shadowBlur = 0;
  };
  var arcsT = 0, arcsNow = [];

  var frame = function (now) {
    raf = 0; if (!onScreen || document.hidden || !card || !W) return;
    var t = (now - t0) / 1000, ox = W * .48, oy = H * .5, c2 = lighten(col, .45);
    cx.clearRect(0, 0, W, H);
    if (kind === 'rings') {
      for (var r = 0; r < 4; r++) { var ph = ((t * .35 + r / 4) % 1), rr = ph * Math.max(W, H) * .7, al = (1 - ph) * .55; cx.strokeStyle = rgba(c2, al); cx.lineWidth = 2 - ph * 1.5; cx.beginPath(); cx.arc(ox, oy, rr, 0, Math.PI * 2); cx.stroke(); }
    }
    if (kind === 'rays' || kind === 'sun') {
      var nR = kind === 'sun' ? 14 : 9, rot = t * (kind === 'sun' ? .08 : .05), L = Math.max(W, H);
      for (var i = 0; i < nR; i++) {
        var an = rot + i / nR * Math.PI * 2, w2 = .05 + .03 * Math.sin(t * 1.3 + i), g = cx.createRadialGradient(ox, oy, 0, ox, oy, L * .75);
        g.addColorStop(0, rgba(c2, .22)); g.addColorStop(1, rgba(col, 0)); cx.fillStyle = g; cx.beginPath(); cx.moveTo(ox, oy);
        cx.arc(ox, oy, L, an - w2, an + w2); cx.closePath(); cx.fill();
      }
    }
    if (kind === 'arcs') {
      if (now - arcsT > rnd(500, 1500)) { arcsT = now; arcsNow = []; var k2 = 1 + (Math.random() * 2 | 0); for (var j = 0; j < k2; j++) { var a1 = rnd(0, Math.PI * 2), d1 = Math.min(W, H) * rnd(.18, .26), d2 = Math.min(W, H) * rnd(.42, .62), a2 = a1 + rnd(-.5, .5); arcsNow.push([ox + Math.cos(a1) * d1, oy + Math.sin(a1) * d1, ox + Math.cos(a2) * d2, oy + Math.sin(a2) * d2, now]); } }
      arcsNow.forEach(function (b) { var age = (now - b[4]) / 260; if (age < 1) bolt(b[0], b[1], b[2], b[3], c2, (1 - age) * .9); });
    }
    for (var n = 0; n < P.length; n++) {
      var p = P[n]; p.life++; p.x += p.vx; p.y += p.vy;
      if (kind === 'embers' || kind === 'flame' || kind === 'wild') p.vx += Math.sin((p.y + t * 60) * .02) * .02;
      var lf = p.life / p.max, fade = lf < .15 ? lf / .15 : lf > .75 ? (1 - lf) / .25 : 1;
      if (p.life > p.max || p.y < -40 || p.y > H + 40 || p.x < -60 || p.x > W + 60) { P[n] = spawn(false); continue; }
      if (kind === 'rain') {
        var gr = cx.createLinearGradient(p.x, p.y - p.len, p.x, p.y); gr.addColorStop(0, rgba(col, 0)); gr.addColorStop(1, rgba(c2, .75));
        cx.strokeStyle = gr; cx.lineWidth = p.r; cx.beginPath(); cx.moveTo(p.x, p.y - p.len); cx.lineTo(p.x, p.y); cx.stroke();
        if (Math.random() < .02) { cx.fillStyle = rgba(c2, .9); cx.fillRect(p.x - 1, p.y - 1, 2, 2); }
      } else if (kind === 'mist') {
        var gm = cx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r); gm.addColorStop(0, rgba(col, .16 * fade)); gm.addColorStop(1, rgba(col, 0));
        cx.fillStyle = gm; cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, Math.PI * 2); cx.fill();
      } else if (kind === 'twinkle' || kind === 'crown') {
        var tw = (.5 + .5 * Math.sin(t * 4 + n * 1.7)) * fade, s = p.r * (1 + tw * 1.6);
        cx.fillStyle = rgba(c2, .85 * tw); cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, Math.PI * 2); cx.fill();
        cx.strokeStyle = rgba(c2, .5 * tw); cx.lineWidth = .8; cx.beginPath(); cx.moveTo(p.x - s * 2.2, p.y); cx.lineTo(p.x + s * 2.2, p.y); cx.moveTo(p.x, p.y - s * 2.2); cx.lineTo(p.x, p.y + s * 2.2); cx.stroke();
      } else {
        var fl = kind === 'flame' ? .7 + .3 * Math.sin(t * 9 + n) : 1;
        cx.fillStyle = rgba(n % 3 ? col : c2, .9 * fade * fl); cx.shadowColor = rgba(col, .8); cx.shadowBlur = MOB ? 0 : 8;
        cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, Math.PI * 2); cx.fill(); cx.shadowBlur = 0;
      }
    }
    raf = requestAnimationFrame(frame);
  };
  var kick = function () { if (!raf && onScreen && !document.hidden) raf = requestAnimationFrame(frame); };

  /* put the canvas on the card that is showing now */
  var attach = function (c) {
    if (!c) return; var box = c.querySelector('.imageContainer'); if (!box) return;
    card = c; box.appendChild(cv);
    var nm = nameOf(c); if (!KIND[nm] && (c.__phxRt || 0) < 2) { c.__phxRt = (c.__phxRt || 0) + 1; setTimeout(function () { if (card === c) attach(c); }, 900); }
    kind = KIND[nm] || 'twinkle'; col = COL[kind];
    var im = box.querySelector('img'); size(); reset(); kick();
    if (im && im.currentSrc) sample(im.currentSrc || im.src, kind, function (cc) { if (card === c) col = cc; });
  };
  var activeCard = function () {
    var sw = SL.swiper; if (sw && sw.slides) { var s = sw.slides[sw.activeIndex]; return s && (s.classList.contains('planCard') ? s : s.querySelector('.planCard')); }
    return SL.querySelector('.swiper-slide-active .planCard, .swiper-slide-active.planCard') || SL.querySelector('.planCard');
  };
  var hook = function () {
    var sw = SL.swiper; if (!sw || !sw.on) return false;
    sw.on('slideChange', function () { setTimeout(function () { attach(activeCard()); }, 60); });
    /* a picture swapped to the PHOINEXES set after load: read its colour again */
    SL.addEventListener('load', function (e) { if (card && e.target && card.contains(e.target)) sample(e.target.currentSrc || e.target.src, kind, function (cc) { col = cc; }); }, true);
    attach(activeCard()); return true;
  };
  var tries = 0; (function w() { if (!hook() && ++tries < 40) setTimeout(w, 250); })();
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { onScreen = es[0].isIntersecting; if (onScreen) kick(); }).observe(SL);
  document.addEventListener('visibilitychange', kick);
  window.addEventListener('resize', function () { size(); });
})();
