/* PHOINEXES cabinet «Инструменты» (test mode, «Мой офис»): goal piggy bank, snowball calculator, share card,
   achievements and the team's weekly leaderboard — all worked out in the browser from the cabinet's own data */
(function () {
  'use strict';
  if (location.pathname.indexOf('/account/') !== 0 || window.__phxTools) return;
  window.__phxTools = 1;
  var RU = /^ru/i.test(document.documentElement.lang || '');
  var T = RU ? {
    h: 'Инструменты', goal: 'Цель', snow: 'Сила реинвеста', card: 'Карточка', ach: 'Достижения', lead: 'Лидеры недели',
    gNew: 'Поставьте цель — и увидите, через сколько дней накопите на неё из своих начислений.', gName: 'На что копим', gNameP: 'Машина, отпуск, квартира…', gSum: 'Сумма цели, USDT', gHave: 'Уже есть, USDT (необязательно)', gSet: 'Поставить цель',
    gAcc: 'Накоплено', gOf: 'из', gLeft: 'Осталось', gEta: 'При текущем темпе', gDays: 'дн.', gDate: 'примерно', gDone: 'Цель достигнута! 🎉', gRate: 'Ваш темп', gPerDay: 'в день',
    gNoRate: 'Пока нет начислений за 30 дней — срок посчитаем, когда они появятся.', gEdit: 'Изменить', gDel: 'Удалить', gSure: 'Удалить цель?', gYes: 'Да', gNo: 'Нет',
    gNote: 'Считаем по вашим начислениям (депозиты + реферальные) с дня, когда поставили цель. Срок — по среднему за 30 дней, это не гарантия будущего дохода.',
    sAm: 'Сумма, USDT', sPc: 'Доход в день, %', sDays: 'Срок', sRe: 'Реинвест прибыли', sNo: 'Без реинвеста', sYes: 'С реинвестом', sDiff: 'Разница', sD: 'дн.',
    sNote: 'Иллюстрация: прибыль каждый день добавляется к сумме в выбранной доле. Реальные планы имеют свои сроки, минимальные суммы и правила возврата капитала — это не обещание дохода.',
    sAvg: 'по вашим начислениям за 30 дней',
    cTitle: 'Присоединяйся к моей команде', cRank: 'Ранг', cTeam: 'Команда', cPrt: 'партнёров', cScan: 'Сканируй и регистрируйся', cDl: 'Скачать картинку', cSh: 'Поделиться', cTg: 'Группа в Telegram', cLd: 'Готовим карточку…',
    cNote: 'Без сумм дохода специально: посты с цифрами заработка соцсети чаще режут как финансовую рекламу. Ссылка и QR ведут на вашу регистрацию.',
    aNew: 'Новое достижение!', aGot: 'получено', aOf: 'из',
    lW: '7 дней', lM: '30 дней', lNone: 'За этот период новых партнёров в команде нет.', lYou: 'вы', lNew: 'новых', lAct: 'активных', lTot: 'Всего новых в команде', lLd: 'Загружаем команду…',
    lNote: 'Кто лично пригласил больше всего новых партнёров в вашей структуре.'
  } : {
    h: 'Tools', goal: 'Goal', snow: 'Reinvest power', card: 'Share card', ach: 'Achievements', lead: 'Weekly leaders',
    gNew: 'Set a goal and see in how many days your accruals will cover it.', gName: 'Saving for', gNameP: 'Car, holiday, flat…', gSum: 'Goal amount, USDT', gHave: 'Already saved, USDT (optional)', gSet: 'Set the goal',
    gAcc: 'Saved', gOf: 'of', gLeft: 'Left', gEta: 'At the current pace', gDays: 'days', gDate: 'around', gDone: 'Goal reached! 🎉', gRate: 'Your pace', gPerDay: 'a day',
    gNoRate: 'No accruals in the last 30 days yet — the time frame appears once they come in.', gEdit: 'Edit', gDel: 'Delete', gSure: 'Delete the goal?', gYes: 'Yes', gNo: 'No',
    gNote: 'Counted from your accruals (deposits + referral) since the day you set the goal. The time frame uses the 30-day average and is not a promise of future income.',
    sAm: 'Amount, USDT', sPc: 'Daily income, %', sDays: 'Term', sRe: 'Reinvest profit', sNo: 'No reinvest', sYes: 'With reinvest', sDiff: 'Difference', sD: 'd',
    sNote: 'An illustration: each day the chosen share of profit is added to the amount. Real plans have their own terms, minimums and capital-return rules — this is not a promise of income.',
    sAvg: 'from your accruals over 30 days',
    cTitle: 'Join my team', cRank: 'Rank', cTeam: 'Team', cPrt: 'partners', cScan: 'Scan to sign up', cDl: 'Download picture', cSh: 'Share', cTg: 'Telegram group', cLd: 'Preparing the card…',
    cNote: 'No income figures on purpose: social networks often cut posts with earnings as financial ads. The link and QR lead to your sign-up.',
    aNew: 'New achievement!', aGot: 'unlocked', aOf: 'of',
    lW: '7 days', lM: '30 days', lNone: 'No new partners in the team for this period.', lYou: 'you', lNew: 'new', lAct: 'active', lTot: 'New in the team', lLd: 'Loading the team…',
    lNote: 'Who personally invited the most new partners in your structure.'
  };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var tx = function (e) { return String((e && e.textContent) || '').replace(/\s+/g, ' ').trim(); };
  var el = function (tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  /* 3D icons drawn for PHOINEXES (two 4x4 sprites, phx-ic-a / phx-ic-g); an emoji without a drawn icon stays as text */
  var ICB = 'https://vpozhar556-star.github.io/phoinexes-widget/phx-ic-', EM = {
    '\ud83d\udc8e': ['a', 0], '\ud83d\udd25': ['a', 1], '\u26a1': ['a', 2], '\ud83e\udd1d': ['a', 3], '\ud83d\udc65': ['a', 4], '\ud83d\ude80': ['a', 5], '\ud83c\udfc5': ['a', 6], '\ud83d\udc51': ['a', 7],
    '\ud83c\udf0c': ['a', 8], '\ud83d\udcb0': ['a', 9], '\ud83d\udcb5': ['a', 10], '\ud83c\udfe6': ['a', 11], '\ud83d\udcc8': ['a', 12], '\ud83c\udf1f': ['a', 13],
    '\ud83d\ude97': ['g', 0], '\ud83c\udfd6\ufe0f': ['g', 1], '\ud83c\udfe0': ['g', 2], '\ud83d\udcf1': ['g', 3], '\u2708\ufe0f': ['g', 4], '\ud83d\udc8d': ['g', 5], '\ud83c\udf93': ['g', 6], '\ud83c\udfaf': ['g', 7],
    '\u2603\ufe0f': ['g', 8], '\ud83e\udeaa': ['g', 9], '\ud83c\udfc6': ['g', 10], '\ud83d\udcca': ['g', 11] };
  var icn = function (e) { var m = EM[e]; if (!m) return document.createTextNode(e || ''); var s = el('span', 'pic'); s.style.backgroundImage = 'url(' + ICB + m[0] + '.webp)'; s.style.backgroundPosition = (m[1] % 4) * 100 / 3 + '% ' + Math.floor(m[1] / 4) * 100 / 3 + '%'; return s; };
  var f2 = function (v) { return (Math.round(v * 100) / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };
  var f0 = function (v) { return Math.round(v).toLocaleString('en-US'); };
  var two = function (v) { return (v < 10 ? '0' : '') + v; };
  var iso = function (d) { return d.getFullYear() + '-' + two(d.getMonth() + 1) + '-' + two(d.getDate()); };
  var dmy = function (d) { return two(d.getDate()) + '.' + two(d.getMonth() + 1) + '.' + d.getFullYear(); };
  var ss = function (k) { try { return JSON.parse(sessionStorage.getItem(k) || 'null'); } catch (e) { return null; } };
  var ls = function (k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(k) || 'null'); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } };
  var ME = tx($('.welcomePanel .name, .cabValue.lg.name')) || 'me';
  var money = function (re) { /* the $ figure that sits next to a label on the dashboard */
    var lab = [].filter.call(document.querySelectorAll('.phx-d2 *'), function (e) { return e.children.length === 0 && re.test(tx(e)); })[0];
    for (var p = lab, i = 0; p && i < 4; i++, p = p.parentElement) {
      var m = [].filter.call(p.querySelectorAll('*'), function (e) { return e.children.length === 0 && /^\$\s?[\d,]+(\.\d+)?$/.test(tx(e)); })[0];
      if (m) return parseFloat(tx(m).replace(/[^\d.]/g, '')) || 0;
    }
    return 0;
  };
  var depSum = function () { var m = /(?:Сумма депозитов|Total deposits)\s*\$?\s*([\d,]+(?:\.\d+)?)/i.exec(tx($('.phx-d2'))); return m ? parseFloat(m[1].replace(/,/g, '')) : 0; };
  var teamN = function () { var m = /\d[\d,]*/.exec(tx($('.phx-d2 .orbit .ctr'))); return m ? parseInt(m[0].replace(/,/g, ''), 10) : 0; };
  /* average daily income over the last 30 days from a {date: sum} map */
  var avg30 = function (by) { if (!by) return 0; var s = 0, d = new Date(); for (var i = 1; i <= 30; i++) { var x = new Date(d.getFullYear(), d.getMonth(), d.getDate() - i); s += +by[iso(x)] || 0; } return s / 30; };

  /* ---------- styles ---------- */
  var css = '.phx-tools{grid-column:1/-1;width:100%;padding:18px 20px!important;border-radius:18px;position:relative;overflow:hidden}' +
    '.phx-tools .tth{display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin-bottom:14px}' +
    '.phx-tools .tth h3{margin:0;font-size:16px;font-weight:700;color:#fff;letter-spacing:.02em;display:flex;align-items:center;gap:8px}' +
    '.phx-tools .tth h3 i{width:8px;height:8px;border-radius:50%;background:#fd4b03;box-shadow:0 0 10px #fd4b03;display:inline-block}' +
    '.phx-tools .tbs{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;flex:1;min-width:0}.phx-tools .tbs::-webkit-scrollbar{display:none}' +
    '.phx-tools .tbs button{flex:none;display:inline-flex;align-items:center;gap:7px;height:34px;padding:0 14px;border-radius:999px;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.03);color:#c9c9d1;font:600 12.5px Arial,sans-serif;cursor:pointer;transition:background .2s,border-color .2s,color .2s;position:relative}' +
    '.phx-tools .tbs button:hover{border-color:rgba(253,75,3,.5);color:#fff}' +
    '.phx-tools .tbs button.on{background:linear-gradient(135deg,#fd4b03,#ff8a3d);border-color:transparent;color:#fff;box-shadow:0 4px 16px rgba(253,75,3,.35)}' +
    '.phx-tools .tbs button em{font-style:normal;font-size:10px;font-weight:700;padding:1px 6px;border-radius:99px;background:rgba(52,211,153,.2);color:#34d399}' +
    '.phx-tools .tbs button.on em{background:rgba(255,255,255,.25);color:#fff}' +
    '.phx-tools .tbs button .dot{position:absolute;top:4px;right:6px;width:7px;height:7px;border-radius:50%;background:#34d399;box-shadow:0 0 8px #34d399}' +
    '.phx-tools .pn{display:none;animation:phxTlIn .35s ease}.phx-tools .pn.on{display:block}' +
    '.phx-tools.phx-tcl .tth{margin-bottom:0!important}.phx-tools.phx-tcl{padding-bottom:14px!important}' +
    '@keyframes phxTlIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}' +
    '.phx-tools .nt{margin-top:12px;font-size:11px;line-height:1.5;color:#8b8b96}' +
    '.phx-tools label{display:block;font-size:11px;color:#a9a9b3;margin:0 0 5px;letter-spacing:.02em}' +
    '.phx-tools input[type=text],.phx-tools input[type=number]{width:100%;box-sizing:border-box;height:40px;padding:0 12px;border-radius:12px;border:1px solid rgba(255,255,255,.12);background:rgba(0,0,0,.25);color:#fff;font:600 14px Arial,sans-serif;outline:none}' +
    '.phx-tools input:focus{border-color:#fd4b03;box-shadow:0 0 0 3px rgba(253,75,3,.18)}' +
    '.phx-tools .bt{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:40px;padding:0 18px;border-radius:12px;border:0;background:linear-gradient(135deg,#fd4b03,#ff8a3d);color:#fff;font:700 13px Arial,sans-serif;cursor:pointer;text-decoration:none;box-shadow:0 6px 18px rgba(253,75,3,.3);transition:transform .15s}' +
    '.phx-tools .bt:hover{transform:translateY(-1px)}.phx-tools .bt.gh{background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.14);box-shadow:none;color:#e5e5ea}' +
    '.phx-tools .bt.tg{background:linear-gradient(135deg,#2aa3e0,#1f7fc4);box-shadow:0 6px 18px rgba(42,163,224,.3)}' +
    /* goal */
    '.phx-tools .gf{display:grid;grid-template-columns:1.4fr 1fr 1fr auto;gap:12px;align-items:end}' +
    '.phx-tools .gi{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 12px}.phx-tools .gi button{width:38px;height:38px;border-radius:12px;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.03);font-size:19px;cursor:pointer;transition:transform .15s,border-color .2s}' +
    '.phx-tools .gi button.on{border-color:#fd4b03;background:rgba(253,75,3,.15);transform:scale(1.08)}' +
    '.phx-tools .gl{color:#c9c9d1;font-size:13px;margin:0 0 12px}' +
    '.phx-tools .gv{display:grid;grid-template-columns:150px 1fr;gap:22px;align-items:center}' +
    '.phx-tools .ring{position:relative;width:150px;height:150px}.phx-tools .ring svg{width:150px;height:150px;transform:rotate(-90deg)}' +
    '.phx-tools .ring circle{fill:none;stroke-width:11}.phx-tools .ring .bg{stroke:rgba(255,255,255,.07)}.phx-tools .ring .fg{stroke:url(#phxGg);stroke-linecap:round;transition:stroke-dashoffset 1.4s cubic-bezier(.2,.8,.2,1);filter:drop-shadow(0 0 6px rgba(253,75,3,.55))}' +
    '.phx-tools .ring .in{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center}.phx-tools .ring .in b{font-size:34px;line-height:1}.phx-tools .ring .in span{font-size:22px;font-weight:800;color:#fff;margin-top:4px}' +
    '.phx-tools .gn{font-size:20px;font-weight:800;color:#fff;margin:0 0 4px;word-break:break-word}' +
    '.phx-tools .gs{font-size:13px;color:#a9a9b3;margin:0 0 12px}.phx-tools .gs b{color:#34d399;font-size:18px}' +
    '.phx-tools .gk{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-bottom:12px}' +
    '.phx-tools .gk div{padding:10px 12px;border-radius:12px;background:rgba(255,255,255,.035);border:1px solid rgba(255,255,255,.07)}.phx-tools .gk small{display:block;font-size:10.5px;color:#8b8b96;margin-bottom:3px}.phx-tools .gk b{font-size:15px;color:#fff}.phx-tools .gk b.o{color:#ff8a3d}' +
    '.phx-tools .gd{font-size:15px;font-weight:800;color:#34d399}' +
    '.phx-tools .ga{display:flex;gap:8px;flex-wrap:wrap;align-items:center}' +
    /* snowball */
    '.phx-tools .sf{display:grid;grid-template-columns:1fr 1fr 1.3fr 1.3fr;gap:12px;align-items:end;margin-bottom:14px}' +
    '.phx-tools .ch{display:flex;gap:6px}.phx-tools .ch button{flex:1;height:40px;border-radius:12px;border:1px solid rgba(255,255,255,.12);background:rgba(0,0,0,.2);color:#c9c9d1;font:700 12.5px Arial,sans-serif;cursor:pointer}.phx-tools .ch button.on{border-color:#fd4b03;color:#fff;background:rgba(253,75,3,.18)}' +
    '.phx-tools input[type=range]{width:100%;accent-color:#fd4b03;height:40px;margin:0}' +
    '.phx-tools .sk{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-bottom:10px}.phx-tools .sk div{padding:10px 12px;border-radius:12px;background:rgba(255,255,255,.035);border:1px solid rgba(255,255,255,.07)}.phx-tools .sk small{display:flex;align-items:center;gap:6px;font-size:10.5px;color:#8b8b96;margin-bottom:3px}.phx-tools .sk small i{width:10px;height:3px;border-radius:2px;display:inline-block}.phx-tools .sk b{font-size:17px;color:#fff}' +
    '.phx-tools .sc{position:relative}.phx-tools .sc svg{width:100%;height:230px;display:block}.phx-tools .sc .tp{position:absolute;top:6px;pointer-events:none;padding:7px 10px;border-radius:10px;background:rgba(14,14,18,.92);border:1px solid rgba(255,255,255,.12);font-size:11.5px;color:#e5e5ea;white-space:nowrap;display:none;transform:translateX(-50%)}' +
    /* share card */
    '.phx-tools .cv{display:grid;grid-template-columns:minmax(0,300px) 1fr;gap:22px;align-items:start}.phx-tools .cv .pv{border-radius:16px;overflow:hidden;border:1px solid rgba(255,255,255,.1);aspect-ratio:4/5;background:#0d0d10;display:flex;align-items:center;justify-content:center;color:#8b8b96;font-size:12px}.phx-tools .cv .pv img{width:100%;height:100%;display:block}' +
    '.phx-tools .cv .ca{display:flex;flex-direction:column;gap:10px;align-items:flex-start}' +
    /* achievements */
    '.phx-tools .ag{display:grid;grid-template-columns:repeat(auto-fill,minmax(132px,1fr));gap:10px}' +
    '.phx-tools .ab{position:relative;padding:14px 10px 12px;border-radius:16px;text-align:center;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.08);transition:transform .2s}' +
    '.phx-tools .ab .ic{width:52px;height:52px;margin:0 auto 8px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:26px;background:radial-gradient(circle at 35% 30%,rgba(255,170,90,.35),rgba(253,75,3,.08) 70%);box-shadow:0 0 0 1px rgba(253,75,3,.35),0 0 18px rgba(253,75,3,.25)}' +
    '.phx-tools .ab .ic img{width:40px;height:40px;object-fit:contain}' +
    '.phx-tools .ab b{display:block;font-size:12.5px;color:#fff;line-height:1.25}.phx-tools .ab small{display:block;font-size:10.5px;color:#8b8b96;margin-top:3px}' +
    '.phx-tools .ab.got:hover{transform:translateY(-3px)}' +
    '.phx-tools .ab.lk{opacity:.55}.phx-tools .ab.lk .ic{filter:grayscale(1);box-shadow:0 0 0 1px rgba(255,255,255,.12);background:rgba(255,255,255,.04)}' +
    '.phx-tools .ab .pb{height:4px;border-radius:3px;background:rgba(255,255,255,.08);margin-top:8px;overflow:hidden}.phx-tools .ab .pb i{display:block;height:100%;background:linear-gradient(90deg,#fd4b03,#ffb84d)}' +
    '.phx-tools .ab.nw{border-color:#34d399;animation:phxAbNw 1.6s ease-in-out 3}.phx-tools .ab.nw::after{content:"NEW";position:absolute;top:8px;right:8px;font:800 9px Arial,sans-serif;padding:2px 6px;border-radius:99px;background:#34d399;color:#06281b}' +
    '@keyframes phxAbNw{0%,100%{box-shadow:0 0 0 0 rgba(52,211,153,0)}50%{box-shadow:0 0 0 4px rgba(52,211,153,.25),0 0 26px rgba(52,211,153,.35)}}' +
    '.phx-tools .as{font-size:13px;color:#a9a9b3;margin:0 0 12px}.phx-tools .as b{color:#fff}' +
    /* toast for a newly unlocked badge */
    '.phx-ach-t{position:fixed;left:50%;top:22px;z-index:99999;transform:translate(-50%,-140%);display:flex;align-items:center;gap:14px;padding:12px 20px 12px 12px;border-radius:18px;background:linear-gradient(135deg,rgba(24,24,30,.97),rgba(12,12,16,.97));border:1px solid rgba(253,75,3,.55);box-shadow:0 18px 50px rgba(0,0,0,.5),0 0 30px rgba(253,75,3,.3);color:#fff;transition:transform .6s cubic-bezier(.2,1.4,.4,1)}' +
    '.phx-ach-t.on{transform:translate(-50%,0)}.phx-ach-t .ic{width:50px;height:50px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:26px;background:radial-gradient(circle,rgba(253,75,3,.4),rgba(253,75,3,.05));animation:phxAchSp 1.2s ease}' +
    '.phx-ach-t .ic img{width:40px;height:40px;object-fit:contain}.phx-ach-t small{display:block;font-size:10.5px;color:#ff9a5c;letter-spacing:.08em;text-transform:uppercase}.phx-ach-t b{font-size:15px}' +
    '@keyframes phxAchSp{0%{transform:scale(.2) rotate(-200deg)}70%{transform:scale(1.2) rotate(10deg)}100%{transform:none}}' +
    '.phx-ach-t i.sp{position:absolute;width:6px;height:6px;border-radius:50%;left:37px;top:37px;animation:phxAchBurst 1s ease-out forwards}' +
    '@keyframes phxAchBurst{to{transform:translate(var(--x),var(--y));opacity:0}}' +
    /* leaderboard */
    '.phx-tools .lh{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px}.phx-tools .lh .ch{width:200px}.phx-tools .lh span{font-size:13px;color:#a9a9b3}.phx-tools .lh span b{color:#fff}' +
    '.phx-tools .lr{display:grid;grid-template-columns:38px minmax(0,1fr) 110px 90px;align-items:center;gap:10px;padding:9px 12px;border-radius:12px;background:rgba(255,255,255,.025);border:1px solid rgba(255,255,255,.06);margin-bottom:6px;position:relative;overflow:hidden}' +
    '.phx-tools .lr .bar{position:absolute;left:0;top:0;bottom:0;background:linear-gradient(90deg,rgba(253,75,3,.16),rgba(253,75,3,0));width:0;transition:width 1s ease;pointer-events:none}' +
    '.phx-tools .lr .ps{font-size:18px;text-align:center;font-weight:800;color:#8b8b96;position:relative}.phx-tools .lr b{color:#fff;font-size:13.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;position:relative}.phx-tools .lr b em{font-style:normal;font-size:10px;margin-left:6px;padding:1px 7px;border-radius:99px;background:rgba(253,75,3,.2);color:#ff9a5c}' +
    '.phx-tools .lr .n{font-size:15px;font-weight:800;color:#ff8a3d;text-align:right;position:relative}.phx-tools .lr .n small{font-size:10.5px;color:#8b8b96;font-weight:600;margin-left:4px}.phx-tools .lr .a{font-size:11.5px;color:#34d399;text-align:right;position:relative}' +
    '.phx-tools .lr.me{border-color:rgba(253,75,3,.45)}' +
    '.phx-tools .em{padding:18px;text-align:center;color:#8b8b96;font-size:13px;border-radius:12px;border:1px dashed rgba(255,255,255,.12)}' +
    '@media(max-width:900px){.phx-tools .gf,.phx-tools .sf{grid-template-columns:1fr 1fr}.phx-tools .gf .bt{grid-column:1/-1}.phx-tools .cv{grid-template-columns:1fr}.phx-tools .cv .pv{max-width:320px}}' +
    '@media(max-width:560px){.phx-tools{padding:14px!important}.phx-tools .gv{grid-template-columns:1fr;justify-items:center;text-align:center}.phx-tools .ga{justify-content:center}.phx-tools .gk,.phx-tools .sk{grid-template-columns:1fr 1fr}.phx-tools .gf,.phx-tools .sf{grid-template-columns:1fr}.phx-tools .lr{grid-template-columns:30px minmax(0,1fr) 70px}.phx-tools .lr .a{display:none}.phx-tools .lh .ch{width:100%}}' +
    /* day mode (the cabinet's light theme): own colours, the automatic converter may run before this file loads */
    'html.phx-day .phx-tools .tth h3,html.phx-day .phx-tools .gn,html.phx-day .phx-tools .gk b,html.phx-day .phx-tools .sk b,html.phx-day .phx-tools .ab b,html.phx-day .phx-tools .lr b,html.phx-day .phx-tools .as b,html.phx-day .phx-tools .lh span b,html.phx-day .phx-tools .ring .in span{color:#1d1d22}' +
    'html.phx-day .phx-tools label,html.phx-day .phx-tools .gl,html.phx-day .phx-tools .gs,html.phx-day .phx-tools .as,html.phx-day .phx-tools .lh span{color:#55555f}' +
    'html.phx-day .phx-tools .nt,html.phx-day .phx-tools small,html.phx-day .phx-tools .em{color:#6b6b74}' +
    'html.phx-day .phx-tools .tbs button,html.phx-day .phx-tools .ch button,html.phx-day .phx-tools .bt.gh,html.phx-day .phx-tools .gi button{background:#fff;border-color:rgba(60,40,25,.16);color:#3a3a42}' +
    'html.phx-day .phx-tools .tbs button.on{background:linear-gradient(135deg,#fd4b03,#ff8a3d);border-color:transparent;color:#fff}' +
    'html.phx-day .phx-tools .ch button.on,html.phx-day .phx-tools .gi button.on{border-color:#fd4b03;background:#fff1ea;color:#c23a00}' +
    'html.phx-day .phx-tools input[type=text],html.phx-day .phx-tools input[type=number]{background:#fff;border-color:rgba(60,40,25,.2);color:#1d1d22}' +
    'html.phx-day .phx-tools .gk div,html.phx-day .phx-tools .sk div,html.phx-day .phx-tools .ab,html.phx-day .phx-tools .lr{background:#fff;border-color:rgba(60,40,25,.1);box-shadow:0 2px 8px rgba(60,40,25,.05)}' +
    'html.phx-day .phx-tools .ring .bg{stroke:rgba(60,40,25,.09)}html.phx-day .phx-tools .em{border-color:rgba(60,40,25,.2)}' +
    'html.phx-day .phx-tools .gs b,html.phx-day .phx-tools .gd,html.phx-day .phx-tools .lr .a,html.phx-day .phx-tools .sk b[style]{color:#0f8a5f!important}' +
    'html.phx-day .phx-tools .gk b.o,html.phx-day .phx-tools .lr .n{color:#d24a00}html.phx-day .phx-tools .lr b em{background:#fff1ea;color:#c23a00}' +
    'html.phx-day .phx-tools .tbs button em{background:rgba(16,185,129,.14);color:#0f8a5f}html.phx-day .phx-tools .tbs button.on em{background:rgba(255,255,255,.28);color:#fff}' +
    'html.phx-day .phx-tools .ab.lk{opacity:.6}html.phx-day .phx-tools .ab .pb{background:rgba(60,40,25,.1)}html.phx-day .phx-tools .sc line{stroke:rgba(60,40,25,.1)}' +
    'html.phx-day .phx-tools .lr .bar{background:linear-gradient(90deg,rgba(253,75,3,.12),rgba(253,75,3,0))}';
  /* new look: 3D icons, glass panel, segmented tabs, badge cards that wrap instead of running off the panel */
  css += '.phx-tools .gb{margin:2px 0 10px;font-size:12px;line-height:1.4;color:#9a9aa6}.phx-tools .gk em{display:block;font-style:normal;font-size:10.5px;color:#8a8a94;margin-top:3px}html.phx-day .phx-tools .gb,html.phx-day .phx-tools .gk em{color:#6b6b76}' +
    '.phx-tools .pic{display:inline-block;width:1em;height:1em;background-size:400% 400%;background-repeat:no-repeat;vertical-align:middle;flex:none}' +
    '.phx-tools{box-sizing:border-box;max-width:100%;min-width:0;background:radial-gradient(70% 120% at 100% 0,rgba(253,75,3,.12),rgba(253,75,3,0) 60%),linear-gradient(165deg,#17171c,#0e0e12)!important;border:1px solid rgba(255,255,255,.07)!important;box-shadow:inset 0 1px 0 rgba(255,140,60,.18),0 20px 50px -30px rgba(0,0,0,.8)!important}' +
    '.phx-tools .pn{min-width:0;max-width:100%}' +
    '.phx-tools .tbs{flex:0 1 auto;padding:4px;border-radius:16px;background:rgba(0,0,0,.35);border:1px solid rgba(255,255,255,.06)}' +
    '.phx-tools .tbs button{height:38px;padding:0 14px 0 8px;gap:8px;border-radius:12px;border-color:transparent;background:none;font-size:13px}' +
    '.phx-tools .tbs button .pic{font-size:26px;filter:drop-shadow(0 2px 6px rgba(253,75,3,.35))}' +
    '.phx-tools .tbs button:hover{background:rgba(255,255,255,.05)}' +
    '.phx-tools .tbs button.on{background:linear-gradient(135deg,rgba(253,75,3,.95),rgba(255,138,61,.9));box-shadow:0 6px 20px rgba(253,75,3,.35)}' +
    '.phx-tools .tbs button.on .pic{filter:drop-shadow(0 2px 4px rgba(0,0,0,.45))}' +
    '.phx-tools .gi{gap:6px;margin-bottom:10px}.phx-tools .gi button{width:50px;height:50px;padding:0;border-radius:14px;display:flex;align-items:center;justify-content:center;background:linear-gradient(160deg,rgba(255,255,255,.05),rgba(255,255,255,.015))}' +
    '.phx-tools .gi button .pic{font-size:48px;transition:transform .2s}.phx-tools .gi button:hover .pic{transform:scale(1.12)}' +
    '.phx-tools .gi button.on{box-shadow:0 0 0 1px #fd4b03,0 0 18px rgba(253,75,3,.35)}' +
    '.phx-tools .bt .pic{font-size:22px}' +
    '.phx-tools .ring .in b .pic{font-size:58px;filter:drop-shadow(0 4px 10px rgba(253,75,3,.4))}' +
    '.phx-tools .ag{grid-template-columns:repeat(auto-fill,minmax(118px,1fr))!important;width:100%}' +
    '.phx-tools .ab{padding:16px 10px 12px;background:linear-gradient(170deg,rgba(255,255,255,.045),rgba(255,255,255,.01));border-color:rgba(255,255,255,.07);overflow:hidden}' +
    '.phx-tools .ab.got{border-color:rgba(253,75,3,.28);background:radial-gradient(80% 60% at 50% 0,rgba(253,75,3,.16),rgba(253,75,3,0) 70%),linear-gradient(170deg,rgba(255,255,255,.05),rgba(255,255,255,.01))}' +
    '.phx-tools .ab .ic{width:64px;height:64px;background:radial-gradient(circle at 50% 70%,rgba(253,75,3,.28),rgba(253,75,3,0) 65%)!important;box-shadow:none!important}' +
    '.phx-tools .ab .ic .pic{font-size:60px;filter:drop-shadow(0 6px 12px rgba(0,0,0,.55));transition:transform .25s}.phx-tools .ab.got:hover .ic .pic{transform:scale(1.1) rotate(-4deg)}' +
    '.phx-tools .ab.lk .ic{background:none!important}.phx-tools .ab.lk .ic .pic{filter:grayscale(1) brightness(.7)}' +
    '.phx-ach-t .ic .pic{display:inline-block;width:44px;height:44px;background-size:400% 400%;background-repeat:no-repeat}' +
    'html.phx-day .phx-tools{background:linear-gradient(165deg,#fff,#fbf7f3)!important;border-color:rgba(60,40,25,.1)!important}html.phx-day .phx-tools .tbs{background:rgba(60,40,25,.05);border-color:rgba(60,40,25,.08)}html.phx-day .phx-tools .tbs button{background:none}html.phx-day .phx-tools .tbs button.on{background:linear-gradient(135deg,#fd4b03,#ff8a3d)}' +
    'html.phx-day .phx-tools .ab,html.phx-day .phx-tools .gi button{background:#fff}';
  var st = el('style'); st.id = 'phx-tools-css'; st.textContent = css; document.head.appendChild(st);

  /* ---------- shell: one card with tabs, placed under the referral link ---------- */
  var mount = function () {
    if ($('.phx-tools')) return true;
    var dash = $('.cabContent.dashboard'), li = dash && $('.linkInfo', dash); if (!dash || !li || !$('.phx-d2 .orbit .ctr')) return false;
    var sec = el('section', 'cabPanel phx-tools'); sec.innerHTML = '<div class="tth"><h3><i></i><span></span></h3><div class="tbs"></div></div>';
    $('h3 span', sec).textContent = T.h;
    var tabs = [['goal', '🎯', T.goal], ['ach', '🏆', T.ach], ['lead', '📊', T.lead]]; /* 13.12.2026: «Сила реинвеста» and «Карточка» removed */
    var cur = ls('phxToolTab') || 'goal', P = {};
    tabs.forEach(function (t) {
      var b = el('button'); b.type = 'button'; b.dataset.k = t[0]; b.appendChild(icn(t[1])); b.appendChild(el('span', '', t[2])); $('.tbs', sec).appendChild(b);
      var p = el('div', 'pn'); p.dataset.k = t[0]; sec.appendChild(p); P[t[0]] = p;
      b.addEventListener('click', function () { if (opened && cur === t[0]) close(); else show(t[0]); });
    });
    var built = {}, opened = false;
    /* the tools stay folded (only the tab row) until someone opens one; a second click on the open tab folds it again */
    var close = function () {
      opened = false; sec.classList.add('phx-tcl');
      [].forEach.call(sec.querySelectorAll('.tbs button, .pn'), function (e) { e.classList.remove('on'); });
    };
    var show = function (k) {
      opened = true; sec.classList.remove('phx-tcl');
      cur = k; ls('phxToolTab', k);
      [].forEach.call(sec.querySelectorAll('.tbs button'), function (b) { b.classList.toggle('on', b.dataset.k === k); if (b.dataset.k === k) { var d = $('.dot', b); if (d) d.remove(); } });
      [].forEach.call(sec.querySelectorAll('.pn'), function (p) { p.classList.toggle('on', p.dataset.k === k); });
      if (!built[k]) { built[k] = 1; B[k](P[k]); }
    };
    li.parentNode.insertBefore(sec, li.nextSibling);
    window.__phxToolsShow = show; window.__phxToolsSec = sec;
    close();
    if (!built.ach) { built.ach = 1; B.ach(P.ach); } /* badges are checked on every visit (for the «new» toast) */
    return true;
  };

  var B = {};
  /* wait for the dashboard's own caches (accruals by day, rank, deposits) */
  var when = function (test, cb, n) { n = n || 0; var v = test(); if (v || n > 40) return cb(v); setTimeout(function () { when(test, cb, n + 1); }, 400); };

  /* ---------- 1. goal piggy bank ---------- */
  B.goal = function (p) {
    var K = 'phxGoal_' + ME, ICS = ['🚗', '🏖️', '🏠', '📱', '✈️', '💍', '🎓', '🎯'];
    var form = function (g) {
      p.innerHTML = '<p class="gl"></p><div class="gi"></div><div class="gf"><div><label></label><input type="text" maxlength="40" class="nm"></div><div><label></label><input type="number" min="1" step="1" class="sm"></div><div><label></label><input type="number" min="0" step="1" class="hv"></div><button type="button" class="bt"></button></div>';
      $('.gl', p).textContent = T.gNew; var ls2 = p.querySelectorAll('label'); ls2[0].textContent = T.gName; ls2[1].textContent = T.gSum; ls2[2].textContent = T.gHave;
      var nm = $('.nm', p), sm = $('.sm', p), hv = $('.hv', p), ic = g ? g.ic : ICS[0]; nm.placeholder = T.gNameP;
      if (g) { nm.value = g.n; sm.value = g.s; hv.value = g.h || ''; }
      ICS.forEach(function (c) { var b = el('button', c === ic ? 'on' : ''); b.appendChild(icn(c)); b.type = 'button'; b.addEventListener('click', function () { ic = c; [].forEach.call(p.querySelectorAll('.gi button'), function (x) { x.classList.toggle('on', x === b); }); }); $('.gi', p).appendChild(b); });
      var go = $('.bt', p); go.appendChild(icn('🎯')); go.appendChild(el('span', '', T.gSet));
      go.addEventListener('click', function () {
        var s = parseFloat(sm.value), h = parseFloat(hv.value) || 0;
        if (!(s > 0)) { sm.focus(); return; }
        var n = { n: nm.value.trim().slice(0, 40) || T.goal, s: s, h: Math.max(0, h), ic: ic, d0: g ? g.d0 : iso(new Date()), acc: g ? g.acc : 0, last: g ? g.last : '' };
        ls(K, n); view(n);
      });
    };
    var view = function (g) {
      var E = ss('phxEarnD2'), by = (E && E.by) || {}, today = iso(new Date());
      /* days before today are banked once, so the total keeps growing beyond the cached window */
      var keys = Object.keys(by).sort(), ch = false;
      keys.forEach(function (k) { if (k >= g.d0 && k < today && (!g.last || k > g.last)) { g.acc += +by[k] || 0; g.last = k; ch = true; } });
      if (ch) ls(K, g);
      var have = g.h + g.acc + (g.d0 <= today ? (+by[today] || 0) : 0), pc = Math.min(1, have / g.s), left = Math.max(0, g.s - have), rate = avg30(by);
      p.innerHTML = '<div class="gv"><div class="ring"><svg viewBox="0 0 150 150"><defs><linearGradient id="phxGg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fd4b03"/><stop offset="1" stop-color="#ffc06a"/></linearGradient></defs><circle class="bg" cx="75" cy="75" r="62"/><circle class="fg" cx="75" cy="75" r="62"/></svg><div class="in"><b></b><span></span></div></div>' +
        '<div><p class="gn"></p><p class="gs"></p><div class="gk"><div><small></small><b class="o"></b></div><div><small></small><b></b></div><div><small></small><b></b></div></div><div class="ga"></div></div></div><p class="nt"></p>';
      $('.in b', p).textContent = ''; $('.in b', p).appendChild(icn(g.ic)); $('.in span', p).textContent = Math.floor(pc * 100) + '%'; $('.gn', p).textContent = g.n;
      var gs = $('.gs', p); gs.textContent = T.gAcc + ': '; var bb = el('b', '', '$' + f2(have)); gs.appendChild(bb); gs.appendChild(document.createTextNode(' ' + T.gOf + ' $' + f2(g.s)));
      /* where «Накоплено» comes from: what was already there + accruals since the goal was set */
      var gb = el('p', 'gb', (RU ? '= уже было $' : '= already had $') + f2(g.h) + (RU ? ' + начисления с ' : ' + accruals since ') + dmy(new Date(g.d0 + 'T12:00:00')) + (RU ? ' (депозиты и реферальные) $' : ' (deposits and referral) $') + f2(Math.max(0, have - g.h)));
      gs.parentNode.insertBefore(gb, gs.nextSibling);
      var k = p.querySelectorAll('.gk small'), kb = p.querySelectorAll('.gk b');
      k[0].textContent = T.gLeft; kb[0].textContent = '$' + f2(left);
      k[1].textContent = T.gRate; kb[1].textContent = rate > 0 ? '$' + f2(rate) + ' ' + T.gPerDay : '—';
      kb[1].parentNode.appendChild(el('em', '', RU ? 'в среднем за последние 30 дней' : 'average of the last 30 days'));
      kb[2].parentNode.appendChild(el('em', '', RU ? 'если темп сохранится' : 'if the pace stays the same'));
      k[2].textContent = T.gEta;
      if (pc >= 1) { kb[2].textContent = '✓'; kb[2].className = 'gd'; gs.textContent = T.gDone; }
      else if (rate > 0) { var dd = Math.ceil(left / rate), dt = new Date(Date.now() + dd * 864e5); kb[2].textContent = dd + ' ' + T.gDays + ' · ' + dmy(dt); }
      else kb[2].textContent = '—';
      if (!(rate > 0) && pc < 1) $('.nt', p).textContent = T.gNoRate + ' ' + T.gNote; else $('.nt', p).textContent = T.gNote;
      var fg = $('.ring .fg', p), L = 2 * Math.PI * 62; fg.style.strokeDasharray = L; fg.style.strokeDashoffset = L;
      requestAnimationFrame(function () { requestAnimationFrame(function () { fg.style.strokeDashoffset = L * (1 - pc); }); });
      var ga = $('.ga', p), ed = el('button', 'bt gh', '✎ ' + T.gEdit), dl = el('button', 'bt gh', '🗑 ' + T.gDel); ed.type = dl.type = 'button';
      ed.addEventListener('click', function () { form(g); });
      dl.addEventListener('click', function () {
        ga.innerHTML = ''; ga.appendChild(el('span', '', T.gSure)); var y = el('button', 'bt', T.gYes), n = el('button', 'bt gh', T.gNo); y.type = n.type = 'button';
        y.addEventListener('click', function () { ls(K, null); form(null); }); n.addEventListener('click', function () { view(g); }); ga.appendChild(y); ga.appendChild(n);
      });
      ga.appendChild(ed); ga.appendChild(dl);
    };
    var g = ls(K);
    if (!g) return form(null);
    p.innerHTML = '<div class="em"></div>'; p.firstChild.textContent = '…';
    when(function () { return ss('phxEarnD2'); }, function () { view(g); });
  };

  /* ---------- 2. snowball calculator ---------- */
  B.snow = function (p) {
    var S = { am: 0, pc: 0, days: 30, re: 100 }, avg = 0; /* fields start empty: the user types the amount and the daily % */
    p.innerHTML = '<div class="sf"><div><label></label><input type="number" min="1" class="am"></div><div><label></label><input type="number" min="0.1" max="10" step="0.1" class="pc"></div><div><label></label><div class="ch dy"></div></div><div><label></label><input type="range" min="0" max="100" step="25" class="re"></div></div>' +
      '<div class="sk"><div><small><i style="background:#8b8b96"></i></small><b></b></div><div><small><i style="background:#fd4b03"></i></small><b></b></div><div><small></small><b style="color:#34d399"></b></div></div><div class="sc"><svg viewBox="0 0 640 230"></svg><div class="tp"></div></div><p class="nt"></p>';
    var lb = p.querySelectorAll('.sf label'); lb[0].textContent = T.sAm; lb[1].textContent = T.sPc; lb[2].textContent = T.sDays;
    var am = $('.am', p), pc = $('.pc', p), re = $('.re', p); am.value = ''; pc.value = ''; am.placeholder = RU ? 'например, 1000' : 'e.g. 1000'; pc.placeholder = RU ? 'например, 1.5' : 'e.g. 1.5'; re.value = S.re;
    [30, 60, 90].forEach(function (d) { var b = el('button', d === S.days ? 'on' : '', d + ' ' + T.sD); b.type = 'button'; b.addEventListener('click', function () { S.days = d; [].forEach.call(p.querySelectorAll('.dy button'), function (x) { x.classList.toggle('on', x === b); }); draw(); }); $('.dy', p).appendChild(b); });
    var sm = p.querySelectorAll('.sk small'); sm[0].appendChild(document.createTextNode(T.sNo)); sm[1].appendChild(document.createTextNode(T.sYes)); sm[2].textContent = T.sDiff;
    $('.nt', p).textContent = T.sNote;
    var sv = $('.sc svg', p), tp = $('.tp', p), A = [], Bn = [];
    var draw = function () {
      S.am = Math.max(0, parseFloat(am.value) || 0); S.pc = Math.max(0, Math.min(10, parseFloat(pc.value) || 0)); S.re = +re.value;
      lb[3].textContent = T.sRe + ': ' + S.re + '%';
      if (!(S.am > 0 && S.pc > 0)) { A = []; Bn = []; [].forEach.call(p.querySelectorAll('.sk b'), function (b) { b.textContent = '—'; }); sv.setAttribute('viewBox', '0 0 640 230'); sv.innerHTML = '<text x="320" y="120" fill="#8b8b96" font-size="14" font-family="Arial" text-anchor="middle">' + (RU ? 'Введите сумму и доход в день — график появится здесь' : 'Enter the amount and the daily income — the chart appears here') + '</text>'; return; }
      A = [S.am]; Bn = [S.am]; var bal = S.am, cash = 0, out = 0;
      for (var d = 1; d <= S.days; d++) { cash += S.am * S.pc / 100; A.push(S.am + cash); var pr = bal * S.pc / 100; bal += pr * S.re / 100; out += pr * (1 - S.re / 100); Bn.push(bal + out); }
      var kb = p.querySelectorAll('.sk b'); kb[0].textContent = '$' + f0(A[S.days]); kb[1].textContent = '$' + f0(Bn[S.days]); kb[2].textContent = '+$' + f0(Bn[S.days] - A[S.days]);
      var W = S.W = Math.max(280, Math.round(sv.clientWidth || 640)), H = 230, pl = 8; sv.setAttribute('viewBox', '0 0 ' + W + ' ' + H); var pt = 14, pb = 22, mx = Math.max(Bn[S.days], A[S.days]) * 1.03 || 1, mn = S.am * 0.97;
      var X = function (i) { return pl + i * (W - pl * 2) / S.days; }, Y = function (v) { return pt + (H - pt - pb) * (1 - (v - mn) / (mx - mn || 1)); };
      var path = function (arr) { return arr.map(function (v, i) { return (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(v).toFixed(1); }).join(''); };
      var gr = ''; for (var g = 1; g <= 3; g++) { var yy = pt + (H - pt - pb) * g / 4; gr += '<line x1="0" x2="' + W + '" y1="' + yy + '" y2="' + yy + '" stroke="rgba(255,255,255,.06)" stroke-dasharray="3 5"/>'; }
      var lab = ''; [0, Math.round(S.days / 2), S.days].forEach(function (i) { lab += '<text x="' + X(i) + '" y="' + (H - 5) + '" fill="#8b8b96" font-size="11" font-family="Arial" text-anchor="' + (i ? (i === S.days ? 'end' : 'middle') : 'start') + '">' + i + ' ' + T.sD + '</text>'; });
      sv.innerHTML = '<defs><linearGradient id="phxSg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fd4b03" stop-opacity=".35"/><stop offset="1" stop-color="#fd4b03" stop-opacity="0"/></linearGradient></defs>' + gr +
        '<path d="' + path(Bn) + 'L' + X(S.days) + ' ' + (H - pb) + 'L' + X(0) + ' ' + (H - pb) + 'Z" fill="url(#phxSg)"/>' +
        '<path d="' + path(A) + '" fill="none" stroke="#8b8b96" stroke-width="2" stroke-dasharray="5 5" vector-effect="non-scaling-stroke"/>' +
        '<path class="ln" d="' + path(Bn) + '" fill="none" stroke="#fd4b03" stroke-width="3" vector-effect="non-scaling-stroke" style="filter:drop-shadow(0 0 6px rgba(253,75,3,.6))"/>' + lab +
        '<line class="cr" y1="0" y2="' + (H - pb) + '" stroke="rgba(255,255,255,.25)" style="display:none" vector-effect="non-scaling-stroke"/>';
      var ln = $('.ln', sv), L = ln.getTotalLength ? ln.getTotalLength() : 0; if (L) { ln.style.strokeDasharray = L; ln.style.strokeDashoffset = L; ln.getBoundingClientRect(); ln.style.transition = 'stroke-dashoffset 1.1s ease'; ln.style.strokeDashoffset = 0; }
    };
    sv.addEventListener('pointermove', function (e) {
      if (!A.length) return;
      var r = sv.getBoundingClientRect(), i = Math.max(0, Math.min(S.days, Math.round((e.clientX - r.left) / r.width * S.days))), cr = $('.cr', sv);
      if (cr) { var x = 8 + i * (S.W - 16) / S.days; cr.setAttribute('x1', x); cr.setAttribute('x2', x); cr.style.display = ''; }
      tp.style.display = 'block'; tp.style.left = Math.max(70, Math.min(r.width - 70, (e.clientX - r.left))) + 'px';
      tp.innerHTML = ''; tp.appendChild(el('div', '', i + ' ' + T.sD)); tp.appendChild(el('div', '', T.sNo + ': $' + f0(A[i]))); var w = el('div', '', T.sYes + ': $' + f0(Bn[i])); w.style.color = '#ff8a3d'; tp.appendChild(w);
    });
    sv.addEventListener('pointerleave', function () { tp.style.display = 'none'; var cr = $('.cr', sv); if (cr) cr.style.display = 'none'; });
    [am, pc, re].forEach(function (i) { i.addEventListener('input', draw); });
    var rt = 0; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { if (p.classList.contains('on')) draw(); }, 250); });
    draw();
    /* default daily % = the real one: deposit accruals over 30 days ÷ deposits */
    when(function () { return ss('phxDepEarn90'); }, function (E) {
      var a = avg30(E && E.by), s = depSum(); if (a > 0 && s > 0) { avg = Math.round(a / s * 1000) / 10; pc.placeholder = (RU ? 'ваш средний ' : 'your average ') + avg; lb[1].textContent = T.sPc + ' (' + (RU ? 'ваш средний: ' : 'your average: ') + avg + '%)'; }
    });
  };

  /* rank: name, number and the crystal picture */
  var rank = function () {
    var R = ss('phxRankNx1'), c = R && R.d && R.d.cur; if (!c) return null;
    var m = /rank-(\d+)\.svg/.exec(c.ic || ''), n = m ? +m[1] : 0, RK = ls('phxRk1'), im = RK && RK.r && n ? RK.r[n - 1] : c.ic;
    return { n: c.n, k: n, im: im, nx: R.d.nx };
  };

  /* ---------- 3. share card (picture with rank, team and the referral QR) ---------- */
  B.card = function (p) {
    p.innerHTML = '<div class="cv"><div class="pv"></div><div class="ca"><p class="gl"></p></div></div>';
    $('.pv', p).textContent = T.cLd; $('.gl', p).textContent = T.cNote;
    var ld = function (src) { return new Promise(function (ok) { if (!src) return ok(null); var i = new Image(); i.onload = function () { ok(i); }; i.onerror = function () { ok(null); }; i.src = src; }); };
    var ref = tx($('#refLink')) || ($('#refLink') && $('#refLink').value) || '';
    var qrE = $('.linkInfo .qrImage img, .qrImage img, img.qrImage'), logoE = $('header .logoContainer img, .cabHeader .logoContainer img, .logoLink img');
    when(rank, function (rk) {
      Promise.all([ld(qrE && qrE.src), ld(logoE && logoE.src), ld(rk && rk.im)]).then(function (I) {
        var W = 1080, H = 1350, cv = document.createElement('canvas'); cv.width = W; cv.height = H; var c = cv.getContext('2d');
        var bg = c.createLinearGradient(0, 0, W, H); bg.addColorStop(0, '#15151b'); bg.addColorStop(1, '#070709'); c.fillStyle = bg; c.fillRect(0, 0, W, H);
        var gl = c.createRadialGradient(W / 2, 470, 20, W / 2, 470, 560); gl.addColorStop(0, 'rgba(253,75,3,.45)'); gl.addColorStop(1, 'rgba(253,75,3,0)'); c.fillStyle = gl; c.fillRect(0, 0, W, H);
        c.strokeStyle = 'rgba(253,75,3,.18)'; c.lineWidth = 2; for (var r0 = 180; r0 < 640; r0 += 90) { c.beginPath(); c.arc(W / 2, 470, r0, 0, Math.PI * 2); c.stroke(); }
        c.strokeStyle = 'rgba(253,75,3,.7)'; c.lineWidth = 6; c.strokeRect(24, 24, W - 48, H - 48);
        var F = '"Arial Black",Arial,sans-serif';
        /* logo: if the picture already carries the PHOINEXES word, no second word is written over it */
        var lw = 0; if (I[1]) { var lh = 70; lw = I[1].width / I[1].height * lh || lh; c.drawImage(I[1], 70, 66, lw, lh); }
        if (!I[1] || lw < 70 * 1.6) { c.fillStyle = '#fff'; c.font = '800 40px ' + F; c.textAlign = 'left'; c.fillText('PHOINEXES', I[1] ? 70 + lw + 18 : 70, 116); }
        if (I[2]) { c.save(); c.shadowColor = 'rgba(253,90,10,.9)'; c.shadowBlur = 60; c.drawImage(I[2], W / 2 - 170, 300, 340, 340); c.restore(); }
        c.textAlign = 'center'; c.fillStyle = '#ff8a3d'; c.font = '700 34px Arial,sans-serif'; c.fillText(T.cRank.toUpperCase(), W / 2, 700);
        c.fillStyle = '#fff'; c.font = '900 84px ' + F; c.fillText(rk ? rk.n : '', W / 2, 790);
        c.font = '700 46px Arial,sans-serif'; c.fillStyle = '#e5e5ea'; c.fillText(ME, W / 2, 860);
        var tn = teamN(); if (tn) { c.font = '700 36px Arial,sans-serif'; c.fillStyle = '#c9c9d1'; c.fillText(T.cTeam + ': ' + f0(tn) + ' ' + T.cPrt, W / 2, 915); }
        c.fillStyle = 'rgba(255,255,255,.06)'; c.strokeStyle = 'rgba(255,255,255,.12)'; c.lineWidth = 2;
        var bx = 70, by2 = 980, bw = W - 140, bh = 290; c.beginPath(); if (c.roundRect) c.roundRect(bx, by2, bw, bh, 30); else c.rect(bx, by2, bw, bh); c.fill(); c.stroke();
        if (I[0]) { c.fillStyle = '#fff'; c.fillRect(bx + 30, by2 + 30, 230, 230); c.drawImage(I[0], bx + 40, by2 + 40, 210, 210); }
        c.textAlign = 'left'; c.fillStyle = '#fff'; var fs = 44; do { c.font = '900 ' + fs + 'px ' + F; fs -= 2; } while (fs > 22 && c.measureText(T.cTitle).width > bw - 320); c.fillText(T.cTitle, bx + 290, by2 + 105);
        c.fillStyle = '#ff8a3d'; c.font = '700 30px Arial,sans-serif'; c.fillText(T.cScan + ' →', bx + 290, by2 + 160);
        c.fillStyle = '#a9a9b3'; c.font = '600 24px Arial,sans-serif'; var rs = ref.replace(/^https?:\/\//, ''); if (c.measureText(rs).width > bw - 320) rs = rs.slice(0, 40) + '…'; c.fillText(rs, bx + 290, by2 + 215);
        var url = cv.toDataURL('image/png'), pv = $('.pv', p); pv.innerHTML = ''; var im = el('img'); im.src = url; im.alt = 'PHOINEXES'; pv.appendChild(im);
        var ca = $('.ca', p), dl = el('a', 'bt', '⬇ ' + T.cDl); dl.href = url; dl.download = 'phoinexes-' + ME + '.png'; ca.insertBefore(dl, ca.firstChild);
        if (navigator.canShare) cv.toBlob(function (bl) {
          var fl = new File([bl], 'phoinexes-' + ME + '.png', { type: 'image/png' }); if (!navigator.canShare({ files: [fl] })) return;
          var sh = el('button', 'bt gh', '↗ ' + T.cSh); sh.type = 'button'; sh.addEventListener('click', function () { navigator.share({ files: [fl], text: T.cTitle + ' ' + ref }).catch(function () {}); }); dl.parentNode.insertBefore(sh, dl.nextSibling);
        });
        if (ref) { var tg = el('a', 'bt tg', '✈ ' + T.cTg); tg.href = 'https://t.me/phoinexesgroup'; tg.target = '_blank'; tg.rel = 'noopener'; ca.insertBefore(tg, $('.gl', p)); }
      });
    });
  };

  /* ---------- 4. achievements ---------- */
  B.ach = function (p) {
    when(function () { return rank() && ss('phxMeAct'); }, function () {
      var rk = rank() || { k: 0, n: '' }, act = ((ss('phxMeAct') || {}).a) || 0, tn = teamN(), ern = money(/^(Всего заработано|Total earned)$/i);
      var items = (rk.nx && rk.nx.items) || [], pdep = 0, turn = 0;
      items.forEach(function (it) { if (/депозит|deposit/i.test(it.l)) pdep = +it.v || 0; if (/оборот|turnover/i.test(it.l)) turn = +it.v || 0; });
      if (!turn) { var tm = /(?:Оборот структуры|Turnover of the structure)\s*\$?\s*([\d,]+(?:\.\d+)?)/i.exec(tx($('.phx-d2'))); if (tm) turn = parseFloat(tm[1].replace(/,/g, '')); }
      var RK = ls('phxRk1'), rkIm = function (n) { return RK && RK.r && RK.r[n - 1]; };
      var A = [
        ['dep1', '💎', RU ? 'Первый депозит' : 'First deposit', act > 0 || pdep > 0 ? 1 : 0, 1],
        ['dep5', '🔥', RU ? '5 активных депозитов' : '5 active deposits', act, 5],
        ['dep10', '⚡', RU ? '10 активных депозитов' : '10 active deposits', act, 10],
        ['p1', '🤝', RU ? 'Первый партнёр' : 'First partner', tn, 1],
        ['p10', '👥', RU ? '10 партнёров' : '10 partners', tn, 10],
        ['p50', '🚀', RU ? '50 партнёров' : '50 partners', tn, 50],
        ['p100', '🏅', RU ? '100 партнёров' : '100 partners', tn, 100],
        ['p500', '👑', RU ? '500 партнёров' : '500 partners', tn, 500],
        ['p1000', '🌌', RU ? '1 000 партнёров' : '1,000 partners', tn, 1000],
        ['e1k', '💰', RU ? 'Заработано $1 000' : 'Earned $1,000', ern, 1000],
        ['e10k', '💵', RU ? 'Заработано $10 000' : 'Earned $10,000', ern, 10000],
        ['e100k', '🏦', RU ? 'Заработано $100 000' : 'Earned $100,000', ern, 100000],
        ['t100k', '📈', RU ? 'Оборот $100 000' : 'Turnover $100,000', turn, 100000],
        ['t1m', '🌟', RU ? 'Оборот $1 000 000' : 'Turnover $1,000,000', turn, 1000000]
      ];
      for (var k = 2; k <= Math.max(rk.k + 1, 2) && k <= 8; k++) A.push(['r' + k, '', (RU ? 'Ранг ' : 'Rank ') + (k === rk.k ? rk.n : (k === rk.k + 1 && rk.nx ? rk.nx.n : String(k))), rk.k >= k ? 1 : 0, 1, rkIm(k)]);
      var KS = 'phxAch_' + ME, seen = ls(KS), first = !seen; seen = seen || {};
      /* badges already held when tracking started have no real date: they show «получено», only later ones get their day */
      if (!seen.__f) { var dl = Object.keys(seen).map(function (k) { return seen[k]; }).sort(); seen.__f = dl[0] || iso(new Date()); }
      var got = A.filter(function (a) { return a[3] >= a[4]; }), fresh = got.filter(function (a) { return !seen[a[0]]; });
      got.forEach(function (a) { if (!seen[a[0]]) seen[a[0]] = iso(new Date()); }); ls(KS, seen);
      p.innerHTML = '<p class="as"></p><div class="ag"></div>';
      var as = $('.as', p); as.appendChild(el('b', '', got.length + ' ' + T.aOf + ' ' + A.length)); as.appendChild(document.createTextNode(' · ' + T.aGot));
      var nw = {}; if (!first) fresh.forEach(function (a) { nw[a[0]] = 1; });
      A.sort(function (a, b) { return (b[3] >= b[4]) - (a[3] >= a[4]); }).forEach(function (a) {
        var ok = a[3] >= a[4], d = el('div', 'ab ' + (ok ? 'got' : 'lk') + (nw[a[0]] ? ' nw' : '')), ic = el('div', 'ic');
        if (a[5]) { var im = el('img'); im.src = a[5]; im.alt = ''; ic.appendChild(im); } else ic.appendChild(icn(a[1]));
        d.appendChild(ic); d.appendChild(el('b', '', a[2]));
        if (ok) d.appendChild(el('small', '', seen[a[0]] ? (seen[a[0]] === seen.__f ? '✓ ' + (RU ? 'получено' : 'earned') : dmy(new Date(seen[a[0]]))) : ''));
        else if (a[4] > 1) { d.appendChild(el('small', '', f0(Math.min(a[3], a[4])) + ' / ' + f0(a[4]))); var pb = el('div', 'pb'), pi = el('i'); pi.style.width = Math.min(100, a[3] / a[4] * 100) + '%'; pb.appendChild(pi); d.appendChild(pb); }
        $('.ag', p).appendChild(d);
      });
      var btn = window.__phxToolsSec && window.__phxToolsSec.querySelector('.tbs button[data-k="ach"]');
      if (btn) { var em = el('em', '', got.length + '/' + A.length); btn.appendChild(em); }
      if (!first && fresh.length) {
        if (btn && !btn.classList.contains('on')) btn.appendChild(el('i', 'dot'));
        fresh.slice(0, 3).forEach(function (a, i) { setTimeout(function () { toast(a); }, 1200 + i * 4200); });
      }
    });
  };
  var toast = function (a) {
    var t = el('div', 'phx-ach-t'), ic = el('div', 'ic'); if (a[5]) { var im = el('img'); im.src = a[5]; ic.appendChild(im); } else ic.appendChild(icn(a[1]));
    var tx2 = el('div'); tx2.appendChild(el('small', '', T.aNew)); tx2.appendChild(el('b', '', a[2])); t.appendChild(ic); t.appendChild(tx2);
    var C = ['#fd4b03', '#ffb84d', '#34d399', '#fff', '#ff6fae'];
    for (var i = 0; i < 18; i++) { var s = el('i', 'sp'), an = i / 18 * Math.PI * 2, r = 50 + Math.random() * 40; s.style.background = C[i % C.length]; s.style.setProperty('--x', Math.cos(an) * r + 'px'); s.style.setProperty('--y', Math.sin(an) * r + 'px'); t.appendChild(s); }
    t.addEventListener('click', function () { if (window.__phxToolsShow) { window.__phxToolsShow('ach'); window.__phxToolsSec.scrollIntoView({ behavior: 'smooth', block: 'center' }); } t.classList.remove('on'); });
    t.style.cursor = 'pointer'; document.body.appendChild(t);
    requestAnimationFrame(function () { requestAnimationFrame(function () { t.classList.add('on'); }); });
    setTimeout(function () { t.classList.remove('on'); setTimeout(function () { t.remove(); }, 700); }, 3800);
  };

  /* ---------- 5. weekly leaderboard inside the team ---------- */
  B.lead = function (p) {
    var span = 7;
    p.innerHTML = '<div class="lh"><div class="ch"></div><span></span></div><div class="ls"><div class="em"></div></div><p class="nt"></p>';
    $('.ls .em', p).textContent = T.lLd; $('.nt', p).textContent = T.lNote;
    [[7, T.lW], [30, T.lM]].forEach(function (o) { var b = el('button', o[0] === span ? 'on' : '', o[1]); b.type = 'button'; b.addEventListener('click', function () { span = o[0]; [].forEach.call(p.querySelectorAll('.lh .ch button'), function (x) { x.classList.toggle('on', x === b); }); if (L) draw(); }); $('.lh .ch', p).appendChild(b); });
    var pdt = function (s) { var m = /^(\d{1,2})\.(\d{1,2})\.(\d{4})/.exec(s || ''); if (m) return new Date(+m[3], +m[2] - 1, +m[1]); m = /^(\d{4})-(\d{2})-(\d{2})/.exec(s || ''); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; };
    var L = null;
    var load = function () {
      var c = ss('phxTeamL1'); if (c && c.t > Date.now() - 10 * 60e3) return Promise.resolve(c.p);
      return fetch('/partner/', { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (h) {
        var d = new DOMParser().parseFromString(h, 'text/html'), seen = {}, P = [];
        [].forEach.call(d.querySelectorAll('#modal-structure .structureList li[data-name]'), function (li) { var x = li.dataset; if (!x.name || seen[x.name] || x.name === ME) return; seen[x.name] = 1; P.push({ n: x.name, l: parseInt(String(x.careerSearchLevel || '').replace(/\D/g, ''), 10) || 0, up: x.upline || '', on: /^active$/i.test(x.status || ''), dep: +x.personal || 0, rs: x.careerSearchDate || '' }); });
        try { sessionStorage.setItem('phxTeamL1', JSON.stringify({ t: Date.now(), p: P })); } catch (e) {}
        return P;
      });
    };
    var draw = function () {
      var now = new Date(), from = new Date(now.getFullYear(), now.getMonth(), now.getDate() - span + 1), G = {}, tot = 0;
      L.forEach(function (x) { var d = pdt(x.rs); if (!d || d < from || !x.up) return; tot++; var g = G[x.up] || (G[x.up] = { n: x.up, c: 0, a: 0 }); g.c++; if (x.on) g.a++; });
      var R = Object.keys(G).map(function (k) { return G[k]; }).sort(function (a, b) { return b.c - a.c || b.a - a.a; }).slice(0, 10);
      var sp = $('.lh span', p); sp.textContent = T.lTot + ': '; sp.appendChild(el('b', '', String(tot)));
      var ls2 = $('.ls', p); ls2.innerHTML = '';
      if (!R.length) { ls2.appendChild(el('div', 'em', T.lNone)); return; }
      var mx = R[0].c, M = ['🥇', '🥈', '🥉'];
      R.forEach(function (g, i) {
        var r = el('div', 'lr' + (g.n === ME ? ' me' : '')), bar = el('i', 'bar'); r.appendChild(bar);
        r.appendChild(el('span', 'ps', M[i] || String(i + 1)));
        var b = el('b', '', g.n); if (g.n === ME) b.appendChild(el('em', '', T.lYou)); r.appendChild(b);
        var n = el('span', 'n', '+' + g.c); n.appendChild(el('small', '', T.lNew)); r.appendChild(n);
        r.appendChild(el('span', 'a', g.a ? g.a + ' ' + T.lAct : ''));
        ls2.appendChild(r);
        requestAnimationFrame(function () { requestAnimationFrame(function () { bar.style.width = (g.c / mx * 100) + '%'; }); });
      });
    };
    load().then(function (P) { L = P; draw(); }).catch(function () { $('.ls', p).innerHTML = ''; });
  };

  var n = 0; (function go() { if (mount() || ++n > 40) return; setTimeout(go, 500); })();
})();
