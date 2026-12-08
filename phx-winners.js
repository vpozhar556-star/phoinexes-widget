/* PHOINEXES · «Наши победители» (test build, 08.12.2026)
   1) A «Победители / Winners» item in the site menu and the cabinet menu → a full-screen gallery of winners
      (photo poster, name, country, prize, contest, date, filters by contest, detail card with the story).
   2) «Победитель дня / Winner of the day» — a card in the cabinet sidebar under the PDF presentation block (desktop only),
      a new winner every day (UTC date), click → his card in the gallery.
   Data: public posts of t.me/phoinexesofficial (Jul–Dec 2026). Images: two sprites on the CDN (small for cards, large for details). */
(function () {
  if (window.__phxWn) return; window.__phxWn = true;
  var SPR_S = 'https://d2ol7oe51mr4n9.cloudfront.net/user_3Ix2XMxLLPn4NjIcpR41SIqQtWk/4a4e425e-11fa-45fa-99d9-0f48a73d3c10.webp';
  var SPR_L = 'https://d2ol7oe51mr4n9.cloudfront.net/user_3Ix2XMxLLPn4NjIcpR41SIqQtWk/46a6a6a3-c727-48cb-aca8-5078be681309.webp';
  var COLS = 7, ROWS = 6, CH = 'https://t.me/phoinexesofficial';

  /* events: [category, date, title ru, title en, story ru, story en] */
  var EV = {
    gw1: ['gw', '2026-07-31', 'Глобальный розыгрыш PHOINEXES', 'PHOINEXES Global Giveaway',
      'Первый международный розыгрыш компании. 9 победителей, призовой фонд: 1 × 500 USDT, 3 × 200 USDT и 5 × 100 USDT. Все призы зачислены в течение 24 часов.',
      'The company’s first international giveaway. 9 winners, prize pool: 1 × 500 USDT, 3 × 200 USDT and 5 × 100 USDT. All prizes were credited within 24 hours.'],
    gw2: ['gw', '2026-09-04', 'Глобальный розыгрыш в прямом эфире Zoom', 'Global Zoom & Live Giveaway',
      'Розыгрыш прошёл в прямом эфире Zoom вместе с обучающей презентацией. 36 денежных призов: 1 × $1,000, 5 × $100 и 30 × $50. Призы зачислены победителям 6 сентября.',
      'The giveaway was held live on Zoom together with an educational presentation. 36 cash prizes: 1 × $1,000, 5 × $100 and 30 × $50. Prizes were credited on September 6.'],
    lc1: ['ch', '2026-11-10', 'Leadership Challenge · 01.11 – 08.11', 'Leadership Challenge · 01.11 – 08.11',
      'Лидеры, которые приняли вызов и выполнили условия челленджа за неделю, получили денежные бонусы. Результат — энергия, фокус и работа всей команды.',
      'Leaders who took the challenge and completed its conditions within the week received cash bonuses — the result of energy, focus and teamwork.'],
    lc2: ['ch', '2026-11-16', 'Leadership Challenge · 13.11 – 15.11', 'Leadership Challenge · 13.11 – 15.11',
      'Трёхдневный челлендж для лидеров. Победители из девяти стран показали настоящее лидерство и командную работу и получили бонусы до $10,000.',
      'A three-day challenge for leaders. Winners from nine countries showed true leadership and teamwork and earned bonuses of up to $10,000.'],
    ch1: ['ch', '2026-12-06', 'PHOINEXES Challenge · бонус 5% от роста оборота', 'PHOINEXES Challenge · 5% bonus on turnover growth',
      '43 лидера из 15 стран увеличили оборот своей структуры и получили 5% от прироста. Всего выплачено больше $83,000 бонусов.',
      '43 leaders from 15 countries grew their structure’s turnover and earned 5% of the growth — more than $83,000 in bonuses in total.'],
    chat: ['chat', '', 'Еженедельный розыгрыш в чате', 'Weekly chat draw',
      'Самые активные участники чата PHOINEXES Official получают билеты за сообщения. Каждое воскресенье в 17:00 UTC бот выбирает победителя — $10 на депозит в подарок, без своего вложения.',
      'Active members of the PHOINEXES Official chat collect tickets for their messages. Every Sunday at 17:00 UTC the bot picks a winner — a $10 deposit bonus as a gift, no own deposit needed.'],
    chatm: ['chat', '2026-12-01', 'Конкурс чата · итоги месяца', 'Monthly chat contest',
      'Три самых активных участника чата за месяц получают по $10 на депозит.',
      'The three most active chat members of the month get $10 each.'],
    tap: ['game', '2026-11-20', 'PHOINEXES TAP · Подземелье', 'PHOINEXES TAP · Dungeon',
      'Команда победила босса Подземелья за 2:58 — самый быстрый результат недели — и получила награду в игре PHOINEXES TAP.',
      'The team defeated the Dungeon boss in 2:58 — the fastest run of the week — and won a reward in PHOINEXES TAP.'],
    award: ['award', '', 'Награда компании', 'Company award', '', '']
  };
  /* cards in sprite order: [name, country, prize ru, prize en, event, date, note ru, note en, group] */
  var W = [
    ['Pobeda · Nguyenth · Kha · Sasha · Tueman · Maciek · kami · Uma · Bainchel', '', '500 USDT за 1-е место', '500 USDT for 1st place', 'gw1', '2026-07-31', '', '', 1],
    ['36 победителей', '', '$1,000 · 5 × $100 · 30 × $50', '$1,000 · 5 × $100 · 30 × $50', 'gw2', '2026-09-04', '', '', 1],
    ['Vanida Charoensuk', 'th', '$1,000', '$1,000', 'gw2', '2026-09-06',
      'Первые победители уже получили призы: Vanida Charoensuk 🇹🇭 — $1,000, Wutiruk aruck 🇹🇭 — $50, DUNG NGUYEN 🇻🇳 — $50, Bator Zandynov 🇷🇺 — $50.',
      'The first winners have already received their prizes: Vanida Charoensuk 🇹🇭 — $1,000, Wutiruk aruck 🇹🇭 — $50, DUNG NGUYEN 🇻🇳 — $50, Bator Zandynov 🇷🇺 — $50.', 0],
    ['Olga Zandanova', '', 'Лидерский бонус', 'Leadership bonus', 'award', '2026-09-21',
      'Особый бонус за выдающееся лидерство — за целеустремлённость, постоянную работу и вклад в рост команды.',
      'A special bonus for outstanding leadership — for dedication, consistent work and contribution to the team’s growth.', 0],
    ['African Ambassador', '', '$4,000', '$4,000', 'award', '2026-09-23',
      'Лидерская награда $4,000 Амбассадору Африки — за развитие сильных лидеров и новые возможности по всему континенту.',
      'A $4,000 Leadership Reward for our African Ambassador — for developing strong leaders and new opportunities across the continent.', 0],
    ['Team Africa', '', 'Первый доход', 'First earnings', 'award', '2026-10-21',
      'Поздравляем африканских лидеров с первым доходом в PHOINEXES — результат усилий, целеустремлённости и командной работы.',
      'Congratulations to our African leaders on their first earnings with PHOINEXES — the result of effort, dedication and teamwork.', 1],
    ['Mughees Ahmed', 'in', '$350', '$350', 'lc1', '2026-11-10'],
    ['Mario', 'th', '$7,104', '$7,104', 'lc1', '2026-11-10'],
    ['Victor Fedorovich Pozhar', 'ae', '$3,500', '$3,500', 'lc1', '2026-11-10'],
    ['Vyacheslav Marchenko', 'ru', '$1,750', '$1,750', 'lc1', '2026-11-10'],
    ['Angelica Marcenko', 'gb', '$700', '$700', 'lc1', '2026-11-10'],
    ['Artur Broudy', 'ae', '$6,670', '$6,670', 'lc1', '2026-11-10'],
    ['Olga Zandynova', 'ru', '$381', '$381', 'lc1', '2026-11-10'],
    ['Nguyễn Ánh Ngọc', 'vn', '$250', '$250', 'lc1', '2026-11-10'],
    ['Kim Johnson', 'al', '$5,784', '$5,784', 'lc1', '2026-11-10'],
    ['Henrique Machado', '', '$10 на депозит', '$10 deposit bonus', 'chat', '2026-11-16'],
    ['Sonja Brücher', 'es', '$320', '$320', 'lc2', '2026-11-16'],
    ['Mario', 'th', '$6,500', '$6,500', 'lc2', '2026-11-16'],
    ['Govind Kumar Sahu', 'in', '$270', '$270', 'lc2', '2026-11-16'],
    ['Nguyễn Ánh Ngọc', 'vn', '$335', '$335', 'lc2', '2026-11-16'],
    ['Mario Bruecher', 'es', '$371', '$371', 'lc2', '2026-11-16'],
    ['Anthony von Lichtenstein', 'de', '$500', '$500', 'lc2', '2026-11-16'],
    ['Vyacheslav Marchenko', 'ru', '$400', '$400', 'lc2', '2026-11-17'],
    ['Arthur Broudy', 'ae', '$2,300', '$2,300', 'lc2', '2026-11-17'],
    ['Eric Sibley', 'us', '$10,000', '$10,000', 'lc2', '2026-11-17'],
    ['Willie Davis', 'ph', '$10,000', '$10,000', 'lc2', '2026-11-17'],
    ['Victor Pozhar', 'ae', '$4,000', '$4,000', 'lc2', '2026-11-17'],
    ['Team Atle · Atle · Marco · Bart', '', 'Награда за босса', 'Boss reward', 'tap', '2026-11-20', '', '', 1],
    ['Elizabeth', '', '$10 на депозит', '$10 deposit bonus', 'chat', '2026-11-23'],
    ['Dr. Wisdom', 'us', '$20,000', '$20,000', 'award', '2026-11-23',
      'Бонус $20,000 Амбассадору Африки — за видение, лидерство и сильную команду, которая несёт огонь PHOINEXES по всему континенту.',
      'A $20,000 bonus for the Ambassador of Africa — for his vision, leadership and a strong team carrying the PHOINEXES flame across the continent.', 0],
    ['Angelica Marchenko', '', '$10 на депозит', '$10 deposit bonus', 'chat', '2026-11-30'],
    ['Henrique Machado · Angelica Marchenko · Soul J', '', 'по $10 на депозит', '$10 each', 'chatm', '2026-12-01',
      'Самые активные за месяц: 🥇 Henrique Machado — 196 XP, 🥈 Angelica Marchenko — 104 XP, 🥉 Soul J — 103 XP.',
      'Most active of the month: 🥇 Henrique Machado — 196 XP, 🥈 Angelica Marchenko — 104 XP, 🥉 Soul J — 103 XP.', 1],
    ['Prince Malachy Chigozie Ezeiseh', 'ng', 'Ранг ADVISER', 'ADVISER rank', 'award', '2026-12-04',
      'Абуджа, Нигерия. Достиг ранга ADVISER — второго ранга карьерной программы PHOINEXES. Следующий шаг — ранг MANAGER.',
      'Abuja, Nigeria. Reached the ADVISER rank — the second rank of the PHOINEXES career program. Next step — the MANAGER rank.', 0],
    ['Togtokhoevna', 'ru', '$150', '$150', 'ch1', '2026-12-06'],
    ['Andreas Fox', 'de', '$1,300', '$1,300', 'ch1', '2026-12-06'],
    ['NYNGO', 'us', '$1,000,000 оборота · ранг MANAGER', '$1,000,000 turnover · MANAGER rank', 'award', '2026-12-06',
      'Лидер из США достиг оборота $1,000,000 и нового ранга MANAGER — результат видения, упорной работы и сильной команды.',
      'The leader from the USA reached $1,000,000 in turnover and the new MANAGER rank — the result of vision, hard work and a strong team.', 0],
    ['Bernadette Teuschl', 'at', '$500', '$500', 'ch1', '2026-12-07'],
    ['Theresa', 'us', '$5,000', '$5,000', 'ch1', '2026-12-07'],
    ['Jenny Nuetzel', 'de', '$350', '$350', 'ch1', '2026-12-07'],
    ['Yevgeniy Radnaev', 'ru', '$650', '$650', 'ch1', '2026-12-07'],
    ['Faisal Abdul Rashid', 'gh', '$150', '$150', 'ch1', '2026-12-07'],
    ['Artur Broudy', 'ae', '$4,800', '$4,800', 'ch1', '2026-12-07']
  ];

  /* cards hidden on request (sprite slot kept so the other images stay in place): 0 = July giveaway poster */
  var HIDE = { 0: 1 };

  /* overall rating: every published result [person key, name, country, amount $, event, card] — posters + lists from the channel */
  var R = [
    ['mughees','Mughees Ahmed','in',350,'lc1',6],['mario','Mario','th',7104,'lc1',7],['pozhar','Victor Pozhar','ae',3500,'lc1',8],['vmarch','Vyacheslav Marchenko','ru',1750,'lc1',9],
    ['angel','Angelica Marchenko','gb',700,'lc1',10],['broudy','Artur Broudy','ae',6670,'lc1',11],['olga','Olga Zandanova','ru',381,'lc1',12],['ngoc','Nguyễn Ánh Ngọc','vn',250,'lc1',13],['kim','Kim Johnson','al',5784,'lc1',14],
    ['mario','Mario','th',6500,'lc2',17],['bruech','Mario Bruecher','es',371,'lc2',20],['ngoc','Nguyễn Ánh Ngọc','vn',335,'lc2',19],['sonja','Sonja Brücher','es',320,'lc2',16],['govind','Govind Kumar Sahu','in',270,'lc2',18],['anth','Anthony von Lichtenstein','de',500,'lc2',21],
    ['sibley','Eric Sibley','us',10000,'lc2',24],['willie','Willie L. Davis Sr','ph',10000,'lc2',25],['pozhar','Victor Pozhar','ae',4000,'lc2',26],['kim','Kim Johnson','al',3400,'lc2',-1],['vetk','Elizabet Vetkova','cz',3000,'lc2',-1],
    ['favvy','FAVVY','ng',2450,'lc2',-1],['broudy','Artur Broudy','ae',2300,'lc2',23],['malachy','Prince Malachy Chigozie Ezeiseh','ng',1450,'lc2',-1],['nneoma','Nneoma Ezeiseh','ng',1254,'lc2',-1],['wow','Wow888','th',1250,'lc2',-1],
    ['lizzie','Ken-Ediale Lizzie','ng',1250,'lc2',-1],['keliks','Keliks','ng',1250,'lc2',-1],['asagba','Asagba','ng',1250,'lc2',-1],['oksana','Oksana Koroleva','lt',800,'lc2',-1],['vmarch','Vyacheslav Marchenko','ru',400,'lc2',22],
    ['mario','Mario','th',22000,'ch1',-1],['wisdom','Dr. Wisdom Seshie','us',20000,'ch1',-1],['kim','Kim Johnson','al',4350,'ch1',-1],['willie','Willie L. Davis Sr','ph',3200,'ch1',-1],['tom','Tom','th',3000,'ch1',-1],
    ['anth','Anthony von Lichtenstein','de',3000,'ch1',-1],['williejr','Willie Lee Sanchez Davis Jr','ph',3000,'ch1',-1],['natty','Natty','th',3000,'ch1',-1],['fux','Fux René','ch',3000,'ch1',-1],['rus03','Rus03','ru',2000,'ch1',-1],
    ['togt','Togtokhoevna','ru',150,'ch1',33],['fox','Andreas Fox','de',1300,'ch1',34],['teus','Bernadette Teuschl','at',500,'ch1',36],['theresa','Theresa','us',5000,'ch1',37],['nuetz','Jenny Nuetzel','de',350,'ch1',38],
    ['radn','Yevgeniy Radnaev','ru',650,'ch1',39],['rashid','Faisal Abdul Rashid','gh',150,'ch1',40],['broudy','Artur Broudy','ae',4800,'ch1',41],
    ['malachy','Prince Malachy Chigozie Ezeiseh','ng',0,'ch1',-1],['nneoma','Nneoma Ezeiseh','ng',0,'ch1',-1],['sibley','Eric Sibley','us',0,'ch1',-1],['busch','Detlef Busch','de',0,'ch1',-1],['nabeel','Nabeel Mumtaz Khan','th',0,'ch1',-1],
    ['sarah','Princess Sarah','ke',0,'ch1',-1],['zolt','Alexandra Zoltueva','ru',0,'ch1',-1],['meik','Meik Link','de',0,'ch1',-1],['sain','Walter Sainitzer','at',0,'ch1',-1],['lubs','Anzana Lubsanova','ru',0,'ch1',-1],
    ['intap','Rachen Intapanya','th',0,'ch1',-1],['hecht','Martin Hecht','de',0,'ch1',-1],['bomb','Nadezhda Bomboeva','ru',0,'ch1',-1],['wasim','Wasim Ahmed','',0,'ch1',-1],['saqib','Saqib Akhter','',0,'ch1',-1],
    ['raja','Raja','',0,'ch1',-1],['jilani','Jilani','',0,'ch1',-1],['pstar','Phoinexstar','',0,'ch1',-1],['myph','Myphoinex','',0,'ch1',-1],
    ['wisdom','Dr. Wisdom Seshie','us',20000,'award',29],['malachy','Prince Malachy Chigozie Ezeiseh','ng',0,'award',32],['nyngo','NYNGO','us',0,'award',35],['olga','Olga Zandanova','ru',0,'award',3],
    ['vanida','Vanida Charoensuk','th',1000,'gw2',2],['wutir','Wutiruk aruck','th',50,'gw2',-1],['dung','Dung Nguyen','vn',50,'gw2',-1],['bator','Bator Zandynov','ru',50,'gw2',-1],
    ['henr','Henrique Machado','',10,'chat',15],['henr','Henrique Machado','',10,'chatm',31],['eliz','Elizabeth','',10,'chat',28],['angel','Angelica Marchenko','gb',10,'chat',30],['angel','Angelica Marchenko','gb',10,'chatm',31],['soulj','Soul J','',10,'chatm',31]
  ];
  var RANK = (function () {
    var m = {}, out = [];
    R.forEach(function (r) {
      var p = m[r[0]]; if (!p) { p = m[r[0]] = { k: r[0], n: r[1], c: r[2], sum: 0, wins: 0, card: -1, ev: {} }; out.push(p); }
      p.sum += r[3]; p.wins++; p.ev[EV[r[4]][0]] = 1; if (!p.c && r[2]) p.c = r[2];
      if (r[5] >= 0 && (p.card < 0 || (W[p.card][8] && !W[r[5]][8]))) p.card = r[5];
    });
    return out.sort(function (a, b) { return b.sum - a.sum || b.wins - a.wins; });
  })();
  /* rarity tiers by the overall total of all contests (like loot rarity / the chat ranks) */
  var TI = [
    ['phoenix', 'Феникс', 'Phoenix', '#ffc531', 30000], ['mythic', 'Мифический', 'Mythic', '#ff3b3b', 10000], ['legend', 'Легендарный', 'Legendary', '#ff8a1a', 5000],
    ['epic', 'Эпический', 'Epic', '#b45cff', 2000], ['rare', 'Редкий', 'Rare', '#3d9bff', 500], ['unc', 'Необычный', 'Uncommon', '#3ccf6e', 100], ['com', 'Обычный', 'Common', '#a6a6a6', 0]
  ];
  var SPECIAL = { nyngo: 'mythic', malachy: 'epic' };
  var PK = {}; RANK.forEach(function (p) { PK[p.k] = p; });
  var tierOf = function (p) {
    var t = TI.length - 1, k;
    for (k = 0; k < TI.length; k++) if (p.sum >= TI[k][4]) { t = k; break; }
    if (SPECIAL[p.k]) for (k = 0; k < TI.length; k++) if (TI[k][0] === SPECIAL[p.k] && k < t) t = k;
    return TI[t];
  };
  RANK.forEach(function (p) { p.t = tierOf(p); });
  var CARDP = {}; R.forEach(function (r) { if (r[5] >= 0 && !W[r[5]][8]) CARDP[r[5]] = PK[r[0]]; });
  var badge = function (p) { if (!p) return ''; var t = p.t; return '<span class="rb rb-' + t[0] + '">◆ ' + esc(RU() ? t[1] : t[2]) + '</span>'; };
  var THX = {
    ch: ['Спасибо, {n}! Ваше лидерство и работа команды вдохновляют всю семью PHOINEXES. Так держать — новые вершины уже впереди! 🦅', 'Thank you, {n}! Your leadership and teamwork inspire the whole PHOINEXES family. Keep going — new heights are ahead! 🦅'],
    gw: ['Спасибо, {n}, что вы с нами! Пусть удача и дальше будет на вашей стороне. 🍀', 'Thank you for being with us, {n}! May luck stay on your side. 🍀'],
    chat: ['Спасибо, {n}, за активность и живое общение! Именно вы делаете сообщество PHOINEXES сильнее. 💬', 'Thank you, {n}, for your activity and great conversations! You make the PHOINEXES community stronger. 💬'],
    award: ['Спасибо, {n}, за огромный вклад в развитие PHOINEXES. Ваш пример ведёт за собой тысячи партнёров. 👑', 'Thank you, {n}, for your huge contribution to PHOINEXES. Your example leads thousands of partners. 👑'],
    game: ['Спасибо, герои, за отличную командную игру! До встречи в новых битвах. 🎮', 'Thank you, heroes, for great teamwork! See you in the next battles. 🎮']
  };
  var L0 = (window.__phxLang || document.documentElement.lang || 'en').slice(0, 2).toLowerCase();
  var RU = function () { return /^ru/.test((window.__phxLang || document.documentElement.lang || 'en').toLowerCase()); };
  var T = function () {
    return RU() ? { nav: 'Победители', title: 'Наши победители', sub: 'Партнёры PHOINEXES, которые выиграли конкурсы, челленджи и получили награды компании',
      all: 'Все', ch: 'Челленджи', gw: 'Розыгрыши', chat: 'Чат', award: 'Награды', game: 'Игра TAP', prize: 'Приз', close: 'Закрыть',
      day: 'ПОБЕДИТЕЛЬ ДНЯ', allw: 'Все победители →', more: 'Подробнее', src: 'Пост в канале →', count: 'побед', back: '← Назад', gal: 'Галерея', rate: 'Рейтинг', total: 'Сумма', wins: 'Побед', rnote: 'Общий рейтинг по всем опубликованным результатам: челленджи, розыгрыши, награды и конкурсы чата. Сортировка по сумме призов.', none: '—' }
      : { nav: 'Winners', title: 'Our winners', sub: 'PHOINEXES partners who won contests, challenges and company awards',
      all: 'All', ch: 'Challenges', gw: 'Giveaways', chat: 'Chat', award: 'Awards', game: 'TAP game', prize: 'Prize', close: 'Close',
      day: 'WINNER OF THE DAY', allw: 'All winners →', more: 'Details', src: 'Channel post →', count: 'wins', back: '← Back', gal: 'Gallery', rate: 'Rating', total: 'Total', wins: 'Wins', rnote: 'Overall rating of all published results: challenges, giveaways, awards and chat contests. Sorted by total prizes.', none: '—' };
  };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var fmtD = function (d) { if (!d) return ''; var p = d.split('-'); return p[2] + '.' + p[1] + '.' + p[0]; };
  var flag = function (c) { return c ? '<img class="fl" alt="" src="https://flagcdn.com/24x18/' + c + '.png">' : ''; };
  var pos = function (i) { var c = i % COLS, r = Math.floor(i / COLS); return (c * 100 / (COLS - 1)).toFixed(4) + '% ' + (r * 100 / (ROWS - 1)).toFixed(4) + '%'; };
  var bg = function (i, big) { return 'background-image:url(' + (big ? SPR_L : SPR_S) + ');background-size:' + (COLS * 100) + '% ' + (ROWS * 100) + '%;background-position:' + pos(i); };
  var prize = function (w) { return RU() ? w[2] : w[3]; };
  var evT = function (k) { return RU() ? EV[k][2] : EV[k][3]; };
  var CAP = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/></svg>';

  var css = document.createElement('style'); css.id = 'phx-wn-css';
  css.textContent = [
    '#phx-wn{position:fixed;inset:0;z-index:2147483000;background:rgba(5,3,2,.97);overflow:auto;font-family:Arial,sans-serif;color:#fff;-webkit-overflow-scrolling:touch}',
    '#phx-wn .in{max-width:1240px;margin:0 auto;padding:26px 20px 60px}',
    '#phx-wn .hd{display:flex;align-items:center;gap:14px;margin-bottom:6px}',
    '#phx-wn .hd .ic{width:46px;height:46px;border-radius:14px;background:linear-gradient(135deg,#ff8a3d,#fd4b03);display:flex;align-items:center;justify-content:center;box-shadow:0 8px 24px -8px rgba(253,75,3,.8)}',
    '#phx-wn .hd .ic svg{width:24px;height:24px;color:#fff}',
    '#phx-wn h2{margin:0;font:400 clamp(24px,3vw,34px)/1.1 "Nasalization Rg",Arial,sans-serif;letter-spacing:1px}',
    '#phx-wn .sub{color:#b9aea6;font-size:14px;margin:4px 0 18px}',
    '#phx-wn .x{position:fixed;top:16px;right:18px;width:42px;height:42px;border-radius:50%;border:1px solid rgba(255,140,60,.5);background:rgba(15,8,4,.9);color:#fff;font-size:22px;cursor:pointer;z-index:3}',
    '#phx-wn .x:hover{background:#e8420a}',
    '#phx-wn .ft{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:20px}',
    '#phx-wn .ft button{position:relative;cursor:pointer;display:flex;align-items:center;gap:9px;padding:6px 8px 6px 6px;border-radius:16px;border:1px solid rgba(255,140,60,.22);background:linear-gradient(160deg,rgba(40,20,10,.9),rgba(14,8,5,.95));color:#e9dfd8;font-size:13.5px;font-weight:700;letter-spacing:.02em;transition:transform .2s,border-color .2s,box-shadow .2s}',
    '#phx-wn .ft button:hover{transform:translateY(-2px);border-color:rgba(255,140,60,.7);box-shadow:0 10px 24px -12px rgba(253,75,3,.9)}',
    '#phx-wn .ft button .ic{width:30px;height:30px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:16px;background:rgba(253,75,3,.14);border:1px solid rgba(253,75,3,.3);transition:transform .3s}',
    '#phx-wn .ft button:hover .ic{transform:rotate(-8deg) scale(1.08)}',
    '#phx-wn .ft button b{min-width:24px;height:22px;padding:0 7px;border-radius:11px;display:inline-flex;align-items:center;justify-content:center;font-size:11.5px;font-weight:800;background:rgba(255,255,255,.08);color:#ffb98a}',
    '#phx-wn .ft button.on{color:#fff;border-color:transparent;background:linear-gradient(135deg,#ff9a3c,#fd4b03 55%,#b52a00);box-shadow:0 0 0 1px rgba(255,190,120,.7),0 12px 30px -10px rgba(253,75,3,.95)}',
    '#phx-wn .ft button.on .ic{background:rgba(255,255,255,.2);border-color:rgba(255,255,255,.45)}',
    '#phx-wn .ft button.on b{background:#fff;color:#e8420a}',
    '#phx-wn .ft button.on::after{content:"";position:absolute;inset:-3px;border-radius:18px;border:1px solid rgba(255,170,90,.55);animation:phxWnPulse 2.2s ease-in-out infinite;pointer-events:none}',
    '@keyframes phxWnPulse{0%,100%{opacity:0;transform:scale(.97)}50%{opacity:1;transform:scale(1)}}',
    '@media (max-width:760px){#phx-wn .ft{gap:7px}#phx-wn .ft button{font-size:12.5px;padding:5px 7px 5px 5px}#phx-wn .ft button .ic{width:26px;height:26px;font-size:14px}}',
    '#phx-wn .gr.rate{display:block}',
    '#phx-wn .gr{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:14px}',
    '#phx-wn .cd{cursor:pointer;border-radius:16px;overflow:hidden;background:linear-gradient(160deg,#1c0e08,#0c0705);border:1px solid rgba(253,75,3,.28);transition:transform .2s,border-color .2s,box-shadow .2s;text-align:left;padding:0;color:inherit;font:inherit}',
    '#phx-wn .cd:hover{transform:translateY(-3px);border-color:#fd4b03;box-shadow:0 14px 30px -14px rgba(253,75,3,.8)}',
    '#phx-wn .cd .im{aspect-ratio:4/5;width:100%}',
    '#phx-wn .cd .tx{padding:10px 12px 12px}',
    '#phx-wn .cd .nm{font-weight:700;font-size:14px;line-height:1.3;display:flex;gap:6px;align-items:center}',
    '#phx-wn .fl{width:18px;height:13px;border-radius:2px;flex:none;object-fit:cover}',
    '#phx-wn .cd .pz{color:#ffb347;font-weight:800;font-size:15px;margin-top:4px}',
    '#phx-wn .cd .ev{color:#9d938c;font-size:11.5px;margin-top:4px;line-height:1.35}',
    '#phx-wn .dt{position:fixed;inset:0;z-index:4;background:rgba(0,0,0,.85);display:flex;align-items:center;justify-content:center;padding:16px}',
    '#phx-wn .dt .bx{display:grid;grid-template-columns:minmax(0,420px) minmax(0,1fr);gap:24px;max-width:980px;width:100%;max-height:calc(100vh - 32px);overflow:auto;background:linear-gradient(160deg,#1c0e08,#0c0705);border:1px solid rgba(253,75,3,.45);border-radius:20px;padding:20px;box-shadow:0 30px 80px -30px rgba(253,75,3,.6)}',
    '#phx-wn .dt .im{aspect-ratio:4/5;width:100%;border-radius:14px}',
    '#phx-wn .dt .k{font:11px/1 "Nasalization Rg",Arial,sans-serif;letter-spacing:3px;color:#fd4b03;margin-bottom:10px}',
    '#phx-wn .dt h3{margin:0 0 8px;font-size:26px;line-height:1.2;display:flex;align-items:center;gap:10px;flex-wrap:wrap}',
    '#phx-wn .dt h3 .fl{width:28px;height:20px}',
    '#phx-wn .dt .pz{display:inline-block;margin:6px 0 14px;padding:8px 14px;border-radius:12px;background:rgba(253,75,3,.14);border:1px solid rgba(253,75,3,.5);color:#ffcf8a;font-weight:800;font-size:18px}',
    '#phx-wn .dt .ev{font-weight:700;color:#fff;margin-bottom:4px}',
    '#phx-wn .dt .d{color:#9d938c;font-size:13px;margin-bottom:12px}',
    '#phx-wn .dt p{color:#d6cdc7;line-height:1.6;font-size:15px;margin:0 0 12px}',
    '#phx-wn .dt .bt{display:flex;gap:10px;flex-wrap:wrap;margin-top:8px}',
    '#phx-wn .dt .bt a,#phx-wn .dt .bt button{cursor:pointer;padding:10px 16px;border-radius:22px;border:1px solid #ff7a1a;background:#0b0b0d;color:#fff;font-size:13px;font-weight:700;text-decoration:none}',
    '#phx-wn .dt .bt a{background:linear-gradient(180deg,#ff8b40,#e8420a);border-color:#ffb27a}',
    '@media (max-width:760px){#phx-wn .gr{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}#phx-wn .dt .bx{grid-template-columns:1fr;padding:14px}#phx-wn .dt h3{font-size:21px}}',
    '#phx-wn .md{display:inline-flex;gap:4px;padding:4px;border-radius:24px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);margin:0 0 16px}',
    '#phx-wn .md button{cursor:pointer;padding:9px 18px;border-radius:20px;border:0;background:none;color:#d6cdc7;font-size:14px;font-weight:700}',
    '#phx-wn .md button.on{background:linear-gradient(180deg,#ff8b40,#e8420a);color:#fff}',
    '#phx-wn .rn{color:#9d938c;font-size:13px;margin:-4px 0 14px}',
    '#phx-wn .rt{display:flex;flex-direction:column;gap:6px}',
    '#phx-wn .rr{display:grid;grid-template-columns:44px 52px minmax(0,1fr) 70px 110px;align-items:center;gap:12px;padding:8px 14px 8px 10px;border-radius:14px;background:rgba(255,255,255,.035);border:1px solid rgba(255,255,255,.08);cursor:default}',
    '#phx-wn .rr.ck{cursor:pointer}#phx-wn .rr.ck:hover{border-color:#fd4b03}',
    '#phx-wn .rr .n{font:400 18px/1 "Nasalization Rg",Arial,sans-serif;color:#8d837c;text-align:center}',
    '#phx-wn .rr.g1{background:linear-gradient(90deg,rgba(255,196,70,.2),rgba(255,255,255,.03));border-color:rgba(255,196,70,.6)}#phx-wn .rr.g1 .n{color:#ffcf5a;font-size:22px}',
    '#phx-wn .rr.g2{background:linear-gradient(90deg,rgba(210,220,235,.14),rgba(255,255,255,.03));border-color:rgba(210,220,235,.45)}#phx-wn .rr.g2 .n{color:#dfe6f0;font-size:21px}',
    '#phx-wn .rr.g3{background:linear-gradient(90deg,rgba(220,130,60,.18),rgba(255,255,255,.03));border-color:rgba(220,130,60,.5)}#phx-wn .rr.g3 .n{color:#e7954f;font-size:20px}',
    '#phx-wn .rr .av{width:52px;height:52px;border-radius:50%;background-color:#2a160c;border:1px solid rgba(253,75,3,.4);display:flex;align-items:center;justify-content:center;font-weight:800;color:#ffb347;font-size:18px;background-repeat:no-repeat}',
    '#phx-wn .rr .nm{font-weight:700;font-size:15px;display:flex;gap:7px;align-items:center;min-width:0}#phx-wn .rr .nm span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    '#phx-wn .rr .tg{display:flex;gap:5px;flex-wrap:wrap;align-items:center;margin-top:5px}#phx-wn .rr .tg i{font-style:normal;font-size:10.5px;padding:2px 7px;border-radius:8px;background:rgba(253,75,3,.14);color:#ffb98a}',
    '#phx-wn .rr .w{text-align:center;font-weight:700;color:#e9dfd8}#phx-wn .rr .w small{display:block;color:#8d837c;font-weight:400;font-size:10.5px}',
    '#phx-wn .rr .s{text-align:right;font-weight:800;color:#ffb347;font-size:16px}#phx-wn .rr .s small{display:block;color:#8d837c;font-weight:400;font-size:10.5px}',
    '@media (max-width:760px){#phx-wn .rr{grid-template-columns:30px 42px minmax(0,1fr) 78px;gap:8px;padding:8px}#phx-wn .rr .av{width:42px;height:42px;font-size:15px}#phx-wn .rr .w{display:none}#phx-wn .rr .s{font-size:14px}}',
    '.rb{display:inline-flex;align-items:center;gap:4px;padding:4px 8px;border-radius:7px;font:800 10px/1 Arial,sans-serif;letter-spacing:.09em;text-transform:uppercase;color:#fff;background:var(--c);box-shadow:0 0 14px -2px var(--c);text-shadow:0 1px 2px rgba(0,0,0,.45);white-space:nowrap}',
    '.rb-phoenix{--c:#ff9d1a;background:linear-gradient(90deg,#ffe066,#ff8a00,#ff3d00,#ffe066);background-size:300% 100%;animation:phxRbF 3s linear infinite}@keyframes phxRbF{to{background-position:300% 0}}',
    '.rb-mythic{--c:#ff3b3b}.rb-legend{--c:#ff8a1a}.rb-epic{--c:#b45cff}.rb-rare{--c:#3d9bff}.rb-unc{--c:#2fb760}.rb-com{--c:#7d7d7d}',
    '#phx-wn .cd{position:relative}#phx-wn .cd .rb{position:absolute;top:8px;left:8px;z-index:1}',
    '#phx-wn .cd.t-phoenix{border-color:#ffb02e;box-shadow:0 0 22px -6px #ff9d1a}#phx-wn .cd.t-mythic{border-color:#ff3b3b;box-shadow:0 0 20px -8px #ff3b3b}#phx-wn .cd.t-legend{border-color:#ff8a1a}#phx-wn .cd.t-epic{border-color:#b45cff}#phx-wn .cd.t-rare{border-color:#3d9bff}#phx-wn .cd.t-unc{border-color:#2fb760}',
    '#phx-wn .dt .ty{margin:14px 0 12px;padding:14px 16px;border-radius:14px;background:linear-gradient(135deg,rgba(253,75,3,.16),rgba(255,180,70,.06));border:1px solid rgba(253,75,3,.4);color:#fff;font-size:15px;line-height:1.55}',
    '#phx-wn .dt .ty small{display:block;margin-top:8px;color:#ffb98a;font-size:12px;font-weight:700;letter-spacing:.04em}',
    '#phx-wn .dt .ty b{display:block;font:11px/1 "Nasalization Rg",Arial,sans-serif;letter-spacing:2.5px;color:#fd4b03;margin-bottom:8px}',
    '#phx-wn .lg{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;margin:0 0 16px;padding:12px 14px;border-radius:14px;background:rgba(255,255,255,.035);border:1px solid rgba(255,255,255,.08);font-size:12px;color:#9d938c}',
    '#phx-wn .lg .it{display:inline-flex;align-items:center;gap:6px}',
    '.phx-wnd .rb{margin-top:6px}',
    'html.phx-wn-on{overflow:hidden}',
    /* cabinet: winner of the day */
    '.phx-wnd{margin:14px 0 0;border-radius:16px;overflow:hidden;background:linear-gradient(160deg,#1c0e08,#0c0705);border:1px solid rgba(253,75,3,.35);box-shadow:0 20px 40px -26px rgba(253,75,3,.7);cursor:pointer;color:#fff;font-family:Arial,sans-serif}',
    '.phx-wnd .k{display:flex;align-items:center;gap:8px;padding:12px 14px 10px;font:10px/1 "Nasalization Rg",Arial,sans-serif;letter-spacing:2.5px;color:#fd4b03}',
    '.phx-wnd .k svg{width:16px;height:16px;color:#ffb347}',
    '.phx-wnd .im{aspect-ratio:4/5;width:100%;transition:transform .4s}',
    '.phx-wnd:hover .im{transform:scale(1.03)}',
    '.phx-wnd .tx{padding:10px 14px 14px}',
    '.phx-wnd .nm{font-weight:700;font-size:14px;display:flex;gap:6px;align-items:center}.phx-wnd .fl{width:18px;height:13px;border-radius:2px}',
    '.phx-wnd .pz{color:#ffb347;font-weight:800;font-size:16px;margin-top:4px}',
    '.phx-wnd .ev{color:#9d938c;font-size:11.5px;margin-top:3px}',
    '.phx-wnd .al{display:block;margin-top:10px;color:#ff8a3d;font-size:12px;font-weight:700}',
    '@media (max-width:999px){.phx-wnd{display:none!important}}'
  ].join('\n');
  document.head.appendChild(css);

  var ov = null, cur = 'all';
  var cats = ['all', 'ch', 'gw', 'chat', 'award', 'game'];
  var ICO = { all: '✨', ch: '🏆', gw: '🎁', chat: '💬', award: '👑', game: '🎮' };
  var cardHtml = function (w, i) {
    var pp = CARDP[i]; return '<button type="button" class="cd' + (pp ? ' t-' + pp.t[0] : '') + '" data-i="' + i + '">' + badge(pp) + '<div class="im" style="' + bg(i) + '"></div><div class="tx"><div class="nm">' + flag(w[1]) + '<span>' + esc(w[0]) + '</span></div><div class="pz">' + esc(prize(w)) + '</div><div class="ev">' + esc(evT(w[4])) + (w[5] ? ' · ' + fmtD(w[5]) : '') + '</div></div></button>';
  };
  var mode = 'gal';
  var avatar = function (p) {
    if (p.card < 0) return '<div class="av">' + esc(p.n.replace(/^(Dr\.|Prince|Princess)\s+/, '').charAt(0)) + '</div>';
    var i = p.card, c = i % COLS, r = Math.floor(i / COLS);
    return '<div class="av" style="background-image:url(' + SPR_S + ');background-size:' + (COLS * 100) + '% ' + (ROWS * 125) + '%;background-position:' + (c * 100 / (COLS - 1)).toFixed(4) + '% ' + ((r * 125 + 18) / (ROWS * 125 - 100) * 100).toFixed(4) + '%"></div>';
  };
  var renderRate = function () {
    var t = T(), box = ov.querySelector('.gr');
    var ru = RU(); box.innerHTML = '<div class="rn">' + esc(t.rnote) + '</div><div class="lg">' + TI.map(function (x) { return '<span class="it"><span class="rb rb-' + x[0] + '">◆ ' + esc(ru ? x[1] : x[2]) + '</span>' + (x[4] ? (ru ? 'от $' : 'from $') + x[4].toLocaleString('en-US') : '') + '</span>'; }).join('') + '</div><div class="rt">' + RANK.map(function (p, k) {
      var tags = badge(p) + Object.keys(p.ev).map(function (e) { return '<i>' + esc(t[e]) + '</i>'; }).join('');
      return '<div class="rr' + (k < 3 ? ' g' + (k + 1) : '') + (p.card >= 0 ? ' ck' : '') + '" data-i="' + p.card + '"><div class="n">' + (k + 1) + '</div>' + avatar(p) +
        '<div><div class="nm">' + flag(p.c) + '<span>' + esc(p.n) + '</span></div><div class="tg">' + tags + '</div></div>' +
        '<div class="w">' + p.wins + '<small>' + esc(t.wins) + '</small></div><div class="s">' + (p.sum ? '$' + p.sum.toLocaleString('en-US') : esc(t.none)) + '<small>' + esc(t.total) + '</small></div></div>';
    }).join('') + '</div>';
  };
  var render = function () {
    if (!ov) return; var t = T(), g = ov.querySelector('.gr'), f = ov.querySelector('.ft'), md = ov.querySelector('.md');
    md.innerHTML = '<button type="button" data-m="gal" class="' + (mode === 'gal' ? 'on' : '') + '">' + esc(t.gal) + '</button><button type="button" data-m="rate" class="' + (mode === 'rate' ? 'on' : '') + '">🏆 ' + esc(t.rate) + '</button>';
    f.style.display = mode === 'gal' ? '' : 'none'; g.className = mode === 'gal' ? 'gr' : 'gr rate';
    if (mode === 'rate') { renderRate(); return; }
    f.innerHTML = cats.map(function (c) { var n = W.filter(function (w, i) { return !HIDE[i] && (c === 'all' || EV[w[4]][0] === c); }).length; return n ? '<button type="button" data-c="' + c + '" class="' + (c === cur ? 'on' : '') + '"><span class="ic">' + ICO[c] + '</span><span>' + esc(t[c]) + '</span><b>' + n + '</b></button>' : ''; }).join('');
    var list = W.map(function (w, i) { return [w, i]; }).filter(function (x) { return !HIDE[x[1]] && (cur === 'all' || EV[x[0][4]][0] === cur); }).sort(function (a, b) { return (b[0][5] || '').localeCompare(a[0][5] || ''); });
    g.innerHTML = list.map(function (x) { return cardHtml(x[0], x[1]); }).join('');
  };
  var thx = function (w, i) {
    var cat = EV[w[4]][0], tx = THX[cat]; if (!tx) return '';
    var p = CARDP[i], ru = RU(), nm = p ? (/^(Dr\.|Prince|Princess)\s/.test(p.n) ? p.n : p.n.split(' ')[0]) : (w[8] ? (ru ? 'друзья' : 'friends') : w[0]);
    var extra = p && p.wins > 1 ? (ru ? ' Это уже ' + p.wins + '-я победа — вы на ' + (RANK.indexOf(p) + 1) + '-м месте в рейтинге PHOINEXES!' : ' That is already win #' + p.wins + ' — you are #' + (RANK.indexOf(p) + 1) + ' in the PHOINEXES rating!') : '';
    return '<div class="ty"><b>' + (ru ? 'БЛАГОДАРНОСТЬ' : 'THANK YOU') + '</b>' + esc(tx[ru ? 0 : 1].replace('{n}', nm) + extra) + '<small>— ' + (ru ? 'Команда PHOINEXES' : 'The PHOINEXES Team') + '</small></div>';
  };
  var detail = function (i) {
    var w = W[i], e = EV[w[4]], t = T(), ru = RU();
    var story = (ru ? w[6] : w[7]) || (ru ? e[4] : e[5]) || '', ev = ru ? e[4] : e[5];
    var d = document.createElement('div'); d.className = 'dt';
    d.innerHTML = '<div class="bx"><div class="im" style="' + bg(i, 1) + '"></div><div><div class="k">PHOINEXES · ' + esc(t[e[0]] || '') + '</div><h3>' + flag(w[1]) + '<span>' + esc(w[0]) + '</span></h3><div class="pz">' + esc(prize(w)) + '</div> ' + badge(CARDP[i]) + '<div class="ev">' + esc(evT(w[4])) + '</div><div class="d">' + fmtD(w[5]) + '</div>' +
      (story ? '<p>' + esc(story) + '</p>' : '') + (w[6] && ev && ev !== story ? '<p>' + esc(ev) + '</p>' : '') +
      thx(w, i) + '<div class="bt"><a href="' + CH + '" target="_blank" rel="noopener">' + esc(t.src) + '</a><button type="button" class="bk">' + esc(t.back) + '</button></div></div></div>';
    d.addEventListener('click', function (ev2) { if (ev2.target === d || ev2.target.closest('.bk')) d.remove(); });
    ov.appendChild(d);
  };
  var onKey = function (e) { if (e.key !== 'Escape' || !ov) return; var d = ov.querySelector('.dt'); if (d) d.remove(); else close(); };
  var close = function () {
    if (!ov) return; ov.remove(); ov = null; document.documentElement.classList.remove('phx-wn-on'); document.removeEventListener('keydown', onKey);
    if (location.hash === '#winners') try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
  };
  var open = function (show) {
    if (!ov) {
      var t = T();
      ov = document.createElement('div'); ov.id = 'phx-wn'; ov.setAttribute('translate', 'no');
      ov.innerHTML = '<button type="button" class="x" aria-label="' + esc(t.close) + '">×</button><div class="in"><div class="hd"><div class="ic">' + CAP + '</div><h2>' + esc(t.title) + '</h2></div><div class="sub">' + esc(t.sub) + '</div><div class="md"></div><div class="ft"></div><div class="gr"></div></div>';
      ov.querySelector('.x').addEventListener('click', close);
      ov.addEventListener('click', function (e) {
        var m = e.target.closest('.md button'); if (m) { mode = m.getAttribute('data-m'); render(); return; }
        var b = e.target.closest('.ft button'); if (b) { cur = b.getAttribute('data-c'); render(); return; }
        var rr = e.target.closest('.rr.ck'); if (rr) { detail(+rr.getAttribute('data-i')); return; }
        var c = e.target.closest('.cd'); if (c) detail(+c.getAttribute('data-i'));
      });
      document.body.appendChild(ov); document.documentElement.classList.add('phx-wn-on'); document.addEventListener('keydown', onKey);
      render();
    }
    if (typeof show === 'number') detail(show); else if (show === 'rate') { mode = 'rate'; render(); }
  };
  window.phxWinnersOpen = open;

  /* menu items: site menu after «Zoom» (or «Обучение»), cabinet menu after «Обучение» */
  var cls = function (s) { return String(s || '').split(/\s+/).filter(function (k) { return k && !/active|current|phx-on|is-active|selected|phx-lnl|phx-zhl/.test(k); }).join(' '); };
  var addNav = function () {
    var t = T();
    [].forEach.call(document.querySelectorAll('ul.menuList'), function (ul) {
      if (ul.querySelector(':scope > li > .phx-wnl')) return;
      var ref = ul.querySelector(':scope > li > .phx-zhl') || ul.querySelector(':scope > li > .phx-lnl'); if (!ref) return;
      var mod = ul.querySelector(':scope > li > a[href="/about/"]') || ref;
      var li = document.createElement('li'), a = document.createElement('a');
      a.href = '#winners'; a.className = (cls(mod.className) + ' phx-wnl').trim();
      a.innerHTML = (mod.querySelector('.phx-ni') ? '<i class="phx-ni">' + CAP + '</i>' : '') + '<span>' + esc(t.nav) + '</span>';
      a.addEventListener('click', function (e) { e.preventDefault(); open(); });
      li.appendChild(a); var rl = ref.closest('li'); ul.insertBefore(li, rl.nextSibling);
    });
    [].forEach.call(document.querySelectorAll('ul.cabMenuList'), function (ul) {
      if (ul.querySelector('.phx-wnl')) return;
      var ref = ul.querySelector('.phx-lnl'), rl = ref && ref.closest('li'); if (!rl) return;
      var li = document.createElement('li'), a = document.createElement('a');
      a.href = '#winners'; a.className = 'phx-wnl';
      a.innerHTML = '<span class="cabIcon phx-lnc">' + CAP + '</span> <span>' + esc(t.nav) + '</span>';
      a.addEventListener('click', function (e) { e.preventDefault(); open(); });
      li.appendChild(a); ul.insertBefore(li, rl.nextSibling);
    });
  };

  /* winner of the day: individuals only, a new one each UTC day */
  var DAY = W.map(function (w, i) { return w[8] || HIDE[i] ? -1 : i; }).filter(function (i) { return i >= 0; });
  var addDay = function () {
    if (window.innerWidth < 1000) return;
    if (!document.querySelector('.cabWrapper, .cabMenuContainer')) return;
    var pdf = document.querySelector('.phx-pdfc.vt') || document.querySelector('.cabWrapper .phx-pdfc'), ex = document.querySelector('.phx-wnd');
    if (!pdf) return;
    /* keep the card right under the PDF block (the cabinet moves that block into the right column) */
    if (ex) { if (ex.previousElementSibling !== pdf) pdf.parentNode.insertBefore(ex, pdf.nextSibling); return; }
    var i = DAY[Math.floor(Date.now() / 864e5) % DAY.length], w = W[i], t = T();
    var d = document.createElement('div'); d.className = 'phx-wnd'; d.setAttribute('translate', 'no');
    d.innerHTML = '<div class="k">' + CAP + '<span>' + esc(t.day) + '</span></div><div class="im" style="' + bg(i) + '"></div><div class="tx"><div class="nm">' + flag(w[1]) + '<span>' + esc(w[0]) + '</span></div><div class="pz">' + esc(prize(w)) + '</div>' + badge(CARDP[i]) + '<div class="ev">' + esc(evT(w[4])) + '</div><span class="al">' + esc(t.allw) + '</span></div>';
    d.addEventListener('click', function (e) { if (e.target.closest('.al')) open(); else open(i); });
    pdf.parentNode.insertBefore(d, pdf.nextSibling);
  };

  var tick = function () { try { addNav(); addDay(); } catch (e) {} };
  tick(); setTimeout(tick, 1500); setTimeout(tick, 4000);
  var dt = 0; new MutationObserver(function () { clearTimeout(dt); dt = setTimeout(tick, 400); }).observe(document.body, { childList: true, subtree: true });
  if (location.hash === '#winners') setTimeout(function () { open(); }, 600);
  window.addEventListener('hashchange', function () { if (location.hash === '#winners') open(); });
})();
