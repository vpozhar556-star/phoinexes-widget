/* PHOINEXES — live effect in the eye of every plan picture (test mode, + New Year plans with their own eye): main page plan slider, «Инвестировать», «Мои активы» and wherever a PHOINEXES eye picture is shown.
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
    nova: 'twinkle', helix: 'rain', quantum: 'rings', titan: 'arcs', genesis: 'embers', elysium: 'crown',
    vacuum: 'frost', skyline: 'fireworks', immortal: 'embers', radiance: 'starburst', aurora: 'aurora', eternity: 'infinity'
  };
  /* the PHOINEXES marks in the eye: how many (Pulse + → 2, Pulse Pro → 3), size, see-through level and each plan's own motion */
  var STY = {
    prometheus: { n: 2, sp: .45, z: .26, a: .38, m: 'flick' }, supreme: { n: 2, sp: .22, z: .28, a: .36, m: 'regal' },
    solaris: { n: 2, sp: .35, z: .27, a: .38, m: 'pulse' }, firebird: { n: 2, sp: .6, z: .25, a: .36, m: 'trail' },
    wildfire: { n: 3, sp: 1.1, z: .22, a: .36, m: 'flick', rev: 1 }, alfa: { n: 3, sp: .4, z: .24, a: .38, m: 'bob' },
    enigma: { n: 3, sp: .7, z: .3, a: .5, m: 'ghost' }, pulsar: { n: 3, sp: .5, z: .24, a: .38, m: 'pulse', rev: 1 },
    prime: { n: 3, sp: .3, z: .23, a: .4, m: 'twinkle' }, triumph: { n: 3, sp: .26, z: .25, a: .38, m: 'regal', rev: 1 },
    titanus: { n: 3, sp: .55, z: .24, a: .38, m: 'volt' }, pyrogenesis: { n: 2, sp: .5, z: .25, a: .36, m: 'trail', rev: 1 },
    vacuum: { n: 3, sp: .5, z: .26, a: .45, m: 'ghost' }, skyline: { n: 3, sp: .3, z: .23, a: .4, m: 'twinkle' },
    immortal: { n: 3, sp: .9, z: .22, a: .36, m: 'flick' }, radiance: { n: 3, sp: .35, z: .25, a: .38, m: 'pulse' },
    aurora: { n: 3, sp: .5, z: .24, a: .4, m: 'pulse', rev: 1 }, eternity: { n: 3, sp: .26, z: .25, a: .38, m: 'regal' },
    _: { n: 1, sp: .3, z: .24, a: .32, m: '' }
  };
  /* fallback colours when the picture cannot be read */
  var COL = { embers: [255, 120, 30], wild: [255, 70, 20], flame: [255, 140, 40], rain: [52, 211, 153], rise: [52, 211, 153], mist: [168, 85, 247], rings: [80, 180, 255], twinkle: [255, 210, 120], crown: [255, 200, 90], glint: [255, 200, 90], sun: [255, 170, 60], arcs: [150, 200, 255], frost: [140, 205, 255], fireworks: [255, 190, 90], starburst: [255, 210, 110], aurora: [150, 120, 255], infinity: [235, 200, 90] };
  /* the PHOINEXES eye pictures share one layout: the pupil's centre, its size and the eye opening (between the lids),
     as shares of the picture's width / height — measured on the pictures themselves */
  var EYE0 = [0.792, 0.418], R_PUP = 0.095, R_IRIS = 0.44;
  var LID = [[0.722, 0.57], [0.733, 0.45], [0.75, 0.37], [0.775, 0.30], [0.81, 0.265], [0.85, 0.24], [0.885, 0.235], [0.9, 0.27], [0.902, 0.36], [0.895, 0.47], [0.877, 0.565], [0.848, 0.64], [0.81, 0.69], [0.772, 0.685], [0.742, 0.645]];
  /* New Year plan pictures (12.12.2026) have their own eye: pupil [x, y, radius] and the iris ellipse [cx, cy, rx, ry], in pixels of the 1600x420 picture */
  var GEO = {
    vacuum: { p: [1219, 213, 34], l: [[1062, 245], [1090, 182], [1150, 150], [1220, 141], [1290, 144], [1345, 165], [1375, 215], [1378, 260], [1355, 300], [1300, 325], [1220, 334], [1140, 321], [1085, 290]] },
    skyline: { p: [1273, 200, 30], l: [[1093, 225], [1120, 165], [1170, 131], [1240, 116], [1320, 113], [1395, 123], [1427, 180], [1420, 250], [1390, 290], [1320, 315], [1240, 318], [1160, 305], [1110, 270]] },
    immortal: { p: [1217, 182, 30], l: [[1047, 220], [1087, 148], [1167, 122], [1267, 120], [1333, 134], [1377, 193], [1360, 253], [1280, 287], [1200, 293], [1107, 273], [1060, 253]] },
    radiance: { p: [1225, 223, 38], l: [[1060, 253], [1113, 178], [1200, 145], [1287, 141], [1347, 154], [1370, 207], [1347, 280], [1267, 322], [1173, 326], [1093, 303]] },
    aurora: { p: [1232, 187, 44], l: [[1040, 227], [1087, 134], [1167, 99], [1267, 92], [1347, 114], [1400, 193], [1373, 273], [1280, 316], [1187, 319], [1080, 287]] },
    eternity: { p: [1190, 190, 32], l: [[1017, 213], [1067, 141], [1133, 111], [1233, 106], [1313, 124], [1367, 193], [1347, 260], [1267, 306], [1167, 309], [1060, 280]] }
  };

  var N = function (n) { return MOB ? Math.round(n * .55) : n; };
  var st = document.createElement('style');
  st.textContent = 'canvas.phx-pfx{position:absolute;pointer-events:none;z-index:1;mix-blend-mode:screen}html.phx-day canvas.phx-pfx{mix-blend-mode:normal}';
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

  /* the PHOINEXES mark (white on transparent) for the «sharingan» */
  var MARK = new Image(); MARK.src = 'data:image/png;base64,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';
  var RE = /phoinexes-widget\/(?:day\/)?plan-([a-z]+)\.webp/i;
  var srcOf = function (el) { if (el.tagName === 'IMG') return el.currentSrc || el.src || ''; var m = /url\(["']?([^"')]+)/.exec(getComputedStyle(el).backgroundImage || ''); return m ? m[1] : ''; };

  /* one effect on one picture element (an <img> with object-fit, or a block with a background picture) */
  var Fx = function (el, name) {
    var cv = document.createElement('canvas'); cv.className = 'phx-pfx'; cv.setAttribute('aria-hidden', 'true');
    var NY = 0, FW = [], fwT = 0, SN = [], tint = null, tintC = '', cx = cv.getContext('2d'), BLUR = 'filter' in cx, W = 0, H = 0, P = [], EX = 0, EY = 0, RP = 0, RI = 0, POLY = [], arcsT = 0, arcsNow = [];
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
        case 'frost': p.r = rnd(2.4, 5.5); p.va = rnd(.0015, .004) * (Math.random() < .5 ? -1 : 1); p.rot = rnd(0, 6.28); p.spin = rnd(-.02, .02); p.max = rnd(160, 320); break;
        case 'starburst': p.va = rnd(.001, .003); p.r = rnd(1.2, 2.6); p.max = rnd(90, 180); break;
        case 'aurora': p.va = rnd(.004, .01); p.r = rnd(.8, 1.8); p.hue = rnd(0, 360); break;
        case 'infinity': p.u = rnd(0, 6.2832); p.vu = rnd(.006, .013); p.off = rnd(-1, 1); p.r = rnd(.9, 2.1); p.max = rnd(220, 420); break;
        default: p.va *= .4;
      }
      if (fresh) p.life = rnd(0, p.max);
      return p;
    };
    var reset = function () {
      var n = { frost: 20, starburst: 24, aurora: 26, infinity: 44, fireworks: 0, embers: 46, flame: 52, wild: 56, rain: 40, rise: 80, mist: 14, twinkle: 30, crown: 34, rings: 22, glint: 24, sun: 30, arcs: 14 }[kind] || 30;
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
      /* layout sizes (the cabinet is zoomed, so screen rectangles would not match); the canvas copies the picture's own transform */
      var cs = getComputedStyle(el); W = el.offsetWidth; H = el.offsetHeight; if (!W || !H) { W = 0; return; }
      cv.style.left = el.offsetLeft + 'px'; cv.style.top = el.offsetTop + 'px'; cv.style.width = W + 'px'; cv.style.height = H + 'px';
      cv.style.transform = cs.transform === 'none' ? '' : cs.transform; cv.style.transformOrigin = cs.transformOrigin;
      cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR); cx.setTransform(DPR, 0, 0, DPR, 0, 0);
      /* where the picture's eye lands: cover-fit with the element's own position */
      var pos = (el.tagName === 'IMG' ? cs.objectPosition : cs.backgroundPosition) || '50% 50%', fit = el.tagName === 'IMG' ? cs.objectFit : cs.backgroundSize;
      var pp = pos.split(/\s+/), px = /%$/.test(pp[0]) ? parseFloat(pp[0]) / 100 : .5, py = /%$/.test(pp[1] || '') ? parseFloat(pp[1]) / 100 : .5;
      var s = fit === 'contain' ? Math.min(W / NW, H / NH) : Math.max(W / NW, H / NH), dw = NW * s, dh = NH * s, ox = (W - dw) * px, oy = (H - dh) * py;
      var g = GEO[name];
      if (g) {
        /* the traced eye opening; the effect's radius = the free room round the pupil, so nothing reaches the lids or the brow */
        EX = ox + g.p[0] * s; EY = oy + g.p[1] * s; RP = g.p[2] * s; POLY = g.l.map(function (q) { return [ox + q[0] * s, oy + q[1] * s]; });
        var dm = 1e9; for (var q = 0; q < g.l.length; q++) { var A = g.l[q], Bq = g.l[(q + 1) % g.l.length], vx = Bq[0] - A[0], vy = Bq[1] - A[1], tt = Math.max(0, Math.min(1, ((g.p[0] - A[0]) * vx + (g.p[1] - A[1]) * vy) / (vx * vx + vy * vy))), dx = A[0] + vx * tt - g.p[0], dy = A[1] + vy * tt - g.p[1]; dm = Math.min(dm, Math.sqrt(dx * dx + dy * dy)); }
        RI = dm * .96 * s; NY = 1;
      } else {
        EX = ox + EYE0[0] * dw; EY = oy + EYE0[1] * dh; RP = R_PUP * dh; RI = R_IRIS * dh;
        POLY = LID.map(function (q) { return [ox + q[0] * dw, oy + q[1] * dh]; });
      }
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

    if (NY) {
      /* New Year plans — tech: a thin HUD ring round the pupil (segments turning one way, a dotted ring the other; 12.12: the running light ball removed) */
      var RH = RP + (RI - RP) * .8;
      /* 12.12: no HUD lines on Aurora (the operator asked) */
      if (kind !== 'aurora') {
      cx.lineWidth = 1.2; cx.strokeStyle = rgba(c2, .3);
      for (var hs = 0; hs < 4; hs++) { var h0 = t * .35 + hs * TAU / 4; cx.beginPath(); cx.arc(EX, EY, RH, h0, h0 + .85); cx.stroke(); }
      if (cx.setLineDash) { cx.setLineDash([2, 6]); cx.strokeStyle = rgba(c2, .22); cx.beginPath(); cx.arc(EX, EY, RH * .88, -t * .25, -t * .25 + TAU); cx.stroke(); cx.setLineDash([]); }
      }
      /* winter: a few soft snow points drifting down inside the eye */
      if (!SN.length) for (var sn = 0; sn < N(12); sn++) SN.push({ x: rnd(-RI, RI), y: rnd(-RI, RI), v: rnd(.12, .35), r: rnd(.7, 1.6), w: rnd(0, 6.28) });
      cx.fillStyle = 'rgba(255,255,255,.55)';
      SN.forEach(function (f) { f.y += f.v; f.w += .02; if (f.y > RI) { f.y = -RI; f.x = rnd(-RI, RI); } var fx = EX + f.x + Math.sin(f.w) * 3, fy = EY + f.y; cx.beginPath(); cx.arc(fx, fy, f.r, 0, TAU); cx.fill(); });
    }
    if (kind === 'fireworks') {
      /* Skyline: small fireworks popping inside the eye */
      if (now - fwT > (fwT ? rnd(550, 1200) : 0)) { fwT = now; var fa = rnd(0, TAU), fd = rnd(RP * 1.7, RI * .72), bx = EX + Math.cos(fa) * fd, by = EY + Math.sin(fa) * fd, hue = [[255, 210, 120], [255, 160, 70], [255, 240, 200], [255, 120, 90]][Math.random() * 4 | 0];
        for (var fk2 = 0, fn = N(20); fk2 < fn; fk2++) { var fan = fk2 / fn * TAU + rnd(-.1, .1), sp = rnd(.5, 1.25) * RI * .012; FW.push({ x: bx, y: by, vx: Math.cos(fan) * sp, vy: Math.sin(fan) * sp, l: 0, c: hue }); } }
      cx.lineCap = 'round';
      FW = FW.filter(function (k) { k.l += 1; k.x += k.vx; k.y += k.vy; k.vx *= .965; k.vy = k.vy * .965 + .012; var al = 1 - k.l / 60; if (al <= 0) return false;
        cx.strokeStyle = rgba(k.c, al * .9); cx.lineWidth = 1.4; cx.beginPath(); cx.moveTo(k.x - k.vx * 3, k.y - k.vy * 3); cx.lineTo(k.x, k.y); cx.stroke(); return true; });
    }
    if (kind === 'starburst') {
      /* Radiance: the star's four long rays turning slowly and breathing */
      for (var rs = 0; rs < 4; rs++) { var ra = t * .12 + rs * Math.PI / 2 + Math.PI / 4, rl = RP + (RI - RP) * (.75 + .2 * Math.sin(t * 1.7 + rs)), rg = cx.createLinearGradient(EX, EY, EX + Math.cos(ra) * rl, EY + Math.sin(ra) * rl);
        rg.addColorStop(0, rgba([255, 250, 230], .55)); rg.addColorStop(1, rgba(col, 0)); cx.strokeStyle = rg; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(EX + Math.cos(ra) * RP, EY + Math.sin(ra) * RP); cx.lineTo(EX + Math.cos(ra) * rl, EY + Math.sin(ra) * rl); cx.stroke(); }
    }
    if (kind === 'aurora') {
      /* Aurora: northern-light ribbons flowing round the pupil, colours slowly changing */
      cx.lineCap = 'round';
      for (var ab = 0; ab < 3; ab++) { var arr = RP * 1.25 + (RI - RP) * (.18 + .22 * ab), ast = t * (.3 + .1 * ab) * (ab % 2 ? -1 : 1) + ab * 2.1, hh = (t * 30 + ab * 110) % 360;
        cx.strokeStyle = 'hsla(' + hh.toFixed(0) + ',90%,65%,.34)'; cx.lineWidth = 3.2 - ab * .6; cx.beginPath();
        for (var ai = 0; ai <= 30; ai++) { var aa = ast + ai / 30 * 2.2, ar = arr * (1 + .06 * Math.sin(aa * 3 + t * 2)); if (ai) cx.lineTo(EX + Math.cos(aa) * ar, EY + Math.sin(aa) * ar); else cx.moveTo(EX + Math.cos(aa) * ar, EY + Math.sin(aa) * ar); }
        cx.stroke(); }
    }
    if (kind === 'frost') {
      /* Vacuum: a cold breathing halo round the snowflake */
      var fh = cx.createRadialGradient(EX, EY, RP * .8, EX, EY, RI * .85); fh.addColorStop(0, rgba(c2, .2 + .1 * Math.sin(t * 1.2))); fh.addColorStop(1, rgba(col, 0)); cx.fillStyle = fh; cx.beginPath(); cx.arc(EX, EY, RI * .85, 0, TAU); cx.fill();
    }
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
    }
    /* «sharingan»: PHOINEXES marks turning round the pupil, half see-through so they read as part of the eye.
       Pulse + plans carry 2 marks, Pulse Pro plans 3; each plan moves its marks in its own way (STY) */
    if (MARK.complete && MARK.naturalWidth) {
      if (!tint || tintC !== c2.join()) { tintC = c2.join(); tint = document.createElement('canvas'); tint.width = tint.height = 80; var tg = tint.getContext('2d'); tg.drawImage(MARK, 0, 0, 80, 80); tg.globalCompositeOperation = 'source-in'; tg.fillStyle = rgba(c2, 1); tg.fillRect(0, 0, 80, 80); }
      var S = STY[name] || STY._, shR = RP + (RI - RP) * .42, shZ = (RI - RP) * S.z, shA = t * S.sp * (S.rev ? -1 : 1), m = S.m;
      if (kind !== 'aurora') { cx.strokeStyle = rgba(c2, .14 * S.a / .4); cx.lineWidth = 1; cx.beginPath(); cx.arc(EX, EY, shR, 0, TAU); cx.stroke(); }
      var mk = function (x, y, rot, z, al) { cx.save(); cx.translate(x, y); cx.rotate(rot); cx.globalAlpha = Math.max(0, Math.min(1, al)); cx.drawImage(tint, -z / 2, -z / 2, z, z); cx.restore(); };
      cx.shadowColor = rgba(c2, .6); cx.shadowBlur = MOB ? 0 : 6;
      var pts = [];
      for (var sk = 0; sk < S.n; sk++) {
        var sa = shA + sk * TAU / S.n, rr = shR, z = shZ, al = S.a, rot = sa + Math.PI / 2;
        if (m === 'flick') { al *= .65 + .35 * Math.sin(t * 11 + sk * 3) * Math.sin(t * 7.3 + sk); z *= 1 + .07 * Math.sin(t * 9 + sk * 2); }
        else if (m === 'regal') { rot = 0; al *= .75 + .6 * Math.pow(Math.max(0, Math.sin(t * 1.3 - sk * TAU / S.n)), 10); }
        else if (m === 'pulse') { var pu = Math.sin(t * 2.4); rr *= 1 + .1 * pu; z *= 1 + .12 * pu; al *= .8 + .2 * pu; }
        else if (m === 'bob') { rr *= 1 + .16 * Math.sin(t * 1.8 + sk * 2.1); rot = sa + Math.PI / 2 + .25 * Math.sin(t * 2 + sk); }
        else if (m === 'ghost') { al *= .35 + .65 * (.5 + .5 * Math.sin(t * 1.15 + sk * 2.1)); rot = sa + Math.PI / 2 + t * .9; }
        else if (m === 'twinkle') { al *= .25 + .75 * Math.pow(.5 + .5 * Math.sin(t * 2.6 + sk * 2.3), 3); rot = 0; }
        else if (m === 'volt') { rr += rnd(-1, 1) * RI * .012; sa += rnd(-1, 1) * .015; }
        var x = EX + Math.cos(sa) * rr, y = EY + Math.sin(sa) * rr; pts.push([x, y]);
        if (m === 'trail') for (var q = 4; q > 0; q--) { var ta = sa - q * .13 * (S.rev ? -1 : 1); mk(EX + Math.cos(ta) * rr, EY + Math.sin(ta) * rr, ta + Math.PI / 2, z * (1 - q * .1), al * (1 - q / 5) * .45); }
        mk(x, y, rot, z, al);
      }
      cx.globalAlpha = 1; cx.shadowBlur = 0;
      if (m === 'volt' && Math.random() < .06 && pts.length > 1) { var u = pts[Math.random() * pts.length | 0], v = pts[Math.random() * pts.length | 0]; if (u !== v) bolt(u[0], u[1], v[0], v[1], c2, .35); }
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
      if (kind === 'infinity') {
        /* Eternity: golden sparks running along the ∞ of the pupil */
        p.u += p.vu; if (p.life > p.max) { P[n] = spawn(false); continue; }
        var ia = Math.min(RI * .95, RP * 2.7), den = 1 + Math.sin(p.u) * Math.sin(p.u), ix = EX + ia * Math.cos(p.u) / den, iy = EY + ia * Math.sin(p.u) * Math.cos(p.u) / den + p.off * RP * .25;
        var ig = cx.createRadialGradient(ix, iy, 0, ix, iy, p.r * 3); ig.addColorStop(0, rgba([255, 250, 220], .95 * fade)); ig.addColorStop(.4, rgba(c2, .6 * fade)); ig.addColorStop(1, rgba(col, 0));
        cx.fillStyle = ig; cx.beginPath(); cx.arc(ix, iy, p.r * 3, 0, TAU); cx.fill();
        continue;
      }
      p.a += p.va; p.d += p.vd;
      if (p.life > p.max || p.d > RI * 1.02 || p.d < RP * .9) { P[n] = spawn(false); continue; }
      var px2 = EX + Math.cos(p.a) * p.d, py2 = EY + Math.sin(p.a) * p.d;
      if (kind === 'frost') {
        /* a small six-armed snowflake turning slowly */
        p.rot += p.spin; cx.save(); cx.translate(px2, py2); cx.rotate(p.rot); cx.strokeStyle = rgba([235, 248, 255], .85 * fade); cx.lineWidth = .9; cx.beginPath();
        for (var fa2 = 0; fa2 < 6; fa2++) { var cs = Math.cos(fa2 * Math.PI / 3), sn2 = Math.sin(fa2 * Math.PI / 3); cx.moveTo(0, 0); cx.lineTo(cs * p.r, sn2 * p.r); cx.moveTo(cs * p.r * .55 - sn2 * p.r * .22, sn2 * p.r * .55 + cs * p.r * .22); cx.lineTo(cs * p.r * .55 + sn2 * p.r * .22, sn2 * p.r * .55 - cs * p.r * .22); }
        cx.stroke(); cx.restore(); continue;
      }
      if (kind === 'starburst') {
        var sb = (.5 + .5 * Math.sin(t * 3.4 + n * 1.9)) * fade, sz = p.r * (1.5 + sb * 2.5);
        cx.fillStyle = rgba([255, 245, 210], .85 * sb); cx.beginPath(); cx.moveTo(px2, py2 - sz); cx.quadraticCurveTo(px2, py2, px2 + sz, py2); cx.quadraticCurveTo(px2, py2, px2, py2 + sz); cx.quadraticCurveTo(px2, py2, px2 - sz, py2); cx.quadraticCurveTo(px2, py2, px2, py2 - sz); cx.fill();
        continue;
      }
      if (kind === 'aurora') {
        p.hue = (p.hue + .6) % 360; cx.fillStyle = 'hsla(' + p.hue.toFixed(0) + ',95%,72%,' + (.85 * fade).toFixed(3) + ')'; cx.beginPath(); cx.arc(px2, py2, p.r, 0, TAU); cx.fill();
        continue;
      }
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
    var cand = all.filter(function (f) { return f.hov && f.vis > 0 && document.body.contains(f.el) && shown(f); }).sort(function (a, b) { return b.vis - a.vis; }).slice(0, MAXN);
    all.forEach(function (f) { var on = cand.indexOf(f) >= 0; if (f.on && !on) f.clear(); if (on && !f.on) f.size(); f.on = on; });
    kick();
  };

  /* 14.12.2026: the effect runs ONLY on the picture under the mouse (on phones: for 6 s after a tap) — nothing animates by itself, so the pages stay light */
  var HV = null, hvT = 0;
  var cardOf = function (el) { return (el.closest && el.closest('.phx-ac,.tarifCard,.planListCard,.assetsCard,.swiper-slide,.layoutItem')) || el.parentNode || el; };
  var setHv = function (f) { if (HV === f) return; if (HV) HV.hov = false; HV = f; if (f) f.hov = true; pick(); };
  var hitOf = function (t) { for (var i = 0; i < all.length; i++) { var f = all[i], c = f.card || (f.card = cardOf(f.el)); if (c && t && c.contains(t)) return f; } return null; };
  document.addEventListener('pointerover', function (e) {
    var f = hitOf(e.target); setHv(f); clearTimeout(hvT);
    if (f && e.pointerType && e.pointerType !== 'mouse') hvT = setTimeout(function () { setHv(null); }, 6000);
  }, { passive: true });
  document.addEventListener('mouseout', function (e) { if (!e.relatedTarget) setHv(null); }, { passive: true });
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
