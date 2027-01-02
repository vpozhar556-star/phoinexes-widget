/* PHX-ACCT 15.12.2026: logging into another account in the same tab showed the previous account's cached numbers (referral income chart, best day, team…) — these caches now belong to one login: a new login wipes them and reloads once */
;(function () {
  try {
    var S = window.sessionStorage, DATA = /^phx(Part1|RefTx3|RankNx1|EarnD2|DepEarn90|TeamL1|BalCur|RefLink1|LvlCnt1|WalSel|Focus|Qr|Dl:)/;
    var cached = function () { return Object.keys(S).filter(function (k) { return DATA.test(k); }); };
    var who = function () { var n = document.querySelector('.welcomeItem .name, .cabValue.name'); return n ? (n.textContent || '').trim() : ''; };
    var check = function () {
      var u = who(); if (!u) return false;
      var was = S.getItem('phxAcct');
      if (was !== u) {
        S.setItem('phxAcct', u);
        var old = cached(); old.forEach(function (k) { S.removeItem(k); });
        if (old.length) location.reload();
      }
      return true;
    };
    if (!check()) document.addEventListener('DOMContentLoaded', check);
  } catch (e) {}
})();

/* PHOINEXES cabinet «Созвездие» — behaviour for the test build (loaded by phx-widget-test.js on cabinet pages).
   Read-only: only reads what the page shows and the user's own /transactions/ list; nothing is sent or changed. */
(function () {
  if (window.__phxCab2js) return; window.__phxCab2js = true;
  if (!document.querySelector('.cabWrapper')) return;
  var RU = /^ru/i.test(document.documentElement.lang || '');
  /* 07.12.2026: day headers follow the SITE language, not the browser's */
  /* 07.12.2026: lessons only for Medium-group plans (NOVA, HELIX, QUANTUM, TITAN, GENESIS, ELYSIUM). If /deposit-download/ answers with an error, hide that plan's "Download lesson" button */
  function phxDlCheck(h) {
    if (!h) return; var C = window.__phxDlC = window.__phxDlC || {};
    var hide = function () { [].forEach.call(document.querySelectorAll('a[href]'), function (x) { if (x.getAttribute('href') === h && (x.classList.contains('phx-dl') || x.closest('.btnContainer'))) x.style.setProperty('display', 'none', 'important'); }); };
    var k = 'phxDl:' + h; try { var v = sessionStorage.getItem(k); if (v === '0') { setTimeout(hide, 0); return; } if (v === '1') return; } catch (e) {}
    if (C[h]) { C[h].then(function (ok) { if (!ok) hide(); }); return; }
    C[h] = fetch(h, { method: 'HEAD', credentials: 'same-origin' }).then(function (r) { return r.ok; }, function () { return true; });
    C[h].then(function (ok) { try { sessionStorage.setItem(k, ok ? '1' : '0'); } catch (e) {} if (!ok) hide(); });
  }
  function phxLoc() { var l = document.documentElement.lang || ''; if (/^ru/i.test(l)) return 'ru-RU'; try { var p = localStorage.getItem('phxLang'); if (p) return p; } catch (e) {} return l || 'en-GB'; }
  /* 04.12.2026: no double sending — a second real click / Enter on the same form within 8 s is ignored
     (one click on «Вывести» created two withdrawals). Programmatic re-sends of the site itself are not touched. */
  document.addEventListener('submit', function (e) {
    var fm = e.target; if (!fm || fm.tagName !== 'FORM' || !e.isTrusted) return;
    var now = Date.now();
    if (fm.__phxProg) { fm.__phxSendT = now; return; } /* the confirmed sending from our own «Подтвердить» — always goes through */
    if (fm.__phxSendT && now - fm.__phxSendT < 8000) { e.preventDefault(); e.stopPropagation(); if (e.stopImmediatePropagation) e.stopImmediatePropagation(); return; }
    fm.__phxSendT = now;
    var b = fm.querySelector('button[type=submit]'); if (b) { b.classList.add('phx-sending'); setTimeout(function () { b.classList.remove('phx-sending'); }, 8000); }
  }, true);
  document.addEventListener('dblclick', function (e) { var b = e.target && e.target.closest && e.target.closest('button[type=submit]'); if (b) e.preventDefault(); }, true);
  (function () { var st = document.createElement('style'); st.textContent = 'button[type=submit].phx-sending{pointer-events:none!important;opacity:.6!important;filter:grayscale(.3)}'; document.head.appendChild(st); })();
  /* real Excel files (.xlsx) for the downloads: bold orange header, column widths, frozen header row, filter, numbers as numbers, coloured status */
  /* Telegram share icons everywhere lead to the company Telegram group; WhatsApp buttons are not shown */
  (function () {
    var TG = 'https://t.me/phoinexesgroup';
    var fix = function () {
      [].forEach.call(document.querySelectorAll('a[href*="wa.me"], a[href*="whatsapp"], a.wa'), function (a) { a.style.setProperty('display', 'none', 'important'); });
      [].forEach.call(document.querySelectorAll('a[href*="t.me/share"]'), function (a) { a.href = TG; a.title = 'PHOINEXES Telegram group'; });
    };
    fix(); setTimeout(fix, 1500); setTimeout(fix, 4000);
    var tm; new MutationObserver(function () { clearTimeout(tm); tm = setTimeout(fix, 250); }).observe(document.body, { childList: true, subtree: true });
  })();
  if (!window.phxXlsx) window.phxXlsx = function (rows, file, opt) {
    opt = opt || {};
    var X = function (s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, ''); };
    var col = function (i) { var s = ''; i++; while (i) { var m = (i - 1) % 26; s = String.fromCharCode(65 + m) + s; i = Math.floor((i - 1) / 26); } return s; };
    var st = opt.st || [-1, ''];
    var sd = rows.map(function (r, ri) {
      return '<row r="' + (ri + 1) + '">' + r.map(function (v, ci) {
        var ref = col(ci) + (ri + 1);
        if (ri === 0) return '<c r="' + ref + '" t="inlineStr" s="1"><is><t>' + X(v) + '</t></is></c>';
        if (typeof v === 'number' && isFinite(v)) return '<c r="' + ref + '" s="' + (Math.round(v) === v && (opt.int || []).indexOf(ci) > -1 ? 0 : 2) + '"><v>' + v + '</v></c>';
        var s = ci === st[0] ? (v === st[1] ? ' s="3"' : ' s="4"') : '';
        return '<c r="' + ref + '" t="inlineStr"' + s + '><is><t xml:space="preserve">' + X(v) + '</t></is></c>';
      }).join('') + '</row>';
    }).join('');
    var nC = rows[0].length, W = opt.w || [], last = col(nC - 1) + rows.length;
    var cols = ''; for (var i = 0; i < nC; i++) cols += '<col min="' + (i + 1) + '" max="' + (i + 1) + '" width="' + (W[i] || 16) + '" customWidth="1"/>';
    var NS = 'http://schemas.openxmlformats.org/', HD = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
    var F = [
      ['[Content_Types].xml', HD + '<Types xmlns="' + NS + 'package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>'],
      ['_rels/.rels', HD + '<Relationships xmlns="' + NS + 'package/2006/relationships"><Relationship Id="rId1" Type="' + NS + 'officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>'],
      ['xl/workbook.xml', HD + '<workbook xmlns="' + NS + 'spreadsheetml/2006/main" xmlns:r="' + NS + 'officeDocument/2006/relationships"><sheets><sheet name="' + X(opt.sheet || 'PHOINEXES') + '" sheetId="1" r:id="rId1"/></sheets><definedNames><definedName name="_xlnm._FilterDatabase" localSheetId="0" hidden="1">\'' + X(opt.sheet || 'PHOINEXES') + '\'!$A$1:$' + col(nC - 1) + '$' + rows.length + '</definedName></definedNames></workbook>'],
      ['xl/_rels/workbook.xml.rels', HD + '<Relationships xmlns="' + NS + 'package/2006/relationships"><Relationship Id="rId1" Type="' + NS + 'officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="' + NS + 'officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>'],
      ['xl/styles.xml', HD + '<styleSheet xmlns="' + NS + 'spreadsheetml/2006/main"><numFmts count="1"><numFmt numFmtId="164" formatCode="#,##0.00"/></numFmts><fonts count="4"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FF1E9E5A"/><name val="Calibri"/></font><font><sz val="11"/><color rgb="FF8A8A8A"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FFFD4B03"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="5"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1"><alignment vertical="center" wrapText="1"/></xf><xf numFmtId="164" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/><xf numFmtId="0" fontId="2" fillId="0" borderId="0" xfId="0" applyFont="1"/><xf numFmtId="0" fontId="3" fillId="0" borderId="0" xfId="0" applyFont="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>'],
      ['xl/worksheets/sheet1.xml', HD + '<worksheet xmlns="' + NS + 'spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><sheetFormatPr defaultRowHeight="16"/><cols>' + cols + '</cols><sheetData>' + sd + '</sheetData><autoFilter ref="A1:' + last + '"/></worksheet>']
    ];
    var T = []; for (var n = 0; n < 256; n++) { var c = n; for (var k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; T[n] = c >>> 0; }
    var crc = function (b) { var c = 0xFFFFFFFF; for (var i = 0; i < b.length; i++) c = T[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
    var enc = new TextEncoder(), parts = [], cen = [], off = 0, cs = 0;
    F.forEach(function (f) {
      var nm = enc.encode(f[0]), d = enc.encode(f[1]), c = crc(d), h = new DataView(new ArrayBuffer(30)), e = new DataView(new ArrayBuffer(46));
      h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(12, 0x21, true); h.setUint32(14, c, true); h.setUint32(18, d.length, true); h.setUint32(22, d.length, true); h.setUint16(26, nm.length, true);
      e.setUint32(0, 0x02014b50, true); e.setUint16(4, 20, true); e.setUint16(6, 20, true); e.setUint16(14, 0x21, true); e.setUint32(16, c, true); e.setUint32(20, d.length, true); e.setUint32(24, d.length, true); e.setUint16(28, nm.length, true); e.setUint32(42, off, true);
      parts.push(h.buffer, nm, d); cen.push(e.buffer, nm); off += 30 + nm.length + d.length; cs += 46 + nm.length;
    });
    var z = new DataView(new ArrayBuffer(22)); z.setUint32(0, 0x06054b50, true); z.setUint16(8, F.length, true); z.setUint16(10, F.length, true); z.setUint32(12, cs, true); z.setUint32(16, off, true);
    var blob = new Blob(parts.concat(cen, [z.buffer]), { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    if (opt.blob) return blob;
    var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = file; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
  };
  var L = RU ? {
    showW: 'Все кошельки', hideW: 'Скрыть пустые', noW: 'Пополнений пока нет',
    act: 'Активность ссылки', clk: 'Клики по ссылке', np: 'Новые партнёры', conv: 'Конверсия', best: 'Лучший день', since: 'клики по дням — с',
    d: 'дн', all: 'Всё', today: 'сегодня', cl: 'кликов', nonep: 'новых партнёров не было',
    earn: 'Доход от рефералов', earnT: 'Всего получено', earnP: 'За период', earnB: 'Лучший день', earnN: 'Выплат', from: 'от', noe: 'выплат не было', load: 'Загружаем выплаты…', err: 'Не удалось загрузить выплаты'
  } : {
    showW: 'All wallets', hideW: 'Hide empty', noW: 'No deposits yet',
    act: 'Link activity', clk: 'Clicks on your link', np: 'New partners', conv: 'Conversion', best: 'Best day', since: 'daily clicks since',
    d: 'd', all: 'All', today: 'today', cl: 'clicks', nonep: 'no new partners',
    earn: 'Referral earnings', earnT: 'Total received', earnP: 'In period', earnB: 'Best day', earnN: 'Payouts', from: 'from', noe: 'no payouts', load: 'Loading payouts…', err: 'Could not load payouts'
  };
  var pl = function (n) { if (!RU) return n === 1 ? 'partner' : 'partners'; var a = n % 10, b = n % 100; return a === 1 && b !== 11 ? 'партнёр' : (a >= 2 && a <= 4 && (b < 12 || b > 14) ? 'партнёра' : 'партнёров'); };
  var key = function (d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); };
  var lbl = function (d) { return ('0' + d.getDate()).slice(-2) + '.' + ('0' + (d.getMonth() + 1)).slice(-2); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var money = function (v) { var r = Math.round(v * 100) / 100; return '$' + r.toLocaleString('en-US', { minimumFractionDigits: r % 1 ? 2 : 0, maximumFractionDigits: 2 }); };

  var css =
  /* wallets */
  '.phx-wl-empty{display:none!important}.phx-wl-all .phx-wl-empty{display:block!important}' +
  '.phx-wl-btn{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;height:40px;margin:2px 0 8px;border-radius:12px;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.04);color:#c9c9d1;font:600 12px Arial,sans-serif;cursor:pointer;transition:border-color .2s,color .2s}' +
  '.phx-wl-btn:hover{border-color:rgba(253,75,3,.55);color:#fff}.phx-wl-btn b{color:#ff8a4c}' +
  '.phx-wl-note{margin:4px 0 8px;text-align:center;font:12px Arial,sans-serif;color:#7d7d87}' +
  /* shared chart */
  '.phx-ch{display:flex;flex-direction:column;gap:14px}' +
  '.phx-ch .ckH{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px}' +
  '.phx-ch .ckT{font-size:15px;font-weight:700;line-height:1.2;color:#fff;letter-spacing:.02em}' +
  '.phx-ch .ckSeg{display:flex;gap:4px;padding:3px;border-radius:11px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08)}' +
  '.phx-ch .ckSeg button{min-width:44px;height:30px;padding:0 10px;border:0;border-radius:8px;background:transparent;color:#a9a9b3;font:600 12px Arial,sans-serif;cursor:pointer}' +
  '.phx-ch .ckSeg button.on{background:#fd4b03;color:#fff;box-shadow:0 0 14px rgba(253,75,3,.4)}' +
  '.phx-ch .ckK{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}' +
  '.phx-ch .ckK div{padding:10px 12px;border-radius:12px;background:rgba(255,255,255,.035);border:1px solid rgba(255,255,255,.06);min-width:0}' +
  '.phx-ch .ckK span{display:block;font:11px/1.3 Arial,sans-serif;color:#8f8f9a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
  '.phx-ch .ckK b{display:block;margin-top:3px;font:700 18px/1.2 Arial,sans-serif;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
  '.phx-ch .ckK b.o{color:#ff8a4c}.phx-ch .ckK b.g{color:#34d399}' +
  '.phx-ch .ckK b .ar{font-style:normal;font-size:12px;margin-right:6px;vertical-align:2px}.phx-ch .ckK b .ar.u{color:#34d399;text-shadow:0 0 8px rgba(52,211,153,.6)}.phx-ch .ckK b .ar.d{color:#ff5a4c;text-shadow:0 0 8px rgba(255,90,76,.6)}' +
  '.phx-ch .ckC{position:relative;height:170px;display:flex;align-items:flex-end;gap:3px;padding:0 0 22px;border-bottom:1px solid rgba(255,255,255,.07)}' +
  '.phx-ch .ckC::before{content:"";position:absolute;left:0;right:0;top:0;bottom:22px;background:repeating-linear-gradient(180deg,rgba(255,255,255,.05) 0 1px,transparent 1px 25%);pointer-events:none}' +
  '.phx-ch .ckB{position:relative;flex:1 1 0;min-width:0;height:100%;display:flex;align-items:flex-end;justify-content:center}' +
  '.phx-ch .ckB i{display:block;width:100%;max-width:26px;min-height:2px;border-radius:5px 5px 2px 2px;background:linear-gradient(180deg,#ff8a4c,#fd4b03 70%,#a83000);box-shadow:0 0 12px rgba(253,75,3,.35);transition:height .6s cubic-bezier(.2,.8,.2,1),filter .2s}' +
  '.phx-ch.money .ckB i{background:linear-gradient(180deg,#8ff5c6,#34d399 65%,#0f7a4c);box-shadow:0 0 12px rgba(52,211,153,.35)}' +
  '.phx-ch .ckB i.z{background:rgba(255,255,255,.08)!important;box-shadow:none!important}' +
  '.phx-ch .ckB.best i{background:linear-gradient(180deg,#6ff0b5,#2ee66b 70%,#118a3b);box-shadow:0 0 16px rgba(46,230,107,.5)}' +
  '.phx-ch.money .ckB.best i{background:linear-gradient(180deg,#ffd27a,#ffb020 65%,#b86e00);box-shadow:0 0 16px rgba(255,176,32,.5)}' +
  '.phx-ch .ckB:hover i,.phx-ch .ckB.on i{filter:brightness(1.3)}' +
  '.phx-ch .ckB em{position:absolute;bottom:-20px;left:50%;transform:translateX(-50%);font:10px Arial,sans-serif;color:#7d7d87;font-style:normal;white-space:nowrap}' +
  '.phx-ch .ckB u{position:absolute;left:50%;width:6px;height:6px;margin-left:-3px;border-radius:50%;background:#7fd3ff;box-shadow:0 0 8px #7fd3ff;text-decoration:none}' +
  '.phx-ch .ckTip{position:absolute;z-index:3;pointer-events:none;transform:translate(-50%,-100%);padding:7px 10px;border-radius:10px;background:rgba(10,10,14,.95);border:1px solid rgba(253,75,3,.5);font:12px/1.4 Arial,sans-serif;color:#e8e8ec;white-space:nowrap;display:none}' +
  '.phx-ch .ckTip b{color:#fff}' +
  '.phx-ch .ckF{display:flex;flex-wrap:wrap;gap:14px;font:11px Arial,sans-serif;color:#8f8f9a}' +
  '.phx-ch .ckF i{display:inline-block;width:9px;height:9px;border-radius:3px;margin-right:6px;vertical-align:-1px}' +
  '.phx-ch .ckMsg{position:absolute;inset:0 0 22px;display:flex;align-items:center;justify-content:center;font:12px Arial,sans-serif;color:#7d7d87}' +
  /* clicks panel = full row */
  '.cabContent .phx-clk{flex:0 0 100%!important;width:100%!important;max-width:100%!important;box-sizing:border-box;padding:18px 20px!important}' +
  '.phx-clk>.cabIconItem{display:none!important}' +
  /* QR popup above the neighbour panels */
  '.cabContent .linkInfo{position:relative!important;z-index:30!important;overflow:visible!important}' +
  '.linkInfo .qrTooltip{z-index:50!important;border-radius:16px!important;background:rgba(14,14,20,.97)!important;border:1px solid rgba(253,75,3,.45)!important;box-shadow:0 20px 60px rgba(0,0,0,.6)!important;clip-path:none!important}' +
  '.linkInfo .qrTooltip::before,.linkInfo .qrTooltip::after{display:none!important}' +
  '.linkInfo .qrTooltip .qrImage{border-radius:10px;overflow:hidden}' +
  '.cabContent.dashboard .linkInfo.phx-hasqr>.cabIcon{display:none!important}' +
  /* earnings inside the rank panel */
  '.rankInfo .phx-earn{margin:16px 0 6px;padding:16px;border-radius:16px;background:rgba(255,255,255,.025);border:1px solid rgba(255,255,255,.06)}' +
  /* big clock in the top-right corner instead of the social icon */
  '.phx-clockR{align-self:stretch!important;display:flex!important;align-items:stretch!important;justify-content:stretch!important}' +
  '.phx-clockR .socialsList{display:none!important}' +
  '.phx-clockR .datetimeContainer{flex:1 1 auto;display:flex!important;flex-direction:column;align-items:center;justify-content:center;gap:6px;margin:0!important;padding:10px 14px!important;border-radius:18px;background:linear-gradient(180deg,rgba(24,24,31,.86),rgba(13,13,18,.86));border:1px solid rgba(255,255,255,.07);box-shadow:inset 0 1px 0 rgba(255,255,255,.05),0 12px 34px rgba(0,0,0,.35);position:relative;overflow:hidden;box-sizing:border-box}' +
  '.phx-clockR .datetimeContainer::after{display:none!important}' +
  '.phx-clockR .datetimeContainer::before{content:"";position:absolute;left:18%;right:18%;bottom:0;height:2px;border-radius:2px;background:linear-gradient(90deg,transparent,#fd4b03,transparent);box-shadow:0 0 14px rgba(253,75,3,.8)}' +
  '.phx-clockR .date{font-size:11px!important;line-height:1.2!important;letter-spacing:.12em;text-transform:uppercase;color:#8f8f9a!important;text-align:center!important}' +
  '.phx-clockR .time{font-size:34px!important;line-height:1!important;color:#fff!important;letter-spacing:.06em;text-align:center!important;text-shadow:0 0 18px rgba(253,75,3,.45)}' +
  /* AI AGENT chip in the profile card */
  '.cabLeftContent .welcomePanel.phx-has-agent::before{display:none!important}' +
  '@media (min-width:1025px){.cabLeftContent .welcomePanel.phx-has-agent{grid-template-columns:54px 1fr 40px!important}}' +
  '.phx-agent{display:block;grid-row:1;grid-column:1;position:relative;width:54px;height:54px;flex:none}' +
  '.phx-agent::before,.phx-agent::after{content:"";position:absolute;filter:drop-shadow(0 0 2px #fd4b03)}' +
  '.phx-agent::before{left:12px;right:12px;top:0;bottom:0;background:repeating-linear-gradient(90deg,#fd4b03 0 2px,transparent 2px 5px);-webkit-mask:linear-gradient(#000 0 5px,transparent 5px calc(100% - 5px),#000 calc(100% - 5px));mask:linear-gradient(#000 0 5px,transparent 5px calc(100% - 5px),#000 calc(100% - 5px))}' +
  '.phx-agent::after{top:12px;bottom:12px;left:0;right:0;background:repeating-linear-gradient(180deg,#fd4b03 0 2px,transparent 2px 5px);-webkit-mask:linear-gradient(90deg,#000 0 5px,transparent 5px calc(100% - 5px),#000 calc(100% - 5px));mask:linear-gradient(90deg,#000 0 5px,transparent 5px calc(100% - 5px),#000 calc(100% - 5px))}' +
  '.phx-agent .core{position:absolute;inset:6px;box-sizing:border-box;border:2px solid #fd4b03;border-radius:9px;background:linear-gradient(160deg,#2a0e04,#120502);box-shadow:0 0 12px rgba(253,90,10,.55),inset 0 0 10px rgba(253,90,10,.18);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;animation:phxAgG 2.4s ease-in-out infinite}' +
  '.phx-agent b{font:800 15px/1 Arial,sans-serif;color:#ffd9c2;text-shadow:0 0 8px #fd4b03}' +
  '.phx-agent em{font:700 6.5px/1 Arial,sans-serif;letter-spacing:.1em;color:#ffe6d6;font-style:normal}' +
  '@keyframes phxAgG{0%,100%{box-shadow:0 0 12px rgba(253,90,10,.55),inset 0 0 10px rgba(253,90,10,.18)}50%{box-shadow:0 0 22px rgba(253,90,10,.85),inset 0 0 14px rgba(253,90,10,.3)}}' +
  '@media (prefers-reduced-motion:reduce){.phx-agent .core{animation:none}}' +
  /* compact stat tiles; bonuses / referral payouts fill up like a glass of water toward the next goal */
  '.cabContent>.itemPanel:not(.phx-clk){padding:14px 18px!important;min-height:0!important;height:auto!important;order:-1}' +
  '.cabContent>.itemPanel.phx-lp{position:relative;overflow:hidden;transition:border-color .3s,box-shadow .3s}' +
  '.phx-lp .cabIconItem{position:relative;z-index:1}.phx-lp .gg{position:absolute;right:16px;top:50%;transform:translateY(-50%);z-index:1;text-align:right;font:11px/1.35 Arial,sans-serif;color:#9a9aa4}.phx-lp .gg b{display:block;font-size:15px;color:#fff}' +
  '.cabContent>.itemPanel.phx-lp.one{border-color:rgba(253,75,3,.8)!important;box-shadow:0 0 18px rgba(253,75,3,.25),inset 0 0 0 1px rgba(253,75,3,.35)!important}' +
  '.cabContent>.itemPanel.phx-glass{position:relative;overflow:hidden}' +
  '.phx-glass .cabIconItem{position:relative;z-index:1}' +
  '.phx-glass .gl{position:absolute;left:0;right:0;bottom:0;height:0;z-index:0;pointer-events:none;background:linear-gradient(180deg,rgba(52,211,153,.30),rgba(52,211,153,.10));transition:height 1.8s cubic-bezier(.2,.8,.2,1)}' +
  '.phx-glass .gl::before{content:"";position:absolute;left:0;top:-9px;width:200%;height:10px;background:url(\"data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 120 12%27 preserveAspectRatio=%27none%27%3E%3Cpath d=%27M0 6 Q15 0 30 6 T60 6 T90 6 T120 6 V12 H0Z%27 fill=%27rgba(52,211,153,.30)%27/%3E%3C/svg%3E\") repeat-x 0 0/50% 100%;animation:phxWave 5s linear infinite}' +
  '.phx-glass.o .gl{background:linear-gradient(180deg,rgba(253,90,10,.30),rgba(253,90,10,.10))}' +
  '.phx-glass.o .gl::before{background-image:url(\"data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 120 12%27 preserveAspectRatio=%27none%27%3E%3Cpath d=%27M0 6 Q15 0 30 6 T60 6 T90 6 T120 6 V12 H0Z%27 fill=%27rgba(253,90,10,.30)%27/%3E%3C/svg%3E\")}' +
  '.phx-glass .gg{position:absolute;right:16px;top:50%;transform:translateY(-50%);z-index:1;text-align:right;font:11px/1.35 Arial,sans-serif;color:#9a9aa4}' +
  '.phx-glass .gg b{display:block;font-size:15px;color:#fff}' +
  '@keyframes phxWave{from{transform:translateX(0)}to{transform:translateX(-50%)}}' +
  '@media (prefers-reduced-motion:reduce){.phx-glass .gl::before{animation:none}.phx-glass .gl{transition:none}}' +
  '@media (max-width:700px){.phx-ch .ckK{grid-template-columns:repeat(2,minmax(0,1fr))}.phx-ch .ckC{height:150px;gap:2px}}' +
  '@media (prefers-reduced-motion:reduce){.phx-ch .ckB i{transition:none}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  /* ---------- plan pictures: the PHOINEXES eye set (plan-<name>.webp) on every plan card ---------- */
  (function () {
    /* Medium plans (nova … elysium) keep their own pictures everywhere, as on «Инвестировать» */
    var PL = 'prometheus supreme solaris firebird wildfire alfa enigma pulsar prime triumph titanus pyrogenesis vacuum skyline immortal radiance aurora eternity'.split(' '), B = 'https://vpozhar556-star.github.io/phoinexes-widget/plan-';
    var run = function () {
      [].forEach.call(document.querySelectorAll('.planHead .name'), function (nm) {
        var k = (nm.textContent || '').trim().toLowerCase(); if (k === 'alpha') k = 'alfa'; if (PL.indexOf(k) < 0) return;
        var c = nm.closest('.planListCard,.tarifCard,.assetsCard,.itemContainer') || nm.parentNode.parentNode, im = c && c.querySelector('.imageContainer img, img.planImage, .planImage img');
        if (!im || im.classList.contains('phx-pimg') || im.closest('#plans-medium')) return;
        im.removeAttribute('srcset'); im.src = B + (k === 'pyrogenesis' ? 'firebird' : k) + '.webp'; im.classList.add('phx-pimg'); if (im.parentNode) im.parentNode.classList.add('phx-pimgc');
      });
    };
    run(); setTimeout(run, 800); setTimeout(run, 2500);
  })();

  /* ---------- clock: move it into the empty top-right corner (desktop only), social icon hidden there ---------- */
  (function () {
    var d = document.querySelector('.cabHeadContent .datetimeContainer'), r = document.querySelector('.cabHeader .cabHeadRight');
    if (!d || !r || window.innerWidth < 1025 || getComputedStyle(r).display === 'none') return;
    r.classList.add('phx-clockR'); r.appendChild(d);
  })();

  /* ---------- profile card: lift it into the logo slot (desktop); logo shown only if this fails ---------- */
  (function () {
    var Lc = document.querySelector('.cabLeftContent'), H = document.querySelector('.cabHeader .cabHeadContent'), R = document.documentElement;
    if (!Lc || !H || !Lc.querySelector('.welcomePanel')) return;
    /* layout position (ignores entrance animations / transforms, unlike getBoundingClientRect) */
    var top = function (el) { var y = 0; while (el) { y += el.offsetTop || 0; el = el.offsetParent; } return y; };
    var fit = function () {
      Lc.style.removeProperty('margin-top'); R.classList.remove('phx-lift');
      if (window.innerWidth < 1025) return;
      var d = Math.round(top(H) - top(Lc));
      if (d < 0 && d > -300) { Lc.style.setProperty('margin-top', d + 'px', 'important'); R.classList.add('phx-lift'); }
    };
    fit(); setTimeout(fit, 600); setTimeout(fit, 2000); window.addEventListener('load', fit);
    var tm; window.addEventListener('resize', function () { clearTimeout(tm); tm = setTimeout(fit, 150); });
  })();

  /* ---------- right column: no social icon in the header corner (they are in the footer) — the balance card rises into that corner (desktop) ---------- */
  (function () {
    var Rc = document.querySelector('.cabRightContent'), Hr = document.querySelector('.cabHeader .cabHeadRight'), H = document.querySelector('.cabHeader .cabHeadContent'), R = document.documentElement;
    if (!Rc || !Hr || !H) return;
    var top = function (el) { var y = 0; while (el) { y += el.offsetTop || 0; el = el.offsetParent; } return y; };
    var fit = function () {
      Rc.style.removeProperty('margin-top'); R.classList.remove('phx-liftR');
      if (window.innerWidth < 1025 || Hr.classList.contains('phx-clockR')) return;
      /* only when the header bar really ends before the right column (on some laptop widths it runs under it — then nothing is lifted) */
      var hb = H.getBoundingClientRect(), rb = Rc.getBoundingClientRect(); if (!Hr.offsetWidth || !rb.width || hb.right > rb.left + 2) return;
      var d = Math.round(top(H) - top(Rc));
      if (d < 0 && d > -300) { Rc.style.setProperty('margin-top', d + 'px', 'important'); R.classList.add('phx-liftR'); }
    };
    fit(); setTimeout(fit, 700); setTimeout(fit, 2100); window.addEventListener('load', fit);
    var tm; window.addEventListener('resize', function () { clearTimeout(tm); tm = setTimeout(fit, 150); });
  })();

  /* ---------- language flag stretched over the full height of the bar (no letter-boxing) ---------- */
  (function () {
    var go = function () {
      [].forEach.call(document.querySelectorAll('.cabHeadContent .langHead .phx-flag svg'), function (s) { s.setAttribute('preserveAspectRatio', 'none'); });
      /* stretch the flag to the bar's right edge, top and bottom (the bar has its own padding) */
      var bar = document.querySelector('.cabHeader .cabHeadContent'), lh = bar && bar.querySelector('.langHead'), fl = lh && lh.querySelector('.phx-flag'); if (!fl || !lh.offsetWidth) return;
      var b = bar.getBoundingClientRect(), l = lh.getBoundingClientRect(), z = l.width / lh.offsetWidth || 1;
      fl.style.setProperty('right', -Math.max(0, (b.right - 1 - l.right) / z) + 'px', 'important');
      fl.style.setProperty('top', -Math.max(0, (l.top - b.top - 1) / z) + 'px', 'important');
      fl.style.setProperty('bottom', -Math.max(0, (b.bottom - 1 - l.bottom) / z) + 'px', 'important');
    };
    go(); setTimeout(go, 800); setTimeout(go, 2500); window.addEventListener('load', go);
    var tm; window.addEventListener('resize', function () { clearTimeout(tm); tm = setTimeout(go, 150); });
  })();

  /* ---------- «Мой офис»: the flag of the chosen language fills the right half of the orange balance banner and fades into it ---------- */
  (function () {
    var tries = 0;
    var put = function () {
      var hero = document.querySelector('.phx-d2 .hero'), fl = document.querySelector('.langHead .phx-flag svg');
      if (!hero || !fl) { if (++tries < 20) setTimeout(put, 400); return; }
      var box = hero.querySelector('.phx-hfl'); if (!box) { box = document.createElement('div'); box.className = 'phx-hfl'; box.setAttribute('aria-hidden', 'true'); hero.insertBefore(box, hero.firstChild); }
      var c = fl.cloneNode(true); c.setAttribute('preserveAspectRatio', 'none'); c.removeAttribute('width'); c.removeAttribute('height'); box.innerHTML = ''; box.appendChild(c);
    };
    put();
  })();

  /* ---------- phones / tablets: boxes left empty at the top (social icons, balance moved away) are hidden ---------- */
  (function () {
    var run = function () {
      if (window.innerWidth > 1024) return;
      [].forEach.call(document.querySelectorAll('.cabHeader > *, .cabHeader .cabHeadContent > *, .cabRightContent > *, .cabRightContent > * > *'), function (el) {
        if (el.classList.contains('phx-empty-h') || !el.offsetHeight || el.classList.contains('burger') || el.querySelector('.burger')) return;
        var txt = (el.innerText || '').replace(/\s+/g, ''), media = [].some.call(el.querySelectorAll('img,svg,canvas,input,button,a'), function (m) { return m.offsetWidth > 0 && m.offsetHeight > 0; });
        if (!txt && !media) el.classList.add('phx-empty-h');
      });
    };
    setTimeout(run, 300); setTimeout(run, 1500); setTimeout(run, 4000);
  })();

  /* ---------- small screens / phones: the side profile card is hidden there, so the header card also shows the registration date and the upline ---------- */
  (function () {
    var src = document.querySelector('.cabLeftContent .welcomePanel'), dst = document.querySelector('.cabHeadContent .welcomePanel'); if (!src || !dst || dst.querySelector('.phx-wx')) return;
    var it = [].slice.call(src.querySelectorAll('.welcomeItem')).slice(1); if (!it.length) return;
    var box = document.createElement('div'); box.className = 'phx-wx';
    it.forEach(function (x) { var c = x.cloneNode(true); c.className = 'phx-wxi'; box.appendChild(c); });
    dst.appendChild(box); dst.classList.add('phx-hasx');
    /* the header card is absolutely positioned under the bar: grow the header so the taller card does not cover the page */
    /* the date and the upline stay folded by default — a small «Данные профиля» button opens them */
    var tg = document.createElement('button'); tg.type = 'button'; tg.className = 'phx-wxt';
    var wxLab = function () { var o = !dst.classList.contains('phx-wxc'); tg.innerHTML = '<span>' + (RU ? 'Данные профиля' : 'Profile details') + '</span><i><svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg></i>'; tg.classList.toggle('on', o); };
    dst.classList.add('phx-wxc'); wxLab(); dst.insertBefore(tg, box);
    tg.addEventListener('click', function () { dst.classList.toggle('phx-wxc'); wxLab(); setTimeout(fix, 30); });
    var H = dst.closest('.cabHeader');
    var fix = function () { if (!H) return; H.style.removeProperty('padding-bottom'); if (getComputedStyle(dst).display === 'none') return;
      var ex = Math.ceil(dst.getBoundingClientRect().bottom - H.getBoundingClientRect().bottom); if (ex > 0) H.style.setProperty('padding-bottom', ((parseFloat(getComputedStyle(H).paddingBottom) || 0) + ex + 8) + 'px', 'important'); };
    fix(); setTimeout(fix, 600); setTimeout(fix, 2000); window.addEventListener('load', fix);
    var tm; window.addEventListener('resize', function () { clearTimeout(tm); tm = setTimeout(fix, 150); });
  })();

  /* ---------- sidebar currency cards: long amounts (50,050.00 USDT) shrink to fit the card instead of running past its edge ---------- */
  (function () {
    var fitV = function () {
      [].forEach.call(document.querySelectorAll('.balanceCard .inner>.cabValue:not(:first-of-type), .balanceInnerHead .cabValue'), function (v) {
        v.style.removeProperty('font-size'); if (!v.clientWidth) return;
        /* the coin is already in the card title: a long amount drops its «USDT» tail first */
        if (v.__phxFull) v.textContent = v.__phxFull;
        if (v.scrollWidth > v.clientWidth + 1 && v.closest('.balanceCard')) { var t = v.textContent.trim(), m = /^(.*\d)\s+[A-Z]{2,5}$/.exec(t); if (m) { v.__phxFull = t; v.title = t; v.textContent = m[1]; } }
        var fs = parseFloat(getComputedStyle(v).fontSize) || 11;
        while (v.scrollWidth > v.clientWidth + 1 && fs > 8) { fs -= .5; v.style.setProperty('font-size', fs + 'px', 'important'); }
      });
    };
    fitV(); setTimeout(fitV, 800); setTimeout(fitV, 2500); window.addEventListener('load', fitV);
    var tm; window.addEventListener('resize', function () { clearTimeout(tm); tm = setTimeout(fitV, 200); });
  })();

  /* ---------- money everywhere in the cabinet with thousands commas ($2038601.78 → $2,038,601.78); a long amount shrinks to fit instead of «$29664862....» ---------- */
  (function () {
    var W = document.querySelector('.cabWrapper'); if (!W) return;
    var RX = /(\$\s?)(\d{4,})(\.\d+)?|(\d{4,})(\.\d+)?(?=\s?(?:USDT|USDC|USD)\b)/g, grp = function (d) { return d.replace(/\B(?=(\d{3})+(?!\d))/g, ','); };
    var run = function () {
      var tw = document.createTreeWalker(W, NodeFilter.SHOW_TEXT, { acceptNode: function (n) { var p = n.parentNode; if (!p || /^(SCRIPT|STYLE|TEXTAREA|OPTION)$/.test(p.nodeName) || (p.closest && p.closest('.cabHeader .datetimeContainer, [contenteditable], #modal-structure, .structureList, .phx-cs, .phx-csdata, .phx-csfs'))) return 2; return /\d{4}|\$\s?\d|\d\s?(USDT|USDC|USD)\b/.test(n.nodeValue) ? 1 : 2; } }), n, hit = [];
      while ((n = tw.nextNode())) hit.push(n);
      var par = [];
      hit.forEach(function (n) { var t = n.nodeValue, v = t.replace(RX, function (m, cu, a, b, c, d) { return cu !== undefined ? cu + grp(a) + (b || '') : grp(c) + (d || ''); }); if (v !== t) n.nodeValue = v; if (/\$\s?\d|\d\s?(USDT|USDC|USD)\b/.test(v)) par.push(n.parentNode); });
      par.forEach(function (el) {
        if (!el || el.__phxFit === el.textContent || !el.clientWidth) return;
        var cs = getComputedStyle(el); if (cs.overflow === 'visible' && cs.textOverflow !== 'ellipsis') return;
        el.style.removeProperty('font-size');
        var fs = parseFloat(getComputedStyle(el).fontSize) || 14, mn = Math.max(9, fs * .5);
        while (el.scrollWidth > el.clientWidth + 1 && fs > mn) { fs -= 1; el.style.setProperty('font-size', fs + 'px', 'important'); }
        el.__phxFit = el.textContent;
      });
    };
    var tm = 0, later = function (ms) { clearTimeout(tm); tm = setTimeout(run, ms || 400); };
    /* fonts arrive later and make the numbers wider: measure again then */
    var reset = function () { [].forEach.call(W.querySelectorAll('*'), function (e) { if (e.__phxFit) e.__phxFit = null; }); };
    later(900); setTimeout(run, 3000); setTimeout(function () { reset(); run(); }, 6000);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { reset(); later(100); });
    window.addEventListener('load', function () { reset(); later(200); });
    new MutationObserver(function (m) {
      /* the huge structure list and the constellation change all the time and hold no money to format — skip them (keeps «Моя команда» fast) */
      for (var i = 0; i < m.length; i++) { var tg = m[i].target, el = tg.nodeType === 1 ? tg : tg.parentNode; if (el && el.closest && el.closest('#modal-structure, .structureList, .phx-cs, .phx-csdata, .phx-csfs')) continue; var t = m[i].type === 'characterData' ? tg.nodeValue : (m[i].addedNodes.length ? [].map.call(m[i].addedNodes, function (x) { return x.textContent || ''; }).join(' ') : ''); if (/\d{4}/.test(t)) { later(); return; } }
    }).observe(W, { childList: true, subtree: true, characterData: true });
    var lw = window.innerWidth; window.addEventListener('resize', function () { if (window.innerWidth === lw) return; lw = window.innerWidth; reset(); later(300); });
  })();

  /* ---------- «Latest News» / TAP block under the cabinet: lined up with the content column (no empty strip on the left) ---------- */
  (function () {
    var C = document.querySelector('.cabContent'); if (!C) return;
    var al = function () {
      var c = C.getBoundingClientRect(); if (!c.width) return;
      [].forEach.call(document.querySelectorAll('section.phx-news > .container, section.phx-tap > .container'), function (k) {
        if (k.closest('.cabContent')) return;
        k.style.removeProperty('margin-left'); k.style.removeProperty('width');
        if (window.innerWidth < 1025) return;
        var p = k.parentNode.getBoundingClientRect();
        k.style.setProperty('max-width', 'none', 'important'); k.style.setProperty('box-sizing', 'border-box', 'important');
        k.style.setProperty('padding-left', '0', 'important'); k.style.setProperty('padding-right', '0', 'important');
        k.style.setProperty('margin-left', Math.round(c.left - p.left) + 'px', 'important'); k.style.setProperty('width', Math.round(c.width) + 'px', 'important');
      });
    };
    var n = 0; (function w() { al(); if (++n < 24) setTimeout(w, 500); })();
    var tm; window.addEventListener('resize', function () { clearTimeout(tm); tm = setTimeout(al, 200); });
  })();

  /* ---------- profile card: green AI AGENT chip (same look as the PHOINEXES PULSE chip) instead of the orb ---------- */
  (function () {
    var wp = document.querySelector('.cabLeftContent .welcomePanel'); if (!wp || wp.querySelector('.phx-agent')) return;
    var ch = document.createElement('span'); ch.className = 'phx-agent'; ch.setAttribute('aria-hidden', 'true');
    ch.innerHTML = '<span class="core"><b>AI</b><em>AGENT</em></span>';
    wp.insertBefore(ch, wp.firstChild); wp.classList.add('phx-has-agent');
  })();

  /* ---------- wallets: funded first (largest deposit on top), empty ones folded ---------- */
  (function () {
    var list = document.querySelector('.balanceList'); if (!list) return;
    var cards = [].slice.call(list.querySelectorAll('.balanceCard')); if (cards.length < 2) return;
    var num = function (el) { return parseFloat(String(el ? el.textContent : '').replace(/[^\d.]/g, '')) || 0; };
    var info = cards.map(function (c, i) { var v = c.querySelectorAll('.inner > .cabValue'); return { c: c, i: i, dep: num(v[1]), wd: num(v[2]) }; });
    var full = info.filter(function (x) { return x.dep > 0 || x.wd > 0; }).sort(function (a, b) { return b.dep - a.dep || b.wd - a.wd || a.i - b.i; });
    var empty = info.filter(function (x) { return !(x.dep > 0 || x.wd > 0); });
    /* funded wallets on top; the empty ones (nothing deposited, nothing withdrawn) fold behind «Другие валюты (N)» */
    full.concat(empty).forEach(function (x) { list.appendChild(x.c); });
    if (full.length && empty.length) {
      empty.forEach(function (x) { x.c.classList.add('phx-wz'); });
      var mb = document.createElement('button'); mb.type = 'button'; mb.className = 'phx-wmore';
      var lb = function () { var o = list.classList.contains('phx-wopen'); mb.textContent = (o ? (RU ? 'Скрыть пустые' : 'Hide empty') : (RU ? 'Другие валюты' : 'Other currencies') + ' (' + empty.length + ')') + (o ? ' ▴' : ' ▾'); };
      mb.addEventListener('click', function () { list.classList.toggle('phx-wopen'); lb(); });
      lb(); list.appendChild(mb);
    }
  })();

  /* ---------- shared bar chart ---------- */
  var chart = function (host, o) {
    /* o: { cls, title, k:[label,…], legend, segs, data(daysFrom,daysTo) -> {days:[{k,d,v,tip}], kv:[…]} } */
    host.classList.add('phx-ch'); if (o.cls) host.classList.add(o.cls); host.setAttribute('translate', 'no');
    var box = document.createElement('div'); box.style.display = 'contents';
    box.innerHTML = '<div class="ckH"><span class="ckT"></span><div class="ckSeg"><button type="button" data-n="7">7 ' + L.d + '</button><button type="button" data-n="30" class="on">30 ' + L.d + '</button><button type="button" data-n="0">' + L.all + '</button></div></div>' +
      '<div class="ckK"><div><span></span><b class="o"></b></div><div><span></span><b></b></div><div><span></span><b class="g"></b></div><div><span></span><b></b></div></div>' +
      '<div class="ckC"><div class="ckTip"></div></div><div class="ckF"></div>';
    host.appendChild(box);
    var q = function (s) { return host.querySelector(s); }, K = host.querySelectorAll('.ckK div'), C = q('.ckC'), tip = q('.ckTip');
    q('.ckT').textContent = o.title; q('.ckF').innerHTML = o.legend || '';
    var api = {};
    api.msg = function (t) { var m = C.querySelector('.ckMsg'); if (!t) { if (m) m.remove(); return; } if (!m) { m = document.createElement('div'); m.className = 'ckMsg'; C.appendChild(m); } m.textContent = t; };
    api.draw = function (n) {
      [].forEach.call(C.querySelectorAll('.ckB'), function (b) { b.remove(); });
      var now = new Date(), end = new Date(now.getFullYear(), now.getMonth(), now.getDate()), first = o.first(), start;
      if (n) start = new Date(end.getFullYear(), end.getMonth(), end.getDate() - n + 1);
      else { start = first ? new Date(first.getFullYear(), first.getMonth(), first.getDate()) : new Date(end.getFullYear(), end.getMonth(), end.getDate() - 29);
        if ((end - start) / 864e5 < 13) start = new Date(end.getFullYear(), end.getMonth(), end.getDate() - 13); }
      var days = [], d = new Date(start); while (d <= end) { days.push(new Date(d)); d.setDate(d.getDate() + 1); }
      var vals = days.map(function (x) { return o.val(key(x)); }), mx = Math.max.apply(null, vals.concat([0])) || 1, bi = -1;
      vals.forEach(function (v, i) { if (v > 0 && (bi < 0 || v > vals[bi])) bi = i; });
      o.kpi(K, days, vals, bi, n);
      var tk = key(now), every = Math.max(1, Math.ceil(days.length / (C.clientWidth < 500 ? 6 : 10))), ov = o.over ? days.map(function (x) { return o.over(key(x)); }) : null;
      var omx = ov ? Math.max.apply(null, ov.map(function (v) { return v || 0; }).concat([1])) : 1;
      days.forEach(function (x, i) {
        var k = key(x), v = vals[i], b = document.createElement('div'); b.className = 'ckB' + (i === bi ? ' best' : '');
        var bar = document.createElement('i'); if (!v) bar.className = 'z'; bar.style.height = '0%'; b.appendChild(bar);
        if ((days.length - 1 - i) % every === 0) { var e = document.createElement('em'); e.textContent = k === tk ? L.today : lbl(x); b.appendChild(e); }
        if (ov && ov[i] != null) { var u = document.createElement('u'); u.style.bottom = 'calc(' + (ov[i] / omx * 92) + '% - 3px)'; b.appendChild(u); }
        var show = function () {
          [].forEach.call(C.querySelectorAll('.ckB.on'), function (z) { z.classList.remove('on'); }); b.classList.add('on');
          tip.innerHTML = '<b>' + lbl(x) + '</b> — ' + o.tip(k, v); tip.style.display = 'block';
          var cr = C.getBoundingClientRect(), br = b.getBoundingClientRect(), w = tip.offsetWidth, x0 = br.left - cr.left + br.width / 2;
          tip.style.left = Math.max(w / 2, Math.min(cr.width - w / 2, x0)) + 'px';
          tip.style.top = Math.max(tip.offsetHeight, C.clientHeight - 22 - (v / mx) * (C.clientHeight - 22) - 6) + 'px';
        };
        b.addEventListener('mouseenter', show); b.addEventListener('click', show);
        b.addEventListener('mouseleave', function () { tip.style.display = 'none'; b.classList.remove('on'); });
        C.appendChild(b);
        requestAnimationFrame(function () { requestAnimationFrame(function () { bar.style.height = v ? Math.max(4, v / mx * 100) + '%' : '2px'; }); });
      });
      tip.style.display = 'none';
    };
    [].forEach.call(host.querySelectorAll('.ckSeg button'), function (bt) {
      bt.addEventListener('click', function () { [].forEach.call(host.querySelectorAll('.ckSeg button'), function (z) { z.classList.toggle('on', z === bt); }); api.n = +bt.getAttribute('data-n'); api.draw(api.n); });
    });
    api.n = 30; return api;
  };

  /* ---------- currency names: «USDC USDC BEP20» → «USDC BEP20» (the site repeats the coin name in the network line) ---------- */
  (function () {
    var dd = function (nmEl, netEl) { if (!nmEl || !netEl) return; var nm = nmEl.textContent.trim(), t = netEl.textContent.trim(); if (nm && t.toUpperCase().indexOf(nm.toUpperCase() + ' ') === 0) netEl.textContent = t.slice(nm.length + 1).trim(); };
    [].forEach.call(document.querySelectorAll('.currencyLabel'), function (l) { var sp = l.querySelectorAll(':scope > span'); dd(l.querySelector(':scope > .name') || sp[0], [].filter.call(sp, function (x) { return !x.classList.contains('name') && !x.classList.contains('sum'); })[0]); });
    [].forEach.call(document.querySelectorAll('.purseHead'), function (h) { var sp = h.querySelectorAll(':scope > span'); dd(sp[0], sp[1]); });
  })();

  /* ---------- balance in the side panel with thousands commas: $55514.47 → $55,514.47 (like the rest of the site) ---------- */
  (function () {
    var cm = function (el) { var t = el.textContent, n = t.replace(/\d{4,}(?:\.\d+)?/g, function (m) { var i = m.indexOf('.'), a = i < 0 ? m : m.slice(0, i); return a.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (i < 0 ? '' : m.slice(i)); }); if (n !== t) el.textContent = n; };
    [].forEach.call(document.querySelectorAll('.balanceHead .sum .num, .balanceInnerHead .cabValue'), function (el) { cm(el); new MutationObserver(function () { cm(el); }).observe(el, { childList: true, characterData: true, subtree: true }); });
  })();

  /* ---------- «Инвестировать»: the amount cannot go above the plan maximum; profits with commas (no «3.5e+33») and shrinking to fit their tiles ---------- */
  (function () {
    if (location.pathname.indexOf('/invest/') !== 0) return;
    var fmtN = function (v, cur) { var two = /^(USDT|USDC|USD)$/i.test(cur || ''); return v.toLocaleString('en-US', { minimumFractionDigits: two ? 2 : 0, maximumFractionDigits: two ? 2 : 6 }); };
    var fitP = function (p) { if (!p || !p.clientWidth) return; p.style.removeProperty('font-size'); var fs = parseFloat(getComputedStyle(p).fontSize) || 24, mn = Math.max(10, fs * .45); while (p.scrollWidth > p.clientWidth + 1 && fs > mn) { fs -= 1; p.style.setProperty('font-size', fs + 'px', 'important'); } };
    var tidy = function (cr) {
      [].forEach.call(cr.querySelectorAll('[data-profit1],[data-profit5],[data-profitall],[data-profitall2]'), function (sp) {
        var t = sp.textContent.trim(); if (!t) return; var v = Number(t.replace(/,/g, '')); if (!isFinite(v)) return;
        var n = fmtN(v, ((sp.parentNode.querySelector('[data-currency]') || {}).textContent || '').trim()); if (n !== t) sp.textContent = n;
      });
      [].forEach.call(cr.querySelectorAll('.calcResultLine .value'), fitP);
    };
    var crs = [].slice.call(document.querySelectorAll('.cardResult'));
    crs.forEach(function (cr) { new MutationObserver(function () { tidy(cr); }).observe(cr, { childList: true, subtree: true, characterData: true }); tidy(cr); });
    var tm; window.addEventListener('resize', function () { clearTimeout(tm); tm = setTimeout(function () { crs.forEach(tidy); }, 200); });
    [].forEach.call(document.querySelectorAll('input[name="DepositForm[amount]"]'), function (inp) {
      var maxOf = function () { var fm = inp.closest('.cardForm, form'), mm = fm && fm.querySelector('[data-minmax]'), nums = mm ? (mm.textContent.match(/[\d][\d\s,.]*/g) || []) : [];
        var v = nums.length > 1 ? parseFloat(nums[nums.length - 1].replace(/[\s,]/g, '')) : NaN; return isFinite(v) && v > 0 ? v : parseFloat(inp.getAttribute('max')); };
      inp.addEventListener('input', function () {
        if (inp.__phxC) return;
        var mx = maxOf(), v = parseFloat(inp.value), nv = inp.value;
        if (isFinite(mx) && mx > 0 && isFinite(v) && v > mx) nv = String(mx);
        nv = nv.replace(/(\.\d{8})\d+$/, '$1');
        if (nv !== inp.value) { inp.__phxC = 1; inp.value = nv; inp.dispatchEvent(new Event('input', { bubbles: true })); inp.dispatchEvent(new Event('change', { bubbles: true })); inp.__phxC = 0; }
      });
    });
  })();

  /* ---------- «Пополнить баланс» (/wallets/): network warning, Copy text, QR caption, step 3 ---------- */
  (function () {
    if (location.pathname.indexOf('/wallets/') !== 0) return;
    var f = document.querySelector('.cabContent.transactionForm'); if (!f || f.__phxW) return; f.__phxW = true;
    document.documentElement.classList.add('phx-wal');
    [].forEach.call(f.querySelectorAll('.tabContent'), function (tc) {
      var ph = tc.querySelector('.purseHead'), sp = ph ? ph.querySelectorAll('span') : [], nm = sp[0] ? sp[0].textContent.trim() : '', net = sp[1] ? sp[1].textContent.trim() : '';
      var card = tc.querySelector('.paymentCard');
      var CC = { ETH: '#627eea', XRP: '#23a6e0', SOL: '#9945ff', USDC: '#2775ca', TON: '#0098ea', BNB: '#f1b90c', BTC: '#f7951f', LTC: '#345d9d', TRX: '#eb0029', DASH: '#018ce7', DOGE: '#bba23b', USDT: '#26a17b' };
      if (card && !(card.style.getPropertyValue('--card-color') || '').trim() && CC[nm.toUpperCase()]) card.style.setProperty('--card-color', CC[nm.toUpperCase()]);
      if (card && nm && !card.querySelector('.phx-net')) {
        var w = document.createElement('div'); w.className = 'phx-net';
        w.innerHTML = '<i>!</i><span>' + (RU ? 'Отправляйте только <b>' + esc(nm) + '</b> в сети <b>' + esc(net || nm) + '</b> — другие монеты и сети не зачислятся' : 'Send only <b>' + esc(nm) + '</b> on the <b>' + esc(net || nm) + '</b> network — other coins or networks will not be credited') + '</span>';
        card.appendChild(w);
      }
      var qr = tc.querySelector('.qrItem'); if (qr && !qr.querySelector('.phx-qrc')) qr.insertAdjacentHTML('beforeend', '<span class="phx-qrc">' + (RU ? 'Сканируйте' : 'Scan me') + '</span>');
      var cb = tc.querySelector('.copyBtn'); if (cb && !cb.querySelector('.phx-cp')) cb.insertAdjacentHTML('beforeend', '<span class="phx-cp">' + (RU ? 'Копировать' : 'Copy') + '</span>');
      var ic = tc.querySelector('.coloredPayIcon');
      if (ic && !ic.querySelector('.phx-orb2')) {
        var e1 = 'M-160 0a160 52 0 1 0 320 0a160 52 0 1 0-320 0', e2 = 'M150 0a150 46 0 1 0-300 0a150 46 0 1 0 300 0';
        ic.insertAdjacentHTML('afterbegin', '<span class="phx-orb2" aria-hidden="true"><svg viewBox="-165 -100 330 200"><g transform="rotate(-18)"><ellipse class="e1" rx="160" ry="52"/><circle class="d1" r="4"><animateMotion dur="7s" repeatCount="indefinite" path="' + e1 + '"/></circle></g><g transform="rotate(22)"><ellipse class="e2" rx="150" ry="46"/><circle class="d2" r="3.5"><animateMotion dur="9s" repeatCount="indefinite" path="' + e2 + '"/></circle><circle class="d3" r="3"><animateMotion dur="9s" begin="-4.5s" repeatCount="indefinite" path="' + e2 + '"/></circle></g></svg></span>');
      }
      var inp = tc.querySelector('.inputContainer'); if (inp && cb && !inp.querySelector('.phx-wl')) inp.insertAdjacentHTML('afterbegin', '<svg class="phx-wl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7h15a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V7zM3 7l12-4v4M16 13.5h2"/></svg>');
    });
    /* coin tiles: each tile tinted with its own coin colour */
    var TC = { ETH: '#7b93ff', XRP: '#23a6e0', SOL: '#a45cff', USDC: '#2f8cff', TON: '#0098ea', BNB: '#f3ba2f', BTC: '#f7931a', LTC: '#4a7fd4', TRX: '#ff2c4b', DASH: '#1c8de6', DOGE: '#c9a83b', USDT: '#26a17b' };
    var TN = { 'USDT|ERC20': '#627eea', 'USDT|TRC20': '#ff2c4b', 'USDC|ERC20': '#00c2d1' };
    [].forEach.call(f.querySelectorAll('.currencyLabel'), function (l) { var n = l.querySelector('.name'), sp = l.querySelectorAll(':scope > span'), nm = n ? n.textContent.trim().toUpperCase() : '', nt = ((sp[1] ? sp[1].textContent.toUpperCase() : '').match(/ERC20|TRC20|BEP20/) || [''])[0], c = TN[nm + '|' + nt] || TC[nm]; if (c) l.style.setProperty('--coin', c); });
    /* the big card (and its glow) takes the colour of its tile */
    [].forEach.call(f.querySelectorAll('.tabContent'), function (tc) { var l = f.querySelector('label.currencyLabel[for="' + tc.getAttribute('data-id') + '"]'), c = l && l.style.getPropertyValue('--coin'), cd = tc.querySelector('.paymentCard'); if (c && cd) cd.style.setProperty('--card-color', c); });
    /* coin tiles: coloured icons */
    [].forEach.call(f.querySelectorAll('.currencyLabel .payIcon img'), function (im) { var s = im.getAttribute('src') || ''; if (s.indexOf('/_ps/') >= 0) im.setAttribute('src', s.replace('/_ps/', '/_psc/')); });
    /* USDT BEP20 is the standard network: first in the list and selected when the page opens */
    var bep = [].filter.call(f.querySelectorAll('.currencyLabel'), function (l) { var im = l.querySelector('img'); return im && /USDT_BEP20/i.test(im.getAttribute('src') || ''); })[0];
    /* after «Get wallet» the user comes back to the currency he generated it for, not to BEP20 */
    var back = null; try { var sv = JSON.parse(sessionStorage.getItem('phxWalSel') || 'null'); sessionStorage.removeItem('phxWalSel'); if (sv && Date.now() - sv.t < 15 * 60 * 1000) back = f.querySelector('label.currencyLabel[for="' + sv.id + '"]'); } catch (e) {}
    f.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('a[href*="get-wallet"]'); if (!a) return; var ck = f.querySelector('input[name=currency]:checked'); if (ck) try { sessionStorage.setItem('phxWalSel', JSON.stringify({ id: ck.id, t: Date.now() })); } catch (x) {} }, true);
    if (bep) { var cbx = bep.closest('.currencyBtn'); if (cbx && cbx.parentNode && cbx.parentNode.firstElementChild !== cbx) cbx.parentNode.insertBefore(cbx, cbx.parentNode.firstElementChild); var sy = window.scrollY; (back || bep).click(); [0, 250, 600].forEach(function (d) { setTimeout(function () { if (Math.abs(window.scrollY - sy) > 2) window.scrollTo(0, sy); }, d); }); }
    var note = f.querySelector('.formNote');
    if (note && !f.querySelector('.phx-s3')) {
      note.insertAdjacentHTML('afterbegin', '<span class="phx-ni">i</span>');
      var s3 = document.createElement('div'); s3.className = 'phx-s3';
      s3.innerHTML = '<span class="stepCount">' + (RU ? '03 шаг' : '03 step') + '</span><div><b>' + (RU ? 'Автоматическое зачисление' : 'Automatic crediting') + '</b><span>' + (RU ? 'Баланс пополнится сам, как только сеть подтвердит перевод' : 'Your balance is credited as soon as the network confirms the transfer') + '</span></div><i class="pl"></i>';
      note.parentNode.insertBefore(s3, note);
    }
    /* guided order: 1 currency → 2 wallet (generated once) → 3 top up */
    var G = RU ? { c1: 'Выберите валюту', w0: 'Получите кошелёк', w1: 'Ваш кошелёк для пополнения', p: 'Пополните баланс', lk: 'Сначала получите кошелёк в шаге 2 — потом можно пополнять',
      pl: function (c) { return 'Отправьте <b>' + c + '</b> на адрес из шага 2 — баланс зачислится сам после подтверждения сети'; },
      nw: function (c) { return 'Кошелёк для <b>' + c + '</b> ещё не создан. Нажмите кнопку ниже — адрес сгенерируется один раз и останется вашим постоянным'; } }
      : { c1: 'Choose a currency', w0: 'Get your wallet', w1: 'Your top-up wallet', p: 'Top up your balance', lk: 'Get your wallet in step 2 first — then you can top up',
      pl: function (c) { return 'Send <b>' + c + '</b> to the address from step 2 — your balance is credited once the network confirms'; },
      nw: function (c) { return 'No wallet for <b>' + c + '</b> yet. Press the button below — the address is generated once and stays yours'; } };
    var heads = f.querySelectorAll('.stepHead'), h1 = heads[0], h2 = f.querySelector('.paymentPanel .stepHead');
    if (h1 && h1.querySelector('.stepCaption')) { h1.querySelector('.stepCaption').textContent = G.c1; h1.classList.add('phx-done'); }
    [].forEach.call(f.querySelectorAll('.purseHead'), function (ph) { var sp = ph.querySelectorAll(':scope > span'); if (sp[1] && sp[0] && sp[1].textContent.trim().toUpperCase() === sp[0].textContent.trim().toUpperCase()) sp[1].classList.add('phx-dup'); });
    var upd = function () {
      var ck = f.querySelector('input[name=currency]:checked'), tc = ck && f.querySelector('.tabContent[data-id="' + ck.id + '"]');
      if (!tc) tc = [].filter.call(f.querySelectorAll('.tabContent'), function (e) { return e.offsetParent !== null; })[0]; if (!tc) return;
      var it = tc.querySelector('.inputContainer .inputText'), adr = it ? it.textContent.trim() : '', has = !!tc.querySelector('.copyBtn') || adr.length > 6;
      var sp = tc.querySelectorAll('.purseHead > span'), coin = esc((sp[0] ? sp[0].textContent.trim() : '') + (sp[1] && !sp[1].classList.contains('phx-dup') ? ' ' + sp[1].textContent.trim() : ''));
      tc.classList.toggle('phx-nowal', !has);
      var lbs = ck && f.querySelector('label[for="' + ck.id + '"] .sum'), ph0 = tc.querySelector('.purseHead'), bl = tc.querySelector('.phx-bal');
      if (ph0 && lbs) { if (!bl) { bl = document.createElement('div'); bl.className = 'phx-bal'; ph0.parentNode.insertBefore(bl, ph0.nextSibling); } bl.innerHTML = (RU ? 'Уже на балансе: ' : 'Already on balance: ') + '<b></b>'; bl.querySelector('b').textContent = lbs.textContent.trim() + ' ' + (sp[0] ? sp[0].textContent.trim() : ''); var bb = bl.querySelector('b'), pw = bl.parentNode; pw.classList.remove('phx-balw'); var fitB = function () { bb.style.fontSize = ''; var fs = parseFloat(getComputedStyle(bb).fontSize) || 52; while ((bl.scrollWidth > bl.clientWidth + 1 || bb.scrollWidth > bb.clientWidth + 1) && fs > 14) { fs -= 2; bb.style.fontSize = fs + 'px'; } return fs; }; if (fitB() < 32 && !matchMedia('(max-width:700px)').matches) { pw.classList.add('phx-balw'); fitB(); } }
      var ci = tc.querySelector('.coloredPayIcon'), im = ci && ci.querySelector('img');
      if (im) { var cfit = function () { var nw = im.naturalWidth, nh = im.naturalHeight, bw = im.clientWidth, bh = im.clientHeight; if (!nw || !nh || !bw || !bh) return; var k = Math.min(bw / nw, bh / nh), rw = nw * k, rh = nh * k, d = Math.min(rw, rh);
        ci.style.setProperty('--phx-cx', (im.offsetLeft + (bw - rw) / 2) + 'px'); ci.style.setProperty('--phx-cy', (im.offsetTop + (bh - rh) / 2) + 'px'); ci.style.setProperty('--phx-cd', d + 'px'); };
        if (im.complete) cfit(); else im.addEventListener('load', cfit, { once: true }); }
      var card = tc.querySelector('.paymentCard'), m = tc.querySelector('.phx-nwm');
      if (!has && card && !m) { m = document.createElement('div'); m.className = 'phx-nwm'; m.innerHTML = '<i>2</i><span>' + G.nw(coin) + '</span>'; var fi = card.querySelector('.formItem'); if (fi) fi.parentNode.insertBefore(m, fi.nextSibling); else card.appendChild(m); }
      if (h2) { h2.classList.toggle('phx-done', has); h2.classList.toggle('phx-cur', !has); var c2 = h2.querySelector('.stepCaption'); if (c2) c2.textContent = has ? G.w1 : G.w0; }
      var s = f.querySelector('.phx-s3');
      if (s) { s.classList.toggle('phx-lock', !has); s.querySelector(':scope > div > b').textContent = G.p; s.querySelector(':scope > div > span').innerHTML = has ? G.pl(coin) : G.lk; }
    };
    f.addEventListener('change', function () { setTimeout(upd, 60); }); f.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('.currencyLabel')) setTimeout(upd, 60); });
    upd(); setTimeout(upd, 400); var rzT; window.addEventListener('resize', function () { clearTimeout(rzT); rzT = setTimeout(upd, 150); });
  })();

  /* ---------- page title moved into the top bar (between menu and language), font fitted to the free space ---------- */
  (function () {
    var hc = document.querySelector('.cabHeader .cabHeadContent'), s = document.querySelector('.cabContainer > .cabHeadTitle .sectionTitle');
    if (!hc || !s || hc.querySelector('.phx-htl')) return;
    var t = document.createElement('div'); t.className = 'phx-htl'; t.textContent = s.textContent.trim();
    hc.insertBefore(t, hc.querySelector('.langContainer'));
    var fit = function () { t.style.fontSize = ''; var fs = parseFloat(getComputedStyle(t).fontSize) || 20; while (t.scrollWidth > t.clientWidth + 1 && fs > 12) { fs -= 1; t.style.fontSize = fs + 'px'; } };
    fit(); setTimeout(fit, 500); if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    var tm; window.addEventListener('resize', function () { clearTimeout(tm); tm = setTimeout(fit, 120); });
  })();

  /* ---------- «Вывод» (/withdraw/): same look as top-up — coin tiles in their colours, 3 steps, live summary ---------- */
  (function () {
    if (location.pathname.indexOf('/withdraw/') !== 0) return;
    var f = document.getElementById('withdraw-form'); if (!f || f.__phxWd) return; f.__phxWd = true;
    document.documentElement.classList.add('phx-wal', 'phx-wdr');
    var TC = { ETH: '#7b93ff', XRP: '#23a6e0', SOL: '#a45cff', USDC: '#2f8cff', TON: '#0098ea', BNB: '#f3ba2f', BTC: '#f7931a', LTC: '#4a7fd4', TRX: '#ff2c4b', DASH: '#1c8de6', DOGE: '#c9a83b', USDT: '#26a17b' };
    var TN = { 'USDT|ERC20': '#627eea', 'USDT|TRC20': '#ff2c4b', 'USDC|ERC20': '#00c2d1' };
    var info = function (l) { var sp = l.querySelectorAll(':scope > span'), nm = sp[0] ? sp[0].textContent.trim() : '', raw = sp[1] ? sp[1].textContent.trim() : '', nt = (raw.toUpperCase().match(/ERC20|TRC20|BEP20/) || [''])[0]; return { nm: nm, nt: nt, c: TN[nm.toUpperCase() + '|' + nt] || TC[nm.toUpperCase()] || '' }; };
    [].forEach.call(f.querySelectorAll('.currencyLabel'), function (l) {
      var im = l.querySelector('.payIcon img'), s = im ? im.getAttribute('src') || '' : ''; if (s.indexOf('/_ps/') >= 0) im.setAttribute('src', s.replace('/_ps/', '/_psc/'));
      var o = info(l); if (o.c) l.style.setProperty('--coin', o.c);
    });
    var C = RU ? ['Выберите кошелёк', 'Укажите сумму', 'Подтверждение'] : ['Choose a wallet', 'Enter the amount', 'Confirmation'];
    [].forEach.call(f.querySelectorAll('.stepHead .stepCaption'), function (c, i) { if (C[i]) c.textContent = C[i]; });
    var all = f.querySelector('.button_all'); if (all) all.textContent = RU ? 'Всё' : 'All';
    var amt = f.querySelector('#withdrawform-amount'), box = amt && amt.parentNode, cur = document.createElement('span'); cur.className = 'phx-cur';
    if (box && all) box.insertBefore(cur, all);
    var lock = f.querySelector('.codeItem .itemLabel'); if (lock && !lock.querySelector('svg')) lock.insertAdjacentHTML('afterbegin', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>');
    var res = f.querySelector('.resultList'), hd = document.createElement('div'); hd.className = 'phx-wh'; var sh3 = res && res.parentNode.querySelector('.stepHead'); if (sh3) sh3.appendChild(hd); else if (res) res.parentNode.insertBefore(hd, res);
    var lines = f.querySelectorAll('.calcResultLine'); if (lines[2]) lines[2].classList.add('phx-get');
    /* «Финансовый код»: short explanation that folds out */
    var ci = f.querySelector('.codeItem');
    if (ci && !ci.querySelector('.phx-fcq')) {
      var dq = document.createElement('details'); dq.className = 'phx-fcq';
      dq.innerHTML = RU ? '<summary>Зачем нужен финансовый код?</summary><p>Это 6-значный код, который защищает вывод средств. Даже если кто-то узнает пароль от вашего кабинета, без этого кода вывести деньги он не сможет.</p><p>Если вы его забыли, напишите в поддержку.</p>'
        : '<summary>Why do I need a finance code?</summary><p>It is a 6-digit code that protects your withdrawals. Even if someone learns your account password, they cannot withdraw money without this code.</p><p>If you forgot it, contact support.</p>';
      /* the explanation sits above the code boxes */
      var cin = ci.querySelector('.codeInput'); if (cin) { dq.style.margin = '6px 0 12px'; ci.insertBefore(dq, cin); } else ci.appendChild(dq);
    }
    /* code boxes: one digit per box, the cursor jumps to the next box; Backspace goes back; a pasted 6-digit code fills all boxes */
    (function () {
      var bx = [].slice.call(f.querySelectorAll('.codeInput input')); if (bx.length < 2 || bx[0].getAttribute('data-phx-c')) return;
      var set = function (el, v) { el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); };
      var fill = function (i, s) { s = String(s).replace(/\D/g, ''); for (var k = 0; k < s.length && i + k < bx.length; k++) { bx[i + k].__phx = 1; set(bx[i + k], s[k]); bx[i + k].__phx = 0; } var nx = bx[Math.min(bx.length - 1, i + s.length)]; if (nx) nx.focus(); };
      bx.forEach(function (el, i) {
        el.setAttribute('data-phx-c', '1'); el.setAttribute('inputmode', 'numeric'); el.setAttribute('autocomplete', i ? 'off' : 'one-time-code');
        el.addEventListener('input', function () {
          if (el.__phx) return;
          var d = String(el.value).replace(/\D/g, '');
          if (d.length > 1) { fill(i, d); return; }
          if (el.value !== d) { el.__phx = 1; set(el, d); el.__phx = 0; }
          if (d && bx[i + 1]) { bx[i + 1].focus(); if (bx[i + 1].select) try { bx[i + 1].select(); } catch (e) {} }
        });
        el.addEventListener('keydown', function (e) {
          if (e.key === 'Backspace' && !el.value && bx[i - 1]) { e.preventDefault(); bx[i - 1].focus(); bx[i - 1].__phx = 1; set(bx[i - 1], ''); bx[i - 1].__phx = 0; }
          else if (e.key === 'ArrowLeft' && bx[i - 1]) { e.preventDefault(); bx[i - 1].focus(); }
          else if (e.key === 'ArrowRight' && bx[i + 1]) { e.preventDefault(); bx[i + 1].focus(); }
          else if (/^\d$/.test(e.key) && el.value) { e.preventDefault(); el.__phx = 1; set(el, e.key); el.__phx = 0; if (bx[i + 1]) bx[i + 1].focus(); }
        });
        el.addEventListener('paste', function (e) { var t = (e.clipboardData || window.clipboardData); t = t ? t.getData('text') : ''; if (/\d/.test(t)) { e.preventDefault(); fill(i, t); } });
        el.addEventListener('focus', function () { try { el.select(); } catch (e) {} });
      });
    })();
    /* big numbers with thousands separators: 99999 → 99,999 (commas, like the rest of the site) */
    var NB = ',', grp = function (d) { var o = ''; while (d.length > 3) { o = NB + d.slice(-3) + o; d = d.slice(0, -3); } return d + o; };
    var fmtEl = function (el) { var t = el.textContent, n = t.replace(/[0-9]+([.][0-9]+)?/g, function (m) { var i = m.indexOf('.'); return i < 0 ? grp(m) : grp(m.slice(0, i)) + m.slice(i); }); if (n !== t) el.textContent = n; };
    ['withdraw_min', 'withdraw_max', 'withdraw_balance', 'withdrawal_get'].forEach(function (id) { var el = document.getElementById(id); if (!el) return; fmtEl(el); new MutationObserver(function () { fmtEl(el); }).observe(el, { childList: true, characterData: true, subtree: true }); });
    var sb = f.querySelector('button[type=submit]'); if (sb) sb.textContent = (RU ? 'Вывести' : 'Withdraw') + ' →';
    var upd = function () {
      var r = f.querySelector('input[name="WithdrawForm[id_wallet]"]:checked'); if (!r) return;
      var l = f.querySelector('label[for="' + r.id + '"]'); if (!l) return;
      var o = info(l), im = l.querySelector('img');
      cur.textContent = r.getAttribute('data-currency') || o.nm;
      hd.style.setProperty('--coin', o.c || '#fd4b03'); f.style.setProperty('--wcoin', o.c || '#fd4b03');
      hd.innerHTML = '<span class="ic"><img alt=""></span><b></b><i></i>';
      if (im) hd.querySelector('img').src = im.src; hd.querySelector('b').textContent = o.nm; hd.querySelector('i').textContent = o.nt;
    };
    f.addEventListener('change', function (e) { if (e.target && e.target.name === 'WithdrawForm[id_wallet]') setTimeout(upd, 30); });
    upd();
  })();

  /* ---------- «Инвестировать» (/invest/): plan cards in the dashboard style (calculation stays the site's own) ---------- */
  (function () {
    if (location.pathname.indexOf('/invest/') !== 0) return;
    var root = document.querySelector('.planTabs'); if (!root || root.__phxInv) return; root.__phxInv = true;
    document.documentElement.classList.add('phx-inv');
    /* 13.12.2026: the New Year plans (Day-to-day Pulse) open first while they are in force, otherwise Pulse Pro — unless the link asks for another plan */
    if (!/phxplan|plans-/.test(location.hash || '')) { var nyf = [].filter.call(root.querySelectorAll('form.tarifCard .planHead .name'), function (n) { return /^(vacuum|skyline|eternity)$/i.test(n.textContent.trim()); })[0], nyp = nyf && nyf.closest('.tabContent'), ppt = (nyp && nyp.id && root.querySelector(':scope > .tabsList a[href="#' + nyp.id + '"]')) || root.querySelector(':scope > .tabsList a[href="#plans-pulsepro"]'); if (ppt && !ppt.classList.contains('active')) { var psy = window.scrollY; ppt.click(); setTimeout(function () { if (Math.abs(window.scrollY - psy) > 2) window.scrollTo(0, psy); }, 40); } }
    var A = RU ? 'Сумма инвестиции' : 'Investment amount', E = RU ? 'Пример расчёта' : 'Calculation example';
    [].forEach.call(document.querySelectorAll('.planListCard, .tarifCard'), function (fm) {
      var cf = fm.querySelector('.cardForm');
      if (!cf) { var ac = fm.querySelector(':scope > .amountContainer'); if (ac) { cf = document.createElement('div'); cf.className = 'cardForm phx-cf'; ac.parentNode.insertBefore(cf, ac); cf.appendChild(ac); } }
      if (cf) { var lb = cf.querySelector('.itemLabel'); if (!lb) { lb = document.createElement('div'); lb.className = 'itemLabel'; cf.insertBefore(lb, cf.firstChild); } lb.textContent = A; lb.classList.add('phx-amt'); }
      var cr = fm.querySelector('.cardResult'); if (cr && !cr.querySelector('.phx-ct')) cr.insertAdjacentHTML('afterbegin', '<div class="phx-ct">' + E + '</div>');
      [].forEach.call(fm.querySelectorAll('img.payIcon'), function (im) { var s = im.getAttribute('src') || ''; if (s.indexOf('/_ps/') >= 0) im.setAttribute('src', s.replace('/_ps/', '/_psc/')); });
    });
    /* tabs as glasses: each fills with the share of the user's open deposits in that line; arrow = change since last time */
    (function () {
      var tabs = root.querySelectorAll(':scope > .tabsList a[href^="#plans-"]'); if (!tabs.length) return;
      var cat = {}, ids = [];
      [].forEach.call(tabs, function (a) {
        var id = a.getAttribute('href').slice(1), pane = document.getElementById(id); ids.push(id);
        if (pane) [].forEach.call(pane.querySelectorAll('input[name="DepositForm[id_plan]"]'), function (i) { var n = (i.getAttribute('data-name') || '').trim().toLowerCase(); if (n) cat[n] = id; });
        a.classList.add('phx-gl'); a.setAttribute('data-gl', id);
        a.insertAdjacentHTML('afterbegin', '<span class="phx-liq"><i></i></span>');
        a.insertAdjacentHTML('beforeend', '<span class="phx-gi"><b>0</b><em></em><small></small></span>');
      });
      var word = function (n) { if (!RU) return n === 1 ? 'deposit' : 'deposits'; var m = n % 100, k = n % 10; return (m > 10 && m < 20) ? 'депозитов' : k === 1 ? 'депозит' : (k > 1 && k < 5) ? 'депозита' : 'депозитов'; };
      fetch('/deposits/', { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (t) {
        var d = new DOMParser().parseFromString(t, 'text/html'), st = {};
        ids.forEach(function (id) { st[id] = 0; });
        [].forEach.call(d.querySelectorAll('#assets-active .assetsCard'), function (c) { var nm = c.querySelector('.planHead .name'), id = cat[((nm && nm.textContent) || '').trim().toLowerCase()]; if (id) st[id]++; });
        var tot = 0; ids.forEach(function (id) { tot += st[id]; });
        var GK = 'phxGlass:' + (((document.querySelector('.welcomePanel .name') || {}).textContent) || '').trim(), mem = {}; try { mem = JSON.parse(localStorage.getItem(GK) || '{}'); } catch (e) {}
        var last = mem.c || null, dif = mem.d || {};
        if (last) { var ch = false; ids.forEach(function (id) { if ((last[id] || 0) !== st[id]) ch = true; }); if (ch) { dif = {}; ids.forEach(function (id) { dif[id] = st[id] - (last[id] || 0); }); } }
        try { localStorage.setItem(GK, JSON.stringify({ c: st, d: dif })); } catch (e) {}
        [].forEach.call(tabs, function (a) {
          var id = a.getAttribute('data-gl'), n = st[id] || 0, lv = n && tot ? 22 + 70 * n / tot : 0, df = dif[id] || 0;
          a.querySelector('.phx-gi b').textContent = n; a.querySelector('.phx-gi em').textContent = word(n);
          var sm = a.querySelector('.phx-gi small'); sm.textContent = df > 0 ? '▲ +' + df : df < 0 ? '▼ ' + df : ''; sm.className = df > 0 ? 'up' : df < 0 ? 'dn' : '';
          a.classList.toggle('phx-empty', !n);
          setTimeout(function () { a.querySelector('.phx-liq').style.height = lv + '%'; }, 80);
        });
      }).catch(function () {});
    })();
    /* currencies: all visible as coloured chips instead of a dropdown (drives the site's own select) */
    var CTC = { ETH: '#7b93ff', XRP: '#23a6e0', SOL: '#a45cff', USDC: '#2f8cff', TON: '#0098ea', BNB: '#f3ba2f', BTC: '#f7931a', LTC: '#4a7fd4', TRX: '#ff2c4b', DASH: '#1c8de6', DOGE: '#c9a83b', USDT: '#26a17b' };
    var CTN = { 'USDT|ERC20': '#627eea', 'USDT|TRC20': '#ff2c4b', 'USDC|ERC20': '#00c2d1' };
    [].forEach.call(document.querySelectorAll('.planTabs .paymentSelect'), function (ps) {
      var sel = ps.querySelector('select'), cf = ps.closest('.cardForm'), ac = ps.closest('.amountContainer'); if (!sel || !cf || !ac || cf.querySelector('.phx-cur')) return;
      var g = document.createElement('div'); g.className = 'phx-cur';
      [].forEach.call(sel.options, function (o) {
        var ic = ''; try { ic = JSON.parse(o.getAttribute('data-custom-properties') || '{}').icon || ''; } catch (e) {}
        ic = ic.replace('/_ps/', '/_psc/');
        var nm = (o.getAttribute('data-currency') || o.textContent).trim(), nt = (ic.match(/_(ERC20|TRC20|BEP20)/) || [])[1] || '';
        var b = document.createElement('button'); b.type = 'button'; b.setAttribute('data-v', o.value); b.style.setProperty('--coin', CTN[nm + '|' + nt] || CTC[nm] || '#fd4b03');
        b.innerHTML = '<img alt=""><span><b></b><em></em></span><i></i>';
        if (ic) b.querySelector('img').src = ic; b.querySelector('b').textContent = nm; b.querySelector('em').textContent = nm === 'BNB' ? '' : nt; b.querySelector('i').textContent = o.getAttribute('data-sum') || '';
        g.appendChild(b);
      });
      var mark = function () { [].forEach.call(g.children, function (b) { b.classList.toggle('on', b.getAttribute('data-v') === sel.value); }); };
      /* on phones only the chosen currency shows; «Все валюты» opens the rest */
      var tg = document.createElement('button'); tg.type = 'button'; tg.className = 'phx-ctg'; g.appendChild(tg);
      var tgT = function () { var o = g.classList.contains('open'); tg.textContent = o ? (RU ? 'Свернуть ▴' : 'Collapse ▴') : (RU ? 'Все валюты ▾' : 'All currencies ▾'); }; tgT();
      g.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('button'); if (!b) return; if (b === tg) { g.classList.toggle('open'); tgT(); return; } sel.value = b.getAttribute('data-v'); sel.dispatchEvent(new Event('change', { bubbles: true })); mark(); g.classList.remove('open'); tgT(); });
      sel.addEventListener('change', mark);
      ac.parentNode.insertBefore(g, ac); cf.classList.add('phx-hascur'); mark();
    });
    /* currency list keeps coloured icons even when the dropdown re-renders */
    var colr = function (r) { [].forEach.call(r.querySelectorAll('img.payIcon'), function (im) { var s = im.getAttribute('src') || ''; if (s.indexOf('/_ps/') >= 0) im.setAttribute('src', s.replace('/_ps/', '/_psc/')); }); };
    [].forEach.call(document.querySelectorAll('.planTabs .paymentSelect'), function (ps) { colr(ps); new MutationObserver(function () { colr(ps); }).observe(ps, { childList: true, subtree: true }); });
  })();

  /* ---------- «Мой офис» v3: dashboard cards built from the page's own numbers (originals stay hidden in place) ---------- */
  (function () {
    if (location.pathname.indexOf('/account/') !== 0) return;
    var dash = document.querySelector('.cabContent.dashboard'); if (!dash || dash.__phxOff) return; dash.__phxOff = true;
    var num = function (el) { return parseFloat(String((el && el.textContent) || '').replace(/[^\d.\-]/g, '')) || 0; };
    var tx = function (el) { return String((el && el.textContent) || '').replace(/\s+/g, ' ').trim(); };
    var q = function (s, r) { return (r || dash).querySelector(s); };
    var grow = function (i, w) { requestAnimationFrame(function () { requestAnimationFrame(function () { i.style.width = Math.max(0, Math.min(100, w)) + '%'; }); }); };
    var T = RU ? {
      bal: 'Баланс', top: '+ Пополнить баланс', ern: 'Всего заработано', dep: 'Сумма депозитов', act: 'Активные депозиты', vault: 'в сейфе проекта', pay: 'окупаемость депозитов',
      work: 'работают сейчас', none: 'нет активных', acc: 'Ближайшее начисление', cyc: 'цикла', at: 'начисление', turn: 'Оборот структуры', rank: 'Ранг', last: 'Последний партнёр',
      team: 'Моя команда', open: 'Открыть →', prt: 'партнёров', on: 'активных', off: 'неактивных', inc: 'Доход', fromA: 'от начислений', d1: '1 день', d7: '7 дней', d30: '30 дней',
      link: 'Моя реферальная ссылка', copy: 'Копировать', berlin: 'Лондон',
      pulse: 'Баланс · Пульс', dpd: 'Пополнено', wd: 'Выведено', topS: 'Пополнить', wdB: 'Вывести', inv: 'Инвестировать', orbit: 'Орбита команды', actN: 'Активных депозитов'
    } : {
      bal: 'Balance', top: '+ Top up balance', ern: 'Total earned', dep: 'Total deposits', act: 'Active deposits', vault: 'in the project vault', pay: 'deposit payback',
      work: 'working now', none: 'none active', acc: 'Nearest accrual', cyc: 'of cycle', at: 'accrual', turn: 'Turnover of the structure', rank: 'Rank', last: 'Last partner',
      team: 'My team', open: 'Open →', prt: 'partners', on: 'active', off: 'inactive', inc: 'Income', fromA: 'from accruals', d1: '1 day', d7: '7 days', d30: '30 days',
      link: 'My referral link', copy: 'Copy', berlin: 'London',
      pulse: 'Balance · Pulse', dpd: 'Deposited', wd: 'Withdrawn', topS: 'Top up', wdB: 'Withdraw', inv: 'Invest', orbit: 'Team orbit', actN: 'Active deposits'
    };
    var SV = function (p) { return '<span class="phx-ic"><svg viewBox="0 0 24 24">' + p + '</svg></span>'; };
    var I = {
      ern: '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/>',
      dep: '<path d="M12 4v11M7 10l5 5 5-5M4 20h16"/>', act: '<path d="M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5"/>',
      clk: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', trn: '<path d="M3 17l6-6 4 4 8-8M15 7h6v6"/>',
      lnk: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
      tm: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6"/>'
    };
    /* numbers from the original blocks */
    var items = dash.querySelectorAll('.totalInfo .totalItem'), iv = function (i) { return items[i] && items[i].querySelector('.cabValue'); };
    var depV = tx(iv(0)) || '$0', ernV = tx(iv(1)) || '$0', actN = Math.round(num(iv(2)));
    var dep = num(iv(0)), ern = num(iv(1)), pc = dep ? ern / dep * 100 : 0;
    var balV = tx(document.querySelector('.balanceHead .sum')) || '$0';
    var bh = document.querySelectorAll('.balanceInnerHead .balanceItem .cabValue'), bDep = tx(bh[0]) || '$0', bWd = tx(bh[1]) || '$0';
    var emb = q('.panelImage img'), embS = emb ? emb.getAttribute('src') : '';
    var pi = q('.rankInfo .partnersInfo'), cnt = function (s) { return Math.round(num(pi && pi.querySelector(s + ' .cabValue'))); };
    var pa = cnt('.infoItem.active'), pn = cnt('.infoItem.inactive'), pt = cnt('.infoItem:not(.active):not(.inactive)') || pa + pn;
    var ri = dash.querySelectorAll('.rankInfo > .cabIconItem .cabValue'), turnV = tx(ri[0]) || '$0', lastV = tx(ri[1]) || '—';
    var rankV = tx(q('.rankInner .cabValue')) || '—', rimg = q('.rankIcon img'), rimgS = rimg ? rimg.getAttribute('src') : '';
    var inc = [].map.call(dash.querySelectorAll('.incomeInfo .cabIconItem .cabValue'), tx);
    var esc2 = function (s) { return esc(s); };
    /* build */
    var w = document.createElement('div'); w.className = 'phx-d2';
    var pct = function (a) { return pt ? (a / pt * 100).toFixed(2).replace(/\.?0+$/, '') + '%' : '0%'; };
    w.innerHTML =
      '<div class="c hero">' + (embS ? '<img class="wm" src="' + esc2(embS) + '" alt="">' : '') +
        '<div class="top"><div class="lft"><span class="kk">' + T.pulse + '</span><b class="v">' + esc2(balV) + '</b><div class="sm">' + T.ern + ' <b>' + esc2(ernV) + '</b></div></div>' +
        '<div class="bt"><a class="b1" href="/wallets/">+ ' + T.topS + '</a><a href="/withdraw/">' + T.wdB + '</a><a href="/invest/">' + T.inv + '</a></div></div>' +
        '<svg class="wave" viewBox="0 0 1200 120" preserveAspectRatio="none"><path class="w1" d="M-200 60 C-50 20 100 20 250 60 S550 100 700 60 S1000 20 1150 60 S1450 100 1450 60 V120 H-200Z"/><path class="w2" d="M-200 92 C0 62 150 112 400 86 S750 34 1000 72 S1300 100 1450 80 V120 H-200Z"/><path class="w3" d="M-200 98 C0 110 150 104 300 96 S560 70 700 62 S960 48 1080 64 S1320 96 1450 82"/></svg></div>' +
      '<div class="r2">' +
        '<div class="c k t-ern"><div class="hd">' + SV(I.ern) + '<span class="lb">' + T.ern + '</span></div><b class="v g">' + esc2(ernV) + '</b></div>' +
        '<div class="c k acc"><div class="hd">' + SV(I.clk) + '<span class="lb">' + T.acc + '</span></div><div class="flip"></div><div class="ft"><span>' + T.actN + ' <b>' + actN + '</b> · ' + T.dep + ' <b>' + esc2(depV) + '</b></span><a class="phx-gd" href="/deposits/">' + (RU ? 'К активным депозитам' : 'Active deposits') + ' <i>→</i></a></div></div>' +
        '<div class="c k turn"><div class="hd">' + SV(I.trn) + '<span class="lb">' + T.turn + '</span></div><b class="v">' + esc2(turnV) + '</b><div class="side"><div>' + T.rank + ' ' + (rimgS ? '<img src="' + esc2(rimgS) + '" alt="">' : '') + '<b>' + esc2(rankV) + '</b></div><div>' + T.last + ' <b class="o">' + esc2(lastV) + '</b></div></div></div>' +
      '</div>' +
      '<div class="r3">' +
        '<div class="c team"><div class="ocol">' + (rimgS ? '<div class="rkb"><img src="' + esc2(rimgS) + '" alt=""><b>' + esc2(rankV) + '</b></div>' : '') + '<div class="orbit"><svg viewBox="0 0 160 160"></svg><div class="ctr"><b>' + pt + '</b><span>' + T.prt + '</span></div></div></div>' +
          '<div class="lg"><div class="lh"><b class="tt">' + T.orbit + '</b>' + (rimgS ? '' : '<span class="rk">' + esc2(rankV) + '</span>') + '</div>' +
            '<div class="st"><div class="a"><span>' + (RU ? 'Активные' : 'Active') + '</span><b>' + pa + '</b><em>' + pct(pa) + '</em><i><s style="width:' + (pt ? pa / pt * 100 : 0).toFixed(1) + '%"></s></i></div>' +
            '<div class="n"><span>' + (RU ? 'Неактивные' : 'Inactive') + '</span><b>' + pn + '</b><em>' + pct(pn) + '</em><i><s style="width:' + (pt ? pn / pt * 100 : 0).toFixed(1) + '%"></s></i></div></div>' +
            '<div class="ft2"><span>' + (RU ? 'Оборот' : 'Turnover') + ' <b>' + esc2(turnV) + '</b></span><span>' + T.last + ' <b class="o">' + esc2(lastV) + '</b></span></div>' +
            '<a class="go" href="/partner/">' + (RU ? 'Открыть команду' : 'Open my team') + ' <span>→</span></a></div></div>' +
        '<div class="c inc"><div class="ttl"><span>' + T.inc + '</span><small>' + T.fromA + '</small></div><div class="tl">' +
          [T.d1, T.d7, T.d30].map(function (l, i) { return '<div><span>' + l + '</span><b>' + esc2(inc[i] || '$0') + '</b><div class="phx-ib"><i></i></div></div>'; }).join('') +
        '</div><div class="coin"><img alt=""><div class="nm"><b></b><span></span></div><b class="pr"></b><span class="chg"></span><svg viewBox="0 0 160 40" preserveAspectRatio="none"><path/></svg></div></div>' +
      '</div>';
    dash.insertBefore(w, dash.firstChild); dash.classList.add('phx-d2on');
    /* «Оборот структуры» moves into «Орбита команды» (next to «Открыть команду»); the two remaining tiles share the row */
    (function () {
      var tn = w.querySelector('.r2 .turn'), lg = w.querySelector('.c.team .lg'), go = lg && lg.querySelector('a.go'), r2 = w.querySelector('.r2'); if (!tn || !go || !r2) return;
      var wr = document.createElement('div'); wr.className = 'lgb'; go.parentNode.insertBefore(wr, go); wr.appendChild(tn);
      /* «Открыть команду» right after the «Орбита команды» title */
      var lh = lg.querySelector('.lh'), tt = lh && lh.querySelector('.tt'); if (tt) { tt.parentNode.insertBefore(go, tt.nextSibling); go.classList.add('inh'); }
      tn.classList.add('in'); r2.classList.add('r2x'); lg.classList.add('lgx');
    })();
    var cE = function (s) { return w.querySelector(s); };
    /* earned: growth curve with payback point */
    (function () {
      var y = 56 - 48 * Math.max(.12, Math.min(1, pc / 100)), m = 58 - (58 - y) * .4;
      var cv = 'M0 58 C50 57 80 ' + (m + 4).toFixed(1) + ' 120 ' + m.toFixed(1) + ' S170 ' + y.toFixed(1) + ' 196 ' + y.toFixed(1);
      var g = document.createElement('div'); g.className = 'phx-grow gr phx-eb';
      /* earnings by day as bars (like the partner charts): deposit accruals + referral + bonus, last 24 days; best day amber */
      g.innerHTML = '<div class="eb"></div><i class="pb"><b>' + Math.round(pc) + '%</b></i><em>' + T.pay + '</em>';
      cE('.t-ern').appendChild(g);
      (function () {
        var D = 24, now = new Date(), d0 = new Date(now.getFullYear(), now.getMonth(), now.getDate() - D + 1), by = {}, byT = {};
        /* 60 days are read (the chart shows the last 24): the «Доход» tiles compare with the period before, «Сегодня» uses today */
        var dF = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 59);
        var tipE = document.createElement('div'); tipE.className = 'ebt'; g.appendChild(tipE);
        var axE = document.createElement('div'); axE.className = 'ebx'; g.insertBefore(axE, g.querySelector('.pb'));
        var pub = function () { window.__phxEarn = { by: by, byT: byT }; try { window.dispatchEvent(new CustomEvent('phxearn')); } catch (e) {} };
        var draw = function () {
          var eb = g.querySelector('.eb'), mx = 0, vals = [];
          for (var i = 0; i < D; i++) { var d = new Date(d0.getFullYear(), d0.getMonth(), d0.getDate() + i), v = by[key(d)] || 0; vals.push([d, v]); if (v > mx) mx = v; }
          eb.innerHTML = vals.map(function (x) { return '<i data-t="' + lbl(x[0]) + ' · ' + money(x[1]) + '"' + (x[1] && x[1] === mx ? ' class="hi"' : '') + '><s></s></i>'; }).join('');
          var S = eb.querySelectorAll('s');
          /* dates under the bars + a tooltip with the day and the sum */
          axE.innerHTML = [0, 8, 16, D - 1].map(function (i) { return '<span style="left:' + ((i + .5) / D * 100).toFixed(2) + '%">' + (i === D - 1 ? (RU ? 'сегодня' : 'today') : lbl(vals[i][0])) + '</span>'; }).join('');
          [].forEach.call(eb.children, function (b) {
            b.addEventListener('mouseenter', function () { var tt = (b.getAttribute('data-t') || '').split(' · '); tipE.innerHTML = '<span></span><b></b>'; tipE.firstChild.textContent = tt[0] || ''; tipE.lastChild.textContent = tt[1] || ''; tipE.classList.add('on'); var gr = g.getBoundingClientRect(), br = b.getBoundingClientRect(), z = gr.width / (g.offsetWidth || gr.width) || 1; tipE.style.left = ((br.left + br.width / 2 - gr.left) / z) + 'px'; });
            b.addEventListener('mouseleave', function () { tipE.classList.remove('on'); });
          });
          requestAnimationFrame(function () { requestAnimationFrame(function () { vals.forEach(function (x, i) { S[i].style.height = (x[1] ? Math.max(10, x[1] / mx * 100) : 5) + '%'; }); }); });
        };
        var CK = 'phxEarnD2';
        try { var cc = JSON.parse(sessionStorage.getItem(CK) || 'null'); if (cc && cc.t > Date.now() - 10 * 60e3) { by = cc.by; byT = cc.byT || {}; draw(); pub(); return; } } catch (e) {}
        draw();
        var get = function (t, p) {
          return fetch('/transactions/?Filter%5Bfrom%5D=&Filter%5Bto%5D=&Filter%5Btype%5D=' + t + '&Filter%5Bstatus%5D=COMPLETED&page=' + p, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (h) {
            var dd = new DOMParser().parseFromString(h, 'text/html'), old = false, n = 0, last = 1;
            [].forEach.call(dd.querySelectorAll('.pagination a'), function (a) { var x = +(new URL(a.href, location.origin).searchParams.get('page') || 1); if (x > last) last = x; });
            [].forEach.call(dd.querySelectorAll('.historyTable .accordItem'), function (it) {
              var v = [].map.call(it.querySelectorAll('.accordTitle .item .cabValue'), function (x) { return x.textContent.replace(/\s+/g, ' ').trim(); });
              var m = /^(\d{1,2})\.(\d{1,2})\.(\d{4})/.exec(v[2] || ''), a = (v[3] || '').split(' '); if (!m) return; n++;
              var dt = new Date(+m[3], +m[2] - 1, +m[1]); if (dt < dF) { old = true; return; }
              if (!/^(USDT|USD)$/i.test(a[a.length - 1] || '')) return;
              var k = key(dt), av = parseFloat(a[0].replace(/,/g, '')) || 0; by[k] = (by[k] || 0) + av; var bt = byT[t] = byT[t] || {}; bt[k] = (bt[k] || 0) + av;
            });
            if (n && !old && p < last && p < 60) return get(t, p + 1);
          });
        };
        Promise.all(['DEPOSIT_ACCRUAL', 'REFERRAL', 'BONUS'].map(function (t) { return get(t, 1).catch(function () {}); })).then(function () {
          try { sessionStorage.setItem(CK, JSON.stringify({ t: Date.now(), by: by, byT: byT })); } catch (e) {}
          draw(); pub();
        });
      })();
    })();
    /* which deposit the nearest accrual belongs to */
    (function () {
      var tm = q('.totalItem .timer'), te = tm ? Date.parse(tm.getAttribute('data-end') || '') : NaN;
      fetch('/deposits/', { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (t) {
        var d = new DOMParser().parseFromString(t, 'text/html'), best = null, bd = Infinity;
        [].forEach.call(d.querySelectorAll('#assets-active .assetsCard'), function (c) {
          var ti = c.querySelector('.timer'), e = ti ? Date.parse(ti.getAttribute('data-end') || '') : NaN, now = ti ? Date.parse(ti.getAttribute('data-now') || '') : NaN; if (isNaN(e)) return;
          var k = !isNaN(te) ? Math.abs(e - te) : (e >= now ? e - now : Infinity); if (k < bd) { bd = k; best = c; }
        });
        var hd = cE('.acc .hd'); if (!best || !hd) return;
        var nm = best.querySelector('.planHead .name'), am = best.querySelector('.depositBtn .value');
        var el = document.createElement('div'); el.className = 'phx-dpn';
        el.innerHTML = (RU ? 'по депозиту ' : 'deposit ') + '<b></b><span></span>';
        el.querySelector('b').textContent = nm ? nm.textContent.trim() : ''; el.querySelector('span').textContent = am ? ' · ' + am.textContent.trim() : '';
        hd.appendChild(el);
      }).catch(function () {});
    })();
    /* nearest accrual: flip-digit countdown + LED cycle bar + accrual time in London (site time) */
    (function () {
      if (!document.getElementById('phx-days-css')) { var dcs = document.createElement('style'); dcs.id = 'phx-days-css'; dcs.textContent = '.phx-days{position:relative}.phx-days::after{content:attr(data-u);align-self:center;margin-left:10px;font:600 11px/1.2 Arial,sans-serif;letter-spacing:.04em;color:#9a8f86;white-space:nowrap}.phx-seg.phx-far .s,.phx-seg.phx-far .c>span:first-child,.nr.phx-far .nsg,.nr.phx-far .nft>span:first-child{display:none!important}.phx-seg.phx-far .phx-at,.nr.phx-far .nat{color:#ffb27a!important;font-weight:700}'; document.head.appendChild(dcs); }
      var tm = q('.totalItem .timer'), box = cE('.acc'), fl = cE('.acc .flip');
      var dg = ''; for (var z0 = 0; z0 < 6; z0++) dg += (z0 && z0 % 2 === 0 ? '<i>:</i>' : '') + '<span>0</span>'; fl.innerHTML = dg;
      if (!tm) return;
      var p = function (a) { return Date.parse(tm.getAttribute(a) || ''); };
      var st = p('data-start'), en = p('data-end'), off = p('data-now') - Date.now();
      if (!(st && en && en > st) || isNaN(off)) return;
      var at = ''; try { at = new Date(en - off).toLocaleString('ru-RU', { timeZone: 'Europe/London', day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }).replace(',', ' ·'); } catch (e) {}
      var sg = ''; for (var z = 0; z < 24; z++) sg += '<i></i>';
      var seg = document.createElement('div'); seg.className = 'phx-seg';
      seg.innerHTML = '<div class="s">' + sg + '</div><div class="c"><span><b></b> ' + T.cyc + '</span><span class="phx-at">' + T.at + ' ' + at + ' ' + T.berlin + '</span></div>';
      box.insertBefore(seg, cE('.acc .ft'));
      var segs = seg.querySelectorAll('.s i'), pcE = seg.querySelector('.c b'), ds = fl.querySelectorAll('span'), lk = -1;
      var two = function (v) { v = Math.min(99, v); return (v < 10 ? '0' : '') + v; };
      var tick = function () {
        var now = Date.now() + off, left = Math.max(0, Math.floor((en - now) / 1000)), q2 = Math.max(0, Math.min(1, (now - st) / (en - st))), kk = Math.min(23, Math.floor(q2 * 24));
        /* 13.12.2026: more than a day to go (e.g. accruals from 15.01) — days : hours : minutes, with a small «дн · ч · мин» note (the hours used to stop at 99) */
        var dm = left >= 86400, str = dm ? two(Math.floor(left / 86400)) + two(Math.floor(left % 86400 / 3600)) + two(Math.floor(left % 3600 / 60)) : two(Math.floor(left / 3600)) + two(Math.floor(left % 3600 / 60)) + two(left % 60);
        if (dm !== fl.classList.contains('phx-days')) { fl.classList.toggle('phx-days', dm); fl.setAttribute('data-u', RU ? 'дн · ч · мин' : 'd · h · min'); }
        /* 13.12.2026: accruals paused for days (old plans until 15.01.2027) — instead of the slow cycle bar: «начисления с 15.01.2027» */
        var far = left > 345600; if (far !== seg.classList.contains('phx-far')) { var pa = seg.querySelector('.phx-at'); if (far) { pa.__t = pa.textContent; var mf = /\d\d\.\d\d\.\d{4}/.exec(pa.textContent); pa.textContent = (RU ? 'начисления с ' : 'accruals from ') + (mf ? mf[0] : ''); } else if (pa.__t) pa.textContent = pa.__t; seg.classList.toggle('phx-far', far); }
        for (var i = 0; i < 6; i++) if (ds[i].textContent !== str[i]) { ds[i].textContent = str[i]; ds[i].classList.remove('fx'); void ds[i].offsetWidth; ds[i].classList.add('fx'); }
        pcE.textContent = Math.floor(q2 * 100) + '%';
        if (kk !== lk) { lk = kk; [].forEach.call(segs, function (e, i) { e.className = i < kk ? 'on' : (i === kk ? 'cur' : ''); }); }
        /* last 5 minutes before the accrual: the panel flickers green */
        var soon = left > 0 && left <= 300; if (soon !== box.classList.contains('phx-soon')) box.classList.toggle('phx-soon', soon);
        /* last hour before the accrual: the panel turns green */
        var hr = left > 0 && left <= 3600; if (hr !== box.classList.contains('phx-hr')) box.classList.toggle('phx-hr', hr);
        /* countdown over: take the next deposit in line (fresh timers from «Мои активы»), retry every 20 s until it is there */
        if (!left && !busy && Date.now() - tried > 20000) { tried = Date.now(); busy = true; nextUp(); }
      };
      var busy = false, tried = 0;
      var nextUp = function () {
        fetch('/deposits/', { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (t) {
          var d = new DOMParser().parseFromString(t, 'text/html'), best = null;
          [].forEach.call(d.querySelectorAll('#assets-active .assetsCard'), function (c) {
            var ti = c.querySelector('.timer'); if (!ti) return;
            var e = Date.parse(ti.getAttribute('data-end') || ''), n = Date.parse(ti.getAttribute('data-now') || ''), s0 = Date.parse(ti.getAttribute('data-start') || '');
            if (isNaN(e) || isNaN(n) || e <= n + 1000) return;
            if (!best || e < best.e) best = { e: e, n: n, s: (s0 > 0 && s0 < e) ? s0 : e - 864e5, c: c };
          });
          busy = false; if (!best) return;
          en = best.e; st = best.s; off = best.n - Date.now(); lk = -1;
          try { var a2 = new Date(en - off).toLocaleString('ru-RU', { timeZone: 'Europe/London', day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }).replace(',', ' ·'); seg.querySelector('.phx-at').textContent = T.at + ' ' + a2 + ' ' + T.berlin; seg.classList.remove('phx-far'); } catch (e2) {}
          var dp = box.querySelector('.phx-dpn'), nm = best.c.querySelector('.planHead .name'), am = best.c.querySelector('.depositBtn .value');
          if (dp) { dp.querySelector('b').textContent = nm ? nm.textContent.trim() : ''; dp.querySelector('span').textContent = am ? ' · ' + am.textContent.trim() : ''; dp.classList.remove('phx-dpnew'); void dp.offsetWidth; dp.classList.add('phx-dpnew'); }
          tick();
        }).catch(function () { busy = false; });
      };
      var sb = document.createElement('div'); sb.className = 'phx-soonb'; sb.textContent = RU ? 'Скоро начисление' : 'Accrual soon'; box.appendChild(sb);
      tick(); setInterval(tick, 1000);
    })();
    /* team orbit: up to 96 dots on three rings; with a big team each dot stands for several partners, and the share of lit (orange) dots = the share of active partners */
    (function () {
      var sv = cE('.orbit svg'), CAP = 96, per = pt > CAP ? Math.ceil(pt / CAP) : 1, tot = Math.max(0, Math.min(CAP, Math.ceil(pt / per)));
      var act = pt ? Math.min(tot, Math.round(tot * pa / pt)) : 0, big = tot > 60;
      var R = big ? [[Math.min(tot, 40), 73, 120], [Math.min(Math.max(tot - 40, 0), 32), 62, 126], [Math.max(tot - 72, 0), 51, 132]] : [[Math.min(tot, 34), 70, 120], [Math.max(tot - 34, 0), 56, 128]];
      var h = R.map(function (x) { return x[0] ? '<circle class="tr" cx="80" cy="80" r="' + x[1] + '"/>' : ''; }).join('') + '<g class="rg">', k = 0, ons = {};
      for (var j0 = 0; j0 < act; j0++) ons[Math.floor(j0 * tot / act)] = 1; /* active partners spread evenly around the orbit */
      var r0 = big ? 3.4 : 4.6, r1 = big ? 2 : 2.6;
      R.forEach(function (x) { for (var i = 0; i < x[0]; i++, k++) { var an = (x[2] + i * 360 / x[0]) * Math.PI / 180, on = !!ons[k]; h += '<circle class="' + (on ? 'on' : '') + '" cx="' + (80 + x[1] * Math.cos(an)).toFixed(1) + '" cy="' + (80 + x[1] * Math.sin(an)).toFixed(1) + '" r="' + (on ? r0 : r1) + '"/>'; } });
      sv.innerHTML = h + '</g>';
    })();
    var iv2 = inc.map(function (s) { return parseFloat(String(s).replace(/[^\d.]/g, '')) || 0; }), mx = Math.max.apply(null, iv2.concat([0]));
    [].forEach.call(w.querySelectorAll('.inc .tl .phx-ib i'), function (e, i) { grow(e, mx ? Math.max(3, iv2[i] / mx * 100) : 0); });
    /* referral link card: title, Copy text, QR button (same one as on «Моя команда») */
    (function () {
      var li = q('.linkInfo'); if (!li) return;
      if (!li.querySelector('.phx-lt')) { var t = document.createElement('div'); t.className = 'phx-lt'; t.innerHTML = SV(I.lnk) + '<b>' + T.link + '</b>'; li.insertBefore(t, li.querySelector('.formItem') || li.firstChild); }
      var cb = li.querySelector('.copyBtn'); if (cb && !cb.querySelector('.phx-cp')) cb.insertAdjacentHTML('beforeend', '<span class="phx-cp">' + T.copy + '</span>');
      if (li.querySelector('.qrItem')) return;
      var mount = function (html) {
        var bx = document.createElement('div'); bx.innerHTML = html; var qi = bx.firstElementChild; if (!qi || !qi.querySelector('.qrBtn')) return;
        li.appendChild(qi); li.classList.add('phx-hasqr');
        var btn = qi.querySelector('.qrBtn'), tip = qi.querySelector('.qrTooltip'), cl = tip && tip.querySelector('.closeBtn');
        if (!tip) return;
        /* inside the QR window: the referral link on top, a clear caption under the code */
        var rin = li.querySelector('input, .inputText'), ru = rin ? (rin.value || rin.textContent || '').trim() : '', qim = tip.querySelector('.qrImage');
        if (ru && !tip.querySelector('.phx-qrl')) { var ql = document.createElement('div'); ql.className = 'phx-qrl'; ql.textContent = ru.replace(/^https?:\/\//, ''); tip.insertBefore(ql, tip.firstChild); }
        if (qim && !tip.querySelector('.phx-qrcap')) { var qc = document.createElement('div'); qc.className = 'phx-qrcap'; qc.innerHTML = '<b>' + (RU ? 'QR-код вашей реферальной ссылки' : 'QR code of your referral link') + '</b><span>' + (RU ? 'Наведите камеру телефона — откроется регистрация в вашу команду' : 'Point a phone camera at it — sign-up into your team opens') + '</span>'; tip.insertBefore(qc, qim.nextSibling); }
        btn.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); tip.classList.toggle('active'); });
        if (cl) cl.addEventListener('click', function (e) { e.preventDefault(); tip.classList.remove('active'); });
        document.addEventListener('click', function (e) { if (tip.classList.contains('active') && !qi.contains(e.target)) tip.classList.remove('active'); });
      };
      var K = 'phxQr', c = null; try { c = sessionStorage.getItem(K); } catch (e) {}
      if (c) { mount(c); return; }
      fetch('/partner/', { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (h) {
        var qi = new DOMParser().parseFromString(h, 'text/html').querySelector('.linkInfo .qrItem'); if (!qi) return;
        var html = qi.outerHTML; try { sessionStorage.setItem(K, html); } catch (e) {} mount(html);
      }).catch(function () {});
    })();
    /* coin row in the income card + glowing line on the big price chart */
    var tc = document.getElementById('tradingChart');
    var NM = { BTC: 'Bitcoin', ETH: 'Ethereum', LTC: 'Litecoin', TRX: 'Tron', DASH: 'Dash', BNB: 'BNB' };
    var coin = function () {
      var it = q('.chartInfo .choices__list--single .choices__item'), ic = it && it.querySelector('img'), code = tx(it) || 'BTC';
      var pr = tx(q('.chartInfo .tradingInfo .sum')), ch = q('.chartInfo .tradingInfo .progress'), dn = ch && ch.classList.contains('down');
      var im = cE('.coin img'); if (ic && im.getAttribute('src') !== ic.getAttribute('src')) im.setAttribute('src', ic.getAttribute('src'));
      cE('.coin .nm b').textContent = code; cE('.coin .nm span').textContent = NM[code] || '';
      cE('.coin .pr').textContent = pr ? '$' + pr.replace(/\$/g, '').replace(/^(\d+)/, function (m) { return m.replace(/\B(?=(\d{3})+(?!\d))/g, ','); }) : '';
      var ce = cE('.coin .chg'); ce.textContent = (dn ? '↘ ' : '↗ ') + tx(ch); ce.className = 'chg ' + (dn ? 'd' : 'u');
      var hs = tc ? [].map.call(tc.querySelectorAll('.column .inner'), function (e) { return parseFloat(e.style.height) || 0; }) : [];
      var path = cE('.coin svg path');
      if (hs.length > 1) {
        var lo = Math.min.apply(null, hs), hi = Math.max.apply(null, hs), sp = hi - lo || 1;
        path.setAttribute('d', hs.map(function (v, i) { return (i ? 'L' : 'M') + (i / (hs.length - 1) * 160).toFixed(1) + ' ' + (36 - (v - lo) / sp * 32).toFixed(1); }).join(' '));
      }
      path.setAttribute('class', dn ? 'd' : 'u');
      if (typeof liveApply === 'function') liveApply();
    };
    var liveApply;
    coin();
    /* two more coins under BTC (ETH, BNB): live price, 24 h change and a 2-day line (CoinGecko) */
    (function () {
      var c0 = cE('.coin'); if (!c0 || w.querySelector('.coin.x')) return;
      var L = [['ethereum', 'ETH', 'Ethereum'], ['binancecoin', 'BNB', 'BNB Chain']], rows = {}, after = c0;
      /* coin pictures from the page itself (right-column currency cards) — CoinGecko images are only a fallback */
      var loc = {}; [].forEach.call(document.querySelectorAll('.balanceCard'), function (bc) { var im = bc.querySelector('.payIcon img'), nm = (((bc.querySelector('.inner > .cabValue') || bc.querySelector('.cabValue') || {}).textContent) || '').trim().toUpperCase().split(/\s+/)[0]; if (im && nm && !loc[nm]) loc[nm] = (im.getAttribute('src') || '').replace('/_ps/', '/_psc/'); });
      L.forEach(function (x) { var r = c0.cloneNode(true); r.classList.add('x'); var ri = r.querySelector('img'); ri.removeAttribute('src'); if (loc[x[1]]) ri.src = loc[x[1]]; ri.addEventListener('error', function () { ri.style.visibility = 'hidden'; }); r.querySelector('.nm b').textContent = x[1]; r.querySelector('.nm span').textContent = x[2];
        r.querySelector('.pr').textContent = '…'; r.querySelector('.chg').textContent = ''; r.querySelector('svg path').setAttribute('d', ''); after.parentNode.insertBefore(r, after.nextSibling); after = r; rows[x[0]] = r; });
      var load = function () {
        fetch('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=' + L.map(function (x) { return x[0]; }).join(',') + '&sparkline=true&price_change_percentage=24h').then(function (r) { return r.json(); }).then(function (a) {
          (a || []).forEach(function (m) { var r = rows[m.id]; if (!r) return;
            if (m.image && !r.querySelector('img').getAttribute('src')) r.querySelector('img').src = m.image;
            r.querySelector('.pr').textContent = '$' + Number(m.current_price).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
            var pc = +m.price_change_percentage_24h || 0, dn = pc < 0, ce = r.querySelector('.chg'); ce.textContent = (dn ? '↘ ' : '↗ +') + pc.toFixed(2) + '%'; ce.className = 'chg ' + (dn ? 'd' : 'u');
            var hs = ((m.sparkline_in_7d || {}).price || []).slice(-48).filter(function (v, i) { return i % 2 === 0; }), ph = r.querySelector('svg path');
            if (hs.length > 1) { var lo = Math.min.apply(null, hs), hi = Math.max.apply(null, hs), sp = hi - lo || 1;
              ph.setAttribute('d', hs.map(function (v, i) { return (i ? 'L' : 'M') + (i / (hs.length - 1) * 160).toFixed(1) + ' ' + (36 - (v - lo) / sp * 32).toFixed(1); }).join(' ')); }
            ph.setAttribute('class', dn ? 'd' : 'u');
          });
        }).catch(function () {});
      };
      load(); setInterval(function () { if (!w.querySelector('.inc.phx-nxon')) load(); }, 180000);
    })();
    /* live mode: price + 24 h change of every coin row every 3 s (Binance public market data); the line keeps the last ~2 h and its last point moves live; paused while the tab is hidden */
    (function () {
      if (!cE('.coin')) return;
      var LV = {}, buf = {}, API = 'https://data-api.binance.vision/api/v3/';
      var rows = function () { return [].slice.call(w.querySelectorAll('.coin')); };
      var sym = function (r) { var c = (((r.querySelector('.nm b') || {}).textContent) || '').trim().toUpperCase(); return /^[A-Z]{2,6}$/.test(c) && !/^USD/.test(c) ? c + 'USDT' : ''; };
      var fmt = function (v) { return '$' + v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: v < 10 ? 4 : 2 }); };
      liveApply = function () {
        rows().forEach(function (r) {
          var s = sym(r), m = LV[s]; if (!m) return;
          var pe = r.querySelector('.pr'), nv = fmt(m.p); if (pe.textContent !== nv) { pe.textContent = nv; pe.classList.remove('lu', 'ld'); void pe.offsetWidth; pe.classList.add(m.dir < 0 ? 'ld' : 'lu'); }
          var dn = m.c < 0, ce = r.querySelector('.chg'); ce.textContent = (dn ? '↘ ' : '↗ +') + m.c.toFixed(2) + '%'; ce.className = 'chg ' + (dn ? 'd' : 'u');
          /* candles: body open→close, wick high→low; green up, red down */
          var b = buf[s], sv = r.querySelector('svg');
          if (b && b.length > 1 && sv) {
            var lo = Math.min.apply(null, b.map(function (x) { return x.l; })), hi = Math.max.apply(null, b.map(function (x) { return x.h; })), sp = hi - lo || 1, n = b.length, cw = 160 / n;
            var Y = function (v) { return (38 - (v - lo) / sp * 36).toFixed(2); }, out = '';
            b.forEach(function (x, i) { var cx = (i + .5) * cw, up = x.c >= x.o, y1 = +Y(Math.max(x.o, x.c)), y2 = +Y(Math.min(x.o, x.c));
              out += '<line class="wk ' + (up ? 'u' : 'd') + '" x1="' + cx.toFixed(2) + '" x2="' + cx.toFixed(2) + '" y1="' + Y(x.h) + '" y2="' + Y(x.l) + '"/><rect class="' + (up ? 'u' : 'd') + '" x="' + (cx - cw * .32).toFixed(2) + '" width="' + (cw * .64).toFixed(2) + '" y="' + y1.toFixed(2) + '" height="' + Math.max(.6, y2 - y1).toFixed(2) + '"/>'; });
            var gg = sv.querySelector('g.cd'); if (!gg) { gg = document.createElementNS('http://www.w3.org/2000/svg', 'g'); gg.setAttribute('class', 'cd'); sv.appendChild(gg); }
            gg.innerHTML = out; sv.classList.add('phx-cdl');
            /* point at / tap a candle: its time (London) and open / high / low / close */
            sv.__b = b; if (!sv.__tip) { sv.__tip = 1;
              var tip = document.createElement('div'); tip.className = 'phx-ctip'; r.appendChild(tip);
              var f2 = function (v) { return v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: v < 10 ? 4 : 2 }); };
              var show = function (cx) {
                var bb = sv.__b, rc = sv.getBoundingClientRect(); if (!bb || !rc.width) return;
                var i = Math.max(0, Math.min(bb.length - 1, Math.floor((cx - rc.left) / rc.width * bb.length))), x = bb[i], ch = x.o ? (x.c - x.o) / x.o * 100 : 0, tm = '';
                try { tm = new Date(x.t).toLocaleTimeString('en-GB', { timeZone: 'Europe/London', hour: '2-digit', minute: '2-digit' }); } catch (e) {}
                tip.innerHTML = '<b>' + tm + ' London</b><span>O ' + f2(x.o) + ' · H ' + f2(x.h) + '</span><span>L ' + f2(x.l) + ' · C ' + f2(x.c) + '</span><i class="' + (ch >= 0 ? 'u' : 'd') + '">' + (ch >= 0 ? '+' : '') + ch.toFixed(2) + '%</i>';
                var rr = r.getBoundingClientRect(), z = rr.width / (r.offsetWidth || rr.width) || 1, left = (cx - rr.left) / z;
                tip.style.left = Math.max(8, Math.min(r.offsetWidth - 200, left - 95)) + 'px'; tip.classList.add('on');
              };
              sv.addEventListener('mousemove', function (e) { show(e.clientX); });
              sv.addEventListener('mouseleave', function () { tip.classList.remove('on'); });
              sv.addEventListener('touchstart', function (e) { if (e.touches[0]) show(e.touches[0].clientX); }, { passive: true });
              sv.addEventListener('touchmove', function (e) { if (e.touches[0]) show(e.touches[0].clientX); }, { passive: true });
              sv.addEventListener('touchend', function () { setTimeout(function () { tip.classList.remove('on'); }, 1800); });
            }
          }
        });
      };
      var seed = function (s) {
        if (buf[s] || seed[s]) return; seed[s] = 1;
        fetch(API + 'klines?symbol=' + s + '&interval=1m&limit=60').then(function (r) { return r.json(); }).then(function (k) {
          if (!Array.isArray(k) || !k.length) return; buf[s] = k.map(function (x) { return { t: +x[0], o: +x[1], h: +x[2], l: +x[3], c: +x[4] }; }); liveApply();
        }).catch(function () {});
      };
      var tick = function () {
        if (document.hidden || w.querySelector('.inc.phx-nxon')) return;
        var ss = rows().map(sym).filter(function (x, i, a) { return x && a.indexOf(x) === i; }); if (!ss.length) return;
        ss.forEach(seed);
        fetch(API + 'ticker/24hr?symbols=' + encodeURIComponent(JSON.stringify(ss))).then(function (r) { return r.json(); }).then(function (a) {
          if (!Array.isArray(a)) return;
          a.forEach(function (t) {
            var p = +t.lastPrice; if (!p) return; var o = LV[t.symbol];
            LV[t.symbol] = { p: p, c: +t.priceChangePercent || 0, dir: o ? (p > o.p ? 1 : p < o.p ? -1 : o.dir) : 1 };
            var b = buf[t.symbol], lc = b && b[b.length - 1];
            if (lc) { if (Date.now() >= lc.t + 60000) { b.push({ t: lc.t + 60000, o: lc.c, h: Math.max(lc.c, p), l: Math.min(lc.c, p), c: p }); if (b.length > 60) b.shift(); } else { lc.c = p; if (p > lc.h) lc.h = p; if (p < lc.l) lc.l = p; } }
          });
          liveApply();
        }).catch(function () {});
      };
      tick(); setInterval(tick, 1000);
    })();
    if (tc) {
      var NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg'), path = document.createElementNS(NS, 'path'), dot = document.createElementNS(NS, 'circle');
      svg.setAttribute('class', 'phx-tl'); dot.setAttribute('r', '4'); svg.appendChild(path); svg.appendChild(dot);
      var last = '';
      var line = function () {
        if (!svg.parentNode) tc.appendChild(svg);
        var R = tc.getBoundingClientRect(); if (!R.width || !R.height) return;
        var pts = [].map.call(tc.querySelectorAll('.column'), function (col) {
          var cb = col.getBoundingClientRect(), ib = (col.firstElementChild || col).getBoundingClientRect();
          return [Math.round((cb.left - R.left + cb.width / 2) * 10) / 10, Math.round((ib.top - R.top) * 10) / 10];
        });
        if (pts.length < 2) return;
        var dd = 'M' + pts[0].join(' ');
        for (var i = 1; i < pts.length - 1; i++) dd += ' Q' + pts[i].join(' ') + ' ' + ((pts[i][0] + pts[i + 1][0]) / 2).toFixed(1) + ' ' + ((pts[i][1] + pts[i + 1][1]) / 2).toFixed(1);
        dd += ' L' + pts[pts.length - 1].join(' ');
        var key = R.width + 'x' + R.height + dd; if (key === last) return; last = key;
        svg.setAttribute('viewBox', '0 0 ' + R.width + ' ' + R.height); path.setAttribute('d', dd);
        dot.setAttribute('cx', pts[pts.length - 1][0]); dot.setAttribute('cy', pts[pts.length - 1][1]);
      };
      var tmr = 0, later = function () { clearTimeout(tmr); tmr = setTimeout(function () { line(); coin(); }, 120); };
      line(); setTimeout(later, 700); setTimeout(later, 1600);
      window.addEventListener('resize', later);
      var tiE = q('.chartInfo .tradingHead');
      if (window.MutationObserver) {
        var mo = new MutationObserver(function (m) { for (var i = 0; i < m.length; i++) { if (!svg.contains(m[i].target) && m[i].target !== svg) { later(); return; } } });
        mo.observe(tc, { childList: true, subtree: true, attributes: true, attributeFilter: ['style', 'class'] });
        if (tiE) mo.observe(tiE, { childList: true, subtree: true, characterData: true });
      }
    }
  })();

  /* ---------- «Инвестировать»: every next plan a step more orange, the last one red-orange ---------- */
  (function () {
    var panes = ['#plans-medium', '#plans-pulse', '#plans-pulsepro', '#plans-pro', '#phx-ny'].map(function (s) { return document.querySelector(s); }).filter(Boolean); if (!panes.length) return;
    var hsl = function (h, s, l) { return 'hsl(' + h.toFixed(1) + ' ' + s + '% ' + l.toFixed(1) + '%)'; };
    var paint = function () {
      panes.forEach(function (p) {
        var L = [].slice.call(p.querySelectorAll('.tarifCard'));
        if (!L.length) L = [].filter.call(p.querySelectorAll('.swiper-slide'), function (s) { return s.querySelector('form'); });
        var n = L.length;
        L.forEach(function (el, i) { var t = n > 1 ? i / (n - 1) : 0, h = (30 - 20 * t).toFixed(1), q = (152 - 14 * t).toFixed(1); el.classList.add('phx-pc'); el.style.setProperty('--pa', hsl(33 - 21 * t, 100, 66 - 6 * t)); el.style.setProperty('--pb', hsl(30 - 20 * t, 100, 55 - 7 * t)); el.style.setProperty('--oa', hsl(33 - 21 * t, 100, 66 - 6 * t)); el.style.setProperty('--ob', hsl(30 - 20 * t, 100, 55 - 7 * t)); el.style.setProperty('--pbg', 'hsl(' + h + ' 100% 50% / ' + (0.1 + 0.3 * t).toFixed(3) + ')'); el.style.setProperty('--pbd', 'hsl(' + h + ' 100% 55% / ' + (0.3 + 0.45 * t).toFixed(3) + ')');
          /* the form + calculation panels on the right go green, light -> deep (the plan itself stays orange) */
          el.style.setProperty('--ga', hsl(150 - 10 * t, 72, 62 - 8 * t)); el.style.setProperty('--gb', hsl(152 - 14 * t, 78, 42 - 8 * t)); el.style.setProperty('--gbg', 'hsl(' + q + ' 80% 40% / ' + (0.12 + 0.3 * t).toFixed(3) + ')'); el.style.setProperty('--gbd', 'hsl(' + q + ' 75% 48% / ' + (0.3 + 0.45 * t).toFixed(3) + ')'); });
      });
    };
    /* each plan in the colours of its own picture (the eye set): hue, saturation */
    var PK = { nova: [178, 85], helix: [24, 95], quantum: [272, 80], titan: [26, 95], genesis: [128, 75], elysium: [36, 55], prometheus: [22, 100], supreme: [358, 85], solaris: [36, 100], firebird: [18, 100], wildfire: [8, 95], alfa: [155, 80], alpha: [155, 80], enigma: [290, 75], pulsar: [228, 85], prime: [26, 95], triumph: [42, 90], titanus: [6, 85], vacuum: [205, 85], skyline: [28, 95], immortal: [14, 95], radiance: [40, 95], aurora: [285, 80], eternity: [75, 75], 'skyline vip': [42, 92] };
    var tint = function () {
      panes.forEach(function (p) {
        if (p.id === 'plans-medium') return;
        [].forEach.call(p.querySelectorAll('.phx-pc'), function (el) {
          var nm = el.querySelector('.planHead .name'), k = ((nm && nm.textContent) || '').trim().toLowerCase(), c = PK[k]; if (!c) return;
          var h = c[0], sa = c[1], v = function (l, a) { return 'hsl(' + h + ' ' + sa + '% ' + l + '%' + (a != null ? ' / ' + a : '') + ')'; };
          el.classList.add('phx-pk'); el.style.setProperty('--ph', h); el.style.setProperty('--ps', sa + '%');
          el.style.setProperty('--pa', v(68)); el.style.setProperty('--pb', v(54)); el.style.setProperty('--oa', v(68)); el.style.setProperty('--ob', v(52));
          el.style.setProperty('--ga', v(70)); el.style.setProperty('--gb', v(50));
          el.style.setProperty('--pbg', v(50, .16)); el.style.setProperty('--pbd', v(56, .45)); el.style.setProperty('--gbg', v(45, .2)); el.style.setProperty('--gbd', v(55, .5));
        });
      });
    };
    paint(); tint(); setTimeout(function () { paint(); tint(); }, 900);
    /* Medium plans stacked one under another, like Pulse+ and Pulse Pro (no side slider) */
    var mw = document.querySelector('#plans-medium .tabsPlanSlider');
    if (mw) { try { if (mw.swiper) mw.swiper.destroy(true, true); } catch (e) {} mw.classList.add('phx-vl'); }
  })();
  /* ---------- «Мои активы»: each deposit as a big plan card + a «Данные депозита» panel ---------- */
  (function () {
    var tabs = document.querySelector('.cabContent .assetsTabs'); if (!tabs || !tabs.querySelector('.assetsCard')) return;
    document.documentElement.classList.add('phx-dep');
    var T = RU ? { data: 'Данные депозита', on: 'Активен', off: 'Завершён', act: 'Активных', sum: 'В работе', exp: 'Ожидается', more: 'Подробнее', less: 'Свернуть', dl: 'Скачать урок', cyc: 'цикла', at: 'начисление', ber: 'Лондон', inD: 'через', dd: 'дн.', wr: 'Депозит закроется через', nw2: 'Открыть новый', newD: '+ Открыть новый депозит', ern: 'Заработок с депозитов', avg: 'в среднем', day: 'день', sl: 'Сортировка', so: [['def', 'По порядку'], ['end', 'Скоро закончатся'], ['next', 'Ближайшее начисление'], ['amt', 'Крупные сначала']] }
      : { data: 'Deposit details', on: 'Active', off: 'Closed', act: 'Active', sum: 'Invested', exp: 'Expected', more: 'Read more', less: 'Collapse', dl: 'Download lesson', cyc: 'of cycle', at: 'accrual', ber: 'London', inD: 'in', dd: 'd', wr: 'Deposit closes in', nw2: 'Open a new one', newD: '+ Open a new deposit', ern: 'Deposit earnings', avg: 'avg', day: 'day', sl: 'Sort', so: [['def', 'Default'], ['end', 'Ending soon'], ['next', 'Next accrual'], ['amt', 'Largest first']] };
    var IDX = 0, pd = function (v) { var m = /^(\d{1,2})\.(\d{1,2})\.(\d{4})(?:\s+(\d{1,2}):(\d{2}))?/.exec(v || ''); return m ? new Date(+m[3], +m[2] - 1, +m[1], +(m[4] || 0), +(m[5] || 0)).getTime() : 0; };
    /* next-accrual timers as flip digits + 24-segment cycle bar, same as on «Мой офис» */
    var TK = [], two = function (v) { return (v < 10 ? '0' : '') + v; };
    var tickAll = function () { TK.forEach(function (k) {
      var now = Date.now() + k.off, left = Math.max(0, Math.floor((k.en - now) / 1000)), q2 = Math.max(0, Math.min(1, (now - k.st) / (k.en - k.st))), kk = Math.min(23, Math.floor(q2 * 24));
      var str = two(Math.min(99, Math.floor(left / 86400))) + two(Math.floor(left % 86400 / 3600)) + two(Math.floor(left % 3600 / 60)) + two(left % 60);
      for (var i = 0; i < 8; i++) if (k.ds[i].textContent !== str[i]) { k.ds[i].textContent = str[i]; k.ds[i].classList.remove('fx'); void k.ds[i].offsetWidth; k.ds[i].classList.add('fx'); }
      k.pc.textContent = Math.floor(q2 * 100) + '%';
      if (kk !== k.lk) { k.lk = kk; [].forEach.call(k.segs, function (e, i) { e.className = i < kk ? 'on' : (i === kk ? 'cur' : ''); }); }
    }); };
    var IC = {
      w: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M19 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-3"/><path d="M21 9h-6a3 3 0 0 0 0 6h6z"/></svg>',
      c: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>',
      d: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>',
      b: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19V6a2 2 0 0 1 2-2h12v13H6a2 2 0 0 0-2 2zm0 0a2 2 0 0 0 2 2h12"/></svg>'
    };
    var tx = function (el) { return el ? el.textContent.replace(/\s+/g, ' ').trim() : ''; };
    var cap = function (s) { return s.replace(/:\s*$/, ''); };
    var amt = function (v) { var m = v.split(' '), cur = m.length > 1 ? m.pop() : ''; return '<b>' + esc(m.join(' ')) + (cur ? '<small>' + esc(cur) + '</small>' : '') + '</b>'; };
    var dtm = function (v) { var m = v.split(' '); return '<b>' + esc(m[0] || '—') + (m[1] ? '<em>' + esc(m[1]) + '</em>' : '') + '</b>'; };
    var num = function (v) { return parseFloat(String(v).replace(/[^0-9.]/g, '')) || 0; };
    var tot = { n: 0, dep: 0, exp: 0, cur: '' };
    var build = function (c, active) {
      if (c.classList.contains('phx-acd')) return;
      var img = c.querySelector('.cardHead img'), its = c.querySelectorAll('.charsList .planCharItem'), hi = c.querySelectorAll('.headInfo .planCharItem');
      var it = function (el) { return el ? { c: cap(tx(el.querySelector('.caption'))), v: tx(el.querySelector('.value')) } : { c: '', v: '' }; };
      var term = it(hi[0]), dep = it(hi[1]), op = it(its[0]), cl = it(its[1]), got = it(its[2]), will = it(its[3]);
      var ai = [].filter.call(its, function (x) { return x.querySelector('.num'); })[0];
      var done = ai ? parseInt(tx(ai.querySelector('.accent')), 10) || 0 : 0, all = ai ? parseInt(tx(ai.querySelector('.num')), 10) || 0 : 0, pc = all ? Math.round(done / all * 100) : 0;
      var tm = c.querySelector('.cardTimer'), timer = tm && tm.querySelector('.timer'), dl = c.querySelector('.btnContainer a[href]');
      if (active) { tot.n++; tot.dep += num(dep.v); tot.exp += num(will.v); tot.cur = tot.cur || (dep.v.split(' ').pop() || ''); }
      var b = document.createElement('div'); b.className = 'phx-ac' + (active ? '' : ' off');
      b.innerHTML = '<div class="acL"><div class="bg"></div><div class="tp"><span class="cnt"></span><div class="nm"><b></b><span></span></div><span class="st"></span></div><div class="bt"><span></span>' + amt(dep.v) + '</div></div>' +
        '<div class="acR"><div class="rh"><b></b>' + IC.w + '</div>' +
        (term.v ? '<div class="tr">' + IC.c + '<span></span><b></b></div>' : '') +
        '<div class="dts"><div><span></span>' + dtm(op.v) + '</div><div><span></span>' + dtm(cl.v) + '</div></div>' +
        '<div class="two"><div class="bx"><span></span>' + amt(got.v) + '</div><div class="bx hi"><span></span>' + amt(will.v) + '</div></div>' +
        (timer ? '<div class="tmb"><span></span></div>' : '') +
        (all ? '<div class="pr"><div class="pl"><span></span><b>' + done + ' / ' + all + ' · ' + pc + '%</b></div><div class="bar"><i></i></div></div>' : '') +
        '<div class="ft"></div></div>';
      var q = function (s) { return b.querySelector(s); };
      /* special plans (not in the public plan list, e.g. «Elysium Leader») have no picture on the site: a locked golden eye and a «Спец-план» tag */
      var spc = function () {
        q('.bg').style.backgroundImage = 'url("https://vpozhar556-star.github.io/phoinexes-widget/phx-special.webp")';
        b.classList.add('phx-sp', 'phx-pk'); b.style.setProperty('--ph', 40); b.style.setProperty('--ps', '92%');
        if (!q('.phx-spt')) { var tg = document.createElement('i'); tg.className = 'phx-spt'; tg.innerHTML = '<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>' + (RU ? 'Спец-план' : 'Special plan'); q('.nm').appendChild(tg); }
      };
      if (img) { q('.bg').style.backgroundImage = 'url("' + img.src + '")'; var tst = new Image(); tst.onerror = spc; tst.src = img.src; } else spc();
      q('.cnt').textContent = tx(c.querySelector('.planHead .count'));
      q('.nm b').textContent = tx(c.querySelector('.planHead .name'));
      q('.nm span').textContent = tx(c.querySelector('.planHead .profit')).replace(/^\(|\)$/g, '');
      q('.st').textContent = active ? T.on : T.off;
      q('.bt span').textContent = dep.c;
      q('.rh b').textContent = T.data;
      if (term.v) { q('.tr span').textContent = term.c; q('.tr b').textContent = term.v; }
      var ds = b.querySelectorAll('.dts span'); ds[0].textContent = op.c; ds[1].textContent = cl.c;
      var bs = b.querySelectorAll('.two span'); bs[0].textContent = got.c; bs[1].textContent = will.c;
      if (timer) { q('.tmb span').textContent = cap(tx(tm.querySelector('.caption'))); q('.tmb').appendChild(timer);
        var t0 = Date.parse(timer.getAttribute('data-start') || ''), t1 = Date.parse(timer.getAttribute('data-end') || ''), toff = Date.parse(timer.getAttribute('data-now') || '') - Date.now();
        if (active && t0 && t1 && t1 > t0 && !isNaN(toff)) {
          var dg = '', sg = '', at = ''; for (var z = 0; z < 8; z++) dg += (z && z % 2 === 0 ? '<i>:</i>' : '') + '<span>0</span>'; for (var z2 = 0; z2 < 24; z2++) sg += '<i></i>';
          try { at = new Date(t1 - toff).toLocaleString('ru-RU', { timeZone: 'Europe/London', day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }).replace(',', ' ·'); } catch (e) {}
          var fw = document.createElement('div'); fw.className = 'phx-flp';
          fw.innerHTML = '<div class="flip">' + dg + '</div><div class="phx-seg"><div class="s">' + sg + '</div><div class="c"><span><b></b> ' + esc(T.cyc) + '</span><span>' + esc(T.at + ' ' + at + ' ' + T.ber) + '</span></div></div>';
          q('.tmb').classList.add('fl'); q('.tmb').appendChild(fw);
          TK.push({ st: t0, en: t1, off: toff, ds: fw.querySelectorAll('.flip span'), segs: fw.querySelectorAll('.s i'), pc: fw.querySelector('.c b'), lk: -1 });
        }
      }
      if (all) { q('.pl span').textContent = ai ? cap(tx(ai.querySelector('.caption'))) : ''; var bar = q('.bar i'); requestAnimationFrame(function () { requestAnimationFrame(function () { bar.style.width = pc + '%'; }); }); }
      if (dl && /^(nova|helix|quantum|titan|genesis|elysium)$/i.test(tx(c.querySelector('.planHead .name')).trim())) { var a = document.createElement('a'); a.className = 'phx-dl'; a.href = dl.getAttribute('href'); a.innerHTML = IC.b + '<span></span>' + IC.d; a.querySelector('span').textContent = tx(dl) || T.dl; q('.ft').appendChild(a);  phxDlCheck(dl.getAttribute('href')); }
      /* data for sorting + «через N дн.» next to the closing date (≤ 7 days = highlighted) */
      var ce = pd(cl.v), dLeft = ce ? Math.ceil((ce - Date.now()) / 864e5) : null;
      c.setAttribute('data-phx-idx', IDX++); c.setAttribute('data-phx-end', ce || 9e15); c.setAttribute('data-phx-amt', num(dep.v)); c.setAttribute('data-phx-next', (timer && Date.parse(timer.getAttribute('data-end') || '')) || 9e15);
      if (active && dLeft !== null && dLeft >= 0) { var lf = document.createElement('small'); lf.className = 'lf' + (dLeft <= 7 ? ' soon' : ''); lf.textContent = T.inD + ' ' + dLeft + ' ' + T.dd; var dd2 = b.querySelectorAll('.dts > div')[1]; if (dd2) dd2.appendChild(lf); if (dLeft <= 7) { b.classList.add('soon'); var wn = document.createElement('div'); wn.className = 'warn'; wn.innerHTML = '<span></span><a href="/invest/"></a>'; wn.querySelector('span').textContent = '⚠ ' + T.wr + ' ' + dLeft + ' ' + T.dd; wn.querySelector('a').textContent = T.nw2 + ' →'; var ar = b.querySelector('.acR'); ar.insertBefore(wn, ar.firstChild); } }
      c.classList.add('phx-acd'); c.insertBefore(b, c.firstChild);
    };
    [].forEach.call(tabs.querySelectorAll('.tabContent'), function (p) { var on = /active$/.test(p.id) && !/not-active/.test(p.id); [].forEach.call(p.querySelectorAll('.assetsCard'), function (c) { build(c, on); }); });
    if (TK.length) { tickAll(); setInterval(tickAll, 1000); }
    /* page head: title + summary on the left, tabs as a segmented switch on the right */
    var ul = tabs.querySelector('.tabsList');
    var hd = document.createElement('div'); hd.className = 'phx-dh';
    hd.innerHTML = '<div class="l"><div class="sm"></div></div>';
    var r = function (v) { return (Math.round(v * 100) / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };
    if (tot.n) hd.querySelector('.sm').innerHTML = '<span>' + esc(T.act) + ' <b>' + tot.n + '</b></span><span>' + esc(T.sum) + ' <b>' + r(tot.dep) + ' ' + esc(tot.cur) + '</b></span><span class="o">' + esc(T.exp) + ' <b>+' + r(tot.exp) + ' ' + esc(tot.cur) + '</b></span>';
    var nb = document.createElement('a'); nb.className = 'phx-new'; nb.href = '/invest/'; nb.textContent = T.newD; hd.querySelector('.l').appendChild(nb);
    tabs.insertBefore(hd, tabs.firstChild); if (ul) { var tw = document.createElement('div'); tw.className = 'phx-tw'; tabs.insertBefore(tw, hd.nextSibling); tw.appendChild(ul); [].forEach.call(ul.querySelectorAll('a'), function (a2, i) { var pn = null; try { pn = tabs.querySelector(a2.getAttribute('href')); } catch (e) {} var cn = document.createElement('em'); cn.textContent = pn ? pn.querySelectorAll('.assetsCard').length : 0; a2.appendChild(cn); a2.classList.add(i === 0 ? 'k-on' : 'k-off'); }); }
    /* sorting: default / ending soon / next accrual / largest first (remembered) */
    var srt = document.createElement('div'); srt.className = 'phx-srt'; srt.innerHTML = '<span class="lb"></span><div class="grp"></div>'; srt.querySelector('.lb').textContent = T.sl;
    var sortBy = function (k) {
      [].forEach.call(tabs.querySelectorAll('.assetsList'), function (l) {
        var f = function (x, n) { return parseFloat(x.getAttribute('data-phx-' + n)) || 0; };
        [].slice.call(l.children).filter(function (x) { return x.classList.contains('assetsCard'); }).sort(function (a, b2) { return k === 'end' ? f(a, 'end') - f(b2, 'end') : k === 'next' ? f(a, 'next') - f(b2, 'next') : k === 'amt' ? f(b2, 'amt') - f(a, 'amt') : f(a, 'idx') - f(b2, 'idx'); }).forEach(function (x) { l.appendChild(x); });
      });
      [].forEach.call(srt.querySelectorAll('button'), function (x) { x.classList.toggle('on', x.getAttribute('data-k') === k); });
      try { localStorage.setItem('phxDepSort', k); } catch (e) {}
    };
    T.so.forEach(function (o) { var bt = document.createElement('button'); bt.type = 'button'; bt.setAttribute('data-k', o[0]); bt.textContent = o[1]; bt.addEventListener('click', function () { sortBy(o[0]); }); srt.querySelector('.grp').appendChild(bt); });
    var tw2 = tabs.querySelector('.phx-tw'); if (tw2) { tw2.parentNode.insertBefore(srt, tw2); srt.insertBefore(tw2, srt.firstChild); } else hd.querySelector('.l').appendChild(srt);
    /* «Открыть новый депозит» sits in the free space of the tabs bar; the summary chips row above is removed */
    if (tw2) { srt.insertBefore(nb, tw2.nextSibling); nb.classList.add('in'); hd.classList.add('phx-nol'); }
    /* deposit earnings by day across the free width of the header; range 7 / 30 / 90 days, dates under the bars */
    var ern = document.createElement('div'); ern.className = 'ern';
    ern.innerHTML = '<div class="eh"><span class="t"></span><div class="rg"></div><b></b></div><div class="eb"></div><div class="ex"></div><div class="ea"></div>';
    hd.insertBefore(ern, hd.querySelector('.l').nextSibling);
    (function () {
      var MAXD = 90, nw = new Date(), d0 = new Date(nw.getFullYear(), nw.getMonth(), nw.getDate() - MAXD + 1), by = {}, CK = 'phxDepEarn90', rng = 30;
      try { rng = +localStorage.getItem('phxDepRng') || 30; } catch (e) {}
      ern.querySelector('.t').textContent = T.ern;
      [7, 30, 90].forEach(function (n) { var b2 = document.createElement('button'); b2.type = 'button'; b2.textContent = n + ' ' + T.dd; b2.setAttribute('data-n', n); b2.addEventListener('click', function () { rng = n; try { localStorage.setItem('phxDepRng', n); } catch (e) {} draw(); }); ern.querySelector('.rg').appendChild(b2); });
      var draw = function () {
        var eb = ern.querySelector('.eb'), ex = ern.querySelector('.ex'), mx = 0, sum = 0, vals = [], s0 = new Date(nw.getFullYear(), nw.getMonth(), nw.getDate() - rng + 1);
        for (var i = 0; i < rng; i++) { var d = new Date(s0.getFullYear(), s0.getMonth(), s0.getDate() + i), v = by[key(d)] || 0; vals.push([d, v]); sum += v; if (v > mx) mx = v; }
        [].forEach.call(ern.querySelectorAll('.rg button'), function (b2) { b2.classList.toggle('on', +b2.getAttribute('data-n') === rng); });
        ern.querySelector('.eh b').textContent = '+' + money(sum);
        var nd = vals.filter(function (x) { return x[1] > 0; }).length;
        ern.querySelector('.ea').textContent = nd ? T.avg + ' ' + money(sum / nd) + ' / ' + T.day : '';
        eb.classList.toggle('dense', rng > 45);
        /* bars are built once per range and then only resized (smooth), so loading more pages does not make the chart jump */
        var hOf = function (x) { return (x[1] ? Math.max(8, x[1] / mx * 100) : 4).toFixed(1) + '%'; }, bars = eb.children;
        if (bars.length === vals.length && eb.getAttribute('data-r') === String(rng)) {
          vals.forEach(function (x, i) { var b = bars[i]; b.title = lbl(x[0]) + ' · ' + money(x[1]); b.className = x[1] && x[1] === mx ? 'hi' : ''; b.firstChild.style.height = hOf(x); });
        } else {
          eb.setAttribute('data-r', rng); eb.classList.remove('ld');
          eb.innerHTML = vals.map(function (x) { return '<i title="' + lbl(x[0]) + ' · ' + money(x[1]) + '"' + (x[1] && x[1] === mx ? ' class="hi"' : '') + '><s style="height:' + hOf(x) + '"></s></i>'; }).join('');
          setTimeout(function () { eb.classList.add('ld'); }, 1000);
        }
        var step = Math.max(1, Math.ceil(rng / 8));
        ex.className = 'ex' + (rng > 45 ? ' dense' : '');
        ex.innerHTML = vals.map(function (x, i) { return '<span>' + ((i % step === 0 && rng - 1 - i >= step / 2) || i === rng - 1 ? '<em>' + lbl(x[0]) + '</em>' : '') + '</span>'; }).join('');
      };
      try { var cc = JSON.parse(sessionStorage.getItem(CK) || 'null'); if (cc && cc.t > Date.now() - 6e5) { by = cc.by; draw(); return; } } catch (e) {}
      draw();
      var one = function (p) {
        return fetch('/transactions/?Filter%5Bfrom%5D=&Filter%5Bto%5D=&Filter%5Btype%5D=DEPOSIT_ACCRUAL&Filter%5Bstatus%5D=COMPLETED&page=' + p, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (h) {
          var dd = new DOMParser().parseFromString(h, 'text/html'), old = false, n = 0, last = p;
          [].forEach.call(dd.querySelectorAll('.pagination a'), function (a) { var x = +(new URL(a.href, location.origin).searchParams.get('page') || 1); if (x > last) last = x; });
          [].forEach.call(dd.querySelectorAll('.historyTable .accordItem'), function (it) {
            var v = [].map.call(it.querySelectorAll('.accordTitle .item .cabValue'), function (x) { return x.textContent.replace(/\s+/g, ' ').trim(); });
            var m = /^(\d{1,2})\.(\d{1,2})\.(\d{4})/.exec(v[2] || ''), a = (v[3] || '').split(' '); if (!m) return; n++;
            var dt = new Date(+m[3], +m[2] - 1, +m[1]); if (dt < d0) { old = true; return; }
            if (!/^(USDT|USD)$/i.test(a[a.length - 1] || '')) return;
            by[key(dt)] = (by[key(dt)] || 0) + (parseFloat(a[0].replace(/,/g, '')) || 0);
          });
          return { last: last, old: old, n: n };
        });
      };
      /* pages load 6 at a time until they reach 90 days back */
      var nextP = 2, lastP = 1, stop = false;
      var run = function () {
        if (stop || nextP > Math.min(lastP, 150)) return Promise.resolve();
        var b3 = []; while (b3.length < 6 && nextP <= Math.min(lastP, 150)) b3.push(nextP++);
        return Promise.all(b3.map(function (p) { return one(p).then(function (x) { if (x.last > lastP) lastP = x.last; if (x.old || !x.n) stop = true; }).catch(function () { stop = true; }); })).then(function () { draw(); return run(); });
      };
      one(1).then(function (x) { lastP = x.last; if (x.old || !x.n) stop = true; draw(); return run(); }).catch(function () {}).then(function () { try { sessionStorage.setItem(CK, JSON.stringify({ t: Date.now(), by: by })); } catch (e) {} draw(); });
    })();
    var k0 = 'def'; try { k0 = localStorage.getItem('phxDepSort') || 'def'; } catch (e) {} sortBy(k0);
    /* intro text: title stays, the rest folds away */
    var intro = tabs.querySelector('.tabsIntroText');
    if (intro) {
      intro.classList.add('phx-int'); tabs.appendChild(intro);
      var tg = document.createElement('button'); tg.type = 'button'; tg.className = 'phx-tg'; tg.textContent = T.more + ' ▾';
      tg.addEventListener('click', function () { var o = intro.classList.toggle('open'); tg.textContent = (o ? T.less + ' ▴' : T.more + ' ▾'); });
      intro.appendChild(tg);
    }
  })();
  /* ---------- glass fills (invest tabs, partner tiles) drawn as bar columns like the charts, not water ---------- */
  (function () {
    var put = function () {
      [].forEach.call(document.querySelectorAll('.phx-liq, .phx-glass .gl'), function (el) {
        if (el.querySelector('.phx-bars') || !el.offsetWidth || (el.classList.contains('gl') && location.pathname.indexOf('/partner/') === 0)) return;
        var n = Math.max(12, Math.round(el.offsetWidth / 18)), hs = [], mx = 0, h = '';
        for (var i = 0; i < n; i++) { var v = 58 + Math.round(42 * Math.abs(Math.sin(i * 1.7 + 0.5) * Math.cos(i * 0.45))); hs.push(v); if (v > mx) mx = v; }
        hs.forEach(function (v, i) { h += '<i' + (v === mx ? ' class="hi"' : '') + ' style="height:' + v + '%;animation-delay:-' + (i * 0.41).toFixed(2) + 's"></i>'; mx = v === mx ? 1e9 : mx; });
        var w = document.createElement('div'); w.className = 'phx-bars'; w.innerHTML = h; el.appendChild(w);
      });
    };
    put(); var tries = 0, iv = setInterval(function () { put(); if (++tries > 30) clearInterval(iv); }, 800);
  })();

  /* ---------- «Партнерская программа»: rank ladder, progress cards, levels as a bar chart ---------- */
  (function () {
    var tabs = document.querySelector('.cabContent .programTabs'); if (!tabs) return;
    document.documentElement.classList.add('phx-pi');
    var T = RU ? { me: 'Ваш ранг', left: 'Осталось', done: 'Выполнено', lv: 'Уровни дохода', lvS: 'процент с депозитов партнёров на каждом уровне', lockT: function (n) { return 'Ещё ' + n + ' ур. закрыто — открываются на следующих рангах'; } }
      : { me: 'Your rank', left: 'Left', done: 'Done', lv: 'Income levels', lvS: 'percent from partners’ deposits on each level', lockT: function (n) { return n + ' more levels locked — they open on the next ranks'; } };
    var num = function (s) { return parseFloat(String(s || '').replace(/[^0-9.]/g, '')) || 0; };
    var links = [].slice.call(tabs.querySelectorAll('.tabsList a')), cur = -1;
    links.forEach(function (a, i) { if (cur < 0 && a.classList.contains('active')) cur = i; });
    links.forEach(function (a, i) {
      var pane = null; try { pane = tabs.querySelector(a.getAttribute('href')); } catch (e) {}
      var img = pane && pane.querySelector('.rankIcon img'), li = a.parentNode;
      li.classList.add('phx-st'); if (i < cur) li.classList.add('done'); if (i === cur) li.classList.add('me');
      if (img && !a.querySelector('.ri')) { var im = document.createElement('img'); im.className = 'ri'; im.src = img.src; im.alt = ''; a.insertBefore(im, a.firstChild); }
      if (i === cur && !a.querySelector('em')) { var bd = document.createElement('em'); bd.textContent = T.me; a.appendChild(bd); }
    });
    var ul = tabs.querySelector('.tabsList'); if (ul) ul.style.setProperty('--prog', (cur < 1 ? 0 : cur / Math.max(1, links.length - 1) * 100).toFixed(1) + '%');
    [].forEach.call(tabs.querySelectorAll('.tabContent'), function (pane) {
      [].forEach.call(pane.querySelectorAll('.rankPlate'), function (pl) {
        if (pl.querySelector('.phx-pf')) return;
        var v = num((pl.querySelector('.turnoverInfo .value') || {}).textContent), n = num((pl.querySelector('.conditionInfo .infoItem .value') || {}).textContent), pc = n ? Math.min(100, v / n * 100) : 100;
        var f = document.createElement('div'); f.className = 'phx-pf' + (pc >= 100 ? ' ok' : '');
        f.innerHTML = '<b>' + (Math.round(pc * 10) / 10) + '%</b><span></span>';
        f.querySelector('span').textContent = pc >= 100 ? '✓ ' + T.done : T.left + ' $' + Math.round(n - v).toLocaleString('en-US');
        pl.appendChild(f);
      });
      var ll = pane.querySelector('.levelList'); if (!ll || pane.querySelector('.phx-lv')) return;
      var open = [], locked = 0;
      [].forEach.call(ll.querySelectorAll('.levelCard'), function (c) { var p = c.querySelector('.percent'); if (p) open.push({ l: ((c.querySelector('.level') || {}).textContent || '').replace(/\s+/g, ' ').trim(), p: p.textContent.trim() }); else locked++; });
      if (!open.length) return;
      var mx = Math.max.apply(null, open.map(function (o) { return num(o.p); }).concat([0.0001]));
      var w = document.createElement('div'); w.className = 'phx-lv';
      /* many levels (higher ranks): show the percent only where it changes and every 5th level number, so labels never overlap */
      var many = open.length > 14, nO = open.length;
      w.innerHTML = '<div class="lh"><b></b><span></span></div><div class="lc' + (many ? ' many' : '') + '">' + open.map(function (o, i) { var h = Math.max(6, num(o.p) / mx * 100), sp = !many || i === 0 || o.p !== open[i - 1].p, sl = !many || i === 0 || (i + 1) % 5 === 0 || i === nO - 1; return '<div class="col' + (i === 0 ? ' hi' : '') + '" title="' + esc(o.l + ' · ' + o.p) + '"><b' + (sp ? '' : ' class="hd"') + '>' + esc(o.p) + '</b><i><s style="height:' + h.toFixed(1) + '%;animation-delay:' + (Math.min(i, 20) * 0.04).toFixed(2) + 's"></s></i><span' + (sl ? '' : ' class="hd"') + '>' + esc(many ? o.l.replace(/[^0-9]/g, '') : o.l) + '</span></div>'; }).join('') + '</div>' +
        (locked ? '<div class="lk"><span class="ic icon-lock"></span><span class="tx"></span></div>' : '');
      w.querySelector('.lh b').textContent = T.lv; w.querySelector('.lh span').textContent = T.lvS;
      if (locked) w.querySelector('.lk .tx').textContent = T.lockT(locked);
      /* many levels: the percents go to a legend under the chart — «Ур. 9–30 · 1%» — instead of a crowded row on top; pointing at a chip lights its bars */
      if (many) {
        var runs = []; open.forEach(function (o, i) { var r = runs[runs.length - 1]; if (r && r.p === o.p) r.b = i; else runs.push({ a: i, b: i, p: o.p }); });
        var lg = document.createElement('div'), cols = w.querySelectorAll('.lc .col'), lc = w.querySelector('.lc'); lg.className = 'lgd';
        runs.forEach(function (r, k) {
          var c = document.createElement('span'); c.className = 'lgc' + (k === 0 ? ' hi' : '');
          c.innerHTML = '<em></em><b></b>'; c.querySelector('em').textContent = (RU ? 'Ур. ' : 'Lvl ') + (r.a + 1) + (r.b > r.a ? '–' + (r.b + 1) : '');
          c.querySelector('b').textContent = r.p;
          var on = function (v) { lc.classList.toggle('dim', v); for (var j = r.a; j <= r.b; j++) cols[j].classList.toggle('sel', v); c.classList.toggle('on', v); };
          c.addEventListener('mouseenter', function () { on(true); }); c.addEventListener('mouseleave', function () { on(false); });
          c.addEventListener('click', function () { var v = !c.classList.contains('on'); [].forEach.call(lg.querySelectorAll('.lgc.on'), function (x) { x.dispatchEvent(new Event('mouseleave')); }); on(v); });
          lg.appendChild(c);
        });
        lc.parentNode.insertBefore(lg, lc.nextSibling); w.classList.add('phx-lvm');
      }
      ll.parentNode.insertBefore(w, ll.nextSibling); ll.classList.add('phx-hid');
    });
  })();

  /* ---------- «История»: colored operation icons, signed amounts, status pills, day headers, quick type chips ---------- */
  (function () {
    var tb = document.querySelector('.cabContent .historyTable'); if (!tb || location.pathname.indexOf('/transactions') !== 0) return;
    document.documentElement.classList.add('phx-tx');
    var K = [
      /* only our two colours: green for money coming in, orange for referral / bonus / money going out */
      ['close', /закрыт|clos/i, '↺', '#6ee7b7', 1], ['add', /пополн|top.?up|add.?fund|refill/i, '↓', '#34d399', 1], ['wd', /вывод|withdraw/i, '↑', '#34d399', 1],
      ['acc', /начисл|accru/i, '+', '#22c55e', 1], ['ref', /реферал|referr/i, '★', '#fd6a1f', 1], ['bon', /бонус|bonus/i, '✦', '#ffb020', 1],
      ['crs', /курс|course/i, '▣', '#ff9a5c', -1], ['dep', /депозит|deposit/i, '◆', '#fd4b03', -1]
    ];
    var ST = [[/заверш|complet/i, 'ok'], [/ожида|pend/i, 'wait'], [/процесс|process/i, 'proc'], [/отмен|cancel/i, 'no']];
    var lastD = '', DH = null, TOT = { n: 0, inn: 0, out: 0, k: {} };
    [].forEach.call(tb.querySelectorAll('.accordItem'), function (it) {
      if (it.classList.contains('phx-ti')) return;
      var line = it.querySelector('.operationLine'); if (!line) return;
      var cls = ['id', 'op', 'dt', 'sum', 'fee', 'st'];
      [].forEach.call(line.children, function (x, i) { if (cls[i]) x.classList.add('it-' + cls[i]); });
      var op = (line.querySelector('.it-op .cabValue') || {}).textContent || '', k = K.filter(function (q) { return q[1].test(op); })[0] || ['oth', null, '•', '#a9a9b3', 0];
      it.classList.add('phx-ti', 'k-' + k[0]); it.style.setProperty('--kc', k[3]);
      var ic = document.createElement('span'); ic.className = 'phx-ic'; ic.textContent = k[2]; line.insertBefore(ic, line.firstChild);
      var sm = line.querySelector('.it-sum .sum'); if (sm) sm.setAttribute('data-s', k[4] > 0 ? '+' : (k[4] < 0 ? '−' : ''));
      var st = line.querySelector('.it-st .status'), stt = st ? st.textContent : '', sk = ST.filter(function (q) { return q[0].test(stt); })[0];
      if (st && sk) st.classList.add('s-' + sk[1]);
      var fee = line.querySelector('.it-fee .sum'); if (fee && !(parseFloat(fee.textContent) > 0)) line.querySelector('.it-fee').classList.add('zero');
      var d = ((line.querySelector('.it-dt .cabValue') || {}).textContent || '').trim().split(' ')[0];
      if (d && d !== lastD) {
        lastD = d; var h = document.createElement('div'); h.className = 'phx-dday';
        var m = /^(\d{1,2})\.(\d{1,2})\.(\d{4})/.exec(d);
        h.textContent = m ? new Date(+m[3], +m[2] - 1, +m[1]).toLocaleDateString(phxLoc(), { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) : d;
        it.parentNode.insertBefore(h, it); DH = { el: h, inn: 0, out: 0, n: 0 }; h._phx = DH;
      }
      /* running totals for the day header and the summary strip (stablecoin amounts, cancelled rows skipped) */
      var amt = sm ? parseFloat(sm.textContent.replace(/[^0-9.]/g, '')) || 0 : 0, cu = ((sm && sm.querySelector('.postfix')) || {}).textContent || '';
      TOT.n++; if (DH) DH.n++;
      if (amt && /USD/i.test(cu) && !(sk && sk[1] === 'no') && k[4]) {
        if (k[4] > 0) { TOT.inn += amt; TOT.k[k[0]] = (TOT.k[k[0]] || 0) + amt; if (DH) DH.inn += amt; } else { TOT.out += amt; if (DH) DH.out += amt; }
      }
    });
    var f2 = function (v) { return v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };
    [].forEach.call(tb.querySelectorAll('.phx-dday'), function (h) {
      var a = h._phx; if (!a || h.querySelector('.ds')) return;
      var t = h.textContent; h.textContent = ''; var sp = document.createElement('span'); sp.textContent = t; h.appendChild(sp);
      var ds = document.createElement('span'); ds.className = 'ds';
      ds.innerHTML = (a.inn ? '<em class="p">+' + f2(a.inn) + ' <small>USDT</small></em>' : '') + (a.out ? '<em class="m">−' + f2(a.out) + ' <small>USDT</small></em>' : '') + '<i>' + a.n + '</i>';
      h.appendChild(ds);
    });
    /* summary strip for the transactions on this page */
    if (TOT.n && !document.querySelector('.phx-tsum')) {
      var TL = RU ? { n: 'Операций на странице', inn: 'Всего получено', out: 'Вложено', acc: 'Начисления', ref: 'Реферальные', bon: 'Бонусы', add: 'Пополнения', close: 'Возвраты депозитов', wd: 'Выводы', crs: 'Курсы', dep: 'Депозиты' } : { n: 'Transactions on page', inn: 'Total received', out: 'Invested', acc: 'Accruals', ref: 'Referral', bon: 'Bonuses', add: 'Top-ups', close: 'Deposits returned', wd: 'Withdrawals', crs: 'Courses', dep: 'Deposits' };
      var top = Object.keys(TOT.k).sort(function (a, b) { return TOT.k[b] - TOT.k[a]; }).slice(0, 2);
      var cell = function (cl, lb, v, c) { return '<div class="' + cl + '"' + (c ? ' style="--kc:' + c + '"' : '') + '><span>' + esc(lb) + '</span><b>' + v + '</b></div>'; };
      var html = cell('c0', TL.n, String(TOT.n)) + cell('c1', TL.inn, '+' + f2(TOT.inn) + ' <small>USDT</small>');
      top.forEach(function (kk) { var q = K.filter(function (x) { return x[0] === kk; })[0]; html += cell('ck', TL[kk] || kk, f2(TOT.k[kk]) + ' <small>USDT</small>', q ? q[3] : ''); });
      if (TOT.out && top.length < 2) html += cell('co', TL.out, '−' + f2(TOT.out) + ' <small>USDT</small>');
      var sb = document.createElement('div'); sb.className = 'phx-tsum'; sb.innerHTML = html;
      var anc = document.querySelector('.phx-tch') || document.querySelector('.cabContent .filterPanel');
      var hp = tb.closest('.historyPanel') || tb; hp.parentNode.insertBefore(sb, hp);
    }
    /* quick type chips: the same page with only the operation type changed */
    var fp = document.querySelector('.cabContent .filterPanel'), sel = document.querySelector('select[name="Filter[type]"]');
    if (sel && fp && !document.querySelector('.phx-tch')) {
      var curT = new URL(location.href).searchParams.get('Filter[type]') || sel.value || '0';
      var bar = document.createElement('div'); bar.className = 'phx-tch';
      [].forEach.call(sel.options, function (o) {
        /* the server needs every filter field (from / to / type / status), so the link carries the whole form */
        var a = document.createElement('a'), fm = sel.closest('form'), fd = fm ? new URLSearchParams(new FormData(fm)) : new URLSearchParams(); fd.set('Filter[type]', o.value); ['Filter[from]', 'Filter[to]', 'Filter[status]'].forEach(function (k) { if (!fd.has(k)) fd.set(k, k === 'Filter[status]' ? '0' : ''); }); fd.delete('page');
        /* the form pre-fills today's date: a chip searches all dates unless the user picked dates himself */
        var uq = new URLSearchParams(location.search); ['Filter[from]', 'Filter[to]'].forEach(function (k) { fd.set(k, uq.get(k) || ''); });
        a.href = ((fm && fm.getAttribute('action')) || location.pathname) + '?' + fd.toString(); a.textContent = o.textContent.trim();
        var kk = K.filter(function (q) { return q[1].test(o.textContent); })[0]; if (kk) a.style.setProperty('--kc', kk[3]);
        if (String(o.value) === String(curT)) a.className = 'on'; bar.appendChild(a);
      });
      fp.parentNode.insertBefore(bar, fp.nextSibling);
    }
  })();

  /* ---------- currency pickers (withdraw, top-up, invest): currencies that have funds come first ---------- */
  (function () {
    var num = function (el) { var v = parseFloat(String(el ? el.textContent : '').replace(/[^0-9.\-]/g, '')); return isFinite(v) ? v : 0; };
    /* two groups: stablecoins ($) first, then crypto; inside each, coins with funds first (stablecoins by amount), empty ones last and dimmed */
    var GH = RU ? ['Стейблкоины · $', 'Криптовалюты'] : ['Stablecoins · $', 'Crypto'];
    var group = function (l, items, amt, name, dim) {
      var hs = l.querySelectorAll(':scope > .phx-cgh');
      if (hs.length !== 2) { [].forEach.call(hs, function (h) { h.remove(); }); GH.forEach(function (t, i) { var h = document.createElement('div'); h.className = 'phx-cgh'; h.textContent = t; h.style.order = i ? '100' : '0'; l.appendChild(h); }); }
      var st = [];
      items.forEach(function (c, i) {
        var a = amt(c), isS = /USD[TC]/i.test(name(c)); c.classList.toggle('phx-zero', dim && !(a > 0));
        if (isS) { if (a > 0) st.push([c, a]); else c.style.order = /USDT/i.test(name(c)) && /BEP-?20/i.test(name(c)) ? '59' : '60'; } else c.style.order = a > 0 ? String(101 + i) : String(160 + i);
      });
      st.sort(function (x, y) { return y[1] - x[1]; }).forEach(function (x, i) { x[0].style.order = String(1 + i); });
    };
    var run = function () {
      [].forEach.call(document.querySelectorAll('.currenciesList'), function (l) {
        var it = [].filter.call(l.children, function (c) { return c.classList.contains('currencyBtn'); }); if (!it.length) return;
        group(l, it, function (c) { return num(c.querySelector('.sum')); }, function (c) { return ((c.querySelector('.currencyLabel') || c).textContent || ''); }, it.some(function (c) { return c.querySelector('.sum'); }));
      });
      [].forEach.call(document.querySelectorAll('.phx-cur'), function (g) {
        var it = [].filter.call(g.children, function (b) { return b.hasAttribute('data-v'); }); if (!it.length) return;
        [].forEach.call(g.children, function (b) { if (b.classList.contains('phx-ctg')) b.style.order = '999'; });
        group(g, it, function (b) { return num(b.querySelector('i')); }, function (b) { return ((b.querySelector('b') || {}).textContent || ''); }, true);
      });
    };
    run(); setTimeout(run, 900); setTimeout(run, 2600);
  })();
  /* ---------- rank icons: the PHOINEXES crystal set (phx-ranks.json) instead of the stock rank-N.svg, on every page ---------- */
  (function () {
    var sel = 'img[src*="/img/rank-"]', RK = null;
    var swap = function (r) { r = r || RK; if (!r) return; [].forEach.call(document.querySelectorAll(sel), function (im) { var m = /rank-(\d)\.svg/.exec(im.getAttribute('src') || ''); if (m && r[+m[1] - 1]) { im.src = r[+m[1] - 1]; im.classList.add('phx-rk'); } }); };
    /* the next-rank card is drawn later (after its fetch) and calls this again */
    window.__phxRkSwap = function () { swap(); };
    var c = null; try { c = JSON.parse(localStorage.getItem('phxRk1') || 'null'); } catch (e) {}
    if (c && c.r) { RK = c.r; swap(); setTimeout(swap, 600); return; }
    if (!document.querySelector(sel) && !document.querySelector('.cabRightContent .balanceHead')) return;
    fetch('https://vpozhar556-star.github.io/phoinexes-widget/phx-ranks.json').then(function (r) { return r.json(); }).then(function (j) {
      try { localStorage.setItem('phxRk1', JSON.stringify(j)); } catch (e) {}
      RK = j.r; swap(); setTimeout(swap, 600);
    }).catch(function () {});
  })();

  /* ---------- right sidebar: each currency card tinted green by how much is on it (USD value, log scale); empty = grey ---------- */
  (function () {
    var cards = [].slice.call(document.querySelectorAll('.balanceList .balanceCard')); if (!cards.length) return;
    var kOf = function (src) { var m = /\/([A-Za-z0-9_]+)\.svg/.exec(src || ''); if (!m) return ''; var p = m[1].toUpperCase().split('_'); return (p[0] === 'USDT' || p[0] === 'USDC') && p[1] ? p[0] + '_' + p[1] : p[0]; };
    var CG = { BTC: 'bitcoin', ETH: 'ethereum', TRX: 'tron', LTC: 'litecoin', XRP: 'ripple', BNB: 'binancecoin', DASH: 'dash', SOL: 'solana', TON: 'the-open-network', DOGE: 'dogecoin' };
    var paint = function (bal, px) {
      cards.forEach(function (c) {
        var im = c.querySelector('.payIcon img'), k = kOf(im ? im.getAttribute('src') : ''), a = bal[k] || 0, base = k.split('_')[0];
        var usd = /^(USDT|USDC)$/.test(base) ? a : a * (px[base] || 0);
        var t = usd > 0 ? Math.min(1, Math.log(usd + 1) / Math.log(10001)) : (a > 0 ? 0.08 : 0);
        c.classList.toggle('phx-bz', !(a > 0)); c.classList.toggle('phx-bg', a > 0);
        c.style.setProperty('--gt', (0.07 + 0.43 * t).toFixed(3));
        c.title = a > 0 ? (RU ? 'На балансе: ' : 'On balance: ') + a + ' ' + base + (usd ? ' · ' + money(usd) : '') : '';
        var zs = a > 0 && ![].some.call(c.querySelectorAll('.cabLabel + .cabValue'), function (x) { return parseFloat((x.textContent || '').replace(/,/g, '')) > 0; });
        c.classList.toggle('phx-bd', zs); if (zs) c.classList.remove('phx-bg');
        c._phxS = a > 0 ? (zs ? 1e6 : 1e12) + usd : 0;
      });
      /* cards with funds go to the top, biggest first; empty ones keep the site's order */
      var par = cards[0].parentNode; if (cards.some(function (c) { return c.parentNode !== par; })) return;
      cards.slice().sort(function (x, y) { return (y._phxS - x._phxS) || (x._phxI - y._phxI); }).forEach(function (c) { par.appendChild(c); });
    };
    cards.forEach(function (c, i) { c._phxI = i; });
    var go = function (bal) {
      var px = {}; try { var pc = JSON.parse(sessionStorage.getItem('phxPx') || 'null'); if (pc && pc.t > Date.now() - 6e5) px = pc.px; } catch (e) {}
      paint(bal, px);
      if (!Object.keys(bal).some(function (k) { var b = k.split('_')[0]; return bal[k] > 0 && CG[b] && !px[b]; })) return;
      fetch('https://api.coingecko.com/api/v3/simple/price?ids=' + Object.keys(CG).map(function (k) { return CG[k]; }).join(',') + '&vs_currencies=usd').then(function (r) { return r.json(); }).then(function (j) {
        Object.keys(CG).forEach(function (k) { if (j[CG[k]]) px[k] = j[CG[k]].usd; });
        try { sessionStorage.setItem('phxPx', JSON.stringify({ t: Date.now(), px: px })); } catch (e) {}
        paint(bal, px);
      }).catch(function () {});
    };
    try { var cc = JSON.parse(sessionStorage.getItem('phxBalCur') || 'null'); if (cc && cc.t > Date.now() - 3e5) { go(cc.bal); return; } } catch (e) {}
    fetch('/invest/', { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (h) {
      var d = new DOMParser().parseFromString(h, 'text/html'), sel = d.querySelector('.paymentSelect select'), bal = {};
      if (sel) [].forEach.call(sel.options, function (o) { var ic = ''; try { ic = JSON.parse(o.getAttribute('data-custom-properties') || '{}').icon || ''; } catch (e) {} var k = kOf(ic); if (k) bal[k] = parseFloat(String(o.getAttribute('data-sum') || '0').replace(/,/g, '')) || 0; });
      try { sessionStorage.setItem('phxBalCur', JSON.stringify({ t: Date.now(), bal: bal })); } catch (e) {}
      go(bal);
    }).catch(function () {});
  })();

  /* ---------- shared loader: the user's own REFERRAL transactions (date, amount, partner, level) ---------- */
  var refLoad = (function () {
    var P = null;
    return function () {
      if (P) return P;
      P = new Promise(function (res, rej) {
        var CK = 'phxRefTx3', cached = null;
        try { cached = JSON.parse(sessionStorage.getItem(CK) || 'null'); } catch (e) {}
        if (cached && cached.t > Date.now() - 10 * 60e3) return res(cached.rows);
        var rows = [], base = { 'Filter[from]': '', 'Filter[to]': '', 'Filter[type]': 'REFERRAL', 'Filter[status]': 'COMPLETED' };
        var qs = function (o) { return Object.keys(o).map(function (k) { return encodeURIComponent(k) + '=' + encodeURIComponent(o[k]); }).join('&'); };
        var val = function (it, re) { var x = [].filter.call(it.querySelectorAll('.accordContent .item'), function (x) { return re.test((x.querySelector('.cabLabel') || {}).textContent || ''); })[0]; return x ? ((x.querySelector('.cabValue span') || {}).textContent || '').trim() : ''; };
        /* all pages: page 1 tells how many there are, the rest load 6 at a time (the pager may show only a window, so keep extending) */
        var one = function (p) {
          var o = {}; for (var k in base) o[k] = base[k]; o.page = p;
          return fetch('/transactions/?' + qs(o), { credentials: 'same-origin' }).then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (h) {
            var d = new DOMParser().parseFromString(h, 'text/html'), out = [], last = p;
            [].forEach.call(d.querySelectorAll('.pagination a'), function (a) { var n = +(new URL(a.href, location.origin).searchParams.get('page') || 1); if (n > last) last = n; });
            [].forEach.call(d.querySelectorAll('.historyTable .accordItem'), function (it) {
              var v = [].map.call(it.querySelectorAll('.accordTitle .item .cabValue'), function (x) { return x.textContent.replace(/\s+/g, ' ').trim(); });
              out.push({ id: v[0] || '', date: v[2] || '', amt: v[3] || '', user: val(it, /user|пользов/i), lvl: parseInt(val(it, /level|уров/i), 10) || 0 });
            });
            return { last: last, rows: out };
          });
        };
        var got = {}, maxP = 1, asked = 1;
        var more = function () {
          var b = []; while (asked < Math.min(maxP, 400) && b.length < 6) b.push(++asked);
          if (!b.length) return Promise.resolve();
          return Promise.all(b.map(function (p) { return one(p).then(function (x) { got[p] = x.rows; if (x.rows.length && x.last > maxP) maxP = x.last; }).catch(function () {}); })).then(more);
        };
        one(1).then(function (x) { got[1] = x.rows; maxP = x.last; return more(); }).then(function () {
          Object.keys(got).map(Number).sort(function (a, b) { return a - b; }).forEach(function (k) { rows.push.apply(rows, got[k]); });
          try { sessionStorage.setItem(CK, JSON.stringify({ t: Date.now(), rows: rows })); } catch (e) {}
          res(rows);
        }).catch(rej);
      });
      return P;
    };
  })();

  /* ---------- «История»: open a Referral row → more about that partner (deposit, turnover, sponsor, everything they brought you) ---------- */
  (function () {
    var tb = document.querySelector('.cabContent .historyTable'); if (!tb || location.pathname.indexOf('/transactions') !== 0) return;
    var T = RU ? { h: 'О партнёре', dep: 'Депозит партнёра', tov: 'Оборот его структуры', reg: 'Зарегистрирован', up: 'Спонсор', st: 'Статус', tot: 'Всего принёс вам', n: 'Начислений', avg: 'Средняя выплата', fl: 'Первое → последнее', f1: 'Первое начисление', l1: 'Последнее начисление', one: 'Начисление', go: 'Найти в структуре →', load: 'Загрузка…', none: 'Нет данных по партнёру' }
      : { h: 'About this partner', dep: 'Partner deposit', tov: 'Their structure turnover', reg: 'Registered', up: 'Sponsor', st: 'Status', tot: 'Brought you in total', n: 'Payouts', avg: 'Average payout', fl: 'First → last', f1: 'First payout', l1: 'Last payout', one: 'Payout', go: 'Find in structure →', load: 'Loading…', none: 'No data for this partner' };
    var st = document.createElement('style'); st.textContent =
      '.phx-rx{grid-column:1/-1;width:100%;margin-top:12px;padding:14px;border-radius:14px;background:linear-gradient(135deg,rgba(253,75,3,.08),rgba(255,255,255,.02));border:1px solid rgba(253,75,3,.25);box-sizing:border-box}' +
      '.phx-rx .rh{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px}.phx-rx .rh b{color:#fff;font-size:14px;letter-spacing:.3px}.phx-rx .rh a{font:600 12px Arial,sans-serif;color:#ff8a4c!important;text-decoration:none}' +
      '.phx-rx .rg{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}.phx-rx .rg div{padding:9px 12px;border-radius:12px;background:rgba(0,0,0,.25);border:1px solid rgba(255,255,255,.06);min-width:0}' +
      '.phx-rx .rg span{display:block;font:11px Arial,sans-serif;color:#8f8f9a}.phx-rx .rg b{display:block;margin-top:3px;color:#fff;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.phx-rx .rg .g b{color:#34d399}.phx-rx .rg .o b{color:#ff8a4c}' +
      '.phx-rx .rm{font:12px Arial,sans-serif;color:#8f8f9a}';
    document.head.appendChild(st);
    var partLoad = (function () { var Pp = null; return function () { if (Pp) return Pp; Pp = new Promise(function (res) {
      var CK = 'phxPart1'; try { var c = JSON.parse(sessionStorage.getItem(CK) || 'null'); if (c && c.t > Date.now() - 10 * 60e3) return res(c.m); } catch (e) {}
      fetch('/partner/', { credentials: 'same-origin' }).then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (h) {
        var d = new DOMParser().parseFromString(h, 'text/html'), m = {};
        [].forEach.call(d.querySelectorAll('#modal-structure .structureList li[data-name]'), function (li) { var x = li.dataset; if (x.name && !m[x.name]) m[x.name] = { up: x.upline || '', st: x.status || '', dep: +x.personal || 0, tov: +x.turnover || 0, reg: x.careerSearchDate || '' }; });
        try { sessionStorage.setItem(CK, JSON.stringify({ t: Date.now(), m: m })); } catch (e) {} res(m);
      }).catch(function () { res({}); });
    }); return Pp; }; })();
    var userOf = function (it) { var x = [].filter.call(it.querySelectorAll('.accordContent .item'), function (x) { return /user|пользов/i.test((x.querySelector('.cabLabel') || {}).textContent || ''); })[0]; return x ? ((x.querySelector('.cabValue span') || x.querySelector('.cabValue') || {}).textContent || '').trim() : ''; };
    var fill = function (it) {
      var ac = it.querySelector('.accordContent'), nm = userOf(it); if (!ac || !nm || ac.querySelector('.phx-rx')) return;
      var bx = document.createElement('div'); bx.className = 'phx-rx';
      bx.innerHTML = '<div class="rh"><b></b><a href="/partner/"></a></div><div class="rm"></div>';
      bx.querySelector('.rh b').textContent = T.h + ' · ' + nm; bx.querySelector('.rh a').textContent = T.go; bx.querySelector('.rm').textContent = T.load;
      var ga = bx.querySelector('.rh a'); ga.href = '/partner/#phxf=' + encodeURIComponent(nm);
      ga.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); try { sessionStorage.setItem('phxFocus', nm); } catch (x) {} location.href = '/partner/#phxf=' + encodeURIComponent(nm); });
      ac.appendChild(bx);
      Promise.all([partLoad(), refLoad().catch(function () { return []; })]).then(function (R) {
        var p = R[0][nm], rows = R[1].filter(function (r) { return r.user === nm; }), sum = 0, n = 0, ds = [];
        rows.forEach(function (r) { var a = String(r.amt || '').trim().split(' '), cur = a.length > 1 ? a.pop() : 'USDT'; if (/^(USDT|USD|\$)$/i.test(cur)) { sum += parseFloat(String(a[0]).replace(/,/g, '')) || 0; n++; } var m = /^(\d{1,2}\.\d{1,2}\.\d{4})(?:[\s,]+(\d{1,2}:\d{2}))?/.exec(String(r.date || '').trim()); if (m) ds.push(m[1] + (m[2] ? ' ' + m[2] : '')); });
        var cell = function (c, l, v) { return v === '' || v == null ? '' : '<div class="' + c + '"><span>' + esc(l) + '</span><b>' + esc(v) + '</b></div>'; };
        var html = '';
        if (p) html += cell('o', T.dep, money(p.dep)) + cell('', T.tov, money(p.tov)) + cell('', T.reg, p.reg) + cell('', T.up, p.up) + cell('', T.st, p.st);
        if (rows.length) html += cell('g', T.tot, money(sum)) + cell('', T.n, String(rows.length)) + cell('', T.avg, n ? money(sum / n) : '') + (ds.length > 1 ? cell('', T.f1, ds[ds.length - 1]) + cell('', T.l1, ds[0]) : cell('', T.one, ds[0] || ''));
        var rm = bx.querySelector('.rm'); if (!html) { rm.textContent = T.none; return; }
        rm.remove(); var g = document.createElement('div'); g.className = 'rg'; g.innerHTML = html; bx.appendChild(g);
      });
    };
    [].forEach.call(tb.querySelectorAll('.accordItem.k-ref'), function (it) {
      var t = it.querySelector('.accordTitle') || it; t.addEventListener('click', function () { setTimeout(function () { fill(it); }, 30); });
    });
  })();

  /* ---------- «Моя команда»: payouts from partners' deposits (left of the constellation) + partners ranked by referral income ---------- */
  (function () {
    /* also on the home page «Мой офис», to the left of the constellation there */
    var HOME = /^\/account\/?$/.test(location.pathname); if (!HOME && location.pathname.indexOf('/partner/') !== 0) return;
    var content = document.querySelector('.cabContent'); if (!content || !content.querySelector('.rankInfo')) return;
    var T = RU ? { h: 'Реферальные начисления команды', s: 'ваш бонус с каждого вложения партнёров по уровням', tot: 'Всего получено', n: 'Начислений', lv: 'ур.', dep: 'депозит партнёра', p: 'Партнёры по реферальному доходу', ps: 'сколько принёс каждый партнёр · нажмите на партнёра — история получения', hist: 'История получения', first: 'Первое', last: 'Последнее', avg: 'В среднем', pay: 'выплат', all: 'Показать всех', less: 'Свернуть', none: 'Начислений пока нет', load: 'Загружаем…', err: 'Не удалось загрузить' }
      : { h: 'Team referral income', s: 'your bonus from every investment of partners on your levels', tot: 'Total received', n: 'Payouts', lv: 'lvl', dep: 'partner deposit', p: 'Partners by referral income', ps: 'how much each partner brought · click a partner for the payout history', hist: 'Payout history', first: 'First', last: 'Last', avg: 'Average', pay: 'payouts', all: 'Show all', less: 'Collapse', none: 'No payouts yet', load: 'Loading…', err: 'Could not load' };
    var LC = ['#fd4b03', '#ff8a4c', '#ffb020', '#34d399', '#38bdf8', '#a78bfa', '#f472b6'];
    var lc = function (l) { return LC[Math.max(0, (l || 1) - 1) % LC.length]; };
    var st = document.createElement('style'); st.textContent =
      'html.phx-rhx .cabContent>.phx-cs{flex:1 1 0%!important;width:auto!important;max-width:none!important;min-width:0!important}' +
      '.cabContent>.phx-rh{flex:0 0 380px;max-width:380px;box-sizing:border-box;margin:0 14px 0 0!important;display:flex;flex-direction:column;gap:12px;min-height:0;align-self:stretch}' +
      '.phx-hrow{display:flex;gap:14px;align-items:stretch;width:100%;box-sizing:border-box}.phx-hrow>.phx-rh{flex:0 0 380px;max-width:380px;box-sizing:border-box;margin:0!important;display:flex;flex-direction:column;gap:12px;min-height:0;padding:18px 12px 14px!important}.cabContent .phx-hrow>.phx-cs{flex:1 1 0%!important;width:auto!important;max-width:none!important;min-width:0!important;margin:0!important}' +
      '@media (max-width:1100px){.phx-hrow{flex-direction:column}.phx-hrow>.phx-rh{flex:none;max-width:100%}.cabContent .phx-hrow>.phx-cs{flex:none!important;width:100%!important}}' +
      '.cabContent>.phx-rp{flex:0 0 100%;max-width:100%;box-sizing:border-box;margin:14px 0!important;display:flex;flex-direction:column;gap:14px}' +
      '.phx-rh .rhH,.phx-rp .rhH{display:flex;flex-direction:column;gap:4px}.phx-rh .rhH b,.phx-rp .rhH b{color:#fff;font-size:15px;letter-spacing:.3px}.phx-rh .rhH span,.phx-rp .rhH span{font:12px Arial,sans-serif;color:#8f8f9a}' +
      '.phx-rh .rhK{display:grid;grid-template-columns:1fr 1fr;gap:8px}.phx-rh .rhK div,.phx-rp .rpK div{padding:9px 12px;border-radius:12px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.06)}' +
      '.phx-rh .rhK span,.phx-rp .rpK span{display:block;font:11px Arial,sans-serif;color:#8f8f9a}.phx-rh .rhK b,.phx-rp .rpK b{display:block;margin-top:3px;color:#fff;font-size:17px;white-space:nowrap}.phx-rh .rhK .t{color:#34d399}' +
      '.phx-rh .rhK{grid-template-columns:minmax(0,1fr) auto}.phx-rh .rhK .t{font-size:30px;line-height:1.1;letter-spacing:.5px;text-shadow:0 0 22px rgba(52,211,153,.25)}.phx-rh .rhK div:last-child{display:flex;flex-direction:column;justify-content:center;min-width:86px}' +
      '.phx-rh .rhC{flex:none;padding:10px 10px 6px;border-radius:12px;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.06)}.phx-rh .rhC .eb{height:64px;display:flex;align-items:flex-end;gap:3px}.phx-rh .rhC .eb i{flex:1 1 0;height:100%;display:flex;align-items:flex-end}' +
      '.phx-rh .rhC .eb s{display:block;width:100%;height:0;border-radius:3px 3px 1px 1px;background:linear-gradient(180deg,#ff7a1f,rgba(253,75,3,.3));transition:height 1.2s cubic-bezier(.2,.8,.2,1)}.phx-rh .rhC .eb i.hi s{background:linear-gradient(180deg,#ffb020,rgba(255,176,32,.35));box-shadow:0 0 12px -3px #ffb020}.phx-rh .rhC .eb i:hover s{filter:brightness(1.25)}' +
      '.phx-rh .rhC .ex{display:flex;justify-content:space-between;margin-top:5px;font:10px Arial,sans-serif;color:#6f6f7a}' +
      '.phx-rh .rhL{flex:1 1 0;min-height:0;overflow-y:auto;display:flex;flex-direction:column;gap:6px;padding-right:4px;scrollbar-width:thin;scrollbar-color:rgba(253,75,3,.5) transparent}' +
      '.phx-rh .rhM,.phx-rp .rhM{padding:18px;text-align:center;font:12px Arial,sans-serif;color:#8f8f9a}' +
      '.phx-it{display:flex;align-items:center;gap:10px;padding:9px 10px;border-radius:12px;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.05);border-left:3px solid var(--lc);flex:none}' +
      '.phx-it .av{flex:none;width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;font:700 14px Arial,sans-serif;color:#fff;background:radial-gradient(circle at 35% 30%,rgba(255,255,255,.35),var(--lc) 60%);box-shadow:0 0 12px -2px var(--lc)}' +
      '.phx-it .md{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;gap:3px}.phx-it .md b{color:#fff;font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.phx-it .md span{font:11px Arial,sans-serif;color:#8f8f9a}' +
      '.phx-it.go{cursor:pointer;transition:border-color .2s,background .2s}.phx-it.go:hover{background:rgba(253,75,3,.07);border-color:rgba(253,75,3,.35)}.phx-it.on{background:rgba(253,75,3,.12);border-color:rgba(253,75,3,.6)}' +
      '.phx-it .md i{font-style:normal;color:var(--lc);font-weight:700}.phx-it .rt{flex:none;text-align:right;display:flex;flex-direction:column;gap:3px}.phx-it .rt b{color:#34d399;font-size:13px;white-space:nowrap}.phx-it .rt span{font:11px Arial,sans-serif;color:#8f8f9a}' +
      '.phx-rp .rpG{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:18px}' +
      '.phx-rp .rpB{display:flex;flex-direction:column;gap:6px}.phx-rp .rpR{position:relative;display:grid;grid-template-columns:24px minmax(90px,150px) minmax(0,1fr) auto;align-items:center;gap:10px;padding:8px 10px;border-radius:12px;border:1px solid rgba(255,255,255,.06);background:rgba(255,255,255,.03);color:#c9c9d1;cursor:pointer;text-align:left;font:inherit;transition:border-color .2s,background .2s}' +
      '.phx-rp .rpR:hover{border-color:rgba(253,75,3,.45)}.phx-rp .rpR.on{border-color:#fd4b03;background:rgba(253,75,3,.1);box-shadow:0 0 18px -8px #fd4b03}' +
      '.phx-rp .rpR .no{font:700 12px Arial,sans-serif;color:#8f8f9a;text-align:center}.phx-rp .rpR .nm{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#fff;font-size:13px}.phx-rp .rpR .nm i{font:700 10px Arial,sans-serif;font-style:normal;color:var(--lc);margin-left:6px}' +
      '.phx-rp .rpR .br{height:10px;border-radius:6px;background:rgba(255,255,255,.06);overflow:hidden}.phx-rp .rpR .br s{display:block;height:100%;width:0;border-radius:6px;background:linear-gradient(90deg,var(--lc),#ffb020);transition:width .9s cubic-bezier(.2,.8,.2,1)}' +
      '.phx-rp .rpR .am{text-align:right;white-space:nowrap;font:12px Arial,sans-serif;color:#8f8f9a}.phx-rp .rpR .am b{display:block;color:#34d399;font-size:13px}' +
      '.phx-rp .rpMore{align-self:flex-start;height:34px;padding:0 14px;border-radius:10px;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.04);color:#c9c9d1;font:600 12px Arial,sans-serif;cursor:pointer}' +
      '.phx-rp .rpD{display:flex;flex-direction:column;gap:12px;padding:14px;border-radius:16px;background:rgba(255,255,255,.025);border:1px solid rgba(255,255,255,.06);min-width:0}' +
      '.phx-rp .rpD .dh{display:flex;align-items:center;gap:10px}.phx-rp .rpD .dh .av{width:40px;height:40px;font-size:16px}.phx-rp .rpD .dh b{color:#fff;font-size:16px}.phx-rp .rpD .dh span{display:block;font:11px Arial,sans-serif;color:#8f8f9a;margin-top:3px}' +
      '.phx-rp .rpK{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}.phx-rp .rpK b{font-size:14px}.phx-rp .rpK .t{color:#34d399}' +
      '.phx-rp .rpC svg{display:block;width:100%;height:150px}.phx-rp .rpH{display:flex;flex-direction:column;gap:6px;max-height:230px;overflow-y:auto;scrollbar-width:thin;scrollbar-color:rgba(253,75,3,.5) transparent}' +
      '.phx-rp .rpD .av{flex:none;border-radius:50%;display:flex;align-items:center;justify-content:center;font:700 14px Arial,sans-serif;color:#fff;background:radial-gradient(circle at 35% 30%,rgba(255,255,255,.35),var(--lc) 60%);box-shadow:0 0 12px -2px var(--lc)}' +
      '@media (max-width:1100px){.cabContent>.phx-rh{flex:0 0 100%;max-width:100%;margin:0 0 14px!important}.phx-rh .rhL{flex:none;max-height:420px}html.phx-rhx .cabContent>.phx-cs{flex:0 0 100%!important}.phx-rp .rpG{grid-template-columns:minmax(0,1fr)}}' +
      '@media (max-width:700px){.phx-rp .rpR{grid-template-columns:20px minmax(0,1fr) auto;row-gap:6px}.phx-rp .rpR .br{grid-column:1/-1}.phx-rp .rpK{grid-template-columns:1fr 1fr}}';
    document.head.appendChild(st);

    var rh = document.createElement('div'); rh.className = 'cabPanel phx-rh';
    rh.innerHTML = '<div class="rhH"><b></b><span></span></div><div class="rhK"><div><span></span><b class="t">—</b></div><div><span></span><b class="c">—</b></div></div><div class="rhC"><div class="eb"></div><div class="ex"><span></span><span></span></div></div><div class="rhL"><div class="rhM"></div></div>';
    rh.querySelector('.rhH b').textContent = T.h; rh.querySelector('.rhH span').textContent = T.s;
    rh.querySelectorAll('.rhK span')[0].textContent = T.tot; rh.querySelectorAll('.rhK span')[1].textContent = T.n;
    rh.querySelector('.rhM').textContent = T.load;
    var rp = document.createElement('div'); rp.className = 'cabPanel phx-rp';
    rp.innerHTML = '<div class="rhH"><b></b><span></span></div><div class="rpG"><div class="rpB"><div class="rhM"></div></div><div class="rpD"></div></div>';
    rp.querySelector('.rhH b').textContent = T.p; rp.querySelector('.rhH span').textContent = T.ps; rp.querySelector('.rhM').textContent = T.load;
    var place = function () {
      var cs = content.querySelector('.phx-cs'); if (!cs) return false;
      rh.style.order = rp.style.order = getComputedStyle(cs).order;
      var par = cs.parentNode;
      if (HOME) { var row = document.createElement('div'); row.className = 'phx-hrow'; par.insertBefore(row, cs); row.appendChild(rh); row.appendChild(cs); }
      else { par.insertBefore(rh, cs); par.insertBefore(rp, cs.nextSibling); }
      document.documentElement.classList.add('phx-rhx');
      setTimeout(function () { window.dispatchEvent(new Event('resize')); }, 80);
      return true;
    };
    var tries = 0; (function w() { if (place()) return; if (++tries < (HOME ? 120 : 40)) setTimeout(w, 250); else if (!HOME) { content.appendChild(rh); content.appendChild(rp); } })();

    var parse = function (r) {
      var m = /^(\d{1,2})\.(\d{1,2})\.(\d{4})(?:\s+(\d{1,2}):(\d{2}))?/.exec(r.date || ''); if (!m) return null;
      var a = String(r.amt || '').trim().split(' '), cur = a.length > 1 ? a.pop() : 'USDT';
      return { d: new Date(+m[3], +m[2] - 1, +m[1], +(m[4] || 0), +(m[5] || 0)), v: parseFloat(String(a[0]).replace(/,/g, '')) || 0, cur: cur, usd: /^(USDT|USD|\$)$/i.test(cur), user: r.user || '—', lvl: r.lvl || 0 };
    };
    var fmtA = function (x) { return '+' + (x.usd ? (Math.round(x.v * 100) / 100).toFixed(2) : String(Math.round(x.v * 1e4) / 1e4)) + ' ' + x.cur; };
    var dt = function (d) { return lbl(d) + '.' + String(d.getFullYear()).slice(-2) + ' ' + ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); };
    var item = function (x) {
      var el = document.createElement('div'); el.className = 'phx-it'; el.style.setProperty('--lc', lc(x.lvl));
      el.innerHTML = '<span class="av"></span><div class="md"><b></b><span></span></div><div class="rt"><b></b><span></span></div>';
      el.querySelector('.av').textContent = x.user.charAt(0).toUpperCase();
      el.querySelector('.md b').textContent = x.user;
      el.querySelector('.md span').innerHTML = (x.lvl ? '<i>' + x.lvl + ' ' + T.lv + '</i> · ' : '') + esc(T.dep);
      el.querySelector('.rt b').textContent = fmtA(x); el.querySelector('.rt span').textContent = dt(x.d);
      el.classList.add('go'); el.addEventListener('click', function () { [].forEach.call(document.querySelectorAll('.phx-it.on'), function (o) { o.classList.remove('on'); }); el.classList.add('on'); focusCs(x.user); });
      return el;
    };
    var others = function (o) { return Object.keys(o).map(function (k) { return '+' + (Math.round(o[k] * 1e4) / 1e4) + ' ' + k; }).join(', '); };
    /* other currencies stay behind a small button instead of a long line under the sum */
    var othBtn = function (txt) {
      var w = document.createElement('div'); w.className = 'phx-oth'; w.innerHTML = '<button type="button"></button><span></span>';
      var b = w.querySelector('button'), lb = (RU ? 'Другие валюты' : 'Other currencies');
      b.textContent = lb + ' ▾';
      /* each coin in its own colour */
      var CL = { SOL: '#b07bff', BTC: '#f7931a', USDC: '#4a9bff', ETH: '#8fa2ff', XRP: '#35b6ee', BNB: '#f3ba2f', TRX: '#ff4b63', LTC: '#6b9be6', TON: '#2fb4ff', DOGE: '#d8b84a', DASH: '#3fa2f0', USDT: '#2fbf8f' }, sp0 = w.querySelector('span');
      String(txt).split(', ').forEach(function (x, i) { var k = (x.split(' ').pop() || '').toUpperCase(), e = document.createElement('i'); e.textContent = x; e.style.color = CL[k] || '#c9c9d1'; if (i) sp0.appendChild(document.createTextNode(' ')); sp0.appendChild(e); });
      b.addEventListener('click', function (e) { e.stopPropagation(); var o = w.classList.toggle('open'); b.textContent = lb + (o ? ' ▴' : ' ▾'); });
      return w;
    };
    /* click a partner -> find and open them on the constellation */
    var focusCs = function (name) {
      if (window.__phxCsOpen && name) return window.__phxCsOpen(name);
      var cs = document.querySelector('.phx-cs'), inp = cs && cs.querySelector('.csTools input[type=text]'); if (!inp || !name) return;
      inp.value = name; inp.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }));
      var r = cs.getBoundingClientRect(); if (r.top < 0 || r.bottom > window.innerHeight) cs.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };

    refLoad().then(function (rows) {
      var X = rows.map(parse).filter(Boolean).sort(function (a, b) { return b.d - a.d; });
      /* left: history */
      var L1 = rh.querySelector('.rhL'); L1.textContent = '';
      var tot = 0, oth = {}; X.forEach(function (x) { if (x.usd) tot += x.v; else oth[x.cur] = (oth[x.cur] || 0) + x.v; });
      rh.querySelector('.rhK .t').textContent = money(tot); rh.querySelector('.rhK .c').textContent = String(X.length);
      /* payouts by day, last 24 days: orange bars, best day amber (same style as «Total earned») */
      (function () {
        var D = 24, now = new Date(), d0 = new Date(now.getFullYear(), now.getMonth(), now.getDate() - D + 1), by = {}, mx = 0, vals = [];
        X.forEach(function (x) { if (x.usd && x.d >= d0) by[key(x.d)] = (by[key(x.d)] || 0) + x.v; });
        for (var i = 0; i < D; i++) { var d = new Date(d0.getFullYear(), d0.getMonth(), d0.getDate() + i), v = by[key(d)] || 0; vals.push([d, v]); if (v > mx) mx = v; }
        var eb = rh.querySelector('.rhC .eb');
        eb.innerHTML = vals.map(function (x) { return '<i title="' + lbl(x[0]) + ' · ' + money(x[1]) + '"' + (x[1] && x[1] === mx ? ' class="hi"' : '') + '><s></s></i>'; }).join('');
        var ex = rh.querySelectorAll('.rhC .ex span'); ex[0].textContent = lbl(d0); ex[1].textContent = lbl(now);
        var S = eb.querySelectorAll('s');
        requestAnimationFrame(function () { requestAnimationFrame(function () { vals.forEach(function (x, i) { S[i].style.height = (x[1] ? Math.max(10, x[1] / mx * 100) : 5) + '%'; }); }); });
      })();
      if (others(oth)) rh.querySelector('.rhK .t').parentNode.appendChild(othBtn(others(oth)));
      if (!X.length) { var m0 = document.createElement('div'); m0.className = 'rhM'; m0.textContent = T.none; L1.appendChild(m0); }
      /* 13.12.2026: 30 rows at a time (some partners have 900+ payouts — the full list made the page heavy) */
      (function () {
        var RUm = /^ru/i.test(document.documentElement.lang || ''), sh = 0, more = null;
        var add = function () {
          var end = Math.min(X.length, sh + 30), fr = document.createDocumentFragment();
          for (; sh < end; sh++) fr.appendChild(item(X[sh]));
          if (more) more.remove(); L1.appendChild(fr);
          if (sh < X.length) {
            if (!more) { more = document.createElement('button'); more.type = 'button'; more.className = 'phx-rhMore'; more.style.cssText = 'flex:none;margin:4px 0 2px;padding:9px 12px;border-radius:10px;border:1px solid rgba(253,75,3,.45);background:rgba(253,75,3,.1);color:#ffb38a;font:inherit;font-size:13px;cursor:pointer'; more.addEventListener('click', add); }
            more.textContent = (RUm ? 'Показать ещё' : 'Show more') + ' (' + (X.length - sh) + ')'; L1.appendChild(more);
          }
        };
        add();
      })();

      /* bottom: partners ranked by referral income + payout history of the selected partner */
      var P = {}; X.forEach(function (x) { var p = P[x.user] = P[x.user] || { user: x.user, lvl: x.lvl, usd: 0, oth: {}, list: [] }; if (x.usd) p.usd += x.v; else p.oth[x.cur] = (p.oth[x.cur] || 0) + x.v; p.list.push(x); });
      var arr = Object.keys(P).map(function (k) { return P[k]; }).sort(function (a, b) { return b.usd - a.usd || b.list.length - a.list.length; });
      var B = rp.querySelector('.rpB'), D = rp.querySelector('.rpD'); B.textContent = '';
      if (!arr.length) { var m1 = document.createElement('div'); m1.className = 'rhM'; m1.textContent = T.none; B.appendChild(m1); D.style.display = 'none'; return; }
      var max = Math.max.apply(null, arr.map(function (p) { return p.usd; })) || 1, open = false, sel = arr[0], btns = [];
      var detail = function (p) {
        sel = p; btns.forEach(function (b) { b.classList.toggle('on', b._p === p); });
        D.style.setProperty('--lc', lc(p.lvl));
        var L2 = p.list.slice().sort(function (a, b) { return a.d - b.d; }), n = L2.length;
        D.innerHTML = '<div class="dh"><span class="av"></span><div><b></b><span></span></div></div>' +
          '<div class="rpK"><div><span></span><b class="t"></b></div><div><span></span><b></b></div><div><span></span><b></b></div><div><span></span><b></b></div></div>' +
          '<div class="rpC"></div><div class="rhH"><b style="font-size:13px"></b></div><div class="rpH"></div>';
        D.querySelector('.dh .av').textContent = p.user.charAt(0).toUpperCase();
        D.querySelector('.dh b').textContent = p.user;
        D.querySelector('.dh div span').textContent = (p.lvl ? p.lvl + ' ' + T.lv + ' · ' : '') + n + ' ' + T.pay;
        var K = D.querySelectorAll('.rpK div');
        K[0].firstChild.textContent = T.tot; K[0].querySelector('b').textContent = money(p.usd); if (others(p.oth)) K[0].appendChild(othBtn(others(p.oth)));
        K[1].firstChild.textContent = T.first; K[1].lastChild.textContent = lbl(L2[0].d) + '.' + String(L2[0].d.getFullYear()).slice(-2);
        K[2].firstChild.textContent = T.last; K[2].lastChild.textContent = lbl(L2[n - 1].d) + '.' + String(L2[n - 1].d.getFullYear()).slice(-2);
        var us = L2.filter(function (x) { return x.usd; });
        K[3].firstChild.textContent = T.avg; K[3].lastChild.textContent = us.length ? money(p.usd / us.length) : '—';
        /* cumulative USDT received from this partner, a dot per payout */
        var W = 600, H = 150, pl = 34, pr = 14, pt = 14, pb = 24, t0 = L2[0].d.getTime(), t1 = L2[n - 1].d.getTime(), span = t1 - t0 || 1, cum = 0, pts = [];
        L2.forEach(function (x) { if (x.usd) cum += x.v; pts.push([n === 1 ? (pl + W - pr) / 2 : pl + (x.d.getTime() - t0) / span * (W - pl - pr), cum, x]); });
        var cmax = cum || 1, Y = function (v) { return pt + (1 - v / cmax) * (H - pt - pb); };
        var line = pts.map(function (q, i) { return (i ? 'L' : 'M') + q[0].toFixed(1) + ' ' + Y(q[1]).toFixed(1); }).join(' ');
        if (n === 1) line = 'M' + pl + ' ' + Y(pts[0][1]).toFixed(1) + ' L' + (W - pr) + ' ' + Y(pts[0][1]).toFixed(1);
        var x0 = n === 1 ? pl : pts[0][0], x1 = n === 1 ? W - pr : pts[n - 1][0];
        var svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none"><defs><linearGradient id="phxRpG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + lc(p.lvl) + '" stop-opacity=".45"/><stop offset="1" stop-color="' + lc(p.lvl) + '" stop-opacity="0"/></linearGradient></defs>' +
          '<line x1="' + pl + '" x2="' + (W - pr) + '" y1="' + Y(cmax) + '" y2="' + Y(cmax) + '" stroke="rgba(255,255,255,.08)" stroke-dasharray="4 4"/><line x1="' + pl + '" x2="' + (W - pr) + '" y1="' + Y(0) + '" y2="' + Y(0) + '" stroke="rgba(255,255,255,.12)"/>' +
          '<text x="4" y="' + (Y(cmax) + 4) + '" fill="#8f8f9a" font-size="11" font-family="Arial">' + esc(money(cmax)) + '</text><text x="4" y="' + (Y(0) + 4) + '" fill="#8f8f9a" font-size="11" font-family="Arial">$0</text>' +
          '<path d="' + line + ' L' + x1.toFixed(1) + ' ' + Y(0) + ' L' + x0.toFixed(1) + ' ' + Y(0) + ' Z" fill="url(#phxRpG)"/><path d="' + line + '" fill="none" stroke="' + lc(p.lvl) + '" stroke-width="2.5" vector-effect="non-scaling-stroke"/>' +
          pts.map(function (q) { return '<circle cx="' + q[0].toFixed(1) + '" cy="' + Y(q[1]).toFixed(1) + '" r="4.5" fill="#fff" stroke="' + lc(p.lvl) + '" stroke-width="2" vector-effect="non-scaling-stroke"><title>' + esc(dt(q[2].d) + ' · ' + fmtA(q[2])) + '</title></circle>'; }).join('') +
          '<text x="' + pl + '" y="' + (H - 6) + '" fill="#8f8f9a" font-size="11" font-family="Arial">' + lbl(L2[0].d) + '</text><text x="' + (W - pr) + '" y="' + (H - 6) + '" fill="#8f8f9a" font-size="11" font-family="Arial" text-anchor="end">' + lbl(L2[n - 1].d) + '</text></svg>';
        D.querySelector('.rpC').innerHTML = svg;
        D.querySelector('.rhH b').textContent = T.hist;
        var HL = D.querySelector('.rpH'); L2.slice().reverse().forEach(function (x) { HL.appendChild(item(x)); });
      };
      var draw = function () {
        B.textContent = ''; btns = []; var RPK = innerWidth > 1100 ? 12 : 8; /* computers: as many rows as the detail panel is tall */
        (open ? arr : arr.slice(0, RPK)).forEach(function (p, i) {
          var b = document.createElement('button'); b.type = 'button'; b.className = 'rpR'; b._p = p; b.style.setProperty('--lc', lc(p.lvl));
          b.innerHTML = '<span class="no">' + (i + 1) + '</span><span class="nm"></span><span class="br"><s></s></span><span class="am"><b></b></span>';
          b.querySelector('.nm').textContent = p.user; if (p.lvl) { var li = document.createElement('i'); li.textContent = p.lvl + ' ' + T.lv; b.querySelector('.nm').appendChild(li); }
          b.querySelector('.am b').textContent = money(p.usd); b.querySelector('.am').appendChild(document.createTextNode(p.list.length + ' ' + T.pay + (others(p.oth) ? ' · ' + others(p.oth) : '')));
          b.addEventListener('click', function () { detail(p); focusCs(p.user); });
          B.appendChild(b); btns.push(b);
          var w = Math.max(p.usd > 0 ? 4 : 0, p.usd / max * 100);
          requestAnimationFrame(function () { requestAnimationFrame(function () { b.querySelector('.br s').style.width = w + '%'; }); });
        });
        if (arr.length > RPK) {
          /* when the full list is open, «Свернуть» is at the top too and the bottom one follows the screen */
          var mk = function (top) { var mb = document.createElement('button'); mb.type = 'button'; mb.className = 'rpMore' + (top ? ' top' : (open ? ' stk' : '')); mb.textContent = open ? T.less + ' ▴' : T.all + ' · ' + arr.length + ' ▾'; mb.addEventListener('click', function () { open = !open; draw(); if (!open) rp.scrollIntoView({ behavior: 'smooth', block: 'start' }); }); return mb; };
          if (open) B.insertBefore(mk(true), B.firstChild); B.appendChild(mk(false));
        }
        btns.forEach(function (b) { b.classList.toggle('on', b._p === sel); });
      };
      draw(); detail(sel);
    }).catch(function () { rh.querySelector('.rhL').innerHTML = '<div class="rhM">' + esc(T.err) + '</div>'; rp.querySelector('.rpB').innerHTML = '<div class="rhM">' + esc(T.err) + '</div>'; });
  })();
  /* ---------- «Мой офис» extras: next-rank progress in place of the duplicate balance (right column), comparison with the previous period on the «Доход» tiles,
     Telegram / WhatsApp share next to the referral link, «Сегодня» in the empty left column ---------- */
  (function () {
    var D2 = document.querySelector('.phx-d2'); if (!D2) return;
    var R0 = document.documentElement, ex = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    var nm = function (s) { return parseFloat(String(s || '').replace(/[^0-9.]/g, '')) || 0; };
    var tx = function (el) { return el ? el.textContent.replace(/\s+/g, ' ').trim() : ''; };
    var usd = function (v) { return '$' + Math.round(v).toLocaleString('en-US'); };
    var usd2 = function (v) { return '$' + (Math.round(v * 100) / 100).toLocaleString('en-US', { maximumFractionDigits: 2 }); };

    /* 6 · «Доход»: compared with the period before (deposit accruals) */
    var cmp = function () {
      var E = window.__phxEarn, A = E && E.byT && E.byT.DEPOSIT_ACCRUAL; if (!A) return;
      var tl = D2.querySelectorAll('.c.inc .tl > div'); if (tl.length < 3) return;
      var now = new Date(), day = function (k) { var d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - k); return A[key(d)] || 0; };
      var sum = function (a, b) { var s = 0; for (var k = a; k < b; k++) s += day(k); return s; };
      var put = function (el, html, cls) { var o = el.querySelector('.phx-cmp'); if (o) o.remove(); var e = document.createElement('em'); e.className = 'phx-cmp ' + cls; e.innerHTML = html; el.appendChild(e); };
      var y = day(1); if (y > 0) put(tl[0], (RU ? 'вчера ' : 'yesterday ') + '<b>' + usd2(y) + '</b>', 'nt');
      [[7, 1], [30, 2]].forEach(function (p) {
        /* whole days only (today is still being accrued): the last k full days vs the k days before them */
        var c = sum(1, p[0] + 1), pr = sum(p[0] + 1, p[0] * 2 + 1); if (!(pr > 0)) return;
        var ch = (c - pr) / pr * 100, up = ch >= 0;
        put(tl[p[1]], (up ? '▲ +' : '▼ ') + (Math.abs(ch) < 10 ? ch.toFixed(1) : Math.round(ch)) + '% <i>' + (RU ? 'к прошлым ' + p[0] + ' дн.' : 'vs previous ' + p[0] + ' d') + '</i>', up ? 'up' : 'dn');
      });
    };
    window.addEventListener('phxearn', function () { cmp(); today(); }); setTimeout(cmp, 50);

    /* 7 · share the referral link to Telegram / WhatsApp */
    (function () {
      var go = function () {
        var li = document.querySelector('.cabContent .linkInfo'); if (!li || li.querySelector('.phx-shr')) return !!li;
        var inp = li.querySelector('input'), link = (inp ? (inp.value || inp.getAttribute('value') || '') : tx(li.querySelector('.inputText'))).trim(); if (!/^https?:\/\//.test(link)) { var m0 = /https?:\/\/\S+/.exec(tx(li)); link = m0 ? m0[0] : ''; } if (!link) return false;
        var msg = RU ? 'Присоединяйся к PHOINEXES по моей ссылке:' : 'Join PHOINEXES with my link:';
        var w = document.createElement('div'); w.className = 'phx-shr';
        w.innerHTML = '<a class="tg" target="_blank" rel="noopener" title="Telegram" href="https://t.me/share/url?url=' + encodeURIComponent(link) + '&text=' + encodeURIComponent(msg) + '"><svg viewBox="0 0 24 24"><path d="M21.4 3.6 2.9 10.8c-1.3.5-1.2 1.3-.2 1.6l4.7 1.5 1.8 5.6c.2.6.4.8.9.8.4 0 .6-.2.9-.4l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8l3.1-14.6c.3-1.3-.5-1.9-1.4-1.2zM8.4 13.6l9.2-5.8c.4-.3.8-.1.5.2l-7.6 6.9-.3 3.3-1.8-4.6z"/></svg></a>' +
          '<a class="wa" target="_blank" rel="noopener" title="WhatsApp" href="https://wa.me/?text=' + encodeURIComponent(msg + ' ' + link) + '"><svg viewBox="0 0 24 24"><path d="M12 2.2A9.8 9.8 0 0 0 3.6 17l-1.3 4.8 4.9-1.3A9.8 9.8 0 1 0 12 2.2zm0 17.8a8 8 0 0 1-4.1-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 1 1 12 20zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8 1c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.6.3 2.7 2.7 0 0 0-.9 2c0 1.2.9 2.4 1 2.5.1.2 1.7 2.6 4.2 3.6 1.6.7 2.2.7 3 .6.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.5-.4z"/></svg></a>';
        var fi = li.querySelector('.formItem'); if (fi && fi.parentNode === li) li.insertBefore(w, fi.nextSibling); else li.appendChild(w);
        return true;
      };
      if (!go()) { var n = 0, iv = setInterval(function () { if (go() || ++n > 20) clearInterval(iv); }, 500); }
    })();

    /* 9 · «Сегодня» in the empty left column (desktop) */
    var tdBox = null;
    var today = function () {
      var lc = document.querySelector('.cabLeftContent'); if (!lc) return;
      if (!tdBox) { tdBox = document.createElement('div'); tdBox.className = 'phx-td'; lc.appendChild(tdBox); }
      var now = new Date(), td = ('0' + now.getDate()).slice(-2) + '.' + ('0' + (now.getMonth() + 1)).slice(-2) + '.' + now.getFullYear(), k = key(now);
      var cnt = function (m) { var n = 0; Object.keys(m).forEach(function (u) { if (String(m[u].reg || '').indexOf(td) === 0) n++; }); return n; };
      var np = null, lis = document.querySelectorAll('#modal-structure .structureList li[data-name]');
      if (lis.length) { var mm = {}; [].forEach.call(lis, function (li, i) { if (i && li.dataset.name && !mm[li.dataset.name]) mm[li.dataset.name] = { reg: li.dataset.careerSearchDate || '' }; }); np = cnt(mm); }
      else { try { var c = JSON.parse(sessionStorage.getItem('phxPart1') || 'null'); if (c && c.m) np = cnt(c.m); } catch (e) {} }
      var E = window.__phxEarn, T2 = (E && E.byT) || {}, ref = (T2.REFERRAL || {})[k], acc = (T2.DEPOSIT_ACCRUAL || {})[k], bon = (T2.BONUS || {})[k];
      var row = function (ic, l, v, cls) { return '<div class="r ' + cls + '"><span class="ic">' + ic + '</span><span class="l">' + l + '</span><b>' + v + '</b></div>'; };
      tdBox.innerHTML = '<div class="h"><span>' + (RU ? 'Сегодня' : 'Today') + '</span><small>' + td.slice(0, 5) + '</small></div>' +
        row('<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c.6-4.4 3.9-7 8-7s7.4 2.6 8 7z"/></svg>', RU ? 'Новые партнёры' : 'New partners', np == null ? '—' : (np ? '+' + np : '0'), 'p') +
        row('<svg viewBox="0 0 24 24"><path d="M12 3v18M17 7.5c0-1.9-2.2-3-5-3s-5 1.2-5 3.2 2.2 2.8 5 3.3 5 1.4 5 3.4-2.2 3.2-5 3.2-5-1.1-5-3"/></svg>', RU ? 'Реферальные' : 'Referral', E ? (ref ? '+' + usd2(ref) : '$0') : '…', 'r') +
        row('<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 7v10M9.5 9.5h4a2 2 0 0 1 0 4h-3a2 2 0 0 0 0 4h4"/></svg>', RU ? 'Начислено вам' : 'Accrued to you', E ? (acc ? '+' + usd2(acc) : '$0') : '…', 'a') +
        (bon ? row('<svg viewBox="0 0 24 24"><path d="M4 11h16v10H4zM2 7h20v4H2zM12 7v14M12 7c-2-4-6-4-6-1.5S10 7 12 7c2 0 6 0 6-1.5S14 3 12 7z"/></svg>', RU ? 'Бонусы' : 'Bonuses', '+' + usd2(bon), 'b') : '');
    };
    today();
    if (!document.querySelector('#modal-structure .structureList li[data-name]')) {
      try { if (!sessionStorage.getItem('phxPart1')) fetch('/partner/', { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (h) {
        var d = new DOMParser().parseFromString(h, 'text/html'), m = {};
        [].forEach.call(d.querySelectorAll('#modal-structure .structureList li[data-name]'), function (li, i) { var x = li.dataset; if (x.name && !m[x.name]) m[x.name] = { up: x.upline || '', st: x.status || '', dep: +x.personal || 0, tov: +x.turnover || 0, reg: x.careerSearchDate || '' }; });
        try { sessionStorage.setItem('phxPart1', JSON.stringify({ t: Date.now(), m: m })); } catch (e) {} today();
      }).catch(function () {}); } catch (e) {}
    }
  })();

  /* ---------- «До следующего ранга» in place of the duplicate «Ваш баланс» (right column) — on «Мой офис» and «Пополнение» ---------- */
  (function () {
    if (location.pathname.indexOf('/wallets/') === 0 || !document.querySelector('.cabRightContent .balanceHead')) return;
    var R0 = document.documentElement, ex = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    var nm = function (s) { return parseFloat(String(s || '').replace(/[^0-9.]/g, '')) || 0; };
    var tx = function (el) { return el ? el.textContent.replace(/\s+/g, ' ').trim() : ''; };
    var usd = function (v) { return '$' + Math.round(v).toLocaleString('en-US'); };
    /* 1 · next rank (in place of «Ваш баланс», which the banner already shows) */
    (function () {
      var bh = document.querySelector('.cabRightContent .balanceHead'); if (!bh) return;
      var pl = [].filter.call(document.querySelectorAll('.cabMenuList a[href], .cabMenu a[href]'), function (a) { return /партн[её]рск|affiliate|program/i.test(a.textContent) && !/\/partner\/?$/.test(a.getAttribute('href') || ''); })[0];
      if (!pl) return;
      var url = pl.href, card = document.createElement('div'); card.className = 'phx-nr';
      card.innerHTML = '<div class="h"><span>' + (RU ? 'До следующего ранга' : 'To the next rank') + '</span><a href="' + ex(url) + '">' + (RU ? 'Подробнее' : 'Details') + ' →</a></div><div class="sk"></div>';
      /* computers: inside the welcome panel on the left (every cabinet page); phones: on top of the right column as before */
      var wpx = innerWidth > 1024 && document.querySelector('.cabLeftContent .welcomePanel');
      if (wpx) { card.classList.add('phx-nrw'); wpx.appendChild(card); } else bh.parentNode.insertBefore(card, bh);
      R0.classList.add('phx-nrOn');
      var show = function (D) {
        if (!D || !D.cur) { card.remove(); R0.classList.remove('phx-nrOn'); return; }
        var h = '<div class="rk"><span class="a">' + (D.cur.ic ? '<img src="' + ex(D.cur.ic) + '" alt="">' : '') + '<b>' + ex(D.cur.n) + '</b></span>';
        if (!D.nx) { card.querySelector('.sk').outerHTML = h + '</div><div class="mx">' + (RU ? '★ Вы на высшем ранге' : '★ You are at the top rank') + '</div>'; if (window.__phxRkSwap) window.__phxRkSwap(); return; }
        var pc = D.nx.items.length ? Math.min.apply(null, D.nx.items.map(function (x) { return x.n ? Math.min(100, x.v / x.n * 100) : 100; })) : 0;
        h += '<i class="ar">→</i><span class="a nx">' + (D.nx.ic ? '<img src="' + ex(D.nx.ic) + '" alt="">' : '') + '<b>' + ex(D.nx.n) + '</b></span><em>' + Math.floor(pc) + '%</em></div>';
        D.nx.items.forEach(function (x, i) {
          if (/депозит|deposit/i.test(x.l || (i ? '' : 'deposit'))) return; /* the personal-deposit line is not shown in this card */
          var p = x.n ? Math.min(100, x.v / x.n * 100) : 100, ok = p >= 100;
          h += '<div class="pb' + (ok ? ' ok' : '') + '"><div class="t"><span>' + ex(x.l || (i ? (RU ? 'Оборот структуры' : 'Structure turnover') : (RU ? 'Личный депозит' : 'Personal deposit'))) + '</span><b>' + (ok ? '✓' : usd(x.v) + ' / ' + usd(x.n)) + '</b></div><i><s style="width:' + p.toFixed(1) + '%"></s></i>' +
            (ok ? '' : '<small>' + (RU ? 'Осталось ' : 'Left ') + usd(x.n - x.v) + '</small>') + '</div>';
        });
        card.querySelector('.sk').outerHTML = h;
        if (window.__phxRkSwap) window.__phxRkSwap();
      };
      var CK = 'phxRankNx1';
      try { var c = JSON.parse(sessionStorage.getItem(CK) || 'null'); if (c && c.t > Date.now() - 10 * 60e3) return show(c.d); } catch (e) {}
      fetch(url, { credentials: 'same-origin' }).then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (t) {
        var d = new DOMParser().parseFromString(t, 'text/html'), tb = d.querySelector('.programTabs'); if (!tb) return show(null);
        var ls = [].slice.call(tb.querySelectorAll('.tabsList a')), cur = -1; ls.forEach(function (a, i) { if (cur < 0 && a.classList.contains('active')) cur = i; });
        if (cur < 0) return show(null);
        var pane = function (a) { try { return tb.querySelector(a.getAttribute('href')); } catch (e) { return null; } };
        var ic = function (p) { var im = p && p.querySelector('.rankIcon img'); return im ? new URL(im.getAttribute('src'), location.href).href : ''; };
        var D = { cur: { n: tx(ls[cur]), ic: ic(pane(ls[cur])) } };
        if (ls[cur + 1]) {
          var np = pane(ls[cur + 1]);
          D.nx = { n: tx(ls[cur + 1]), ic: ic(np), items: [].map.call(np ? np.querySelectorAll('.rankPlate') : [], function (p) {
            var ti = p.querySelector('.turnoverInfo'), va = ti && ti.querySelector('.value');
            var l = ti ? tx(ti).replace(tx(va), '').replace(/[:：]\s*$/, '').replace(/\$?[\d,.\s]+$/, '').trim() : '';
            return { l: l.length > 34 ? '' : l, v: nm(va && va.textContent), n: nm((p.querySelector('.conditionInfo .infoItem .value') || {}).textContent) };
          }).filter(function (x) { return x.n > 0; }) };
        }
        try { sessionStorage.setItem(CK, JSON.stringify({ t: Date.now(), d: D })); } catch (e) {}
        show(D);
      }).catch(function () { show(null); });
    })();

  })();

  /* ---------- «Моя команда»: referral link + link activity sit between «Начисления / ранг» and «Команда подробно»; «Последние 10» shows 2, the rest under a button ---------- */
  (function () {
    if (!document.querySelector('.teamDashboard')) return;
    var run = function () {
      var tm = document.querySelector('.teamDashboard > .phx-tm'), li = document.querySelector('.teamDashboard > .linkInfo'), ck = document.querySelector('.teamDashboard > .phx-clk');
      if (tm) [li, ck].forEach(function (e) { if (e && e.nextElementSibling !== tm && !(e === li && ck && li.nextElementSibling === ck && ck.nextElementSibling === tm)) { tm.parentNode.insertBefore(e, tm); } if (e) { e.style.setProperty('order', '-1', 'important'); e.classList.add('phx-lkup'); } });
      if (li && ck && li.nextElementSibling !== ck) li.parentNode.insertBefore(ck, li.nextSibling);
      var sl = document.querySelector('.teamDashboard .structureLatest'), l10 = sl && sl.querySelector('.phx-l10');
      if (l10 && !sl.querySelector('.phx-l2b')) {
        var n = l10.querySelectorAll('.rw').length; if (n <= 2) return;
        sl.classList.add('phx-l2');
        var b = document.createElement('button'); b.type = 'button'; b.className = 'phx-l2b';
        var lab = function () { var o = sl.classList.contains('phx-l2o'); b.innerHTML = '<span>' + (o ? (RU ? 'Свернуть' : 'Collapse') : (RU ? 'Показать ещё ' + (n - 2) : 'Show ' + (n - 2) + ' more')) + '</span><i><svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg></i>'; };
        lab(); b.addEventListener('click', function () { sl.classList.toggle('phx-l2o'); lab(); });
        l10.parentNode.insertBefore(b, l10.nextSibling);
      }
    };
    run(); [700, 2000, 4500].forEach(function (t) { setTimeout(run, t); });
  })();

  /* ---------- «Инвестировать»: the amount «types itself in» like a code — each new digit flickers through random digits, then locks in with a glow ---------- */
  (function () {
    /* 06.12.2026: switched off — on some phones/browsers the real number showed through under the drawn one (doubled digits); the plain input is shown instead */
    if (true) return;
    var ins = document.querySelectorAll('form.tarifCard input[name*="[amount]"]'); if (!ins.length) return;
    var SEP = (1.1).toLocaleString().charAt(1) || '.', RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    [].forEach.call(ins, function (inp) {
      if (inp.__phxGen) return; inp.__phxGen = 1;
      var par = inp.parentNode; if (getComputedStyle(par).position === 'static') par.style.position = 'relative';
      var ov = document.createElement('div'); ov.className = 'phx-gen'; ov.setAttribute('aria-hidden', 'true'); par.appendChild(ov);
      var fit = function () {
        var cs = getComputedStyle(inp);
        ov.style.left = inp.offsetLeft + 'px'; ov.style.top = inp.offsetTop + 'px'; ov.style.width = inp.offsetWidth + 'px'; ov.style.height = inp.offsetHeight + 'px';
        ov.style.padding = '0 ' + cs.paddingRight + ' 0 ' + (parseFloat(cs.paddingLeft) + parseFloat(cs.borderLeftWidth)) + 'px';
        ov.style.font = cs.font; ov.style.letterSpacing = cs.letterSpacing; ov.style.justifyContent = cs.textAlign === 'center' ? 'center' : cs.textAlign === 'right' ? 'flex-end' : 'flex-start';
      };
      inp.classList.add('phx-genI');
      var prev = '';
      var draw = function (typed) {
        var raw = String(inp.value || ''), mm = /^(-?)(\d+)(.*)$/.exec(raw), v = mm ? mm[1] + mm[2].replace(/\B(?=(\d{3})+(?!\d))/g, SEP === ',' ? '\u202f' : ',') + mm[3].replace('.', SEP) : raw.replace('.', SEP), p = 0; if (v === prev) return;
        while (p < v.length && p < prev.length && v[p] === prev[p]) p++;
        var add = typed ? Math.max(0, v.length - prev.length) : 0;
        ov.textContent = '';
        for (var i = 0; i < v.length; i++) {
          var s = document.createElement('span'); s.textContent = v[i]; ov.appendChild(s);
          if (!RM && i >= p && i < p + add && /\d/.test(v[i])) (function (s, ch) {
            s.className = 'g'; var k = 0, t = setInterval(function () { if (++k > 7) { clearInterval(t); s.textContent = ch; s.className = 'ok'; return; } s.textContent = String(Math.random() * 10 | 0); }, 38);
          })(s, v[i]);
        }
        prev = v;
      };
      fit(); draw(false);
      inp.addEventListener('input', function () { draw(true); });
      inp.addEventListener('change', function () { draw(false); });
      /* Min / 25% / Max buttons set the value from code: catch those too */
      /* plans in hidden tabs (Pulse+ / Pulse Pro) get measured once their tab opens */
      setInterval(function () { if (!document.contains(inp)) return; if (inp.offsetWidth && (Math.abs(ov.offsetWidth - inp.offsetWidth) > 1 || Math.abs(ov.offsetTop - inp.offsetTop) > 1)) fit(); draw(false); }, 400);
      window.addEventListener('resize', fit); setTimeout(fit, 800);
    });
  })();

  /* ---------- «Мой офис» · team card: content sits at the top, a quote of the day fills the free space below (a new one each day) ---------- */
  (function () {
    var tm = document.querySelector('.phx-d2 .c.team'); if (!tm || tm.querySelector('.phx-tq')) return;
    var Q = [
      ['Warren Buffett', 'Price is what you pay. Value is what you get.', 'Цена — это то, что вы платите. Ценность — то, что вы получаете.'],
      ['Robert Kiyosaki', 'The rich don’t work for money. They make money work for them.', 'Богатые не работают ради денег. Они заставляют деньги работать на себя.'],
      ['Henry Ford', 'Coming together is a beginning, staying together is progress, working together is success.', 'Собраться вместе — это начало, держаться вместе — прогресс, работать вместе — успех.'],
      ['Jim Rohn', 'Your income seldom exceeds your personal development.', 'Ваш доход редко превышает уровень вашего личного развития.'],
      ['Albert Einstein', 'Compound interest is the eighth wonder of the world.', 'Сложный процент — восьмое чудо света.'],
      ['Helen Keller', 'Alone we can do so little; together we can do so much.', 'В одиночку мы можем так мало, вместе — так много.'],
      ['John C. Maxwell', 'A leader is one who knows the way, goes the way, and shows the way.', 'Лидер — тот, кто знает путь, идёт по нему и показывает его другим.'],
      ['Warren Buffett', 'The best investment you can make is in yourself.', 'Лучшая инвестиция — в самого себя.'],
      ['Zig Ziglar', 'You don’t have to be great to start, but you have to start to be great.', 'Не нужно быть великим, чтобы начать, но нужно начать, чтобы стать великим.'],
      ['Steve Jobs', 'Great things in business are never done by one person; they are done by a team.', 'Великие дела в бизнесе не делаются в одиночку — их делает команда.'],
      ['Robert Kiyosaki', 'Don’t work for money; make it work for you.', 'Не работайте ради денег — заставьте их работать на вас.'],
      ['Benjamin Franklin', 'Well done is better than well said.', 'Хорошо сделанное лучше хорошо сказанного.']
    ];
    var x = Q[Math.floor(Date.now() / 864e5) % Q.length];
    var b = document.createElement('div'); b.className = 'phx-tq';
    b.innerHTML = '<i>“</i><div class="tx"><span class="lb"></span><p></p><b></b></div>';
    b.querySelector('.lb').textContent = RU ? 'Цитата дня' : 'Quote of the day';
    b.querySelector('p').textContent = RU ? x[2] : x[1]; b.querySelector('b').textContent = '— ' + x[0];
    tm.appendChild(b); tm.classList.add('phx-tqOn');
  })();

  /* ---------- left column: «Сегодня» sits above the PDF presentation; profile details (date, upline, chips) fold under a button ---------- */
  (function () {
    var mv = function () {
      /* the PDF presentation goes to the right column, under the currencies (computers); «Сегодня» stays under the menu */
      var pd = document.querySelector('.phx-pdfc'), rc = document.querySelector('.cabRightContent'), wm = rc && rc.querySelector('.phx-wmore');
      if (pd && rc && (innerWidth > 1024 || innerWidth <= 767)) { pd.classList.add('phx-pdfr'); if (pd.parentNode !== rc) rc.appendChild(pd); /* straight into the right column: the wallet list there is hidden */ }
      /* tablets: the presentation goes to the very bottom of the content; phones: the currencies move to the bottom of the page and it sits under them */
      var cc = document.querySelector('.cabContent');
      if (pd && cc && innerWidth <= 1024 && innerWidth > 767 && pd.parentNode !== cc) { pd.classList.remove('phx-pdfr'); pd.style.setProperty('order', '99'); cc.appendChild(pd); }
      var td = document.querySelector('.cabLeftContent .phx-td'), pl = document.querySelector('.cabLeftContent .phx-pdfc');
      if (td && pl && td.nextElementSibling !== pl) pl.parentNode.insertBefore(td, pl);
    };
    [200, 900, 2500, 5000, 8000].forEach(function (t) { setTimeout(mv, t); });
    var mvT; window.addEventListener('resize', function () { clearTimeout(mvT); mvT = setTimeout(mv, 250); });
    var wp = document.querySelector('.cabLeftContent .welcomePanel'); if (!wp || wp.querySelector('.phx-wpt')) return;
    var it = wp.querySelectorAll('.welcomeItem'); if (it.length < 2) return;
    var open = false; try { open = localStorage.getItem('phxWpOpen') === '1'; } catch (e) {}
    var bt = document.createElement('button'); bt.type = 'button'; bt.className = 'phx-wpt';
    bt.innerHTML = '<span>' + (RU ? 'Данные профиля' : 'Profile details') + '</span><i><svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg></i>';
    it[0].parentNode.insertBefore(bt, it[0].nextSibling);
    var set = function (v) { open = v; wp.classList.toggle('phx-wpo', v); wp.classList.add('phx-wpc'); bt.setAttribute('aria-expanded', v ? 'true' : 'false'); try { localStorage.setItem('phxWpOpen', v ? '1' : '0'); } catch (e) {} };
    set(open);
    bt.addEventListener('click', function () { set(!open); });
  })();

  /* ---------- «Сегодня» in the left column on every other cabinet page (on «Мой офис» it is filled from the earnings chart) ---------- */
  (function () {
    if (document.querySelector('.phx-d2')) return;
    var lc = document.querySelector('.cabLeftContent'); if (!lc || lc.querySelector('.phx-td')) return;
    var box = document.createElement('div'); box.className = 'phx-td'; lc.appendChild(box);
    var now = new Date(), td = ('0' + now.getDate()).slice(-2) + '.' + ('0' + (now.getMonth() + 1)).slice(-2) + '.' + now.getFullYear(), k = key(now);
    var u2 = function (v) { return '$' + (Math.round(v * 100) / 100).toLocaleString('en-US', { maximumFractionDigits: 2 }); };
    var V = { p: null, r: null, a: null, b: 0 };
    var draw = function () {
      var row = function (ic, l, v, cls) { return '<div class="r ' + cls + '"><span class="ic">' + ic + '</span><span class="l">' + l + '</span><b>' + v + '</b></div>'; };
      var mv = function (x) { return x == null ? '…' : (x ? '+' + u2(x) : '$0'); };
      box.innerHTML = '<div class="h"><span>' + (RU ? 'Сегодня' : 'Today') + '</span><small>' + td.slice(0, 5) + '</small></div>' +
        row('<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c.6-4.4 3.9-7 8-7s7.4 2.6 8 7z"/></svg>', RU ? 'Новые партнёры' : 'New partners', V.p == null ? '…' : (V.p ? '+' + V.p : '0'), 'p') +
        row('<svg viewBox="0 0 24 24"><path d="M12 3v18M17 7.5c0-1.9-2.2-3-5-3s-5 1.2-5 3.2 2.2 2.8 5 3.3 5 1.4 5 3.4-2.2 3.2-5 3.2-5-1.1-5-3"/></svg>', RU ? 'Реферальные' : 'Referral', mv(V.r), 'r') +
        row('<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 7v10M9.5 9.5h4a2 2 0 0 1 0 4h-3a2 2 0 0 0 0 4h4"/></svg>', RU ? 'Начислено вам' : 'Accrued to you', mv(V.a), 'a') +
        (V.b ? row('<svg viewBox="0 0 24 24"><path d="M4 11h16v10H4zM2 7h20v4H2zM12 7v14M12 7c-2-4-6-4-6-1.5S10 7 12 7c2 0 6 0 6-1.5S14 3 12 7z"/></svg>', RU ? 'Бонусы' : 'Bonuses', '+' + u2(V.b), 'b') : '');
    };
    draw();
    /* today's money: from the earnings cache of «Мой офис» when it is fresh, else page 1 of each history type (today's lines are always there) */
    var E = null; try { var cc = JSON.parse(sessionStorage.getItem('phxEarnD2') || 'null'); if (cc && cc.t > Date.now() - 10 * 60e3 && cc.byT) E = cc.byT; } catch (e) {}
    if (E) { V.r = (E.REFERRAL || {})[k] || 0; V.a = (E.DEPOSIT_ACCRUAL || {})[k] || 0; V.b = (E.BONUS || {})[k] || 0; draw(); }
    else ['REFERRAL', 'DEPOSIT_ACCRUAL', 'BONUS'].forEach(function (t) {
      fetch('/transactions/?Filter%5Bfrom%5D=&Filter%5Bto%5D=&Filter%5Btype%5D=' + t + '&Filter%5Bstatus%5D=COMPLETED&page=1', { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (h) {
        var d = new DOMParser().parseFromString(h, 'text/html'), s = 0;
        [].forEach.call(d.querySelectorAll('.historyTable .accordItem'), function (it) {
          var v = [].map.call(it.querySelectorAll('.accordTitle .item .cabValue'), function (x) { return x.textContent.replace(/\s+/g, ' ').trim(); }), a = (v[3] || '').split(' ');
          if ((v[2] || '').indexOf(td) === 0 && /^(USDT|USD)$/i.test(a[a.length - 1] || '')) s += parseFloat((a[0] || '').replace(/,/g, '')) || 0;
        });
        if (t === 'REFERRAL') V.r = s; else if (t === 'DEPOSIT_ACCRUAL') V.a = s; else V.b = s; draw();
      }).catch(function () {});
    });
    var cnt = function (m) { var n = 0; Object.keys(m).forEach(function (u) { if (String(m[u].reg || '').indexOf(td) === 0) n++; }); return n; };
    var P = null; try { var pc = JSON.parse(sessionStorage.getItem('phxPart1') || 'null'); if (pc && pc.m && pc.t > Date.now() - 10 * 60e3) P = pc.m; } catch (e) {}
    if (P) { V.p = cnt(P); draw(); }
    else fetch('/partner/', { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (h) {
      var d = new DOMParser().parseFromString(h, 'text/html'), m = {};
      [].forEach.call(d.querySelectorAll('#modal-structure .structureList li[data-name]'), function (li, i) { var x = li.dataset; if (x.name && !m[x.name]) m[x.name] = { up: x.upline || '', st: x.status || '', dep: +x.personal || 0, tov: +x.turnover || 0, reg: x.careerSearchDate || '' }; });
      try { sessionStorage.setItem('phxPart1', JSON.stringify({ t: Date.now(), m: m })); } catch (e) {} V.p = cnt(m); draw();
    }).catch(function () {});
  })();

  /* ---------- «Пополнение» extras: empty coins folded, · $ value of coins, crediting time per network, big QR, last top-ups, live «waiting for the transfer» ---------- */
  (function () {
    if (location.pathname.indexOf('/wallets/') !== 0) return;
    var f = document.querySelector('.cabContent.transactionForm'); if (!f || f.__phxW2) return; f.__phxW2 = true;
    var tx = function (el) { return el ? el.textContent.replace(/\s+/g, ' ').trim() : ''; };
    var nm = function (s) { return parseFloat(String(s || '').replace(/[^0-9.]/g, '')) || 0; };
    var list = f.querySelector('.currenciesList');

    /* 4 · coins with nothing on them fold behind «Другие валюты (N)»; the chosen coin and USDT BEP20 always stay */
    var mq = window.matchMedia('(max-width:700px)');
    var fold = function () {
      if (!list) return;
      var bt = list.querySelector('.phx-zbtn'), all = [].slice.call(list.querySelectorAll('.currencyBtn')).map(function (b, i) { return [b, (+b.style.order || 0) * 1000 + i]; }).sort(function (x, y) { return x[1] - y[1]; }).map(function (x) { return x[0]; });
      var zs = all.filter(function (b, i) {
        var l = b.querySelector('.currencyLabel'), ck = l && f.querySelector('#' + CSS.escape(l.getAttribute('for') || 'x')), z = mq.matches && i >= 3 && !(ck && ck.checked);
        b.classList.toggle('phx-zf', z); return z;
      });
      var o = list.classList.contains('phx-zopen'), hs = list.querySelectorAll(':scope > .phx-cgh');
      if (hs[1]) hs[1].style.display = !o && zs.length && !all.some(function (b) { return !b.classList.contains('phx-zf') && (+b.style.order || 0) > 100; }) ? 'none' : '';
      if (!zs.length) { if (bt) bt.remove(); return; }
      if (!bt) { bt = document.createElement('button'); bt.type = 'button'; bt.className = 'phx-zbtn'; bt.addEventListener('click', function () { list.classList.toggle('phx-zopen'); fold(); }); }
      bt.textContent = o ? (RU ? 'Свернуть ▴' : 'Collapse ▴') : (RU ? 'Другие валюты' : 'Other currencies') + ' (' + zs.length + ') ▾';
      list.appendChild(bt);
    };
    if (mq.addEventListener) mq.addEventListener('change', fold);
    setTimeout(fold, 350); setTimeout(fold, 1000); setTimeout(fold, 2800); f.addEventListener('change', function () { setTimeout(fold, 80); });

    /* 3 · $ value under each coin that has something on it */
    var SY = { BNB: 'BNBUSDT', BTC: 'BTCUSDT', ETH: 'ETHUSDT', TRX: 'TRXUSDT', LTC: 'LTCUSDT', XRP: 'XRPUSDT', DASH: 'DASHUSDT', SOL: 'SOLUSDT', TON: 'TONUSDT', DOGE: 'DOGEUSDT' };
    [].forEach.call(f.querySelectorAll('.currencyLabel'), function (l) {
      var c = tx(l.querySelector('.name')).toUpperCase(), s = l.querySelector('.sum'), a = nm(s && s.textContent); if (!SY[c] || !(a > 0) || l.querySelector('.phx-usd')) return;
      fetch('https://data-api.binance.vision/api/v3/ticker/price?symbol=' + SY[c]).then(function (r) { return r.json(); }).then(function (j) {
        var p = parseFloat(j && j.price); if (!(p > 0)) return; var v = a * p, e = document.createElement('em'); e.className = 'phx-usd';
        e.textContent = '$' + (v >= 100 ? Math.round(v).toLocaleString('en-US') : v.toFixed(2)); s.parentNode.insertBefore(e, s.nextSibling);
      }).catch(function () {});
    });

    /* 5 · usual crediting time for the network, under the network warning */
    var ETA = { BEP20: '1–3', TRC20: '1–3', ERC20: '2–5', BNB: '1–3', TRX: '1–3', ETH: '2–5', BTC: '10–60', LTC: '5–15', DOGE: '5–15', DASH: '5–15', SOL: '<1', TON: '<1', XRP: '<1' };
    [].forEach.call(f.querySelectorAll('.tabContent'), function (tc) {
      var w = tc.querySelector('.phx-net'); if (!w || w.querySelector('.phx-eta')) return;
      var sp = tc.querySelectorAll('.purseHead > span'), c = tx(sp[0]).toUpperCase(), n = (tx(sp[1]).toUpperCase().match(/ERC20|TRC20|BEP20/) || [c])[0], t = ETA[n] || ETA[c]; if (!t) return;
      var e = document.createElement('em'); e.className = 'phx-eta';
      e.textContent = '⏱ ' + (t === '<1' ? (RU ? 'Зачисление обычно меньше чем за минуту' : 'Usually credited in under a minute') : (RU ? 'Зачисление обычно через ' + t + ' мин' : 'Usually credited in ' + t + ' min'));
      w.appendChild(e);
    });

    /* 6 · QR opens big (to scan from another phone) */
    f.addEventListener('click', function (e) {
      var im = e.target.closest && e.target.closest('.qrItem img'); if (!im) return; e.preventDefault(); e.stopPropagation();
      var tc = im.closest('.tabContent'), adr = tx(tc && tc.querySelector('.inputContainer .inputText')), sp = tc ? tc.querySelectorAll('.purseHead > span') : [];
      var o = document.createElement('div'); o.className = 'phx-qrz';
      o.innerHTML = '<div class="b"><b></b><img alt="QR"><code></code><button type="button">' + (RU ? 'Закрыть' : 'Close') + '</button></div>';
      o.querySelector('b').textContent = tx(sp[0]) + (sp[1] && !sp[1].classList.contains('phx-dup') ? ' · ' + tx(sp[1]) : ''); o.querySelector('img').src = im.src; o.querySelector('code').textContent = adr;
      var cl = function () { o.remove(); document.removeEventListener('keydown', ky); }, ky = function (k) { if (k.key === 'Escape') cl(); };
      o.addEventListener('click', function (k) { if (k.target === o || k.target.tagName === 'BUTTON') cl(); }); document.addEventListener('keydown', ky);
      document.body.appendChild(o);
    }, true);

    /* 1 · last top-ups under the steps */
    var pp = f.querySelector('.paymentPanel'), hw = document.createElement('div'); hw.className = 'phx-thist';
    hw.innerHTML = '<div class="hh"><b>' + (RU ? 'Последние пополнения' : 'Latest top-ups') + '</b><a href="/transactions/?Filter%5Btype%5D=ADDFUNDS">' + (RU ? 'Вся история' : 'All history') + ' →</a></div><div class="hl"><div class="hm">' + (RU ? 'Загружаем…' : 'Loading…') + '</div></div>';
    if (pp) pp.appendChild(hw);
    var hist = function () {
      fetch('/transactions/?Filter%5Bfrom%5D=&Filter%5Bto%5D=&Filter%5Btype%5D=ADDFUNDS&Filter%5Bstatus%5D=0&page=1', { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (h) {
        var d = new DOMParser().parseFromString(h, 'text/html'), rows = [];
        [].slice.call(d.querySelectorAll('.historyTable .accordItem'), 0, 5).forEach(function (it) {
          var v = [].map.call(it.querySelectorAll('.accordTitle .item .cabValue'), function (x) { return x.textContent.replace(/\s+/g, ' ').trim(); });
          var st = v[5] || '', k = /complet|выполн|заверш|успеш/i.test(st) ? 'ok' : /cancel|отмен/i.test(st) ? 'no' : 'wt';
          rows.push('<div class="hr ' + k + '"><span class="dt"></span><b></b><i></i></div>'); rows.push([v[2] || '', v[3] || '', st]);
        });
        var hl = hw.querySelector('.hl'); if (!rows.length) { hl.innerHTML = '<div class="hm">' + (RU ? 'Пополнений пока нет' : 'No top-ups yet') + '</div>'; return; }
        hl.innerHTML = rows.filter(function (x) { return typeof x === 'string'; }).join('');
        var data = rows.filter(function (x) { return typeof x !== 'string'; });
        [].forEach.call(hl.querySelectorAll('.hr'), function (r, i) { r.querySelector('.dt').textContent = data[i][0]; r.querySelector('b').textContent = '+' + data[i][1]; r.querySelector('i').textContent = data[i][2]; });
      }).catch(function () { hw.querySelector('.hl').innerHTML = '<div class="hm">—</div>'; });
    };
    hist();

    /* 2 · live status in step 3: the page checks the balance every 30 s and shows the money the moment it lands */
    var s3 = f.querySelector('.phx-s3'), base = {}, sums = function (doc) { var m = {}; [].forEach.call(doc.querySelectorAll('label.currencyLabel[for]'), function (l) { m[l.getAttribute('for')] = { v: nm((l.querySelector('.sum') || {}).textContent), t: tx(l.querySelector('.sum')), c: tx(l.querySelector('.name')) }; }); return m; };
    base = sums(document);
    if (s3 && !s3.querySelector('.phx-live')) { var lv = document.createElement('div'); lv.className = 'phx-live'; lv.innerHTML = '<i></i><span>' + (RU ? 'Ожидаем поступление… проверяем каждые 30 сек' : 'Waiting for your transfer… checking every 30 s') + '</span>'; s3.appendChild(lv); }
    var poll = function () {
      if (document.hidden || !s3 || s3.classList.contains('phx-lock')) return;
      fetch('/wallets/', { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (h) {
        var m = sums(new DOMParser().parseFromString(h, 'text/html')), got = null;
        Object.keys(m).forEach(function (id) { if (base[id] && m[id].v > base[id].v + 1e-9 && !got) got = { id: id, d: m[id].v - base[id].v, c: m[id].c, t: m[id].t }; });
        if (!got) return;
        base = m;
        var l = f.querySelector('label.currencyLabel[for="' + got.id + '"] .sum'); if (l) l.textContent = got.t;
        var lv2 = s3.querySelector('.phx-live'); s3.classList.add('phx-got');
        lv2.innerHTML = '<i></i><span><b>✓ ' + (RU ? 'Зачислено' : 'Credited') + ' +' + (Math.round(got.d * 1e6) / 1e6) + ' ' + got.c + '</b></span><a href="/invest/">' + (RU ? 'Инвестировать' : 'Invest') + ' →</a>';
        hist(); try { var ck = f.querySelector('input[name=currency]:checked'); if (ck) ck.dispatchEvent(new Event('change', { bubbles: true })); } catch (e) {}
      }).catch(function () {});
    };
    setInterval(poll, 30000);
  })();

  /* ---------- «Вывод» extras: wallet with money chosen by default, empty wallets folded, 25/50/75 %, live check of the amount (the button works only for a valid amount),
     the payout address from «Платёжные данные», · $ for coins, last withdrawals, steps ticked as they are done. Nothing is sent by this code — only the site's own button sends. ---------- */
  (function () {
    if (location.pathname.indexOf('/withdraw/') !== 0) return;
    var f = document.getElementById('withdraw-form'); if (!f || f.__phxWd2) return; f.__phxWd2 = true;
    var tx = function (el) { return el ? el.textContent.replace(/\s+/g, ' ').trim() : ''; };
    var nm = function (s) { return parseFloat(String(s || '').replace(/[^0-9.]/g, '')) || 0; };
    var ex = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    var list = f.querySelector('.currenciesList'), amt = f.querySelector('#withdrawform-amount'), sb = f.querySelector('button[type=submit]');
    var radios = function () { return [].slice.call(f.querySelectorAll('input[name="WithdrawForm[id_wallet]"]')); };
    var lab = function (r) { return r && f.querySelector('label[for="' + r.id + '"]'); };
    var keyOf = function (l) { var im = l && l.querySelector('img'), m = /\/([A-Za-z0-9_]+)\.svg/.exec(im ? im.getAttribute('src') || '' : ''); return m ? m[1].toUpperCase() : ''; };
    var cur = function () { return f.querySelector('input[name="WithdrawForm[id_wallet]"]:checked'); };
    var stable = function (k) { return /^USD[TC]/.test(k); };

    /* 1 · open on the wallet that has money (stablecoins first, the biggest sum) */
    (function () {
      var c = cur(), cl = lab(c); if (c && nm((cl && cl.querySelector('.sum') || {}).textContent) > 0) return;
      var best = null, bv = 0;
      radios().forEach(function (r) { var l = lab(r), v = nm((l && l.querySelector('.sum') || {}).textContent), k = keyOf(l), w = stable(k) ? v * 1e6 : v; if (v > 0 && w > bv) { bv = w; best = l; } });
      if (!best) best = [].filter.call(f.querySelectorAll('label.currencyLabel'), function (l) { var im = l.querySelector('img'); return im && /USDT_BEP20/i.test(im.getAttribute('src') || ''); })[0] || null;
      if (best) { var sy = window.scrollY; best.click(); setTimeout(function () { if (Math.abs(window.scrollY - sy) > 2) window.scrollTo(0, sy); }, 60); }
    })();

    /* 2 · wallets with nothing on them fold behind «Другие валюты (N)» */
    var mq = window.matchMedia('(max-width:700px)');
    var fold = function () {
      if (!list) return;
      var bt = list.querySelector('.phx-zbtn'), all = [].slice.call(list.querySelectorAll('.currencyBtn')).map(function (b, i) { return [b, (+b.style.order || 0) * 1000 + i]; }).sort(function (x, y) { return x[1] - y[1]; }).map(function (x) { return x[0]; });
      var zs = all.filter(function (b, i) {
        var l = b.querySelector('.currencyLabel'), ck = l && f.querySelector('#' + CSS.escape(l.getAttribute('for') || 'x')), z = mq.matches && i >= 3 && !(ck && ck.checked);
        b.classList.toggle('phx-zf', z); return z;
      });
      var o = list.classList.contains('phx-zopen'), hs = list.querySelectorAll(':scope > .phx-cgh');
      if (hs[1]) hs[1].style.display = !o && zs.length && !all.some(function (b) { return !b.classList.contains('phx-zf') && (+b.style.order || 0) > 100; }) ? 'none' : '';
      if (!zs.length) { if (bt) bt.remove(); return; }
      if (!bt) { bt = document.createElement('button'); bt.type = 'button'; bt.className = 'phx-zbtn'; bt.addEventListener('click', function () { list.classList.toggle('phx-zopen'); fold(); }); }
      bt.textContent = o ? (RU ? 'Свернуть ▴' : 'Collapse ▴') : (RU ? 'Другие валюты' : 'Other currencies') + ' (' + zs.length + ') ▾';
      list.appendChild(bt);
    };
    if (mq.addEventListener) mq.addEventListener('change', fold);
    setTimeout(fold, 300); setTimeout(fold, 1000); setTimeout(fold, 2800);

    /* 3 · 25 / 50 / 75 % of the chosen wallet */
    var setAmt = function (v) { if (!amt) return; amt.value = v; amt.dispatchEvent(new Event('input', { bubbles: true })); amt.dispatchEvent(new Event('change', { bubbles: true })); amt.dispatchEvent(new Event('keyup', { bubbles: true })); };
    var bal = function () { var l = lab(cur()); return nm((l && l.querySelector('.sum') || {}).textContent) || nm(tx(document.getElementById('withdraw_balance'))); };
    var all = f.querySelector('.button_all');
    /* the site's «Всё» fills the amount without telling the form: recount «Вы получите» right after it */
    if (all && amt && !all.__phxAll) { all.__phxAll = 1; all.addEventListener('click', function () { setTimeout(function () { ['input', 'change', 'keyup'].forEach(function (e) { amt.dispatchEvent(new Event(e, { bubbles: true })); }); }, 30); }); }
    /* 4 · live check under the amount; the «Вывести» button works only for a valid amount */
    var hint = document.createElement('div'); hint.className = 'phx-hint'; var fi = amt && amt.closest('.formItem'); if (fi) fi.appendChild(hint);
    var PX = {}, price = function (k, cb) {
      var c = k.split('_')[0]; if (stable(k)) return cb(1); if (PX[c] != null) return cb(PX[c]);
      fetch('https://data-api.binance.vision/api/v3/ticker/price?symbol=' + c + 'USDT').then(function (r) { return r.json(); }).then(function (j) { PX[c] = parseFloat(j && j.price) || 0; cb(PX[c]); }).catch(function () { PX[c] = 0; cb(0); });
    };
    var usdEl = document.createElement('div'); usdEl.className = 'phx-usd2'; var gl = f.querySelector('.calcResultLine.phx-get'); if (gl) gl.appendChild(usdEl);
    var codeOk = function () { var bx = f.querySelectorAll('.codeInput input'); return bx.length && [].every.call(bx, function (i) { return /^\d$/.test(i.value); }); };
    var last = '';
    var check = function () {
      if (!amt) return;
      /* the amount can't go above the maximum (99,999): anything bigger is cut down to it */
      /* 04.12.2026: min / max come from the picked wallet itself (data-min / data-max) — the text under the field could still show another wallet's limit (USDT BEP20 showed 50 instead of 1) */
      var rw = cur(), dmn = rw && rw.dataset && rw.dataset.min !== undefined && rw.dataset.min !== '' ? parseFloat(rw.dataset.min) : NaN, dmx = rw && rw.dataset && rw.dataset.max !== undefined && rw.dataset.max !== '' ? parseFloat(rw.dataset.max) : NaN;
      var mx0 = !isNaN(dmx) ? dmx : nm(tx(document.getElementById('withdraw_max'))), v0 = parseFloat(String(amt.value).replace(',', '.')) || 0;
      if (mx0 && v0 > mx0) { amt.value = String(mx0); amt.dispatchEvent(new Event('input', { bubbles: true })); amt.dispatchEvent(new Event('change', { bubbles: true })); return; }
      var v = parseFloat(String(amt.value).replace(',', '.')) || 0, mn = !isNaN(dmn) ? dmn : nm(tx(document.getElementById('withdraw_min'))), mx = !isNaN(dmx) ? dmx : nm(tx(document.getElementById('withdraw_max'))), b = bal();
      var c = cur(), k = keyOf(lab(c)), unit = tx(f.querySelector('.phx-cur')) || k.split('_')[0];
      var st = '', cls = '', ok = false;
      if (!amt.value) st = '';
      else if (v <= 0) { st = RU ? 'Введите сумму больше нуля' : 'Enter an amount above zero'; cls = 'bad'; }
      else if (mn && v < mn) { st = (RU ? 'Меньше минимума ' : 'Below the minimum ') + mn + ' ' + unit; cls = 'bad'; }
      else if (v > b + 1e-9) { st = (RU ? 'Больше, чем на балансе (' : 'More than the balance (') + b + ' ' + unit + ')'; cls = 'bad'; }
      else if (mx && v > mx) { st = (RU ? 'Больше максимума ' : 'Above the maximum ') + mx.toLocaleString('en-US') + ' ' + unit; cls = 'bad'; }
      else { st = '✓ ' + (RU ? 'Можно выводить' : 'Ready to withdraw'); cls = 'ok'; ok = true; }
      var sig = st + '|' + cls; if (sig !== last) { last = sig; hint.className = 'phx-hint ' + cls; hint.textContent = st; }
      var sending = f.__phxSendT && Date.now() - f.__phxSendT < 8000;
      f.__phxOkW = ok;
      if (sb) { sb.disabled = !ok || !!sending; sb.classList.toggle('phx-off2', !ok); }
      /* 8 · steps ticked as they are done */
      var hs = f.querySelectorAll('.stepHead'); if (hs[0]) hs[0].classList.toggle('phx-done', !!c && b > 0); if (hs[1]) hs[1].classList.toggle('phx-done', ok && codeOk()); if (hs[2]) hs[2].classList.toggle('phx-done', ok && codeOk());
      f.classList.toggle('phx-ready', ok && codeOk());
      /* 6 · $ for coins */
      if (!stable(k) && v > 0) price(k, function (p) { usdEl.textContent = p > 0 ? '$' + (v * p >= 100 ? Math.round(v * p).toLocaleString('en-US') : (v * p).toFixed(2)) : ''; }); else usdEl.textContent = '';
    };
    if (amt) ['input', 'change', 'keyup'].forEach(function (e) { amt.addEventListener(e, check); });
    f.addEventListener('input', function (e) { if (e.target && e.target.closest && e.target.closest('.codeInput')) check(); });
    setInterval(check, 700); check();
    /* the site's own check still runs; this one only stops an obviously wrong amount from being sent */
    f.addEventListener('submit', function (e) { check(); if (sb && f.__phxOkW === false) { e.preventDefault(); e.stopPropagation(); amt && amt.focus(); } }, true);

    /* 5 · where the money goes: the address from «Платёжные данные» for this network */
    var dst = document.createElement('div'); dst.className = 'phx-dst'; var rl = f.querySelector('.resultList'); if (rl) rl.parentNode.insertBefore(dst, rl.nextSibling);
    var ADR = null, showDst = function () {
      var c = cur(), l = lab(c), k = keyOf(l); if (!ADR) { dst.innerHTML = '<span>' + (RU ? 'Адрес получения…' : 'Payout address…') + '</span>'; return; }
      var a = ADR[k];
      if (a && a.w) { var s = a.w.length > 18 ? a.w.slice(0, 8) + '…' + a.w.slice(-6) : a.w;
        dst.className = 'phx-dst ok'; dst.innerHTML = '<span>' + (RU ? 'Деньги уйдут на адрес' : 'Money goes to') + '</span><b title="' + ex(a.w) + '">' + ex(s) + '</b>' + (a.t ? '<em>tag ' + ex(a.t) + '</em>' : '') + '<a href="/payments/">' + (RU ? 'Изменить' : 'Change') + '</a>'; }
      else { dst.className = 'phx-dst no'; dst.innerHTML = '<span>⚠ ' + (RU ? 'Адрес для этой сети не указан' : 'No address set for this network') + '</span><a href="/payments/">' + (RU ? 'Указать в платёжных данных →' : 'Set it in Payment details →') + '</a>'; }
    };
    showDst();
    fetch('/payments/', { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (h) {
      var d = new DOMParser().parseFromString(h, 'text/html'), m = {};
      [].forEach.call(d.querySelectorAll('.paymentItem'), function (pi) {
        var im = pi.querySelector('img'), mm = /\/([A-Za-z0-9_]+)\.svg/.exec(im ? im.getAttribute('src') || '' : ''); if (!mm) return;
        var k = mm[1].toUpperCase(), w = pi.querySelector('input[name$="[wallet]"]'), t = pi.querySelector('input[name$="[tag]"]');
        if (w) m[k] = Object.assign(m[k] || {}, { w: (w.value || '').trim() }); if (t) m[k] = Object.assign(m[k] || {}, { t: (t.value || '').trim() });
      });
      /* the tag field may sit in its own block right after the wallet one */
      ADR = m; showDst();
    }).catch(function () { dst.innerHTML = ''; });

    f.addEventListener('change', function (e) { if (e.target && e.target.name === 'WithdrawForm[id_wallet]') setTimeout(function () { fold(); showDst(); check(); }, 60); });

    /* 9 · memo under the finance code (fills the empty space of step 2): network check, balance left after, where the status shows, keep the code secret */
    var p2 = amt && amt.closest('.cabPanel');
    if (p2 && !p2.querySelector('.phx-memo')) {
      var NET = { BEP20: 'BNB Smart Chain (BEP20)', TRC20: 'Tron (TRC20)', ERC20: 'Ethereum (ERC20)', SOL: 'Solana', TON: 'TON', POLYGON: 'Polygon', MATIC: 'Polygon', BTC: 'Bitcoin', LTC: 'Litecoin', TRX: 'Tron', ETH: 'Ethereum', BNB: 'BNB Smart Chain' };
      var mo = document.createElement('div'); mo.className = 'phx-memo';
      mo.innerHTML = '<div class="mt">' + (RU ? 'Памятка перед выводом' : 'Before you withdraw') + '</div>' +
        '<div class="mi n"><i>⇄</i><div><b>' + (RU ? 'Проверьте сеть кошелька' : 'Check the wallet network') + '</b><span class="mn"></span></div></div>' +
        '<div class="mi a"><i>$</i><div><b>' + (RU ? 'Останется после вывода' : 'Left after the withdrawal') + '</b><span class="ma"></span></div></div>' +
        '<div class="mi s"><i>⏱</i><div><b>' + (RU ? 'Сроки и статус' : 'Timing and status') + '</b><span>' + (RU ? 'Заявка сразу появится в «Последних выводах» справа и в Истории — там виден её статус.' : 'The request shows at once in «Latest withdrawals» on the right and in History, with its status.') + '</span></div></div>' +
        '<div class="mi k"><i>🔒</i><div><b>' + (RU ? 'Забыли финансовый код?' : 'Forgot the finance code?') + '</b><span>' + (RU ? 'Замена кода делается через техподдержку — напишите в чат поддержки.' : 'The code is changed through tech support — write to the support chat.') + '</span></div></div>';
      p2.appendChild(mo);
      var mUpd = function () {
        var k = keyOf(lab(cur())), ps = k.split('_'), n = ps[1] || ps[0], unit = tx(f.querySelector('.phx-cur')) || ps[0];
        var nt = (RU ? 'Адрес получателя должен быть в сети ' : 'The receiving address must be on ') + (NET[n] || n) + (RU ? '. В другой сети перевод может потеряться.' : '. In another network the transfer can be lost.');
        var v = parseFloat(String(amt.value).replace(',', '.')) || 0, b = bal(), r = b - v, d = stable(k) ? 2 : 6, F = function (x) { return x.toLocaleString('en-US', { maximumFractionDigits: d }); };
        var bad = v > 0 && r < -1e-9;
        var at = bad ? F(b) + ' ' + unit + (RU ? ' — сумма больше баланса' : ' — the amount is above the balance') : v > 0 ? F(Math.max(0, r)) + ' ' + unit + (RU ? ' (сейчас ' : ' (now ') + F(b) + ')' : F(b) + ' ' + unit;
        var mn = mo.querySelector('.mn'), ma = mo.querySelector('.ma'); if (mn.textContent !== nt) mn.textContent = nt; if (ma.textContent !== at) ma.textContent = at;
        mo.querySelector('.mi.a').classList.toggle('bad', bad);
      };
      mUpd(); setInterval(mUpd, 700);
    }

    /* 7 · last withdrawals under step 3 */
    var p3 = sb && sb.closest('.cabPanel'), hw = document.createElement('div'); hw.className = 'phx-thist';
    hw.innerHTML = '<div class="hh"><b>' + (RU ? 'Последние выводы' : 'Latest withdrawals') + '</b><a href="/transactions/?Filter%5Btype%5D=WITHDRAW">' + (RU ? 'Вся история' : 'All history') + ' →</a></div><div class="hl"><div class="hm">' + (RU ? 'Загружаем…' : 'Loading…') + '</div></div>';
    if (p3) p3.appendChild(hw);
    fetch('/transactions/?Filter%5Bfrom%5D=&Filter%5Bto%5D=&Filter%5Btype%5D=WITHDRAW&Filter%5Bstatus%5D=0&page=1', { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (h) {
      var d = new DOMParser().parseFromString(h, 'text/html'), hl = hw.querySelector('.hl'), its = [].slice.call(d.querySelectorAll('.historyTable .accordItem'), 0, 5);
      if (!its.length) { hl.innerHTML = '<div class="hm">' + (RU ? 'Выводов пока нет' : 'No withdrawals yet') + '</div>'; return; }
      hl.innerHTML = '';
      its.forEach(function (it) {
        var v = [].map.call(it.querySelectorAll('.accordTitle .item .cabValue'), function (x) { return x.textContent.replace(/\s+/g, ' ').trim(); });
        var st = v[5] || '', k = /complet|выполн|заверш|успеш/i.test(st) ? 'ok' : /cancel|отмен/i.test(st) ? 'no' : 'wt';
        var r = document.createElement('div'); r.className = 'hr ' + k; r.innerHTML = '<span class="dt"></span><b></b><i></i>';
        r.querySelector('.dt').textContent = v[2] || ''; r.querySelector('b').textContent = '−' + (v[3] || ''); r.querySelector('i').textContent = st; hl.appendChild(r); if (window.__phxWst) hl.appendChild(window.__phxWst(it));
      });
    }).catch(function () { hw.querySelector('.hl').innerHTML = '<div class="hm">—</div>'; });
  })();

  /* ---------- «Инвестировать» extras: empty currencies folded, Мин/25/50/Макс, live check of the amount (Invest works only for a valid amount),
     plan bar on top, capital return date, · $ for coins, confirmation before investing, what is already in each plan. The calculation stays the site's own. ---------- */
  (function () {
    if (location.pathname.indexOf('/invest/') !== 0) return;
    var root = document.querySelector('.planTabs'); if (!root || root.__phxInv2) return; root.__phxInv2 = true;
    var tx = function (el) { return el ? el.textContent.replace(/\s+/g, ' ').trim() : ''; };
    var nm = function (s) { var v = parseFloat(String(s || '').replace(/[^0-9.\-]/g, '')); return isFinite(v) ? v : 0; };
    var forms = [].slice.call(document.querySelectorAll('form.planListCard, form.tarifCard'));
    var stable = function (c) { return /^(USDT|USDC|USD)$/i.test(c || ''); };
    var selOf = function (fm) { return fm.querySelector('.paymentSelect select'); };
    var curOf = function (fm) { var s = selOf(fm), o = s && s.options[s.selectedIndex]; return o ? (o.getAttribute('data-currency') || tx(o)).trim() : 'USDT'; };
    var balOf = function (fm) { var s = selOf(fm), o = s && s.options[s.selectedIndex]; return o ? nm(o.getAttribute('data-sum')) : 0; };
    var inpOf = function (fm) { return fm.querySelector('input[name="DepositForm[amount]"]'); };
    var lim = function (fm) { var i = inpOf(fm); return { mn: nm(i && i.getAttribute('min')), mx: nm(i && i.getAttribute('max')) }; };
    var F = function (v, c) { var two = stable(c); return v.toLocaleString('en-US', { minimumFractionDigits: two ? 2 : 0, maximumFractionDigits: two ? 2 : 6 }); };
    var nameOf = function (fm) { return tx(fm.querySelector('.planHead .name')); };
    var setAmt = function (fm, v) { var i = inpOf(fm); if (!i) return; i.value = v; ['input', 'change', 'keyup'].forEach(function (e) { i.dispatchEvent(new Event(e, { bubbles: true })); }); };

    /* term → capital return date (working days skip Sat/Sun) */
    var termOf = function (fm) {
      var vs = [].map.call(fm.querySelectorAll('.planCharItem .value'), tx), t = null;
      vs.some(function (v) { var m = /(\d+)\s*(\D{0,30})/.exec(v); if (m && /day|дн|дне|день|tag|día|dia|jour|gün|giorn|hari|ngày|วัน|天|日/i.test(m[2])) { t = { n: +m[1], w: !/^(vacuum|skyline|immortal|radiance|aurora|eternity)$/i.test(nameOf(fm)) /* 04.12.2026: every plan accrues on working days only — 13.12.2026: the New Year plans every day */ }; return true; } return false; });
      return t;
    };
    /* 13.12.2026: the old plans (all but the New Year ones) accrue from 15.01.2027 — their dates count from there */
    var ACC0 = new Date(2027, 0, 15), oldOf = function (fm) { return Date.now() < ACC0.getTime() && !/^(vacuum|skyline|immortal|radiance|aurora|eternity)$/i.test(nameOf(fm)); };
    var retDate = function (t, late) {
      var d = late ? new Date(2027, 0, 14) : new Date(); if (!t) return null;
      if (!t.w) { d.setDate(d.getDate() + t.n); return d; }
      var k = 0; while (k < t.n) { d.setDate(d.getDate() + 1); var w = d.getDay(); if (w !== 0 && w !== 6) k++; }
      return d;
    };
    var dS = function (d) { return ('0' + d.getDate()).slice(-2) + '.' + ('0' + (d.getMonth() + 1)).slice(-2) + '.' + d.getFullYear(); };
    /* plans where the deposit is paid out inside the accruals (no capital at the end) */
    var incOf = function (fm) { var it = fm.querySelector('.planCharItem .icon-refresh'), v = it && it.closest('.planCharItem'); return !!v && /includ|включ|входит|enthalt|inclu|dahil|termasuk|包含|含ま/i.test(tx(v.querySelector('.value'))); };
    var dW = function (t) { if (!t) return ''; if (RU) { var n = t.n % 100, k = t.n % 10, w = (n > 10 && n < 20) ? 'дней' : k === 1 ? 'день' : (k > 1 && k < 5) ? 'дня' : 'дней'; return t.n + ' ' + (t.w ? (k === 1 && !(n > 10 && n < 20) ? 'рабочий ' : 'рабочих ') : '') + w; } return t.n + (t.w ? ' working' : '') + ' days'; };

    /* coin prices for · $ */
    var PX = {}, price = function (c, cb) {
      if (stable(c)) return cb(1); if (PX[c] != null) return cb(PX[c]);
      fetch('https://data-api.binance.vision/api/v3/ticker/price?symbol=' + c + 'USDT').then(function (r) { return r.json(); }).then(function (j) { PX[c] = parseFloat(j && j.price) || 0; cb(PX[c]); }).catch(function () { PX[c] = 0; cb(0); });
    };

    forms.forEach(function (fm) {
      var cf = fm.querySelector('.cardForm'), inp = inpOf(fm), sel = selOf(fm), sb = fm.querySelector('button[type=submit]'); if (!cf || !inp) return;

      /* 1 · currencies: open on the wallet with money; empty ones folded behind «Другие валюты (N)» */
      var g = cf.querySelector('.phx-cur'), tg = g && g.querySelector('.phx-ctg');
      if (sel && g && !(balOf(fm) > 0)) {
        var best = null, bv = 0;
        [].forEach.call(sel.options, function (o) { var v = nm(o.getAttribute('data-sum')), c = (o.getAttribute('data-currency') || '').trim(), w = stable(c) ? v * 1e6 : v; if (v > 0 && w > bv) { bv = w; best = o; } });
        if (best) { var bb = g.querySelector('button[data-v="' + best.value + '"]'); if (bb) bb.click(); }
        else { var b20 = [].filter.call(g.querySelectorAll('button[data-v]'), function (b) { return /USDT/i.test(b.textContent) && /BEP-?20/i.test(b.textContent); })[0]; if (b20 && !b20.classList.contains('on')) b20.click(); }
      }
      if (g && tg) {
        g.classList.add('phx-fz');
        var mob = window.matchMedia('(max-width:700px)');
        var tgS = function () {
          /* computer: every currency open; phone: the first 3 (and the chosen one), the rest behind «Другие валюты» */
          var bs = [].filter.call(g.children, function (b) { return b.tagName === 'BUTTON' && b !== tg; }).map(function (b, i) { return [b, (+b.style.order || 0) * 1000 + i]; }).sort(function (x, y) { return x[1] - y[1]; }).map(function (x) { return x[0]; });
          var hb = bs.filter(function (b, i) { var h = mob.matches && i >= 3 && !b.classList.contains('on'); b.classList.toggle('phx-mh', h); return h; }), hid = hb.length;
          var o = g.classList.contains('open');
          tg.style.display = hid ? '' : 'none';
          tg.textContent = o ? (RU ? 'Свернуть ▴' : 'Collapse ▴') : (RU ? 'Другие валюты' : 'Other currencies') + ' (' + hid + ') ▾';
          var hs = g.querySelectorAll(':scope > .phx-cgh');
          if (hs[1]) hs[1].classList.toggle('phx-hz', !o && hid > 0 && !bs.some(function (b) { return !b.classList.contains('phx-mh') && (+b.style.order || 0) > 100; }));
        };
        g.addEventListener('click', function () { setTimeout(tgS, 0); }); if (mob.addEventListener) mob.addEventListener('change', tgS); sel && sel.addEventListener('change', function () { setTimeout(tgS, 0); });
        tgS(); setTimeout(tgS, 1000); setTimeout(tgS, 2800);
      }

      /* 2 · Мин / Макс */
      var ac = cf.querySelector('.amountContainer');
      if (ac && !cf.querySelector('.phx-ipct')) {
        var pw = document.createElement('div'); pw.className = 'phx-ipct';
        [['min', RU ? 'Мин' : 'Min'], ['max', RU ? 'Макс' : 'Max']].forEach(function (p) {
          var b = document.createElement('button'); b.type = 'button'; b.textContent = p[1]; if (p[0] === 'max') cf.__phxMx = b;
          b.addEventListener('click', function () {
            var L = lim(fm), bal = balOf(fm), c = curOf(fm), d = stable(c) ? 100 : 1e6, v;
            if (p[0] === 'min') v = L.mn; else if (p[0] === 'max') v = L.mx ? Math.min(L.mx, bal) : bal; else v = bal * p[0] / 100;
            if (p[0] !== 'min' && L.mn && v < L.mn) v = L.mn; if (L.mx && v > L.mx) v = L.mx;
            v = Math.floor(v * d) / d; setAmt(fm, String(v)); chk();
          });
          pw.appendChild(b);
        });
        ac.parentNode.insertBefore(pw, ac.nextSibling);
      }

      /* 3 · live check; Invest works only for a valid amount */
      var hint = document.createElement('div'); hint.className = 'phx-ihint'; var pwE = cf.querySelector('.phx-ipct'); (pwE || ac).parentNode.insertBefore(hint, (pwE || ac).nextSibling);
      var okNow = true, last = '';
      var chk = function () {
        var v = parseFloat(String(inp.value).replace(',', '.')) || 0, L = lim(fm), bal = balOf(fm), c = curOf(fm), st = '', cls = '', ok = false;
        /* «Макс» shows what it will put: the plan's maximum when the balance is bigger */
        if (cf.__phxMx) { var mxv = L.mx && bal > L.mx ? L.mx : bal, capd = !!(L.mx && bal > L.mx); cf.__phxMx.textContent = (RU ? 'Макс' : 'Max') + (mxv > 0 ? ' · ' + F(mxv, c) : ''); cf.__phxMx.title = capd ? (RU ? 'Максимум этого плана' : 'This plan\'s maximum') : (RU ? 'Весь баланс' : 'The whole balance'); }
        if (!inp.value || v <= 0) { st = RU ? 'Введите сумму' : 'Enter an amount'; cls = 'bad'; }
        else if (L.mn && v < L.mn - 1e-9) { st = (RU ? 'Меньше минимума плана: ' : 'Below the plan minimum: ') + F(L.mn, c) + ' ' + c; cls = 'bad'; }
        else if (L.mx && v > L.mx + 1e-9) { st = (RU ? 'Больше максимума плана: ' : 'Above the plan maximum: ') + F(L.mx, c) + ' ' + c; cls = 'bad'; }
        else if (v > bal + 1e-9) { st = (RU ? 'Не хватает на балансе ' : 'Not enough on the balance: ') + F(v - bal, c) + ' ' + c + ' · '; cls = 'bad'; }
        else { st = '✓ ' + (RU ? 'Сумма подходит' : 'The amount fits') + (L.mx && Math.abs(v - L.mx) < 1e-9 && bal > L.mx ? (RU ? ' · это максимум плана ' : ' · this is the plan maximum ') + F(L.mx, c) + ' ' + c : ''); cls = 'ok'; ok = true; }
        var sig = st + cls; if (sig !== last) {
          last = sig; hint.className = 'phx-ihint ' + cls; hint.textContent = st;
          if (cls === 'bad' && v > bal + 1e-9 && !(L.mx && v > L.mx + 1e-9) && !(L.mn && v < L.mn - 1e-9)) { var a = document.createElement('a'); a.href = '/wallets/'; a.textContent = (RU ? 'Пополнить' : 'Top up') + ' →'; hint.appendChild(a); }
        }
        okNow = ok; if (sb) { sb.classList.toggle('phx-off2', !ok); sb.setAttribute('aria-disabled', ok ? 'false' : 'true'); }
        ret(); usd();
      };

      /* 5 · capital return date */
      var t = termOf(fm), btnP = sb && sb.closest('.btnParent'), rt = document.createElement('div'); rt.className = 'phx-ret';
      if (t && btnP) btnP.parentNode.insertBefore(rt, btnP);
      var ret = function () {
        if (!t) return; var lt = oldOf(fm), d = retDate(t, lt);
        var h = '<span>' + (RU ? 'Старт' : 'Start') + ' <b>' + (RU ? 'сегодня' : 'today') + '</b>' + (lt ? (RU ? ' · начисления с <b>15.01.2027</b>' : ' · accruals from <b>15.01.2027</b>') : '') + '</span><i>→</i><span>' + (incOf(fm) ? (RU ? 'последнее начисление' : 'last accrual') : (RU ? 'капитал вернётся' : 'capital returns')) + ' <b>' + dS(d) + '</b></span><em>' + dW(t) + '</em>'; /* 13.12.2026: no «Возврат капитала: В конце начислений» line — the plan card already says it */
        if (rt.__h !== h) { rt.__h = h; rt.innerHTML = h; }
      };

      /* 6 · $ for coins under the total */
      var tot = fm.querySelector('[data-profitall2]'), tl = tot && tot.closest('.calcResultLine'), ue = document.createElement('div'); ue.className = 'phx-iusd'; if (tl) tl.appendChild(ue);
      var usd = function () {
        var c = curOf(fm); if (stable(c) || !tot) { ue.textContent = ''; return; }
        var v = nm(tot.textContent); price(c, function (p) { ue.textContent = p > 0 && v > 0 ? '$' + (v * p >= 100 ? Math.round(v * p).toLocaleString('en-US') : (v * p).toFixed(2)) : ''; });
      };

      ['input', 'change', 'keyup'].forEach(function (e) { inp.addEventListener(e, chk); }); sel && sel.addEventListener('change', function () { setTimeout(chk, 80); });
      setInterval(chk, 900); setTimeout(chk, 300);
      fm.__phxChk = function () { chk(); return okNow; };
    });

    /* 7 · confirmation before investing (document-level capture: runs before the site's own submit code) */
    var ov = null, askFor = null;
    var ask = function (fm) {
      if (!ov) {
        ov = document.createElement('div'); ov.className = 'phx-iok';
        ov.innerHTML = '<div class="bx"><div class="hd"></div><div class="rw"></div><div class="bt"><button type="button" class="no"></button><button type="button" class="yes"></button></div></div>';
        document.body.appendChild(ov);
        ov.addEventListener('click', function (e) { if (e.target === ov || e.target.classList.contains('no')) { ov.classList.remove('on'); askFor = null; } });
        ov.querySelector('.yes').addEventListener('click', function () {
          var f = askFor; ov.classList.remove('on'); askFor = null; if (!f) return;
          f.__phxOk = true; var b = f.querySelector('button[type=submit]');
          /* 04.12.2026: the 8-s «no second sending» window starts from the confirmation — a new click right after it is ignored (no double deposit) */
          f.__phxSendT = Date.now(); if (b) { b.classList.add('phx-sending'); setTimeout(function () { b.classList.remove('phx-sending'); }, 8000); }
          f.__phxProg = true; try { f.requestSubmit ? f.requestSubmit(b || undefined) : (b ? b.click() : f.submit()); } catch (e) { b ? b.click() : f.submit(); } f.__phxProg = false;
          setTimeout(function () { f.__phxOk = false; }, 8000);
        });
      }
      var c = curOf(fm), v = parseFloat(String((inpOf(fm) || {}).value || '').replace(',', '.')) || 0, t = termOf(fm), d = retDate(t, oldOf(fm)) /* 14.12.2026: old plans count from 15.01.2027 */, inc = incOf(fm);
      /* % a day from the plan's figures, then the example: a day, for the whole term, and the total back */
      var pd = 0; [].some.call(fm.querySelectorAll('.planCharItem .value'), function (x) { var m = /([\d.,]+)\s*%/.exec(tx(x)); if (m) { pd = parseFloat(m[1].replace(',', '.')) || 0; return true; } return false; });
      if (!pd) { var mh = /([\d.,]+)\s*%/.exec(tx(fm.querySelector('.planHead .profit'))); if (mh) pd = (parseFloat(mh[1].replace(',', '.')) || 0) / (/total|всего|итого/i.test(tx(fm.querySelector('.planHead .profit'))) && t ? t.n : 1); }
      /* plans with a range (Nova 0.7-2.2% a day …): show the whole range, not only the lowest figure */
      var rg = /([\d.,]+)\s*%?\s*[-–—]\s*([\d.,]+)\s*%/.exec(tx(fm.querySelector('.planHead .profit'))), pd2 = 0;
      if (rg) { pd = parseFloat(rg[1].replace(',', '.')) || pd; pd2 = parseFloat(rg[2].replace(',', '.')) || 0; }
      var day = v * pd / 100, all = t ? day * t.n : 0, back = inc ? all : all + v;
      var day2 = v * pd2 / 100, all2 = t ? day2 * t.n : 0, back2 = inc ? all2 : all2 + v;
      var so = selOf(fm), oo = so && so.options[so.selectedIndex], net = oo ? tx(oo).replace(c, '').replace(/[\d.,\s]+$/, '').trim() : '';
      /* first accrual: in 24 h, Monday if that falls on a weekend; times shown in the visitor's own clock */
      var lon = function (ms) { var p = {}; new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date(ms)).forEach(function (x) { p[x.type] = x.value; }); return p; };
      var fa = Date.now() + 864e5, wd = new Date(fa).getUTCDay(); if (!/^(vacuum|skyline|immortal|radiance|aurora|eternity)$/i.test(nameOf(fm))) { if (wd === 6) fa += 2 * 864e5; else if (wd === 0) fa += 864e5; } /* New Year plans: every day, weekends too */
      var fp = lon(fa), faS = fp.day + '.' + fp.month + ' ' + fp.hour + ':' + fp.minute; if (oldOf(fm)) faS = '15.01.2027'; /* 14.12.2026: old plans accrue from 15.01.2027 */
      var im = fm.querySelector('.imageContainer img, img'), src = im ? (im.currentSrc || im.src) : '';
      var bx = ov.querySelector('.bx'); bx.classList.add('phx-ik2');
      bx.querySelector('.hd').innerHTML = '<div class="pic"></div><div class="pt"><small></small><b></b><span></span></div>';
      var pic = bx.querySelector('.pic'); if (src) pic.style.backgroundImage = 'url("' + src.replace(/"/g, '%22') + '")'; if (im && /plan-alfa/.test(src)) pic.classList.add('alfa');
      bx.querySelector('.pt small').textContent = RU ? 'Подтвердите инвестицию' : 'Confirm the investment';
      bx.querySelector('.pt b').textContent = nameOf(fm);
      bx.querySelector('.pt span').textContent = (pd ? (pd2 ? pd + '–' + pd2 : pd) + (RU ? '% в день' : '% a day') : '') + (t ? ' · ' + dW(t) : '');
      var rw = bx.querySelector('.rw'); rw.innerHTML = '';
      var am = document.createElement('div'); am.className = 'am'; am.innerHTML = '<span></span><b></b><em></em>';
      am.querySelector('span').textContent = RU ? 'Сумма инвестиции' : 'Investment amount'; am.querySelector('b').textContent = F(v, c) + ' ' + c; am.querySelector('em').textContent = net ? (RU ? 'с баланса ' : 'from ') + c + ' ' + net : '';
      rw.appendChild(am);
      var tl = document.createElement('div'); tl.className = 'tl3';
      [[RU ? 'В день' : 'A day', '+' + F(day, c) + (pd2 ? ' – ' + F(day2, c) : '')], [RU ? 'За весь период' : 'For the whole period', '+' + F(all, c) + (pd2 ? ' – ' + F(all2, c) : '')], [inc ? (RU ? 'Итог' : 'Total') : (RU ? 'Итог с капиталом' : 'Total with capital'), F(back, c) + (pd2 ? ' – ' + F(back2, c) : '')]].forEach(function (x, i) { var e = document.createElement('div'); if (i === 2) e.className = 'hi'; e.innerHTML = '<span></span><b></b>'; e.querySelector('span').textContent = x[0]; e.querySelector('b').textContent = x[1] + ' ' + c; tl.appendChild(e); });
      rw.appendChild(tl);
      var ln = document.createElement('div'); ln.className = 'tln';
      ln.innerHTML = '<div><i></i><span></span><b></b></div><div><i></i><span></span><b></b></div><div><i></i><span></span><b></b></div>';
      var nowS = function () { var q2 = lon(Date.now()); return q2.day + '.' + q2.month + ' ' + q2.hour + ':' + q2.minute; };
      var L3 = [[RU ? 'Старт' : 'Start', nowS()], [RU ? 'Первое начисление' : 'First accrual', '' + faS], [inc ? (RU ? 'Последнее начисление' : 'Last accrual') : (RU ? 'Возврат капитала' : 'Capital back'), d ? '' + dS(d) : '—']];
      [].forEach.call(ln.children, function (e, i) { e.querySelector('span').textContent = L3[i][0]; e.querySelector('b').textContent = L3[i][1]; });
      rw.appendChild(ln);
      /* «Старт» shows the current time (London) and keeps it fresh while the window is open */
      var nwb = ln.children[0].querySelector('b'), nwT = setInterval(function () { if (!document.body.contains(nwb)) return clearInterval(nwT); nwb.textContent = nowS(); }, 10000);
      /* 13.12.2026: the New Year plans accrue every day — no «кроме выходных» for them */
      var nyP = /^(vacuum|skyline|immortal|radiance|aurora|eternity)$/i.test(nameOf(fm)), nt = document.createElement('div'); nt.className = 'nt'; nt.textContent = RU ? 'Начисления каждые 24 часа' + (nyP ? '' : ', кроме выходных') : 'Accruals every 24 hours' + (nyP ? '' : ' except weekends'); if (/^(aurora|eternity)$/i.test(nameOf(fm))) nt.textContent += RU ? ' · вывод — в конце срока' : ' · withdrawal at the end of the term';
      rw.appendChild(nt);
      ov.querySelector('.no').textContent = RU ? 'Отмена' : 'Cancel'; ov.querySelector('.yes').textContent = (RU ? 'Подтвердить' : 'Confirm') + ' →';
      askFor = fm; ov.classList.add('on');
    };
    window.__phxInvAsk = function (i) { var fm = forms[i || 0]; if (fm) ask(fm); };
    document.addEventListener('submit', function (e) {
      var fm = e.target; if (forms.indexOf(fm) < 0 || fm.__phxOk) return;
      e.preventDefault(); e.stopPropagation(); if (e.stopImmediatePropagation) e.stopImmediatePropagation();
      if (fm.__phxChk && !fm.__phxChk()) { var i = inpOf(fm); i && i.focus(); return; }
      ask(fm);
    }, true);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && ov && ov.classList.contains('on')) { ov.classList.remove('on'); askFor = null; } });

    /* 4 · plan bar on top of each tab: name, % a day, enough money or how much is missing; click scrolls to the plan */
    [].forEach.call(root.querySelectorAll('.tabsContent > .tabContent'), function (pane) {
      var fs = forms.filter(function (f) { return pane.contains(f); }); if (fs.length < 2 || pane.querySelector('.phx-pbar')) return;
      var bar = document.createElement('div'); bar.className = 'phx-pbar';
      fs.forEach(function (fm) {
        var a = document.createElement('button'); a.type = 'button'; a.innerHTML = '<b></b><span></span><em></em>';
        a.querySelector('b').textContent = nameOf(fm); a.querySelector('span').textContent = tx(fm.querySelector('.planHead .profit')).replace(/^\(|\)$/g, '');
        a.addEventListener('click', function () { var y = fm.getBoundingClientRect().top + window.scrollY - 90; window.scrollTo({ top: y, behavior: 'smooth' }); fm.classList.add('phx-pflash'); setTimeout(function () { fm.classList.remove('phx-pflash'); }, 1600); });
        fm.__phxChip = a; bar.appendChild(a);
      });
      pane.insertBefore(bar, pane.firstChild);
    });
    var chips = function () {
      forms.forEach(function (fm) {
        var a = fm.__phxChip; if (!a) return; var L = lim(fm), bal = balOf(fm), c = curOf(fm), em = a.querySelector('em'), s, k;
        if (!L.mn || bal >= L.mn) { s = '✓ ' + (RU ? 'доступен' : 'available'); k = 'ok'; } else { s = (RU ? 'не хватает ' : 'short by ') + F(L.mn - bal, c) + ' ' + c; k = 'no'; }
        if (em.textContent !== s) em.textContent = s; a.classList.toggle('ok', k === 'ok'); a.classList.toggle('no', k === 'no');
      });
    };
    chips(); setInterval(chips, 2000);

    /* 8 · what is already working in each plan (open deposits) */
    fetch('/deposits/', { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (h) {
      var d = new DOMParser().parseFromString(h, 'text/html'), m = {};
      [].forEach.call(d.querySelectorAll('#assets-active .assetsCard'), function (c) {
        var n = tx(c.querySelector('.planHead .name')).toLowerCase(), hi = c.querySelectorAll('.headInfo .planCharItem'), dv = tx(hi[1] && hi[1].querySelector('.value')), cur = (dv.split(' ').pop() || '').toUpperCase();
        if (!n) return; var x = m[n] = m[n] || { n: 0, s: {} }; x.n++; x.s[cur] = (x.s[cur] || 0) + nm(dv);
      });
      forms.forEach(function (fm) {
        var x = m[nameOf(fm).toLowerCase()], cf = fm.querySelector('.cardForm'); if (!cf || cf.querySelector('.phx-mine')) return;
        var e = document.createElement('a'); e.className = 'phx-mine' + (x ? '' : ' none'); e.href = '/deposits/';
        if (x) {
          var w = RU ? (function (n) { var a = n % 100, k = n % 10; return (a > 10 && a < 20) ? 'депозитов' : k === 1 ? 'депозит' : (k > 1 && k < 5) ? 'депозита' : 'депозитов'; })(x.n) : (x.n === 1 ? 'deposit' : 'deposits');
          e.innerHTML = '<i></i><span></span><b></b>'; e.querySelector('span').textContent = (RU ? 'Уже в этом плане: ' : 'Already in this plan: ') + x.n + ' ' + w;
          e.querySelector('b').textContent = Object.keys(x.s).map(function (k) { return F(x.s[k], k) + ' ' + k; }).join(' + ') + ' →';
        } else { e.innerHTML = '<i></i><span></span>'; e.querySelector('span').textContent = RU ? 'В этом плане у вас пока нет депозитов' : 'No deposits in this plan yet'; }
        cf.insertBefore(e, cf.firstChild);
      });
    }).catch(function () {});
  })();

  /* ---------- «Мои активы» extras: summary tiles, capital returns by month, cards / list view, filter by plan, payback per deposit,
     «Повторить в этом плане», weekends marked on the earnings chart, report for Excel. Only reads the page; nothing is changed on the account. ---------- */
  (function () {
    if (location.pathname.indexOf('/deposits/') !== 0) return;
    var tabs = document.querySelector('.cabContent .assetsTabs'); if (!tabs || tabs.__phxDx || !tabs.querySelector('.assetsCard')) return; tabs.__phxDx = true;
    var tx = function (el) { return el ? el.textContent.replace(/\s+/g, ' ').trim() : ''; };
    var nm = function (s) { return parseFloat(String(s || '').replace(/[^0-9.]/g, '')) || 0; };
    var pd = function (v) { var m = /^(\d{1,2})\.(\d{1,2})\.(\d{4})(?:\s+(\d{1,2}):(\d{2}))?/.exec(v || ''); return m ? new Date(+m[3], +m[2] - 1, +m[1], +(m[4] || 0), +(m[5] || 0)) : null; };
    var F = function (v) { return (Math.round(v * 100) / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };
    var two = function (v) { return (v < 10 ? '0' : '') + v; };
    var MON = RU ? ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'] : ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    var W = function (n) { if (!RU) return n === 1 ? 'deposit' : 'deposits'; var a = n % 100, k = n % 10; return (a > 10 && a < 20) ? 'депозитов' : k === 1 ? 'депозит' : (k > 1 && k < 5) ? 'депозита' : 'депозитов'; };
    var T = RU ? { inw: 'В работе', got: 'Уже получено', will: 'Будет получено', nx: 'Следующее начисление', cal: 'Возврат капитала по месяцам', cards: 'Карточки', list: 'Список', all: 'Все', rep: 'Скачать отчёт', pb: 'Окупилось', pbo: 'Вложенное уже вернулось', of: 'вложенного', rp: 'Повторить в этом плане', we: 'вых.', wet: 'выходной', in: 'через', dd: 'дн.', none: 'Нет активных депозитов', cols: ['План', 'Статус', 'Сумма', 'Валюта', 'Открыт', 'Закрытие', 'Получено', 'Будет получено', 'Окупаемость %'], on: 'Активен', off: 'Завершён' }
      : { inw: 'Invested', got: 'Received', will: 'To be received', nx: 'Next accrual', cal: 'Capital returns by month', cards: 'Cards', list: 'List', all: 'All', rep: 'Download report', pb: 'Paid back', pbo: 'The deposit has already paid itself back', of: 'of the deposit', rp: 'Repeat in this plan', we: 'off', wet: 'weekend', in: 'in', dd: 'd', none: 'No active deposits', cols: ['Plan', 'Status', 'Amount', 'Currency', 'Opened', 'Closes', 'Received', 'To be received', 'Payback %'], on: 'Active', off: 'Closed' };

    /* read every deposit once */
    var D = [];
    [].forEach.call(tabs.querySelectorAll('.tabContent'), function (p) {
      var on = /active$/.test(p.id) && !/not-active/.test(p.id);
      [].forEach.call(p.querySelectorAll('.assetsCard'), function (c) {
        var its = c.querySelectorAll('.charsList .planCharItem'), hi = c.querySelectorAll('.headInfo .planCharItem'), v = function (el) { return tx(el && el.querySelector('.value')); };
        var dep = v(hi[1]), cur = (dep.split(' ').pop() || '').toUpperCase(), tm = c.querySelector('.timer[data-end]');
        var x = { c: c, p: p, on: on, name: tx(c.querySelector('.planHead .name')), pr: tx(c.querySelector('.planHead .profit')).replace(/^\(|\)$/g, ''), amt: nm(dep), cur: cur, op: v(its[0]), cl: v(its[1]), got: nm(v(its[2])), will: nm(v(its[3])) };
        x.end = pd(x.cl); x.nx = tm ? Date.parse(tm.getAttribute('data-end') || '') : 0; x.off = tm ? Date.parse(tm.getAttribute('data-now') || '') - Date.now() : 0;
        x.pbp = x.amt ? x.got / x.amt * 100 : 0; D.push(x);
      });
    });
    var ACT = D.filter(function (x) { return x.on; });
    var sumBy = function (L, f) { var m = {}; L.forEach(function (x) { m[x.cur] = (m[x.cur] || 0) + f(x); }); return Object.keys(m).map(function (k) { return F(m[k]) + ' ' + k; }).join(' + ') || '0.00'; };

    /* 1 · summary tiles */
    var dh = tabs.querySelector('.phx-dh'), srt = tabs.querySelector('.phx-srt');
    var sm = document.createElement('div'); sm.className = 'phx-dsum';
    sm.innerHTML = '<div class="t a"><span></span><b></b><em></em></div><div class="t g"><span></span><b></b><em></em></div><div class="t w"><span></span><b></b><em></em></div><div class="t n"><span></span><b></b><em></em></div>';
    var ts = sm.querySelectorAll('.t');
    ts[0].querySelector('span').textContent = T.inw; ts[0].querySelector('b').textContent = sumBy(ACT, function (x) { return x.amt; }); ts[0].querySelector('em').textContent = ACT.length + ' ' + W(ACT.length);
    ts[1].querySelector('span').textContent = T.got; ts[1].querySelector('b').textContent = '+' + sumBy(ACT, function (x) { return x.got; });
    ts[2].querySelector('span').textContent = T.will; ts[2].querySelector('b').textContent = sumBy(ACT, function (x) { return x.will; });
    var tAmt = 0, tGot = 0; ACT.forEach(function (x) { tAmt += x.amt; tGot += x.got; });
    ts[1].querySelector('em').textContent = tAmt ? Math.round(tGot / tAmt * 100) + '% ' + T.of : '';
    ts[2].querySelector('em').textContent = RU ? 'по данным депозитов' : 'per deposit data';
    ts[3].querySelector('span').textContent = T.nx;
    var nxTick = function () {
      var now = Date.now(), best = null;
      ACT.forEach(function (x) { if (x.nx && x.nx - x.off > now && (!best || x.nx - x.off < best.nx - best.off)) best = x; });
      var b = ts[3].querySelector('b'), e = ts[3].querySelector('em');
      if (!best) { b.textContent = '—'; e.textContent = ACT.length ? '' : T.none; return; }
      var l = Math.floor((best.nx - best.off - now) / 1000), s = two(Math.floor(l / 3600)) + ':' + two(Math.floor(l % 3600 / 60)) + ':' + two(l % 60);
      if (b.textContent !== s) b.textContent = s; var en = best.name + ' · ' + F(best.amt) + ' ' + best.cur; if (e.textContent !== en) e.textContent = en;
    };
    nxTick(); setInterval(nxTick, 1000);

    /* 2 · capital returns by month — only plans that give the deposit back at the end (plans with the deposit inside the accruals are left out) */
    var cal = document.createElement('div'); cal.className = 'phx-dcal';
    var wrap = document.createElement('div'); wrap.className = 'phx-dtop'; wrap.appendChild(sm);
    (srt || dh).parentNode.insertBefore(wrap, srt || dh.nextSibling);
    var buildCal = function (INC) {
    var bm = {}; ACT.forEach(function (x) { if (!x.end || INC[x.name.toLowerCase()] !== false) return; var k = x.end.getFullYear() * 100 + x.end.getMonth(); var o = bm[k] = bm[k] || { s: {}, n: {}, c: 0 }; o.s[x.cur] = (o.s[x.cur] || 0) + x.amt; o.n[x.name] = (o.n[x.name] || 0) + 1; o.c++; });
    var ks = Object.keys(bm).map(Number).sort(function (a, b) { return a - b; });
    if (ks.length) {
      var mxv = 0; ks.forEach(function (k) { var v = 0; Object.keys(bm[k].s).forEach(function (c) { v += bm[k].s[c]; }); bm[k].v = v; if (v > mxv) mxv = v; });
      cal.innerHTML = '<div class="ch"></div><div class="cl"></div>'; cal.querySelector('.ch').textContent = T.cal;
      ks.forEach(function (k, i) {
        var o = bm[k], e = document.createElement('div'); e.className = 'cm' + (i === 0 ? ' first' : '');
        e.innerHTML = '<span class="mn"></span><b></b><i><s></s></i><em></em>';
        e.querySelector('.mn').textContent = MON[k % 100] + ' ' + Math.floor(k / 100);
        e.querySelector('b').textContent = Object.keys(o.s).map(function (c) { return F(o.s[c]) + ' ' + c; }).join(' + ');
        e.querySelector('s').style.width = Math.max(6, o.v / mxv * 100) + '%';
        e.querySelector('em').textContent = Object.keys(o.n).map(function (n) { return n + (o.n[n] > 1 ? ' ×' + o.n[n] : ''); }).join(', ');
        cal.querySelector('.cl').appendChild(e);
      });
      wrap.appendChild(cal);
    }
    };
    fetch('/invest/', { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (h) {
      var d = new DOMParser().parseFromString(h, 'text/html'), INC = {};
      [].forEach.call(d.querySelectorAll('form.planListCard, form.tarifCard'), function (f) { var n = tx(f.querySelector('.planHead .name')).toLowerCase(), it = f.querySelector('.planCharItem .icon-refresh'), v = it && it.closest('.planCharItem'); if (n && v) INC[n] = /includ|включ|входит|enthalt|inclu|dahil|termasuk|包含|含ま/i.test(tx(v.querySelector('.value'))); });
      buildCal(INC);
    }).catch(function () {});

    /* 5 · payback + 6 · repeat button on each card; list rows for 3 */
    var repHref = function (x) { return '/invest/#phxplan=' + encodeURIComponent(x.name) + '&amt=' + x.amt; };
    D.forEach(function (x) {
      var ac = x.c.querySelector('.phx-ac'), ar = ac && ac.querySelector('.acR'), ft = ar && ar.querySelector('.ft');
      if (ar && x.amt) {
        var pb = document.createElement('div'); pb.className = 'phx-pb' + (x.pbp >= 100 ? ' full' : '');
        pb.innerHTML = '<div class="pl"><span></span><b></b></div><div class="bar"><i></i></div>';
        pb.querySelector('span').textContent = x.pbp >= 100 ? '✓ ' + T.pbo : T.pb + ' ' + T.of;
        pb.querySelector('b').textContent = Math.round(x.pbp) + '%';
        ar.insertBefore(pb, ft || null);
        requestAnimationFrame(function () { requestAnimationFrame(function () { pb.querySelector('.bar i').style.width = Math.min(100, x.pbp) + '%'; }); });
      }
      var wn = ac && ac.querySelector('.warn a');
      if (wn) { wn.href = repHref(x); wn.textContent = T.rp + ' →'; }
      else if (!x.on && ft) { var ra = document.createElement('a'); ra.className = 'phx-rep'; ra.href = repHref(x); ra.textContent = '↻ ' + T.rp; ft.appendChild(ra); }
      /* compact row for the list view */
      var rw = document.createElement('div'); rw.className = 'phx-drow' + (x.on ? '' : ' off');
      rw.innerHTML = '<div class="pn"><b></b><span></span></div><div class="c"><small></small><b></b></div><div class="c g"><small></small><b></b></div><div class="c pb"><small></small><b></b></div><div class="c nx"><small></small><b></b></div><div class="c en"><small></small><b></b></div><i class="ar">▾</i>';
      var cs = rw.querySelectorAll('.c');
      rw.querySelector('.pn b').textContent = x.name; rw.querySelector('.pn span').textContent = x.pr;
      cs[0].querySelector('small').textContent = RU ? 'Сумма' : 'Amount'; cs[0].querySelector('b').textContent = F(x.amt) + ' ' + x.cur;
      cs[1].querySelector('small').textContent = T.got; cs[1].querySelector('b').textContent = '+' + F(x.got);
      cs[2].querySelector('small').textContent = T.pb; cs[2].querySelector('b').textContent = Math.round(x.pbp) + '%';
      cs[3].querySelector('small').textContent = T.nx; cs[3].querySelector('b').textContent = x.on ? '—' : (RU ? 'завершён' : 'closed');
      cs[4].querySelector('small').textContent = RU ? 'Закрытие' : 'Closes';
      var dl = x.end ? Math.ceil((x.end - Date.now()) / 864e5) : null; cs[4].querySelector('b').textContent = (x.cl.split(' ')[0] || '—') + (x.on && dl !== null && dl >= 0 ? ' · ' + T.in + ' ' + dl + ' ' + T.dd : '');
      if (x.on && dl !== null && dl <= 7) rw.classList.add('soon');
      rw.addEventListener('click', function () { x.c.classList.toggle('phx-dopen'); });
      x.row = rw; x.nxEl = cs[3].querySelector('b'); x.c.insertBefore(rw, x.c.firstChild);
    });
    var rowTick = function () { if (!document.documentElement.classList.contains('phx-dlist')) return; var now = Date.now(); D.forEach(function (x) { if (!x.on || !x.nx) return; var l = Math.max(0, Math.floor((x.nx - x.off - now) / 1000)), s = two(Math.floor(l / 3600)) + ':' + two(Math.floor(l % 3600 / 60)) + ':' + two(l % 60); if (x.nxEl.textContent !== s) x.nxEl.textContent = s; }); };
    setInterval(rowTick, 1000);

    /* toolbar: 4 · filter by plan, 3 · cards / list, 8 · report */
    var tb = document.createElement('div'); tb.className = 'phx-dtool';
    tb.innerHTML = '<div class="fl"></div><div class="vw"><button type="button" data-v="c"></button><button type="button" data-v="l"></button></div><button type="button" class="rep"></button>';
    var vb = tb.querySelectorAll('.vw button'); vb[0].textContent = '▦ ' + T.cards; vb[1].textContent = '☰ ' + T.list;
    tb.querySelector('.rep').textContent = '⬇ ' + T.rep;
    if (srt) srt.parentNode.insertBefore(tb, srt.nextSibling);
    var setView = function (v) { document.documentElement.classList.toggle('phx-dlist', v === 'l'); [].forEach.call(vb, function (b) { b.classList.toggle('on', b.getAttribute('data-v') === v); }); try { localStorage.setItem('phxDepView', v); } catch (e) {} rowTick(); };
    [].forEach.call(vb, function (b) { b.addEventListener('click', function () { setView(b.getAttribute('data-v')); }); });
    var v0 = 'c'; try { v0 = localStorage.getItem('phxDepView') || 'c'; } catch (e) {} setView(v0);
    var flt = '', fl = tb.querySelector('.fl');
    var visPane = function () { return [].filter.call(tabs.querySelectorAll('.tabContent'), function (p) { return p.offsetParent !== null; })[0]; };
    var drawF = function () {
      var pn = visPane(), L = D.filter(function (x) { return !pn || x.p === pn; }), cnt = {};
      L.forEach(function (x) { cnt[x.name] = (cnt[x.name] || 0) + 1; });
      if (flt && !cnt[flt]) flt = '';
      var names = Object.keys(cnt).sort(function (a, b) { return cnt[b] - cnt[a]; });
      fl.innerHTML = ''; fl.style.display = names.length > 1 ? '' : 'none';
      [['', T.all, L.length]].concat(names.map(function (n) { return [n, n, cnt[n]]; })).forEach(function (o) {
        var b = document.createElement('button'); b.type = 'button'; b.className = flt === o[0] ? 'on' : ''; b.innerHTML = '<span></span><em></em>';
        b.querySelector('span').textContent = o[1]; b.querySelector('em').textContent = o[2];
        b.addEventListener('click', function () { flt = o[0]; drawF(); }); fl.appendChild(b);
      });
      D.forEach(function (x) { x.c.classList.toggle('phx-fh', !!flt && x.name !== flt); });
    };
    drawF();
    [].forEach.call(tabs.querySelectorAll('.tabsList a'), function (a) { a.addEventListener('click', function () { setTimeout(drawF, 60); }); });
    tb.querySelector('.rep').addEventListener('click', function () {
      var r2 = function (v) { return Math.round(v * 100) / 100; };
      var rows = [T.cols].concat(D.map(function (x) { return [x.name + (x.pr ? ' (' + x.pr + ')' : ''), x.on ? T.on : T.off, r2(x.amt), x.cur, x.op, x.cl, r2(x.got), r2(x.will), Math.round(x.pbp)]; }));
      var d = new Date();
      window.phxXlsx(rows, 'phoinexes-deposits-' + d.getFullYear() + two(d.getMonth() + 1) + two(d.getDate()) + '.xlsx', { sheet: RU ? 'Депозиты' : 'Deposits', st: [1, T.on], int: [8], w: [26, 13, 14, 10, 13, 13, 14, 14, 10] });
    });

    /* 7 · weekends on the earnings chart */
    var eb = tabs.querySelector('.ern .eb');
    if (eb) {
      var mark = function () {
        var bars = eb.children, n = bars.length, t = new Date(); if (!n) return;
        for (var i = 0; i < n; i++) {
          var d = new Date(t.getFullYear(), t.getMonth(), t.getDate() - (n - 1 - i)), b = bars[i], we = (d.getDay() === 0 || d.getDay() === 6) && !/[1-9]/.test(String(b.title.split('·')[1] || ''));
          if (we !== b.classList.contains('phx-we')) b.classList.toggle('phx-we', we);
          if (we && !/·\s*$/.test(b.title) && b.title.indexOf(T.wet) < 0) b.title = b.title + ' · ' + T.wet;
          if (we) b.setAttribute('data-we', T.we); else b.removeAttribute('data-we');
        }
      };
      mark(); new MutationObserver(function () { mark(); }).observe(eb, { childList: true, attributes: true, subtree: true, attributeFilter: ['class'] });
    }
  })();

  /* ---------- «Инвестировать»: link from «Повторить в этом плане» (#phxplan=NAME&amt=SUM) opens that plan with the sum filled in ---------- */
  (function () {
    if (location.pathname.indexOf('/invest/') !== 0) return;
    var m = /phxplan=([^&]+)(?:&amt=([\d.]+))?/.exec(location.hash || ''); if (!m) return;
    var want = decodeURIComponent(m[1]).trim().toLowerCase(), amt = m[2];
    setTimeout(function () {
      var fm = [].filter.call(document.querySelectorAll('form.planListCard, form.tarifCard'), function (f) { return ((f.querySelector('.planHead .name') || {}).textContent || '').trim().toLowerCase() === want; })[0];
      if (!fm) return;
      var pane = fm.closest('.tabContent'), ta = pane && document.querySelector('.planTabs .tabsList a[href="#' + pane.id + '"]'); if (ta && !ta.classList.contains('active')) ta.click();
      setTimeout(function () {
        var i = fm.querySelector('input[name="DepositForm[amount]"]');
        if (i && amt) { var mx = parseFloat(i.getAttribute('max')) || 0, v = parseFloat(amt); if (mx && v > mx) v = mx; i.value = String(v); ['input', 'change', 'keyup'].forEach(function (e) { i.dispatchEvent(new Event(e, { bubbles: true })); }); }
        window.scrollTo({ top: fm.getBoundingClientRect().top + window.scrollY - 90, behavior: 'smooth' }); fm.classList.add('phx-pflash'); setTimeout(function () { fm.classList.remove('phx-pflash'); }, 1800);
        try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
      }, 400);
    }, 900);
  })();

  /* ---------- «Партнёрская программа» extras: path through the ranks, next rank card, referral stats (today / 7 / 30 days), referral link with QR,
     earned + partners on each level under the chart, which rank opens which levels, income calculator. Only reads the cabinet. ---------- */
  (function () {
    var tabs = document.querySelector('.cabContent .programTabs'); if (!tabs || tabs.__phxPx) return; tabs.__phxPx = true;
    var tx = function (el) { return el ? el.textContent.replace(/\s+/g, ' ').trim() : ''; };
    var nm = function (s) { return parseFloat(String(s || '').replace(/[^0-9.]/g, '')) || 0; };
    var usd = function (v) { return '$' + (Math.round(v * 100) / 100).toLocaleString('en-US', { maximumFractionDigits: 2 }); };
    var T = RU ? { nx: 'Следующий ранг', max: 'У вас максимальный ранг', left: 'Осталось', pd: 'Личный депозит', to: 'Оборот структуры', ref: 'Реферальные', td: 'Сегодня', d7: '7 дней', d30: '30 дней', link: 'Ваша реферальная ссылка', cp: 'Копировать', cpd: 'Скопировано ✓', qr: 'QR-код', sh: 'Поделиться', calc: 'Калькулятор дохода', cIf: 'Если партнёры вложат', cLv: 'на уровне', cRes: 'ваш доход', cAll: 'Все открытые уровни', cNote: 'по процентам вашего ранга, с депозитов партнёров', you: 'Вы', ppl: 'чел.', opens: 'открывает', lv: 'ур.', path: 'до', ld: 'Загрузка…', none: 'Пока нет реферальных', txt: 'Присоединяйся к PHOINEXES по моей ссылке:' }
      : { nx: 'Next rank', max: 'You have the top rank', left: 'Left', pd: 'Personal deposit', to: 'Structure turnover', ref: 'Referral income', td: 'Today', d7: '7 days', d30: '30 days', link: 'Your referral link', cp: 'Copy', cpd: 'Copied ✓', qr: 'QR code', sh: 'Share', calc: 'Income calculator', cIf: 'If partners invest', cLv: 'on level', cRes: 'your income', cAll: 'All open levels', cNote: 'by the percents of your rank, from partners’ deposits', you: 'You', ppl: 'ppl', opens: 'opens', lv: 'lvl', path: 'to', ld: 'Loading…', none: 'No referral income yet', txt: 'Join PHOINEXES with my link:' };
    var links = [].slice.call(tabs.querySelectorAll('.tabsList a')), cur = -1;
    links.forEach(function (a, i) { if (cur < 0 && a.parentNode.classList.contains('me')) cur = i; });
    if (cur < 0) links.forEach(function (a, i) { if (cur < 0 && a.classList.contains('active')) cur = i; });
    var paneOf = function (a) { try { return tabs.querySelector(a.getAttribute('href')); } catch (e) { return null; } };
    var panes = links.map(paneOf), names = links.map(function (a) { return tx(a).replace(tx(a.querySelector('em')), '').trim(); });
    var lvOf = function (p) { var r = []; if (p) [].forEach.call(p.querySelectorAll('.levelCard'), function (c) { var x = c.querySelector('.percent'); if (x) r.push(nm(x.textContent)); }); return r; };
    var LV = panes.map(lvOf);
    var items = function (p) { return [].map.call(p ? p.querySelectorAll('.rankPlate') : [], function (pl, i) { var ti = pl.querySelector('.turnoverInfo'), va = ti && ti.querySelector('.value'); return { l: i ? T.to : T.pd, v: nm(va && va.textContent), n: nm((pl.querySelector('.conditionInfo .infoItem .value') || {}).textContent) }; }).filter(function (x) { return x.n > 0; }); };

    /* 2 · path through the ranks under the tiles */
    var NX = cur >= 0 && panes[cur + 1] ? items(panes[cur + 1]) : [];
    var nxPc = NX.length ? Math.min.apply(null, NX.map(function (x) { return Math.min(100, x.v / x.n * 100); })) : 100;
    var path = document.createElement('div'); path.className = 'phx-path';
    var segs = ''; names.forEach(function (n, i) { segs += '<div class="st' + (i < cur ? ' done' : i === cur ? ' me' : '') + '"><i></i><span></span></div>'; });
    path.innerHTML = '<div class="tr"><s></s></div><div class="sts">' + segs + '</div>';
    [].forEach.call(path.querySelectorAll('.st span'), function (s, i) { s.textContent = i === cur ? T.you + ' · ' + names[i] : names[i]; });
    var fillPc = cur < 0 ? 0 : (cur + (cur < names.length - 1 ? nxPc / 100 : 0)) / Math.max(1, names.length - 1) * 100;
    var ul = tabs.querySelector('.tabsList'); ul.parentNode.insertBefore(path, ul.nextSibling);
    requestAnimationFrame(function () { requestAnimationFrame(function () { path.querySelector('.tr s').style.width = fillPc.toFixed(1) + '%'; }); });

    /* cards row: 1 next rank · 8 referral stats · 7 referral link; 5 calculator below */
    var g = document.createElement('div'); g.className = 'phx-pig';
    g.innerHTML = '<div class="cd nr"></div><div class="cd rs"><div class="h"></div><div class="nums"></div><div class="sp"></div></div><div class="cd rl"><div class="h"></div><div class="lk"><code></code></div><div class="bt"></div><div class="qrb"></div></div><div class="cd cc"></div>';
    path.parentNode.insertBefore(g, path.nextSibling);
    /* 1 */
    var nr = g.querySelector('.nr');
    if (cur >= 0 && names[cur + 1]) {
      var ic = (panes[cur + 1] && panes[cur + 1].querySelector('.rankIcon img') || {}).src || '';
      var h = '<div class="h">' + esc(T.nx) + '</div><div class="rk">' + (ic ? '<img alt="" src="' + esc(ic) + '">' : '') + '<b>' + esc(names[cur + 1]) + '</b><em>' + Math.floor(nxPc) + '%</em></div>';
      NX.forEach(function (x) { var p = Math.min(100, x.v / x.n * 100), ok = p >= 100; h += '<div class="pb' + (ok ? ' ok' : '') + '"><div class="t"><span>' + esc(x.l) + '</span><b>' + (ok ? '✓' : usd(x.v) + ' / ' + usd(x.n)) + '</b></div><i><s style="width:' + p.toFixed(1) + '%"></s></i>' + (ok ? '' : '<small>' + esc(T.left) + ' ' + usd(x.n - x.v) + '</small>') + '</div>'; });
      var nOpen = (LV[cur + 1] || []).length - (LV[cur] || []).length; if (nOpen > 0) h += '<div class="op">' + esc(names[cur + 1] + ' ' + T.opens + ' +' + nOpen + ' ' + T.lv) + '</div>';
      nr.innerHTML = h;
    } else nr.innerHTML = '<div class="h">' + esc(T.nx) + '</div><div class="rk"><b>' + esc(T.max) + '</b></div>';

    /* 8 · referral income: today / 7 / 30 days + 30-day bars */
    var rs = g.querySelector('.rs'); rs.querySelector('.h').textContent = T.ref; rs.querySelector('.nums').textContent = T.ld;
    var ER = {}, CNT = {};
    refLoad().then(function (rows) {
      var now = new Date(), by = {}, d0 = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      rows.forEach(function (r) {
        var a = String(r.amt || '').trim().split(' '), cur2 = a.length > 1 ? a.pop() : 'USDT'; if (!/^(USDT|USD|USDC|\$)$/i.test(cur2)) return;
        var v = parseFloat(String(a[0]).replace(/,/g, '')) || 0, m = /^(\d{1,2})\.(\d{1,2})\.(\d{4})/.exec(r.date || '');
        if (r.lvl) ER[r.lvl] = (ER[r.lvl] || 0) + v;
        if (m) { var d = new Date(+m[3], +m[2] - 1, +m[1]), k = Math.round((d0 - d) / 864e5); if (k >= 0 && k < 30) by[k] = (by[k] || 0) + v; }
      });
      var s = function (n) { var t = 0; for (var i = 0; i < n; i++) t += by[i] || 0; return t; };
      rs.querySelector('.nums').innerHTML = '<div><span>' + esc(T.td) + '</span><b>+' + usd(s(1)) + '</b></div><div><span>' + esc(T.d7) + '</span><b>+' + usd(s(7)) + '</b></div><div><span>' + esc(T.d30) + '</span><b>+' + usd(s(30)) + '</b></div>';
      var mx = 0; for (var i = 0; i < 30; i++) mx = Math.max(mx, by[i] || 0);
      var sp = ''; for (var j = 29; j >= 0; j--) { var dd = new Date(d0.getFullYear(), d0.getMonth(), d0.getDate() - j); sp += '<i title="' + esc(lbl(dd) + ' · ' + usd(by[j] || 0)) + '"><s style="height:' + (by[j] ? Math.max(8, by[j] / (mx || 1) * 100) : 3).toFixed(1) + '%"></s></i>'; }
      rs.querySelector('.sp').innerHTML = sp; if (!rows.length) rs.querySelector('.nums').textContent = T.none;
      chartAdd();
    }).catch(function () { rs.querySelector('.nums').textContent = '—'; });

    /* 7 · referral link: copy, QR, Telegram / WhatsApp */
    var rl = g.querySelector('.rl'); rl.querySelector('.h').textContent = T.link;
    var useLink = function (L) {
      if (!L) { rl.style.display = 'none'; return; }
      rl.querySelector('code').textContent = L;
      var bt = rl.querySelector('.bt'), msg = T.txt + ' ' + L;
      bt.innerHTML = '<button type="button" class="cp"></button><button type="button" class="q"></button><a class="tg" target="_blank" rel="noopener">Telegram</a><a class="wa" target="_blank" rel="noopener">WhatsApp</a>';
      bt.querySelector('.cp').textContent = T.cp; bt.querySelector('.q').textContent = T.qr;
      bt.querySelector('.tg').href = 'https://t.me/share/url?url=' + encodeURIComponent(L) + '&text=' + encodeURIComponent(T.txt);
      bt.querySelector('.wa').href = 'https://wa.me/?text=' + encodeURIComponent(msg);
      bt.querySelector('.cp').addEventListener('click', function () { var b = this; var done = function () { b.textContent = T.cpd; setTimeout(function () { b.textContent = T.cp; }, 1600); }; try { navigator.clipboard.writeText(L).then(done, function () { fb(); done(); }); } catch (e) { fb(); done(); } function fb() { var ta = document.createElement('textarea'); ta.value = L; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (x) {} ta.remove(); } });
      bt.querySelector('.q').addEventListener('click', function () { var qb = rl.querySelector('.qrb'); if (qb.firstChild) { qb.innerHTML = ''; return; } var im = document.createElement('img'); im.alt = 'QR'; im.src = 'https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=8&data=' + encodeURIComponent(L); qb.appendChild(im); });
    };
    var LC = null; try { LC = JSON.parse(sessionStorage.getItem('phxRefLink1') || 'null'); } catch (e) {}
    if (LC && LC.l) useLink(LC.l);
    else fetch('/account/', { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (h2) { var d = new DOMParser().parseFromString(h2, 'text/html'), L = tx(d.querySelector('#refLink')); try { sessionStorage.setItem('phxRefLink1', JSON.stringify({ l: L })); } catch (e) {} useLink(L); }).catch(function () { useLink(''); });

    /* 4 · partners on each level (from «Моя команда») */
    var CK = 'phxLvlCnt1', cc0 = null; try { cc0 = JSON.parse(sessionStorage.getItem(CK) || 'null'); } catch (e) {}
    if (cc0 && cc0.t > Date.now() - 10 * 60e3) { CNT = cc0.c; }
    else fetch('/partner/', { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (h3) {
      var d = new DOMParser().parseFromString(h3, 'text/html'), c = {}, seen = {};
      [].forEach.call(d.querySelectorAll('#modal-structure .structureList li[data-name]'), function (li) { var x = li.dataset, k = parseInt(String(x.careerSearchLevel || '').replace(/\D/g, ''), 10); if (!k || seen[x.name]) return; seen[x.name] = 1; c[k] = (c[k] || 0) + 1; });
      CNT = c; try { sessionStorage.setItem(CK, JSON.stringify({ t: Date.now(), c: c })); } catch (e) {} chartAdd();
    }).catch(function () {});

    /* 3 + 4 · under every level column: earned there and how many partners */
    var chartAdd = function () {
      [].forEach.call(tabs.querySelectorAll('.phx-lv'), function (w) {
        var many = !!w.querySelector('.lc.many');
        [].forEach.call(w.querySelectorAll('.lc .col'), function (c, i) {
          var L = i + 1, e = c.querySelector('.phx-le'); if (!e) { e = document.createElement('div'); e.className = 'phx-le'; e.innerHTML = '<em class="v"></em><small></small>'; c.appendChild(e); }
          var ev = ER[L] || 0, pv = CNT[L] || 0;
          e.querySelector('.v').textContent = ev ? '$' + (ev >= 1000 ? Math.round(ev / 100) / 10 + 'k' : Math.round(ev)) : '—';
          e.querySelector('small').textContent = pv ? pv + (many ? '' : ' ' + T.ppl) : '';
          c.title = (RU ? 'Уровень ' : 'Level ') + L + ' · ' + usd(ev) + (pv ? ' · ' + pv + ' ' + T.ppl : '');
        });
        /* legend line under the chart */
        if (!w.querySelector('.phx-lel')) { var lg = document.createElement('div'); lg.className = 'phx-lel'; lg.innerHTML = '<span><i class="e"></i></span><span><i class="p"></i></span>'; var sp2 = lg.querySelectorAll('span'); sp2[0].appendChild(document.createTextNode(RU ? 'заработано на уровне' : 'earned on the level')); sp2[1].appendChild(document.createTextNode(RU ? 'партнёров на уровне' : 'partners on the level')); var lk = w.querySelector('.lk'); w.insertBefore(lg, lk || null); }
      });
    };
    chartAdd();

    /* 6 · instead of «N levels locked»: which rank opens which levels */
    panes.forEach(function (p, i) {
      var lk = p && p.querySelector('.phx-lv .lk'); if (!lk || lk.querySelector('.phx-lk2')) return;
      var have = (LV[i] || []).length, out = [];
      for (var j = i + 1; j < panes.length; j++) { var a = (LV[j - 1] || []).length, b = (LV[j] || []).length; if (b > Math.max(a, have)) { var from = Math.max(a, have) + 1, ps = (LV[j] || []).slice(from - 1, b), uq = ps.filter(function (x, k) { return ps.indexOf(x) === k; }); out.push('<span><b>' + esc(names[j]) + '</b> ' + esc(T.lv) + ' ' + from + (b > from ? '–' + b : '') + ' · ' + esc(uq.join(' / ')) + '%</span>'); } }
      if (out.length) { var d2 = document.createElement('div'); d2.className = 'phx-lk2'; d2.innerHTML = out.join(''); lk.appendChild(d2); }
    });

    /* 5 · income calculator with the percents of the rank shown on screen (follows the selected rank tab) */
    var cc = g.querySelector('.cc');
    cc.innerHTML = '<div class="h"></div><div class="row"><label><span></span><input type="number" min="0" step="100" value="10000"></label><label><span></span><select></select></label><div class="res"><span></span><b></b><em></em></div></div><div class="nt"></div>';
    cc.querySelector('.h').textContent = T.calc; var lb = cc.querySelectorAll('label span'); lb[0].textContent = T.cIf + ', $'; lb[1].textContent = T.cLv;
    cc.querySelector('.res span').textContent = T.cRes; cc.querySelector('.nt').textContent = T.cNote;
    var ci = cc.querySelector('input'), cs = cc.querySelector('select'), showRank = cur;
    var fillSel = function () {
      var L = LV[showRank] || [], v = cs.value; cs.innerHTML = '';
      L.forEach(function (p, i) { var o = document.createElement('option'); o.value = i; o.textContent = (i + 1) + ' · ' + p + '%'; cs.appendChild(o); });
      var oa = document.createElement('option'); oa.value = 'all'; oa.textContent = T.cAll + ' (' + L.length + ')'; cs.appendChild(oa);
      cs.value = v && cs.querySelector('option[value="' + v + '"]') ? v : '0';
    };
    var calc = function () {
      var L = LV[showRank] || [], a = parseFloat(ci.value) || 0, p = cs.value === 'all' ? L.reduce(function (s, x) { return s + x; }, 0) : (L[+cs.value] || 0);
      cc.querySelector('.res b').textContent = '+' + usd(a * p / 100); cc.querySelector('.res em').textContent = (cs.value === 'all' ? (RU ? 'по ' + usd(a) + ' на каждом уровне · ' : usd(a) + ' on each level · ') : '') + (Math.round(p * 100) / 100) + '% · ' + names[showRank];
    };
    fillSel(); calc(); ci.addEventListener('input', calc); cs.addEventListener('change', calc);
    links.forEach(function (a, i) { a.addEventListener('click', function () { showRank = i; fillSel(); calc(); setTimeout(chartAdd, 80); }); });
  })();

  /* ---------- day mode: big solid-orange panels (team tiles, totals) become a soft light-orange card with dark text, so the page does not glare ---------- */
  (function () {
    var R = document.documentElement, ORG = /rgba?\((\d+), (\d+), (\d+)(?:, ([\d.]+))?\)/g;
    var hot = function (s) { var m, n = 0; ORG.lastIndex = 0; while ((m = ORG.exec(s))) { var a = m[4] == null ? 1 : +m[4]; if (+m[1] > 200 && +m[2] < 160 && +m[3] < 90 && a >= 0.55) n++; } return n; };
    var scan = function () {
      if (!R.classList.contains('phx-day')) return;
      [].forEach.call(document.querySelectorAll('.cabContent *, .cabRightContent *, .cabLeftContent *'), function (e) {
        if (e.classList.contains('phx-soft') || /^(BUTTON|A|INPUT|SELECT|I|S|SPAN|B|EM|IMG|SVG|PATH)$/i.test(e.tagName) || e.closest('.phx-soft,.phx-cs3d,.phx-zm,#jivo-iframe-container')) return;
        var r = e.getBoundingClientRect(); if (r.width < 240 || r.height < 56 || r.height > 420) return;
        if (e.classList.contains('hero')) return; var c = getComputedStyle(e); if (/url\(/.test(c.backgroundImage)) return; if (hot(c.backgroundColor + ' ' + c.backgroundImage)) e.classList.add('phx-soft');
      });
    };
    new MutationObserver(function () { if (R.classList.contains('phx-day')) setTimeout(scan, 120); }).observe(R, { attributes: true, attributeFilter: ['class'] });
    [400, 1500, 3500].forEach(function (t) { setTimeout(scan, t); });
  })();

  /* ---------- «Моя команда» extras: search, top-10, strong branches, partners by level, new sign-ups by day, last 10 additions, team export,
     «Total 100 lines volume» moved into the 24-hour results panel. Only reads the structure that is already on the page. ---------- */
  (function () {
    if (location.pathname.indexOf('/partner/') !== 0) return;
    var cc = document.querySelector('.cabContent.teamDashboard'); if (!cc || cc.__phxTm) return; cc.__phxTm = true;
    var tx = function (el) { return el ? el.textContent.replace(/\s+/g, ' ').trim() : ''; };
    var usd = function (v) { return '$' + (Math.round(v * 100) / 100).toLocaleString('en-US', { maximumFractionDigits: 2 }); };
    var me = tx(document.querySelector('.welcomePanel .name, .cabValue.lg.name'));
    var T = RU ? { h: 'Команда подробно', srch: 'Найти партнёра по логину', ph: 'Логин партнёра…', lv: 'Уровень', up: 'Спонсор', dep: 'Личный депозит', to: 'Оборот структуры', reg: 'Регистрация', st: 'Статус', br: 'Принёс вам', nf: 'Не найдено', top: 'Топ-10 партнёров', tD: 'Депозит', tT: 'Оборот', tB: 'Принёс вам', brn: 'Сильные ветки', brnS: 'партнёры 1-го уровня по обороту их структуры', byL: 'Партнёры по уровням', act: 'активные', ina: 'неактивные', nw: 'Новые регистрации', wk: 'за 7 дней', mo: 'за 30 дней', last: 'Последние 10 в структуре', exp: 'Скачать команду (Excel)', all: 'Показать всех', less: 'Свернуть', ppl: 'чел.', on: 'Активен', off: 'Неактивен', cols: ['Логин', 'Уровень', 'Спонсор', 'Статус', 'Личный депозит', 'Оборот структуры', 'Регистрация', 'Принёс вам $'] }
      : { h: 'Team in detail', srch: 'Find a partner by login', ph: 'Partner login…', lv: 'Level', up: 'Sponsor', dep: 'Personal deposit', to: 'Structure turnover', reg: 'Registered', st: 'Status', br: 'Brought you', nf: 'Not found', top: 'Top 10 partners', tD: 'Deposit', tT: 'Turnover', tB: 'Brought you', brn: 'Strong branches', brnS: 'level-1 partners by the turnover of their structure', byL: 'Partners by level', act: 'active', ina: 'inactive', nw: 'New sign-ups', wk: 'in 7 days', mo: 'in 30 days', last: 'Last 10 in the structure', exp: 'Download team (Excel)', all: 'Show all', less: 'Collapse', ppl: 'ppl', on: 'Active', off: 'Inactive', cols: ['Login', 'Level', 'Sponsor', 'Status', 'Personal deposit', 'Structure turnover', 'Registered', 'Brought you $'] };
    var pdt = function (s) { s = String(s || ''); var m = /^(\d{1,2})\.(\d{1,2})\.(\d{4})(?:\D+(\d{1,2}):(\d{2}))?/.exec(s); if (m) return new Date(+m[3], +m[2] - 1, +m[1], +(m[4] || 0), +(m[5] || 0)); m = /^(\d{4})-(\d{2})-(\d{2})(?:\D+(\d{1,2}):(\d{2}))?/.exec(s); return m ? new Date(+m[1], +m[2] - 1, +m[3], +(m[4] || 0), +(m[5] || 0)) : null; };
    var P = [], seen = {};
    [].forEach.call(document.querySelectorAll('#modal-structure .structureList li[data-name]'), function (li) {
      var x = li.dataset; if (!x.name || seen[x.name] || x.name === me) return; seen[x.name] = 1;
      P.push({ n: x.name, l: parseInt(String(x.careerSearchLevel || '').replace(/\D/g, ''), 10) || 0, up: x.upline || '', on: +x.personal > 0 || /^(active|активн)/i.test(x.status || ''), st: x.status || '', dep: +x.personal || 0, to: +x.turnover || 0, rs: x.careerSearchDate || '', d: pdt(x.careerSearchDate), br: 0 });
    });
    if (!P.length) return;
    var byN = {}; P.forEach(function (p) { byN[p.n.toLowerCase()] = p; });

    var sec = document.createElement('div'); sec.className = 'cabPanel phx-tm';
    sec.innerHTML = '<div class="th"><b></b><button type="button" class="ex"></button></div>' +
      '<div class="sr"><label></label><div class="sb"><input type="text" autocomplete="off" spellcheck="false"><div class="sg"></div></div><div class="sc"></div></div>' +
      '<div class="g2"><div class="cd tp"><div class="h"><b></b><div class="sw"></div></div><div class="ls"></div></div><div class="cd bn"><div class="h"><b></b><small></small></div><div class="ls"></div><button type="button" class="mr"></button></div></div>' +
      '<div class="g2"><div class="cd lv"><div class="h"><b></b><div class="lg"><span class="a"></span><span class="i"></span></div></div><div class="bars"></div></div><div class="cd nw"><div class="h"><b></b><div class="sw"></div></div><div class="kp"></div><div class="ch"></div><div class="ax"></div></div></div>';
    var q = function (s) { return sec.querySelector(s); };
    q('.th b').textContent = T.h; q('.ex').textContent = '⬇ ' + T.exp; q('.sr label').textContent = T.srch; q('.sr input').placeholder = T.ph;
    q('.tp .h b').textContent = T.top; q('.bn .h b').textContent = T.brn; q('.bn .h small').textContent = T.brnS; q('.lv .h b').textContent = T.byL;
    q('.lv .lg .a').textContent = T.act; q('.lv .lg .i').textContent = T.ina; q('.nw .h b').textContent = T.nw;
    /* the four cards start half-hidden (the top of the first row shows under a fade); one button in the header opens them all or folds them back */
    (function () {
      var f = true, sv = null; try { sv = localStorage.getItem('phxTmFull'); } catch (e) {}
      if (sv === '1') f = false;
      var th = q('.th'), tb = document.createElement('button'); tb.type = 'button'; tb.className = 'tga'; th.insertBefore(tb, q('.th .ex'));
      var set = function (v) {
        f = v; sec.classList.toggle('phx-tmcl', v);
        tb.innerHTML = '<span>' + (v ? (RU ? 'Показать всю аналитику' : 'Show all analytics') : (RU ? 'Свернуть аналитику' : 'Fold analytics')) + '</span><i><svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg></i>';
        tb.setAttribute('aria-expanded', v ? 'false' : 'true');
      };
      var flip = function (v) { set(v); try { localStorage.setItem('phxTmFull', v ? '0' : '1'); } catch (e) {} if (!v) setTimeout(function () { window.dispatchEvent(new Event('resize')); }, 30); };
      set(f);
      tb.addEventListener('click', function () { flip(!f); });
      var g2 = q('.g2'); if (g2) g2.addEventListener('click', function (e) { if (f) { e.preventDefault(); e.stopPropagation(); flip(false); } }, true);
    })();
    var anchor = document.querySelector('.cabContent .rankInfo') || document.querySelector('.cabContent .structureLatest');
    if (anchor) { sec.style.order = getComputedStyle(anchor).order; anchor.parentNode.insertBefore(sec, anchor.nextSibling); } else cc.appendChild(sec);

    /* 1 · search */
    var inp = q('.sr input'), sg = q('.sg'), sc = q('.sc');
    var card = function (p) {
      sg.innerHTML = ''; inp.value = p.n;
      var cell = function (l, v, k) { return '<div class="' + (k || '') + '"><span>' + esc(l) + '</span><b>' + esc(v) + '</b></div>'; };
      sc.innerHTML = '<div class="nm"><b></b><em class="' + (p.on ? 'on' : 'off') + '"></em></div><div class="gr">' + cell(T.lv, String(p.l || '—')) + cell(T.up, p.up || '—', 'upc') + cell(T.dep, usd(p.dep), 'o') + cell(T.to, usd(p.to)) + cell(T.reg, p.rs ? p.rs.split(' ')[0] : '—') + cell(T.br, usd(p.br), 'g') + '</div>';
      sc.querySelector('.nm b').textContent = p.n; sc.querySelector('.nm em').textContent = p.on ? T.on : T.off;
      var u = byN[(p.up || '').toLowerCase()], uc = sc.querySelector('.upc'); if (u && uc) { uc.classList.add('lnk'); uc.addEventListener('click', function () { card(u); }); }
    };
    inp.addEventListener('input', function () {
      var v = inp.value.trim().toLowerCase(); sg.innerHTML = ''; if (!v) { sc.innerHTML = ''; return; }
      var L = P.filter(function (p) { return p.n.toLowerCase().indexOf(v) >= 0; }).sort(function (a, b) { return (a.n.toLowerCase().indexOf(v) - b.n.toLowerCase().indexOf(v)) || a.n.length - b.n.length; }).slice(0, 8);
      if (!L.length) { sg.innerHTML = '<div class="nf"></div>'; sg.firstChild.textContent = T.nf; return; }
      L.forEach(function (p) { var b = document.createElement('button'); b.type = 'button'; b.innerHTML = '<b></b><span></span>'; b.querySelector('b').textContent = p.n; b.querySelector('span').textContent = T.lv + ' ' + p.l + ' · ' + usd(p.dep); b.addEventListener('click', function () { card(p); }); sg.appendChild(b); });
    });
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { var b = sg.querySelector('button'); if (b) b.click(); } });

    /* 2 · top-10 */
    var tk = 'dep', drawTop = function () {
      var f = tk === 'dep' ? function (p) { return p.dep; } : tk === 'to' ? function (p) { return p.to; } : function (p) { return p.br; };
      var L = P.slice().sort(function (a, b) { return f(b) - f(a); }).slice(0, 10).filter(function (p) { return f(p) > 0; }), mx = L.length ? f(L[0]) : 1, ls = q('.tp .ls'); ls.innerHTML = '';
      L.forEach(function (p, i) { var r = document.createElement('div'); r.className = 'rw'; r.innerHTML = '<i></i><b></b><small></small><em></em><s><u></u></s>'; r.querySelector('i').textContent = i + 1; r.querySelector('b').textContent = p.n; r.querySelector('small').textContent = T.lv + ' ' + p.l; r.querySelector('em').textContent = usd(f(p)); r.querySelector('u').style.width = Math.max(3, f(p) / mx * 100) + '%'; r.addEventListener('click', function () { card(p); inp.scrollIntoView({ block: 'center', behavior: 'smooth' }); }); ls.appendChild(r); });
      if (!L.length) ls.innerHTML = '<div class="em">—</div>';
      [].forEach.call(q('.tp .sw').children, function (b) { b.classList.toggle('on', b.getAttribute('data-k') === tk); });
    };
    [['dep', T.tD], ['to', T.tT], ['br', T.tB]].forEach(function (o) { var b = document.createElement('button'); b.type = 'button'; b.setAttribute('data-k', o[0]); b.textContent = o[1]; b.addEventListener('click', function () { tk = o[0]; drawTop(); }); q('.tp .sw').appendChild(b); });
    drawTop();

    /* 3 · strong branches: level-1 partners by structure turnover */
    var L1 = P.filter(function (p) { return p.l === 1; }).sort(function (a, b) { return (b.to + b.dep) - (a.to + a.dep); }), bOpen = false;
    var drawBr = function () {
      var ls = q('.bn .ls'), mx = L1.length ? Math.max(1, L1[0].to + L1[0].dep) : 1; ls.innerHTML = '';
      (bOpen ? L1 : L1.slice(0, 8)).forEach(function (p) { var r = document.createElement('div'); r.className = 'rw' + (p.on ? '' : ' off'); r.innerHTML = '<b></b><small></small><em></em><s><u></u></s>'; r.querySelector('b').textContent = p.n; r.querySelector('small').textContent = T.dep + ' ' + usd(p.dep); r.querySelector('em').textContent = usd(p.to); r.querySelector('u').style.width = Math.max(2, (p.to + p.dep) / mx * 100) + '%'; r.addEventListener('click', function () { card(p); inp.scrollIntoView({ block: 'center', behavior: 'smooth' }); }); ls.appendChild(r); });
      var mb = q('.bn .mr'); mb.style.display = L1.length > 8 ? '' : 'none'; mb.textContent = bOpen ? T.less + ' ▴' : T.all + ' (' + L1.length + ') ▾';
    };
    q('.bn .mr').addEventListener('click', function () { bOpen = !bOpen; drawBr(); }); drawBr();

    /* 4 · partners by level, active / inactive */
    (function () {
      var m = {}, mxL = 0, mx = 1; P.forEach(function (p) { if (!p.l) return; var o = m[p.l] = m[p.l] || { a: 0, i: 0 }; if (p.on) o.a++; else o.i++; if (p.l > mxL) mxL = p.l; });
      for (var k in m) mx = Math.max(mx, m[k].a + m[k].i);
      var h = ''; for (var l = 1; l <= mxL; l++) { var o = m[l] || { a: 0, i: 0 }, t = o.a + o.i; h += '<div class="lr" title="' + esc(T.lv + ' ' + l + ' · ' + T.act + ' ' + o.a + ' · ' + T.ina + ' ' + o.i) + '"><span>' + l + '</span><div class="tr"><i class="a" style="width:' + (o.a / mx * 100).toFixed(1) + '%"></i><i class="i" style="width:' + (o.i / mx * 100).toFixed(1) + '%"></i></div><b>' + t + '</b><em>' + (t ? Math.round(o.a / t * 100) : 0) + '%</em></div>'; }
      q('.lv .bars').innerHTML = h;
    })();

    /* 6 · new sign-ups by day */
    var rng = 30, drawNw = function () {
      var now = new Date(), d0 = new Date(now.getFullYear(), now.getMonth(), now.getDate()), by = {}, w = 0, mo = 0;
      P.forEach(function (p) { if (!p.d) return; var dd = new Date(p.d.getFullYear(), p.d.getMonth(), p.d.getDate()), k = Math.round((d0 - dd) / 864e5); if (k >= 0 && k < 30) { by[k] = (by[k] || 0) + 1; mo++; if (k < 7) w++; } });
      q('.nw .kp').innerHTML = '<div><b>+' + w + '</b><span>' + esc(T.wk) + '</span></div><div><b>+' + mo + '</b><span>' + esc(T.mo) + '</span></div>';
      var mx = 1; for (var i = 0; i < rng; i++) mx = Math.max(mx, by[i] || 0);
      var h = '', ax = ''; for (var j = rng - 1; j >= 0; j--) { var dd2 = new Date(d0.getFullYear(), d0.getMonth(), d0.getDate() - j), v = by[j] || 0; h += '<i title="' + esc(lbl(dd2) + ' · +' + v) + '"><s style="height:' + (v ? Math.max(10, v / mx * 100) : 3).toFixed(1) + '%"></s>' + (v && rng <= 7 ? '<em>' + v + '</em>' : '') + '</i>'; ax += '<span>' + ((j % (rng > 7 ? 7 : 1) === 0) ? esc(lbl(dd2)) : '') + '</span>'; }
      q('.nw .ch').innerHTML = h; q('.nw .ax').innerHTML = ax;
      [].forEach.call(q('.nw .sw').children, function (b) { b.classList.toggle('on', +b.getAttribute('data-n') === rng); });
    };
    [7, 30].forEach(function (n) { var b = document.createElement('button'); b.type = 'button'; b.setAttribute('data-n', n); b.textContent = n + (RU ? ' дн' : ' d'); b.addEventListener('click', function () { rng = n; drawNw(); }); q('.nw .sw').appendChild(b); });
    drawNw();

    /* 7 · last 10 additions instead of the single row */
    var sl = document.querySelector('.cabContent .structureLatest');
    if (sl && !sl.querySelector('.phx-l10')) {
      var L10 = P.filter(function (p) { return p.d; }).sort(function (a, b) { return b.d - a.d; }).slice(0, 10);
      if (L10.length) {
        var box = document.createElement('div'); box.className = 'phx-l10';
        L10.forEach(function (p) { var r = document.createElement('div'); r.className = 'rw' + (p.on ? '' : ' off'); r.innerHTML = '<i></i><b></b><span class="lv"></span><span class="up"></span><span class="dp"></span><span class="dt"></span>'; r.querySelector('b').textContent = p.n; r.querySelector('.lv').textContent = T.lv + ' ' + p.l; r.querySelector('.up').textContent = p.up ? T.up + ': ' + p.up : ''; r.querySelector('.dp').textContent = usd(p.dep); r.querySelector('.dt').textContent = p.rs; r.addEventListener('click', function () { card(p); inp.scrollIntoView({ block: 'center', behavior: 'smooth' }); }); box.appendChild(r); });
        var h2 = sl.querySelector('.textTitle'); if (h2) h2.textContent = T.last;
        var scr = sl.querySelector('.structureLatestScroll'); if (scr) { scr.parentNode.insertBefore(box, scr); sl.classList.add('phx-l10on'); } else sl.appendChild(box);
      }
    }

    /* 9 · «Total 100 lines volume» joins the 24-hour results panel */
    (function () {
      var lr = [].slice.call(document.querySelectorAll('.cabContent .leadersResults')); if (lr.length < 2) return;
      var a = lr[0].querySelector('.items'), b = lr[1].querySelector('.items'); if (!a || !b || lr[1].querySelector('.textTitle')) return;
      [].slice.call(b.children).forEach(function (it) { it.classList.add('phx-vol'); a.appendChild(it); }); lr[1].classList.add('phx-hid2'); lr[0].classList.add('phx-lr3');
    })();

    /* brought you: referral income per partner (fills top-10 «Принёс вам» and the search card) */
    refLoad().then(function (rows) {
      rows.forEach(function (r) { var p = byN[String(r.user || '').toLowerCase()]; if (!p) return; var a = String(r.amt || '').trim().split(' '), c = a.length > 1 ? a.pop() : 'USDT'; if (/^(USDT|USD|USDC|\$)$/i.test(c)) p.br += parseFloat(String(a[0]).replace(/,/g, '')) || 0; });
      drawTop();
    }).catch(function () {});

    /* 8 · export */
    q('.ex').addEventListener('click', function () {
      var rows = [T.cols].concat(P.slice().sort(function (a, b) { return a.l - b.l || b.dep - a.dep; }).map(function (p) { return [p.n, p.l, p.up, p.on ? T.on : T.off, p.dep, p.to, p.rs, Math.round(p.br * 100) / 100]; }));
      var d = new Date();
      window.phxXlsx(rows, 'phoinexes-team-' + d.getFullYear() + ('0' + (d.getMonth() + 1)).slice(-2) + ('0' + d.getDate()).slice(-2) + '.xlsx', { sheet: RU ? 'Команда' : 'Team', st: [3, T.on], int: [1], w: [20, 9, 20, 13, 16, 18, 13, 14] });
    });
  })();

  /* ---------- «История» extras: quick periods, totals for the whole period (all pages), comparison with the previous period, chart by day,
     search by ID / partner, «Показать ещё» in the same list, export, copy ID. Only reads the history. ---------- */
  (function () {
    var tb = document.querySelector('.cabContent .historyTable'); if (!tb || location.pathname.indexOf('/transactions') !== 0 || tb.__phxHx) return; tb.__phxHx = true;
    var tx = function (el) { return el ? el.textContent.replace(/\s+/g, ' ').trim() : ''; };
    var two = function (v) { return (v < 10 ? '0' : '') + v; };
    var dstr = function (d) { return two(d.getDate()) + '.' + two(d.getMonth() + 1) + '.' + d.getFullYear(); };
    var pdt = function (s) { var m = /^(\d{1,2})\.(\d{1,2})\.(\d{4})/.exec(s || ''); return m ? new Date(+m[3], +m[2] - 1, +m[1]) : null; };
    var f2 = function (v) { return v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };
    var T = RU ? { per: 'Период', td: 'Сегодня', d7: '7 дней', d30: '30 дней', mo: 'Этот месяц', all: 'Всё', tot: 'Итоги за период', ld: 'Загружаем операции…', ldN: 'загружено', of: 'из', pages: 'стр.', inn: 'Получено', out: 'Вложено', acc: 'Начисления', ref: 'Реферальные', bon: 'Бонусы', add: 'Пополнения', wd: 'Выводы', dep: 'В депозиты', n: 'Операций', vs: 'к прошлому периоду', pick: 'Выберите период — итоги посчитаются по всем страницам', sr: 'Поиск по ID или логину партнёра', srp: 'ID операции или логин…', found: 'Найдено', none: 'Ничего не найдено', exp: 'Скачать за период (Excel)', more: 'Показать ещё', cp: 'ID скопирован', cols: ['ID', 'Операция', 'Дата', 'Сумма', 'Валюта', 'Комиссия', 'Статус', 'Пользователь', 'Уровень'], lim: 'показаны первые' }
      : { per: 'Period', td: 'Today', d7: '7 days', d30: '30 days', mo: 'This month', all: 'All', tot: 'Totals for the period', ld: 'Loading operations…', ldN: 'loaded', of: 'of', pages: 'pages', inn: 'Received', out: 'Invested', acc: 'Accruals', ref: 'Referral', bon: 'Bonuses', add: 'Top-ups', wd: 'Withdrawals', dep: 'Into deposits', n: 'Operations', vs: 'vs previous period', pick: 'Pick a period — totals are counted over all pages', sr: 'Search by ID or partner login', srp: 'Operation ID or login…', found: 'Found', none: 'Nothing found', exp: 'Download the period (Excel)', more: 'Show more', cp: 'ID copied', cols: ['ID', 'Operation', 'Date', 'Amount', 'Currency', 'Fee', 'Status', 'User', 'Level'], lim: 'showing the first' };
    var K = [['close', /закрыт|clos/i, 1], ['add', /пополн|top.?up|add.?fund|refill/i, 1], ['wd', /вывод|withdraw/i, 1], ['acc', /начисл|accru/i, 1], ['ref', /реферал|referr/i, 1], ['bon', /бонус|bonus/i, 1], ['crs', /курс|course/i, -1], ['dep', /депозит|deposit/i, -1]];
    var kOf = function (op) { return K.filter(function (q) { return q[1].test(op); })[0] || ['oth', null, 0]; };
    var U = new URL(location.href), qp = U.searchParams, from = pdt(qp.get('Filter[from]')), to = pdt(qp.get('Filter[to]'));
    /* the site's date picker reads dd.mm as mm.dd and shows wrong dates — put the dates from the address back into the fields */
    var fixD = function () { ['Filter[from]', 'Filter[to]'].forEach(function (k) { var v = qp.get(k), i = document.querySelector('input[name="' + k + '"]'); if (v && i && i.value !== v) i.value = v; }); };
    [300, 1200, 3000].forEach(function (t) { setTimeout(fixD, t); });
    var link = function (a, b) { var p = new URLSearchParams(location.search); p.set('Filter[from]', a ? dstr(a) : ''); p.set('Filter[to]', b ? dstr(b) : ''); ['Filter[type]', 'Filter[status]'].forEach(function (k) { if (!p.has(k)) p.set(k, '0'); }); p.delete('page'); return location.pathname + '?' + p.toString(); };
    var now = new Date(), t0 = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var PR = [['td', T.td, t0, t0], ['d7', T.d7, new Date(t0.getFullYear(), t0.getMonth(), t0.getDate() - 6), t0], ['d30', T.d30, new Date(t0.getFullYear(), t0.getMonth(), t0.getDate() - 29), t0], ['mo', T.mo, new Date(t0.getFullYear(), t0.getMonth(), 1), t0], ['all', T.all, null, null]];

    var box = document.createElement('div'); box.className = 'phx-hx';
    box.innerHTML = '<div class="pr"><span></span><div class="bt"></div><button type="button" class="ex"></button></div><div class="sm"></div><div class="ch"></div><div class="sr"><input type="text" spellcheck="false" autocomplete="off"><div class="rs"></div></div>';
    box.querySelector('.pr span').textContent = T.per; box.querySelector('.ex').textContent = '⬇ ' + T.exp; box.querySelector('.sr input').placeholder = T.sr + ' — ' + T.srp;
    PR.forEach(function (p) { var a = document.createElement('a'); a.textContent = p[1]; a.href = link(p[2], p[3]); var on = p[0] === 'all' ? (!from && !to) : (from && to && +from === +p[2] && +to === +p[3]); if (on) a.className = 'on'; box.querySelector('.pr .bt').appendChild(a); });
    var hp = tb.closest('.historyPanel') || tb, ts = document.querySelector('.phx-tsum');
    (ts || hp).parentNode.insertBefore(box, ts || hp);

    /* load every page of a filter (6 at a time, cap 200 pages) */
    var parse = function (h) {
      var d = new DOMParser().parseFromString(h, 'text/html'), out = [], last = 1;
      [].forEach.call(d.querySelectorAll('.pagination a'), function (a) { var n = +(new URL(a.href, location.origin).searchParams.get('page') || 1); if (n > last) last = n; });
      [].forEach.call(d.querySelectorAll('.historyTable .accordItem'), function (it) {
        var v = [].map.call(it.querySelectorAll('.accordTitle .item .cabValue'), tx), det = {};
        [].forEach.call(it.querySelectorAll('.accordContent .item'), function (x) { det[tx(x.querySelector('.cabLabel')).replace(/[:：]\s*$/, '').toLowerCase()] = tx(x.querySelector('.cabValue')); });
        var a = (v[3] || '').split(' '), cur = a.length > 1 ? a[a.length - 1] : '', k = kOf(v[1] || '');
        out.push({ id: v[0] || '', op: v[1] || '', dt: v[2] || '', amt: parseFloat(String(a[0] || '').replace(/,/g, '')) || 0, cur: cur, fee: v[4] || '', st: v[5] || '', user: det.user || det['пользователь'] || '', lvl: det.level || det['уровень'] || '', k: k[0], s: k[2], node: it });
      });
      return { rows: out, last: last };
    };
    var loadAll = function (a, b, onProg) {
      var p = new URLSearchParams(location.search); if (a !== undefined) { p.set('Filter[from]', a ? dstr(a) : ''); p.set('Filter[to]', b ? dstr(b) : ''); }
      ['Filter[type]', 'Filter[status]'].forEach(function (k) { if (!p.has(k)) p.set(k, '0'); }); if (!p.has('Filter[from]')) p.set('Filter[from]', ''); if (!p.has('Filter[to]')) p.set('Filter[to]', '');
      var got = {}, maxP = 1, asked = 1, cap = 200;
      var one = function (n) { p.set('page', n); return fetch(location.pathname + '?' + p.toString(), { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(parse).then(function (x) { got[n] = x.rows; if (x.rows.length && x.last > maxP) maxP = Math.min(cap, x.last); if (onProg) onProg(Object.keys(got).length, maxP); }); };
      var more = function () { var bt = []; while (asked < maxP && bt.length < 6) bt.push(++asked); if (!bt.length) return Promise.resolve(); return Promise.all(bt.map(function (n) { return one(n).catch(function () {}); })).then(more); };
      return one(1).then(more).then(function () { var r = []; Object.keys(got).map(Number).sort(function (x, y) { return x - y; }).forEach(function (k) { r.push.apply(r, got[k]); }); return { rows: r, capped: maxP >= cap }; });
    };
    var sum = function (rows) { var o = { n: rows.length, inn: 0, out: 0, by: {} }; rows.forEach(function (r) { if (!/USD/i.test(r.cur) || /отмен|cancel/i.test(r.st) || !r.s) return; if (r.s > 0) o.inn += r.amt; else o.out += r.amt; o.by[r.k] = (o.by[r.k] || 0) + r.amt; }); return o; };
    var ALL = null;

    /* totals + comparison + chart */
    var sm = box.querySelector('.sm'), ch = box.querySelector('.ch');
    if (!from && !to) { sm.innerHTML = '<div class="hint"></div>'; sm.firstChild.textContent = T.pick; }
    else {
      sm.innerHTML = '<div class="hint"></div>'; sm.firstChild.textContent = T.ld;
      var len = from && to ? Math.round((to - from) / 864e5) + 1 : 0, pf = len ? new Date(from.getFullYear(), from.getMonth(), from.getDate() - len) : null, pt = len ? new Date(from.getFullYear(), from.getMonth(), from.getDate() - 1) : null;
      loadAll(undefined, undefined, function (a, b) { sm.firstChild.textContent = T.ld + ' ' + T.ldN + ' ' + a + ' ' + T.of + ' ' + b + ' ' + T.pages; }).then(function (R) {
        ALL = R.rows; var S = sum(R.rows);
        var cell = function (c, l, v, d) { return '<div class="' + c + '"><span>' + esc(l) + '</span><b>' + v + '</b>' + (d || '') + '</div>'; };
        var LB = { acc: T.acc, ref: T.ref, bon: T.bon, add: T.add, wd: T.wd, dep: T.dep, close: RU ? 'Возвраты' : 'Returns', crs: RU ? 'Курсы' : 'Courses' };
        var draw = function (P) {
          var dl = function (a, b) { if (!P || !b) return ''; var pc = (a - b) / b * 100; return '<em class="' + (pc >= 0 ? 'up' : 'dn') + '">' + (pc >= 0 ? '▲ +' : '▼ ') + Math.round(pc) + '% <small>' + esc(T.vs) + '</small></em>'; };
          var h = cell('n', T.n, String(S.n) + (R.capped ? ' <small>(' + esc(T.lim) + ')</small>' : '')) + cell('in', T.inn, '+' + f2(S.inn) + ' <small>USDT</small>', dl(S.inn, P && P.inn)) + (S.out ? cell('out', T.out, '−' + f2(S.out) + ' <small>USDT</small>', dl(S.out, P && P.out)) : '');
          Object.keys(S.by).sort(function (a, b) { return S.by[b] - S.by[a]; }).forEach(function (k) { h += cell('k k-' + k, LB[k] || k, f2(S.by[k]) + ' <small>USDT</small>', dl(S.by[k], P && P.by[k])); });
          sm.innerHTML = '<div class="hd"></div><div class="cs">' + h + '</div>'; sm.querySelector('.hd').textContent = T.tot + ' · ' + (from ? dstr(from) : '') + (to && +to !== +from ? ' — ' + dstr(to) : '');
        };
        draw(null);
        if (pf) loadAll(pf, pt).then(function (Q) { draw(sum(Q.rows)); }).catch(function () {});
        /* chart by day: in (green) and out (orange) */
        if (len > 1) {
          var by = {}; R.rows.forEach(function (r) { if (!/USD/i.test(r.cur) || !r.s || /отмен|cancel/i.test(r.st)) return; var d = pdt(r.dt); if (!d) return; var k = dstr(d), o = by[k] = by[k] || { i: 0, o: 0 }; if (r.s > 0) o.i += r.amt; else o.o += r.amt; });
          var mx = 1, ds = []; for (var i = 0; i < len; i++) { var d = new Date(from.getFullYear(), from.getMonth(), from.getDate() + i), o = by[dstr(d)] || { i: 0, o: 0 }; ds.push([d, o]); mx = Math.max(mx, o.i, o.o); }
          var step = Math.max(1, Math.ceil(len / 8));
          ch.innerHTML = '<div class="bars">' + ds.map(function (x) { return '<i title="' + esc(dstr(x[0]) + ' · +' + f2(x[1].i) + (x[1].o ? ' / −' + f2(x[1].o) : '')) + '"><s class="a" style="height:' + (x[1].i ? Math.max(4, x[1].i / mx * 100) : 1).toFixed(1) + '%"></s><s class="b" style="height:' + (x[1].o ? Math.max(4, x[1].o / mx * 100) : 0).toFixed(1) + '%"></s></i>'; }).join('') + '</div><div class="ax">' + ds.map(function (x, i) { return '<span>' + (i % step === 0 || i === len - 1 ? esc(dstr(x[0]).slice(0, 5)) : '') + '</span>'; }).join('') + '</div>';
        }
      }).catch(function () { sm.innerHTML = ''; });
    }

    /* search by ID / login over the loaded period (or over the last pages when no period) */
    var si = box.querySelector('.sr input'), rs = box.querySelector('.sr .rs'), stm;
    var doSearch = function () {
      var v = si.value.trim().toLowerCase().replace(/^#/, ''); if (!v) { rs.innerHTML = ''; return; }
      var go = function (rows) {
        var L = rows.filter(function (r) { return r.id.toLowerCase().indexOf(v) >= 0 || r.user.toLowerCase().indexOf(v) >= 0; }).slice(0, 50);
        rs.innerHTML = '<div class="rh"></div>'; rs.firstChild.textContent = L.length ? T.found + ': ' + L.length + (L.length === 50 ? '+' : '') : T.none;
        L.forEach(function (r) { var e = document.createElement('div'); e.className = 'rr k-' + r.k; e.innerHTML = '<b></b><span></span><span class="u"></span><em></em><small></small>'; e.querySelector('b').textContent = r.op; e.querySelector('span').textContent = r.dt; e.querySelector('.u').textContent = r.user ? r.user + (r.lvl ? ' · ' + (RU ? 'ур. ' : 'lvl ') + r.lvl : '') : ''; e.querySelector('em').textContent = (r.s > 0 ? '+' : r.s < 0 ? '−' : '') + f2(r.amt) + ' ' + r.cur; e.querySelector('small').textContent = '#' + r.id; rs.appendChild(e); });
      };
      if (ALL) return go(ALL);
      rs.innerHTML = '<div class="rh"></div>'; rs.firstChild.textContent = T.ld;
      (box.__srP = box.__srP || loadAll(undefined, undefined).then(function (R) { ALL = R.rows; return R.rows; })).then(go);
    };
    si.addEventListener('input', function () { clearTimeout(stm); stm = setTimeout(doSearch, 250); });

    /* export the period */
    box.querySelector('.ex').addEventListener('click', function () {
      var b = this, run = function (rows) {
        var xr = [T.cols].concat(rows.map(function (r) { return [r.id, r.op, r.dt, Math.round((r.s < 0 ? -r.amt : r.amt) * 100) / 100, r.cur, r.fee, r.st, r.user, r.lvl]; }));
        window.phxXlsx(xr, 'phoinexes-history-' + (from ? dstr(from) : 'all') + (to ? '_' + dstr(to) : '') + '.xlsx', { sheet: RU ? 'История' : 'History', w: [10, 24, 18, 14, 10, 10, 14, 18, 8] });
        b.disabled = false; b.textContent = '⬇ ' + T.exp;
      };
      b.disabled = true; b.textContent = T.ld;
      if (ALL) run(ALL); else loadAll(undefined, undefined).then(function (R) { ALL = R.rows; run(ALL); }).catch(function () { b.disabled = false; b.textContent = '⬇ ' + T.exp; });
    });

    /* «Показать ещё»: the next page joins this list */
    var pg = document.querySelector('.cabContent .pagination');
    if (pg) {
      var lastP = 1; [].forEach.call(pg.querySelectorAll('a'), function (a) { var n = +(new URL(a.href, location.origin).searchParams.get('page') || 1); if (n > lastP) lastP = n; });
      var curP = +(qp.get('page') || 1);
      if (curP < lastP) {
        var mb = document.createElement('button'); mb.type = 'button'; mb.className = 'phx-hmore'; mb.textContent = T.more + ' ▾'; pg.parentNode.insertBefore(mb, pg);
        var list = tb.querySelector('.accordItem') ? tb.querySelector('.accordItem').parentNode : tb;
        var lastItem = function () { var a = tb.querySelectorAll('.accordItem'); return a[a.length - 1]; };
        mb.addEventListener('click', function () {
          if (mb.disabled) return; mb.disabled = true; mb.textContent = T.ld; curP++;
          var p = new URLSearchParams(location.search); ['Filter[from]', 'Filter[to]'].forEach(function (k) { if (!p.has(k)) p.set(k, ''); }); ['Filter[type]', 'Filter[status]'].forEach(function (k) { if (!p.has(k)) p.set(k, '0'); }); p.set('page', curP);
          fetch(location.pathname + '?' + p.toString(), { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (h) {
            var x = parse(h), li = lastItem(), lday = li ? (tx(li.querySelector('.it-dt .cabValue')) || '').split(' ')[0] : '';
            x.rows.forEach(function (r) {
              var it = document.importNode(r.node, true); it.setAttribute('data-phxadd', '1'); var line = it.querySelector('.operationLine'), dday = (r.dt || '').split(' ')[0];
              if (line) { ['id', 'op', 'dt', 'sum', 'fee', 'st'].forEach(function (c, i) { if (line.children[i]) line.children[i].classList.add('it-' + c); }); var ic = document.createElement('span'); ic.className = 'phx-ic'; var KK = { close: '↺', add: '↓', wd: '↑', acc: '+', ref: '★', bon: '✦', crs: '▣', dep: '◆' }, KC = { close: '#6ee7b7', add: '#34d399', wd: '#ff6a3d', acc: '#22c55e', ref: '#fd6a1f', bon: '#ffb020', crs: '#ff9a5c', dep: '#fd4b03' }; ic.textContent = KK[r.k] || '•'; line.insertBefore(ic, line.firstChild); it.classList.add('phx-ti', 'k-' + r.k); it.style.setProperty('--kc', KC[r.k] || '#a9a9b3'); var s2 = line.querySelector('.it-sum .sum'); if (s2) s2.setAttribute('data-s', r.s > 0 ? '+' : r.s < 0 ? '−' : ''); var st = line.querySelector('.it-st .status'); if (st) st.classList.add(/заверш|complet/i.test(st.textContent) ? 's-ok' : /ожида|pend/i.test(st.textContent) ? 's-wait' : /процесс|process/i.test(st.textContent) ? 's-proc' : /отмен|cancel/i.test(st.textContent) ? 's-no' : 's-x'); var fe = line.querySelector('.it-fee .sum'); if (fe && !(parseFloat(fe.textContent) > 0)) line.querySelector('.it-fee').classList.add('zero'); }
              if (dday && dday !== lday) { lday = dday; var hd = document.createElement('div'); hd.className = 'phx-dday'; var dd = pdt(dday); hd.textContent = dd ? dd.toLocaleDateString(phxLoc(), { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) : dday; list.appendChild(hd); }
              list.appendChild(it);
            });
            [].forEach.call(pg.querySelectorAll('a,span,li'), function (e) { e.classList.remove('active'); });
            if (curP >= lastP) mb.remove(); else { mb.disabled = false; mb.textContent = T.more + ' ▾'; }
          }).catch(function () { mb.disabled = false; mb.textContent = T.more + ' ▾'; curP--; });
        });
      }
    }

    /* accordion: open/close for rows added by «Показать ещё» (the site binds only the rows it rendered) */
    tb.addEventListener('click', function (e) {
      var idv = e.target.closest && e.target.closest('.it-id .cabValue');
      if (idv) { e.preventDefault(); e.stopPropagation(); var v = tx(idv); try { navigator.clipboard.writeText(v); } catch (x) {} idv.classList.add('phx-cpd'); idv.setAttribute('data-cp', T.cp); setTimeout(function () { idv.classList.remove('phx-cpd'); }, 1300); return; }
    }, true);
    tb.addEventListener('click', function (e) {
      var t = e.target.closest && e.target.closest('.accordItem[data-phxadd] .accordTitle'); if (!t) return; var it = t.closest('.accordItem'), was = it.classList.contains('active');
      setTimeout(function () { if (it.classList.contains('active') !== was) return; var c = it.querySelector('.accordContent'); it.classList.toggle('active', !was); if (c) c.style.maxHeight = !was ? c.scrollHeight + 'px' : ''; }, 60);
    });
  })();

  /* ---------- «Платёжные данные» extras: address format check per network, groups + «заполнено N из M», copy / QR / «Вывести», one address for all
     EVM networks (only empty open fields), changed fields marked, «leave without saving?» warning, confirmation of changes before Save, Save kept in view,
     hint for the XRP tag. Nothing is saved by this code — only the site's own Save button saves. ---------- */
  (function () {
    if (location.pathname.indexOf('/payments') !== 0) return;
    var fm = document.getElementById('payments-form'); if (!fm || fm.__phxPy) return; fm.__phxPy = true;
    var items = [].slice.call(fm.querySelectorAll('.paymentItem')); if (!items.length) return;
    /* wallets are locked by the site: say plainly that a change goes through technical support, with a button straight to the support chat */
    (function () {
      var sp = document.createElement('div'); sp.className = 'phx-pysup';
      sp.innerHTML = '<i><svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg></i><div><b></b><span></span></div><button type="button"></button>';
      sp.querySelector('b').textContent = RU ? 'Смена кошелька — через техническую поддержку' : 'Changing a wallet — via technical support';
      sp.querySelector('span').textContent = RU ? 'Адреса закреплены для вашей безопасности. Чтобы сменить кошелёк, обратитесь в техническую поддержку — мы поможем обновить адрес.' : 'Addresses are locked for your safety. To change a wallet, please contact technical support — we will help you update the address.';
      var bt = sp.querySelector('button'); bt.textContent = RU ? 'Написать в поддержку' : 'Contact support';
      bt.addEventListener('click', function () { if (window.jivo_api && jivo_api.open) { try { jivo_api.open(); return; } catch (e) {} } window.open('https://t.me/phoinexessupportreserve', '_blank', 'noopener'); });
      fm.parentNode.insertBefore(sp, fm);
    })();
    var T = RU ? { ok: 'Формат подходит', bad: 'Не похоже на адрес этой сети — проверьте', empty: 'Не заполнено', lock: 'поле закрыто сайтом для изменения', fill: 'Заполнено', of: 'из', prob: 'с ошибкой формата', st: 'Стейблкоины · $', cr: 'Криптовалюты', cp: 'Копировать', cpd: 'Скопировано ✓', qr: 'QR', wd: 'Вывести →', evm: 'Подставить этот адрес во все пустые EVM-поля (ERC20 / BEP20)', evmD: 'Готово — проверьте и нажмите Save', ch: 'изменено', cf: 'Проверьте изменения', was: 'было', now: 'станет', no: 'Отмена', yes: 'Сохранить', leave: 'Есть несохранённые изменения', tag: 'Destination tag нужен, только если XRP-адрес — биржевой (Binance, Bybit и т. п.): биржа даёт его вместе с адресом. Для личного кошелька оставьте пустым.', net: 'сеть' }
      : { ok: 'Format looks right', bad: 'Does not look like an address of this network — check it', empty: 'Not filled', lock: 'field locked by the site', fill: 'Filled', of: 'of', prob: 'with a format problem', st: 'Stablecoins · $', cr: 'Crypto', cp: 'Copy', cpd: 'Copied ✓', qr: 'QR', wd: 'Withdraw →', evm: 'Put this address into all empty EVM fields (ERC20 / BEP20)', evmD: 'Done — check and press Save', ch: 'changed', cf: 'Check the changes', was: 'was', now: 'will be', no: 'Cancel', yes: 'Save', leave: 'There are unsaved changes', tag: 'A destination tag is needed only if the XRP address is an exchange one (Binance, Bybit, etc.): the exchange gives it with the address. For a personal wallet leave it empty.', net: 'network' };
    var B58 = '[1-9A-HJ-NP-Za-km-z]';
    var RX = {
      EVM: /^0x[0-9a-fA-F]{40}$/, TRON: new RegExp('^T' + B58 + '{33}$'), BTC: new RegExp('^(?:[13]' + B58 + '{25,34}|bc1[02-9ac-hj-np-z]{25,62})$', 'i'),
      LTC: new RegExp('^(?:[LM3]' + B58 + '{26,33}|ltc1[02-9ac-hj-np-z]{25,62})$', 'i'), DOGE: new RegExp('^[DA9]' + B58 + '{25,34}$'), XRP: new RegExp('^r' + B58 + '{24,34}$'),
      DASH: new RegExp('^X' + B58 + '{33}$'), SOL: new RegExp('^' + B58 + '{32,44}$'), TON: /^(?:(?:EQ|UQ|kQ|0Q)[A-Za-z0-9_-]{46}|-?\d:[0-9a-fA-F]{64})$/, TAG: /^\d{1,10}$/
    };
    var NETN = { EVM: 'ERC20 / BEP20', TRON: 'TRC20 (Tron)', BTC: 'Bitcoin', LTC: 'Litecoin', DOGE: 'Dogecoin', XRP: 'XRP', DASH: 'Dash', SOL: 'Solana', TON: 'TON' };
    var famOf = function (k) { var p = k.split('_'); if (/^(ERC20|BEP20)$/.test(p[1] || '') || p[0] === 'ETH' || p[0] === 'BNB') return 'EVM'; if (p[1] === 'TRC20' || p[0] === 'TRX') return 'TRON'; return { BTC: 'BTC', LTC: 'LTC', DOGE: 'DOGE', XRP: 'XRP', DASH: 'DASH', SOL: 'SOL', TON: 'TON' }[p[0]] || ''; };
    var D = items.map(function (pi) {
      var im = pi.querySelector('img'), m = /\/([A-Za-z0-9_]+)\.svg/.exec(im ? im.getAttribute('src') || '' : ''), k = m ? m[1].toUpperCase() : '', inp = pi.querySelector('input[name^="InvestPaymentWallet"]');
      var isTag = !!(inp && /\[tag\]$/.test(inp.name));
      return { pi: pi, k: k, inp: inp, tag: isTag, fam: isTag ? 'TAG' : famOf(k), v0: inp ? inp.value : '', st: /^(USDT|USDC)/.test(k) };
    }).filter(function (x) { return x.inp; });

    /* header: filled N of M + problems; groups */
    var hd = document.createElement('div'); hd.className = 'phx-pyh'; fm.insertBefore(hd, fm.firstChild);

    /* per field: status line, tools, XRP tag hint */
    D.forEach(function (x) {
      var ln = document.createElement('div'); ln.className = 'phx-pyv'; x.pi.appendChild(ln); x.ln = ln;
      if (x.tag) { var hn = document.createElement('div'); hn.className = 'phx-pyt'; hn.textContent = T.tag; x.pi.appendChild(hn); return; }
      var tl = document.createElement('div'); tl.className = 'phx-pyb';
      tl.innerHTML = '<button type="button" class="cp"></button><button type="button" class="q"></button><a class="w" href="/withdraw/"></a>';
      tl.querySelector('.cp').textContent = T.cp; tl.querySelector('.q').textContent = T.qr; tl.querySelector('.w').textContent = T.wd;
      tl.querySelector('.cp').addEventListener('click', function () { var b = this; try { navigator.clipboard.writeText(x.inp.value.trim()); } catch (e) {} b.textContent = T.cpd; setTimeout(function () { b.textContent = T.cp; }, 1400); });
      tl.querySelector('.q').addEventListener('click', function () { var o = x.pi.querySelector('.phx-pyq'); if (o) { o.remove(); return; } o = document.createElement('div'); o.className = 'phx-pyq'; var im = document.createElement('img'); im.alt = 'QR'; im.src = 'https://api.qrserver.com/v1/create-qr-code/?size=200x200&margin=8&data=' + encodeURIComponent(x.inp.value.trim()); o.appendChild(im); x.pi.appendChild(o); });
      x.pi.appendChild(tl); x.tl = tl;
    });

    /* one address for every empty open EVM field */
    var evmB = document.createElement('button'); evmB.type = 'button'; evmB.className = 'phx-pyevm'; evmB.textContent = T.evm; hd.appendChild(evmB);
    var evmSrc = function () { var s = ''; D.forEach(function (x) { if (!s && x.fam === 'EVM' && RX.EVM.test(x.inp.value.trim())) s = x.inp.value.trim(); }); return s; };
    var evmTargets = function () { return D.filter(function (x) { return x.fam === 'EVM' && !x.inp.disabled && !x.inp.readOnly && !x.inp.value.trim(); }); };
    evmB.addEventListener('click', function () { var s = evmSrc(); if (!s) return; evmTargets().forEach(function (x) { x.inp.value = s; x.inp.dispatchEvent(new Event('input', { bubbles: true })); x.inp.dispatchEvent(new Event('change', { bubbles: true })); }); evmB.textContent = '✓ ' + T.evmD; check(); });

    var dirty = function () { return D.filter(function (x) { return !x.inp.disabled && x.inp.value !== x.v0; }); };
    var check = function () {
      var fill = 0, all = 0, bad = 0;
      D.forEach(function (x) {
        var v = x.inp.value.trim(), ok = !v ? null : (RX[x.fam] ? RX[x.fam].test(v) && !(x.fam === 'SOL' && /^0x/i.test(v)) : true);
        if (!x.tag) { all++; if (v) fill++; if (v && ok === false) bad++; }
        var t = !v ? (x.tag ? '' : '○ ' + T.empty) : ok ? '✓ ' + T.ok + (NETN[x.fam] ? ' · ' + NETN[x.fam] : '') : '⚠ ' + T.bad + (NETN[x.fam] ? ' (' + T.net + ' ' + NETN[x.fam] + ')' : '');
        if (x.inp.disabled && v) t += ' · ' + T.lock;
        x.ln.textContent = t; x.ln.className = 'phx-pyv ' + (!v ? 'e' : ok ? 'ok' : 'bad');
        x.pi.classList.toggle('phx-pybad', !!v && ok === false); x.pi.classList.toggle('phx-pych', !x.inp.disabled && x.inp.value !== x.v0);
        if (x.tl) x.tl.style.display = v ? '' : 'none';
      });
      hd.innerHTML = ''; var s = document.createElement('div'); s.className = 'ct'; s.innerHTML = '<b></b><span></span>' + (bad ? '<em></em>' : '');
      s.querySelector('b').textContent = T.fill + ' ' + fill + ' ' + T.of + ' ' + all; s.querySelector('span').style.setProperty('--p', (all ? fill / all * 100 : 0) + '%'); if (bad) s.querySelector('em').textContent = '⚠ ' + bad + ' ' + T.prob;
      hd.appendChild(s); if (evmSrc() && evmTargets().length) hd.appendChild(evmB);
      fm.classList.toggle('phx-pydirty', dirty().length > 0);
    };
    fm.addEventListener('input', check); check();

    /* leaving with unsaved changes */
    window.addEventListener('beforeunload', function (e) { if (!fm.__phxOk && dirty().length) { e.preventDefault(); e.returnValue = T.leave; return T.leave; } });

    /* confirmation of the changes before Save */
    var ov = null;
    document.addEventListener('submit', function (e) {
      if (e.target !== fm || fm.__phxOk) return; var L = dirty(); if (!L.length) return;
      e.preventDefault(); e.stopPropagation(); if (e.stopImmediatePropagation) e.stopImmediatePropagation();
      if (!ov) {
        ov = document.createElement('div'); ov.className = 'phx-iok phx-pyok'; ov.innerHTML = '<div class="bx"><div class="hd"></div><div class="rw"></div><div class="bt"><button type="button" class="no"></button><button type="button" class="yes"></button></div></div>'; document.body.appendChild(ov);
        ov.addEventListener('click', function (k) { if (k.target === ov || k.target.classList.contains('no')) ov.classList.remove('on'); });
        ov.querySelector('.yes').addEventListener('click', function () { ov.classList.remove('on'); fm.__phxOk = true; var b = fm.querySelector('button[type=submit]'); fm.__phxProg = true; try { fm.requestSubmit ? fm.requestSubmit(b || undefined) : (b ? b.click() : fm.submit()); } catch (x) { b ? b.click() : fm.submit(); } fm.__phxProg = false; setTimeout(function () { fm.__phxOk = false; }, 8000); });
      }
      ov.querySelector('.hd').textContent = T.cf; ov.querySelector('.no').textContent = T.no; ov.querySelector('.yes').textContent = T.yes + ' →';
      var rw = ov.querySelector('.rw'); rw.innerHTML = '';
      L.forEach(function (x) { var r = document.createElement('div'); r.className = 'chg'; r.innerHTML = '<span></span><small></small><b></b>'; r.querySelector('span').textContent = x.k.replace('_', ' ') + (x.tag ? ' tag' : ''); r.querySelector('small').textContent = T.was + ': ' + (x.v0 || '—'); r.querySelector('b').textContent = T.now + ': ' + (x.inp.value || '—'); rw.appendChild(r); });
      ov.classList.add('on');
    }, true);
  })();

  /* ---------- «История»: «Новые в структуре» — who registered last in your structure (for the chosen period, or the last 30 days) ---------- */
  (function () {
    if (location.pathname.indexOf('/transactions') !== 0) return;
    var bar = document.querySelector('.phx-tch'); if (!bar || bar.querySelector('.phx-nwb')) return;
    var tx = function (s) { return String(s || '').replace(/\s+/g, ' ').trim(); };
    var pdt = function (s) { s = String(s || ''); var m = /^(\d{1,2})\.(\d{1,2})\.(\d{4})(?:\D+(\d{1,2}):(\d{2}))?/.exec(s); if (m) return new Date(+m[3], +m[2] - 1, +m[1], +(m[4] || 0), +(m[5] || 0)); m = /^(\d{4})-(\d{2})-(\d{2})(?:\D+(\d{1,2}):(\d{2}))?/.exec(s); return m ? new Date(+m[1], +m[2] - 1, +m[3], +(m[4] || 0), +(m[5] || 0)) : null; };
    var qp = new URLSearchParams(location.search), f0 = pdt(qp.get('Filter[from]')), t0 = pdt(qp.get('Filter[to]'));
    var now = new Date(), from = f0 || new Date(now.getFullYear(), now.getMonth(), now.getDate() - 29), to = t0 ? new Date(t0.getFullYear(), t0.getMonth(), t0.getDate(), 23, 59, 59) : now;
    var T = RU ? { b: 'Новые в структуре', h: 'Последние регистрации в вашей структуре', p30: 'за 30 дней', lv: 'ур.', sp: 'спонсор', none: 'За этот период новых партнёров нет', ld: 'Загружаем структуру…', act: 'активен', ina: 'неактивен', all: 'Показать всех', less: 'Свернуть' }
      : { b: 'New in structure', h: 'Latest sign-ups in your structure', p30: 'in 30 days', lv: 'lvl', sp: 'sponsor', none: 'No new partners in this period', ld: 'Loading the structure…', act: 'active', ina: 'inactive', all: 'Show all', less: 'Collapse' };
    var b = document.createElement('a'); b.href = '#'; b.className = 'phx-nwb'; b.style.setProperty('--kc', '#34d399'); b.innerHTML = '<span></span><em></em>'; b.querySelector('span').textContent = T.b; bar.appendChild(b);
    var pn = document.createElement('div'); pn.className = 'phx-nwp'; pn.style.display = 'none'; bar.parentNode.insertBefore(pn, bar.nextSibling);
    var two = function (v) { return (v < 10 ? '0' : '') + v; }, ds = function (d) { return two(d.getDate()) + '.' + two(d.getMonth() + 1) + '.' + d.getFullYear(); };
    var L = null, open = false, many = false;
    var load = function () {
      try { var c = JSON.parse(sessionStorage.getItem('phxTeamL1') || 'null'); if (c && c.t > Date.now() - 10 * 60e3) return Promise.resolve(c.p); } catch (e) {}
      return fetch('/partner/', { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (h) {
        var d = new DOMParser().parseFromString(h, 'text/html'), me = tx((d.querySelector('.welcomePanel .name, .cabValue.lg.name') || {}).textContent), seen = {}, P = [];
        [].forEach.call(d.querySelectorAll('#modal-structure .structureList li[data-name]'), function (li) { var x = li.dataset; if (!x.name || seen[x.name] || x.name === me) return; seen[x.name] = 1; P.push({ n: x.name, l: parseInt(String(x.careerSearchLevel || '').replace(/\D/g, ''), 10) || 0, up: x.upline || '', on: +x.personal > 0 || /^(active|активн)/i.test(x.status || ''), dep: +x.personal || 0, rs: x.careerSearchDate || '' }); });
        try { sessionStorage.setItem('phxTeamL1', JSON.stringify({ t: Date.now(), p: P })); } catch (e) {} return P;
      });
    };
    var draw = function () {
      var M = L.map(function (p) { return { p: p, d: pdt(p.rs) }; }).filter(function (x) { return x.d && x.d >= from && x.d <= to; }).sort(function (a, c) { return c.d - a.d; });
      b.querySelector('em').textContent = M.length; var rng = f0 ? ds(from) + (t0 && +t0 !== +f0 ? ' — ' + ds(t0) : '') : T.p30;
      var h = '<div class="hd"><b></b><span></span></div>';
      if (!M.length) h += '<div class="em"></div>';
      pn.innerHTML = h; pn.querySelector('.hd b').textContent = T.h; pn.querySelector('.hd span').textContent = rng + ' · ' + M.length;
      if (!M.length) { pn.querySelector('.em').textContent = T.none; return; }
      var ls = document.createElement('div'); ls.className = 'ls';
      (many ? M : M.slice(0, 15)).forEach(function (x) { var p = x.p, r = document.createElement('div'); r.className = 'rw' + (p.on ? '' : ' off'); r.innerHTML = '<i></i><b></b><span class="lv"></span><span class="up"></span><span class="dp"></span><span class="dt"></span>'; r.querySelector('b').textContent = p.n; r.querySelector('.lv').textContent = T.lv + ' ' + p.l; r.querySelector('.up').textContent = p.up ? T.sp + ': ' + p.up : ''; r.querySelector('.dp').textContent = '$' + p.dep.toLocaleString('en-US'); r.querySelector('.dt').textContent = p.rs; r.title = p.on ? T.act : T.ina; ls.appendChild(r); });
      pn.appendChild(ls);
      if (M.length > 15) { var mb = document.createElement('button'); mb.type = 'button'; mb.className = 'mr'; mb.textContent = many ? T.less + ' ▴' : T.all + ' (' + M.length + ') ▾'; mb.addEventListener('click', function () { many = !many; draw(); }); pn.appendChild(mb); }
    };
    b.addEventListener('click', function (e) {
      e.preventDefault(); open = !open; b.classList.toggle('on', open); pn.style.display = open ? '' : 'none'; if (!open) return;
      if (L) return draw(); pn.innerHTML = '<div class="em"></div>'; pn.firstChild.textContent = T.ld;
      load().then(function (P) { L = P; draw(); }).catch(function () { pn.innerHTML = ''; });
    });
    /* the count on the chip without opening it */
    load().then(function (P) { L = P; var n = 0; P.forEach(function (p) { var d = pdt(p.rs); if (d && d >= from && d <= to) n++; }); b.querySelector('em').textContent = n; }).catch(function () {});
  })();

  /* ---------- welcome panel: days with the project and the team size (every cabinet page) ---------- */
  (function () {
    var wp = document.querySelector('.cabLeftContent .welcomePanel'); if (!wp || wp.querySelector('.phx-wpx')) return;
    var rv = [].filter.call(wp.querySelectorAll('.welcomeItem .cabValue'), function (v) { return /^\d{4}-\d{2}-\d{2}/.test(v.textContent.trim()); })[0];
    var days = 0, m = rv && rv.textContent.trim().match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (m) days = Math.max(0, Math.floor((Date.now() - new Date(+m[1], +m[2] - 1, +m[3]).getTime()) / 864e5));
    var box = document.createElement('div'); box.className = 'phx-wpx';
    var sl = wp.querySelector('.settingsLink'); if (sl) wp.insertBefore(box, sl); else wp.appendChild(box);
    var IC = { d: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>', t: '<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3"/><path d="M3 19c0-3 2.7-5 6-5s6 2 6 5"/><path d="M16 5a3 3 0 0 1 0 6M18 14c1.8.6 3 2.4 3 5"/></svg>', a: '<svg viewBox="0 0 24 24"><path d="M3 12h4l3-7 4 14 3-7h4"/></svg>' };
    var P = null;
    var draw = function () {
      var ch = function (k, h) { return '<span class="c c-' + k + '"><i>' + IC[k] + '</i><span>' + h + '</span></span>'; };
      box.innerHTML = (days ? ch('d', (RU ? 'С нами <b>' : 'With us <b>') + days + '</b> ' + (RU ? 'дн.' : 'days')) : '') +
        (P ? ch('t', '<b>' + P.n + '</b> ' + (RU ? 'в команде' : 'in team')) + ch('a', '<b>' + P.a + '</b> ' + (RU ? 'активных' : 'active')) : '');
    };
    var fromCache = function () { try { var c = JSON.parse(sessionStorage.getItem('phxPart1') || 'null'); if (c && c.m && c.t > Date.now() - 10 * 60e3) { var ks = Object.keys(c.m); P = { n: ks.length, a: ks.filter(function (u) { return /^(active|активн)/i.test(c.m[u].st || ''); }).length }; return true; } } catch (e) {} return false; };
    draw();
    if (fromCache()) return draw();
    setTimeout(function () {
      if (fromCache()) return draw();
      fetch('/partner/', { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (h) {
        var d = new DOMParser().parseFromString(h, 'text/html'), L = [].slice.call(d.querySelectorAll('#modal-structure .structureList li[data-name]'));
        if (!L.length) return; P = { n: L.length, a: L.filter(function (li) { return /^(active|активн)/i.test(li.dataset.status || ''); }).length }; draw();
      }).catch(function () {});
    }, 2500);
  })();

  /* ---------- top menu of the cabinet styled like the site's new header: icons, hover line and pill, «Методология» and «Game & Earn» added ---------- */
  (function () {
    var ul = document.querySelector('.cabHeadMenu .menuList'); if (!ul || ul.classList.contains('phx-cnav')) return;
    ul.classList.add('phx-cnav');
    var SV = function (p) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>'; };
    var IC = {
      home: SV('<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>'), about: SV('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>'),
      industry: SV('<path d="M4 19h16M7 16v-5M12 16V6M17 16v-3"/>'), investors: SV('<path d="M6 4h12l3 5-9 11L3 9z"/><path d="M3 9h18M9 4l3 16M15 4l-3 16"/>'),
      partners: SV('<circle cx="9" cy="8" r="3"/><path d="M3 19c0-3 2.7-5 6-5s6 2 6 5"/><path d="M16 5a3 3 0 0 1 0 6M18 14c1.8.6 3 2.4 3 5"/>'),
      game: SV('<rect x="3" y="8" width="18" height="10" rx="4"/><path d="M8 11v4M6 13h4M15.5 12.5h.01M18 14.5h.01"/>'),
      faq: SV('<circle cx="12" cy="12" r="9"/><path d="M9.6 9.5a2.5 2.5 0 1 1 3.4 2.3c-.6.3-1 .8-1 1.4V14M12 17h.01"/>'), contacts: SV('<path d="M4 5h16v11H9l-5 4z"/>')
    };
    var kind = function (a) { var h = a.getAttribute('href') || ''; if (/t\.me\//i.test(h)) return 'game'; var p = ''; try { p = new URL(h, location.href).pathname; } catch (e) {}
      return p === '/' ? 'home' : /^\/about/.test(p) ? 'about' : /^\/industry/.test(p) ? 'industry' : /^\/investors/.test(p) ? 'investors' : /^\/partners/.test(p) ? 'partners' : /^\/faq/.test(p) ? 'faq' : /^\/contacts/.test(p) ? 'contacts' : ''; };
    var li = function (href, text, blank) { var l = document.createElement('li'), a = document.createElement('a'); a.href = href; a.textContent = text; if (blank) { a.target = '_blank'; a.rel = 'noopener'; } l.appendChild(a); return l; };
    var find = function (k) { return [].filter.call(ul.querySelectorAll('a'), function (a) { return kind(a) === k; })[0]; };
    var ab = find('about'), pa = find('partners');
    if (!find('industry') && ab) ab.parentNode.parentNode.insertBefore(li('/industry/', RU ? 'Методология' : 'Industry'), ab.parentNode.nextSibling);
    if (!find('game') && pa) pa.parentNode.parentNode.insertBefore(li('https://t.me/PHOINEXES_TaP_BOT', 'Game & Earn', true), pa.parentNode.nextSibling);
    [].forEach.call(ul.querySelectorAll('a'), function (a) {
      var k = kind(a); if (!k || a.querySelector('.phx-ni')) return;
      a.classList.add('phx-nl'); var i = document.createElement('i'); i.className = 'phx-ni'; i.innerHTML = IC[k]; a.insertBefore(i, a.firstChild);
    });
  })();

  /* ---------- «Депозит успешно открыт»: the site's modal after investing, redrawn — tick, plan picture, clean rows,
     first accrual with a countdown (site time — London), what the deposit brings, progress, buttons ---------- */
  (function () {
    var done = false, tries = 0;
    var tx2 = function (e) { return e ? e.textContent.replace(/\s+/g, ' ').trim() : ''; };
    var f2 = function (v) { return (Math.round(v * 100) / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };
    var lonParts = function (ms) { var p = {}; new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).formatToParts(new Date(ms)).forEach(function (x) { p[x.type] = x.value; }); return p; };
    var lonNow = function () { var p = lonParts(Date.now()); return Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour % 24, +p.minute, +p.second); };
    var find = function () {
      var c = [].slice.call(document.querySelectorAll('.modal, [role=dialog], .modal__overlay, .modalContainer')).filter(function (m) { return m.querySelector('a[href*="/deposits"]') && m.getBoundingClientRect().width > 0; });
      return c[0] || null;
    };
    var build = function (M) {
      var link = M.querySelector('a[href*="/deposits"]');
      /* rows: label / value pairs (the site's dotted lines) */
      var R = [];
      [].forEach.call(M.querySelectorAll('.calcResultLine, .resultItem, li, .item'), function (r) {
        var k = r.children; if (k.length < 2) return; var l = tx2(k[0]).replace(/[:：.\s]+$/, ''), v = tx2(k[k.length - 1]); if (l && v && l.length < 40) R.push([l, v]);
      });
      if (R.length < 3) return false;
      var get = function (re) { var x = R.filter(function (r) { return re.test(r[0]); })[0]; return x ? x[1] : ''; };
      var st = get(/статус|status/i), tm = get(/время|time|дата|date/i), ps = get(/платеж|payment|систем|network|сеть/i), am = get(/сумм|amount/i), pl = get(/план|plan/i), ac = get(/начисл|accrual/i);
      var title = tx2([].filter.call(M.querySelectorAll('*'), function (e) { return /успешно|success/i.test(e.textContent) && e.children.length < 3 && tx2(e).length < 80; }).pop()) || (RU ? 'Депозит успешно открыт' : 'The deposit has been opened');
      var pn = (pl.split('(')[0] || '').trim(), pm = /([\d.,]+)\s*%/.exec(pl), pd = pm ? parseFloat(pm[1].replace(',', '.')) : 0;
      var pr2 = /([\d.,]+)\s*%?\s*[-–—]\s*([\d.,]+)\s*%/.exec(pl), pd2 = 0; if (pr2) { pd = parseFloat(pr2[1].replace(',', '.')) || pd; pd2 = parseFloat(pr2[2].replace(',', '.')) || 0; }
      var amv = parseFloat(am.replace(/,/g, '').replace(/[^\d.]/g, '')) || 0, cur = (am.match(/[A-Z]{2,6}\s*$/) || ['USDT'])[0].trim();
      var acm = /(\d+)\s*\/\s*(\d+)/.exec(ac), aD = acm ? +acm[1] : 0, aN = acm ? +acm[2] : 0;
      /* the plan's card on the page: picture and whether the deposit is inside the accruals */
      var card = null; [].some.call(document.querySelectorAll('.planHead .name'), function (n) { if (tx2(n).toLowerCase() === pn.toLowerCase()) { card = n.closest('form, .planCard, .tarifCard, .planListCard'); return true; } return false; });
      var img = card && card.querySelector('.imageContainer img, img'), src = img ? (img.currentSrc || img.src) : '';
      var inc = false; if (card) [].forEach.call(card.querySelectorAll('.planCharItem'), function (it) { if (it.querySelector('.icon-refresh') && /includ|включ|входит/i.test(tx2(it.querySelector('.value')))) inc = true; });
      var day = amv * pd / 100, all = day * aN, back = inc ? all : all + amv;
      var day2 = amv * pd2 / 100, all2 = day2 * aN, back2 = inc ? all2 : all2 + amv;
      /* first accrual: open time (London) + 24 h, Monday if that is a weekend */
      var tmm = /(\d{2})\.(\d{2})\.(\d{4})\s+(\d{1,2}):(\d{2})/.exec(tm), t0 = tmm ? Date.UTC(+tmm[3], +tmm[2] - 1, +tmm[1], +tmm[4], +tmm[5]) : lonNow();
      var fa = t0 + 864e5, w = new Date(fa).getUTCDay(); if (!/\b(vacuum|skyline|immortal|radiance|aurora|eternity)\b/i.test(String(pn || pl || ''))) { if (w === 6) fa += 2 * 864e5; else if (w === 0) fa += 864e5; } /* New Year plans: every day, weekends too */
      /* shown in the visitor's own clock (the count itself runs on site time) */
      /* 02.01.2027 PHX-FAFIX: first accrual in the same site time as the «opened» line (no shift to the visitor's clock); old plans (Medium, Pulse+, Pulse Pro) start on 15.01.2027 at the opening time */ if (!/\b(vacuum|skyline|immortal|radiance|aurora|eternity)\b/i.test(String(pn || pl || ''))) { var f15 = Date.UTC(2027, 0, 15, new Date(t0).getUTCHours(), new Date(t0).getUTCMinutes()); if (fa < f15) fa = f15; } var fd = new Date(fa), faS = ('0' + fd.getUTCDate()).slice(-2) + '.' + ('0' + (fd.getUTCMonth() + 1)).slice(-2) + ' ' + ('0' + fd.getUTCHours()).slice(-2) + ':' + ('0' + fd.getUTCMinutes()).slice(-2);

      var box = link.closest('.modal__container, .modalContainer, .modal-content, [role=dialog]') || M;
      [].forEach.call(box.children, function (ch) { if (!ch.matches('[data-micromodal-close], .modal__close, .close, button')) ch.classList.add('phx-sxh'); });
      var S = document.createElement('div'); S.className = 'phx-sx';
      S.innerHTML = '<div class="tk"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="24"/><path d="M15 27l7 7 15-16"/></svg><canvas></canvas></div>' +
        '<h3></h3><div class="pic"><div class="pt"><b></b><span></span></div><em class="st"></em></div>' +
        '<div class="am"><span></span><b></b><small></small></div>' +
        '<div class="tl3"><div><span></span><b></b></div><div><span></span><b></b></div><div class="hi"><span></span><b></b></div></div>' +
        '<div class="fa"><div><span></span><b></b></div><div class="cd"><span></span><b></b></div></div>' +
        '<div class="pg"><div class="t"><span></span><b></b></div><i><s></s></i></div>' +
        '<div class="rw"></div><div class="bt"><a class="go"></a><button type="button" class="more"></button><button type="button" class="ref"></button></div>';
      box.appendChild(S); box.classList.add('phx-sxb'); M.classList.add('phx-sxm');
      var q = function (s) { return S.querySelector(s); };
      q('h3').textContent = title.replace(/\s+/g, ' ');
      var pic = q('.pic'); if (src) pic.style.backgroundImage = 'url("' + src.replace(/"/g, '%22') + '")'; if (/plan-alfa/.test(src)) pic.classList.add('alfa');
      q('.pt b').textContent = pn || pl; q('.pt span').textContent = pd ? (pd2 ? pd + '–' + pd2 : pd) + (RU ? '% в день' : '% a day') : '';
      q('.st').textContent = '● ' + (st || (RU ? 'Активный' : 'Active'));
      q('.am span').textContent = RU ? 'Сумма депозита' : 'Deposit amount'; q('.am b').textContent = am; q('.am small').textContent = [ps, tm ? (RU ? 'открыт ' : 'opened ') + tm : ''].filter(Boolean).join(' · ');
      var T3 = S.querySelectorAll('.tl3 > div');
      [[RU ? 'В день' : 'A day', '+' + f2(day) + (pd2 ? ' – ' + f2(day2) : '') + ' ' + cur], [RU ? 'За весь период' : 'For the whole period', '+' + f2(all) + (pd2 ? ' – ' + f2(all2) : '') + ' ' + cur], [inc ? (RU ? 'Итог' : 'Total') : (RU ? 'Итог с капиталом' : 'Total with capital'), f2(back) + (pd2 ? ' – ' + f2(back2) : '') + ' ' + cur]].forEach(function (x, i) { T3[i].querySelector('span').textContent = x[0]; T3[i].querySelector('b').textContent = x[1]; });
      if (!pd) q('.tl3').style.display = 'none';
      q('.fa > div:first-child span').textContent = RU ? 'Первое начисление' : 'First accrual'; q('.fa > div:first-child b').textContent = '' + faS;
      q('.fa .cd span').textContent = RU ? 'Осталось' : 'In';
      var cdB = q('.fa .cd b'), tick = function () { var l = Math.max(0, fa - lonNow()), h = Math.floor(l / 36e5), m = Math.floor(l % 36e5 / 6e4), s = Math.floor(l % 6e4 / 1e3); cdB.textContent = (h < 10 ? '0' : '') + h + ':' + ('0' + m).slice(-2) + ':' + ('0' + s).slice(-2); };
      tick(); var iv = setInterval(function () { if (!document.body.contains(S)) return clearInterval(iv); tick(); }, 1000);
      q('.pg .t span').textContent = RU ? 'Начисления' : 'Accruals'; q('.pg .t b').textContent = aN ? aD + ' / ' + aN : ac;
      requestAnimationFrame(function () { q('.pg s').style.width = aN ? Math.max(2, aD / aN * 100) + '%' : '2%'; });
      var nyS = /\b(vacuum|skyline|immortal|radiance|aurora|eternity)\b/i.test(String(pn || pl || '').trim()); var enS = /\b(aurora|eternity)\b/i.test(String(pn || pl || '')); q('.rw').textContent = RU ? 'Начисления каждые 24 часа' + (nyS ? '' : ', кроме выходных') + (enS ? ', вывод — в конце срока' : '') + '. Все депозиты — в «Мои активы».' : 'Accruals every 24 hours' + (nyS ? '' : ' except weekends') + (enS ? ', withdrawal at the end of the term' : '') + '. All deposits are in «My assets».';
      var go = q('.go'); go.href = link.href; go.textContent = (RU ? 'Мои планы' : 'My plans') + ' →';
      var closeIt = function () { var x = M.querySelector('[data-micromodal-close]'); if (x) x.click(); else M.classList.remove('is-open'); };
      q('.more').textContent = RU ? 'Открыть ещё' : 'Open another'; q('.more').addEventListener('click', function () { closeIt(); if (!/\/invest\//.test(location.pathname)) location.href = '/invest/'; });
      var rb = q('.ref'); rb.textContent = RU ? '🔗 Скопировать реф. ссылку' : '🔗 Copy referral link';
      var refL = ''; try { refL = (JSON.parse(sessionStorage.getItem('phxRefLink1') || 'null') || {}).l || ''; } catch (e) {}
      var getRef = function (cb) { if (refL) return cb(refL); fetch('/account/', { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (h) { refL = tx2(new DOMParser().parseFromString(h, 'text/html').querySelector('#refLink')); cb(refL); }).catch(function () { cb(''); }); };
      rb.addEventListener('click', function () { getRef(function (L) { if (!L) return; var ok = function () { rb.textContent = RU ? '✓ Ссылка скопирована' : '✓ Link copied'; rb.classList.add('ok'); }; try { navigator.clipboard.writeText(L).then(ok, function () { prompt('', L); }); } catch (e) { prompt('', L); } }); });
      /* sparks in the plan's colour around the tick, once */
      try {
        var cv = q('.tk canvas'), cx = cv.getContext('2d'), W = cv.width = 220, H = cv.height = 220, P = [], col = /plan-alfa/.test(src) ? [52, 211, 153] : [255, 122, 47];
        for (var i = 0; i < 60; i++) { var a = Math.random() * 6.283, sp = 1.5 + Math.random() * 3.5; P.push({ x: W / 2, y: H / 2, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, l: 0, m: 40 + Math.random() * 30, r: 1 + Math.random() * 2 }); }
        var fr = function () { cx.clearRect(0, 0, W, H); var alive = 0; P.forEach(function (p) { if (p.l++ > p.m) return; alive++; p.x += p.vx; p.y += p.vy; p.vx *= .96; p.vy = p.vy * .96 + .05; cx.fillStyle = 'rgba(' + col + ',' + (1 - p.l / p.m).toFixed(2) + ')'; cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 6.283); cx.fill(); }); if (alive) requestAnimationFrame(fr); };
        if (!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) setTimeout(fr, 350);
      } catch (e) {}
      return true;
    };
    var run = function () { if (done) return; var M = find(); if (M && build(M)) { done = true; return; } if (++tries < 40) setTimeout(run, 300); };
    window.__phxSxTest = function (M) { done = false; return build(M); };
    run();
  })();

  /* ---------- day / night switch (header, next to the language): night = as now; day = the same cabinet with white panels and our orange.
     The day palette is written colour by colour from the cabinet's own style rules (dark panel -> white panel, light text -> dark text,
     orange / green accents kept), cached on this device; pictures are untouched. The 3D constellation stays dark (space). ---------- */
  (function () {
    var R = document.documentElement, K = 'phxTheme', V = 'phxDayCss11', day = false, b = null;
    /* light mode is closed for everyone for now (coming in the next updates): always night */
    var cl = function (v, a, z) { return Math.max(a, Math.min(z, v)); };
    var hsl = function (r, g, bb) {
      r /= 255; g /= 255; bb /= 255; var mx = Math.max(r, g, bb), mn = Math.min(r, g, bb), h = 0, s = 0, l = (mx + mn) / 2, d = mx - mn;
      if (d) { s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === r ? (g - bb) / d + (g < bb ? 6 : 0) : mx === g ? (bb - r) / d + 2 : (r - g) / d + 4; h *= 60; }
      return [h, s, l];
    };
    var lum = function (h, s, l) { /* relative luminance of an hsl colour */
      var q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q, f = function (t) { t = (t + 1) % 1; var v = t < 1 / 6 ? p + (q - p) * 6 * t : t < 0.5 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
      var x = h / 360; return 0.2126 * f(x + 1 / 3) + 0.7152 * f(x) + 0.0722 * f(x - 1 / 3);
    };
    var out = function (h, s, l, a) { return 'hsla(' + Math.round(h) + ',' + Math.round(s * 100) + '%,' + Math.round(l * 1000) / 10 + '%,' + Math.round(a * 1000) / 1000 + ')'; };
    var NM = { white: [255, 255, 255, 1], black: [0, 0, 0, 1] };
    /* k: 'bg' | 'tx' | 'ln' (borders, outlines, svg fill/stroke) | 'sh' (shadows) */
    var mapC = function (r, g, bb, a, k, onAcc) {
      if (!a) return null;
      var t = hsl(r, g, bb), h = t[0], s = t[1], l = t[2], acc = s > 0.3 && l > 0.2 && l < 0.86;
      if (k === 'sh') { if (acc) return out(h, s, l, a * 0.55); if (l < 0.5) return out(h, s * 0.3, cl(l, 0, 0.3), a * 0.3); return null; }
      if (k === 'tx') {
        if (acc) { /* coloured text: darken until it reads on a light card (yellows and greens need the most) */
          var l2 = l > 0.5 ? Math.max(0.36, l - 0.19) : l, l0 = l2;
          while (l2 > 0.22 && lum(h, s, l2) > 0.24) l2 -= 0.02;
          return l2 === l0 && l <= 0.5 ? null : out(h, s, l2, a);
        }
        if (onAcc && l > 0.85) return null; /* white text on an orange button stays white */
        if (l < 0.3) return null; /* dark text sat on a light or orange surface already */
        return out(h, Math.min(s, 0.12), l > 0.9 ? 0.11 : cl(1.06 - l, 0.12, 0.56), a);
      }
      if (k === 'bg' || k === 'bgf') {
        if (acc) return null;
        if (k === 'bgf' && l < 0.5 && a < 0.95) return null; /* dark fades over pictures (gradients into transparent) stay */
        if (l < 0.5) return a >= 0.75 ? out(h, Math.min(s, 0.5) * 0.35, cl(0.91 + l, 0, 1), a) : out(0, 0, 1, cl(a + 0.4, 0.55, 0.94));
        if (a < 0.5) return out(25, 0.35, 0.18, cl(a * 0.85, 0.022, 0.12));
        return null;
      }
      /* ln */
      if (acc) return null;
      if (l >= 0.5) return a < 0.6 ? out(25, 0.3, 0.18, cl(a * 1.45, 0.06, 0.24)) : out(h, Math.min(s, 0.12), cl(1.07 - l, 0.12, 0.6), a);
      return out(h, Math.min(s, 0.4) * 0.3, cl(0.86 + l * 0.4, 0, 0.95), a);
    };
    var CRE = /rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:\s*[,\/]\s*([\d.]+%?))?\s*\)|#([0-9a-f]{3,8})\b|\b(white|black)\b/gi;
    var mapV = function (v, k, onAcc) {
      var ch = false;
      var r = v.replace(CRE, function (m, a1, a2, a3, a4, hx, nm) {
        var c;
        if (nm) c = NM[nm.toLowerCase()];
        else if (hx) { var x = hx.length < 6 ? hx.split('').map(function (q) { return q + q; }).join('') : hx; c = [parseInt(x.slice(0, 2), 16), parseInt(x.slice(2, 4), 16), parseInt(x.slice(4, 6), 16), x.length === 8 ? parseInt(x.slice(6, 8), 16) / 255 : 1]; }
        else c = [+a1, +a2, +a3, a4 == null ? 1 : (/%$/.test(a4) ? parseFloat(a4) / 100 : +a4)];
        var n = mapC(c[0], c[1], c[2], c[3], k, onAcc); if (n == null) return m; ch = true; return n;
      });
      return ch ? r : null;
    };
    var PK = { 'background-color': 'bg', 'background-image': 'bgi', color: 'tx', 'border-top-color': 'ln', 'border-right-color': 'ln', 'border-bottom-color': 'ln', 'border-left-color': 'ln', 'outline-color': 'ln', fill: 'ln', stroke: 'ln', 'box-shadow': 'sh', 'text-shadow': 'sh', 'caret-color': 'tx', '-webkit-text-fill-color': 'tx', 'column-rule-color': 'ln' };
    var SKIP = /phx-day|imageContainer|phx-cs|\.cs[A-Z]|phx-dn|\.hero|phx-hfl|phx-cspost|#jivo|jdiv|phx-ctip|balanceCard/;
    var pre = function (sel) {
      return sel.split(/,(?![^(]*\))/).map(function (x) {
        x = x.trim(); if (!x) return x;
        var m = x.match(/^(html|:root)((?:[.#:\[][^\s>+~]*)?)(.*)$/i);
        if (m) return m[1] + m[2] + ':where(.phx-day)' + m[3];
        return ':where(html.phx-day) ' + x;
      }).join(',');
    };
    var one = function (st) {
      var o = '', bgAcc = false, c0 = st.getPropertyValue('background-color') + ' ' + st.getPropertyValue('background-image');
      c0.replace(CRE, function (m, a1, a2, a3, a4, hx) { var c = hx ? null : [+a1, +a2, +a3]; if (c) { var t = hsl(c[0], c[1], c[2]); if (t[1] > 0.45 && t[2] > 0.3 && t[2] < 0.75) bgAcc = true; } return m; });
      for (var i = 0; i < st.length; i++) {
        var p = st[i], k = PK[p]; if (!k) continue;
        var v = st.getPropertyValue(p); if (!v || /url\(/.test(v) && k === 'bgi' && !/gradient/.test(v)) continue;
        var n = mapV(v, k === 'bgi' ? (/transparent|rgba\(0, 0, 0, 0\)/.test(v) ? 'bgf' : 'bg') : k, bgAcc); if (n == null) continue;
        o += p + ':' + n + (st.getPropertyPriority(p) ? '!important' : '') + ';';
      }
      return o;
    };
    var walk = function (rules, acc) {
      for (var i = 0; i < rules.length; i++) {
        var r = rules[i];
        if (r.type === 1) { if (SKIP.test(r.selectorText)) continue; var d = one(r.style); if (d) acc.push(pre(r.selectorText) + '{' + d + '}'); }
        else if (r.type === 4 || r.type === 12) { var sub = []; walk(r.cssRules, sub); if (sub.length) acc.push((r.type === 4 ? '@media ' + r.media.mediaText : '@supports ' + r.conditionText) + '{' + sub.join('') + '}'); }
      }
    };
    var sheets = function () { return [].slice.call(document.styleSheets).filter(function (s) { return !s.ownerNode || s.ownerNode.id !== 'phx-daycss'; }); };
    var sig = function () { return sheets().map(function (s) { var n = 0; try { n = s.cssRules.length; } catch (e) { n = -1; } return (s.href || 'i') + ':' + n; }).join('|'); };
    var build = function (done) {
      var list = sheets(), parts = new Array(list.length), left = list.length;
      var fin = function () { if (--left > 0) return; done(parts.join('\n')); };
      if (!left) return done('');
      list.forEach(function (s, i) {
        var rules = null; try { rules = s.cssRules; } catch (e) {}
        if (rules) { var a = []; walk(rules, a); parts[i] = a.join('\n'); return fin(); }
        if (!s.href) { parts[i] = ''; return fin(); }
        fetch(s.href).then(function (r) { return r.text(); }).then(function (t) {
          var cs = new CSSStyleSheet(); cs.replaceSync(t.replace(/@import[^;]+;/g, '')); var a = []; walk(cs.cssRules, a); parts[i] = a.join('\n');
        }).catch(function () { parts[i] = ''; }).then(fin);
      });
    };
    /* hand-tuned touches on top of the palette */
    var EXTRA = 'html.phx-day{background:#f3f1ee}html.phx-day body{background-color:#f3f1ee;background-image:none}' +
      'html.phx-day .phx-dn{border-color:rgba(60,40,25,.18);background:#fff;color:#fd4b03;box-shadow:0 2px 8px rgba(60,40,25,.1)}' +
      'html.phx-day ::selection{background:#fd4b03;color:#fff}html.phx-day .phx-d2 .hero{color:#fff}' +
      /* the tinted wallet cards and the SUPPORT button stay dark tiles — their text stays light */
      'html.phx-day .balanceCard .cabValue{color:#fff!important}html.phx-day .balanceCard .cabLabel{color:rgba(255,255,255,.62)!important}' +
      'html.phx-day #phx-support-btn,html.phx-day #phx-support-btn *{color:#fff!important}' +
      /* «send only USDT on BEP20» warning: dark red text on a soft red plate */
      'html.phx-day .phx-net{color:#6e2408!important;background:#fff0e8!important;border-color:rgba(253,75,3,.6)!important}html.phx-day .phx-net b{color:#c23a00!important}html.phx-day .phx-net .phx-eta{color:#6b6b74!important}' +
      'html.phx-day .phx-tc .tx a.go{color:#fff!important}' +
      /* figures the converter can't reach (colours set through variables): darker shades that read on light cards */
      'html.phx-day .calcResultLine .value span{color:#0f8a5f!important}html.phx-day .cardInfo .planCharItem .value.accent{color:#c25e00!important}' +
      'html.phx-day .phx-tm .cd.tp .h b{color:#a66300!important}html.phx-day .phx-tm .cd.bn .h b{color:#0f8a5f!important}html.phx-day .phx-tm .cd.lv .h b{color:#2563eb!important}html.phx-day .phx-tm .cd.nw .h b{color:#c0267a!important}' +
      'html.phx-day .phx-tsum .ck b,html.phx-day .phx-tsum .ck b small{color:#15803d!important}html.phx-day .it-fee.zero{opacity:.75!important}html.phx-day .formContent .formLabel{color:#55555f!important}';
    var tag = null;
    var apply = function (css) {
      if (!tag) { tag = document.createElement('style'); tag.id = 'phx-daycss'; }
      tag.textContent = css + '\n' + EXTRA; document.head.appendChild(tag);
    };
    var ensure = function () {
      var c = null, sg = sig(); try { c = JSON.parse(localStorage.getItem(V) || 'null'); } catch (e) {}
      if (c && c.css) apply(c.css);
      if (c && c.sig === sg) return;
      build(function (css) { if (!day) return; apply(css); try { localStorage.setItem(V, JSON.stringify({ sig: sg, css: css })); } catch (e) {} });
    };
    /* the orange banner keeps exactly its night look: its own background is fixed in place before the page turns light */
    var freeze = function () { if (R.classList.contains('phx-day')) return; [].forEach.call(document.querySelectorAll('.phx-d2 .hero'), function (el) { if (el.dataset.phxFz) return; var cs = getComputedStyle(el); el.style.setProperty('background-color', cs.backgroundColor, 'important'); el.style.setProperty('background-image', cs.backgroundImage, 'important'); el.dataset.phxFz = '1'; }); };
    var set = function (v) {
      if (v) freeze();
      day = v; R.classList.toggle('phx-day', v); if (v) ensure(); else if (tag && tag.parentNode) tag.parentNode.removeChild(tag);
      try { localStorage.setItem(K, v ? 'day' : 'night'); } catch (e) {}
      if (b) { b.classList.toggle('on', v); b.title = v ? (RU ? 'Ночной режим' : 'Night mode') : (RU ? 'Дневной режим' : 'Day mode'); }
    };
    var mount = function () {
      if (document.querySelector('.phx-dn')) return;
      var lh = document.querySelector('.cabHeadContent .langHead');
      b = document.createElement('button'); b.type = 'button'; b.className = 'phx-dn' + (lh ? '' : ' fx');
      b.innerHTML = '<svg class="sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg><svg class="moon" viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>';
      /* 12.12.2026 (test): the switch really changes day / night (live still shows «coming soon») */
      b.addEventListener('click', function () { set(!day); });
      if (lh) lh.parentNode.insertBefore(b, lh); else document.body.appendChild(b);
      set(day);
    };
    /* test: the last choice is remembered on this device */
    try { day = localStorage.getItem(K) === 'day'; } catch (e) {}
    if (day) set(true);
    mount(); setTimeout(mount, 1200);
    /* styles added later by other parts (team page, widgets): rebuild once things settle */
    if (day) setTimeout(function () { if (day) ensure(); }, 3500);
  })();

  /* ---------- «Мои активы»: each deposit card in the colours of its plan picture (not the Medium plans) ---------- */
  (function () {
    var PK = { pyrogenesis: [18, 100], prometheus: [22, 100], supreme: [358, 85], solaris: [36, 100], firebird: [18, 100], wildfire: [8, 95], alfa: [155, 80], alpha: [155, 80], enigma: [290, 75], pulsar: [228, 85], prime: [26, 95], triumph: [42, 90], titanus: [6, 85], vacuum: [205, 85], skyline: [28, 95], immortal: [14, 95], radiance: [40, 95], aurora: [285, 80], eternity: [75, 75], 'skyline vip': [42, 92] };
    var run = function () {
      [].forEach.call(document.querySelectorAll('.phx-ac:not(.phx-pk)'), function (b) {
        var k = (((b.querySelector('.nm b') || {}).textContent) || '').trim().toLowerCase(), c = PK[k]; if (!c) return;
        b.classList.add('phx-pk'); b.style.setProperty('--ph', c[0]); b.style.setProperty('--ps', c[1] + '%');
      });
    };
    run(); setTimeout(run, 700); setTimeout(run, 2500);
  })();
  /* ---------- «Мои активы»: emblem of the currency the deposit was opened in (active and closed) ---------- */
  (function () {
    var acs = document.querySelectorAll('.phx-ac'); if (!acs.length) return;
    var CC = { USDT: '#26a17b', USDC: '#2775ca', BTC: '#f7931a', ETH: '#627eea', BNB: '#f3ba2f', TRX: '#eb0029', LTC: '#345d9d', XRP: '#23a6e0', SOL: '#9945ff', TON: '#0098ea', DOGE: '#c2a633', DASH: '#008ce7' };
    /* icons the page already has: the currency cards in the right column (code -> picture) */
    var IM = {};
    [].forEach.call(document.querySelectorAll('.balanceCard'), function (bc) {
      var im = bc.querySelector('.payIcon img'), nm = (((bc.querySelector('.inner > .cabValue') || bc.querySelector('.cabValue') || {}).textContent) || '').trim().toUpperCase().split(/\s+/)[0];
      if (im && nm && !IM[nm]) IM[nm] = (im.getAttribute('src') || '').replace('/_ps/', '/_psc/');
    });
    [].forEach.call(acs, function (b) {
      var bt = b.querySelector('.bt'); if (!bt || bt.querySelector('.phx-cce')) return;
      var code = ((((bt.querySelector('small') || {}).textContent) || '').trim().toUpperCase().match(/[A-Z]{2,5}/) || [''])[0]; if (!code) return;
      var own = b.parentNode && [].filter.call(b.parentNode.querySelectorAll('img[src*="_ps"]'), function (x) { return !b.contains(x); })[0];
      var src = own ? own.getAttribute('src').replace('/_ps/', '/_psc/') : IM[code];
      var e = document.createElement('span'); e.className = 'phx-cce'; e.title = code; e.style.setProperty('--cc', CC[code] || '#fd4b03');
      if (src) { var i = document.createElement('img'); i.alt = code; i.src = src; e.appendChild(i); } else e.textContent = code.charAt(0);
      bt.appendChild(e);
    });
  })();

  /* ---------- «Мой офис»: on narrower computer windows the right column (balance + currencies) drops over the banner — it is hidden then (the banner shows the balance) ---------- */
  (function () {
    var R = document.documentElement, n = 0;
    var fit = function () {
      var Rc = document.querySelector('.cabRightContent'), D = document.querySelector('.phx-d2on');
      R.classList.remove('phx-hideR');
      if (!Rc || !D || window.innerWidth < 1025) return;
      var a = Rc.getBoundingClientRect(), b = D.getBoundingClientRect();
      if (!a.width || !b.width) return;
      var ox = Math.min(a.right, b.right) - Math.max(a.left, b.left), oy = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
      if (ox > 24 && oy > 24) R.classList.add('phx-hideR');
    };
    var iv = setInterval(function () { fit(); if (++n > 12) clearInterval(iv); }, 800);
    window.addEventListener('load', fit);
    var tm; window.addEventListener('resize', function () { clearTimeout(tm); tm = setTimeout(fit, 150); });
  })();

  /* ---------- «Мой офис»: in the Income card the coin rows give way to «Ближайшие начисления» — deposits in order of their next accrual, each opens with its details ---------- */
  (function () {
    var box = document.querySelector('.phx-d2 .c.inc'); if (!box || box.querySelector('.phx-nx')) return;
    var T = RU ? { h: 'Следующие начисления', sub: 'по депозитам', at: 'начисление', ldn: 'Лондон', op: 'Открыт', cl: 'Закроется', got: 'Получено', will: 'Ожидается', acc: 'Начислений', all: 'Показать все', less: 'Свернуть', go: 'К депозитам', now: 'начисляется…', none: 'Нет активных депозитов', inv: 'Открыть депозит' }
      : { h: 'Next accruals', sub: 'by deposit', at: 'accrual', ldn: 'London', op: 'Opened', cl: 'Closes', got: 'Received', will: 'Expected', acc: 'Accruals', all: 'Show all', less: 'Collapse', go: 'Deposits', now: 'accruing…', none: 'No active deposits', inv: 'Open a deposit' };
    var tx = function (el) { return el ? el.textContent.replace(/\s+/g, ' ').trim() : ''; };
    var cap = function (v) { return v.replace(/:\s*$/, ''); };
    var two = function (v) { return (v < 10 ? '0' : '') + v; };
    var nx = document.createElement('div'); nx.className = 'phx-nx';
    nx.innerHTML = '<div class="nh"><b></b><small></small><a href="/deposits/"></a></div><div class="nl"><div class="nsk"></div><div class="nsk"></div><div class="nsk"></div></div>';
    nx.querySelector('.nh b').textContent = T.h; nx.querySelector('.nh small').textContent = T.sub; nx.querySelector('.nh a').textContent = T.go + ' →';
    box.appendChild(nx); box.classList.add('phx-nxon');
    var L = [], open = false, LIM = 4;
    var tick = function () {
      L.forEach(function (d) {
        var now = Date.now() + d.off, left = Math.max(0, Math.floor((d.en - now) / 1000)), q = Math.max(0, Math.min(1, (now - d.st) / (d.en - d.st)));
        var dm = left >= 86400, s = dm ? two(Math.min(99, Math.floor(left / 86400))) + two(Math.floor(left % 86400 / 3600)) + two(Math.floor(left % 3600 / 60)) : two(Math.min(99, Math.floor(left / 3600))) + two(Math.floor(left % 3600 / 60)) + two(left % 60), kk = Math.min(23, Math.floor(q * 24));
        var fe = d.ds[0] && d.ds[0].parentNode; if (fe && dm !== fe.classList.contains('phx-days')) { fe.classList.toggle('phx-days', dm); fe.setAttribute('data-u', RU ? 'дн · ч · мин' : 'd · h · min'); }
        var far = left > 345600; if (far !== d.r.classList.contains('phx-far')) { var na = d.r.querySelector('.nat'); if (far) { na.__t = na.textContent; var mf = /\d\d\.\d\d\.\d{4}/.exec(na.textContent); na.textContent = (RU ? 'начисления с ' : 'accruals from ') + (mf ? mf[0] : ''); } else if (na.__t) na.textContent = na.__t; d.r.classList.toggle('phx-far', far); }
        for (var i = 0; i < 6; i++) if (d.ds[i].textContent !== s[i]) { d.ds[i].textContent = s[i]; d.ds[i].classList.remove('fx'); void d.ds[i].offsetWidth; d.ds[i].classList.add('fx'); }
        d.pc.textContent = Math.floor(q * 100) + '%';
        if (kk !== d.lk) { d.lk = kk; [].forEach.call(d.sg, function (e, j) { e.className = j < kk ? 'on' : (j === kk ? 'cur' : ''); }); }
        d.r.classList.toggle('soon', left > 0 && left <= 300); d.r.classList.toggle('due', !left);
      });
    };
    var draw = function () {
      var nl = nx.querySelector('.nl'); nl.innerHTML = '';
      if (!L.length) { nl.innerHTML = '<div class="nemp"><span></span><a href="/invest/"></a></div>'; nl.querySelector('span').textContent = T.none; nl.querySelector('a').textContent = T.inv + ' →'; return; }
      L.forEach(function (d, i) {
        var r = d.r; r.classList.toggle('hid', !open && i >= LIM); nl.appendChild(r);
        r.querySelector('.ni').textContent = i + 1;
      });
      if (L.length > LIM) { var m = document.createElement('button'); m.type = 'button'; m.className = 'nmore'; m.textContent = open ? T.less + ' ▴' : T.all + ' (' + L.length + ') ▾'; m.addEventListener('click', function () { open = !open; draw(); }); nl.appendChild(m); }
    };
    var load = function () {
      fetch('/deposits/', { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (h) {
        var dd = new DOMParser().parseFromString(h, 'text/html'), out = [];
        [].forEach.call(dd.querySelectorAll('#assets-active .assetsCard'), function (c) {
          var ti = c.querySelector('.timer'); if (!ti) return;
          var st = Date.parse(ti.getAttribute('data-start') || ''), en = Date.parse(ti.getAttribute('data-end') || ''), off = Date.parse(ti.getAttribute('data-now') || '') - Date.now();
          if (!(en > 0) || isNaN(off)) return; if (!(st > 0) || st >= en) st = en - 864e5;
          var its = c.querySelectorAll('.charsList .planCharItem'), hi = c.querySelectorAll('.headInfo .planCharItem');
          var it = function (el) { return el ? { c: cap(tx(el.querySelector('.caption'))), v: tx(el.querySelector('.value')) } : { c: '', v: '' }; };
          var dep = it(hi[1]), op = it(its[0]), cl = it(its[1]), got = it(its[2]), will = it(its[3]);
          var ai = [].filter.call(its, function (x) { return x.querySelector('.num'); })[0], done = ai ? parseInt(tx(ai.querySelector('.accent')), 10) || 0 : 0, all = ai ? parseInt(tx(ai.querySelector('.num')), 10) || 0 : 0;
          var img = c.querySelector('.cardHead img'), nm = tx(c.querySelector('.planHead .name')), pf = tx(c.querySelector('.planHead .profit')).replace(/^\(|\)$/g, '');
          var am = dep.v || tx(c.querySelector('.depositBtn .value')), at = '';
          try { at = new Date(en - off).toLocaleString('ru-RU', { timeZone: 'Europe/London', day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }).replace(',', ' ·'); } catch (e) {}
          var r = document.createElement('div'); r.className = 'nr';
          var dg = '', sg = ''; for (var z = 0; z < 6; z++) dg += (z && z % 2 === 0 ? '<i>:</i>' : '') + '<span>0</span>'; for (var z2 = 0; z2 < 24; z2++) sg += '<i></i>';
          r.innerHTML = '<button type="button" class="nt"><span class="nhd"><span class="ni"></span><span class="np"></span><span class="nn"><b></b><small></small></span><span class="na"></span><i class="nar">▾</i></span>' +
            '<span class="nfl">' + dg + '</span><span class="nsg">' + sg + '</span><span class="nft"><span><b class="npc">0%</b> ' + (RU ? 'цикла' : 'of cycle') + '</span><span class="nat"></span></span></button>' +
            '<div class="nd"><div class="ng"></div></div>';
          var q = function (s) { return r.querySelector(s); };
          if (img) q('.np').style.backgroundImage = 'url("' + img.src + '")'; else q('.np').textContent = (nm || '?').charAt(0);
          q('.nn b').textContent = nm; q('.nn small').textContent = pf; q('.na').textContent = am; q('.nat').textContent = T.at + ' ' + at + ' ' + T.ldn;
          var g = q('.ng'), add = function (k, v, cls) { if (!v) return; var e = document.createElement('div'); if (cls) e.className = cls; e.innerHTML = '<span></span><b></b>'; e.querySelector('span').textContent = k; e.querySelector('b').textContent = v; g.appendChild(e); };
          add(op.c || T.op, op.v); add(cl.c || T.cl, cl.v); add(got.c || T.got, got.v); add(will.c || T.will, will.v, 'hi');
          if (all) add(ai ? cap(tx(ai.querySelector('.caption'))) || T.acc : T.acc, done + ' / ' + all + ' · ' + Math.round(done / all * 100) + '%');
          add(RU ? 'Следующее начисление' : 'Next accrual', at + ' ' + T.ldn);
          q('.nt').addEventListener('click', function () { var on = !r.classList.contains('on'); [].forEach.call(nx.querySelectorAll('.nr.on'), function (x) { x.classList.remove('on'); }); r.classList.toggle('on', on); });
          out.push({ r: r, st: st, en: en, off: off, ds: r.querySelectorAll('.nfl span'), sg: r.querySelectorAll('.nsg i'), pc: q('.npc'), lk: -1 });
        });
        out.sort(function (a, b) { return a.en - b.en; });
        /* the very nearest one is already the big panel above — here the ones after it */
        if (out.length > 1) out.shift();
        L = out; draw(); tick();
      }).catch(function () { var nl = nx.querySelector('.nl'); if (nl.querySelector('.nsk')) nl.innerHTML = ''; });
    };
    load(); setInterval(tick, 1000);
    /* after an accrual has passed — fresh list (next timers) */
    setInterval(function () { if (!document.hidden && L.some(function (d) { return Date.now() + d.off > d.en + 20000; })) load(); }, 30000);
  })();

  /* currency cards (wallets, withdraw, invest): for plain coins the network line repeats the name (BTC / BTC) — the copy is hidden */
  (function () {
    var run = function () { [].forEach.call(document.querySelectorAll('.currencyLabel .name'), function (n) { var x = n.nextElementSibling; if (x && x.tagName === 'SPAN' && !x.className && x.textContent.trim() === n.textContent.trim()) x.style.display = 'none'; }); };
    run(); setTimeout(run, 1200); setTimeout(run, 3500);
  })();
  if (location.pathname.indexOf('/partner/') !== 0) return;
  /* «Моя команда»: on wide screens the page title sits in one row with the three tiles */
  (function () {
    var c = document.querySelector('.cabContent'), s = document.querySelector('.cabHeadTitle .sectionTitle');
    if (!c || !s || c.querySelector('.phx-ttl')) return;
    var t = document.createElement('div'); t.className = 'phx-ttl'; t.textContent = s.textContent.trim(); c.insertBefore(t, c.firstChild);
    document.documentElement.classList.add('phx-ttl1');
    setTimeout(function () { window.dispatchEvent(new Event('resize')); }, 60);
  })();
  var modal = document.getElementById('modal-structure');

  /* ---------- «Моя команда»: "My structure" button under the latest-partners list; share of active partners ---------- */
  (function () {
    var bc = document.querySelector('.cabContent > .btnContainer'), btn = bc && bc.querySelector('[data-micromodal-trigger="modal-structure"]'), sl = document.querySelector('.cabContent .structureLatest');
    if (btn && sl) { btn.classList.add('phx-allbtn'); sl.appendChild(btn); bc.classList.add('phx-moved'); }
    var pi = document.querySelector('.rankInfo .partnersInfo'); if (!pi || pi.querySelector('.phx-share')) return;
    var num = function (s) { return parseInt(String((pi.querySelector(s + ' .cabValue') || {}).textContent || '').replace(/\D/g, ''), 10) || 0; };
    var a = num('.infoItem.active'), n = num('.infoItem.inactive'), t = a + n, pc = t ? a / t * 100 : 0;
    var d = document.createElement('div'); d.className = 'phx-share';
    d.innerHTML = '<div class="t"><span>' + (RU ? 'Активность структуры' : 'Structure activity') + '</span><span><b>' + pc.toFixed(1) + '%</b> · ' + a + ' / ' + t + '</span></div><div class="bar"><i style="width:0"></i></div>';
    pi.appendChild(d);
    requestAnimationFrame(function () { requestAnimationFrame(function () { d.querySelector('i').style.width = pc + '%'; }); });
  })();

  /* ---------- «Моя команда»: bonuses / referral payouts as a filling glass ---------- */
  (function () {
    var steps = [10, 25, 50, 100, 250, 500, 1000, 2500, 5000, 10000, 25000, 50000, 100000, 250000, 500000, 1000000];
    [['icon-percent', 'o'], ['icon-cube', 'o']].forEach(function (d) {
      var ic = document.querySelector('.cabContent > .itemPanel .' + d[0]), pan = ic && ic.closest('.itemPanel'); if (!pan || pan.querySelector('.gl')) return;
      var v = parseFloat(String((pan.querySelector('.cabValue') || {}).textContent || '').replace(/[^\d.]/g, '')) || 0;
      var goal = steps.filter(function (x) { return x > v; })[0] || Math.ceil(v * 1.5), pc = Math.min(100, v / goal * 100);
      pan.classList.add('phx-glass'); if (d[1]) pan.classList.add(d[1]);
      var gl = document.createElement('div'); gl.className = 'gl'; pan.insertBefore(gl, pan.firstChild);
      var gg = document.createElement('div'); gg.className = 'gg'; gg.innerHTML = '<b>' + Math.round(pc) + '%</b>' + (RU ? 'цель' : 'goal') + ' $' + goal.toLocaleString('en-US'); pan.appendChild(gg);
      requestAnimationFrame(function () { requestAnimationFrame(function () { gl.style.height = (v ? Math.max(6, pc) : 0) + '%'; }); });
    });
  })();

  /* ---------- «Моя команда»: link activity (new partners per day + daily clicks counted on this device) ---------- */
  (function () {
    var ic = document.querySelector('.cabContent .icon-clicks'), pan = ic && ic.closest('.cabPanel'); if (!pan || !modal) return;
    var total = parseInt(String((pan.querySelector('.cabValue') || {}).textContent || '').replace(/\D/g, ''), 10) || 0;
    var by = {}, first = null, seen = {};
    [].forEach.call(modal.querySelectorAll('.structureList li[data-name]'), function (li) {
      var nm = li.getAttribute('data-name'), m = /^(\d{1,2})\.(\d{1,2})\.(\d{4})/.exec(li.getAttribute('data-career-search-date') || '');
      if (!nm || seen[nm] || !m) return; seen[nm] = 1;
      var d = new Date(+m[3], +m[2] - 1, +m[1]); (by[key(d)] = by[key(d)] || []).push(nm); if (!first || d < first) first = d;
    });
    var nAll = Object.keys(seen).length, snap = {}, tk = key(new Date());
    try { snap = JSON.parse(localStorage.getItem('phxClk') || '{}') || {}; } catch (e) {}
    if (total) { snap[tk] = Math.max(snap[tk] || 0, total); try { localStorage.setItem('phxClk', JSON.stringify(snap)); } catch (e) {} }
    var sk = Object.keys(snap).sort(), cd = {}; for (var i = 1; i < sk.length; i++) cd[sk[i]] = Math.max(0, snap[sk[i]] - snap[sk[i - 1]]);
    var hasC = sk.length > 1;
    pan.classList.add('phx-clk');
    var c = chart(pan, {
      title: L.act,
      legend: '<span><i style="background:#fd4b03"></i>' + L.np + '</span><span><i style="background:#2ee66b"></i>' + L.best + '</span>' + (hasC ? '<span><i style="background:#7fd3ff;border-radius:50%"></i>' + L.cl + '</span>' : '') + '<span style="opacity:.75">' + L.since + ' ' + lbl(new Date(sk[0] || tk)) + '</span>',
      first: function () { return first; },
      val: function (k) { return (by[k] || []).length; },
      over: hasC ? function (k) { return cd[k] != null ? cd[k] : null; } : null,
      tip: function (k, v) { var ls = by[k] || []; return (v ? '+' + v + ' ' + pl(v) + '<br>' + esc(ls.slice(0, 3).join(', ')) + (v > 3 ? ' +' + (v - 3) : '') : L.nonep) + (cd[k] != null ? '<br>' + L.cl + ': ' + cd[k] : ''); },
      kpi: function (K, days, vals, bi, n) {
        var sum = vals.reduce(function (a, b) { return a + b; }, 0);
        K[0].firstChild.textContent = L.clk; K[0].lastChild.textContent = total.toLocaleString('en-US');
        K[1].firstChild.textContent = L.np + ' · ' + (n ? n + ' ' + L.d : L.all.toLowerCase()); K[1].lastChild.textContent = '+' + sum;
        K[2].firstChild.textContent = L.conv; K[2].lastChild.textContent = total ? (nAll / total * 100).toFixed(1) + '%' : '—';
        K[3].firstChild.textContent = L.best; K[3].lastChild.textContent = bi >= 0 ? lbl(days[bi]) + ' · ' + vals[bi] : '—';
      }
    });
    c.draw(30);
  })();

  /* ---------- «Моя команда»: referral earnings (from the user's own /transactions/ list, type Referral) ---------- */
  (function () {
    var rank = document.querySelector('.cabContent .rankInfo'); if (!rank) return;
    var host = document.createElement('div'); host.className = 'phx-earn';
    var pi = rank.querySelector('.partnersInfo'); if (pi && pi.nextSibling) rank.insertBefore(host, pi.nextSibling); else rank.appendChild(host);
    var by = {}, other = {}, first = null, totalU = 0, cnt = 0, nBy = {}, oTot = {};
    /* "Your last partner": 1 deposit (= 1 referral payout from them) -> orange outline; more -> the tile fills up step by step */
    var lastPartner = function (rows) {
      var pan = document.querySelector('.cabContent > .itemPanel.lastPartner'); if (!pan || pan.querySelector('.gg')) return;
      var nm = String((pan.querySelector('.cabValue') || {}).textContent || '').trim(); if (!nm) return;
      var n = rows.filter(function (r) { return r.user === nm; }).length;
      pan.classList.add('phx-lp');
      var w = RU ? (n % 10 === 1 && n % 100 !== 11 ? 'депозит' : (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? 'депозита' : 'депозитов')) : (n === 1 ? 'deposit' : 'deposits');
      var gg = document.createElement('div'); gg.className = 'gg'; gg.innerHTML = '<b>' + n + '</b>' + w; pan.appendChild(gg);
      if (pan.classList.contains('phx-glass') || n < 1) return;
      if (n === 1) { pan.classList.add('one'); return; }
      pan.classList.add('phx-glass', 'o');
      var gl = document.createElement('div'); gl.className = 'gl'; pan.insertBefore(gl, pan.firstChild);
      requestAnimationFrame(function () { requestAnimationFrame(function () { gl.style.height = Math.min(100, 15 + (n - 1) * 15) + '%'; }); });
    };
    var c = chart(host, {
      cls: 'money', title: L.earn,
      legend: '<span><i style="background:#34d399"></i>' + L.earn + ', USDT</span><span><i style="background:#ffb020"></i>' + L.earnB + '</span>',
      first: function () { return first; },
      val: function (k) { return by[k] ? by[k].sum : 0; },
      tip: function (k, v) { var e = by[k], o = other[k];
        if (!e && !o) return L.noe;
        var t = e ? '<b>+' + money(e.sum) + '</b> ' + L.from + ' ' + esc(e.who.slice(0, 3).join(', ')) + (e.who.length > 3 ? ' +' + (e.who.length - 3) : '') : '';
        if (o) t += (t ? '<br>' : '') + o.map(esc).join(', ');
        return t; },
      kpi: function (K, days, vals, bi, n) {
        var sum = vals.reduce(function (a, b) { return a + b; }, 0), nn = 0;
        days.forEach(function (x) { nn += nBy[key(x)] || 0; });
        var ar = function (up) { return '<i class="ar ' + (up ? 'u' : 'd') + '">' + (up ? '▲' : '▼') + '</i>'; };
        K[0].firstChild.textContent = L.earnT; K[0].lastChild.innerHTML = ar(totalU > 0) + money(totalU);
        K[1].firstChild.textContent = L.earnP + ' · ' + (n ? n + ' ' + L.d : L.all.toLowerCase()); K[1].lastChild.innerHTML = ar(sum > 0) + (sum > 0 ? '+' : '') + money(sum);
        K[2].firstChild.textContent = L.earnB; K[2].lastChild.innerHTML = bi >= 0 ? ar(true) + lbl(days[bi]) + ' · ' + money(vals[bi]) : ar(false) + '—';
        K[3].firstChild.textContent = L.earnN; K[3].lastChild.innerHTML = ar((n ? nn : cnt) > 0) + String(n ? nn : cnt);
      }
    });
    c.msg(L.load);
    var use = function (rows) {
      rows.forEach(function (r) {
        var m = /^(\d{1,2})\.(\d{1,2})\.(\d{4})/.exec(r.date || ''); if (!m) return;
        var d = new Date(+m[3], +m[2] - 1, +m[1]), k = key(d), a = parseFloat(String(r.amt).replace(/,/g, '')) || 0, cur = String(r.amt).split(' ').pop();
        if (!first || d < first) first = d; cnt++; nBy[k] = (nBy[k] || 0) + 1;
        if (/^(USDT|USD|\$)$/i.test(cur)) { var e = by[k] = by[k] || { sum: 0, n: 0, who: [] }; e.sum += a; e.n++; if (r.user && e.who.indexOf(r.user) < 0) e.who.push(r.user); totalU += a; }
        else { (other[k] = other[k] || []).push('+' + r.amt + (r.user ? ' ' + L.from + ' ' + r.user : '')); oTot[cur] = (oTot[cur] || 0) + a; }
      });
      var ex = Object.keys(oTot).map(function (k) { return '+' + (Math.round(oTot[k] * 1e4) / 1e4) + ' ' + k; }).join(', ');
      if (ex) { var sp = document.createElement('span'); sp.style.opacity = '.8'; sp.textContent = ex; host.querySelector('.ckF').appendChild(sp); }
      c.msg(cnt ? '' : L.noe); c.draw(c.n);
      lastPartner(rows);
    };
    refLoad().then(use).catch(function () { c.msg(L.err); });
  })();
  /* ---------- «Моя команда»: glass tiles show real stats as bars (per day), not decoration ---------- */
  (function () {
    var tiles = [].slice.call(document.querySelectorAll('.cabContent > .itemPanel.phx-glass, .cabContent > .itemPanel.lastPartner')); if (!tiles.length) return;
    var D = function (gl) { return Math.max(12, Math.min(30, Math.round(gl.offsetWidth / 16))); };
    var series = function (n, by) { var out = [], nw = new Date(); for (var i = n - 1; i >= 0; i--) { var d = new Date(nw.getFullYear(), nw.getMonth(), nw.getDate() - i); out.push([d, by[key(d)] || 0]); } return out; };
    var bucket = function (rows, f) {
      var by = {};
      rows.forEach(function (r) {
        if (f && !f(r)) return;
        var m = /^(\d{1,2})\.(\d{1,2})\.(\d{4})/.exec(r.date || ''), a = String(r.amt || '').split(' ');
        if (!m || !/^(USDT|USD)$/i.test(a[a.length - 1] || '')) return;
        var k = key(new Date(+m[3], +m[2] - 1, +m[1])); by[k] = (by[k] || 0) + (parseFloat(String(a[0]).replace(/,/g, '')) || 0);
      });
      return by;
    };
    var paint = function (t, by) {
      var gl = t.querySelector('.gl'); if (!gl || !gl.offsetWidth) return;
      var s = series(D(gl), by), mx = 0, mi = -1; s.forEach(function (x, i) { if (x[1] > mx) { mx = x[1]; mi = i; } });
      var w = gl.querySelector('.phx-bars'); if (!w) { w = document.createElement('div'); w.className = 'phx-bars'; gl.appendChild(w); }
      w.classList.add('st');
      w.innerHTML = s.map(function (x, i) { return '<i' + (i === mi ? ' class="hi"' : '') + ' title="' + lbl(x[0]) + ' · ' + money(x[1]) + '" style="height:' + (x[1] ? Math.max(8, x[1] / mx * 100) : 3).toFixed(1) + '%"></i>'; }).join('');
    };
    var lab = function (t) { return (t.querySelector('.cabLabel') || {}).textContent || ''; };
    refLoad().then(function (rows) {
      tiles.forEach(function (t) {
        if (t.classList.contains('lastPartner')) { var nm = ((t.querySelector('.cabValue') || {}).textContent || '').trim(); paint(t, bucket(rows, function (r) { return r.user === nm; })); }
        else if (/реферал|referr/i.test(lab(t))) paint(t, bucket(rows));
      });
    }).catch(function () {});
    var bt = tiles.filter(function (t) { return /бонус|bonus/i.test(lab(t)); })[0];
    if (bt) fetch('/transactions/?Filter%5Bfrom%5D=&Filter%5Bto%5D=&Filter%5Btype%5D=BONUS&Filter%5Bstatus%5D=COMPLETED', { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (h) {
      var d = new DOMParser().parseFromString(h, 'text/html'), rows = [];
      [].forEach.call(d.querySelectorAll('.historyTable .accordItem'), function (it) { var v = [].map.call(it.querySelectorAll('.accordTitle .item .cabValue'), function (x) { return x.textContent.replace(/\s+/g, ' ').trim(); }); rows.push({ date: v[2] || '', amt: v[3] || '' }); });
      paint(bt, bucket(rows));
    }).catch(function () {});
  })();
  /* ---------- «Моя команда»: leader tiles (title + turnover + 100-lines volume) merged into one tile → 4 tiles in the row ---------- */
  setTimeout(function () {
    var c = document.querySelector('.cabContent'), lp = c && c.querySelector(':scope > .lastPartner'); if (!lp || c.querySelector('.phx-lead')) return;
    var top = lp.getBoundingClientRect().top;
    var ex = [].filter.call(c.children, function (x) {
      if (x === lp || x.classList.contains('phx-glass') || x.offsetHeight === 0) return false;
      return Math.abs(x.getBoundingClientRect().top - top) < 6;
    });
    if (ex.length < 2) return;
    var title = '', rows = [];
    ex.forEach(function (x) {
      var vs = x.querySelectorAll('.cabValue');
      if (!vs.length) { if (!title) title = x.textContent.replace(/\s+/g, ' ').trim(); return; }
      var ic = x.querySelector('.cabIcon');
      [].forEach.call(vs, function (v) {
        var lb = v.parentNode.querySelector('.cabLabel') || x.querySelector('.cabLabel');
        rows.push({ ic: ic ? ic.className : '', l: lb ? lb.textContent.replace(/\s+/g, ' ').replace(/:\s*$/, '').trim() : '', v: v.textContent.replace(/\s+/g, ' ').trim() });
      });
    });
    if (!rows.length) return;
    var t = document.createElement('div'); t.className = 'itemPanel cabPanel phx-lead';
    t.innerHTML = (title ? '<div class="lt"></div>' : '') + '<div class="lr">' + rows.map(function () { return '<div class="r"><i></i><span></span><b></b></div>'; }).join('') + '</div>';
    if (title) t.querySelector('.lt').textContent = title;
    [].forEach.call(t.querySelectorAll('.r'), function (r, i) { var o = rows[i]; if (o.ic) r.querySelector('i').className = o.ic; r.querySelector('span').textContent = o.l; r.querySelector('b').textContent = o.v; if (/^\+/.test(o.v)) r.querySelector('b').classList.add('up'); });
    t.style.order = getComputedStyle(ex[0]).order;
    c.insertBefore(t, ex[0]); ex.forEach(function (x) { x.classList.add('phx-hid-lead'); });
  }, 500);
  /* ---------- «Последние дополнения»: only the newest partner shown; the full list opens in its own window ---------- */
  (function () {
    var sl = document.querySelector('.cabContent .structureLatest'), ul = sl && sl.querySelector('.structureLatestList'); if (!ul || sl.classList.contains('phx-sl1')) return;
    var n = ul.children.length; if (n < 2) return;
    sl.classList.add('phx-sl1');
    var ttl = ((sl.querySelector('.textTitle') || {}).textContent || '').trim();
    var T2 = RU ? { all: 'Все дополнения', close: 'Закрыть' } : { all: 'All additions', close: 'Close' };
    var focus = function (c) {
      var nm = ((c && c.querySelector('.nameItem .cabValue')) || {}).textContent; nm = (nm || '').trim();
      if (window.__phxCsOpen && nm) return window.__phxCsOpen(nm);
      var cs = document.querySelector('.phx-cs'), inp = cs && cs.querySelector('.csTools input[type=text]'); if (!inp || !nm) return;
      inp.value = nm; inp.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }));
      cs.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };
    var b = document.createElement('button'); b.type = 'button'; b.className = 'phx-slall'; b.innerHTML = '<span></span><em></em>';
    b.querySelector('span').textContent = T2.all; b.querySelector('em').textContent = n;
    var bx = document.createElement('div'); bx.className = 'phx-slbtns'; bx.appendChild(b);
    var ab = sl.querySelector('.phx-allbtn'); if (ab) bx.appendChild(ab); sl.appendChild(bx);
    var md = null;
    var close = function () { if (md) md.classList.remove('on'); document.documentElement.classList.remove('phx-noscroll'); };
    var open = function () {
      if (!md) {
        md = document.createElement('div'); md.className = 'phx-slm';
        md.innerHTML = '<div class="bk"></div><div class="pn" role="dialog" aria-modal="true"><div class="hd"><b></b><em></em><button type="button" class="x">×</button></div><div class="ls"></div></div>';
        md.querySelector('.hd b').textContent = String(ttl).replace('стрктуре', 'структуре'); md.querySelector('.hd em').textContent = n; md.querySelector('.x').setAttribute('aria-label', T2.close);
        md.querySelector('.ls').appendChild(ul.cloneNode(true)); document.body.appendChild(md);
        /* our style: a coloured avatar with the first letter, the level as a coloured chip, a level-coloured edge */
        var SLC = ['#fd6a1f', '#ffb020', '#34d399', '#ff8a4c', '#22c55e', '#ffcf5c', '#6ee7b7', '#fd4b03'];
        [].forEach.call(md.querySelectorAll('.partnerCard'), function (c) {
          var nmE = c.querySelector('.nameItem .cabValue'), lvE = c.querySelector('.levelItem .cabValue'), lv = parseInt((lvE || {}).textContent, 10) || 1, av = c.querySelector('.ava');
          c.style.setProperty('--lc', SLC[(lv - 1) % SLC.length]);
          if (av && nmE) av.textContent = (nmE.textContent.trim().charAt(0) || '?').toUpperCase();
          if (lvE) lvE.textContent = lv + ' ' + (RU ? 'ур.' : 'lvl');
        });
        md.querySelector('.bk').addEventListener('click', close); md.querySelector('.x').addEventListener('click', close);
        md.querySelector('.ls').addEventListener('click', function (e) { var c = e.target.closest && e.target.closest('.partnerCard'); if (!c) return; close(); focus(c); });
      }
      md.classList.add('on'); document.documentElement.classList.add('phx-noscroll');
    };
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    b.addEventListener('click', open);
    ul.addEventListener('click', function (e) { var c = e.target.closest && e.target.closest('.partnerCard'); if (c) focus(c); });
  })();

  /* ---------- «Партнерская программа» v2: hero (current rank + eye picture, next rank), flat rank row with statuses, level rates as tiles ---------- */
  (function () {
    var tabs = document.querySelector('.cabContent .programTabs'); if (!tabs || tabs.querySelector('.phx-ph')) return;
    var links = [].slice.call(tabs.querySelectorAll('.tabsList a')), cur = -1;
    links.forEach(function (a, i) { if (cur < 0 && a.parentNode.classList.contains('me')) cur = i; });
    if (cur < 0) links.forEach(function (a, i) { if (cur < 0 && a.classList.contains('active')) cur = i; });
    if (cur < 0) return;
    var T = RU ? { cur: 'Ваш текущий ранг', of: 'из', lvO: 'уровней открыто', next: 'Следующий ранг', cond: 'Условия ранга', top: 'Максимальный ранг', topS: 'Все уровни открыты', st: ['✓ Достигнут', 'Ваш ранг', 'Следующий', '🔒 Закрыт'], rates: 'Ставки по уровням', rS: 'Процент с депозитов партнёров', open: 'открыто', lvl: 'Уровень' }
      : { cur: 'Your current rank', of: 'of', lvO: 'levels open', next: 'Next rank', cond: 'Rank conditions', top: 'Top rank', topS: 'All levels are open', st: ['✓ Reached', 'Your rank', 'Next', '🔒 Locked'], rates: 'Rates by level', rS: 'Percent from partners’ deposits', open: 'open', lvl: 'Level' };
    var nm = function (a) { var c = a.cloneNode(true); [].forEach.call(c.querySelectorAll('em,img,small,.decor'), function (x) { x.remove(); }); return c.textContent.replace(/\s+/g, ' ').trim(); };
    var paneOf = function (a) { try { return tabs.querySelector(a.getAttribute('href')); } catch (e) { return null; } };
    var lvls = function (pane) { var o = [], lk = 0; if (pane) [].forEach.call(pane.querySelectorAll('.levelList .levelCard'), function (c) { var p = c.querySelector('.percent'); if (p) o.push({ n: (((c.querySelector('.level') || {}).textContent || '').match(/\d+/) || [o.length + 1])[0], p: p.textContent.trim() }); else lk++; }); return { o: o, lk: lk }; };
    /* rank row: status line under each name */
    links.forEach(function (a, i) {
      if (a.querySelector('.ss')) return; var s = document.createElement('small'); s.className = 'ss ' + (i < cur ? 'ok' : i === cur ? 'me' : i === cur + 1 ? 'nx' : 'lk');
      s.textContent = T.st[i < cur ? 0 : i === cur ? 1 : i === cur + 1 ? 2 : 3]; a.appendChild(s); a.parentNode.classList.add('phx-r2');
    });
    /* hero */
    var L = lvls(paneOf(links[cur])), nx = links[cur + 1], h = document.createElement('div'); h.className = 'phx-ph';
    h.innerHTML = '<div class="hc"><div class="ey"></div><div class="tx"><span class="lb"></span><b class="rn"></b><span class="cnt"><b></b><i></i></span></div></div>' +
      '<div class="nx"><div class="tp"><div><span class="lb"></span><b class="rn"></b></div><img class="ri" alt=""></div><button type="button" class="go"></button></div>';
    var q = function (x) { return h.querySelector(x); };
    q('.hc .lb').textContent = T.cur; q('.hc .rn').textContent = nm(links[cur]);
    if (L.o.length) { q('.cnt b').textContent = L.o.length + ' ' + T.of + ' ' + (L.o.length + L.lk); q('.cnt i').textContent = T.lvO; } else q('.cnt').remove();
    if (nx) {
      q('.nx .lb').textContent = T.next; q('.nx .rn').textContent = nm(nx); var ni = nx.querySelector('img.ri'); if (ni) q('.nx .ri').src = ni.src; else q('.nx .ri').remove();
      q('.go').textContent = T.cond + ' ›';
      q('.go').addEventListener('click', function () { nx.click(); setTimeout(function () { var p = paneOf(nx), sp = p && (p.querySelector('.statusPanel') || p); if (sp) sp.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 150); });
    } else { q('.nx .lb').textContent = T.top; q('.nx .rn').textContent = T.topS; q('.nx .ri').remove(); q('.go').remove(); h.classList.add('top'); }
    tabs.insertBefore(h, tabs.firstChild);
    /* level rates as tiles (each rank tab) */
    links.forEach(function (a) {
      var pane = paneOf(a), lv = pane && pane.querySelector('.phx-lv'); if (!lv || lv.querySelector('.phx-lg')) return;
      var D = lvls(pane); if (!D.o.length) return;
      var num = function (s) { return parseFloat(String(s).replace(',', '.').replace(/[^0-9.]/g, '')) || 0; }, mx = Math.max.apply(null, D.o.map(function (x) { return num(x.p); }).concat([0.0001]));
      var g = document.createElement('div'); g.className = 'phx-lg';
      g.innerHTML = D.o.map(function (x, i) { var k = num(x.p) / mx; return '<div class="t' + (i === 0 ? ' hi' : '') + '" style="--k:' + k.toFixed(3) + '"><span>' + esc(T.lvl + ' ' + x.n) + '</span><b>' + esc(x.p) + '</b></div>'; }).join('');
      var hb = lv.querySelector('.lh b'), hs = lv.querySelector('.lh span'); if (hb) hb.textContent = T.rates; if (hs) hs.textContent = T.rS;
      var lh = lv.querySelector('.lh'); if (lh && !lh.querySelector('.bd')) { var bd = document.createElement('em'); bd.className = 'bd'; bd.textContent = D.o.length + ' ' + T.open; lh.appendChild(bd); }
      var lc = lv.querySelector('.lc'); lv.insertBefore(g, lc ? lc.nextSibling : null); lv.classList.add('phx-lg2');
    });
  })();
  /* «Моя команда»: the referral link card fills its height — the QR code right in the card and share buttons under the link */
  (function () {
    if (location.pathname.indexOf('/partner/') !== 0) return;
    var n = 0;
    (function go() {
      var li = document.querySelector('.cabContent .linkInfo.qrPanel'), im = li && li.querySelector('.qrItem img, .qrImage img');
      if (!li || !im || !im.getAttribute('src')) { if (++n < 20) setTimeout(go, 500); return; }
      if (li.querySelector('.phx-lqr')) return;
      var inp = li.querySelector('#refLink, input'), url = inp ? (inp.value || inp.textContent || '').trim() : '', tx = RU ? 'Присоединяйся к PHOINEXES' : 'Join PHOINEXES';
      var w = document.createElement('div'); w.className = 'phx-lqr';
      w.innerHTML = '<div class="q"><img alt="QR"></div><small></small><div class="sh"><a class="tg" target="_blank" rel="noopener">Telegram</a><a class="wa" target="_blank" rel="noopener">WhatsApp</a></div>';
      w.querySelector('img').src = im.getAttribute('src');
      w.querySelector('small').textContent = RU ? 'Отсканируйте камерой телефона — откроется ваша ссылка' : 'Scan with a phone camera to open your link';
      if (url) { w.querySelector('.tg').href = 'https://t.me/share/url?url=' + encodeURIComponent(url) + '&text=' + encodeURIComponent(tx); w.querySelector('.wa').href = 'https://wa.me/?text=' + encodeURIComponent(tx + ' ' + url); }
      else w.querySelector('.sh').remove();
      var fi = li.querySelector('.formItem'); li.insertBefore(w, fi && fi.parentNode === li ? fi.nextSibling : null);
      li.classList.add('phx-lqrOn');
    })();
  })();
})();
/* right column: the «Пополнено / Выведено» totals stay folded behind a small button until someone opens them */
(function () {
  var go = function () {
    var h = document.querySelector('.cabRightContent .balanceInnerHead'); if (!h || h.__phxF) return; h.__phxF = 1;
    var ru = /^ru/i.test(document.documentElement.lang || '');
    var b = document.createElement('button'); b.type = 'button'; b.className = 'phx-bihb';
    var lb = function () { var o = h.classList.contains('phx-bio'); b.textContent = (ru ? 'Пополнено и выведено' : 'Deposited & withdrawn') + (o ? ' ▴' : ' ▾'); };
    b.addEventListener('click', function () { h.classList.toggle('phx-bio'); lb(); }); lb();
    h.parentNode.insertBefore(b, h);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  setTimeout(go, 1500);
})();

/* ---------- Referral sound: a coin «дзинь» + a toast when a new referral payment arrives.
   Runs only in this person's own logged-in browser and reads only their own history, so nobody else hears it.
   The newest referral ID is remembered per login; the first visit only sets the baseline (no sound).
   A bell in the «Сегодня» block turns the sound on/off (turning it on plays a preview). ---------- */
(function () {
  if (window.__phxRefSnd || !document.querySelector('.cabWrapper')) return;
  window.__phxRefSnd = 1;
  var RU = /^ru/i.test(document.documentElement.lang || '');
  var T = RU ? { t: 'Реферальное начисление', on: 'Звук реферальных: включён', off: 'Звук реферальных: выключен', bell: 'Звук при реферальных начислениях', test: 'Так звучит новое реферальное начисление' }
             : { t: 'Referral payment', on: 'Referral sound: on', off: 'Referral sound: off', bell: 'Sound for referral payments', test: 'This is how a new referral payment sounds' };
  var login = '';
  try { var wn = document.querySelector('.cabLeftContent .welcomePanel .welcomeItem .cabValue, .cabLeftContent .welcomePanel .welcomeItem'); login = ((wn && wn.textContent) || '').replace(/\s+/g, ' ').trim().split(' ').pop() || ''; } catch (e) {}
  if (['kim789', 'broudygold'].indexOf(login.toLowerCase()) < 0) return; /* 04.12.2026: only for these accounts */
  var KS = 'phxRefSeen:' + login, KON = 'phxRefSnd', KL = 'phxRefLock';
  var on = function () { try { return localStorage.getItem(KON) !== '0'; } catch (e) { return true; } };

  /* sound: synthesized coin chime (no file needed); the audio unlocks on the first click/tap */
  var AC = null;
  var unlock = function () { try { if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); } catch (e) {} };
  ['pointerdown', 'keydown', 'touchstart'].forEach(function (ev) { document.addEventListener(ev, unlock, { passive: true, capture: true }); });
  var chime = function () {
    try {
      unlock(); if (!AC) return;
      var t0 = AC.currentTime + 0.02, g = AC.createGain(); g.connect(AC.destination); g.gain.value = 0.9;
      [[1318.5, 0, 0.55], [1975.5, 0.09, 0.9]].forEach(function (n) {
        var o = AC.createOscillator(), v = AC.createGain(), o2 = AC.createOscillator(), v2 = AC.createGain();
        o.type = 'sine'; o.frequency.value = n[0]; o2.type = 'sine'; o2.frequency.value = n[0] * 2.76;
        v.gain.setValueAtTime(0.0001, t0 + n[1]); v.gain.exponentialRampToValueAtTime(0.28, t0 + n[1] + 0.008); v.gain.exponentialRampToValueAtTime(0.0001, t0 + n[1] + n[2]);
        v2.gain.setValueAtTime(0.0001, t0 + n[1]); v2.gain.exponentialRampToValueAtTime(0.06, t0 + n[1] + 0.005); v2.gain.exponentialRampToValueAtTime(0.0001, t0 + n[1] + n[2] * 0.4);
        o.connect(v); v.connect(g); o2.connect(v2); v2.connect(g);
        o.start(t0 + n[1]); o.stop(t0 + n[1] + n[2] + 0.05); o2.start(t0 + n[1]); o2.stop(t0 + n[1] + n[2] + 0.05);
      });
    } catch (e) {}
  };
  /* the «Капусточка!» voice clip; the synthesized chime is the fallback if it cannot play */
  var KAP = null; try { KAP = new Audio('https://vpozhar556-star.github.io/phoinexes-widget/kapustochka.mp3'); KAP.preload = 'auto'; } catch (e) {}
  var ding = function () { if (!KAP) return chime(); try { KAP.currentTime = 0; var p = KAP.play(); if (p && p.catch) p.catch(function () { chime(); }); } catch (e) { chime(); } };

  /* toast */
  var st = document.createElement('style');
  st.textContent = '.phx-rsn{position:fixed;right:22px;bottom:84px;z-index:2147483000;display:flex;align-items:center;gap:12px;padding:12px 16px 12px 12px;border-radius:14px;background:linear-gradient(135deg,rgba(28,22,18,.97),rgba(14,14,17,.97));border:1px solid rgba(253,75,3,.55);box-shadow:0 10px 40px rgba(0,0,0,.55),0 0 24px rgba(253,75,3,.25);color:#fff;font:500 13px/1.3 Inter,system-ui,sans-serif;transform:translateY(16px);opacity:0;transition:transform .35s cubic-bezier(.2,.9,.3,1.2),opacity .3s;pointer-events:none;max-width:calc(100vw - 44px)}'
    + '.phx-rsn.on{transform:none;opacity:1;pointer-events:auto}.phx-rsn .c{width:38px;height:38px;flex:none;border-radius:50%;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 35% 30%,#ffd27a,#fd8a03 60%,#b84f00);box-shadow:0 0 16px rgba(253,138,3,.6);font:700 18px/1 Inter,sans-serif;color:#3a1a00}'
    + '.phx-rsn b{display:block;font-size:17px;color:#3ddc97;letter-spacing:.01em}.phx-rsn small{display:block;color:#a9a9b3;font-size:11.5px;margin-top:2px}'
    + '.phx-td .h{position:relative}.phx-td .phx-rbell{margin-left:auto;margin-right:8px;width:22px;height:22px;border-radius:7px;border:0;padding:0;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;background:rgba(255,255,255,.06);color:#ff8a4c;align-self:center}'
    + '.phx-td .phx-rbell svg{width:13px;height:13px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.phx-td .phx-rbell.off{color:#6d6d78}.phx-td .phx-rbell.off .x{display:inline}.phx-td .phx-rbell .x{display:none}.phx-td .phx-rbell:hover{background:rgba(253,75,3,.18)}';
  document.head.appendChild(st);
  var toastT;
  var toast = function (big, sub) {
    var el = document.querySelector('.phx-rsn');
    if (!el) { el = document.createElement('div'); el.className = 'phx-rsn'; el.innerHTML = '<span class="c">$</span><span><b></b><small></small></span>'; document.body.appendChild(el); el.addEventListener('click', function () { el.classList.remove('on'); }); }
    el.querySelector('b').textContent = big; el.querySelector('small').textContent = sub || '';
    requestAnimationFrame(function () { el.classList.add('on'); });
    clearTimeout(toastT); toastT = setTimeout(function () { el.classList.remove('on'); }, 7000);
  };

  /* bell toggle in the «Сегодня» block (the block redraws itself, so it is re-added when missing) */
  var bellSvg = '<svg viewBox="0 0 24 24"><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20a2 2 0 0 0 4 0"/><path class="x" d="M4 4l16 16"/></svg>';
  var bell = function () {
    var h = document.querySelector('.cabLeftContent .phx-td .h'); if (!h || h.querySelector('.phx-rbell')) return;
    var b = document.createElement('button'); b.type = 'button'; b.className = 'phx-rbell' + (on() ? '' : ' off'); b.title = T.bell; b.setAttribute('aria-label', T.bell); b.innerHTML = bellSvg;
    var sm = h.querySelector('small'); h.insertBefore(b, sm || null);
    b.addEventListener('click', function (e) {
      e.preventDefault(); e.stopPropagation();
      var v = !on(); try { localStorage.setItem(KON, v ? '1' : '0'); } catch (x) {}
      b.classList.toggle('off', !v);
      if (v) { unlock(); setTimeout(ding, 30); toast('+1.00 USDT', T.test); } else toast(T.off, '');
    });
  };
  [300, 1200, 3000, 6000].forEach(function (t) { setTimeout(bell, t); });
  new MutationObserver(function () { bell(); }).observe(document.querySelector('.cabLeftContent') || document.body, { childList: true, subtree: true });

  /* polling: page 1 of the person's own referral history */
  var check = function () {
    if (document.hidden) return;
    try { var lk = +localStorage.getItem(KL) || 0; if (Date.now() - lk < 25e3) return; localStorage.setItem(KL, String(Date.now())); } catch (e) {}
    fetch('/transactions/?Filter%5Bfrom%5D=&Filter%5Bto%5D=&Filter%5Btype%5D=REFERRAL&Filter%5Bstatus%5D=COMPLETED&page=1', { credentials: 'same-origin', cache: 'no-store' }).then(function (r) { return r.ok ? r.text() : null; }).then(function (h) {
      if (!h) return;
      var d = new DOMParser().parseFromString(h, 'text/html'), rows = [];
      [].forEach.call(d.querySelectorAll('.historyTable .accordItem'), function (it) {
        var v = [].map.call(it.querySelectorAll('.accordTitle .item .cabValue'), function (x) { return x.textContent.replace(/\s+/g, ' ').trim(); });
        var id = parseInt((v[0] || '').replace(/\D/g, ''), 10), a = (v[3] || '').split(' ');
        if (id) rows.push({ id: id, sum: parseFloat((a[0] || '').replace(/,/g, '')) || 0, cur: a[a.length - 1] || '' });
      });
      if (!rows.length) return;
      var top = Math.max.apply(null, rows.map(function (r) { return r.id; }));
      var seen = 0; try { seen = +localStorage.getItem(KS) || 0; } catch (e) {}
      if (!seen) { try { localStorage.setItem(KS, String(top)); } catch (e) {} return; }
      if (top <= seen) return;
      try { localStorage.setItem(KS, String(top)); } catch (e) {}
      var fresh = rows.filter(function (r) { return r.id > seen; }), byC = {};
      fresh.forEach(function (r) { byC[r.cur] = (byC[r.cur] || 0) + r.sum; });
      var big = Object.keys(byC).map(function (c) { return '+' + byC[c].toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 6 }) + ' ' + c; }).join(' · ');
      toast(big, T.t + (fresh.length > 1 ? ' ×' + fresh.length : ''));
      if (on()) ding();
    }).catch(function () {});
  };
  setTimeout(check, 4000);
  setInterval(check, 60e3);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) setTimeout(check, 800); });
})();

/* ---------- «Вывод»: · $ value under each coin that has something on it (the same as on «Пополнение») ---------- */
(function () {
  if (location.pathname.indexOf('/withdraw/') !== 0) return;
  var f = document.getElementById('withdraw-form'); if (!f || f.__phxWdUsd) return; f.__phxWdUsd = true;
  var tx = function (el) { return el ? el.textContent.replace(/\s+/g, ' ').trim() : ''; };
  var nm = function (s) { return parseFloat(String(s || '').replace(/[^0-9.]/g, '')) || 0; };
  var SY = { BNB: 'BNBUSDT', BTC: 'BTCUSDT', ETH: 'ETHUSDT', TRX: 'TRXUSDT', LTC: 'LTCUSDT', XRP: 'XRPUSDT', DASH: 'DASHUSDT', SOL: 'SOLUSDT', TON: 'TONUSDT', DOGE: 'DOGEUSDT' };
  [].forEach.call(f.querySelectorAll('.currencyLabel'), function (l) {
    var c = tx(l.querySelector('.name')).toUpperCase(), s = l.querySelector('.sum'), a = nm(s && s.textContent); if (!SY[c] || !(a > 0) || l.querySelector('.phx-usd')) return;
    fetch('https://data-api.binance.vision/api/v3/ticker/price?symbol=' + SY[c]).then(function (r) { return r.json(); }).then(function (j) {
      var p = parseFloat(j && j.price); if (!(p > 0)) return; var v = a * p, e = document.createElement('em'); e.className = 'phx-usd';
      e.textContent = '$' + (v >= 100 ? Math.round(v).toLocaleString('en-US') : v.toFixed(2)); s.parentNode.insertBefore(e, s.nextSibling);
    }).catch(function () {});
  });
})();

/* ---------- New partner sound: when someone registers under the person in line 1 or 2, a voice clip plays and a toast names them.
   Only for the accounts listed below, only in their own browser; the bell in «Сегодня» turns it off together with the referral sound.
   The first visit only remembers the current line 1–2 (no sound); /partner/ is read every 3 minutes while the tab is open. ---------- */
(function () {
  if (window.__phxNpSnd || !document.querySelector('.cabWrapper')) return;
  var login = '';
  try { var wn = document.querySelector('.cabLeftContent .welcomePanel .welcomeItem .cabValue, .cabLeftContent .welcomePanel .welcomeItem'); login = ((wn && wn.textContent) || '').replace(/\s+/g, ' ').trim().split(' ').pop() || ''; } catch (e) {}
  if (['kim789', 'broudygold'].indexOf(login.toLowerCase()) < 0) return;
  window.__phxNpSnd = 1;
  var RU = /^ru/i.test(document.documentElement.lang || '');
  var KS = 'phxNpSeen2:' + login, KL = 'phxNpLock', KON = 'phxRefSnd';
  var on = function () { try { return localStorage.getItem(KON) !== '0'; } catch (e) { return true; } };
  var AU = null; try { AU = new Audio('https://vpozhar556-star.github.io/phoinexes-widget/newpartner.mp3'); AU.preload = 'auto'; } catch (e) {}
  var play = function () { if (!AU || !on()) return; try { AU.currentTime = 0; var p = AU.play(); if (p && p.catch) p.catch(function () {}); } catch (e) {} };
  var tT;
  var toast = function (big, sub) {
    var el = document.querySelector('.phx-rsn.phx-np');
    if (!el) { el = document.createElement('div'); el.className = 'phx-rsn phx-np'; el.style.bottom = '160px'; el.innerHTML = '<span class="c" style="background:radial-gradient(circle at 35% 30%,#a7f3d0,#34d399 60%,#0f766e);color:#053b2f">+</span><span><b style="color:#fff"></b><small></small></span>'; document.body.appendChild(el); el.addEventListener('click', function () { el.classList.remove('on'); }); }
    el.querySelector('b').textContent = big; el.querySelector('small').textContent = sub || '';
    requestAnimationFrame(function () { el.classList.add('on'); });
    clearTimeout(tT); tT = setTimeout(function () { el.classList.remove('on'); }, 9000);
  };
  var check = function () {
    if (document.hidden) return;
    try { var lk = +localStorage.getItem(KL) || 0; if (Date.now() - lk < 45e3 && !/phxnptest=1/.test(location.search)) return; localStorage.setItem(KL, String(Date.now())); } catch (e) {}
    fetch('/partner/', { credentials: 'same-origin', cache: 'no-store' }).then(function (r) { return r.ok ? r.text() : null; }).then(function (h) {
      if (!h) return;
      var d = new DOMParser().parseFromString(h, 'text/html'), now = {};
      [].forEach.call(d.querySelectorAll('#modal-structure .structureList li[data-name]'), function (li) {
        var m = /(\d+)/.exec(li.dataset.careerSearchLevel || ''), l = m ? +m[1] : 0;
        if (l >= 1 && li.dataset.name) now[li.dataset.name] = l; /* 04.12.2026: every line, not only 1–2 */
      });
      var names = Object.keys(now);
      /* ?phxnptest=1 — sound check: shows how many line-1 / line-2 partners the script sees and plays the sound */
      if (/phxnptest=1/.test(location.search)) { var c1 = 0, c2 = 0; names.forEach(function (n) { if (now[n] === 1) c1++; else c2++; }); toast((RU ? 'Проверка звука: ' : 'Sound test: ') + login, (RU ? '1 линия: ' : 'line 1: ') + c1 + ' · ' + (RU ? 'глубже: ' : 'deeper: ') + c2 + ' · ' + (RU ? 'всего: ' : 'total: ') + names.length); play(); }
      if (!names.length) return;
      var seen = null; try { seen = JSON.parse(localStorage.getItem(KS) || 'null'); } catch (e) {}
      try { localStorage.setItem(KS, JSON.stringify(names)); } catch (e) {}
      if (!seen) return;
      var sm = {}; seen.forEach(function (n) { sm[n] = 1; }); var fresh = names.filter(function (n) { return !sm[n]; });
      if (!fresh.length) return;
      var ln = function (l) { return RU ? l + ' линия' : 'line ' + l; };
      if (fresh.length === 1) toast((RU ? 'Новый партнёр: ' : 'New partner: ') + fresh[0], ln(now[fresh[0]]));
      else toast((RU ? 'Новых партнёров: ' : 'New partners: ') + fresh.length, fresh.slice(0, 3).join(', ') + (fresh.length > 3 ? '…' : ''));
      play();
    }).catch(function () {});
  };
  setTimeout(check, /phxnptest=1/.test(location.search) ? 1500 : 3000);
  setInterval(check, 60e3); /* 04.12.2026: every minute (was 3 min) */
  document.addEventListener('visibilitychange', function () { if (!document.hidden) setTimeout(check, 1500); });
})();

/* ---------- Withdrawal status in steps: Created → Processing → Sent, plus a link to the transaction in a blockchain explorer once the site shows its hash.
   Shown under each row of «Последние выводы» on «Вывод» and inside every withdrawal in «История». Only reads the page. ---------- */
(function () {
  if (window.__phxWst) return;
  var RU = /^ru/i.test(document.documentElement.lang || '');
  var css = document.createElement('style');
  css.textContent = '.phx-wst{display:flex;align-items:center;flex-wrap:wrap;gap:5px 6px;margin:2px 0 10px;font:600 10.5px/1.2 Arial,sans-serif;color:#7d7d88}'
    + '.phx-wst .s{display:inline-flex;align-items:center;gap:5px;white-space:nowrap}.phx-wst .s em{width:9px;height:9px;border-radius:50%;background:rgba(255,255,255,.14);flex:none}'
    + '.phx-wst .s.on{color:#3ddc97}.phx-wst .s.on em{background:#3ddc97;box-shadow:0 0 8px rgba(61,220,151,.55)}'
    + '.phx-wst .s.now{color:#ffb020}.phx-wst .s.now em{background:#ffb020;box-shadow:0 0 8px rgba(255,176,32,.55);animation:phxWsP 1.2s ease-in-out infinite}'
    + '.phx-wst>i{width:14px;height:2px;border-radius:2px;background:rgba(255,255,255,.14);flex:none}.phx-wst>i.on{background:#3ddc97}'
    + '.phx-wst .x{color:#ff6b6b}.phx-wst a{margin-left:auto;color:#ff8a4c!important;text-decoration:none;white-space:nowrap}.phx-wst a:hover{text-decoration:underline}'
    + '.accordContent .phx-wst{margin:4px 0 12px;font-size:11.5px}@keyframes phxWsP{50%{opacity:.35}}';
  document.head.appendChild(css);
  var exp = function (h, c) {
    if (/^0x[0-9a-f]{64}$/i.test(h)) return 'https://blockscan.com/tx/' + h;
    var m = { BTC: 'https://mempool.space/tx/', LTC: 'https://blockchair.com/litecoin/transaction/', DOGE: 'https://blockchair.com/dogecoin/transaction/', DASH: 'https://blockchair.com/dash/transaction/', XRP: 'https://xrpscan.com/tx/', SOL: 'https://solscan.io/tx/', TON: 'https://tonviewer.com/transaction/' };
    return (m[c] || 'https://tronscan.org/#/transaction/') + h;
  };
  window.__phxWst = function (it) {
    var v = [].map.call(it.querySelectorAll('.accordTitle .item .cabValue'), function (x) { return x.textContent.replace(/\s+/g, ' ').trim(); });
    var s = v[5] || '', k = /complet|выполн|заверш|успеш/i.test(s) ? 3 : /cancel|отмен/i.test(s) ? -1 : /process|процесс|обработ/i.test(s) ? 2 : 1;
    var hx = '';
    [].forEach.call(it.querySelectorAll('.cabLabel'), function (l) { if (/транзакц|transac|hash|txid/i.test(l.textContent)) { var n = l.nextElementSibling; hx = n ? n.textContent.replace(/\s+/g, '') : ''; } });
    if (!/^(0x)?[A-Za-z0-9]{40,}$/.test(hx)) hx = '';
    var c = ((v[3] || '').split(' ').pop() || '').toUpperCase();
    var el = document.createElement('div'); el.className = 'phx-wst';
    if (k < 0) el.innerHTML = '<span class="x">✕ ' + (RU ? 'Вывод отменён' : 'Withdrawal canceled') + '</span>';
    else {
      var L = RU ? ['Создан', 'В обработке', 'Отправлен'] : ['Created', 'Processing', 'Sent'];
      el.innerHTML = L.map(function (t, i) { return (i ? '<i' + (i < k ? ' class="on"' : '') + '></i>' : '') + '<span class="s' + (i < k ? ' on' : '') + (i === k - 1 && k < 3 ? ' now' : '') + '"><em></em>' + t + '</span>'; }).join('');
    }
    if (hx) { var a = document.createElement('a'); a.href = exp(hx, c); a.target = '_blank'; a.rel = 'noopener'; a.textContent = (RU ? 'Транзакция' : 'Transaction') + ' ↗'; el.appendChild(a); }
    return el;
  };
  /* «История»: the steps go into the details of every withdrawal */
  if (location.pathname.indexOf('/transactions/') === 0) {
    var run = function () {
      [].forEach.call(document.querySelectorAll('.historyTable .accordItem'), function (it) {
        if (it.__phxWst) return; var op = it.querySelector('.accordTitle .accentItem .cabValue') || it.querySelector('.accordTitle .item:nth-child(2) .cabValue');
        if (!op || !/вывод|withdraw/i.test(op.textContent)) return; it.__phxWst = 1;
        var ac = it.querySelector('.accordContent'); if (ac) ac.insertBefore(window.__phxWst(it), ac.firstChild);
      });
    };
    run(); setInterval(run, 1500);
  }
})();

/* ---------- First steps for a newcomer on «Мой офис»: a short 3-step tour — top up → choose a plan → invite a partner.
   Shown only to accounts without any deposit yet (read from «Мои активы»), once per browser; «Пропустить» or the last step closes it for good.
   ?phxtour=1 opens it again for anyone. Only highlights the site's own buttons; nothing is changed on the account. ---------- */
(function () {
  if (window.__phxTour || !/^\/account\/?$/.test(location.pathname) || !document.querySelector('.cabWrapper')) return;
  window.__phxTour = 1;
  var force = /[?&]phxtour=1/.test(location.search);
  try { if (!force && localStorage.getItem('phxTour') === 'done') return; } catch (e) {}
  var RU = /^ru/i.test(document.documentElement.lang || '');
  var T = RU ? { h: 'Первые шаги', of: 'из', skip: 'Пропустить', next: 'Далее →', back: '← Назад', done: 'Понятно ✓', go: ['Пополнить →', 'К планам →', 'Скопировать ссылку'],
      s: [['Пополните баланс', 'Откройте «Пополнение», выберите валюту и скопируйте свой адрес — отправьте на него средства, и баланс зачислится автоматически.'],
          ['Выберите план', 'В разделе «Инвестировать» выберите план и сумму — калькулятор сразу покажет начисления и дату возврата капитала. Начисления идут по рабочим дням.'],
          ['Пригласите партнёра', 'Скопируйте свою реферальную ссылку и отправьте её друзьям — когда они зарегистрируются по ней, они появятся в вашей команде.']], cp: 'Ссылка скопирована ✓' }
    : { h: 'First steps', of: 'of', skip: 'Skip', next: 'Next →', back: '← Back', done: 'Got it ✓', go: ['Top up →', 'See the plans →', 'Copy the link'],
      s: [['Top up your balance', 'Open «Top up», choose a currency and copy your address — send funds to it and your balance is credited automatically.'],
          ['Choose a plan', 'In «Invest» pick a plan and an amount — the calculator shows the accruals and the capital return date at once. Accruals come on working days.'],
          ['Invite a partner', 'Copy your referral link and send it to friends — when they sign up with it, they appear in your team.']], cp: 'Link copied ✓' };
  var vis = function (el) { if (!el) return false; var r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  var pick = function (list) { for (var i = 0; i < list.length; i++) { var e = list[i]; if (typeof e === 'string') { var all = document.querySelectorAll(e); for (var j = 0; j < all.length; j++) if (vis(all[j])) return all[j]; } else if (vis(e)) return e; } return null; };
  var refBox = function () { var t = [].filter.call(document.querySelectorAll('.cabContent b, .cabContent span, .cabContent div'), function (e) { return !e.children.length && /^(моя реферальная ссылка|my referral link)$/i.test(e.textContent.trim()); })[0]; return t ? (t.closest('.phx-refl, .cabPanel, section') || t.parentNode) : null; };
  var refLink = function () { var i = document.querySelector('.cabContent input[value*="?user="]'); if (i) return i.value; var e = [].filter.call(document.querySelectorAll('.cabContent *'), function (x) { return !x.children.length && /\?user=/.test(x.textContent); })[0]; return e ? e.textContent.trim() : ''; };
  var TG = [
    function () { return pick(['.cabContent a[href="/wallets/"]', '.cabLeftContent a[href="/wallets/"]']); },
    function () { return pick(['.cabContent a[href="/invest/"]', '.cabLeftContent a[href="/invest/"]']); },
    function () { return pick([refBox(), '.cabLeftContent a[href="/partner/"]']); }
  ];
  var GO = ['/wallets/', '/invest/', null];

  var start = function () {
    var css = document.createElement('style');
    css.textContent = '.phx-tring{position:fixed;z-index:2147482990;border-radius:14px;box-shadow:0 0 0 3px #fd4b03,0 0 22px 6px rgba(253,75,3,.55),0 0 0 9999px rgba(5,5,8,.62);pointer-events:none;transition:all .35s cubic-bezier(.2,.8,.2,1)}'
      + '.phx-tcard{position:fixed;z-index:2147482995;left:50%;bottom:24px;transform:translateX(-50%);width:min(440px,calc(100vw - 28px));box-sizing:border-box;padding:18px 18px 14px;border-radius:18px;background:linear-gradient(160deg,rgba(30,22,17,.98),rgba(12,12,15,.98));border:1px solid rgba(253,75,3,.55);box-shadow:0 20px 60px rgba(0,0,0,.6),0 0 30px rgba(253,75,3,.2);color:#e9e9ec;font:400 13.5px/1.45 Inter,system-ui,sans-serif;animation:phxTin .35s ease-out}'
      + '@keyframes phxTin{from{opacity:0;transform:translate(-50%,14px)}to{opacity:1;transform:translate(-50%,0)}}'
      + '.phx-tcard .tp{display:flex;align-items:center;gap:8px;margin-bottom:8px;font:600 11px/1 Inter,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#ff8a4c}.phx-tcard .tp .dots{display:flex;gap:5px;margin-left:auto}.phx-tcard .tp .dots i{width:22px;height:4px;border-radius:3px;background:rgba(255,255,255,.14)}.phx-tcard .tp .dots i.on{background:#fd4b03}'
      + '.phx-tcard h4{margin:0 0 6px;font:700 18px/1.25 Inter,sans-serif;color:#fff}.phx-tcard p{margin:0 0 14px;color:#b9b9c3}'
      + '.phx-tcard .bt{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.phx-tcard button,.phx-tcard a{font:600 13px/1 Inter,sans-serif;border-radius:11px;padding:10px 14px;cursor:pointer;text-decoration:none;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.05);color:#e9e9ec}'
      + '.phx-tcard .pr{background:linear-gradient(90deg,#fd4b03,#ff8a4c);border-color:transparent;color:#fff}.phx-tcard .sk{background:none;border:none;color:#8d8d97;padding:10px 4px;margin-right:auto}.phx-tcard .sk:hover{color:#fff}';
    document.head.appendChild(css);
    var ring = document.createElement('div'); ring.className = 'phx-tring'; document.body.appendChild(ring);
    var card = document.createElement('div'); card.className = 'phx-tcard'; card.setAttribute('role', 'dialog'); document.body.appendChild(card);
    var i = 0, tgt = null;
    var place = function () {
      if (!tgt || !vis(tgt)) { ring.style.opacity = '0'; return; }
      var r = tgt.getBoundingClientRect(), p = 6; ring.style.opacity = '1';
      ring.style.left = (r.left - p) + 'px'; ring.style.top = (r.top - p) + 'px'; ring.style.width = (r.width + p * 2) + 'px'; ring.style.height = (r.height + p * 2) + 'px';
      var cr = card.getBoundingClientRect(); card.style.bottom = (r.bottom > innerHeight - cr.height - 40) && r.top > cr.height + 40 ? '' : '24px'; card.style.top = card.style.bottom ? '' : '24px';
    };
    var end = function () { try { localStorage.setItem('phxTour', 'done'); } catch (e) {} ring.remove(); card.remove(); removeEventListener('scroll', place, true); removeEventListener('resize', place); };
    var draw = function () {
      tgt = TG[i](); if (tgt) tgt.scrollIntoView({ block: 'center', behavior: 'smooth' });
      var s = T.s[i];
      card.innerHTML = '<div class="tp"><span>' + T.h + ' · ' + (i + 1) + ' ' + T.of + ' 3</span><span class="dots"><i></i><i></i><i></i></span></div><h4></h4><p></p><div class="bt"><button type="button" class="sk"></button></div>';
      [].forEach.call(card.querySelectorAll('.dots i'), function (d, k) { if (k <= i) d.classList.add('on'); });
      card.querySelector('h4').textContent = s[0]; card.querySelector('p').textContent = s[1];
      var bt = card.querySelector('.bt'), sk = bt.querySelector('.sk'); sk.textContent = T.skip; sk.onclick = end;
      if (i > 0) { var b0 = document.createElement('button'); b0.type = 'button'; b0.textContent = T.back; b0.onclick = function () { i--; draw(); }; bt.appendChild(b0); }
      if (GO[i]) { var a = document.createElement('a'); a.href = GO[i]; a.textContent = T.go[i]; a.onclick = function () { if (i === 2) end(); }; bt.appendChild(a); }
      else { var lk = refLink(); if (lk) { var c = document.createElement('button'); c.type = 'button'; c.textContent = T.go[2]; c.onclick = function () { try { navigator.clipboard.writeText(lk); } catch (e) {} c.textContent = T.cp; }; bt.appendChild(c); } }
      var n = document.createElement('button'); n.type = 'button'; n.className = 'pr'; n.textContent = i < 2 ? T.next : T.done; n.onclick = function () { if (i < 2) { i++; draw(); } else end(); }; bt.appendChild(n);
      setTimeout(place, 60); setTimeout(place, 450);
    };
    addEventListener('scroll', place, true); addEventListener('resize', place);
    draw();
  };

  if (force) { setTimeout(start, 1800); return; }
  /* newcomers only: no deposit at all yet */
  fetch('/deposits/', { credentials: 'same-origin' }).then(function (r) { return r.ok ? r.text() : null; }).then(function (h) {
    if (!h) return; var d = new DOMParser().parseFromString(h, 'text/html');
    if (d.querySelectorAll('.assetsCard').length) { try { localStorage.setItem('phxTour', 'done'); } catch (e) {} return; }
    setTimeout(start, 1500);
  }).catch(function () {});
})();

/* ---------- «Вывод»: minimum withdrawal on every USDT / USDC tile (мин. 1 $ / мин. 50 $) + a hint when TRC20 / ERC20 is picked:
   the minimum there is higher than on BEP20. 04.12.2026. Only reads the page. ---------- */
(function () {
  if (location.pathname.indexOf('/withdraw/') !== 0) return;
  var f = document.getElementById('withdraw-form'); if (!f || f.__phxWdMin) return; f.__phxWdMin = true;
  var RU = /^ru/i.test(document.documentElement.lang || '');
  var css = document.createElement('style');
  css.textContent = '#withdraw-form .currencyBtn,#withdraw-form .currencyBtn label.currencyLabel{height:auto!important;min-height:66px}#withdraw-form .currenciesList{align-items:stretch!important}#withdraw-form .currencyBtn{display:flex!important}#withdraw-form .currencyBtn label.currencyLabel{flex:1 1 auto;width:100%}#withdraw-form .currencyBtn label.currencyLabel{justify-content:center;padding-top:9px!important;padding-bottom:9px!important}.phx-wmin{display:inline-block;align-self:flex-start;margin-top:5px;padding:2px 7px;border-radius:6px;font:700 10px/1.3 Arial,sans-serif;letter-spacing:.2px;color:#ffb27a;background:rgba(255,122,46,.12);border:1px solid rgba(255,122,46,.35);white-space:nowrap}.phx-wmin.lo{color:#3ddc97;background:rgba(61,220,151,.1);border-color:rgba(61,220,151,.35)}.phx-wmin.cr{color:#e2c48e;background:rgba(226,196,142,.08);border-color:rgba(226,196,142,.3)}.phx-wminusd{margin-left:6px;font:700 12px/1 Arial,sans-serif;color:#9a9aa5}'
    + '.phx-wmh{display:flex;gap:10px;align-items:flex-start;margin:10px 0 2px;padding:10px 12px;border-radius:12px;border:1px solid rgba(255,140,60,.55);background:rgba(253,75,3,.08);color:#ffd9bf;font:600 12.5px/1.45 Arial,sans-serif}'
    + '.phx-wmh i{flex:none;font-style:normal;width:20px;height:20px;border-radius:50%;background:#ff7a2e;color:#1a0b03;display:flex;align-items:center;justify-content:center;font:900 12px/1 Arial,sans-serif;margin-top:1px}.phx-wmh b{color:#fff}.phx-wmh b.g{color:#3ddc97}';
  document.head.appendChild(css);
  var radios = [].slice.call(f.querySelectorAll('input[name="WithdrawForm[id_wallet]"]'));
  var stable = function (r) { return /^(USDT|USDC)$/i.test(r.dataset.currency || ''); };
  var net = function (r) { var sp = r.parentElement && r.parentElement.querySelectorAll('label span'); var n = ''; [].forEach.call(sp || [], function (s) { if (/^(BEP20|TRC20|ERC20|TON|SOL|POLYGON|ARB\w*)$/i.test(s.textContent.trim())) n = s.textContent.trim().toUpperCase(); }); return n; };
  var num = function (v) { var n = parseFloat(v); return isNaN(n) ? null : n; };
  var fmt = function (n) { return n.toLocaleString('en-US', { maximumFractionDigits: 2 }); };
  /* tile labels */
  var low = {};
  /* 04.12.2026: crypto too — the minimum in the coin and · $ by the site's own rate (data-currs) */
  var fmtC = function (v) { return v >= 1 ? v.toLocaleString('en-US', { maximumFractionDigits: 4 }) : String(+v.toFixed(8)); };
  var fmtU = function (v) { return v >= 100 ? Math.round(v).toLocaleString('en-US') : v.toFixed(2); };
  radios.forEach(function (r) {
    var mn = num(r.dataset.min), n = net(r), c = (r.dataset.currency || '').toUpperCase(); if (mn === null) return;
    var lb = r.parentElement && r.parentElement.querySelector('label'); if (!lb || lb.querySelector('.phx-wmin')) return;
    var s = document.createElement('span'); s.className = 'phx-wmin';
    if (stable(r)) {
      if (n === 'BEP20') low[c] = mn;
      s.textContent = (RU ? 'мин. ' : 'min ') + fmt(mn) + ' $';
    } else {
      var rate = num(r.dataset.currs);
      var u = rate && rate > 0 ? mn * rate : 0;
      s.textContent = (RU ? 'мин. ' : 'min ') + (u ? '$' + (u >= 10 ? Math.round(u) : u.toFixed(2)) : fmtC(mn) + ' ' + c);
      s.title = (RU ? 'Минимальный вывод: ' : 'Minimum withdrawal: ') + fmtC(mn) + ' ' + c + (u ? ' · $' + fmtU(u) : '');
      s.classList.add('cr');
    }
    lb.appendChild(s); r.__phxMin = s;
  });
  radios.forEach(function (r) { if (r.__phxMin && stable(r)) { var c = (r.dataset.currency || '').toUpperCase(), mn = num(r.dataset.min); if (low[c] !== undefined && mn <= low[c]) r.__phxMin.classList.add('lo'); } });
  /* hint under the min / max boxes */
  var mb = document.getElementById('withdraw_min'), lim = mb && mb.closest('.limit'), row = lim && lim.parentElement;
  if (!row) return;
  var h = document.createElement('div'); h.className = 'phx-wmh'; h.style.display = 'none';
  row.parentNode.insertBefore(h, row.nextSibling);
  var upd = function () {
    var r = f.querySelector('input[name="WithdrawForm[id_wallet]"]:checked');
    if (!r || !stable(r)) { h.style.display = 'none'; return; }
    var c = (r.dataset.currency || '').toUpperCase(), mn = num(r.dataset.min), n = net(r), lo = low[c];
    if (lo === undefined || mn === null || n === 'BEP20' || mn <= lo) { h.style.display = 'none'; return; }
    h.innerHTML = '<i>i</i><span>' + (RU
      ? 'Минимум в сети ' + n + ' — <b>' + fmt(mn) + ' ' + c + '</b>. В сети BEP20 минимум <b class="g">' + fmt(lo) + ' ' + c + '</b> — для небольших сумм пополняйте через BEP20.'
      : 'The minimum on ' + n + ' is <b>' + fmt(mn) + ' ' + c + '</b>. On BEP20 the minimum is <b class="g">' + fmt(lo) + ' ' + c + '</b> — for small amounts, top up via BEP20.') + '</span>';
    h.style.display = '';
  };
  /* the min / max text always matches the picked wallet (data-min / data-max) */
  var gr3 = function (d) { var o = ''; while (d.length > 3) { o = ',' + d.slice(-3) + o; d = d.slice(0, -3); } return d + o; };
  var fm3 = function (v) { var t = String(v), i = t.indexOf('.'); return i < 0 ? gr3(t) : gr3(t.slice(0, i)) + t.slice(i); };
  var mxb = document.getElementById('withdraw_max');
  var mU = document.createElement('span'); mU.className = 'phx-wminusd'; if (mb.parentNode) mb.parentNode.insertBefore(mU, mb.nextSibling);
  var sync = function () {
    var r = f.querySelector('input[name="WithdrawForm[id_wallet]"]:checked'); if (!r) return;
    var c = (r.dataset.currency || '').trim();
    var rt = num(r.dataset.currs), m0 = num(r.dataset.min); mU.textContent = !stable(r) && rt && m0 ? '$' + fmtU(m0 * rt) : '';
    [[mb, r.dataset.min], [mxb, r.dataset.max]].forEach(function (p) {
      if (!p[0] || p[1] === undefined || p[1] === '') return; var want = parseFloat(p[1]), have = parseFloat(String(p[0].textContent).replace(/[^0-9.]/g, ''));
      if (!isNaN(want) && want !== have) p[0].textContent = fm3(p[1]) + (c ? ' ' + c : '');
    });
  };
  /* BNB: show its network (BNB Smart Chain · BEP20) on the tile */
  radios.forEach(function (r) {
    if (!/^BNB$/i.test(r.dataset.currency || '')) return; var lb = r.parentElement && r.parentElement.querySelector('label'); if (!lb || lb.querySelector('.phx-bnbn')) return;
    var nmEl = lb.querySelector('.name'); var sp = document.createElement('span'); sp.className = 'phx-bnbn'; sp.textContent = 'BEP20';
    if (nmEl && nmEl.nextSibling) nmEl.parentNode.insertBefore(sp, nmEl.nextSibling); else lb.appendChild(sp);
  });
  f.addEventListener('change', function () { setTimeout(function () { sync(); upd(); }, 30); });
  f.addEventListener('click', function () { setTimeout(function () { sync(); upd(); }, 60); });
  new MutationObserver(function () { setTimeout(sync, 0); upd(); }).observe(mb, { childList: true, characterData: true, subtree: true });
  sync(); upd();
})();


/* ---------- 10.12.2026: small cabinet texts read too small — every text under 13 px becomes ~15% bigger (test build) ---------- */
(function () {
  var root = document.querySelector('.cabWrapper'); if (!root) return;
  var grow = function () {
    [].forEach.call(root.querySelectorAll('*'), function (el) {
      if (el.__phxFs || el.closest('svg, canvas, input, select, textarea')) return;
      var own = false; for (var n = el.firstChild; n; n = n.nextSibling) if (n.nodeType === 3 && /\S/.test(n.nodeValue)) { own = true; break; }
      if (!own) return;
      var fs = parseFloat(getComputedStyle(el).fontSize) || 0; el.__phxFs = 1;
      if (fs > 0 && fs < 13) el.style.setProperty('font-size', Math.min(14, Math.max(fs * 1.15, fs + 1.5)).toFixed(1) + 'px', 'important');
    });
  };
  grow(); setTimeout(grow, 1500); setTimeout(grow, 4000);
  var t; new MutationObserver(function () { clearTimeout(t); t = setTimeout(grow, 600); }).observe(root, { childList: true, subtree: true });
})();

/* ---------- 10.12.2026: symmetry — one and the same gap everywhere in the cabinet (test build): the top bar lines up with the left column (top and left edge),
   the first block of the middle and right columns starts one gap under the bar, and blocks inside every column are one gap apart (the gap between the columns) ---------- */
(function () {
  if (!document.querySelector('.cabWrapper')) return;
  var vis = function (k) { return k.offsetHeight > 0 && !/absolute|fixed|sticky/.test(getComputedStyle(k).position); };
  var sym = function () {
    var G = 7;
    var hdr = document.querySelector('.cabHeader'), hp = document.querySelector('.cabHeader .cabHeadContent'), lg = document.querySelector('.cabHeader .logoContainer'), lc = document.querySelector('.cabLeftContent');
    if (!hdr || !hp || !lc || window.innerWidth < 1000) return;
    var base = document.querySelector('.cabContent') || hp, z = (base.getBoundingClientRect().width / (base.offsetWidth || 1)) || 1;
    var R = function (e) { return e.getBoundingClientRect(); };
    var adj = function (el, prop, css, delta) { if (Math.abs(delta) < 0.4 || Math.abs(delta) > 60) return; var cur = parseFloat(getComputedStyle(el)[prop]) || 0; el.style.setProperty(css, (cur + delta).toFixed(1) + 'px', 'important'); };
    if (lg) lg.style.setProperty('flex-shrink', '0', 'important');
    hp.style.setProperty('min-width', '0', 'important');
    var ci = lc.querySelector('.contentInner') || lc, lfirst = [].filter.call(ci.children, vis)[0] || lc;
    adj(hdr, 'paddingTop', 'padding-top', (R(lfirst).top - R(hp).top) / z);
    var mid = document.querySelector('.cabContent');
    if (mid && mid.offsetHeight) { var cg = Math.round((R(mid).left - R(lc).right) / z); if (cg >= 4 && cg <= 16) G = cg; }
    adj(hp, 'marginLeft', 'margin-left', ((mid && mid.offsetHeight ? R(mid).left : R(lc).right + G * z) - R(hp).left) / z);
    var top = R(hp).bottom + G * z;
    var stack = function (ks) { ks.forEach(function (k, i) { k.style.setProperty('margin-bottom', '0px', 'important'); if (i > 0) adj(k, 'marginTop', 'margin-top', (G * z - (R(k).top - R(ks[i - 1]).bottom)) / z); }); };
    [document.querySelector('.cabContent'), document.querySelector('.cabRightContent')].forEach(function (p) {
      if (!p) return; var ks = [].filter.call(p.children, vis); if (!ks.length) return;
      adj(ks[0], 'marginTop', 'margin-top', (top - R(ks[0]).top) / z);
      stack(ks);
    });
    stack([].filter.call(ci.children, vis));
    stack([].filter.call(lc.children, vis));
  };
  var run = function () { try { sym(); sym(); } catch (e) {} };
  run(); setTimeout(run, 1500); setTimeout(run, 4000); setTimeout(run, 8000);
  window.addEventListener('resize', function () { clearTimeout(window.__phxSymT); window.__phxSymT = setTimeout(run, 300); });
})();


/* === PHX symmetry 10.12.2026 (test): края блоков ровно — профиль = шапка..баланс, меню = ряд карточек, правая колонка = баланс; только ПК >=1025px, на телефонах ничего не меняет === */
;(function(){if(window.__phxSym)return;window.__phxSym=1;var raf=0,P=['top','min-height','margin-top'];function st(e,p,v){if(e.style.getPropertyValue(p)!==v||e.style.getPropertyPriority(p)!=='important')e.style.setProperty(p,v,'important');e.__sym=1}function clr(e){if(e&&e.__sym){P.forEach(function(p){e.style.removeProperty(p)});e.__sym=0}}function px(v){return(Math.round(v*10)/10)+'px'}function mt(e){return parseFloat(getComputedStyle(e).marginTop)||0}function run(){raf=0;try{var d=document,$=function(s){return d.querySelector(s)};var hd=$('.cabHeadContent'),he=$('.cabContent .c.hero'),wr=$('.cabWrapper'),L=$('.cabLeftContent'),wp=$('.cabLeftContent .welcomePanel.phx-wpc'),mn=$('.cabMenuContainer'),bx=$('.cabRightContent .bx'),wn=$('.cabRightContent .phx-wnd'),k=$('.cabContent .c.k');var els=[L,wp,mn,bx,wn];if(!hd||!he||!wr)return;if(innerWidth<1025||!L||getComputedStyle(L).position!=='sticky'){els.forEach(clr);return}var z=parseFloat(getComputedStyle(wr).zoom)||1,h=he.getBoundingClientRect();if(!h.height)return;if(bx){var b=bx.getBoundingClientRect();if(b.height){var dt=(h.top-b.top)/z;if(Math.abs(dt)>0.3)st(bx,'margin-top',px(mt(bx)+dt));st(bx,'min-height',px(h.height/z))}}if(wn&&k){var kt=k.getBoundingClientRect().top,w=wn.getBoundingClientRect();if(w.height){var dw=(kt-w.top)/z;if(Math.abs(dw)>0.3)st(wn,'margin-top',px(mt(wn)+dw))}}if((window.pageYOffset||0)<1&&wp){var a=hd.getBoundingClientRect(),p=wp.getBoundingClientRect(),dl=(a.top-p.top)/z;if(Math.abs(dl)>0.3)st(L,'top',px((parseFloat(getComputedStyle(L).top)||0)+dl));st(wp,'min-height',px((h.bottom-a.top)/z));if(mn&&k){p=wp.getBoundingClientRect();if(p.bottom>h.bottom+1){clr(mn)}else{var m=mn.getBoundingClientRect(),dm=(k.getBoundingClientRect().top-m.top)/z;if(Math.abs(dm)>0.3)st(mn,'margin-top',px(mt(mn)+dm))}}}}catch(e){}}function q(){if(!raf)raf=requestAnimationFrame(run)}addEventListener('resize',q);setInterval(q,1500);q()})();

/* ---------- 10.12.2026: «Безопасность» card in the left column under «Сегодня» (test build) — official contacts and the anti-scam rules from the channel post;
   hidden when the sticky left column would not fit the screen, so the menu is never cut ---------- */
(function () {
  if (window.__phxSec) return; window.__phxSec = 1;
  var RU = /^ru/i.test(document.documentElement.lang || '');
  var T = RU ? {
    h: 'Безопасность', lead: 'Поддержка <b>никогда</b> не пишет первой',
    r: ['Не переводите деньги на частные кошельки', 'Не платите «комиссию за разблокировку»', 'Не ставьте «спец. приложения»'],
    c: ['Канал', 'Группа', 'Игра'], ct: 'Сообщить о мошеннике'
  } : {
    h: 'Security', lead: 'Support <b>never</b> writes to you first',
    r: ['Never send money to private wallets', 'Never pay an «unlock fee»', 'Never install «special apps»'],
    c: ['Channel', 'Group', 'Game'], ct: 'Report a scammer'
  };
  var TG = 'https://t.me/';
  var st = document.createElement('style'); st.id = 'phx-sec-css';
  st.textContent = '.phx-sec{position:relative;margin:12px 0 0;padding:11px 12px 12px;border-radius:18px;overflow:hidden;font-family:Arial,sans-serif;' +
    'background:radial-gradient(140px 90px at 100% 0,rgba(253,75,3,.16),transparent 70%),linear-gradient(180deg,rgba(24,24,31,.88),rgba(13,13,18,.88));border:1px solid rgba(253,110,40,.28)}' +
    '.phx-sec .h{display:flex;align-items:center;gap:8px;font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#cfcfd6}' +
    '.phx-sec .h i{width:24px;height:24px;border-radius:8px;display:inline-flex;align-items:center;justify-content:center;background:rgba(46,230,130,.12);border:1px solid rgba(46,230,130,.45);color:#2ee682;animation:phxSecGlow 1.6s ease-in-out infinite}' +
    '.phx-sec .h i svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}' +
    '@keyframes phxSecGlow{0%,100%{box-shadow:0 0 4px rgba(46,230,130,.2);color:#1fa862}50%{box-shadow:0 0 16px rgba(46,230,130,.75),inset 0 0 4px rgba(46,230,130,.9);color:#5dffa8}}' +
    '.phx-sec .h span{animation:phxSecTxt 1.6s ease-in-out infinite}@keyframes phxSecTxt{0%,100%{color:#b8434a;text-shadow:none}50%{color:#ff3b3b;text-shadow:0 0 8px rgba(255,50,50,.7)}}' + /* 10.12.2026: the title blinks red together with the shield */
    '.phx-sec .ld{margin:8px 0 5px;font-size:13px;line-height:1.3;color:#f3ede6}.phx-sec .ld b{color:#ff8a3d}' +
    '.phx-sec ul{list-style:none;margin:0 0 9px;padding:0}.phx-sec li{position:relative;padding-left:17px;margin:3px 0;font-size:11.5px;line-height:1.25;color:#b9b9c4}' +
    '.phx-sec li:before{content:"";position:absolute;left:2px;top:3px;width:9px;height:9px;background:linear-gradient(45deg,transparent 42%,#ff5a3a 42%,#ff5a3a 58%,transparent 58%),linear-gradient(-45deg,transparent 42%,#ff5a3a 42%,#ff5a3a 58%,transparent 58%)}' +
    '.phx-sec .cp{display:flex;gap:6px;margin-bottom:0}.phx-sec .cp a{flex:1 1 0;display:flex;align-items:center;justify-content:center;height:30px;padding:0 4px;border-radius:12px;font-family:"Nasalization Rg",Arial,sans-serif;font-size:11.5px;font-weight:700;color:#ff8a4c!important;text-decoration:none!important;background:rgba(253,75,3,.1);border:1px solid rgba(253,75,3,.5);transition:background .2s,box-shadow .2s,color .2s}' +
    '.phx-sec .cp a:hover{background:rgba(253,75,3,.2);color:#fff!important;box-shadow:0 0 12px rgba(253,75,3,.35)}' +
    '.phx-sec .ct{display:block;text-align:center;padding:8px 6px 7px;border-radius:12px;text-decoration:none!important;background:linear-gradient(180deg,#ff6a1a,#e04805);border:1px solid rgba(255,170,110,.65);box-shadow:0 6px 18px rgba(253,75,3,.3),inset 0 1px 0 rgba(255,255,255,.25);transition:filter .2s,box-shadow .2s}' +
    '.phx-sec .ct:hover{filter:brightness(1.08);box-shadow:0 8px 22px rgba(253,75,3,.45),inset 0 1px 0 rgba(255,255,255,.3)}' +
    '.phx-sec .ct b{display:block;font-family:"Nasalization Rg",Arial,sans-serif;font-size:12.5px;font-weight:700;color:#fff}.phx-sec .ct small{display:block;margin-top:3px;font-size:11px;color:#ffe2cc}' +
    '@media (max-width:1024px){.phx-sec{display:none!important}}';
  (document.head || document.documentElement).appendChild(st);
  var shield = '<svg viewBox="0 0 24 24"><path d="M12 3l7 3v6c0 4.4-3 7.7-7 9-4-1.3-7-4.6-7-9V6z"/><path d="M9 12l2 2 4-4"/></svg>';
  var lnk = function (u, t) { return '<a href="' + TG + u + '" target="_blank" rel="noopener">' + t + '</a>'; };
  var html = '<div class="h"><i>' + shield + '</i><span>' + T.h + '</span></div>' +
    '<div class="ld">' + T.lead + '</div>' +
    '<ul>' + T.r.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' +
    '<div class="cp">' + lnk('phoinexesofficial', T.c[0]) + lnk('phoinexesgroup', T.c[1]) + lnk('PHOINEXES_TaP_BOT', T.c[2]) + '</div>'; /* 10.12.2026: the «report a scammer» button was removed at the operator's request */
  var put = function () {
    var lc = document.querySelector('.cabLeftContent'); if (!lc) return;
    var c = lc.querySelector('.phx-sec');
    if (!c) { c = document.createElement('div'); c.className = 'phx-sec'; c.innerHTML = html; }
    var td = lc.querySelector('.phx-td');
    if (td) { if (td.nextElementSibling !== c) td.parentNode.insertBefore(c, td.nextSibling); }
    else if (c.parentNode !== lc) lc.appendChild(c);
    /* fit: the left column is sticky — if the card would go below the screen, it is hidden */
    c.style.removeProperty('display');
    var r = c.getBoundingClientRect(), l = lc.getBoundingClientRect();
    if (r.height && (r.bottom - l.top) > innerHeight - 4) c.style.setProperty('display', 'none', 'important');
  };
  [800, 2000, 4000, 7000, 10000].forEach(function (t) { setTimeout(put, t); });
  var rt; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(put, 250); });
})();
/* ---------- 11.12.2026: page title in the top bar («Вывести», «Мой офис» …) — on smaller monitors it no longer runs under the menu or gets cut to «М…»:
   it starts after the last menu item, the font shrinks until the whole word fits, and if even 14px does not fit it is hidden ---------- */
(function () {
  if (window.__phxHtlFit) return; window.__phxHtlFit = 1;
  var fit = function () {
    var t = document.querySelector('.cabHeadContent>.phx-htl'); if (!t) return;
    ['font-size', 'visibility', 'padding-left'].forEach(function (p) { t.style.removeProperty(p); });
    var r = t.getBoundingClientRect(); if (!r.width) return;
    var z = r.width / (t.offsetWidth || 1) || 1;
    var ul = document.querySelector('.cabHeadContent .cabHeadMenu ul.menuList');
    if (ul) {
      var ov = ul.getBoundingClientRect().right - r.left;
      if (ov > -10) t.style.setProperty('padding-left', Math.ceil(10 + (ov + 10) / z) + 'px', 'important');
    }
    var cs = getComputedStyle(t), fs = parseFloat(cs.fontSize) || 20;
    var box = t.getBoundingClientRect().width - (parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight)) * z;
    var rg = document.createRange(); rg.selectNodeContents(t); var tw = rg.getBoundingClientRect().width;
    if (tw > box) {
      var nf = Math.floor(fs * box / tw * 0.97);
      if (nf < 14) t.style.setProperty('visibility', 'hidden', 'important');
      else t.style.setProperty('font-size', nf + 'px', 'important');
    }
  };
  [300, 1200, 3000, 6000].forEach(function (ms) { setTimeout(fit, ms); });
  var rt; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(fit, 200); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { setTimeout(fit, 50); });
})();
/* ---------- 12.12.2026: laptops — the cabinet top menu shrinks to fit its bar, so the language button and the clock stay inside it
   (on 1366–1600 px screens the language button ran under the clock card: languages could not be picked and the clock was hidden / off screen) ---------- */
(function () {
  if (window.__phxMenuFit) return; window.__phxMenuFit = 1;
  var st = document.createElement('style'); st.id = 'phx-menufit-css';
  st.textContent = 'html.phx-cab2 .cabHeadContent>.cabHeadMenu{min-width:0}' +
    'html.phx-cab2 .cabHeadContent>.langContainer,html.phx-cab2 .cabHeadContent>.datetimeContainer{flex-shrink:0;position:relative;z-index:5}' +
    'html.phx-cab2 .cabHeadMenu ul.menuList.phx-noico .phx-ni{display:none!important}';
  (document.head || document.documentElement).appendChild(st);
  var fit = function () {
    var hc = document.querySelector('.cabHeadContent'); if (!hc) return;
    var mw = hc.querySelector(':scope>.cabHeadMenu'), ul = mw && mw.querySelector('ul.menuList'); if (!ul) return;
    ul.style.removeProperty('zoom'); ul.classList.remove('phx-noico');
    if (innerWidth <= 1024) return;
    var cs = getComputedStyle(hc), res = 0;
    [].forEach.call(hc.children, function (c) { if (c !== mw && c.offsetWidth > 0) res += c.offsetWidth + 16; });
    var avail = hc.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) - res;
    var need = ul.scrollWidth; if (need <= avail) return;
    var z = avail / need;
    if (z < .8) { ul.classList.add('phx-noico'); need = ul.scrollWidth; z = avail / need; }
    ul.style.setProperty('zoom', Math.max(.55, Math.min(1, z * .985)).toFixed(3));
  };
  [200, 900, 2500, 5000, 9000].forEach(function (ms) { setTimeout(fit, ms); });
  var rt; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(fit, 150); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { setTimeout(fit, 50); });
})();
/* 12.12.2026 (test): «Day-to-day Pulse» opens — the 6 New Year plans under the 4th tab, laid out exactly like the other plan cards
   (a copy of a real card: wallets, amount, Min / Max, calculation example, end date). Preview only: the plans are not on the server yet,
   so the copy is not a form and sends nothing; its invest button only says that this is a preview. */
;(function () {
  if (location.pathname.indexOf('/invest/') !== 0 || window.__phxNyOpen) return; window.__phxNyOpen = 1;
  var RU = /^ru/i.test(document.documentElement.lang || ''), B = 'https://vpozhar556-star.github.io/phoinexes-widget/plan-';
  /* name, % per day, days, min, max, % for the whole term (when the plan states a total), hue, saturation */
  var P = [['Vacuum', 1.5, 25, 100, 1000, 0, 205, 85], ['Skyline', 2, 35, 1000, 10000, 0, 28, 95], ['Immortal', 2.5, 45, 10000, 100000, 0, 14, 95],
    ['Radiance', 3.5, 55, 100000, 500000, 0, 40, 95], ['Aurora', 0, 180, 100, 1000000, 2367, 285, 80], ['Eternity', 0, 365, 1000, 1000000, 6351, 75, 75]];
  var m2 = function (n) { return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };
  var m0 = function (n) { return n.toLocaleString('en-US'); };
  var st = document.createElement('style');
  st.textContent = '.planTabs>.tabsList>li.phx-nyopen>a.phx-nyt::after,.planTabs>.tabsList>li.phx-nyopen>a.phx-nyt .phx-nyk{display:none!important}' +
    '.planTabs>.tabsList>li.phx-nyopen>a.phx-nyt .phx-nybg{filter:brightness(.9)!important}' +
    '.phx-nyc .phx-nymsg{margin:0 0 10px;padding:10px 14px;border-radius:12px;background:rgba(255,170,60,.12);border:1px solid rgba(255,170,60,.4);color:#ffd9a0;font:600 13px/1.4 Arial,sans-serif;text-align:center}';
  document.head.appendChild(st);
  var tries = 0, go = function () {
    /* 12.12.2026: the real New Year plans are on the server (#plans-pro) — no preview copy any more */
    if ([].some.call(document.querySelectorAll('.planTabs form.tarifCard .planHead .name'), function (n) { return /^(vacuum|skyline|eternity)$/i.test(n.textContent.trim()); })) return;
    var a = document.querySelector('.planTabs>.tabsList>li>a.phx-nyt'), tc = document.querySelector('.planTabs>.tabsContent');
    var tpl = document.querySelector('.planTabs .tarifCard .cardResult') && document.querySelector('.planTabs .tarifCard .cardResult').closest('.tarifCard');
    if (!a || !tc || !tpl) { if (++tries < 30) setTimeout(go, 500); return; }
    var li = a.parentNode, ul = li.parentNode; if (li.classList.contains('phx-nyopen')) return;
    li.classList.add('phx-nyopen');
    var pane = document.createElement('div'); pane.className = 'tabContent'; pane.id = 'phx-ny';
    var list = document.createElement('div'); list.className = 'tarifsList'; pane.appendChild(list);
    P.forEach(function (p, i) {
      var src = tpl.cloneNode(true), c = document.createElement('div');
      c.className = 'tarifCard phx-pc phx-pk phx-nyc';
      var hs = p[6] + ' ' + p[7] + '%', v = { '--pa': 'hsl(' + hs + ' 68%)', '--pb': 'hsl(' + hs + ' 54%)', '--oa': 'hsl(' + hs + ' 68%)', '--ob': 'hsl(' + hs + ' 52%)',
        '--pbg': 'hsl(' + hs + ' 50% / 0.16)', '--pbd': 'hsl(' + hs + ' 56% / 0.45)', '--ga': 'hsl(' + hs + ' 70%)', '--gb': 'hsl(' + hs + ' 50%)',
        '--gbg': 'hsl(' + hs + ' 45% / 0.2)', '--gbd': 'hsl(' + hs + ' 55% / 0.5)', '--ph': String(p[6]), '--ps': p[7] + '%' };
      Object.keys(v).forEach(function (k) { c.style.setProperty(k, v[k]); });
      while (src.firstChild) c.appendChild(src.firstChild);
      /* nothing here may look like a real deposit form to the site */
      [].forEach.call(c.querySelectorAll(':scope > input, .phx-mine, .paymentSelect, canvas, .error-form'), function (x) { x.remove(); });
      [].forEach.call(c.querySelectorAll('[name]'), function (x) { x.removeAttribute('name'); });
      [].forEach.call(c.querySelectorAll('[id]'), function (x) { x.removeAttribute('id'); });
      var q = function (s) { return c.querySelector(s) || document.createElement('i'); };
      q('.planHead .count').textContent = (i < 9 ? '0' : '') + (i + 1); q('.planHead .name').textContent = p[0];
      q('.planHead .profit').textContent = '(' + (p[5] ? p[5] + '% total' : p[1] + '% ' + (RU ? 'в день' : 'daily')) + ')';
      var ic = q('.imageContainer'); ic.innerHTML = ''; var im = document.createElement('img'); im.className = 'phx-pimg'; im.alt = p[0]; im.src = B + p[0].toLowerCase() + '.webp'; ic.appendChild(im);
      var it = c.querySelectorAll('.cardInfo .planCharItem');
      var set = function (n, cap, vals) { var e = it[n]; if (!e) return; (e.querySelector('.caption') || {}).textContent = cap; [].forEach.call(e.querySelectorAll('.value'), function (x, k) { if (k < vals.length) x.textContent = vals[k]; else x.remove(); }); };
      set(0, p[5] ? (RU ? 'Итого за срок:' : 'Total for the term:') : (RU ? 'Ежедневная прибыль:' : 'Daily profit:'), [(p[5] || p[1]) + '%']);
      set(1, RU ? 'Срок работы:' : 'Term:', [p[2] + (p[5] ? (RU ? ' дней · вся сумма в конце срока' : ' days · everything is paid at the end') : (RU ? ' дней · начисления 7 дней в неделю' : ' days · accruals 7 days a week'))]);
      set(2, 'Min/Max:', [m0(p[3]) + ' USDT', m0(p[4]) + ' USDT']);
      /* Aurora / Eternity: no accruals during the term — the deposit and the profit are paid together at the end */
      set(3, RU ? 'Возврат капитала:' : 'Capital return:', [p[5] ? (RU ? 'Тело и прибыль выплачиваются одной суммой в конце срока' : 'The deposit and the profit are paid together at the end of the term') : (RU ? 'Тело депозита возвращается в конце срока' : 'The deposit is returned at the end of the term')]);
      /* wallets: pick one (only the look — nothing is sent) */
      var cur = c.querySelector('.phx-cur');
      if (cur) cur.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; e.preventDefault(); [].forEach.call(cur.querySelectorAll('button'), function (x) { x.classList.toggle('on', x === b); }); });
      /* amount, Min / Max, hint and the calculation example */
      var inp = c.querySelector('.amountContainer input'), pct = c.querySelectorAll('.phx-ipct button'), hint = c.querySelector('.phx-ihint');
      var L = c.querySelectorAll('.cardResult .calcResultLine');
      var lab = function (n, t) { var e = L[n] && L[n].querySelector('.itemLabel'); if (e) e.textContent = t; };
      var val = function (n, t) { var e = L[n] && L[n].querySelector('.value span'); if (e) e.textContent = t; };
      if (p[5]) { lab(0, RU ? 'Сумма вклада:' : 'Deposit:'); lab(1, RU ? 'Прибыль за срок:' : 'Profit for the term:'); lab(2, RU ? 'Выплата в конце срока:' : 'Paid at the end:'); }
      else { lab(0, RU ? 'Ежедневная прибыль:' : 'Daily profit:'); lab(1, RU ? 'Прибыль за 7 дней:' : 'Profit for 7 days:'); lab(2, RU ? 'Общая прибыль:' : 'Total profit:'); }
      var end = new Date(Date.now() + p[2] * 864e5), ret = c.querySelector('.phx-ret');
      if (ret) { var bs = ret.querySelectorAll('b'); if (bs[1]) bs[1].textContent = '' + ('0' + end.getDate()).slice(-2) + '.' + ('0' + (end.getMonth() + 1)).slice(-2) + '.' + end.getFullYear(); var em = ret.querySelector('em'); if (em) em.textContent = p[2] + (RU ? ' дней' : ' days'); }
      var calc = function () {
        var x = parseFloat(String(inp && inp.value || '0').replace(',', '.')) || 0, tot = p[5] ? x * p[5] / 100 : x * p[1] / 100 * p[2], day = tot / p[2];
        if (p[5]) { val(0, m2(x) + ' USDT'); val(1, m2(tot) + ' USDT'); val(2, m2(x + tot) + ' USDT'); }
        else { val(0, m2(day) + ' USDT'); val(1, m2(day * 7) + ' USDT'); val(2, m2(tot) + ' USDT'); }
        if (hint) { var ok = x >= p[3] && x <= p[4]; hint.className = 'phx-ihint ' + (ok ? 'ok' : 'bad'); hint.textContent = ok ? (RU ? '✓ Сумма подходит' : '✓ Amount fits') : (x < p[3] ? (RU ? 'Минимум ' : 'Minimum ') + m0(p[3]) + ' USDT' : (RU ? 'Максимум ' : 'Maximum ') + m0(p[4]) + ' USDT'); }
      };
      if (inp) { inp.value = p[3]; inp.setAttribute('min', p[3]); inp.setAttribute('max', p[4]); inp.addEventListener('input', calc); }
      if (pct[0]) { pct[0].textContent = RU ? 'Мин' : 'Min'; pct[0].addEventListener('click', function (e) { e.preventDefault(); inp.value = p[3]; calc(); }); }
      if (pct[1]) { pct[1].textContent = (RU ? 'Макс · ' : 'Max · ') + m2(p[4]); pct[1].addEventListener('click', function (e) { e.preventDefault(); inp.value = p[4]; calc(); }); }
      calc();
      /* the invest button looks like the real one; in this preview it creates nothing and says so */
      var btn = c.querySelector('.btnParent button');
      if (btn) { btn.type = 'button'; btn.textContent = RU ? 'Инвестировать' : 'Invest';
        btn.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); var o = c.querySelector('.phx-nymsg'); if (o) o.remove();
          var m = document.createElement('div'); m.className = 'phx-nymsg'; m.textContent = RU ? 'Тестовый режим: новогодние планы ещё не подключены на сервере — депозит не создаётся.' : 'Test mode: the New Year plans are not on the server yet — no deposit is made.';
          btn.parentNode.parentNode.insertBefore(m, btn.parentNode); setTimeout(function () { m.remove(); }, 3500); }, true); }
      list.appendChild(c);
    });
    tc.appendChild(pane);
    var off = function () { li.classList.remove('active'); a.classList.remove('active'); pane.classList.remove('active'); };
    li.addEventListener('click', function (e) {
      e.preventDefault(); e.stopPropagation();
      [].forEach.call(ul.querySelectorAll(':scope>li, :scope>li>a'), function (x) { x.classList.remove('active'); });
      [].forEach.call(tc.querySelectorAll(':scope>.tabContent'), function (x) { x.classList.remove('active'); });
      li.classList.add('active'); a.classList.add('active'); pane.classList.add('active');
    }, true);
    [].forEach.call(ul.querySelectorAll(':scope>li>a:not(.phx-nyt)'), function (o) { o.addEventListener('click', off); });
  };
  go();
})();

/* PHX-NYDESC 14.12.2026: the Day-to-day Pulse plans get one more line — accruals every day (weekends too) and when the money can be taken out.
   AURORA and ETERNITY (TEST, 14.12.2026): a special, more detailed block of their own — they are the long plans, the money comes out only at the end */
;(function () {
  var D = { vacuum: 0, skyline: 0, immortal: 0, radiance: 0, aurora: 6, eternity: 12 };
  var RU = function () { return /^ru/i.test(document.documentElement.lang || ''); };
  var css = document.createElement('style'); css.id = 'phx-nyx-css';
  css.textContent = '.phx-nyx{display:block!important;position:relative;padding:16px 18px 14px!important;border-radius:14px;background:linear-gradient(135deg,rgba(255,196,90,.10),rgba(255,120,40,.06) 45%,rgba(255,255,255,.02))!important;box-shadow:0 0 0 1px rgba(255,200,110,.55) inset,0 0 22px rgba(255,170,60,.18)!important}' +
    '.phx-nyx .bd{display:inline-flex;align-items:center;gap:6px;margin:0 0 10px;padding:4px 10px;border-radius:999px;font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#1b1206;background:linear-gradient(90deg,#ffd57a,#ffb13d)}' +
    '.phx-nyx ul{list-style:none;margin:0;padding:0;display:grid;gap:7px}' +
    '.phx-nyx li{position:relative;padding-left:18px;font-size:13.5px;line-height:1.4;color:#f3e9dc}' +
    '.phx-nyx li::before{content:"";position:absolute;left:2px;top:.5em;width:7px;height:7px;border-radius:50%;background:#ffc24d;box-shadow:0 0 8px rgba(255,190,70,.8)}' +
    '.phx-nyx li b{color:#ffd27a;font-weight:700}' +
    'html body .planCharItem.phx-nyx{display:block!important;grid-template-columns:none!important;flex-direction:column!important}' +
    'html body .planCharItem.phx-nyx .bd{display:inline-flex!important;width:max-content!important;max-width:100%;height:auto!important}';
  (document.head || document.documentElement).appendChild(css);
  var line = function (k) {
    return RU() ? 'Каждый день, включая выходные · вывод — каждый день' : 'Every day, weekends included · withdrawal any day';
  };
  var esc = function (s) { return String(s).replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }); };
  var special = function (f, term) {
    var vals = [].map.call(f.querySelectorAll('.planCharItem .value'), function (v) { return v.textContent.trim(); });
    var daily = (vals.filter(function (v) { return /%/.test(v); })[0] || '').replace(/\s+/g, '');
    var tm = /([\d.,]+)\s*%\s*total/i.exec(f.textContent || ''), total = tm ? tm[1] + '%' : '';
    var ru = RU(), it = document.createElement('div'); it.className = 'planCharItem phx-nyd phx-nyx';
    var L = ru ? [
      'Начисления <b>каждый день, включая выходные</b>' + (daily ? ' — <b>' + esc(daily) + '</b> в день' : ''),
      'Вывод прибыли и депозита — <b>одной суммой в конце срока</b>',
      total ? 'Итог за весь срок — <b>' + esc(total) + '</b> от суммы вклада' : '',
      'Весь срок ради максимального результата'
    ] : [
      'Accruals <b>every day, weekends included</b>' + (daily ? ' — <b>' + esc(daily) + '</b> a day' : ''),
      'Profit and deposit are withdrawn <b>in one sum at the end of the term</b>',
      total ? 'Result for the whole term — <b>' + esc(total) + '</b> of the deposit' : '',
      'The whole term for the maximum result'
    ];
    it.innerHTML = '<span class="bd">★ ' + (ru ? 'Особый долгосрочный план' : 'Special long-term plan') + '</span><ul>' + L.filter(Boolean).map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>';
    term.parentNode.insertBefore(it, term.nextSibling);
  };
  var run = function () {
    [].forEach.call(document.querySelectorAll('form'), function (f) {
      if (f.querySelector('.phx-nyd')) return;
      var nm = f.querySelector('.planHead .name, .name'), k = nm ? nm.textContent.trim().toLowerCase() : '';
      if (!D.hasOwnProperty(k)) return;
      var items = f.querySelectorAll('.planCharItem'); if (!items.length) return;
      var term = [].filter.call(items, function (i) { return i.querySelector('.icon-calendar'); })[0] || items[0];
      if (D[k]) { special(f, term); return; }
      var it = term.cloneNode(true); it.classList.add('phx-nyd');
      var cap = it.querySelector('.caption'), val = it.querySelector('.value');
      if (cap) cap.textContent = RU() ? 'Начисления и вывод:' : 'Accruals and withdrawal:';
      if (val) val.textContent = line(k);
      term.parentNode.insertBefore(it, term.nextSibling);
    });
  };
  [300, 1200, 3000, 6000].forEach(function (ms) { setTimeout(run, ms); });
  document.addEventListener('click', function () { setTimeout(run, 400); }, true);
})();

/* PHX-WDCD 14.12.2026 (test): AURORA / ETERNITY deposits («Мои активы») — countdown to the moment the profit and the deposit can be withdrawn,
   with an orange bar of the whole term, placed above the next-accrual counter */
;(function () {
  var LONG = /^(aurora|eternity)$/i;
  var RU = function () { return /^ru/i.test(document.documentElement.lang || ''); };
  var st = document.createElement('style'); st.id = 'phx-wd-css';
  st.textContent = '.phx-wd{margin:0 0 12px;padding:12px 14px 10px;border-radius:12px;background:linear-gradient(135deg,rgba(255,130,30,.10),rgba(255,90,0,.04));box-shadow:0 0 0 1px rgba(255,140,40,.45) inset}' +
    '.phx-wd .h{display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin-bottom:8px}' +
    '.phx-wd .h span{font-size:12.5px;font-weight:600;color:#ffcf9a}' +
    '.phx-wd .h .t{font-size:18px;font-weight:800;color:#ff8a1e;font-variant-numeric:tabular-nums;letter-spacing:.02em;white-space:nowrap}' +
    '.phx-wd .bar{height:8px;border-radius:99px;background:rgba(255,255,255,.08);overflow:hidden}' +
    '.phx-wd .bar i{display:block;height:100%;width:0;border-radius:99px;background:linear-gradient(90deg,#ff5a00,#ff9a2e 70%,#ffc35a);box-shadow:0 0 10px rgba(255,130,30,.7)}' +
    '.phx-wd small{display:block;margin-top:7px;font-size:11.5px;color:#c9b7a6}';
  (document.head || document.documentElement).appendChild(st);
  var two = function (n) { return (n < 10 ? '0' : '') + n; };
  var fmtD = function (ms) { var d = new Date(ms); return two(d.getDate()) + '.' + two(d.getMonth() + 1) + '.' + d.getFullYear() + ' ' + two(d.getHours()) + ':' + two(d.getMinutes()); };
  var build = function () {
    [].forEach.call(document.querySelectorAll('.assetsCard'), function (c) {
      if (c.querySelector('.phx-wd')) return;
      var nm = c.querySelector('.pn b'); if (!nm || !LONG.test(nm.textContent.trim())) return;
      var end = +c.dataset.phxEnd, tmb = c.querySelector('.acR .tmb'); if (!end || !tmb) return;
      var tr = c.querySelector('.acR .tr b'), n = tr ? parseInt(tr.textContent, 10) : 0, start = end - (n || 180) * 864e5;
      var w = document.createElement('div'); w.className = 'phx-wd';
      w.innerHTML = '<div class="h"><span></span><b class="t"></b></div><div class="bar"><i></i></div><small></small>';
      w.querySelector('.h span').textContent = RU() ? 'До вывода средств' : 'Until withdrawal';
      w.querySelector('small').textContent = (RU() ? 'Вывод прибыли и депозита — ' : 'Profit and deposit withdrawal — ') + fmtD(end);
      w.__s = start; w.__e = end; tmb.parentNode.insertBefore(w, tmb);
    });
  };
  var k = 0;
  var tick = function () {
    if (document.hidden) return;
    if (k++ % 3 === 0) build();
    [].forEach.call(document.querySelectorAll('.phx-wd'), function (w) {
      if (!w.offsetParent || !w.__e) return;
      var now = Date.now(), left = Math.max(0, w.__e - now), s = Math.floor(left / 1000);
      var d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60), x = s % 60;
      w.querySelector('.t').textContent = left ? d + (RU() ? ' д ' : 'd ') + two(h) + ':' + two(m) + ':' + two(x) : (RU() ? 'вывод доступен' : 'available');
      w.querySelector('.bar i').style.width = (Math.min(1, Math.max(0, (now - w.__s) / (w.__e - w.__s))) * 100).toFixed(2) + '%';
    });
  };
  if (/\/deposits\//.test(location.pathname)) { tick(); setInterval(tick, 1000); }
})();

/* PHX-SKYVIP 14.12.2026: SKYLINE VIP (a plan opened by hand for chosen partners) — its own golden eye picture, and the eye is alive: a looping video where the pupil moves. Plays only while visible. */
;(function () {
  'use strict';
  if (window.__phxSkyVip) return; window.__phxSkyVip = 1;
  var B = 'https://vpozhar556-star.github.io/phoinexes-widget/', IMG = B + 'plan-skyline-vip.webp', VID = B + 'plan-skyline-vip.mp4';
  var isV = function (s) { return /^skyline\s*vip$/i.test(String(s || '').replace(/\s+/g, ' ').trim()); };
  var RM = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var io = ('IntersectionObserver' in window) ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { var v = e.target; if (e.isIntersecting) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause(); });
  }, { threshold: 0.05 }) : null;
  var vid = function (host, fit, pos, after) {
    if (RM || !host) return;
    for (var i = 0; i < host.children.length; i++) if (host.children[i].classList && host.children[i].classList.contains('phx-vipv')) return;
    var v = document.createElement('video'); v.className = 'phx-vipv';
    v.muted = true; v.loop = true; v.playsInline = true; v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('loop', '');
    v.preload = 'auto'; v.poster = IMG; v.src = VID;
    v.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:' + (fit || 'cover') + ';object-position:' + (pos || '72% 50%') + ';pointer-events:none;border-radius:inherit';
    if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
    /* right above the picture, under the name / particles laid over it */
    host.insertBefore(v, after && after.parentNode === host ? after.nextSibling : host.firstChild);
    if (io) io.observe(v); else { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
  };
  var run = function () {
    /* plan cards: «Инвестировать» and other plan lists */
    [].forEach.call(document.querySelectorAll('.planHead .name'), function (nm) {
      if (!isV(nm.textContent)) return;
      var c = nm.closest('.planListCard,.tarifCard,.itemContainer'); if (!c) return;
      var im = c.querySelector('.imageContainer img, img.planImage, .planImage img'); if (!im) return;
      if (im.getAttribute('src') !== IMG) { im.removeAttribute('srcset'); im.src = IMG; }
      im.classList.add('phx-pimg'); if (im.parentNode) im.parentNode.classList.add('phx-pimgc');
      im.style.setProperty('object-position', '78% 50%', 'important'); /* the eye sits at ~72% of this picture */
      vid(im.parentNode, 'cover', '78% 50%', im);
      /* «SKYLINE VIP» on one line: shrink the big name until it fits the picture */
      if (!nm.dataset.phxVf) {
        nm.style.whiteSpace = 'nowrap'; var box = (im.parentNode.getBoundingClientRect().width || 0) * 0.84, fs = parseFloat(getComputedStyle(nm).fontSize) || 0, k = 0;
        if (box > 40) { while (nm.scrollWidth > box && fs > 16 && k++ < 40) { fs -= 2; nm.style.setProperty('font-size', fs + 'px', 'important'); } nm.dataset.phxVf = '1'; }
      }
    });
    /* «Мои активы»: deposit cards */
    [].forEach.call(document.querySelectorAll('.phx-ac'), function (b) {
      var n = b.querySelector('.nm b'); if (!n || !isV(n.textContent)) return;
      var bg = b.querySelector('.bg'); if (!bg) return;
      if ((bg.style.backgroundImage || '').indexOf('plan-skyline-vip') < 0) bg.style.backgroundImage = 'url("' + IMG + '")';
      b.style.setProperty('--ph', 42); b.style.setProperty('--ps', '92%');
      var tg = b.querySelector('.phx-spt'); if (tg && !tg.classList.contains('phx-vipt')) { tg.classList.add('phx-vipt'); tg.textContent = '★ VIP'; }
      bg.style.setProperty('background-position', '78% 50%', 'important');
      vid(bg, 'cover', '78% 50%');
    });
  };
  run(); [600, 1500, 3000, 6000, 10000].forEach(function (ms) { setTimeout(run, ms); });
  document.addEventListener('click', function () { setTimeout(run, 500); }, true);
})();

/* PHX-ZMCARD 15.12.2026: cabinet right column — today's Zoom poster under «Партнёр дня» with a countdown and the «Войти в Zoom» button; disappears by itself when the meeting is over */
;(function () {
  'use strict';
  if (window.__phxZmCard) return; window.__phxZmCard = 1;
  var START = Date.UTC(2026, 11, 15, 12, 0, 0), END = Date.UTC(2026, 11, 15, 12, 50, 0); /* meeting over — card off */
  if (Date.now() > END) return;
  var B = 'https://vpozhar556-star.github.io/phoinexes-widget/';
  var LINK = 'https://us06web.zoom.us/j/87917700035?pwd=VO3IlCdJ6PIwh6qmCRZjkl7WRG73o1.1';
  var RU = /^ru/i.test(document.documentElement.lang || '');
  var T = RU ? ['Zoom сегодня', '12:00 Лондон', 'Начало через', 'СЕЙЧАС В ЭФИРЕ', 'Войти в Zoom'] : ['Zoom today', '12:00 London', 'Starts in', 'LIVE NOW', 'Join Zoom'];
  var st = document.createElement('style');
  st.textContent = '.phx-zmc{margin-top:10px;padding:10px;border-radius:14px;border:1px solid rgba(255,140,60,.5);background:linear-gradient(180deg,#1a0f08,#0d0805);box-shadow:0 0 24px rgba(255,100,20,.18)}' +
    '.phx-zmc .k{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:#ff9a52;font-weight:700}' +
    '.phx-zmc .k b{color:#fff;letter-spacing:.04em;font-weight:700}' +
    '.phx-zmc .im{display:block;border-radius:10px;overflow:hidden;line-height:0}.phx-zmc .im img{width:100%;height:auto;display:block}' +
    '.phx-zmc .cd{margin:8px 0 6px;text-align:center;font-size:10px;letter-spacing:.1em;text-transform:uppercase;color:rgba(255,255,255,.65)}' +
    '.phx-zmc .cd b{display:block;margin-top:2px;font-size:22px;letter-spacing:.06em;color:#fff;font-variant-numeric:tabular-nums}' +
    '.phx-zmc.live .cd b{color:#3ee07a;font-size:15px;animation:phxZmcP 1.4s ease-in-out infinite}@keyframes phxZmcP{50%{opacity:.45}}' +
    '.phx-zmc .jn{display:flex;align-items:center;justify-content:center;gap:6px;height:38px;border-radius:10px;text-decoration:none;font-size:13px;font-weight:700;color:#fff;border:1px solid #ffb27a;background:linear-gradient(180deg,#ff8b40,#e8420a);box-shadow:0 6px 18px rgba(255,90,0,.35)}' +
    '.phx-zmc .jn:hover{filter:brightness(1.08)}';
  (document.head || document.documentElement).appendChild(st);
  var card = null, tm = null;
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };
  var tick = function () {
    var now = Date.now();
    if (now > END) { if (card && card.parentNode) card.parentNode.removeChild(card); clearInterval(tm); return; }
    if (!card || !document.body.contains(card)) build();
    if (!card) return;
    var b = card.querySelector('.cd b'), s = card.querySelector('.cd span');
    if (now >= START) { card.classList.add('live'); s.textContent = ''; b.textContent = T[3]; }
    else { var d = Math.floor((START - now) / 1000); s.textContent = T[2]; b.textContent = pad(Math.floor(d / 3600)) + ':' + pad(Math.floor(d / 60) % 60) + ':' + pad(d % 60); }
  };
  var build = function () {
    var host = document.querySelector('.cabRightContent'); if (!host) return;
    card = host.querySelector('.phx-zmc');
    if (card) return;
    card = document.createElement('div'); card.className = 'phx-zmc';
    card.innerHTML = '<div class="k"><span>' + T[0] + '</span><b>' + T[1] + '</b></div>' +
      '<a class="im" href="' + LINK + '" target="_blank" rel="noopener"><img src="' + B + 'zoom-dec15.webp" alt="PHOINEXES Zoom Meeting" loading="lazy"></a>' +
      '<div class="cd"><span></span><b></b></div>' +
      '<a class="jn" href="' + LINK + '" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M3 7a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zm14 3 4-2.5v9L17 14z"/></svg>' + T[4] + '</a>';
    host.appendChild(card);
  };
  tick(); tm = setInterval(tick, 1000);
})();
