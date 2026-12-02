/* PHOINEXES — live effect in the eye of every plan picture (test mode): main page plan slider, «Инвестировать», «Мои активы» and wherever a PHOINEXES eye picture is shown.
   Each picture gets its own small canvas; the effect stays inside the eye opening (under the lids) and starts at the pupil.
   Only pictures on screen are animated (at most 3 at a time, 1 on phones); colours come from the picture itself. */
(function () {
  'use strict';
  if (window.__phxFx) return; window.__phxFx = true;
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var MOB = !!(window.matchMedia && (matchMedia('(max-width: 900px)').matches || matchMedia('(pointer: coarse)').matches));
  var MAXN = MOB ? 1 : 3, DPR = Math.min(window.devicePixelRatio || 1, MOB ? 1.25 : 1.5), cache = {}, t0 = performance.now();
  /* which effect for which plan */
  var KIND = {
    firebird: 'embers', pyrogenesis: 'embers', wildfire: 'wild', prometheus: 'flame',
    alfa: 'rise', alpha: 'rise', enigma: 'mist', pulsar: 'rings', prime: 'twinkle', supreme: 'crown',
    triumph: 'glint', solaris: 'sun', titanus: 'arcs',
    nova: 'twinkle', helix: 'rain', quantum: 'rings', titan: 'arcs', genesis: 'embers', elysium: 'crown'
  };
  /* fallback colours when the picture cannot be read */
  var COL = { embers: [255, 120, 30], wild: [255, 70, 20], flame: [255, 140, 40], rain: [52, 211, 153], rise: [52, 211, 153], mist: [168, 85, 247], rings: [80, 180, 255], twinkle: [255, 210, 120], crown: [255, 200, 90], glint: [255, 200, 90], sun: [255, 170, 60], arcs: [150, 200, 255] };
  /* the PHOINEXES eye pictures share one layout: the pupil's centre, its size and the eye opening (between the lids),
     as shares of the picture's width / height — measured on the pictures themselves */
  var EYE0 = [0.792, 0.418], R_PUP = 0.095, R_IRIS = 0.44;
  var LID = [[0.722, 0.57], [0.733, 0.45], [0.75, 0.37], [0.775, 0.30], [0.81, 0.265], [0.85, 0.24], [0.885, 0.235], [0.9, 0.27], [0.902, 0.36], [0.895, 0.47], [0.877, 0.565], [0.848, 0.64], [0.81, 0.69], [0.772, 0.685], [0.742, 0.645]];

  var N = function (n) { return MOB ? Math.round(n * .55) : n; };
  var st = document.createElement('style');
  st.textContent = 'canvas.phx-pfx{position:absolute;pointer-events:none;z-index:1;mix-blend-mode:screen}';
  document.head.appendChild(st);

  var rnd = function (a, b) { return a + Math.random() * (b - a); };
  var rgba = function (c, a) { return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + Math.max(0, Math.min(1, a)).toFixed(3) + ')'; };
  var lighten = function (c, k) { return [Math.round(c[0] + (255 - c[0]) * k), Math.round(c[1] + (255 - c[1]) * k), Math.round(c[2] + (255 - c[2]) * k)]; };

  /* colour of the iris and the pupil's place, read once per picture from a CORS copy of it */
  var read = function (src, k, eyeSet, cb) {
    if (cache[src]) return cb(cache[src]);
    var im = new Image(); im.crossOrigin = 'anonymous';
    im.onload = function () {
      var out = { col: COL[k], eye: eyeSet ? EYE0.slice() : null };
      try {
        var w = 200, h = Math.max(20, Math.round(200 * im.naturalHeight / im.naturalWidth)), c = document.createElement('canvas'); c.width = w; c.height = h;
        var g = c.getContext('2d'); g.drawImage(im, 0, 0, w, h);
        var d = g.getImageData(0, 0, w, h).data, L = function (x, y) { var i = (y * w + x) * 4; return d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11; };
        /* strongest colour in a ring around the pupil = the iris */
        var ce = out.eye || [.5, .5], best = null, bs = 0;
        for (var a = 0; a < 64; a++) for (var rr = .14; rr < .32; rr += .03) {
          var px = Math.round(ce[0] * w + Math.cos(a / 64 * 6.283) * rr * h), py = Math.round(ce[1] * h + Math.sin(a / 64 * 6.283) * rr * h);
          if (px < 0 || py < 0 || px >= w || py >= h) continue;
          var i = (py * w + px) * 4, r = d[i], gg = d[i + 1], b = d[i + 2], mx = Math.max(r, gg, b), mn = Math.min(r, gg, b), sc = (mx ? (mx - mn) / mx : 0) * mx;
          if (sc > bs) { bs = sc; best = [r, gg, b]; }
        }
        if (best && bs > 40) out.col = best;
      } catch (e) {}
      cache[src] = out; cb(out);
    };
    im.onerror = function () { cb({ col: COL[k], eye: eyeSet ? EYE0.slice() : null }); };
    im.src = src;
  };

  var RE = /phoinexes-widget\/plan-([a-z]+)\.webp/i;
  var srcOf = function (el) { if (el.tagName === 'IMG') return el.currentSrc || el.src || ''; var m = /url\(["']?([^"')]+)/.exec(getComputedStyle(el).backgroundImage || ''); return m ? m[1] : ''; };

  /* one effect on one picture element (an <img> with object-fit, or a block with a background picture) */
  var Fx = function (el, name) {
    var cv = document.createElement('canvas'); cv.className = 'phx-pfx'; cv.setAttribute('aria-hidden', 'true');
    var cx = cv.getContext('2d'), BLUR = 'filter' in cx, W = 0, H = 0, P = [], EX = 0, EY = 0, RP = 0, RI = 0, POLY = [], arcsT = 0, arcsNow = [];
    var kind = KIND[name] || 'twinkle', col = name === 'alfa' ? [52, 211, 153] : COL[kind];
    var parent = el.parentNode; if (!parent) return null;
    if (getComputedStyle(parent).position === 'static') parent.style.position = 'relative';
    parent.insertBefore(cv, el.nextSibling);

    var spawn = function (fresh) {
      var p = { a: rnd(0, 6.2832), d: rnd(RP * 1.05, RI * .95), va: rnd(.002, .007) * (Math.random() < .5 ? -1 : 1), vd: 0, life: 0, max: rnd(90, 200), r: rnd(.8, 2.2) };
      switch (kind) {
        case 'embers': case 'flame': p.vd = rnd(.12, .45); p.d = rnd(RP * 1.05, RI * .6); p.va *= .6; p.r = rnd(1, 2.6); break;
        case 'wild': p.vd = rnd(.2, .7); p.va = rnd(.008, .018); p.d = rnd(RP, RI * .5); break;
        case 'rise': p.x = rnd(-RI * .75, RI * .75); p.y = fresh ? rnd(-RI * .7, RI * .6) : rnd(RI * .15, RI * .65); p.vy = -rnd(.7, 1.9); p.vx = rnd(-.35, .35); p.max = rnd(55, 130); p.r = rnd(1.2, 3.2); break;
        case 'rain': p.x = rnd(-RI, RI); p.y = fresh ? rnd(-RI, RI) : -RI - rnd(0, 20); p.vy = rnd(1, 2.4); p.len = rnd(6, 16); p.max = 9999; p.r = rnd(.9, 1.6); break;
        case 'mist': p.r = rnd(RI * .18, RI * .34); p.va = rnd(.002, .005); p.max = rnd(300, 520); break;
        case 'rings': p.r = rnd(.6, 1.4); p.va = rnd(.004, .01); break;
        case 'sun': p.vd = rnd(-.15, .15); p.va = rnd(.003, .008); break;
        default: p.va *= .4;
      }
      if (fresh) p.life = rnd(0, p.max);
      return p;
    };
    var reset = function () {
      var n = { embers: 46, flame: 52, wild: 56, rain: 40, rise: 80, mist: 14, twinkle: 30, crown: 34, rings: 22, glint: 24, sun: 30, arcs: 14 }[kind] || 30;
      P = []; for (var i = 0; i < N(n); i++) P.push(spawn(true));
    };
    var bolt = function (x1, y1, x2, y2, c, a) {
      cx.strokeStyle = rgba(c, a); cx.lineWidth = 1.2; cx.shadowColor = rgba(c, a); cx.shadowBlur = 10; cx.beginPath(); cx.moveTo(x1, y1);
      var seg = 6, j = RI * .06; for (var i = 1; i < seg; i++) { var k = i / seg; cx.lineTo(x1 + (x2 - x1) * k + rnd(-j, j), y1 + (y2 - y1) * k + rnd(-j, j)); }
      cx.lineTo(x2, y2); cx.stroke(); cx.shadowBlur = 0;
    };
    var arcsT = 0, arcsNow = [];
    var NW = 1600, NH = 420;
    var size = function () {
      var r = el.getBoundingClientRect(), pr = parent.getBoundingClientRect(); if (!r.width || !r.height) { W = 0; return; }
      cv.style.left = (r.left - pr.left - parent.clientLeft) + 'px'; cv.style.top = (r.top - pr.top - parent.clientTop) + 'px'; cv.style.width = r.width + 'px'; cv.style.height = r.height + 'px';
      W = Math.round(r.width); H = Math.round(r.height); cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR); cx.setTransform(DPR, 0, 0, DPR, 0, 0);
      /* where the picture's eye lands on screen: cover-fit with the element's own position */
      var cs = getComputedStyle(el), pos = (el.tagName === 'IMG' ? cs.objectPosition : cs.backgroundPosition) || '50% 50%', fit = el.tagName === 'IMG' ? cs.objectFit : cs.backgroundSize;
      var pp = pos.split(/\s+/), px = /%$/.test(pp[0]) ? parseFloat(pp[0]) / 100 : .5, py = /%$/.test(pp[1] || '') ? parseFloat(pp[1]) / 100 : .5;
      var s = fit === 'contain' ? Math.min(W / NW, H / NH) : Math.max(W / NW, H / NH), dw = NW * s, dh = NH * s, ox = (W - dw) * px, oy = (H - dh) * py;
      EX = ox + EYE0[0] * dw; EY = oy + EYE0[1] * dh; RP = R_PUP * dh; RI = R_IRIS * dh;
      POLY = LID.map(function (q) { return [ox + q[0] * dw, oy + q[1] * dh]; });
      reset();
    };
    var draw = function (now) {
      if (!W || !RI) return;
    var t = (now - t0) / 1000, c2 = lighten(col, .5), TAU = 6.2832;
    cx.clearRect(0, 0, W, H);
    cx.globalCompositeOperation = 'source-over';
    /* soft glow breathing in the iris */
    var br = .10 + .06 * Math.sin(t * 1.6), gl = cx.createRadialGradient(EX, EY, RP * .9, EX, EY, RI);
    gl.addColorStop(0, rgba(col, br)); gl.addColorStop(1, rgba(col, 0)); cx.fillStyle = gl; cx.beginPath(); cx.arc(EX, EY, RI, 0, TAU); cx.fill();

    if (kind === 'rings') {
      for (var r = 0; r < 3; r++) { var ph = (t * .45 + r / 3) % 1, rr = RP + ph * (RI - RP), al = Math.sin(ph * Math.PI) * .6; cx.strokeStyle = rgba(c2, al); cx.lineWidth = 1.6; cx.beginPath(); cx.arc(EX, EY, rr, 0, TAU); cx.stroke(); }
    }
    if (kind === 'sun' || kind === 'glint') {
      /* short light spokes from the pupil's edge across the iris */
      var nS = kind === 'sun' ? 16 : 10, rot = t * (kind === 'sun' ? .25 : .12);
      cx.lineCap = 'round';
      for (var i = 0; i < nS; i++) {
        var an = rot + i / nS * TAU, pulse = .5 + .5 * Math.sin(t * 2.2 + i * 1.3), r1 = RP * 1.08, r2 = RP + (RI - RP) * (.55 + .4 * pulse);
        var lg = cx.createLinearGradient(EX + Math.cos(an) * r1, EY + Math.sin(an) * r1, EX + Math.cos(an) * r2, EY + Math.sin(an) * r2);
        lg.addColorStop(0, rgba(c2, .55 * pulse)); lg.addColorStop(1, rgba(col, 0)); cx.strokeStyle = lg; cx.lineWidth = kind === 'sun' ? 2.2 : 1.6;
        cx.beginPath(); cx.moveTo(EX + Math.cos(an) * r1, EY + Math.sin(an) * r1); cx.lineTo(EX + Math.cos(an) * r2, EY + Math.sin(an) * r2); cx.stroke();
      }
      if (kind === 'glint') {
        /* one bright glint travelling round the iris */
        var ga = t * .7, gx = EX + Math.cos(ga) * RI * .72, gy = EY + Math.sin(ga) * RI * .72, gs = RI * .09;
        var gg = cx.createRadialGradient(gx, gy, 0, gx, gy, gs * 2.2); gg.addColorStop(0, rgba([255, 255, 255], .9)); gg.addColorStop(.3, rgba(c2, .5)); gg.addColorStop(1, rgba(col, 0));
        cx.fillStyle = gg; cx.beginPath(); cx.arc(gx, gy, gs * 2.2, 0, TAU); cx.fill();
      }
    }
    if (kind === 'mist') {
      /* «Enigma»: three slow glowing spiral arms turning round the pupil, plus a breathing violet halo */
      var halo = cx.createRadialGradient(EX, EY, RP, EX, EY, RI * .9); halo.addColorStop(0, rgba(c2, .32 + .14 * Math.sin(t * 1.3))); halo.addColorStop(1, rgba(col, 0));
      cx.fillStyle = halo; cx.beginPath(); cx.arc(EX, EY, RI * .9, 0, TAU); cx.fill();
      for (var arm = 0; arm < 3; arm++) for (var q = 0; q < 26; q++) {
        var u = q / 26, ang = t * .5 + arm * TAU / 3 + u * 4.2, dd = RP * 1.1 + u * (RI - RP * 1.1), sz = 1 + u * 2.2;
        cx.fillStyle = rgba(q % 4 ? c2 : [255, 255, 255], (1 - u) * .85); cx.beginPath(); cx.arc(EX + Math.cos(ang) * dd, EY + Math.sin(ang) * dd, sz, 0, TAU); cx.fill();
      }
    }
    if (kind === 'arcs') {
      if (now - arcsT > rnd(450, 1300)) { arcsT = now; arcsNow = []; var k2 = 1 + (Math.random() * 2 | 0); for (var j = 0; j < k2; j++) { var a1 = rnd(0, TAU), a2 = a1 + rnd(-.6, .6); arcsNow.push([EX + Math.cos(a1) * RP * 1.05, EY + Math.sin(a1) * RP * 1.05, EX + Math.cos(a2) * RI * .92, EY + Math.sin(a2) * RI * .92, now]); } }
      arcsNow.forEach(function (b) { var age = (now - b[4]) / 240; if (age < 1) bolt(b[0], b[1], b[2], b[3], c2, (1 - age) * .9); });
    }

    for (var n = 0; n < P.length; n++) {
      var p = P[n]; p.life++;
      var lf = p.life / p.max, fade = lf < .15 ? lf / .15 : lf > .75 ? (1 - lf) / .25 : 1;
      if (kind === 'rise') {
        /* flame tongues: rise up, flicker and wobble at random, vanish under the lid */
        p.vx += rnd(-.22, .22); p.vx *= .92; p.x += p.vx + Math.sin(t * 7 + n * 2.3) * .5; p.y += p.vy; p.vy *= 1.004;
        if (p.life > p.max || p.y < -RI * 1.1) { P[n] = spawn(false); continue; }
        var fx = EX + p.x, fy = EY + p.y, fk = (.55 + .45 * Math.sin(t * 14 + n * 3.1)) * fade, rr2 = p.r * (1.2 - lf * .7);
        var fg = cx.createRadialGradient(fx, fy, 0, fx, fy, rr2 * 3.2); fg.addColorStop(0, rgba([255, 255, 255], .9 * fk)); fg.addColorStop(.3, rgba(c2, .8 * fk)); fg.addColorStop(1, rgba(col, 0));
        cx.fillStyle = fg; cx.beginPath(); cx.ellipse(fx, fy, rr2 * 2, rr2 * 3.4, p.vx * .3, 0, TAU); cx.fill();
        continue;
      }
      if (kind === 'rain') {
        p.y += p.vy; if (p.y > RI + 10) { P[n] = spawn(false); continue; }
        var x = EX + p.x, y = EY + p.y, gr = cx.createLinearGradient(x, y - p.len, x, y); gr.addColorStop(0, rgba(col, 0)); gr.addColorStop(1, rgba(c2, .8));
        cx.strokeStyle = gr; cx.lineWidth = p.r; cx.beginPath(); cx.moveTo(x, y - p.len); cx.lineTo(x, y); cx.stroke();
        continue;
      }
      p.a += p.va; p.d += p.vd;
      if (p.life > p.max || p.d > RI * 1.02 || p.d < RP * .9) { P[n] = spawn(false); continue; }
      var px2 = EX + Math.cos(p.a) * p.d, py2 = EY + Math.sin(p.a) * p.d;
      if (kind === 'mist') {
        var gm = cx.createRadialGradient(px2, py2, 0, px2, py2, p.r); gm.addColorStop(0, rgba(c2, .5 * fade)); gm.addColorStop(.45, rgba(col, .28 * fade)); gm.addColorStop(1, rgba(col, 0));
        cx.fillStyle = gm; cx.beginPath(); cx.arc(px2, py2, p.r, 0, TAU); cx.fill();
      } else if (kind === 'twinkle' || kind === 'crown' || kind === 'glint') {
        var tw = (.5 + .5 * Math.sin(t * 4 + n * 1.7)) * fade, s = p.r * (1 + tw * 1.4);
        cx.fillStyle = rgba(c2, .9 * tw); cx.beginPath(); cx.arc(px2, py2, p.r, 0, TAU); cx.fill();
        if (tw > .55) { cx.strokeStyle = rgba(c2, .45 * tw); cx.lineWidth = .7; cx.beginPath(); cx.moveTo(px2 - s * 2, py2); cx.lineTo(px2 + s * 2, py2); cx.moveTo(px2, py2 - s * 2); cx.lineTo(px2, py2 + s * 2); cx.stroke(); }
      } else {
        var fl = kind === 'flame' ? .7 + .3 * Math.sin(t * 9 + n) : 1;
        cx.fillStyle = rgba(n % 3 ? col : c2, .95 * fade * fl); cx.shadowColor = rgba(col, .8); cx.shadowBlur = MOB ? 0 : 6;
        cx.beginPath(); cx.arc(px2, py2, p.r, 0, TAU); cx.fill(); cx.shadowBlur = 0;
      }
    }
    /* keep it all inside the eye opening: anything that drifts up goes under the lid */
    cx.globalCompositeOperation = 'destination-in';
    if (BLUR) cx.filter = 'blur(' + Math.max(2, RP * .12).toFixed(1) + 'px)';
    cx.fillStyle = '#000'; cx.beginPath(); POLY.forEach(function (q, i) { if (i) cx.lineTo(q[0], q[1]); else cx.moveTo(q[0], q[1]); }); cx.closePath(); cx.fill();
    cx.filter = 'none';
    /* the pupil stays dark */
    cx.globalCompositeOperation = 'destination-out';
    var pk = cx.createRadialGradient(EX, EY, 0, EX, EY, RP * 1.05); pk.addColorStop(0, 'rgba(0,0,0,.75)'); pk.addColorStop(.8, 'rgba(0,0,0,.45)'); pk.addColorStop(1, 'rgba(0,0,0,0)');
    cx.fillStyle = pk; cx.beginPath(); cx.arc(EX, EY, RP * 1.05, 0, TAU); cx.fill();
    cx.globalCompositeOperation = 'source-over';
    };
    var clear = function () { if (W) cx.clearRect(0, 0, W, H); };
    var src = srcOf(el); if (src && name !== 'alfa') read(src, kind, true, function (o) { col = o.col; });
    size();
    return { el: el, cv: cv, size: size, draw: draw, clear: clear, vis: 0, on: false };
  };

  /* find every PHOINEXES eye picture on the page (again when the page changes) */
  var all = [], io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) { es.forEach(function (e) { var f = e.target.__phxFxI; if (f) f.vis = e.isIntersecting ? e.intersectionRatio : 0; }); pick(); }, { threshold: [0, .25, .5, .75, 1] }) : null;
  var scan = function () {
    var els = [].slice.call(document.querySelectorAll('img.phx-pimg, img[src*="phoinexes-widget/plan-"], .bg, .imageContainer, [style*="plan-"]'));
    els.forEach(function (el) {
      if (el.__phxFxI || el.__phxFxNo) return;
      var m = RE.exec(srcOf(el)); if (!m) { if (el.tagName === 'IMG') el.__phxFxNo = 1; return; }
      var r = el.getBoundingClientRect(); if (r.width < 160 || r.height < 90) return;
      var f = Fx(el, m[1].toLowerCase()); if (!f) return; el.__phxFxI = f; all.push(f); if (io) io.observe(el); else f.vis = 1;
    });
    pick();
  };
  /* the slider on the main page: only the slide that is showing */
  var shown = function (f) { var s = f.el.closest && f.el.closest('.swiper-slide'); return !s || s.classList.contains('swiper-slide-active'); };
  var pick = function () {
    var cand = all.filter(function (f) { return f.vis > 0 && document.body.contains(f.el) && shown(f); }).sort(function (a, b) { return b.vis - a.vis; }).slice(0, MAXN);
    all.forEach(function (f) { var on = cand.indexOf(f) >= 0; if (f.on && !on) f.clear(); if (on && !f.on) f.size(); f.on = on; });
    kick();
  };
  var raf = 0, frame = function (now) { raf = 0; if (document.hidden) return; var any = false; all.forEach(function (f) { if (f.on) { any = true; f.draw(now); } }); if (any) raf = requestAnimationFrame(frame); };
  var kick = function () { if (!raf && !document.hidden) raf = requestAnimationFrame(frame); };
  document.addEventListener('visibilitychange', kick);
  var rT = 0; window.addEventListener('resize', function () { clearTimeout(rT); rT = setTimeout(function () { all.forEach(function (f) { f.size(); }); }, 150); });
  /* slides changing, filters on «Мои активы», pictures swapped to the PHOINEXES set after load */
  document.addEventListener('click', function () { setTimeout(function () { scan(); pick(); }, 350); }, true);
  document.addEventListener('load', function (e) { if (e.target && e.target.tagName === 'IMG' && RE.test(e.target.src || '')) { e.target.__phxFxNo = 0; setTimeout(scan, 50); } }, true);
  var sl = document.querySelector('.planSlider'); (function hk(n) { var sw = sl && sl.swiper; if (sw && sw.on) sw.on('slideChange', function () { setTimeout(pick, 80); }); else if (sl && n < 40) setTimeout(function () { hk(n + 1); }, 250); })(0);
  scan(); setTimeout(scan, 1200); setTimeout(scan, 3000); setTimeout(scan, 6000);
})();
