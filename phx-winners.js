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
    /* 15.12.2026: new results from t.me/phoinexesofficial (posts 606, 627) */
    /* 02.01.2027: Farewell 2026 Giveaway — Zoom 30.12.2026 */
    fw26: ['gw', '2026-12-30', 'Farewell 2026 Giveaway', 'Farewell 2026 Giveaway',
      'Большой новогодний розыгрыш на встрече «Farewell 2026 with PHOINEXES» в Zoom: 20 победителей со всего мира получили бонусы от $500 до $5,000 — всего $19,000. Спасибо, что вы с PHOINEXES!',
      'The big giveaway at the «Farewell 2026 with PHOINEXES» Zoom meeting: 20 winners from around the world received bonuses from $500 to $5,000 — $19,000 in total. Thank you for being part of PHOINEXES!'],
    lc3: ['ch', '2026-12-15', 'Leadership Challenge · декабрь', 'Leadership Challenge · December',
      'Итоги Leadership Challenge (декабрь 2026): 25 лидеров со всего мира получили бонусы почти на $150,000. Лидерство, командная работа и преданность делу дают реальный результат.',
      'Leadership Challenge results (December 2026): 25 leaders from around the world won bonuses totalling almost $150,000. Leadership, teamwork and dedication bring real results.'],
    chatw: ['chat', '2026-12-14', 'Топ недели в чате', 'Top of the week in chat',
      'Самые активные участники чата за неделю получают по +2 билета на следующий розыгрыш.',
      'The most active chat members of the week get +2 tickets each for the next draw.'],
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
    ch1: ['ch', '2026-12-06', 'PHOINEXES Challenge · бонус от роста оборота', 'PHOINEXES Challenge · bonus on turnover growth',
      '43 лидера из 15 стран увеличили оборот своей структуры и получили бонусы от прироста. Всего выплачено больше $83,000 бонусов.',
      '43 leaders from 15 countries grew their structure’s turnover and earned bonuses on the growth — more than $83,000 in bonuses in total.'],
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
    ['Artur Broudy', 'ae', '$4,800', '$4,800', 'ch1', '2026-12-07'],
    /* 08.12.2026: separate company award — own picture (not in the sprites), not counted in the overall rating */
    ['UNSTOPPABLE', 'ng', 'Новый ранг · $250,000 оборота', 'New rank · $250,000 turnover', 'award', '2026-12-08',
      'Новый ранг и оборот структуры $250,000 — пример для партнёров Нигерии и всей Африки.',
      'A new rank and a $250,000 structure turnover — an example for partners in Nigeria and across Africa.', 0],
    /* 09.12.2026: poster sent by the operator (was a flag avatar in the rating) */
    ['Elizabet Vetkova', 'cz', '$3,000', '$3,000', 'lc2', '2026-11-17'],
    /* 09.12.2026: posters sent by the operator for partners who had only a flag avatar */
    ['Wutiruk aruck', 'th', '$50', '$50', 'gw2', '2026-09-06'],
    ['Dung Nguyen', 'vn', '$50', '$50', 'gw2', '2026-09-06'],
    ['Bator Zandynov', 'ru', '$50', '$50', 'gw2', '2026-09-06'],
    ['Willie Lee Sanchez Davis Jr', 'ph', '$3,000', '$3,000', 'ch1', '2026-12-07'],
    ['Tom', 'th', '$3,000', '$3,000', 'ch1', '2026-12-07'],
    ['Natty', 'th', '$3,000', '$3,000', 'ch1', '2026-12-07'],
    ['Fux René', 'ch', '$3,000', '$3,000', 'ch1', '2026-12-07'],
    ['Rus03', 'ru', '$2,000', '$2,000', 'ch1', '2026-12-07'],
    ['FAVVY', 'ng', '$2,450', '$2,450', 'lc2', '2026-11-17'],
    ['Nneoma Ezeiseh', 'ng', '$1,254', '$1,254', 'lc2', '2026-11-17'],
    ['Natty (Wow888)', 'th', '$1,250', '$1,250', 'lc2', '2026-11-17'],
    ['Ken-Ediale Lizzie', 'ng', '$1,250', '$1,250', 'lc2', '2026-11-17'],
    ['Keliks', 'ng', '$1,250', '$1,250', 'lc2', '2026-11-17'],
    ['Asagba', 'ng', '$1,250', '$1,250', 'lc2', '2026-11-17'],
    ['Oksana Koroleva', 'lt', '$800', '$800', 'lc2', '2026-11-17'],
    ['Henrique Machado', 'ae', '$1,100', '$1,100', 'ch1', '2026-12-07'],
    /* 10.12.2026: posters from the operator's «КОНКУРС» folder — partners who had no card yet */
    ['Nneoma Gold', 'ng', 'Новый ранг · $250,000 оборота', 'New rank · $250,000 turnover', 'award', '2026-12-08'],
    ['Symrak', 'ru', '$500', '$500', 'ch1', '2026-12-07'],
    ['Kirill Golovkov', 'ru', '$500', '$500', 'ch1', '2026-12-07'],
    ['Dr. Wisdom Seshie', 'us', '$20,000', '$20,000', 'ch1', '2026-12-07'],
    ['Maks888', 'ru', '$1,300', '$1,300', 'ch1', '2026-12-07'],
    ['Carol Mooke Scholz', 'ke', '$450', '$450', 'ch1', '2026-12-07'],
    ['Tatyana Garmaeva', 'ru', '$250', '$250', 'ch1', '2026-12-07'],
    ['Kim Johnson', 'al', '$3,400', '$3,400', 'lc2', '2026-11-17'],
    ['Onanong Boontha', 'th', '$250', '$250', 'ch1', '2026-12-07'],
    ['Mitanya6', 'ru', '$500', '$500', 'ch1', '2026-12-07'],
    ['Andrea Fuchs', 'de', '$155', '$155', 'ch1', '2026-12-07'],
    ['Prince Malachy Chigozie Ezeiseh', 'ng', '$1,450', '$1,450', 'lc2', '2026-11-17'],
    ['Nghi Nguyen', 'vn', '$250', '$250', 'ch1', '2026-12-07'],
    ['Mario Brücher', 'de', '$1,000', '$1,000', 'ch1', '2026-12-07'],
    ['Cindyjj', 'es', '$1,000', '$1,000', 'ch1', '2026-12-07'],
    ['Willie L. Davis Sr', 'ph', '$3,200', '$3,200', 'ch1', '2026-12-07'],
    ['Florence Waruguru Kariithi', 'ke', '$100', '$100', 'ch1', '2026-12-07'],
    ['Richart Nguyen', 'vn', '$150', '$150', 'ch1', '2026-12-07'],
    ['Eastwood E. Yeboah', 'gh', '$350', '$350', 'ch1', '2026-12-07'],
    ['Nguyễn Ánh Ngọc', 'vn', '$300', '$300', 'ch1', '2026-12-07'],
    ['Pastor Jonathan Amoh', 'gh', '$550', '$550', 'ch1', '2026-12-07'],
    ['Bair8583', 'ru', '$1,900', '$1,900', 'ch1', '2026-12-07'],
    ['Izobilie6', 'ru', '$200', '$200', 'ch1', '2026-12-07'],
    ['Nelya Budaeva', 'ru', '$100', '$100', 'ch1', '2026-12-07'],
    ['Tsyren-Dulma Dondokova', 'ru', '$100', '$100', 'ch1', '2026-12-07'],
    ['James Mutea', 'ke', '$100', '$100', 'ch1', '2026-12-07'],
    ['Kim Johnson', 'al', '$4,350', '$4,350', 'ch1', '2026-12-07'],
    ['Sanni Olawale Idris', 'ng', '$600', '$600', 'ch1', '2026-12-07'],
    ['Gbugu Ngozi Hope', 'ng', '$250', '$250', 'ch1', '2026-12-07'],
    ['Thanitsak Tassanaudomsit', 'th', '$300', '$300', 'ch1', '2026-12-07'],
    ['Mario', 'th', '$22,000', '$22,000', 'ch1', '2026-12-07'],
    ['Yana Echik', 'ru', '$1,000', '$1,000', 'ch1', '2026-12-07'],
    ['Bayar Garmaev', 'ru', '$700', '$700', 'ch1', '2026-12-07'],
    ['Anthony von Lichtenstein', 'de', '$3,000', '$3,000', 'ch1', '2026-12-07'],
    ['Govind Kumar Sahu', 'in', '$500', '$500', 'ch1', '2026-12-07'],
    ['Alexandra Zoltueva', 'ru', '$550', '$550', 'ch1', '2026-12-07'],
    ['Meik Link', 'de', '$550', '$550', 'ch1', '2026-12-07'],
    ['Anzana Lubsanova', 'ru', '$400', '$400', 'ch1', '2026-12-07'],
    ['Prince Malachy Chigozie Ezeiseh', 'ng', '$3,600', '$3,600', 'ch1', '2026-12-07'],
    ['NneomaGold', 'ng', '$3,200', '$3,200', 'ch1', '2026-12-07'],
    ['Eric Sibley', 'us', '$3,000', '$3,000', 'ch1', '2026-12-07'],
    ['Nadezhda Bomboeva', 'ru', '$100', '$100', 'ch1', '2026-12-07'],
    ['Martin Hecht', 'de', '$200', '$200', 'ch1', '2026-12-07'],
    ['Detlef Busch', 'de', '$2,750', '$2,750', 'ch1', '2026-12-07'],
    ['Rachen Intapanya', 'th', '$250', '$250', 'ch1', '2026-12-07'],
    ['Nabeel Mumtaz Khan', 'th', '$1,000', '$1,000', 'ch1', '2026-12-07'],
    ['UNSTOPPABLE', 'ng', '$3,200', '$3,200', 'ch1', '2026-12-07'],
    ['Wasim Ahmed', '', 'Рост оборота $7,311', 'Turnover growth $7,311', 'ch1', '2026-12-07'],
    ['Saqib Akhter', '', 'Рост оборота $7,204', 'Turnover growth $7,204', 'ch1', '2026-12-07'],
    ['Phoinexstar', '', 'Рост оборота $3,583', 'Turnover growth $3,583', 'ch1', '2026-12-07'],
    ['Myphoinex', '', 'Рост оборота $3,653', 'Turnover growth $3,653', 'ch1', '2026-12-07'],
    ['Raja', '', 'Рост оборота $7,204', 'Turnover growth $7,204', 'ch1', '2026-12-07'],
    ['Jilani', '', 'Рост оборота $3,653', 'Turnover growth $3,653', 'ch1', '2026-12-07'],
    ['Princess Sarah', 'ke', '$650', '$650', 'ch1', '2026-12-07'],
    ['Walter Sainitzer', 'at', '$500', '$500', 'ch1', '2026-12-07'],
    ['Mungen', 'ru', '$150', '$150', 'ch1', '2026-12-07'],
    ['Olga Zandynova', 'ru', '$1,000', '$1,000', 'ch1', '2026-12-07'],
    ['Anele Favour', 'ng', '$805', '$805', 'lc1', '2026-11-10'],
    ['Ken-Ediale Katriel', 'ng', '$805', '$805', 'lc1', '2026-11-10'],
    ['Ken-Ediale Lizzie', 'ng', '$1,310', '$1,310', 'lc1', '2026-11-10'],
    ['Violetta Chekhova', 'pl', '$75,000', '$75,000', 'lc1', '2026-11-10'],
    ['NYNGO', 'us', '$325', '$325', 'lc1', '2026-11-10'],
    ['Ruslan Vakhovsky', 'ru', '$700', '$700', 'lc1', '2026-11-10'],
    ['Tom the Furry Hat Guy', 'ph', '$2,200', '$2,200', 'lc1', '2026-11-10'],
    ['Tariq Anwar', 'in', '$353', '$353', 'lc1', '2026-11-10'],
    ['Ezeiseh Goodness’s Nneoma', 'ng', '$950', '$950', 'lc1', '2026-11-10'],
    ['Prince Malachy Chigozie Ezeiseh', 'ng', '$1,366', '$1,366', 'lc1', '2026-11-10'],
    ['Govind Kumar Sahu', 'in', '$590', '$590', 'lc1', '2026-11-10'],
    ['Bernadette Teuschl', 'at', '$1,096', '$1,096', 'lc1', '2026-11-10'],
    ['Walter Sainitzer', 'at', '$554', '$554', 'lc1', '2026-11-10'],
    ['Eric Sibley', 'us', '$5,170', '$5,170', 'lc1', '2026-11-10'],
    ['Mario Bruecher', 'es', '$513', '$513', 'lc1', '2026-11-10'],
    ['Eastwood E. Yeboah', 'gh', '$1,951', '$1,951', 'lc1', '2026-11-10'],
    ['Willie Davis', 'ph', '$5,170', '$5,170', 'lc1', '2026-11-10'],
    ['Wasim Ahmed', 'bh', '$454', '$454', 'lc1', '2026-11-10'],
    ['Bair Garmaev', 'ru', '$743', '$743', 'lc1', '2026-11-10'],
    ['Natchaya Wongwai', 'th', '$374', '$374', 'lc1', '2026-11-10'],
    /* 10.12.2026: Theresa Wonderfullymade — new rank, $250,000 structure turnover (company award) */
    ['Theresa Wonderfullymade', 'us', 'Новый ранг · $250,000 оборота', 'New rank · $250,000 turnover', 'award', '2026-12-10'],
    /* 15.12.2026 */
    ['Angelica Marchenko', 'gb', '$60,000', '$60,000', 'lc3', '2026-12-15'],
    ['Kim Johnson', 'al', '$9,700', '$9,700', 'lc3', '2026-12-15'],
    ['PavlovProfitGold', '', '$7,000', '$7,000', 'lc3', '2026-12-15'],
    ['Cindyjj', 'es', '$1,250', '$1,250', 'lc3', '2026-12-15'],
    ['Mario Brücher', 'de', '$1,200', '$1,200', 'lc3', '2026-12-15'],
    ['Henrique Machado · Violetta Chekhova · Angelica Marchenko', '', 'по +2 билета на розыгрыш', '+2 draw tickets each', 'chatw', '2026-12-14',
      'Самые активные за неделю: Henrique Machado — 118 XP, Violetta Chekhova — 83 XP, Angelica Marchenko — 53 XP.',
      'Most active of the week: Henrique Machado — 118 XP, Violetta Chekhova — 83 XP, Angelica Marchenko — 53 XP.', 1],
    ['Monu Kumar', 'in', '$1,000', '$1,000', 'fw26', '2026-12-30'],
    ['Sununtha', 'th', '$1,000', '$1,000', 'fw26', '2026-12-30'],
    ['Number', 'th', '$500', '$500', 'fw26', '2026-12-30'],
    ['Anna Teichrib', 'ch', '$500', '$500', 'fw26', '2026-12-30'],
    ['Andreas Teichrib', 'ch', '$500', '$500', 'fw26', '2026-12-30'],
    ['Andreas Dippel', 'de', '$500', '$500', 'fw26', '2026-12-30'],
    ['Michael Vierling', 'de', '$500', '$500', 'fw26', '2026-12-30'],
    ['Andrea Fuchs', 'de', '$1,000', '$1,000', 'fw26', '2026-12-30'],
    ['Nadezhda Menshikova', 'ru', '$500', '$500', 'fw26', '2026-12-30'],
    ['ANGEL', 'ng', '$500', '$500', 'fw26', '2026-12-30'],
    ['ADARALP', 'ng', '$500', '$500', 'fw26', '2026-12-30'],
    ['BESTMAN', 'ng', '$500', '$500', 'fw26', '2026-12-30'],
    ['Willie Lee S Davis Jr', 'ph', '$5,000', '$5,000', 'fw26', '2026-12-30'],
    ['Lori Petrosino', 'us', '$500', '$500', 'fw26', '2026-12-30'],
    ['Scott Bolinder', 'us', '$500', '$500', 'fw26', '2026-12-30'],
    ['Andrij', 'us', '$1,000', '$1,000', 'fw26', '2027-01-01'],
    ['Beven Caravalho', 'ch', '$1,000', '$1,000', 'fw26', '2027-01-01'],
    ['Purity Gathoni Muthoga', 'ke', '$1,000', '$1,000', 'fw26', '2027-01-01'],
    ['Sandra Jenner-Oseghe', 'at', '$500', '$500', 'fw26', '2027-01-01'],
    ['Roman Ledl', 'at', '$2,000', '$2,000', 'fw26', '2027-01-01']
  ];
  /* cards with their own picture instead of a sprite cell */
  var IMG = {}; IMG[42] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-unstoppable.webp'; IMG[43] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-vetkova.webp';
  /* rating avatar crop for each own picture (zoom + face position) */
  var AVP = { 43: 'background-size:220% auto;background-position:0% 24%' };
  IMG[44] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-wutir.webp'; AVP[44] = 'background-size:147% auto;background-position:90.5% 15.8%';
  IMG[45] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-dung.webp'; AVP[45] = 'background-size:188% auto;background-position:52.1% 6.9%';
  IMG[46] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-bator.webp'; AVP[46] = 'background-size:134% auto;background-position:57.9% 9.4%';
  IMG[47] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-williejr.webp'; AVP[47] = 'background-size:346% auto;background-position:41.6% 8.4%';
  IMG[48] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-tom.webp'; AVP[48] = 'background-size:320% auto;background-position:50.0% 28.7%';
  IMG[49] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-natty.webp'; AVP[49] = 'background-size:346% auto;background-position:50.0% 9.0%';
  IMG[50] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-fux.webp'; AVP[50] = 'background-size:346% auto;background-position:59.1% 5.2%';
  IMG[51] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-rus03.webp'; AVP[51] = 'background-size:320% auto;background-position:41.3% 6.0%';
  IMG[52] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-favvy.webp'; AVP[52] = 'background-size:277% auto;background-position:4.6% 16.3%';
  IMG[53] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-nneoma.webp'; AVP[53] = 'background-size:277% auto;background-position:7.8% 17.7%';
  IMG[54] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-wow.webp'; AVP[54] = 'background-size:277% auto;background-position:10.9% 14.9%';
  IMG[55] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-lizzie.webp'; AVP[55] = 'background-size:277% auto;background-position:9.3% 14.9%';
  IMG[56] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-keliks.webp'; AVP[56] = 'background-size:277% auto;background-position:7.8% 13.5%';
  IMG[57] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-asagba.webp'; AVP[57] = 'background-size:277% auto;background-position:6.2% 19.1%';
  IMG[58] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-oksana.webp'; AVP[58] = 'background-size:277% auto;background-position:7.8% 14.9%';
  IMG[59] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-henrique.webp'; AVP[59] = 'background-size:300% auto;background-position:56% 5%';
  IMG[60] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-nneomag-award.webp'; AVP[60] = 'background-size:250% auto;background-position:36.7% 39.7%';
  IMG[61] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-symrak-ch1.webp'; AVP[61] = 'background-size:300% auto;background-position:50.0% 19.4%';
  IMG[62] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-golovkov-ch1.webp'; AVP[62] = 'background-size:300% auto;background-position:50.0% 9.1%';
  IMG[63] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-wisdom-ch1.webp'; AVP[63] = 'background-size:300% auto;background-position:38.0% 9.1%';
  IMG[64] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-maks888-ch1.webp'; AVP[64] = 'background-size:300% auto;background-position:68.0% 11.8%';
  IMG[65] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-scholz-ch1.webp'; AVP[65] = 'background-size:300% auto;background-position:50.0% 23.4%';
  IMG[66] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-tgarm-ch1.webp'; AVP[66] = 'background-size:300% auto;background-position:50.0% 20.0%';
  IMG[67] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-kim-lc2.webp'; AVP[67] = 'background-size:277% auto;background-position:8% 15%';
  IMG[68] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-boontha-ch1.webp'; AVP[68] = 'background-size:300% auto;background-position:42.5% 9.1%';
  IMG[69] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-mitanya-ch1.webp'; AVP[69] = 'background-size:300% auto;background-position:50.0% 9.1%';
  IMG[70] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-fuchs-ch1.webp'; AVP[70] = 'background-size:300% auto;background-position:50.0% 22.7%';
  IMG[71] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-malachy-lc2.webp'; AVP[71] = 'background-size:277% auto;background-position:8% 15%';
  IMG[72] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-nghi-ch1.webp'; AVP[72] = 'background-size:300% auto;background-position:42.5% 10.1%';
  IMG[73] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-bruech-ch1.webp'; AVP[73] = 'background-size:300% auto;background-position:50.0% 26.0%';
  IMG[74] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-cindyjj-ch1.webp'; AVP[74] = 'background-size:300% auto;background-position:50.0% 16.7%';
  IMG[75] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-willie-ch1.webp'; AVP[75] = 'background-size:300% auto;background-position:50.0% 15.9%';
  IMG[76] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-florence-ch1.webp'; AVP[76] = 'background-size:300% auto;background-position:50.0% 23.4%';
  IMG[77] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-richart-ch1.webp'; AVP[77] = 'background-size:300% auto;background-position:50.0% 11.4%';
  IMG[78] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-yeboah-ch1.webp'; AVP[78] = 'background-size:300% auto;background-position:50.0% 14.1%';
  IMG[79] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-ngoc-ch1.webp'; AVP[79] = 'background-size:300% auto;background-position:50.0% 23.4%';
  IMG[80] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-amoh-ch1.webp'; AVP[80] = 'background-size:300% auto;background-position:50.0% 19.4%';
  IMG[81] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-bair8583-ch1.webp'; AVP[81] = 'background-size:300% auto;background-position:50.0% 15.4%';
  IMG[82] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-izob-ch1.webp'; AVP[82] = 'background-size:300% auto;background-position:50.0% 12.7%';
  IMG[83] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-budaeva-ch1.webp'; AVP[83] = 'background-size:300% auto;background-position:50.0% 22.7%';
  IMG[84] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-dondok-ch1.webp'; AVP[84] = 'background-size:300% auto;background-position:27.5% 9.1%';
  IMG[85] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-mutea-ch1.webp'; AVP[85] = 'background-size:300% auto;background-position:50.0% 19.4%';
  IMG[86] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-kim-ch1.webp'; AVP[86] = 'background-size:300% auto;background-position:50.0% 9.1%';
  IMG[87] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-olawale-ch1.webp'; AVP[87] = 'background-size:300% auto;background-position:35.0% 10.1%';
  IMG[88] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-gbugu-ch1.webp'; AVP[88] = 'background-size:300% auto;background-position:50.0% 20.7%';
  IMG[89] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-thanit-ch1.webp'; AVP[89] = 'background-size:300% auto;background-position:50.0% 23.4%';
  IMG[90] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-mario-ch1.webp'; AVP[90] = 'background-size:300% auto;background-position:50.0% 9.1%';
  IMG[91] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-echik-ch1.webp'; AVP[91] = 'background-size:300% auto;background-position:42.5% 18.6%';
  IMG[92] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-bayar-ch1.webp'; AVP[92] = 'background-size:300% auto;background-position:50.0% 22.7%';
  IMG[93] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-anth-ch1.webp'; AVP[93] = 'background-size:300% auto;background-position:50.0% 10.5%';
  IMG[94] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-govind-ch1.webp'; AVP[94] = 'background-size:300% auto;background-position:50.0% 11.4%';
  IMG[95] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-zolt-ch1.webp'; AVP[95] = 'background-size:300% auto;background-position:35.0% 9.1%';
  IMG[96] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-meik-ch1.webp'; AVP[96] = 'background-size:300% auto;background-position:50.0% 10.5%';
  IMG[97] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-lubs-ch1.webp'; AVP[97] = 'background-size:300% auto;background-position:35.0% 9.1%';
  IMG[98] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-malachy-ch1.webp'; AVP[98] = 'background-size:300% auto;background-position:42.5% 10.5%';
  IMG[99] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-nneoma-ch1.webp'; AVP[99] = 'background-size:300% auto;background-position:42.5% 21.4%';
  IMG[100] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-sibley-ch1.webp'; AVP[100] = 'background-size:300% auto;background-position:27.5% 11.8%';
  IMG[101] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-bomb-ch1.webp'; AVP[101] = 'background-size:300% auto;background-position:50.0% 11.8%';
  IMG[102] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-hecht-ch1.webp'; AVP[102] = 'background-size:300% auto;background-position:42.5% 11.8%';
  IMG[103] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-busch-ch1.webp'; AVP[103] = 'background-size:300% auto;background-position:50.0% 22.7%';
  IMG[104] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-intap-ch1.webp'; AVP[104] = 'background-size:300% auto;background-position:50.0% 11.8%';
  IMG[105] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-nabeel-ch1.webp'; AVP[105] = 'background-size:300% auto;background-position:35.0% 11.8%';
  IMG[106] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-unstop-ch1.webp'; AVP[106] = 'background-size:300% auto;background-position:35.0% 11.8%';
  IMG[107] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-wasim-ch1.webp'; AVP[107] = 'background-size:300% auto;background-position:50.0% 11.8%';
  IMG[108] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-saqib-ch1.webp'; AVP[108] = 'background-size:300% auto;background-position:50.0% 26.8%';
  IMG[109] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-pstar-ch1.webp'; AVP[109] = 'background-size:300% auto;background-position:35.0% 11.8%';
  IMG[110] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-myph-ch1.webp'; AVP[110] = 'background-size:300% auto;background-position:50.0% 26.8%';
  IMG[111] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-raja-ch1.webp'; AVP[111] = 'background-size:300% auto;background-position:42.5% 11.8%';
  IMG[112] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-jilani-ch1.webp'; AVP[112] = 'background-size:300% auto;background-position:35.0% 11.8%';
  IMG[113] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-sarah-ch1.webp'; AVP[113] = 'background-size:300% auto;background-position:42.5% 14.5%';
  IMG[114] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-sain-ch1.webp'; AVP[114] = 'background-size:300% auto;background-position:50.0% 22.7%';
  IMG[115] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-mungen-ch1.webp'; AVP[115] = 'background-size:300% auto;background-position:50.0% 23.4%';
  IMG[116] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-olga-ch1.webp'; AVP[116] = 'background-size:300% auto;background-position:50.0% 14.5%';
  IMG[117] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-anele-lc1.webp'; AVP[117] = 'background-size:300% auto;background-position:50.0% 27.5%';
  IMG[118] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-katriel-lc1.webp'; AVP[118] = 'background-size:300% auto;background-position:50.0% 27.5%';
  IMG[119] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-lizzie-lc1.webp'; AVP[119] = 'background-size:300% auto;background-position:50.0% 27.5%';
  IMG[120] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-violetta-lc1.webp'; AVP[120] = 'background-size:300% auto;background-position:50.0% 27.5%';
  IMG[121] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-nyngo-lc1.webp'; AVP[121] = 'background-size:300% auto;background-position:50.0% 27.5%';
  IMG[122] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-ruslan-lc1.webp'; AVP[122] = 'background-size:300% auto;background-position:50.0% 27.5%';
  IMG[123] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-tom-lc1.webp'; AVP[123] = 'background-size:300% auto;background-position:50.0% 27.5%';
  IMG[124] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-tariq-lc1.webp'; AVP[124] = 'background-size:300% auto;background-position:50.0% 27.5%';
  IMG[125] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-nneoma-lc1.webp'; AVP[125] = 'background-size:300% auto;background-position:50.0% 27.5%';
  IMG[126] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-malachy-lc1.webp'; AVP[126] = 'background-size:300% auto;background-position:50.0% 27.5%';
  IMG[127] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-govind-lc1.webp'; AVP[127] = 'background-size:300% auto;background-position:50.0% 27.5%';
  IMG[128] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-teus-lc1.webp'; AVP[128] = 'background-size:300% auto;background-position:50.0% 27.5%';
  IMG[129] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-sain-lc1.webp'; AVP[129] = 'background-size:300% auto;background-position:50.0% 27.5%';
  IMG[130] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-sibley-lc1.webp'; AVP[130] = 'background-size:300% auto;background-position:50.0% 27.5%';
  IMG[131] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-bruech-lc1.webp'; AVP[131] = 'background-size:300% auto;background-position:50.0% 27.5%';
  IMG[132] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-yeboah-lc1.webp'; AVP[132] = 'background-size:300% auto;background-position:50.0% 27.5%';
  IMG[133] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-willie-lc1.webp'; AVP[133] = 'background-size:300% auto;background-position:50.0% 27.5%';
  IMG[134] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-wasim-lc1.webp'; AVP[134] = 'background-size:300% auto;background-position:50.0% 27.5%';
  IMG[135] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-bairg-lc1.webp'; AVP[135] = 'background-size:300% auto;background-position:50.0% 27.5%';
  IMG[136] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-natchaya-lc1.webp'; AVP[136] = 'background-size:300% auto;background-position:50.0% 27.5%';
  IMG[137] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-theresaw-award.webp'; AVP[137] = 'background-size:300% auto;background-position:46.0% 25.0%';
  /* 15.12.2026: Leadership Challenge · December */
  IMG[138] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-angelica-lc3.webp'; AVP[138] = 'background-size:220% auto;background-position:44.5% 9%';
  IMG[139] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-kimjohnson-lc3.webp'; AVP[139] = 'background-size:220% auto;background-position:53.7% 6%';
  IMG[140] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-pavlov-lc3.webp'; AVP[140] = 'background-size:300% auto;background-position:51.5% 5%';
  IMG[141] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-cindyjj-lc3.webp'; AVP[141] = 'background-size:220% auto;background-position:44.5% 20%';
  IMG[142] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-bruecher-lc3.webp'; AVP[142] = 'background-size:240% auto;background-position:70.6% 8%';
  /* 02.01.2027: Farewell 2026 Giveaway */
  IMG[144] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-monukumar-fw26.webp'; AVP[144] = 'background-size:220% auto;background-position:50% 14%';
  IMG[145] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-sununtha-fw26.webp'; AVP[145] = 'background-size:220% auto;background-position:50% 14%';
  IMG[146] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-number-fw26.webp'; AVP[146] = 'background-size:220% auto;background-position:50% 14%';
  IMG[147] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-annateichrib-fw26.webp'; AVP[147] = 'background-size:220% auto;background-position:50% 14%';
  IMG[148] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-andreasteichrib-fw26.webp'; AVP[148] = 'background-size:220% auto;background-position:50% 14%';
  IMG[149] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-andreasdippel-fw26.webp'; AVP[149] = 'background-size:220% auto;background-position:50% 14%';
  IMG[150] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-michaelvierling-fw26.webp'; AVP[150] = 'background-size:220% auto;background-position:50% 14%';
  IMG[151] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-andreafuchs-fw26.webp'; AVP[151] = 'background-size:220% auto;background-position:50% 14%';
  IMG[152] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-menshikova-fw26.webp'; AVP[152] = 'background-size:220% auto;background-position:50% 14%';
  IMG[153] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-angel-fw26.webp'; AVP[153] = 'background-size:220% auto;background-position:50% 14%';
  IMG[154] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-adaralp-fw26.webp'; AVP[154] = 'background-size:220% auto;background-position:50% 14%';
  IMG[155] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-bestman-fw26.webp'; AVP[155] = 'background-size:220% auto;background-position:50% 14%';
  IMG[156] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-williedavis-fw26.webp'; AVP[156] = 'background-size:220% auto;background-position:50% 14%';
  IMG[157] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-loripetrosino-fw26.webp'; AVP[157] = 'background-size:220% auto;background-position:50% 14%';
  IMG[158] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-scottbolinder-fw26.webp'; AVP[158] = 'background-size:220% auto;background-position:50% 14%';
  IMG[159] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-andrij-fw26.webp'; AVP[159] = 'background-size:220% auto;background-position:50% 14%';
  IMG[160] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-bevencaravalho-fw26.webp'; AVP[160] = 'background-size:220% auto;background-position:50% 14%';
  IMG[161] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-puritymuthoga-fw26.webp'; AVP[161] = 'background-size:220% auto;background-position:50% 14%';
  IMG[162] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-sandrajenner-fw26.webp'; AVP[162] = 'background-size:220% auto;background-position:50% 14%';
  IMG[163] = 'https://vpozhar556-star.github.io/phoinexes-widget/win-romanledl-fw26.webp'; AVP[163] = 'background-size:220% auto;background-position:50% 14%';

  /* cards hidden on request (sprite slot kept so the other images stay in place): 0 = July giveaway poster */
  var HIDE = { 0: 1, 120: 1, 107: 1, 108: 1, 109: 1, 110: 1, 111: 1, 112: 1 }; /* 10.12.2026: turnover-growth posters (no bonus) hidden at the operator's request */ /* 10.12.2026: Violetta Chekhova removed at the operator's request */

  /* overall rating: every published result [person key, name, country, amount $, event, card] — posters + lists from the channel */
  var R = [
    ['mughees','Mughees Ahmed','in',350,'lc1',6],['mario','Mario','th',7104,'lc1',7],['pozhar','Victor Pozhar','ae',3500,'lc1',8],['vmarch','Vyacheslav Marchenko','ru',1750,'lc1',9],
    ['angel','Angelica Marchenko','gb',700,'lc1',10],['broudy','Artur Broudy','ae',6670,'lc1',11],['olga','Olga Zandanova','ru',381,'lc1',12],['ngoc','Nguyễn Ánh Ngọc','vn',250,'lc1',13],['kim','Kim Johnson','al',5784,'lc1',14],
    ['mario','Mario','th',6500,'lc2',17],['bruech','Mario Bruecher','es',371,'lc2',20],['ngoc','Nguyễn Ánh Ngọc','vn',335,'lc2',19],['sonja','Sonja Brücher','es',320,'lc2',16],['govind','Govind Kumar Sahu','in',270,'lc2',18],['anth','Anthony von Lichtenstein','de',500,'lc2',21],
    ['sibley','Eric Sibley','us',10000,'lc2',24],['willie','Willie L. Davis Sr','ph',10000,'lc2',25],['pozhar','Victor Pozhar','ae',4000,'lc2',26],['kim','Kim Johnson','al',3400,'lc2',67],['vetk','Elizabet Vetkova','cz',3000,'lc2',43],
    ['favvy','FAVVY','ng',2450,'lc2',52],['broudy','Artur Broudy','ae',2300,'lc2',23],['malachy','Prince Malachy Chigozie Ezeiseh','ng',1450,'lc2',71],['nneoma','Nneoma Ezeiseh','ng',1254,'lc2',53],['natty','Natty','th',1250,'lc2',54],
    ['lizzie','Ken-Ediale Lizzie','ng',1250,'lc2',55],['keliks','Keliks','ng',1250,'lc2',56],['asagba','Asagba','ng',1250,'lc2',57],['oksana','Oksana Koroleva','lt',800,'lc2',58],['henr','Henrique Machado','ae',1100,'ch1',59],['vmarch','Vyacheslav Marchenko','ru',400,'lc2',22],
    ['mario','Mario','th',22000,'ch1',90],['wisdom','Dr. Wisdom Seshie','us',20000,'ch1',63],['kim','Kim Johnson','al',4350,'ch1',86],['willie','Willie L. Davis Sr','ph',3200,'ch1',75],['tom','Tom','th',3000,'ch1',48],
    ['anth','Anthony von Lichtenstein','de',3000,'ch1',93],['williejr','Willie Lee Sanchez Davis Jr','ph',3000,'ch1',47],['natty','Natty','th',3000,'ch1',49],['fux','Fux René','ch',3000,'ch1',50],['rus03','Rus03','ru',2000,'ch1',51],
    ['togt','Togtokhoevna','ru',150,'ch1',33],['fox','Andreas Fox','de',1300,'ch1',34],['teus','Bernadette Teuschl','at',500,'ch1',36],['theresa','Theresa','us',5000,'ch1',37],['nuetz','Jenny Nuetzel','de',350,'ch1',38],
    ['radn','Yevgeniy Radnaev','ru',650,'ch1',39],['rashid','Faisal Abdul Rashid','gh',150,'ch1',40],['broudy','Artur Broudy','ae',4800,'ch1',41],
    ['malachy','Prince Malachy Chigozie Ezeiseh','ng',3600,'ch1',98],['nneoma','Nneoma Ezeiseh','ng',3200,'ch1',99],['sibley','Eric Sibley','us',3000,'ch1',100],['busch','Detlef Busch','de',2750,'ch1',103],['nabeel','Nabeel Mumtaz Khan','th',1000,'ch1',105],
    ['sarah','Princess Sarah','ke',650,'ch1',113],['zolt','Alexandra Zoltueva','ru',550,'ch1',95],['meik','Meik Link','de',550,'ch1',96],['sain','Walter Sainitzer','at',500,'ch1',114],['lubs','Anzana Lubsanova','ru',400,'ch1',97],
    ['intap','Rachen Intapanya','th',250,'ch1',104],['hecht','Martin Hecht','de',200,'ch1',102],['bomb','Nadezhda Bomboeva','ru',100,'ch1',101],
    
    ['wisdom','Dr. Wisdom Seshie','us',20000,'award',29],['malachy','Prince Malachy Chigozie Ezeiseh','ng',0,'award',32],['nyngo','NYNGO','us',0,'award',35],['olga','Olga Zandanova','ru',0,'award',3],
    ['vanida','Vanida Charoensuk','th',1000,'gw2',2],['wutir','Wutiruk aruck','th',50,'gw2',44],['dung','Dung Nguyen','vn',50,'gw2',45],['bator','Bator Zandynov','ru',50,'gw2',46],
    ['henr','Henrique Machado','',10,'chat',15],['henr','Henrique Machado','',10,'chatm',31],['eliz','Elizabeth','',10,'chat',28],['angel','Angelica Marchenko','gb',10,'chat',30],['angel','Angelica Marchenko','gb',10,'chatm',31],['soulj','Soul J','',10,'chatm',31],
    /* 10.12.2026: partners added from the «КОНКУРС» folder */
    ['symrak','Symrak','ru',500,'ch1',61],['golovkov','Kirill Golovkov','ru',500,'ch1',62],['maks888','Maks888','ru',1300,'ch1',64],['scholz','Carol Mooke Scholz','ke',450,'ch1',65],['tgarm','Tatyana Garmaeva','ru',250,'ch1',66],['boontha','Onanong Boontha','th',250,'ch1',68],['mitanya','Mitanya6','ru',500,'ch1',69],['fuchs','Andrea Fuchs','de',155,'ch1',70],['nghi','Nghi Nguyen','vn',250,'ch1',72],['bruech','Mario Brücher','de',1000,'ch1',73],['cindyjj','Cindyjj','es',1000,'ch1',74],['florence','Florence Waruguru Kariithi','ke',100,'ch1',76],['richart','Richart Nguyen','vn',150,'ch1',77],['yeboah','Eastwood E. Yeboah','gh',350,'ch1',78],['ngoc','Nguyễn Ánh Ngọc','vn',300,'ch1',79],['amoh','Pastor Jonathan Amoh','gh',550,'ch1',80],['bair8583','Bair8583','ru',1900,'ch1',81],['izob','Izobilie6','ru',200,'ch1',82],['budaeva','Nelya Budaeva','ru',100,'ch1',83],['dondok','Tsyren-Dulma Dondokova','ru',100,'ch1',84],['mutea','James Mutea','ke',100,'ch1',85],['olawale','Sanni Olawale Idris','ng',600,'ch1',87],['gbugu','Gbugu Ngozi Hope','ng',250,'ch1',88],['thanit','Thanitsak Tassanaudomsit','th',300,'ch1',89],['echik','Yana Echik','ru',1000,'ch1',91],['bayar','Bayar Garmaev','ru',700,'ch1',92],['govind','Govind Kumar Sahu','in',500,'ch1',94],['unstop','UNSTOPPABLE','ng',3200,'ch1',106],['mungen','Mungen','ru',150,'ch1',115],['olga','Olga Zandynova','ru',1000,'ch1',116],['anele','Anele Favour','ng',805,'lc1',117],['katriel','Ken-Ediale Katriel','ng',805,'lc1',118],['lizzie','Ken-Ediale Lizzie','ng',1310,'lc1',119],['nyngo','NYNGO','us',325,'lc1',121],['ruslan','Ruslan Vakhovsky','ru',700,'lc1',122],['tom','Tom the Furry Hat Guy','ph',2200,'lc1',123],['tariq','Tariq Anwar','in',353,'lc1',124],['nneoma','Ezeiseh Goodness’s Nneoma','ng',950,'lc1',125],['malachy','Prince Malachy Chigozie Ezeiseh','ng',1366,'lc1',126],['govind','Govind Kumar Sahu','in',590,'lc1',127],['teus','Bernadette Teuschl','at',1096,'lc1',128],['sain','Walter Sainitzer','at',554,'lc1',129],['sibley','Eric Sibley','us',5170,'lc1',130],['bruech','Mario Bruecher','es',513,'lc1',131],['yeboah','Eastwood E. Yeboah','gh',1951,'lc1',132],['willie','Willie Davis','ph',5170,'lc1',133],['wasim','Wasim Ahmed','bh',454,'lc1',134],['bairg','Bair Garmaev','ru',743,'lc1',135],['natchaya','Natchaya Wongwai','th',374,'lc1',136],
    /* 15.12.2026: Leadership Challenge · December */
    ['angel','Angelica Marchenko','gb',60000,'lc3',138],['kim','Kim Johnson','al',9700,'lc3',139],['pavlov','PavlovProfitGold','',7000,'lc3',140],['cindyjj','Cindyjj','es',1250,'lc3',141],['bruech','Mario Brücher','de',1200,'lc3',142],
    /* 02.01.2027: Farewell 2026 Giveaway */
    ['monukumar','Monu Kumar','in',1000,'fw26',144],['sununtha','Sununtha','th',1000,'fw26',145],['number','Number','th',500,'fw26',146],['annateichrib','Anna Teichrib','ch',500,'fw26',147],['andreasteichrib','Andreas Teichrib','ch',500,'fw26',148],['andreasdippel','Andreas Dippel','de',500,'fw26',149],['michaelvierling','Michael Vierling','de',500,'fw26',150],['fuchs','Andrea Fuchs','de',1000,'fw26',151],['menshikova','Nadezhda Menshikova','ru',500,'fw26',152],['angelng','ANGEL','ng',500,'fw26',153],['adaralp','ADARALP','ng',500,'fw26',154],['bestman','BESTMAN','ng',500,'fw26',155],['williejr','Willie Lee S Davis Jr','ph',5000,'fw26',156],['loripetrosino','Lori Petrosino','us',500,'fw26',157],['scottbolinder','Scott Bolinder','us',500,'fw26',158],['andrij','Andrij','us',1000,'fw26',159],['bevencaravalho','Beven Caravalho','ch',1000,'fw26',160],['puritymuthoga','Purity Gathoni Muthoga','ke',1000,'fw26',161],['sandrajenner','Sandra Jenner-Oseghe','at',500,'fw26',162],['romanledl','Roman Ledl','at',2000,'fw26',163]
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
  /* «призёр» goes after every rarity except Phoenix: «Легендарный призёр», «Редкий призёр»… */
  var tLabel = function (t) { var ru = RU(), n = ru ? t[1] : t[2]; return t[0] === 'phoenix' ? n : n + (ru ? ' призёр' : ' winner'); };
  var badge = function (p) { if (!p) return ''; var t = p.t; return '<span class="rb rb-' + t[0] + '">◆ ' + esc(tLabel(t)) + '</span>'; };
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
      day: 'ПАРТНЁР ДНЯ', allw: 'Все победители →', more: 'Подробнее', src: 'Пост в канале →', count: 'побед', back: '← Назад', gal: 'Галерея', rate: 'Рейтинг', total: 'Сумма', wins: 'Участий', rnote: 'Общий рейтинг по всем опубликованным результатам: челленджи, розыгрыши, награды и конкурсы чата. Сортировка по сумме призов.', none: '—' }
      : { nav: 'Winners', title: 'Our winners', sub: 'PHOINEXES partners who won contests, challenges and company awards',
      all: 'All', ch: 'Challenges', gw: 'Giveaways', chat: 'Chat', award: 'Awards', game: 'TAP game', prize: 'Prize', close: 'Close',
      day: 'PARTNER OF THE DAY', allw: 'All winners →', more: 'Details', src: 'Channel post →', count: 'wins', back: '← Back', gal: 'Gallery', rate: 'Rating', total: 'Total', wins: 'Entries', rnote: 'Overall rating of all published results: challenges, giveaways, awards and chat contests. Sorted by total prizes.', none: '—' };
  };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var fmtD = function (d) { if (!d) return ''; var p = d.split('-'); return p[2] + '.' + p[1] + '.' + p[0]; };
  var flag = function (c) { return c ? '<img class="fl" alt="" src="https://flagcdn.com/24x18/' + c + '.png">' : ''; };
  var pos = function (i) { var c = i % COLS, r = Math.floor(i / COLS); return (c * 100 / (COLS - 1)).toFixed(4) + '% ' + (r * 100 / (ROWS - 1)).toFixed(4) + '%'; };
  var bg = function (i, big) { if (IMG[i]) return 'background-image:url(' + IMG[i] + ');background-size:cover;background-position:center 35%'; return 'background-image:url(' + (big ? SPR_L : SPR_S) + ');background-size:' + (COLS * 100) + '% ' + (ROWS * 100) + '%;background-position:' + pos(i); };
  var prize = function (w) { return RU() ? w[2] : w[3]; };
  var evT = function (k) { return RU() ? EV[k][2] : EV[k][3]; };
  var CAP = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/></svg>';

  /* ===== UI (08.12 v2): hero with fanned cards · gallery + compact rating side by side · full rating tab ===== */
  var NAS = '"Nasalization Rg","Nasalization",Arial,sans-serif';
  var css = document.createElement('style'); css.id = 'phx-wn-css';
  css.textContent = [
    '#phx-wn{position:fixed;inset:0;z-index:2147483000;background:radial-gradient(80% 60% at 70% 0%,rgba(253,75,3,.12),transparent 60%),#0b0705;overflow:auto;font-family:' + NAS + ';color:#fff;-webkit-overflow-scrolling:touch}',
    '#phx-wn *{box-sizing:border-box}',
    /* top bar */
    '#phx-wn .top{position:sticky;top:0;z-index:5;display:grid;grid-template-columns:auto minmax(0,1fr) auto auto;gap:22px;align-items:center;height:62px;padding:0 22px;background:rgba(11,7,5,.92);backdrop-filter:blur(8px);border-bottom:1px solid rgba(253,75,3,.25)}',
    '#phx-wn .lo{display:flex;align-items:center;gap:10px;font:400 15px/1 ' + NAS + ';letter-spacing:3px;color:#fff}',
    '#phx-wn .lo img{height:30px;width:auto;display:block}',
    '#phx-wn .lo .ic{width:32px;height:32px;border-radius:10px;background:linear-gradient(135deg,#ff8a3d,#fd4b03);display:flex;align-items:center;justify-content:center}.lo .ic svg{width:18px;height:18px}',
    '#phx-wn .tb{display:flex;gap:26px;height:62px}',
    '#phx-wn .tb button{position:relative;cursor:pointer;border:0;background:none;color:#a99d95;font:400 13px/62px ' + NAS + ';letter-spacing:2px;text-transform:uppercase;padding:0 2px}',
    '#phx-wn .tb button.on{color:#fff}#phx-wn .tb button.on::after{content:"";position:absolute;left:0;right:0;bottom:0;height:3px;border-radius:3px 3px 0 0;background:linear-gradient(90deg,#ffb347,#fd4b03);box-shadow:0 0 12px #fd4b03}',
    '#phx-wn .x{justify-self:end;width:38px;height:38px;border-radius:50%;border:1px solid rgba(255,140,60,.5);background:rgba(15,8,4,.9);color:#fff;font-size:20px;cursor:pointer}#phx-wn .x:hover{background:#e8420a}',
    '#phx-wn .sn{display:flex;align-items:center;justify-content:safe center;gap:4px 12px;min-width:0;overflow-x:auto;scrollbar-width:none;white-space:nowrap}#phx-wn .sn::-webkit-scrollbar{display:none}',
    '#phx-wn .sn a{position:relative;flex:none;display:inline-flex;align-items:center;gap:6px;padding:6px 0;color:#a99d95;text-decoration:none;font:400 10px/1 ' + NAS + ';letter-spacing:.8px;text-transform:uppercase;transition:color .2s}#phx-wn .sn a:hover{color:#fff}#phx-wn .sn a.on{color:#ff8a3d}#phx-wn .sn a.on::after{content:"";position:absolute;left:0;right:0;bottom:0;height:1px;background:#fd4b03;box-shadow:0 0 8px #fd4b03}',
    '#phx-wn .sn .si{display:inline-flex;width:14px;height:14px;color:#fd4b03;font-style:normal;font-size:13px;line-height:1}#phx-wn .sn .si svg{width:100%;height:100%}',
    '#phx-wn .tb{padding-left:18px;border-left:1px solid rgba(255,140,60,.25)}',
    '@media (max-width:1100px){#phx-wn .sn{display:none}#phx-wn .top{grid-template-columns:1fr auto 1fr}#phx-wn .tb{padding-left:0;border-left:0}}',
    '#phx-wn.uh{top:86px}html.phx-wn-on .siteHeader .menuList a.phx-nl:not(.phx-wnl){background:transparent!important;border-color:transparent!important;box-shadow:none!important}html.phx-wn-on .siteHeader .menuList a.phx-nl:not(.phx-wnl)::after{transform:scaleX(0)!important}html.phx-wn-on .siteHeader .menuList a.phx-wnl::after{display:block!important;transform:none!important}#phx-wn.uc .lo{display:none!important}#phx-wn.uh .lo,#phx-wn.uh .sn{display:none!important}#phx-wn.uh .top{grid-template-columns:1fr auto 1fr;height:54px}#phx-wn.uh .tb{grid-column:2}#phx-wn.uh .x{grid-column:3}#phx-wn.uh .tb{height:54px;padding-left:0;border-left:0}#phx-wn.uh .tb button{line-height:54px}',
    'ul.menuList.phx-tight{gap:0!important}ul.menuList.phx-tight>li>a{letter-spacing:.2px!important;padding-left:6px!important;padding-right:6px!important;margin-left:0!important;margin-right:0!important}ul.menuList.phx-tight>li{margin-left:0!important;margin-right:0!important}',
    '#phx-wn .in{max-width:1280px;margin:0 auto;padding:22px 22px 60px}',
    /* hero */
    '#phx-wn .hero{position:relative;overflow:hidden;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,620px);align-items:center;gap:20px;min-height:380px;padding:34px 40px;border-radius:24px;border:1px solid rgba(253,75,3,.4);background:linear-gradient(120deg,#2a1208 0%,#1a0c06 45%,#5a2208 100%);box-shadow:0 30px 70px -40px rgba(253,75,3,.8)}',
    '#phx-wn .hero::before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(120deg,transparent 0 90px,rgba(255,150,70,.06) 90px 91px);pointer-events:none}',
    '#phx-wn .hero::after{content:"";position:absolute;right:-120px;top:-120px;width:460px;height:460px;border-radius:50%;background:radial-gradient(circle,rgba(253,75,3,.45),transparent 65%);pointer-events:none}',
    '#phx-wn .hero .k{position:relative;font:400 11px/1 ' + NAS + ';letter-spacing:3px;color:#ff8a3d;margin-bottom:14px}',
    '#phx-wn .ww{position:relative;display:inline-block;margin-bottom:16px;padding:9px 16px;font:400 clamp(13px,1.6vw,18px)/1 ' + NAS + ';letter-spacing:2.5px;color:#fff;background:rgba(0,0,0,.35);box-shadow:inset 0 0 0 1px rgba(255,180,80,.55),0 0 26px -8px #fd4b03;clip-path:polygon(10px 0,100% 0,100% calc(100% - 10px),calc(100% - 10px) 100%,0 100%,0 10px);animation:phxWwIn .9s cubic-bezier(.2,.9,.2,1) both}',
    '#phx-wn .ww b{font-weight:400;background:linear-gradient(90deg,#ffe066,#ff8a00,#ff3d00,#ffe066);background-size:300% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:phxRbF 2.5s linear infinite;filter:drop-shadow(0 0 10px rgba(255,140,0,.6))}',
    '#phx-wn .ww span{animation:phxWwFl 3s ease-in-out infinite}',
    '@keyframes phxWwIn{0%{opacity:0;transform:translateY(-8px) scale(.96);letter-spacing:8px}100%{opacity:1;transform:none;letter-spacing:2.5px}}',
    '@keyframes phxWwFl{0%,100%{text-shadow:0 0 0 transparent}50%{text-shadow:0 0 14px rgba(255,200,120,.8)}}',
    '#phx-wn .hero h1{position:relative;margin:0;font:400 clamp(34px,5vw,64px)/1.02 ' + NAS + ';letter-spacing:1px;color:#fff}',
    '#phx-wn .hero h1 em{font-style:normal;color:#fd4b03;text-shadow:0 0 30px rgba(253,75,3,.6)}',
    '#phx-wn .hero p{position:relative;margin:16px 0 22px;max-width:420px;color:#d6cdc7;font-size:15px;line-height:1.55}',
    '#phx-wn .hero .bt{position:relative;display:flex;gap:12px;flex-wrap:wrap}',
    '#phx-wn .btn{cursor:pointer;display:inline-flex;align-items:center;gap:8px;height:46px;padding:0 22px;border:0;font:400 12px/1 ' + NAS + ';letter-spacing:1.5px;color:#fff;text-transform:uppercase;clip-path:polygon(10px 0,100% 0,100% calc(100% - 10px),calc(100% - 10px) 100%,0 100%,0 10px);background:linear-gradient(180deg,#ff8b40,#e8420a);box-shadow:0 10px 30px -10px rgba(253,75,3,.9)}',
    '#phx-wn .btn.gh{background:rgba(255,255,255,.06);box-shadow:inset 0 0 0 1px rgba(255,140,60,.5)}#phx-wn .btn:hover{filter:brightness(1.12)}',
    '#phx-wn .fan{position:relative;height:360px}',
    '#phx-wn .fan .emb{position:absolute;left:-30px;right:-30px;top:-70px;bottom:-40px;z-index:0;pointer-events:none;overflow:hidden;-webkit-mask:linear-gradient(0deg,transparent,#000 18%,#000 75%,transparent);mask:linear-gradient(0deg,transparent,#000 18%,#000 75%,transparent)}',
    '#phx-wn .fan .emb i{position:absolute;bottom:-10px;border-radius:50%;animation:phxEmb linear infinite;will-change:transform,opacity}',
    '#phx-wn .fan .emb .ek{background:radial-gradient(circle,#fff2c0 0,#ffb347 35%,#fd4b03 70%,transparent 72%);box-shadow:0 0 6px 1px rgba(253,110,20,.9),0 0 14px 2px rgba(253,75,3,.45)}',
    '#phx-wn .fan .emb .as{border-radius:30% 60% 40% 50%;background:rgba(190,170,160,.55);box-shadow:0 0 4px rgba(255,140,60,.4)}',
    '@keyframes phxEmb{0%{transform:translate(0,0) rotate(0);opacity:0}10%{opacity:1}50%{transform:translate(calc(var(--dx) * .5),-230px) rotate(160deg)}85%{opacity:.8}100%{transform:translate(var(--dx),-470px) rotate(320deg);opacity:0}}',
    '@media (prefers-reduced-motion:reduce){#phx-wn .fan .emb{display:none}}',
    '#phx-wn .fan .c{position:absolute;top:22px;width:215px;aspect-ratio:4/5;border-radius:14px;border:2px solid rgba(255,170,80,.8);box-shadow:0 20px 40px -10px rgba(0,0,0,.8),0 0 30px -8px rgba(253,75,3,.8);cursor:pointer;transition:transform .35s}',
    '#phx-wn .fan .c .rb{position:absolute;top:8px;left:8px}',
    '#phx-wn .fan .c1{left:calc(50% - 275px);transform:rotate(-12deg) scale(.88);z-index:1}#phx-wn .fan .c3{left:calc(50% + 60px);transform:rotate(12deg) scale(.88);z-index:1}',
    '#phx-wn .fan .c2{left:calc(50% - 125px);top:-8px;width:250px;z-index:2}',
    '#phx-wn .fan .c1:hover{transform:rotate(-8deg) scale(.92) translateY(-6px)}#phx-wn .fan .c3:hover{transform:rotate(8deg) scale(.92) translateY(-6px)}#phx-wn .fan .c2:hover{transform:translateY(-8px)}',
    '#phx-wn .fan .cap{position:absolute;right:-6px;bottom:-14px;z-index:3;min-width:240px;padding:14px 20px 15px;background:linear-gradient(135deg,rgba(30,14,7,.95),rgba(12,7,4,.95));border:0;box-shadow:inset 0 0 0 1px rgba(255,140,60,.6),0 14px 34px -10px rgba(0,0,0,.9),0 0 30px -12px rgba(253,75,3,.9);clip-path:polygon(12px 0,100% 0,100% calc(100% - 12px),calc(100% - 12px) 100%,0 100%,0 12px);text-align:right}',
    '#phx-wn .fan .cap small{display:block;margin-bottom:9px;font:400 10.5px/1.2 ' + NAS + ';letter-spacing:2px;color:#ff8a3d;-webkit-font-smoothing:antialiased}#phx-wn .fan .cap b{display:block;font:700 21px/1.15 ' + NAS + ';color:#fff;letter-spacing:.01em;-webkit-font-smoothing:antialiased}#phx-wn .fan .cap b i{display:block;margin-top:5px;font:400 24px/1 ' + NAS + ';font-style:normal;color:#ffc04d;text-shadow:0 0 18px rgba(255,140,0,.65)}',
    /* columns */
    '#phx-wn .cols{display:grid;grid-template-columns:minmax(0,1.45fr) minmax(0,1fr);gap:22px;margin-top:26px;align-items:start}',
    '#phx-wn h3{margin:0 0 12px;font:400 20px/1.1 ' + NAS + ';letter-spacing:1px}',
    '#phx-wn .ft{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px}#phx-wn .ft::-webkit-scrollbar{display:none}',
    '#phx-wn .ft button{flex:none;cursor:pointer;display:flex;align-items:center;gap:8px;height:38px;padding:0 14px;border:0;background:rgba(255,255,255,.06);box-shadow:inset 0 0 0 1px rgba(255,140,60,.5);clip-path:polygon(10px 0,100% 0,100% calc(100% - 10px),calc(100% - 10px) 100%,0 100%,0 10px);color:#fff;font:400 12px/1 ' + NAS + ';letter-spacing:1.5px;text-transform:uppercase;transition:color .2s,box-shadow .2s,background .2s}',
    '#phx-wn .ft button b{font:400 10px/1 ' + NAS + ';color:#fd4b03;letter-spacing:0}',
    '#phx-wn .ft button:hover{filter:brightness(1.15);box-shadow:inset 0 0 0 1px #fd4b03}',
    '#phx-wn .ft button.on{color:#fff;background:linear-gradient(180deg,#ff8b40,#e8420a);box-shadow:0 10px 30px -10px rgba(253,75,3,.9)}#phx-wn .ft button.on b{color:#fff;opacity:.85}',
    '#phx-wn .gr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}',
    '#phx-wn .cd{position:relative;cursor:pointer;border-radius:14px;overflow:hidden;background:#140b07;border:1px solid rgba(253,75,3,.25);padding:0;color:inherit;font:inherit;text-align:left;transition:transform .2s,box-shadow .2s,border-color .2s}',
    '#phx-wn .cd:hover{transform:translateY(-4px);box-shadow:0 16px 34px -16px rgba(253,75,3,.9)}',
    '#phx-wn .cd .im{aspect-ratio:4/5;width:100%}#phx-wn .cd>.rb{position:absolute;top:8px;left:8px;z-index:1}',
    '#phx-wn .cd .tx{position:relative;padding:9px 11px 11px}#phx-wn .cd .tx.fg{isolation:isolate;text-shadow:0 1px 3px rgba(0,0,0,.9)}#phx-wn .cd .tx.fg::before{content:"";position:absolute;left:0;right:0;top:-56px;bottom:0;z-index:-1;pointer-events:none;background:linear-gradient(180deg,rgba(20,11,7,0) 0,rgba(20,11,7,.55) 56px,rgba(20,11,7,.82) 100%),var(--fg) center 70%/cover no-repeat;-webkit-mask:linear-gradient(180deg,transparent 0,rgba(0,0,0,.6) 30px,#000 64px);mask:linear-gradient(180deg,transparent 0,rgba(0,0,0,.6) 30px,#000 64px)}#phx-wn .cd .tx.fg .ev{color:#d6cdc7}#phx-wn .cd .r1{display:flex;justify-content:space-between;align-items:center;gap:6px}',
    '#phx-wn .cd .tn{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:10.5px;font-weight:800;letter-spacing:.02em;color:var(--c,#a6a6a6)}#phx-wn .cd .pz{font-weight:800;font-size:14px;color:#ffb347;white-space:nowrap}',
    '#phx-wn .cd .nm{margin-top:5px;font-weight:700;font-size:14px;display:flex;gap:6px;align-items:center;min-width:0}#phx-wn .cd .nm span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    '#phx-wn .cd .ev{margin-top:3px;color:#8d837c;font-size:11px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    '#phx-wn .fl{width:18px;height:13px;border-radius:2px;flex:none;object-fit:cover}',
    /* compact rating */
    '#phx-wn .rc{position:sticky;top:84px;padding:18px;border-radius:18px;background:linear-gradient(160deg,#1a0d07,#0e0806);border:1px solid rgba(253,75,3,.3)}',
    '#phx-wn .rc>small{display:block;margin:-6px 0 12px;color:#8d837c;font-size:12px}',
    '#phx-wn .th,#phx-wn .rw{display:grid;grid-template-columns:28px minmax(0,1fr) 46px 82px;align-items:center;gap:10px}',
    '#phx-wn .th{padding:0 8px 8px;color:#7d736c;font-size:10.5px;letter-spacing:.06em;text-transform:uppercase;border-bottom:1px solid rgba(255,255,255,.07)}#phx-wn .th span:nth-child(3){text-align:center}#phx-wn .th span:nth-child(4){text-align:right}',
    '#phx-wn .rw{position:relative;margin:4px 0;padding:9px 8px;border-radius:10px;cursor:pointer;background:linear-gradient(90deg,color-mix(in srgb,var(--c,#888) 24%,transparent),color-mix(in srgb,var(--c,#888) 6%,transparent) 55%,transparent);box-shadow:inset 3px 0 0 var(--c,#888),inset 0 0 0 1px color-mix(in srgb,var(--c,#888) 22%,transparent);transition:box-shadow .2s,transform .2s}',
    '#phx-wn .rw:hover{transform:translateX(3px);box-shadow:inset 3px 0 0 var(--c,#888),inset 0 0 0 1px color-mix(in srgb,var(--c,#888) 60%,transparent),0 0 22px -6px var(--c,#888)}',
    '#phx-wn .rw.tc-phoenix{background:linear-gradient(90deg,rgba(255,170,30,.32),rgba(255,90,0,.1) 55%,transparent);box-shadow:inset 3px 0 0 #ffb02e,inset 0 0 0 1px rgba(255,176,46,.45),0 0 26px -10px #ff9d1a}',
    '#phx-wn .rw .av{border-color:var(--c,#fd4b03);box-shadow:0 0 12px -2px var(--c,#fd4b03)}',
    /* «blazing» rows: a heat shimmer running along the row + a flickering glow in the rarity colour */
    '#phx-wn .rw::after{content:"";position:absolute;inset:0;border-radius:10px;pointer-events:none;background:radial-gradient(60% 140% at 0% 100%,color-mix(in srgb,var(--c,#888) 45%,transparent),transparent 60%),linear-gradient(100deg,transparent 30%,color-mix(in srgb,var(--c,#888) 30%,transparent) 48%,transparent 66%);background-size:100% 100%,240% 100%;mix-blend-mode:screen;opacity:.35}',
    '#phx-wn .rw.g1::after,#phx-wn .rw.g2::after,#phx-wn .rw.g3::after{opacity:.5;animation:phxBurn 12s linear infinite,phxFlick 7s ease-in-out infinite}#phx-wn .rw.g2::after{animation-delay:-4s,-2.3s}#phx-wn .rw.g3::after{animation-delay:-8s,-4.6s}',
    '',
    
    '#phx-wn .rw>*{position:relative;z-index:1}',
    '@keyframes phxBurn{from{background-position:0 0,140% 0}to{background-position:0 0,-100% 0}}',
    '@keyframes phxFlick{0%,100%{opacity:.35}50%{opacity:.6}}',
    '@keyframes phxRwGlow{0%,100%{filter:none}50%{filter:drop-shadow(0 0 8px color-mix(in srgb,var(--c,#888) 70%,transparent))}}',
    '@media (prefers-reduced-motion:reduce){#phx-wn .rw,#phx-wn .rw::after{animation:none!important}}',
    
    '#phx-wn .rw .n{font:400 14px/1 ' + NAS + ';color:#8d837c;text-align:center}#phx-wn .rw.g1 .n{color:#ffcf5a}#phx-wn .rw.g2 .n{color:#dfe6f0}#phx-wn .rw.g3 .n{color:#e7954f}',
    '#phx-wn .rw .pp{display:flex;align-items:center;gap:9px;min-width:0}',
    '#phx-wn .av{width:36px;height:36px;flex:none;border-radius:50%;border:1px solid rgba(253,75,3,.5);background-color:#2a160c;background-repeat:no-repeat;display:flex;align-items:center;justify-content:center;font-weight:800;color:#ffb347}',
    '#phx-wn .rw .nm{font-weight:700;font-size:13px;display:flex;gap:6px;align-items:center;min-width:0}#phx-wn .rw .nm span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    '#phx-wn .rw .tn{font-size:10.5px;font-weight:800;color:var(--c,#a6a6a6);margin-top:3px}',
    '#phx-wn .rw .w{text-align:center;font-weight:700;color:#e9dfd8}#phx-wn .rw .s{text-align:right;font-weight:800;color:#ffb347;font-size:14px}',
    '#phx-wn .rc .more{width:100%;margin-top:12px;justify-content:center}',
    '#phx-wn .rc .lst{max-height:1200px;transition:max-height .5s ease}#phx-wn .rc.mini .lst{max-height:216px;overflow:hidden;-webkit-mask:linear-gradient(180deg,#000 70%,transparent);mask:linear-gradient(180deg,#000 70%,transparent)}#phx-wn .rc.mini:hover .lst{max-height:1200px;-webkit-mask:none;mask:none}#phx-wn .rc small{transition:opacity .3s}#phx-wn .rc.mini>small{opacity:.5}',
    /* full rating */
    '#phx-wn .fh{text-align:center;margin:6px 0 26px}#phx-wn .fh .k{font:400 11px/1 ' + NAS + ';letter-spacing:3px;color:#ff8a3d}#phx-wn .fh h2{margin:12px 0 10px;font:400 clamp(26px,3.4vw,42px)/1.1 ' + NAS + ';color:#fff}#phx-wn .fh p{margin:0 auto;max-width:640px;color:#a99d95;font-size:14px;line-height:1.5}',
    '#phx-wn .pod{display:grid;grid-template-columns:1fr 1.15fr 1fr;gap:16px;align-items:end;max-width:900px;margin:0 auto 26px}',
    '#phx-wn .pd{position:relative;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:8px;padding:26px 14px 18px;border-radius:20px;text-align:center;background:radial-gradient(120% 90% at 50% 0%,color-mix(in srgb,var(--c) 34%,transparent),rgba(14,8,5,.96) 70%);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--c) 55%,transparent),0 20px 50px -20px var(--c);transition:transform .25s}',
    '#phx-wn .pd:hover{transform:translateY(-6px)}#phx-wn .pd.p1{padding-top:40px}',
    '#phx-wn .pd .cr{position:absolute;top:4px;font-size:30px;filter:drop-shadow(0 0 12px rgba(255,200,60,.9))}',
    '#phx-wn .pd .pl{position:absolute;top:12px;left:14px;font:400 26px/1 ' + NAS + ';color:var(--c)}#phx-wn .pd.p1 .pl{color:#ffd35a}',
    '#phx-wn .pd .av{width:92px;height:92px;border:2px solid var(--c);box-shadow:0 0 26px -4px var(--c)}#phx-wn .pd.p1 .av{width:112px;height:112px}',
    '#phx-wn .pd .nm{font-weight:800;font-size:16px;display:flex;gap:7px;align-items:center;justify-content:center}#phx-wn .pd .s{font:400 26px/1 ' + NAS + ';color:#ffc04d;text-shadow:0 0 18px rgba(255,140,0,.6)}#phx-wn .pd.p1 .s{font-size:32px}#phx-wn .pd .w{color:#a99d95;font-size:12px}',
    '#phx-wn .lgp{margin:0 0 20px;padding:16px 18px;border-radius:16px;background:rgba(255,255,255,.03);box-shadow:inset 0 0 0 1px rgba(255,140,60,.25)}#phx-wn .lgt{font:400 11px/1 ' + NAS + ';letter-spacing:2.5px;color:#ff8a3d;margin-bottom:12px}',
    '#phx-wn .lgp .lg{display:grid;grid-template-columns:repeat(auto-fill,minmax(215px,1fr));gap:8px;margin:0}#phx-wn .lgp .li{min-width:0}#phx-wn .lgp .rb{white-space:normal;max-width:100%;line-height:1.3;text-align:left}',
    '#phx-wn .lgp .li{display:flex;flex-direction:column;align-items:flex-start;gap:6px;padding:10px 12px;border-radius:12px;background:linear-gradient(135deg,color-mix(in srgb,var(--c) 18%,transparent),transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--c) 35%,transparent)}#phx-wn .lgp .li em{font-style:normal;color:#d6cdc7;font-size:12px;font-weight:700}#phx-wn .lgp .li p{margin:0;color:#a99d95;font-size:11.5px;line-height:1.45}',
    '#phx-wn .pd{overflow:hidden}#phx-wn .pd::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(105deg,transparent 35%,color-mix(in srgb,var(--c) 28%,transparent) 50%,transparent 65%);background-size:260% 100%;mix-blend-mode:screen;animation:phxPdSh 9s ease-in-out infinite}',
    '#phx-wn .pd.p2::after{animation-delay:-3s}#phx-wn .pd.p3::after{animation-delay:-6s}',
    '#phx-wn .pd .av{animation:phxPdAv 6s ease-in-out infinite}',
    '@keyframes phxPdSh{0%{background-position:160% 0}55%,100%{background-position:-60% 0}}',
    '@keyframes phxPdAv{0%,100%{box-shadow:0 0 18px -6px var(--c)}50%{box-shadow:0 0 34px -2px var(--c)}}',
    '#phx-wn .pd .cr{z-index:2}',
    '#phx-wn .pd .pim{width:100%;max-width:230px;aspect-ratio:4/5;border-radius:14px;box-shadow:0 0 0 2px var(--c),0 0 28px -6px var(--c)}#phx-wn .pd.p1 .pim{max-width:270px}#phx-wn .pd .pl,#phx-wn .pd .cr{z-index:2}#phx-wn .pd .pl{text-shadow:0 2px 6px #000}',
    '#phx-wn .pd>*:not(.pfire){position:relative;z-index:1}#phx-wn .pd>.cr,#phx-wn .pd>.pl{position:absolute;z-index:2}',
    '#phx-wn .pfire{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;border-radius:inherit}',
    '#phx-wn .pfire .fl1,#phx-wn .pfire .fl2{position:absolute;left:-10%;right:-10%;bottom:-30px;height:55%;background:radial-gradient(40% 70% at 25% 100%,color-mix(in srgb,var(--c) 75%,#fff 0%),transparent 70%),radial-gradient(35% 80% at 55% 100%,color-mix(in srgb,var(--c) 85%,#ffd27a),transparent 70%),radial-gradient(40% 65% at 82% 100%,var(--c),transparent 70%);filter:blur(14px);opacity:.55;transform-origin:50% 100%;animation:phxFl1 2.6s ease-in-out infinite alternate}',
    '#phx-wn .pfire .fl2{height:40%;opacity:.45;filter:blur(10px);background:radial-gradient(30% 75% at 38% 100%,color-mix(in srgb,var(--c) 60%,#fff3c0),transparent 70%),radial-gradient(30% 70% at 70% 100%,color-mix(in srgb,var(--c) 70%,#ffb347),transparent 70%);animation:phxFl2 1.9s ease-in-out infinite alternate}',
    '@keyframes phxFl1{0%{transform:scaleY(.85) translateX(-2%);opacity:.45}50%{transform:scaleY(1.08) translateX(1%);opacity:.62}100%{transform:scaleY(.95) translateX(2%);opacity:.5}}',
    '@keyframes phxFl2{0%{transform:scaleY(.9) translateX(2%);opacity:.35}100%{transform:scaleY(1.15) translateX(-2%);opacity:.55}}',
    '#phx-wn .pfire i.pe,#phx-wn .pfire i.as{position:absolute;bottom:-8px;border-radius:50%;animation:phxEmb linear infinite;will-change:transform,opacity}',
    '#phx-wn .pfire .pe{background:radial-gradient(circle,#fff6d8 0,color-mix(in srgb,var(--c) 70%,#ffd27a) 40%,var(--c) 68%,transparent 72%);box-shadow:0 0 6px 1px var(--c),0 0 14px 2px color-mix(in srgb,var(--c) 45%,transparent)}',
    '#phx-wn .pfire .as{border-radius:30% 60% 40% 50%!important;background:rgba(190,170,160,.5);box-shadow:0 0 4px color-mix(in srgb,var(--c) 50%,transparent)}',
    '#phx-wn .pd{animation:phxPdBurn 3.2s ease-in-out infinite alternate}#phx-wn .pd.p2{animation-delay:-1.1s}#phx-wn .pd.p3{animation-delay:-2.2s}',
    '@keyframes phxPdBurn{0%{box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--c) 55%,transparent),0 20px 50px -20px var(--c),0 0 26px -10px var(--c)}100%{box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--c) 75%,transparent),0 20px 60px -14px var(--c),0 0 46px -6px var(--c)}}',
    '@media (prefers-reduced-motion:reduce){#phx-wn .pfire i,#phx-wn .pd{animation:none!important}}',
    '#phx-wn .lgp{position:relative}#phx-wn .lgp .lg{max-height:96px;overflow:hidden;transition:max-height .45s ease;-webkit-mask:linear-gradient(180deg,#000 40%,transparent);mask:linear-gradient(180deg,#000 40%,transparent)}#phx-wn .lgp.open .lg{max-height:600px;-webkit-mask:none;mask:none}',
    '#phx-wn .lgx{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;margin-top:8px;padding:8px;border:0;background:none;cursor:pointer;color:#ff8a3d;font:400 10.5px/1 ' + NAS + ';letter-spacing:2px;text-transform:uppercase}#phx-wn .lgx:hover{color:#ffc04d}#phx-wn .lgx i{font-style:normal;transition:transform .3s}#phx-wn .lgp.open .lgx i{transform:rotate(180deg)}#phx-wn .lgx span:nth-child(2),#phx-wn .lgp.open .lgx span:first-child{display:none}#phx-wn .lgp.open .lgx span:nth-child(2){display:inline}',
    '#phx-wn .av.af{position:relative;overflow:hidden;background:radial-gradient(circle at 50% 35%,color-mix(in srgb,var(--c,#fd4b03) 35%,#2a160c),#140a05);border-color:var(--c,#fd4b03);box-shadow:0 0 12px -3px var(--c,#fd4b03)}#phx-wn .av.af::before{content:"";position:absolute;inset:0;background:var(--fg,none) center/cover no-repeat;opacity:.85}#phx-wn .av.af::after{content:"";position:absolute;inset:0;background:radial-gradient(circle,rgba(0,0,0,.15),rgba(0,0,0,.55) 75%)}#phx-wn .av.af b{position:relative;z-index:1;font:400 15px/1 ' + NAS + ';color:#fff;text-shadow:0 0 6px #000,0 0 12px var(--c,#fd4b03)}#phx-wn .pd .av.af b{font-size:34px}',
    '#phx-wn .pd>.cr{left:50%;top:2px;font-size:0;filter:none;transform:translateX(-50%)}#phx-wn .pd .cr img{display:block;width:78px;height:auto;filter:drop-shadow(0 0 10px rgba(255,140,30,.85));animation:phxLau 3.4s ease-in-out infinite}#phx-wn .pd.p1{padding-top:56px}',
    '@keyframes phxLau{0%,100%{filter:drop-shadow(0 0 8px rgba(255,140,30,.7));transform:scale(1)}50%{filter:drop-shadow(0 0 18px rgba(255,170,60,1));transform:scale(1.04)}}',
    '@media (max-width:760px){#phx-wn .pod{grid-template-columns:1fr;gap:12px}#phx-wn .pd.p1{order:-1}#phx-wn .pd,#phx-wn .pd.p1,#phx-wn .pd.p2,#phx-wn .pd.p3{min-height:0}}',
    '#phx-wn .stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-top:16px}',
    '#phx-wn .st{position:relative;overflow:hidden;display:flex;flex-direction:column;align-items:flex-start;gap:6px;padding:20px 18px 18px;background:linear-gradient(90deg,rgba(255,140,60,.07) 1px,transparent 1px) 0 0/22px 22px,linear-gradient(0deg,rgba(255,140,60,.07) 1px,transparent 1px) 0 0/22px 22px,radial-gradient(90% 120% at 100% 0%,rgba(253,75,3,.28),transparent 55%),linear-gradient(160deg,#241008,#0c0705);box-shadow:inset 0 0 0 1px rgba(255,140,60,.32),inset 0 -30px 40px -30px rgba(253,75,3,.35);clip-path:polygon(14px 0,100% 0,100% calc(100% - 14px),calc(100% - 14px) 100%,0 100%,0 14px)}',
    '#phx-wn .st::before{content:"";position:absolute;top:0;bottom:0;left:-40%;width:35%;pointer-events:none;background:linear-gradient(90deg,transparent,rgba(255,170,90,.14),transparent);animation:phxStSc 7s linear infinite}#phx-wn .st:nth-child(2)::before{animation-delay:-1.7s}#phx-wn .st:nth-child(3)::before{animation-delay:-3.4s}#phx-wn .st:nth-child(4)::before{animation-delay:-5.1s}',
    '#phx-wn .st::after{content:"";position:absolute;right:8px;top:8px;width:16px;height:16px;border-top:2px solid #fd4b03;border-right:2px solid #fd4b03;filter:drop-shadow(0 0 5px #fd4b03);opacity:.85}',
    '@keyframes phxStSc{0%{left:-40%}60%,100%{left:120%}}',
    '#phx-wn .st .sx{position:absolute;right:30px;top:10px;font:400 10px/1 ' + NAS + ';font-style:normal;letter-spacing:2px;color:rgba(255,170,90,.45)}',
    '#phx-wn .st .sb{position:absolute;left:0;bottom:0;width:46%;height:2px;background:linear-gradient(90deg,#fd4b03,#ffc04d 60%,transparent);box-shadow:0 0 12px #fd4b03}',
    '#phx-wn .st b{position:relative;font:400 clamp(22px,2.4vw,32px)/1 ' + NAS + ';color:#ffc04d;text-shadow:0 0 18px rgba(255,140,0,.55)}#phx-wn .st small{position:relative;color:#b9aca3;font:400 11px/1.2 ' + NAS + ';text-transform:uppercase;letter-spacing:.12em}',
    '#phx-wn .nb{display:grid;grid-template-columns:minmax(0,1fr) auto auto;align-items:center;gap:18px;margin-top:16px;padding:16px 20px;background:linear-gradient(90deg,rgba(253,75,3,.22),rgba(255,180,60,.06));box-shadow:inset 0 0 0 1px rgba(255,140,60,.55),0 0 30px -14px #fd4b03;clip-path:polygon(14px 0,100% 0,100% calc(100% - 14px),calc(100% - 14px) 100%,0 100%,0 14px)}',
    '#phx-wn .nl{display:flex;flex-direction:column;gap:5px;min-width:0}#phx-wn .nl .lv{font:700 11px/1 ' + NAS + ';letter-spacing:.12em;color:#ff4d4d;animation:phxWwFl 1.4s ease-in-out infinite}#phx-wn .nl b{font:400 18px/1.1 ' + NAS + ';letter-spacing:1px}#phx-wn .nl small{color:#d6cdc7;font-size:13px}',
    '#phx-wn .tm{display:flex;gap:8px}#phx-wn .tm span{display:flex;flex-direction:column;align-items:center;min-width:54px;padding:8px 6px;background:rgba(0,0,0,.4);box-shadow:inset 0 0 0 1px rgba(255,140,60,.4);clip-path:polygon(7px 0,100% 0,100% calc(100% - 7px),calc(100% - 7px) 100%,0 100%,0 7px)}#phx-wn .tm b{font:400 22px/1 ' + NAS + ';color:#ffc04d}#phx-wn .tm i{font-style:normal;margin-top:4px;font-size:10px;color:#a99d95;text-transform:uppercase}',
    '#phx-wn .nb button.btn{border:0;cursor:pointer;font:inherit}',
    '#phx-wn .nb .btn.vgo,.phx-wnc .tx .go{background:linear-gradient(180deg,#4fe08a,#17a34a);box-shadow:0 10px 30px -10px rgba(34,197,94,.9);animation:phxGo 2.6s ease-in-out infinite}#phx-wn .nb .btn.vgo:hover,.phx-wnc:hover .tx .go{filter:brightness(1.12)}',
    '@keyframes phxGo{0%,100%{box-shadow:0 10px 30px -10px rgba(34,197,94,.9)}50%{box-shadow:0 10px 34px -6px rgba(34,197,94,1),0 0 22px -6px #4fe08a}}',
    '.phx-vio{position:fixed;inset:0;z-index:2147483000;font-family:' + NAS + ';color:#fff;text-align:left;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(6,3,2,.72);backdrop-filter:blur(6px);opacity:0;transition:opacity .25s}.phx-vio.on{opacity:1}',
    '.phx-vio .vc{position:relative;display:grid;grid-template-columns:300px minmax(0,1fr);align-items:end;width:min(760px,100%);min-height:380px;background:radial-gradient(90% 120% at 20% 100%,rgba(253,75,3,.45),transparent 60%),linear-gradient(135deg,#2a1208,#120906 70%);box-shadow:inset 0 0 0 1px rgba(255,140,60,.55),0 40px 90px -30px #fd4b03;clip-path:polygon(22px 0,100% 0,100% calc(100% - 22px),calc(100% - 22px) 100%,0 100%,0 22px);transform:translateY(24px) scale(.96);transition:transform .35s cubic-bezier(.2,.9,.3,1.2)}.phx-vio.on .vc{transform:none}',
    '.phx-vio .vx{position:absolute;right:14px;top:10px;z-index:2;width:34px;height:34px;border:0;border-radius:50%;background:rgba(0,0,0,.45);color:#fff;font-size:22px;line-height:1;cursor:pointer}.phx-vio .vx:hover{background:#fd4b03}',
    '.phx-vio .vp{position:relative;align-self:stretch;display:flex;align-items:flex-end;justify-content:center;overflow:hidden}.phx-vio .vp img{position:relative;z-index:1;width:100%;max-height:400px;object-fit:contain;object-position:bottom;filter:drop-shadow(0 0 24px rgba(253,75,3,.55));transform:translateY(40px);opacity:0;transition:transform .6s .1s cubic-bezier(.2,.9,.3,1),opacity .5s .1s}.phx-vio.on .vp img{transform:none;opacity:1}',
    '.phx-vio .vr{position:absolute;left:50%;bottom:30px;width:250px;height:250px;margin-left:-125px;border-radius:50%;background:radial-gradient(circle,rgba(253,75,3,.55),rgba(253,75,3,0) 68%)}.phx-vio .vr.r2{background:none;box-shadow:0 0 0 1px rgba(255,170,80,.45),0 0 40px -6px #fd4b03 inset;width:220px;height:220px;margin-left:-110px;bottom:60px;animation:phxVr 6s ease-in-out infinite}',
    '@keyframes phxVr{0%,100%{transform:scale(1);opacity:.7}50%{transform:scale(1.06);opacity:1}}',
    '.phx-vio .vt{display:flex;flex-direction:column;align-items:flex-start;gap:10px;padding:34px 34px 30px 10px}.phx-vio .vch{font:700 11px/1 ' + NAS + ';letter-spacing:.14em;color:#ffb35c;padding:6px 10px;background:rgba(253,75,3,.16);box-shadow:inset 0 0 0 1px rgba(255,140,60,.5)}',
    '.phx-vio .vt h4{margin:4px 0 0;font:400 28px/1.1 ' + NAS + ';color:#fff;letter-spacing:.5px}.phx-vio .vt h4 em{font-style:normal}.phx-vio .vrole{color:#ff8a3d;font-weight:700;font-size:13px;letter-spacing:.04em;text-transform:uppercase}',
    '.phx-vio .vt p{margin:0;color:#d6cdc7;font-size:15px;line-height:1.5}.phx-vio .vt ul{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:6px}.phx-vio .vt li{position:relative;padding-left:22px;color:#fff;font-weight:700;font-size:14px}.phx-vio .vt li::before{content:"";position:absolute;left:0;top:4px;width:10px;height:10px;background:#fd4b03;transform:rotate(45deg);box-shadow:0 0 10px #fd4b03}',
    '.phx-vio .vtg{display:inline-flex;align-items:center;gap:10px;margin-top:6px}.phx-vio .vtg svg{width:20px;height:20px}.phx-vio .vat{color:#a99d95;font-size:12px}',
    '@media (max-width:720px){.phx-vio .vc{grid-template-columns:1fr;min-height:0}.phx-vio .vp{height:230px}.phx-vio .vp img{max-height:230px}.phx-vio .vr{width:190px;height:190px;margin-left:-95px;bottom:10px}.phx-vio .vr.r2{width:170px;height:170px;margin-left:-85px;bottom:24px}.phx-vio .vt{padding:16px 22px 24px;align-items:center;text-align:center}.phx-vio .vt h4{font-size:23px}}',
    '.phx-vio *{box-sizing:border-box}.phx-vio .btn{cursor:pointer;display:inline-flex;align-items:center;gap:8px;height:46px;padding:0 22px;border:0;text-decoration:none;font:400 12px/1 ' + NAS + ';letter-spacing:1.5px;color:#fff;text-transform:uppercase;clip-path:polygon(10px 0,100% 0,100% calc(100% - 10px),calc(100% - 10px) 100%,0 100%,0 10px);background:linear-gradient(180deg,#ff8b40,#e8420a);box-shadow:0 10px 30px -10px rgba(253,75,3,.9)}.phx-vio .btn:hover{filter:brightness(1.12)}.phx-vio[dir=rtl] .vt{padding:34px 10px 30px 34px;text-align:right}.phx-vio[dir=rtl] .vx{right:auto;left:14px}',
    '#phx-wn .ctr{margin-top:16px;padding:14px 18px;background:rgba(255,255,255,.03);box-shadow:inset 0 0 0 1px rgba(255,140,60,.25);clip-path:polygon(12px 0,100% 0,100% calc(100% - 12px),calc(100% - 12px) 100%,0 100%,0 12px)}',
    '#phx-wn .ch{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;font:400 12px/1 ' + NAS + ';letter-spacing:2px;color:#ff8a3d}#phx-wn .ch em{font-style:normal;color:#a99d95;font-family:' + NAS + ';letter-spacing:0}',
    '#phx-wn .cl{display:flex;flex-wrap:wrap;gap:8px}#phx-wn .cf{display:inline-flex;align-items:center;gap:7px;padding:5px 9px 5px 5px;border-radius:9px;background:rgba(0,0,0,.35);box-shadow:inset 0 0 0 1px rgba(255,255,255,.1);cursor:default;transition:box-shadow .2s,transform .2s}#phx-wn .cf:hover{transform:translateY(-2px);box-shadow:inset 0 0 0 1px #fd4b03,0 0 16px -6px #fd4b03}#phx-wn .cf img{width:30px;height:22px;border-radius:3px;object-fit:cover}#phx-wn .cf b{font-size:13px;color:#ffc04d}',
    '#phx-wn .nw{position:absolute;top:8px;right:8px;z-index:1;padding:4px 8px;border-radius:6px;font:800 10px/1 ' + NAS + ';letter-spacing:.12em;color:#fff;background:linear-gradient(90deg,#ff2d55,#ff7a00);box-shadow:0 0 14px -2px #ff2d55;animation:phxWwFl 1.6s ease-in-out infinite}',
    '#phx-wn .sr{margin-bottom:12px}#phx-wn .srch{width:100%;height:44px;padding:0 16px;border:0;outline:0;color:#fff;font-size:14px;background:rgba(0,0,0,.4);box-shadow:inset 0 0 0 1px rgba(255,140,60,.45);clip-path:polygon(10px 0,100% 0,100% calc(100% - 10px),calc(100% - 10px) 100%,0 100%,0 10px)}#phx-wn .srch:focus{box-shadow:inset 0 0 0 1px #fd4b03,0 0 18px -6px #fd4b03}',
    '#phx-wn .shl{flex-basis:100%;display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin-top:4px;color:#a99d95;font-size:13px}#phx-wn .shl a{color:#ff8a3d;font-weight:700;text-decoration:none}',
    '@media (max-width:860px){#phx-wn .stats{grid-template-columns:repeat(2,minmax(0,1fr))}#phx-wn .nb{grid-template-columns:1fr}#phx-wn .tm{justify-content:flex-start}}',
    '#phx-wn .full{display:none}#phx-wn.m-rate .hero,#phx-wn.m-rate .cols{display:none}#phx-wn.m-rate .full{display:block}',
    '#phx-wn .full .rc{position:static}#phx-wn .full .th,#phx-wn .full .rw{grid-template-columns:40px minmax(0,1fr) 70px 110px}#phx-wn .full .av{width:44px;height:44px}#phx-wn .full .rw .nm{font-size:15px}',
    '#phx-wn .lg{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;margin:0 0 14px;color:#8d837c;font-size:11.5px}#phx-wn .lg span{display:inline-flex;align-items:center;gap:6px}',
    /* rarity */
    '.rb{position:relative;display:inline-flex;align-items:center;gap:5px;padding:5px 10px 5px 9px;border-radius:0;font:400 9.5px/1 ' + NAS + ';letter-spacing:.12em;text-transform:uppercase;color:color-mix(in srgb,var(--c) 45%,#fff);background:linear-gradient(135deg,color-mix(in srgb,var(--c) 38%,#140904),rgba(14,8,5,.92) 70%);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--c) 80%,transparent),inset 0 0 12px -4px var(--c);filter:drop-shadow(0 0 6px color-mix(in srgb,var(--c) 55%,transparent));clip-path:polygon(6px 0,100% 0,100% calc(100% - 6px),calc(100% - 6px) 100%,0 100%,0 6px);text-shadow:0 0 8px color-mix(in srgb,var(--c) 70%,transparent);white-space:nowrap}',
    '.rb::after{content:"";position:absolute;right:0;top:0;width:6px;height:6px;background:var(--c);clip-path:polygon(0 0,100% 0,100% 100%)}',
    '.rb-phoenix,.tc-phoenix{--c:#ff9d1a}.rb-phoenix{color:#ffe9a8;background:linear-gradient(90deg,rgba(255,224,102,.35),rgba(255,138,0,.28),rgba(255,61,0,.3),rgba(255,224,102,.35)) 0 0/300% 100%,#140904;animation:phxRbF 3s linear infinite}@keyframes phxRbF{to{background-position:300% 0}}',
    '.rb-mythic,.tc-mythic{--c:#ff3b3b}.rb-legend,.tc-legend{--c:#ff8a1a}.rb-epic,.tc-epic{--c:#b45cff}.rb-rare,.tc-rare{--c:#3d9bff}.rb-unc,.tc-unc{--c:#2fb760}.rb-com,.tc-com{--c:#8d8d8d}',
    '#phx-wn .cd.tc-phoenix,#phx-wn .cd.tc-mythic,#phx-wn .cd.tc-legend,#phx-wn .cd.tc-epic,#phx-wn .cd.tc-rare,#phx-wn .cd.tc-unc{border-color:var(--c)}#phx-wn .cd.tc-phoenix,#phx-wn .cd.tc-mythic{box-shadow:0 0 22px -8px var(--c)}',
    /* detail */
    '#phx-wn .dt{position:fixed;inset:0;z-index:9;background:rgba(0,0,0,.86);display:flex;align-items:center;justify-content:center;padding:16px}',
    '#phx-wn .dt .bx{display:grid;grid-template-columns:minmax(0,420px) minmax(0,1fr);gap:24px;max-width:980px;width:100%;max-height:calc(100vh - 32px);overflow:auto;background:linear-gradient(160deg,#1c0e08,#0c0705);border:1px solid rgba(253,75,3,.45);border-radius:20px;padding:20px;box-shadow:0 30px 80px -30px rgba(253,75,3,.6)}',
    '#phx-wn .dt .im{aspect-ratio:4/5;width:100%;border-radius:14px}',
    '#phx-wn .dt .k{font:400 11px/1 ' + NAS + ';letter-spacing:3px;color:#fd4b03;margin-bottom:10px}',
    '#phx-wn .dt h3{margin:0 0 8px;font:400 26px/1.2 ' + NAS + ';display:flex;align-items:center;gap:10px;flex-wrap:wrap}#phx-wn .dt h3 .fl{width:28px;height:20px}',
    '#phx-wn .dt .pz{position:relative;overflow:hidden;display:inline-flex;align-items:center;gap:10px;vertical-align:middle;margin:8px 12px 14px 0;padding:11px 20px 11px 14px;clip-path:polygon(12px 0,100% 0,100% calc(100% - 12px),calc(100% - 12px) 100%,0 100%,0 12px);background:radial-gradient(120% 140% at 0% 0%,rgba(255,176,46,.32),transparent 60%),linear-gradient(135deg,#2b1406,#120804);box-shadow:inset 0 0 0 1px rgba(255,190,80,.75),inset 0 0 26px -6px rgba(255,140,0,.55);font:400 28px/1 ' + NAS + ';letter-spacing:1.5px;color:#ffd27a;text-shadow:0 0 18px rgba(255,150,0,.7),0 2px 0 rgba(120,50,0,.9)}',
    '#phx-wn .dt .pz::before{content:"";flex:none;width:30px;height:30px;background:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27%3E%3Cpath fill=%27%23ffc531%27 d=%27M7 3h10v2h3v3a4 4 0 0 1-4 4h-.3A5 5 0 0 1 13 14.9V17h3v4H8v-4h3v-2.1A5 5 0 0 1 8.3 12H8a4 4 0 0 1-4-4V5h3zm0 4H6v1a2 2 0 0 0 1 1.7zm10 0v2.7A2 2 0 0 0 18 8V7z%27/%3E%3C/svg%3E") center/contain no-repeat;filter:drop-shadow(0 0 8px rgba(255,170,0,.8))}',
    '#phx-wn .dt .pz::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(105deg,transparent 35%,rgba(255,230,160,.28) 50%,transparent 65%);background-size:260% 100%;animation:phxPdSh 7s ease-in-out infinite}',
    '#phx-wn .dt .ev{font-weight:700;color:#fff;margin-bottom:4px}#phx-wn .dt .d{color:#9d938c;font-size:13px;margin-bottom:12px}',
    '#phx-wn .dt p{color:#d6cdc7;line-height:1.6;font-size:15px;margin:0 0 12px}',
    '#phx-wn .dt .ty{margin:14px 0 12px;padding:14px 16px;border-radius:14px;background:linear-gradient(135deg,rgba(253,75,3,.16),rgba(255,180,70,.06));border:1px solid rgba(253,75,3,.4);color:#fff;font-size:15px;line-height:1.55}',
    '#phx-wn .dt .ty b{display:block;font:800 11px/1 ' + NAS + ';letter-spacing:2.5px;text-transform:uppercase;color:#fd4b03;margin-bottom:8px}#phx-wn .dt .ty small{display:block;margin-top:8px;color:#ffb98a;font-size:12px;font-weight:700}',
    '#phx-wn .dt .bt{display:flex;gap:10px;flex-wrap:wrap;margin-top:8px}',
    /* responsive */
    '@media (max-width:1050px){#phx-wn .cols{grid-template-columns:1fr}#phx-wn .rc{position:static}}',
    '@media (max-width:860px){#phx-wn .hero{grid-template-columns:1fr;padding:26px 20px}#phx-wn .fan{height:300px;margin-top:6px}#phx-wn .fan .c{width:170px}#phx-wn .fan .c2{width:196px;left:calc(50% - 98px)}#phx-wn .fan .c1{left:calc(50% - 205px)}#phx-wn .fan .c3{left:calc(50% + 35px)}}',
    '@media (max-width:760px){#phx-wn .top{grid-template-columns:auto 1fr auto;padding:0 12px}#phx-wn .lo img{height:24px}#phx-wn .tb{justify-content:center;gap:18px}#phx-wn .in{padding:14px 12px 50px}#phx-wn .gr{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}#phx-wn .dt .bx{grid-template-columns:1fr;padding:14px}#phx-wn .full .th,#phx-wn .full .rw{grid-template-columns:30px minmax(0,1fr) 40px 84px}}',
    'html.phx-wn-on,html.phx-wn-on body{overflow:hidden!important}#phx-wn,#phx-wn .dt .bx,.phx-vio{overscroll-behavior:contain}',
    /* 08.12.2026: phones — the page under the tab no longer scrolls instead of the tab; lighter effects; the Violetta window scrolls when the screen is low */
    '@media (max-width:760px){.phx-vio{overflow-y:auto;align-items:flex-start;-webkit-overflow-scrolling:touch}.phx-vio .vc{margin:auto 0}#phx-wn .lk{-webkit-backdrop-filter:none!important;backdrop-filter:none!important;background:rgba(10,6,4,.85)!important}#phx-wn .fan .emb,#phx-wn .st::before{display:none!important}}',
    /* cabinet: winner of the day */
    '.phx-wnd{position:relative;margin:14px 0 0;border-radius:16px;overflow:hidden;background:linear-gradient(160deg,#1f0f08,#0c0705);border:1px solid var(--c,#fd4b03);box-shadow:0 0 0 1px rgba(0,0,0,.4),0 18px 40px -22px var(--c,#fd4b03);cursor:pointer;color:#fff;font-family:' + NAS + ';transition:transform .25s,box-shadow .25s}',
    '.phx-wnd:hover{transform:translateY(-3px);box-shadow:0 0 0 1px rgba(0,0,0,.4),0 22px 46px -18px var(--c,#fd4b03)}',
    '.phx-wnd .k{display:flex;align-items:center;gap:7px;padding:11px 12px 10px;font:400 9.5px/1 ' + NAS + ';letter-spacing:2.2px;color:#ff8a3d}.phx-wnd .k svg{width:15px;height:15px;color:#ffc531}.phx-wnd .k em{margin-left:auto;font-style:normal;color:#8d837c;letter-spacing:1px}',
    '.phx-wnd .ph{position:relative;margin:0 8px;border-radius:12px;overflow:hidden;box-shadow:inset 0 0 0 1px rgba(255,255,255,.08)}',
    '.phx-wnd .im{aspect-ratio:4/5;width:100%;transition:transform .5s;image-rendering:auto}.phx-wnd:hover .im{transform:scale(1.04)}',
    'html.phx-wn-on #phx-zoom{visibility:hidden!important}#phx-wn.ul{border-left:1px solid rgba(253,75,3,.25);border-top-left-radius:14px}' +
    '.phx-wnd.phx-full .im{aspect-ratio:640/865;background-size:100% 100%!important;background-position:center!important}.phx-wnd.phx-full .ov{display:none}.phx-wnd.phx-full .ph>.rb{top:auto;bottom:8px;left:50%;transform:translateX(-50%) scale(.85);white-space:nowrap}' +
    '.phx-wnd .ph>.rb{position:absolute;top:8px;left:8px;z-index:1}',
    '.phx-wnd .ov{position:absolute;left:0;right:0;bottom:0;padding:34px 10px 10px;background:linear-gradient(180deg,transparent,rgba(8,4,2,.92) 55%)}',
    '.phx-wnd .nm{font-weight:800;font-size:13.5px;display:flex;gap:6px;align-items:center;text-shadow:0 1px 3px #000}.phx-wnd .nm span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.phx-wnd .fl{width:18px;height:13px;border-radius:2px;flex:none}',
    '.phx-wnd .pz{margin-top:3px;font:400 17px/1.1 ' + NAS + ';color:#ffc04d;text-shadow:0 0 14px rgba(255,140,0,.6)}',
    '.phx-wnd .tx{padding:9px 12px 12px}.phx-wnd .ev{color:#a99d95;font-size:11px;line-height:1.35}',
    '.phx-wnd .al{display:flex;align-items:center;justify-content:center;margin-top:10px;height:32px;border-radius:9px;background:rgba(253,75,3,.14);border:1px solid rgba(253,75,3,.45);color:#ffb27a;font-size:11.5px;font-weight:800;letter-spacing:.04em}.phx-wnd .al:hover{background:rgba(253,75,3,.3);color:#fff}',
    '.phx-wnc{position:relative;margin:14px 0 0;border-radius:16px;overflow:hidden;cursor:pointer;color:#fff;font-family:' + NAS + ';background:radial-gradient(120% 70% at 50% 38%,rgba(253,75,3,.38),transparent 62%),linear-gradient(160deg,#2a1208,#0c0705);border:1px solid #fd4b03;box-shadow:0 18px 40px -22px #fd4b03;transition:transform .25s,box-shadow .25s}.phx-wnc:hover{transform:translateY(-3px);box-shadow:0 22px 46px -16px #fd4b03}',
    '.phx-wnc .k{display:flex;align-items:center;gap:7px;padding:11px 12px 0;font:400 9.5px/1 ' + NAS + ';letter-spacing:2.2px;color:#ff8a3d}.phx-wnc .k em{margin-left:auto;font-style:normal;font:700 9.5px/1 ' + NAS + ';letter-spacing:.14em;color:#ff4d4d;animation:phxWcL 1.4s ease-in-out infinite}.phx-wnc .k em::before{content:"● "}',
    '@keyframes phxWcL{0%,100%{opacity:1}50%{opacity:.35}}',
    '.phx-wnc .ph{position:relative;height:210px;display:flex;align-items:flex-end;justify-content:center;overflow:hidden}.phx-wnc .gl{position:absolute;left:50%;bottom:18px;width:170px;height:170px;margin-left:-85px;border-radius:50%;box-shadow:0 0 0 1px rgba(255,170,80,.45),inset 0 0 40px -6px #fd4b03;background:radial-gradient(circle,rgba(253,75,3,.5),rgba(253,75,3,0) 70%);animation:phxVr 6s ease-in-out infinite}',
    '.phx-wnc .ph img{position:relative;z-index:1;height:200px;width:auto;max-width:100%;object-fit:contain;filter:drop-shadow(0 0 16px rgba(253,75,3,.5));transform:scaleX(-1);transition:transform .5s}.phx-wnc:hover .ph img{transform:scaleX(-1) scale(1.04)}',
    '.phx-wnc .ph .nmv{position:absolute;left:0;right:0;bottom:0;z-index:2;padding:26px 10px 8px;text-align:center;background:linear-gradient(180deg,transparent,rgba(8,4,2,.94) 60%)}.phx-wnc .nmv b{display:block;font:400 14px/1.15 ' + NAS + ';letter-spacing:.5px}.phx-wnc .nmv small{display:block;margin-top:3px;color:#ff8a3d;font:400 9.5px/1.3 ' + NAS + ';letter-spacing:.08em;text-transform:uppercase}',
    '.phx-wnc .tx{padding:10px 12px 12px}.phx-wnc ul{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:5px}.phx-wnc li{position:relative;padding-left:16px;font-size:11.5px;font-weight:700;line-height:1.3}.phx-wnc li::before{content:"";position:absolute;left:1px;top:4px;width:7px;height:7px;background:#fd4b03;transform:rotate(45deg);box-shadow:0 0 8px #fd4b03}',
    '.phx-wnc .tl{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:10px;padding:7px 9px;background:rgba(0,0,0,.35);box-shadow:inset 0 0 0 1px rgba(255,140,60,.35);border-radius:8px}.phx-wnc .tl small{color:#a99d95;font-size:10px;text-transform:uppercase;letter-spacing:.06em}.phx-wnc .tt{font:400 14px/1 ' + NAS + ';color:#ffc04d;letter-spacing:1px;white-space:nowrap}',
    '.phx-wnc .go{display:flex;align-items:center;justify-content:center;margin-top:10px;height:36px;font:400 10.5px/1 ' + NAS + ';letter-spacing:1.3px;text-transform:uppercase;color:#fff;background:linear-gradient(180deg,#ff8b40,#e8420a);box-shadow:0 8px 22px -10px rgba(253,75,3,.9);clip-path:polygon(8px 0,100% 0,100% calc(100% - 8px),calc(100% - 8px) 100%,0 100%,0 8px)}',
    '@media (max-width:999px){.phx-wnc{display:none!important}}',
    '#phx-wn .ctr{display:none!important}',
    '.phx-wnh{position:fixed;z-index:2147483200;width:300px;height:176px;pointer-events:none}',
    '.phx-wnh::before{content:"";position:absolute;left:50%;top:40%;width:260px;height:160px;margin:-80px 0 0 -130px;border-radius:50%;background:radial-gradient(closest-side,rgba(253,75,3,.45),transparent);filter:blur(6px);opacity:0;transition:opacity .25s}.phx-wnh.on::before{opacity:1}',
    '.phx-wnh .wc{position:absolute;top:6px;left:50%;width:104px;aspect-ratio:4/5;margin-left:-52px;border-radius:10px;border:2px solid var(--c,rgba(255,170,80,.85));box-shadow:0 14px 30px -8px rgba(0,0,0,.85),0 0 22px -4px var(--c,#fd4b03);opacity:0;transform:translateY(-14px) scale(.7);transition:transform .38s cubic-bezier(.2,.9,.3,1.3),opacity .25s}',
    '.phx-wnh.on .w0{opacity:1;transform:translateX(-84px) translateY(14px) rotate(-14deg) scale(.88)}.phx-wnh.on .w2{opacity:1;transform:translateX(84px) translateY(14px) rotate(14deg) scale(.88);transition-delay:.08s}.phx-wnh.on .w1{opacity:1;z-index:1;transform:none;transition-delay:.04s}',
    '.phx-wnh b{position:absolute;left:50%;bottom:0;transform:translateX(-50%);white-space:nowrap;padding:5px 12px;font:400 10px/1 ' + NAS + ';letter-spacing:2px;text-transform:uppercase;color:#fff;background:linear-gradient(180deg,#ff8b40,#e8420a);clip-path:polygon(6px 0,100% 0,100% calc(100% - 6px),calc(100% - 6px) 100%,0 100%,0 6px);opacity:0;transition:opacity .3s .1s}.phx-wnh.on b{opacity:1}',
    '.phx-scr{color:#ff8a3d!important;text-shadow:0 0 8px rgba(253,75,3,.6)}.phx-scr *{color:inherit!important}',
    '.phx-hz{opacity:0!important}.phx-hin{animation:phxHoloC 1.8s cubic-bezier(.22,.8,.25,1) both}.phx-hfx{position:absolute;left:0;top:0;width:100%;height:100%;z-index:5;pointer-events:none;transition:opacity .7s}',
    '.phx-hsm{overflow:hidden;animation:phxHoloD 2s cubic-bezier(.45,.05,.35,1) both}@keyframes phxHoloD{0%{opacity:0;filter:brightness(.1) saturate(.4)}35%{opacity:.35;filter:brightness(.35) saturate(.6)}70%{opacity:.85;filter:brightness(.75) saturate(.9)}100%{opacity:1;filter:none}}.phx-hfx{border-radius:inherit}@keyframes phxHoloS{0%{opacity:0;filter:brightness(2.2) saturate(0) blur(2px)}40%{opacity:.45;filter:brightness(1.8) saturate(.3) blur(1px)}75%{opacity:.9;filter:brightness(1.25) saturate(.8) blur(0)}100%{opacity:1;filter:none}}',
    '@keyframes phxHoloC{0%{opacity:.2;clip-path:inset(100% 0 0 0);filter:brightness(2.4) saturate(0)}30%{opacity:.6;clip-path:inset(55% 0 0 0);filter:brightness(2) saturate(.25)}55%{opacity:.85;clip-path:inset(0 0 0 0);filter:brightness(1.55) saturate(.6)}65%{opacity:.6}75%{opacity:.95}85%{opacity:.8}100%{opacity:1;clip-path:inset(0 0 0 0);filter:none}}',
    /* 08.12.2026: performance — only transform/opacity are animated (no moving `left`, blur filters, blend modes or pulsing shadows), so nothing stutters */
    '#phx-wn .st::before{left:0!important;width:35%;transform:translateX(-130%);animation:phxStSc2 7s linear infinite!important;will-change:transform}@keyframes phxStSc2{0%{transform:translateX(-130%)}60%,100%{transform:translateX(330%)}}',
    '#phx-wn .rw::after,#phx-wn .pd::after{mix-blend-mode:normal!important}#phx-wn .rw.g1::after,#phx-wn .rw.g2::after,#phx-wn .rw.g3::after{animation:none!important}',
    '#phx-wn .pfire .fl1,#phx-wn .pfire .fl2{filter:none!important;will-change:transform,opacity}#phx-wn .pd{animation:none!important}',
    '#phx-wn .nb .btn.vgo,.phx-wnc .tx .go{animation:none!important}',
    /* 10.12.2026: 129 cards were too heavy for the video card on big screens (a blur behind every like button) — cards and the cabinet column vanished on hover;
       now no background blur on the like buttons, and cards outside the screen are not drawn at all until scrolled to */
    '#phx-wn .lk{-webkit-backdrop-filter:none!important;backdrop-filter:none!important;background:rgba(12,7,4,.78)!important}#phx-wn .gr>.cd{content-visibility:auto;contain-intrinsic-size:auto 420px}',
    /* 10.12.2026: «Участвовать» / «Join now» — a glow that winks twice every few seconds plus a light sweep (opacity/transform only) */
    '.phx-wnc .tx .go,#phx-wn .nb .btn.vgo{position:relative;overflow:hidden}'+
    '.phx-wnc .tx .go::after,#phx-wn .nb .btn.vgo::after,.phx-vio .btn.vtg::after{content:"";position:absolute;left:0;top:0;right:0;bottom:0;pointer-events:none;background:radial-gradient(120% 160% at 50% 50%,rgba(225,255,235,.5),rgba(110,255,165,.2) 45%,transparent 72%);opacity:0;animation:phxWink 3.4s ease-in-out infinite;will-change:opacity}'+
    '.phx-wnc .tx .go::before,#phx-wn .nb .btn.vgo::before,.phx-vio .btn.vtg::before{content:"";position:absolute;top:0;bottom:0;left:0;width:38%;pointer-events:none;background:linear-gradient(105deg,transparent,rgba(255,255,255,.5),transparent);transform:translateX(-160%) skewX(-18deg);animation:phxSweep 3.4s ease-in-out infinite;will-change:transform}'+
    '@keyframes phxWink{0%,60%,100%{opacity:0}64%{opacity:1}68%{opacity:.12}72%{opacity:1}82%{opacity:0}}@keyframes phxSweep{0%,48%{transform:translateX(-160%) skewX(-18deg)}64%,100%{transform:translateX(330%) skewX(-18deg)}}',
    '#phx-wn .pd .cr img{filter:drop-shadow(0 0 12px rgba(255,150,40,.9))!important;animation:phxLau2 3.4s ease-in-out infinite!important;will-change:transform,opacity}@keyframes phxLau2{0%,100%{transform:scale(1);opacity:.88}50%{transform:scale(1.04);opacity:1}}',
    '#phx-wn .st,#phx-wn .pd,#phx-wn .cd,#phx-wn .rw{contain:paint}',
    '#phx-wn .cd .hf{position:absolute;left:0;right:0;top:0;bottom:0;z-index:2;pointer-events:none;overflow:hidden}',
    '#phx-wn .cd .hf i{position:absolute;opacity:0;animation:phxHf linear infinite;will-change:transform,opacity}#phx-wn .cd .hf svg{display:block;width:100%;height:100%;fill:#ff3b5c;filter:drop-shadow(0 0 6px rgba(255,59,92,.85))}#phx-wn .cd .hf i:nth-child(3n) svg{fill:#ff7a90}#phx-wn .cd .hf i:nth-child(4n) svg{fill:#ff2d55}',
    '@keyframes phxHf{0%{transform:translate(0,0) scale(.4);opacity:0}8%{transform:translate(0,-8px) scale(.9);opacity:1}35%{transform:translate(calc(var(--dx) * .35),calc(var(--up) * .35)) scale(1) rotate(8deg);opacity:.95}70%{transform:translate(calc(var(--dx) * .75),calc(var(--up) * .7)) scale(1.05) rotate(-6deg);opacity:.5}100%{transform:translate(var(--dx),var(--up)) scale(1.1) rotate(4deg);opacity:0}}',
    '@media (prefers-reduced-motion:reduce){#phx-wn .cd .hf{display:none}}',
    '#phx-wn .dt .pim0{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;overflow:hidden;background:radial-gradient(circle at 50% 40%,color-mix(in srgb,var(--c,#fd4b03) 35%,#2a160c),#0c0705 75%)}#phx-wn .dt .pim0::before{content:"";position:absolute;inset:0;background:var(--fg,none) center/cover no-repeat;opacity:.35}#phx-wn .dt .pim0 b{position:relative;width:150px;height:150px;border-radius:50%;display:flex;align-items:center;justify-content:center;font:400 72px/1 ' + NAS + ';color:#fff;background:rgba(0,0,0,.45);box-shadow:0 0 0 3px var(--c,#fd4b03),0 0 40px -6px var(--c,#fd4b03);text-shadow:0 0 18px var(--c,#fd4b03)}#phx-wn .dt .pim0 small{position:relative;color:#d6cdc7;font:400 11px/1 ' + NAS + ';letter-spacing:2px;text-transform:uppercase}',
    '#phx-wn .dt .rl{list-style:none;margin:6px 0 4px;padding:0;display:flex;flex-direction:column;gap:6px}#phx-wn .dt .rl li{display:flex;justify-content:space-between;gap:12px;padding:9px 12px;border-radius:10px;background:rgba(255,255,255,.04);box-shadow:inset 0 0 0 1px rgba(255,140,60,.25);font-size:14px;color:#d6cdc7}#phx-wn .dt .rl b{font:400 15px/1.2 ' + NAS + ';color:#ffc04d;white-space:nowrap}',
    '#phx-wn:not(.lkok) .lk{display:none!important}',
    '#phx-wn .lk{position:absolute;right:8px;top:-42px;z-index:3;display:inline-flex;align-items:center;gap:6px;height:30px;padding:0 11px 0 9px;border-radius:15px;cursor:pointer;color:#fff;background:rgba(10,6,4,.72);box-shadow:inset 0 0 0 1px rgba(255,255,255,.18),0 6px 16px -6px #000;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px);transition:transform .2s,background .2s;user-select:none}',
    '#phx-wn .lk:hover{transform:scale(1.06);background:rgba(30,10,10,.85)}#phx-wn .lk svg{width:17px;height:17px;fill:none;stroke:#fff;stroke-width:2;transition:fill .2s,stroke .2s}#phx-wn .lk b{font:400 12px/1 ' + NAS + ';letter-spacing:.5px}',
    '#phx-wn .lk.on svg{fill:#ff3b5c;stroke:#ff3b5c;filter:drop-shadow(0 0 6px rgba(255,59,92,.8))}#phx-wn .lk.on{box-shadow:inset 0 0 0 1px rgba(255,59,92,.65),0 0 16px -4px rgba(255,59,92,.8)}',
    '#phx-wn .lk.pop svg{animation:phxLkPop .45s cubic-bezier(.3,1.6,.5,1)}@keyframes phxLkPop{0%{transform:scale(.6)}60%{transform:scale(1.35)}100%{transform:scale(1)}}',
    '#phx-wn .dt .lk{position:relative;top:auto;right:auto;height:46px;padding:0 18px;border-radius:0;clip-path:polygon(10px 0,100% 0,100% calc(100% - 10px),calc(100% - 10px) 100%,0 100%,0 10px)}#phx-wn .dt .lk svg{width:20px;height:20px}#phx-wn .dt .lk b{font-size:14px}',
    /* 11.12.2026: the Telegram button says «Участвовать» (join) and is green, like the other join buttons */
    '.phx-vio .btn.vtg{position:relative;overflow:hidden;background:linear-gradient(180deg,#34f08c,#12a85a)!important;color:#04170b!important;font-weight:700;box-shadow:0 0 0 1px rgba(120,255,180,.55),0 8px 26px -6px rgba(46,230,130,.65)!important;animation:phxVgW 3.4s ease-in-out infinite}' +
    '@keyframes phxVgW{0%,60%,100%{box-shadow:0 0 0 1px rgba(120,255,180,.55),0 8px 26px -6px rgba(46,230,130,.65)}64%,72%{box-shadow:0 0 0 1px rgba(160,255,200,.9),0 0 34px 4px rgba(46,230,130,.85)}68%{box-shadow:0 0 0 1px rgba(120,255,180,.55),0 8px 26px -6px rgba(46,230,130,.4)}}' +
    '.phx-vio .vcd{margin:2px 0 14px}.phx-vio .vcl{display:block;margin-bottom:7px;font:400 10.5px/1 ' + NAS + ';letter-spacing:2.2px;text-transform:uppercase;color:#ff8a3d}' +
    '.phx-vio .vcn{display:flex;align-items:center;gap:6px}.phx-vio .vcn b{min-width:52px;padding:8px 6px 6px;text-align:center;font:400 34px/1 ' + NAS + ';color:#fff;border-radius:10px;background:linear-gradient(180deg,rgba(253,90,20,.28),rgba(40,14,4,.85));border:1px solid rgba(255,150,70,.55);box-shadow:0 0 18px rgba(253,75,3,.35),inset 0 1px 0 rgba(255,255,255,.18);text-shadow:0 0 14px rgba(255,140,40,.8)}' +
    '.phx-vio .vcn i{font-style:normal;font:400 26px/1 ' + NAS + ';color:#ff8a3d;animation:phxVcB 1s steps(2) infinite}@keyframes phxVcB{50%{opacity:.35}}' +
    '@media (max-width:760px){.phx-vio .vcn b{min-width:42px;font-size:26px}.phx-vio .vcn i{font-size:20px}}',
    '@media (max-width:999px){.phx-wnd{display:none!important}}'
  ].join('\n');
  document.head.appendChild(css);

  var ov = null, cur = 'all', mode = 'gal';
  var cats = ['all', 'ch', 'gw', 'chat', 'award', 'game'];
  var ICO = { all: '✨', ch: '🏆', gw: '🎁', chat: '💬', award: '👑', game: '🎮' };
  var tName = function (p) { return p ? tLabel(p.t) : ''; };
  /* 08.12.2026: glowing embers / ash rising behind the hero cards (CSS only, fixed pseudo-random layout) */
  var embers = function () {
    var h = '<div class="emb" aria-hidden="true">', r = 7;
    var rnd = function () { r = (r * 9301 + 49297) % 233280; return r / 233280; };
    for (var k = 0; k < 22; k++) {
      var ash = k % 5 === 4, sz = ash ? 3 + rnd() * 3 : 2 + rnd() * 4, x = 4 + rnd() * 92, dur = 5 + rnd() * 6, del = -rnd() * 11, dx = (rnd() - .5) * 80;
      h += '<i class="' + (ash ? 'as' : 'ek') + '" style="left:' + x.toFixed(1) + '%;width:' + sz.toFixed(1) + 'px;height:' + sz.toFixed(1) + 'px;--dx:' + dx.toFixed(0) + 'px;animation-duration:' + dur.toFixed(1) + 's;animation-delay:' + del.toFixed(1) + 's"></i>';
    }
    return h + '</div>';
  };
  /* 08.12.2026: podium cards burn in their rarity colour — flickering flame at the bottom + embers and ash rising inside the card */
  var fireP = function (k) {
    var h = '<div class="pfire" aria-hidden="true"><i class="fl1"></i><i class="fl2"></i>', r = 11 + k * 37;
    var rnd = function () { r = (r * 9301 + 49297) % 233280; return r / 233280; };
    for (var j = 0; j < 12; j++) {
      var ash = j % 4 === 3, sz = ash ? 3 + rnd() * 3 : 2 + rnd() * 3.5, x = 3 + rnd() * 94, dur = 4.5 + rnd() * 5, del = -rnd() * 9.5, dx = (rnd() - .5) * 60;
      h += '<i class="' + (ash ? 'as' : 'pe') + '" style="left:' + x.toFixed(1) + '%;width:' + sz.toFixed(1) + 'px;height:' + sz.toFixed(1) + 'px;--dx:' + dx.toFixed(0) + 'px;animation-duration:' + dur.toFixed(1) + 's;animation-delay:' + del.toFixed(1) + 's"></i>';
    }
    return h + '</div>';
  };
  /* 08.12.2026: the site's own menu inside the «Победители» top bar — a click closes the tab and clicks the real menu link */
  var SNA = [];
  var siteNav = function () {
    SNA = [];
    var ul = document.querySelector('ul.cabMenuList'), cab = !!(ul && ul.querySelector('a'));
    if (!cab) { var n = -1; ul = null; [].forEach.call(document.querySelectorAll('ul.menuList'), function (u) { if (u.closest('#phx-wn')) return; var k = u.querySelectorAll(':scope > li').length + (u.querySelector('.phx-wnl') ? 100 : 0); if (k > n) { n = k; ul = u; } }); }
    if (!ul) return '';
    return [].map.call(ul.querySelectorAll(':scope > li'), function (li) {
      var a = li.querySelector('a'); if (!a) return '';
      var tx = (a.__phxTx || a.textContent || '').replace(/\s+/g, ' ').trim(); if (!tx) return '';
      var ic = a.querySelector('.cabIcon, .phx-ni, .phx-lnc'), k = SNA.push(a) - 1;
      return '<a href="' + esc(a.getAttribute('href') || '#') + '" data-k="' + k + '"' + (a.classList.contains('phx-wnl') ? ' class="on"' : '') + ' onclick="return false">' + (ic ? '<i class="si">' + ic.innerHTML + '</i>' : '') + '<span>' + esc(tx) + '</span></a>';
    }).join('');
  };
  /* 08.12.2026: a short line about every rank in the legend */
  var TDR = { phoenix: 'Легенды PHOINEXES — вершина общего рейтинга, самые крупные призы компании.', mythic: 'Элита лидеров: призы от $10,000 за сильные результаты структуры.', legend: 'Сильные лидеры с крупными призами в челленджах и наградах.', epic: 'Стабильные победы в челленджах и заметный рост структуры.', rare: 'Заметный результат: призы в конкурсах и челленджах компании.', unc: 'Первые серьёзные призы — хороший старт в рейтинге.', com: 'Победители розыгрышей, чата и игры TAP.' };
  var TDE = { phoenix: 'PHOINEXES legends — the top of the overall rating with the biggest company prizes.', mythic: 'Elite leaders: $10,000+ in prizes for strong structure results.', legend: 'Strong leaders with big prizes in challenges and awards.', epic: 'Steady challenge wins and noticeable structure growth.', rare: 'A notable result: prizes in company contests and challenges.', unc: 'First solid prizes — a good start in the rating.', com: 'Winners of giveaways, the chat and the TAP game.' };
  /* 08.12.2026: likes on the winners' pictures — stored on our server (api.phoinexes.app/likes), one like per device; the gallery is sorted by likes */
  var LKAPI = 'https://api.phoinexes.app/likes/';
  var LK = { n: {}, mine: {}, ok: false };
  var devId = function () {
    var d = '';
    try { d = localStorage.getItem('phxDev') || ''; } catch (e) {}
    if (!/^[A-Za-z0-9_-]{8,64}$/.test(d)) { d = ''; for (var q = 0; q < 20; q++) d += 'abcdefghijklmnopqrstuvwxyz0123456789'.charAt(Math.floor(Math.random() * 36)); try { localStorage.setItem('phxDev', d); } catch (e) {} }
    return d;
  };
  var lkLoad = function (cb) {
    try { fetch(LKAPI + 'all?dev=' + devId(), { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (j) { LK.n = j.n || {}; LK.mine = {}; (j.mine || []).forEach(function (c) { LK.mine[c] = 1; }); LK.ok = true; if (cb) cb(); }).catch(function () {}); } catch (e) {}
  };
  var lkBtn = function (i) { var n = LK.n[i] || 0; return '<span role="button" tabindex="0" class="lk' + (LK.mine[i] ? ' on' : '') + '" data-lk="' + i + '" aria-label="Like"><svg viewBox="0 0 24 24"><path d="M12 20.5s-7.2-4.4-9.2-8.9C1.4 8.3 3.5 5 6.7 5c2 0 3.4 1.1 4.3 2.5.9-1.4 2.3-2.5 4.3-2.5 3.2 0 5.3 3.3 3.9 6.6-2 4.5-9.2 8.9-9.2 8.9z"/></svg><b>' + n + '</b></span>'; };
  var lkPaint = function () { if (!ov) return; [].forEach.call(ov.querySelectorAll('.lk[data-lk]'), function (b) { var i = b.getAttribute('data-lk'); b.classList.toggle('on', !!LK.mine[i]); b.querySelector('b').textContent = LK.n[i] || 0; }); lkFly(); };
  /* 08.12.2026: hearts fly up from the 3 most liked pictures (more than 6 likes) — the more likes, the more hearts */
  var HSVG = '<svg viewBox="0 0 24 24"><path d="M12 20.5s-7.2-4.4-9.2-8.9C1.4 8.3 3.5 5 6.7 5c2 0 3.4 1.1 4.3 2.5.9-1.4 2.3-2.5 4.3-2.5 3.2 0 5.3 3.3 3.9 6.6-2 4.5-9.2 8.9-9.2 8.9z"/></svg>';
  var lkFly = function () {
    if (!ov) return;
    var cards = [].slice.call(ov.querySelectorAll('.gr .cd'));
    var top = cards.map(function (c) { return [c, LK.n[c.getAttribute('data-i')] || 0]; }).filter(function (x) { return x[1] > 6; }).sort(function (a, b) { return b[1] - a[1]; }).slice(0, 3);
    cards.forEach(function (c) { var f = c.querySelector('.hf'); if (f && !top.some(function (x) { return x[0] === c; })) f.remove(); });
    top.forEach(function (x) {
      var c = x[0], n = Math.min(4 + Math.floor((x[1] - 6) / 2), 22), f = c.querySelector('.hf');
      if (f && +f.getAttribute('data-n') === n) return;
      if (f) f.remove();
      /* the hearts start from the like button itself and rise to the top of the picture */
      var lb = c.querySelector('.lk'), cr = c.getBoundingClientRect(), lr = lb ? lb.getBoundingClientRect() : null;
      var ox = lr && lr.width ? lr.left - cr.left + 17 : cr.width - 40, oy = lr && lr.height ? lr.top - cr.top + lr.height / 2 : cr.width * 1.1;
      var h = '';
      for (var k = 0; k < n; k++) {
        var sz = 11 + Math.random() * 11, d = 2.4 + Math.random() * 2.2, dl = -Math.random() * 4.6, dx = -20 - Math.random() * 90 + Math.random() * 40;
        h += '<i style="left:' + (ox - sz / 2).toFixed(0) + 'px;top:' + (oy - sz / 2).toFixed(0) + 'px;width:' + sz.toFixed(0) + 'px;height:' + sz.toFixed(0) + 'px;--dx:' + dx.toFixed(0) + 'px;--up:' + (-oy - 10).toFixed(0) + 'px;animation-duration:' + d.toFixed(2) + 's;animation-delay:' + dl.toFixed(2) + 's">' + HSVG + '</i>';
      }
      f = document.createElement('div'); f.className = 'hf'; f.setAttribute('data-n', n); f.setAttribute('aria-hidden', 'true'); f.innerHTML = h; c.appendChild(f);
    });
  };
  var lkToggle = function (i, el) {
    var on = !LK.mine[i];
    if (on) LK.mine[i] = 1; else delete LK.mine[i];
    LK.n[i] = Math.max(0, (LK.n[i] || 0) + (on ? 1 : -1)); lkPaint();
    if (on && el) { el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); }
    try {
      fetch(LKAPI + 'like', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ card: String(i), dev: devId(), on: on }) })
        .then(function (r) { return r.json().then(function (j) { return [r.status, j]; }); })
        .then(function (x) { if (x[0] === 429) { delete LK.mine[i]; } if (x[1] && typeof x[1].n === 'number') LK.n[i] = x[1].n; lkPaint(); }).catch(function () {});
    } catch (e) {}
  };
  var cardHtml = function (w, i) {
    var pp = CARDP[i];
    return '<button type="button" class="cd' + (pp ? ' tc-' + pp.t[0] : '') + '" data-i="' + i + '">' + badge(pp) + (isNew(w) ? '<span class="nw">NEW</span>' : '') + '<div class="im" style="' + bg(i) + '"></div><div class="tx' + (w[1] ? ' fg' : '') + '"' + (w[1] ? ' style="--fg:url(https://flagcdn.com/w320/' + w[1] + '.png)"' : '') + '>' + lkBtn(i) +
      '<div class="r1"><span class="tn">' + (pp ? '◆ ' + esc(tName(pp)) : '') + '</span><span class="pz">' + esc(prize(w)) + '</span></div>' +
      '<div class="nm">' + flag(w[1]) + '<span>' + esc(w[0]) + '</span></div><div class="ev">' + esc(evT(w[4])) + (w[5] ? ' · ' + fmtD(w[5]) : '') + '</div></div></button>';
  };
  var avatar = function (p) {
    /* no own poster in the channel: the country flag fills the circle, with the initial on top */
    if (p.card < 0) return '<div class="av af"' + (p.c ? ' style="--fg:url(https://flagcdn.com/w160/' + p.c + '.png)"' : '') + '><b>' + esc(p.n.replace(/^(Dr\.|Prince|Princess)\s+/, '').charAt(0)) + '</b></div>';
    var i = p.card, c = i % COLS, r = Math.floor(i / COLS);
    if (IMG[i]) return '<div class="av" style="background-image:url(' + IMG[i] + ');' + (AVP[i] || 'background-size:cover;background-position:center 20%') + '"></div>';
    return '<div class="av" style="background-image:url(' + SPR_S + ');background-size:' + (COLS * 100) + '% ' + (ROWS * 125) + '%;background-position:' + (c * 100 / (COLS - 1)).toFixed(4) + '% ' + ((r * 125 + 18) / (ROWS * 125 - 100) * 100).toFixed(4) + '%"></div>';
  };
  var rowHtml = function (p, k) {
    return '<div class="rw' + (k < 3 ? ' g' + (k + 1) : '') + ' tc-' + p.t[0] + '" data-i="' + p.card + '" data-k="' + esc(p.k) + '" data-n="' + esc(p.n.toLowerCase()) + '"><div class="n">' + (k + 1) + '</div><div class="pp">' + avatar(p) +
      '<div style="min-width:0"><div class="nm">' + flag(p.c) + '<span>' + esc(p.n) + '</span></div><div class="tn">◆ ' + esc(tName(p)) + '</div></div></div>' +
      '<div class="w">' + p.wins + '</div><div class="s">' + (p.sum ? '$' + p.sum.toLocaleString('en-US') : '—') + '</div></div>';
  };
  var head = function () { var t = T(); return '<div class="th"><span>№</span><span>' + esc(RU() ? 'Участник' : 'Partner') + '</span><span>' + esc(t.wins) + '</span><span>' + esc(RU() ? 'Призы' : 'Prizes') + '</span></div>'; };
  var visible = function () {
    return W.map(function (w, i) { return [w, i]; }).filter(function (x) { return !HIDE[x[1]] && (cur === 'all' || EV[x[0][4]][0] === cur); })
      .sort(function (a, b) { return ((LK.n[b[1]] || 0) - (LK.n[a[1]] || 0)) || (b[0][5] || '').localeCompare(a[0][5] || '') || a[1] - b[1]; });
  };
  /* NEW: published in the last 3 days */
  var isNew = function (w) { return w[5] && (Date.now() - Date.parse(w[5] + 'T00:00:00Z')) < 3 * 864e5; };
  /* counters */
  var renderStats = function () {
    var ru = RU(), sum = 0, cc = {};
    RANK.forEach(function (p) { sum += p.sum; if (p.c) cc[p.c] = 1; });
    var stN = 0, it = function (v, l) { stN++; return '<div class="st"><i class="sx">0' + stN + '</i><i class="sb"></i><b>' + v + '</b><small>' + esc(l) + '</small></div>'; };
    ov.querySelector('.stats').innerHTML = it('$' + sum.toLocaleString('en-US'), ru ? 'выплачено призов' : 'prizes paid out', '💰') + it(RANK.length, ru ? 'призёров' : 'winners', '🏆') + it(Object.keys(cc).length, ru ? 'стран' : 'countries', '🌍') +
      it(W.filter(function (w, i) { return !HIDE[i]; }).length, ru ? 'наград в галерее' : 'awards in gallery', '🎖');
  };
  /* winners by country: flags with counts, click = filter the rating by that country */
  var renderCountries = function () {
    var ru = RU(), m = {};
    RANK.forEach(function (p) { if (p.c) (m[p.c] = m[p.c] || []).push(p); });
    var arr = Object.keys(m).sort(function (a, b) { return m[b].length - m[a].length; });
    ov.querySelector('.ctr').innerHTML = '<div class="ch"><span>🌍 ' + esc(ru ? 'Победители по всему миру' : 'Winners around the world') + '</span><em>' + arr.length + ' ' + esc(ru ? 'стран' : 'countries') + '</em></div><div class="cl">' +
      arr.map(function (c) { return '<span class="cf" title="' + esc(m[c].map(function (p) { return p.n; }).join(', ')) + '"><img alt="" src="https://flagcdn.com/40x30/' + c + '.png"><b>' + m[c].length + '</b></span>'; }).join('') + '</div>';
  };
  /* next / current contest with a live timer (Challenge 2.0 until 11.12.2026 23:59 UAE) */
  /* 23.12.2026: PHOINEXES CHRISTMAS CHALLENGE (100 participants · new $500 deposits; prizes $5,000 + 10×$1,000 + 10×$500; draw live on Zoom at 100) — no end timer, stays on until switched off; TEST ONLY for now (phxTest=1) — for the public set end to a far date */
  var NEXT = { end: (function () { try { return localStorage.getItem('phxTest') === '1' ? Date.UTC(2027, 11, 31) : 0; } catch (e) { return 0; } })(), noTimer: 1, title: 'PHOINEXES CHRISTMAS CHALLENGE', ru: '5% от всей структуры · +10% бонус на Pulse Pro', en: '5% from your whole downline · +10% Pulse Pro bonus', link: 'https://t.me/Chekhovaphoinexes' };
  var nxT = 0;

  /* 08.12.2026: «Участвовать» opens Violetta (registration for Challenge 2.0), cut-out photo, then Telegram */
  /* 08.12.2026: Violetta popup + Challenge 2.0 banner/cabinet card in every site language: [name, role, text, perk 1, perk 2, message button, join button, card text] */
  var VT = {
    en: ['Violetta Chekhova', 'PHOINEXES company ambassador', 'Violetta will register you for the Christmas Challenge. Open a new $500 deposit and message her on Telegram — she will verify it with the company and give you your participant number. The draw is live on Zoom as soon as we reach 100 participants.', 'Main prize — $5,000', '10 × $1,000 and 10 × $500', 'Message Violetta', 'Join now', '100 participants · new $500 deposits'],
    ru: ['Виолетта Чехова', 'Амбассадор компании PHOINEXES', 'Виолетта зарегистрирует вас в Christmas Challenge. Откройте новый депозит на $500 и напишите ей в Telegram — она проверит его в компании и выдаст ваш номер участника. Розыгрыш пройдёт в прямом эфире в Zoom, как только наберётся 100 участников.', 'Главный приз — $5,000', '10 × $1,000 и 10 × $500', 'Написать Виолетте', 'Участвовать', '100 участников · новые депозиты $500'],
    mn: ['Виолетта Чехова', 'PHOINEXES компанийн амбассадор', 'Виолетта таныг Christmas Challenge-д бүртгэнэ. $500-ын шинэ хадгаламж нээгээд түүнд Telegram-аар бичээрэй — тэр компанитай шалгаад таны оролцогчийн дугаарыг өгнө. 100 оролцогч бүрдмэгц сугалаа Zoom-оор шууд явагдана.', 'Тэргүүн шагнал — $5,000', '10 × $1,000 ба 10 × $500', 'Виолеттад бичих', 'Оролцох', '100 оролцогч · $500-ын шинэ хадгаламж'],
    vi: ['Violetta Chekhova', 'Đại sứ công ty PHOINEXES', 'Violetta sẽ đăng ký cho bạn tham gia Christmas Challenge. Hãy mở khoản đầu tư mới $500 và nhắn cho cô ấy trên Telegram — cô ấy sẽ xác minh với công ty và cấp số người tham gia cho bạn. Buổi quay thưởng diễn ra trực tiếp trên Zoom ngay khi đủ 100 người tham gia.', 'Giải đặc biệt — $5,000', '10 × $1,000 và 10 × $500', 'Nhắn tin cho Violetta', 'Tham gia', '100 người tham gia · khoản đầu tư mới $500'],
    ms: ['Violetta Chekhova', 'Duta syarikat PHOINEXES', 'Violetta akan mendaftarkan anda untuk Christmas Challenge. Buka deposit baharu $500 dan hantar mesej kepadanya di Telegram — dia akan mengesahkannya dengan syarikat dan memberi nombor peserta anda. Cabutan disiarkan secara langsung di Zoom sebaik sahaja kita mencapai 100 peserta.', 'Hadiah utama — $5,000', '10 × $1,000 dan 10 × $500', 'Mesej Violetta', 'Sertai', '100 peserta · deposit baharu $500'],
    th: ['Violetta Chekhova', 'แอมบาสเดอร์ของบริษัท PHOINEXES', 'Violetta จะลงทะเบียนคุณเข้าร่วม Christmas Challenge เปิดเงินฝากใหม่ $500 แล้วส่งข้อความหาเธอทาง Telegram — เธอจะตรวจสอบกับบริษัทและมอบหมายเลขผู้เข้าร่วมให้คุณ การจับรางวัลจะถ่ายทอดสดทาง Zoom ทันทีที่ครบ 100 คน', 'รางวัลใหญ่ — $5,000', '10 × $1,000 และ 10 × $500', 'ส่งข้อความถึง Violetta', 'เข้าร่วม', 'ผู้เข้าร่วม 100 คน · เงินฝากใหม่ $500'],
    pl: ['Violetta Chekhova', 'Ambasadorka firmy PHOINEXES', 'Violetta zarejestruje Cię w Christmas Challenge. Otwórz nowy depozyt $500 i napisz do niej na Telegramie — sprawdzi go w firmie i nada Ci numer uczestnika. Losowanie odbędzie się na żywo na Zoomie, gdy tylko zbierze się 100 uczestników.', 'Nagroda główna — $5,000', '10 × $1,000 i 10 × $500', 'Napisz do Violetty', 'Weź udział', '100 uczestników · nowe depozyty $500'],
    de: ['Violetta Chekhova', 'Botschafterin der Firma PHOINEXES', 'Violetta meldet Sie für die Christmas Challenge an. Eröffnen Sie eine neue Einlage von $500 und schreiben Sie ihr auf Telegram — sie prüft sie bei der Firma und gibt Ihnen Ihre Teilnehmernummer. Die Verlosung findet live auf Zoom statt, sobald 100 Teilnehmer zusammen sind.', 'Hauptpreis — $5,000', '10 × $1,000 und 10 × $500', 'Violetta schreiben', 'Teilnehmen', '100 Teilnehmer · neue Einlagen von $500'],
    es: ['Violetta Chekhova', 'Embajadora de la empresa PHOINEXES', 'Violetta te inscribirá en el Christmas Challenge. Abre un nuevo depósito de $500 y escríbele por Telegram: lo verificará con la empresa y te dará tu número de participante. El sorteo será en directo por Zoom en cuanto lleguemos a 100 participantes.', 'Premio principal — $5,000', '10 × $1,000 y 10 × $500', 'Escribir a Violetta', 'Participar', '100 participantes · nuevos depósitos de $500'],
    fr: ['Violetta Chekhova', 'Ambassadrice de la société PHOINEXES', 'Violetta vous inscrira au Christmas Challenge. Ouvrez un nouveau dépôt de $500 et écrivez-lui sur Telegram — elle le vérifiera auprès de la société et vous donnera votre numéro de participant. Le tirage aura lieu en direct sur Zoom dès que nous atteindrons 100 participants.', 'Grand prix — $5,000', '10 × $1,000 et 10 × $500', 'Écrire à Violetta', 'Participer', '100 participants · nouveaux dépôts de $500'],
    it: ['Violetta Chekhova', 'Ambasciatrice dell’azienda PHOINEXES', 'Violetta ti iscriverà al Christmas Challenge. Apri un nuovo deposito da $500 e scrivile su Telegram: lo verificherà con l\'azienda e ti darà il tuo numero di partecipante. L\'estrazione si terrà in diretta su Zoom appena raggiungeremo 100 partecipanti.', 'Primo premio — $5,000', '10 × $1,000 e 10 × $500', 'Scrivi a Violetta', 'Partecipa', '100 partecipanti · nuovi depositi da $500'],
    pt: ['Violetta Chekhova', 'Embaixadora da empresa PHOINEXES', 'Violetta vai inscrever você no Christmas Challenge. Abra um novo depósito de $500 e escreva para ela no Telegram — ela vai verificar com a empresa e dar o seu número de participante. O sorteio será ao vivo no Zoom assim que chegarmos a 100 participantes.', 'Prêmio principal — $5,000', '10 × $1,000 e 10 × $500', 'Falar com a Violetta', 'Participar', '100 participantes · novos depósitos de $500'],
    ar: ['Violetta Chekhova', 'سفيرة شركة PHOINEXES', 'ستسجّلك Violetta في Christmas Challenge. افتح إيداعًا جديدًا بقيمة $500 وراسلها على Telegram — ستتحقق منه مع الشركة وتمنحك رقم المشارك الخاص بك. سيُجرى السحب مباشرةً عبر Zoom فور وصولنا إلى 100 مشارك.', 'الجائزة الكبرى — $5,000', '10 × $1,000 و 10 × $500', 'راسل فيوليتا', 'شارك الآن', '100 مشارك · إيداعات جديدة بقيمة $500'],
    fa: ['Violetta Chekhova', 'سفیر شرکت PHOINEXES', 'Violetta شما را در Christmas Challenge ثبت‌نام می‌کند. یک سپرده جدید $500 باز کنید و در Telegram به او پیام دهید — او آن را با شرکت بررسی می‌کند و شماره شرکت‌کننده شما را می‌دهد. قرعه‌کشی به‌محض رسیدن به 100 شرکت‌کننده به‌صورت زنده در Zoom برگزار می‌شود.', 'جایزه اصلی — $5,000', '10 × $1,000 و 10 × $500', 'پیام به ویولتا', 'شرکت کنید', '100 شرکت‌کننده · سپرده‌های جدید $500'],
    hi: ['Violetta Chekhova', 'PHOINEXES कंपनी की एंबेसडर', 'Violetta आपको Christmas Challenge में पंजीकृत करेंगी। $500 की नई जमा खोलें और उन्हें Telegram पर संदेश भेजें — वे कंपनी से इसकी पुष्टि करके आपको आपका प्रतिभागी नंबर देंगी। 100 प्रतिभागी पूरे होते ही ड्रॉ Zoom पर लाइव होगा।', 'मुख्य पुरस्कार — $5,000', '10 × $1,000 और 10 × $500', 'Violetta को संदेश भेजें', 'भाग लें', '100 प्रतिभागी · $500 की नई जमा'],
    ja: ['Violetta Chekhova', 'PHOINEXES 公式アンバサダー', 'ViolettaがChristmas Challengeへの登録をお手伝いします。$500の新規デポジットを開設し、Telegramで彼女にメッセージを送ってください。会社で確認後、参加番号をお渡しします。参加者が100名に達し次第、Zoomでライブ抽選を行います。', '大賞 — $5,000', '$1,000 × 10名、$500 × 10名', 'Violetta にメッセージ', '参加する', '参加者100名 · $500の新規デポジット'],
    ko: ['Violetta Chekhova', 'PHOINEXES 공식 앰배서더', 'Violetta가 Christmas Challenge 등록을 도와드립니다. $500 신규 예치를 개설하고 Telegram으로 메시지를 보내세요. 회사에서 확인한 후 참가 번호를 드립니다. 참가자가 100명이 되면 Zoom에서 생방송으로 추첨합니다.', '대상 — $5,000', '$1,000 × 10명, $500 × 10명', 'Violetta에게 메시지', '참여하기', '참가자 100명 · $500 신규 예치'],
    fil: ['Violetta Chekhova', 'Ambassador ng kumpanyang PHOINEXES', 'Irerehistro ka ni Violetta sa Christmas Challenge. Magbukas ng bagong $500 na deposito at i-message siya sa Telegram — ive-verify niya ito sa kumpanya at ibibigay ang iyong participant number. Live ang draw sa Zoom kapag umabot na tayo sa 100 kalahok.', 'Pangunahing premyo — $5,000', '10 × $1,000 at 10 × $500', 'I-message si Violetta', 'Sumali', '100 kalahok · bagong $500 na deposito'],
    ka: ['Violetta Chekhova', 'PHOINEXES-ის ამბასადორი', 'Violetta დაგარეგისტრირებთ Christmas Challenge-ში. გახსენით ახალი $500-იანი დეპოზიტი და მისწერეთ Telegram-ში — ის კომპანიაში გადაამოწმებს და მოგცემთ მონაწილის ნომერს. გათამაშება Zoom-ში პირდაპირ ეთერში გაიმართება, როგორც კი 100 მონაწილე შეგროვდება.', 'მთავარი პრიზი — $5,000', '10 × $1,000 და 10 × $500', 'მისწერეთ ვიოლეტას', 'მონაწილეობა', '100 მონაწილე · ახალი $500-იანი დეპოზიტები'],
    am: ['Violetta Chekhova', 'የPHOINEXES ኩባንያ አምባሳደር', 'Violetta ለChristmas Challenge ትመዘግብዎታለች። አዲስ የ$500 ተቀማጭ ይክፈቱና በTelegram ይጻፉላት — ከኩባንያው ጋር አረጋግጣ የተሳታፊ ቁጥርዎን ትሰጥዎታለች። 100 ተሳታፊዎች እንደሞሉ እጣው በZoom በቀጥታ ይካሄዳል።', 'ዋና ሽልማት — $5,000', '10 × $1,000 እና 10 × $500', 'ለቪዮሌታ ይጻፉ', 'ይሳተፉ', '100 ተሳታፊዎች · አዲስ የ$500 ተቀማጮች']
  };
  var lgV = function () {
    var w = window.__phxLang; if (w && VT[w]) return w;
    var h = (document.documentElement.lang || '').toLowerCase(); if (/^fil/.test(h)) return 'fil';
    h = h.slice(0, 2); if (VT[h]) return h;
    try { var c = localStorage.getItem('phxLang'); if (c && VT[c]) return c; } catch (e) {}
    return 'en';
  };
  /* time left as [d, h, m, s] */
  var left4 = function () { var l = Math.max(0, NEXT.end - Date.now()); return [Math.floor(l / 864e5), Math.floor(l / 36e5) % 24, Math.floor(l / 6e4) % 60, Math.floor(l / 1e3) % 60]; };
  /* 11.12.2026: «time left» label above the big countdown in the Violetta window */
  var VCL = { en: 'Challenge ends in', ru: 'До конца конкурса', mn: 'Тэмцээн дуусахад', vi: 'Kết thúc sau', ms: 'Berakhir dalam', th: 'สิ้นสุดใน', pl: 'Do końca konkursu', de: 'Endet in', es: 'Termina en', fr: 'Se termine dans', it: 'Termina tra', pt: 'Termina em', ar: 'ينتهي خلال', fa: 'پایان تا', hi: 'समाप्त होने में', ja: '終了まで', ko: '종료까지', fil: 'Matatapos sa', ka: 'დასრულებამდე', am: 'ለማብቂያ የቀረው' };
  var VIO_IMG = 'https://d2ol7oe51mr4n9.cloudfront.net/user_3Ix2XMxLLPn4NjIcpR41SIqQtWk/32a9bb96-b763-45c7-a9f6-87478fe9f11d.webp';
  var vio = function () {
    if (document.querySelector('.phx-vio')) return;
    var lg = lgV(), V = VT[lg];
    var d = document.createElement('div'); d.className = 'phx-vio'; d.setAttribute('translate', 'no'); if (lg === 'ar' || lg === 'fa') d.setAttribute('dir', 'rtl');
    d.innerHTML = '<div class="vc"><button type="button" class="vx" aria-label="close">×</button>' +
      '<div class="vp"><i class="vr"></i><i class="vr r2"></i><img src="' + VIO_IMG + '" alt=""></div>' +
      '<div class="vt"><span class="vch">' + esc(NEXT.title) + '</span>' +
      '<h4>' + esc(V[0]) + '</h4>' +
      '<div class="vrole">' + esc(V[1]) + '</div>' +
      '<p>' + esc(V[2]) + '</p>' +
      '<ul><li>' + esc(V[3]) + '</li><li>' + esc(V[4]) + '</li></ul>' +
      (Date.now() < NEXT.end && !NEXT.noTimer ? '<div class="vcd"><span class="vcl">' + esc(VCL[lg] || VCL.en) + '</span><div class="vcn" dir="ltr"></div></div>' : '') +
      '<a class="btn vtg" href="' + NEXT.link + '" target="_blank" rel="noopener"><svg viewBox="0 0 24 24"><path fill="currentColor" d="M9.8 15.6l-.4 5.4c.6 0 .8-.2 1.1-.5l2.6-2.5 5.4 4c1 .6 1.7.3 2-.9l3.6-17c.3-1.5-.5-2.1-1.5-1.7L1.4 9.9c-1.4.6-1.4 1.4-.2 1.8l5.4 1.7L19 5.5c.6-.4 1.1-.2.7.2"/></svg>' + esc(V[6]) + '</a>' +
      '<small class="vat">@' + NEXT.link.split('/').pop() + '</small></div></div>';
    document.body.appendChild(d);
    /* 11.12.2026: big countdown to the end of Challenge 2.0 */
    var vcn = d.querySelector('.vcn'), vcT = 0;
    if (vcn) {
      var vtick = function () {
        var l = Math.max(0, NEXT.end - Date.now()), t = Math.floor(l / 1000), dd = Math.floor(t / 86400), hh = Math.floor(t / 3600) % 24, p2 = function (x) { return ('0' + x).slice(-2); };
        vcn.innerHTML = (dd ? '<b>' + dd + '</b><i>d</i>' : '') + '<b>' + p2(hh) + '</b><i>:</i><b>' + p2(Math.floor(t / 60) % 60) + '</b><i>:</i><b>' + p2(t % 60) + '</b>';
        if (!l) { clearInterval(vcT); var c = d.querySelector('.vcd'); if (c) c.remove(); }
      };
      vtick(); vcT = setInterval(vtick, 1000);
    }
    requestAnimationFrame(function () { d.classList.add('on'); });
    var close = function () { clearInterval(vcT); d.classList.remove('on'); document.removeEventListener('keydown', ek, true); setTimeout(function () { d.remove(); }, 250); };
    var ek = function (e) { if (e.key === 'Escape') { e.stopPropagation(); close(); } }; document.addEventListener('keydown', ek, true);
    d.addEventListener('click', function (e) { if (e.target === d || e.target.closest('.vx')) close(); });
  };
  window.phxVioOpen = vio;
  /* 11.12.2026: the Violetta invitation to Challenge 2.0 opens by itself on entering the site / cabinet — for everyone, in their language,
     once per visit, 2.5 s after the page loads; not on sign-up / login pages; stops by itself when Challenge 2.0 ends (NEXT.end) */
  (function () {
    try {
      if (Date.now() > NEXT.end) return;
      if (/^\/(signup|login|signup-confirm|request-password-reset)/.test(location.pathname)) return;
      if (sessionStorage.getItem('phxVioAuto')) return;
    } catch (e) { return; }
    setTimeout(function () {
      if (Date.now() > NEXT.end || document.querySelector('.phx-vio, #phx-ch2, #phx-zh, #phx-wn.on')) return;
      try { sessionStorage.setItem('phxVioAuto', '1'); } catch (e) {}
      vio();
    }, 2500);
  })();
  var renderNext = function () {
    var box = ov.querySelector('.nx'), ru = RU(); clearInterval(nxT);
    if (Date.now() > NEXT.end) { box.innerHTML = ''; return; }
    box.innerHTML = '<div class="nb"><div class="nl"><span class="lv">● LIVE</span><b>' + esc(NEXT.title) + '</b><small>' + esc(VT[lgV()][3] + ' · ' + VT[lgV()][4]) + '</small></div><div class="tm"></div><button type="button" class="btn vgo">' + esc(VT[lgV()][6]) + ' →</button></div>';
    box.querySelector('.vgo').addEventListener('click', function () { vio(); });
    var tm = box.querySelector('.tm'), lb = ru ? ['дн', 'ч', 'мин', 'сек'] : ['d', 'h', 'm', 's'];
    var tick = function () {
      var l = Math.max(0, NEXT.end - Date.now()), v = [Math.floor(l / 864e5), Math.floor(l / 36e5) % 24, Math.floor(l / 6e4) % 60, Math.floor(l / 1e3) % 60];
      tm.innerHTML = v.map(function (x, k) { return '<span><b>' + ('0' + x).slice(-2) + '</b><i>' + lb[k] + '</i></span>'; }).join('');
      if (!l) clearInterval(nxT);
    };
    if (NEXT.noTimer) tm.remove(); else { tick(); nxT = setInterval(tick, 1000); }
  };
  /* share: a ready congratulation picture (poster + name + prize + rank), native share sheet or Telegram / WhatsApp + download */
  var share = function (i, btn) {
    var w = W[i], p = CARDP[i], ru = RU(), txt = (ru ? '🏆 Поздравляем, ' : '🏆 Congratulations, ') + w[0] + '! ' + prize(w) + ' — ' + evT(w[4]) + (p ? ' · ◆ ' + tLabel(p.t) : '') + '\n🦅 PHOINEXES — ' + location.origin + '/#winners';
    var img = new Image(); img.crossOrigin = 'anonymous';
    img.onload = function () {
      var cw = 1080, chh = 1350, cv = document.createElement('canvas'); cv.width = cw; cv.height = chh; var g = cv.getContext('2d');
      var col = i % COLS, row = Math.floor(i / COLS), sw = img.width / COLS, sh = img.height / ROWS;
      g.fillStyle = '#0b0705'; g.fillRect(0, 0, cw, chh);
      g.drawImage(img, col * sw, row * sh, sw, sh, 0, 0, cw, chh);
      var gr = g.createLinearGradient(0, chh * .62, 0, chh); gr.addColorStop(0, 'rgba(8,4,2,0)'); gr.addColorStop(.45, 'rgba(8,4,2,.88)'); gr.addColorStop(1, 'rgba(8,4,2,.97)');
      g.fillStyle = gr; g.fillRect(0, chh * .62, cw, chh * .38);
      g.textAlign = 'center'; g.fillStyle = '#ff8a3d'; g.font = '600 34px Arial'; g.fillText(ru ? 'ПОЗДРАВЛЯЕМ!' : 'CONGRATULATIONS!', cw / 2, chh - 250);
      g.fillStyle = '#fff'; g.font = '800 64px Arial'; g.fillText(w[0].length > 26 ? w[0].slice(0, 25) + '…' : w[0], cw / 2, chh - 175);
      g.fillStyle = '#ffc04d'; g.font = '800 58px Arial'; g.fillText(prize(w), cw / 2, chh - 105);
      g.fillStyle = '#d6cdc7'; g.font = '400 28px Arial'; g.fillText((p ? '◆ ' + tLabel(p.t) + ' · ' : '') + 'PHOINEXES', cw / 2, chh - 50);
      cv.toBlob(function (b) {
        var f = null; try { f = new File([b], 'PHOINEXES_winner.png', { type: 'image/png' }); } catch (e) {}
        if (f && navigator.canShare && navigator.canShare({ files: [f] })) { navigator.share({ files: [f], text: txt }).catch(function () {}); return; }
        var u = URL.createObjectURL(b), a = document.createElement('a'); a.href = u; a.download = 'PHOINEXES_winner_' + w[0].replace(/[^a-z0-9]+/gi, '_') + '.png'; document.body.appendChild(a); a.click(); a.remove();
        var bx = btn.parentNode, ex = bx.querySelector('.shl');
        if (!ex) { ex = document.createElement('div'); ex.className = 'shl'; bx.appendChild(ex); }
        ex.innerHTML = '<span>' + esc(ru ? 'Картинка скачана — отправьте её:' : 'Picture downloaded — send it:') + '</span><a target="_blank" rel="noopener" href="https://t.me/share/url?url=' + encodeURIComponent(location.origin + '/#winners') + '&text=' + encodeURIComponent(txt) + '">Telegram</a><a target="_blank" rel="noopener" href="https://wa.me/?text=' + encodeURIComponent(txt) + '">WhatsApp</a>';
      }, 'image/png');
    };
    img.src = SPR_L;
  };
  var renderHero = function () {
    var t = T(), ru = RU(), d = dayIdx();
    var rec = W.map(function (w, i) { return i; }).filter(function (i) { return !HIDE[i] && !W[i][8] && i !== d; }).sort(function (a, b) { return (W[b][5] || '').localeCompare(W[a][5] || '') || b - a; });
    var sides = [rec[0], rec[1]], w = W[d];
    var card = function (i, c) { return '<div class="c ' + c + '" data-i="' + i + '" style="' + bg(i, c === 'c2') + '">' + badge(CARDP[i]) + '</div>'; };
    ov.querySelector('.hero').innerHTML = '<div><div class="ww"><span>WINNER,</span> <b>PHOENIX</b></div><h1>' + (ru ? 'Наши<br><em>победители</em>' : 'Our<br><em>winners</em>') + '</h1>' +
      '<p>' + esc(ru ? 'Партнёры PHOINEXES, которые выиграли челленджи, розыгрыши и конкурсы сообщества и получили награды компании.' : 'PHOINEXES partners who won challenges, giveaways and community contests and received company awards.') + '</p>' +
      '<div class="bt"><button type="button" class="btn" data-go="gal">' + esc(ru ? 'Смотреть галерею' : 'View gallery') + ' →</button><button type="button" class="btn gh" data-go="rate">🏆 ' + esc(ru ? 'К рейтингу' : 'Rating') + '</button></div></div>' +
      '<div class="fan">' + embers() + card(sides[0], 'c1') + card(sides[1], 'c3') + card(d, 'c2') +
      '<div class="cap"><small>' + esc(t.day) + ' · ' + esc(evT(w[4]).split(' · ')[0]) + '</small><b>' + esc(w[0]) + '<i>' + esc(prize(w)) + '</i></b></div></div>';
  };
  var render = function () {
    /* 09.12.2026: the open tab is kept in the address, so a page refresh reopens it (gallery or rating) */
    if (!ov) return; var t = T(), ru = RU();
    try { var hh = mode === 'rate' ? '#winners-rating' : '#winners'; if (location.hash !== hh) history.replaceState(null, '', location.pathname + location.search + hh); } catch (e) {}
    ov.classList.toggle('m-rate', mode === 'rate');
    ov.querySelector('.tb').innerHTML = '<button type="button" data-m="gal" class="' + (mode === 'gal' ? 'on' : '') + '">' + esc(t.gal) + '</button><button type="button" data-m="rate" class="' + (mode === 'rate' ? 'on' : '') + '">' + esc(t.rate) + '</button>';
    if (mode === 'rate') {
      var top3 = [1, 0, 2].map(function (k) { var p = RANK[k]; return '<div class="pd p' + (k + 1) + ' tc-' + p.t[0] + '" data-i="' + p.card + '">' + fireP(k) + (k === 0 ? '<div class="cr"><img src="https://d2ol7oe51mr4n9.cloudfront.net/user_3Ix2XMxLLPn4NjIcpR41SIqQtWk/c31b6b3f-7617-476a-ae1c-9c4379f04380.webp" alt=""></div>' : '') + '<div class="pl">' + (k + 1) + '</div>' + (p.card >= 0 ? '<div class="pim" style="' + bg(p.card, 1) + '"></div>' : avatar(p)) +
        '<div class="nm">' + flag(p.c) + '<span>' + esc(p.n) + '</span></div>' + badge(p) + '<div class="s">$' + p.sum.toLocaleString('en-US') + '</div><div class="w">' + p.wins + ' ' + esc(t.wins.toLowerCase()) + '</div></div>'; }).join('');
      ov.querySelector('.full').innerHTML = '<div class="fh"><div class="k">PHOINEXES · HALL OF FAME</div><h2>' + esc(ru ? 'Общий рейтинг призёров' : 'Overall winners rating') + '</h2><p>' + esc(t.rnote) + '</p></div>' +
        '<div class="pod">' + top3 + '</div>' +
        '<div class="lgp"><div class="lgt">' + esc(ru ? 'Ранги призёров' : 'Winner ranks') + '</div><div class="lg">' + TI.map(function (x) { return '<div class="li tc-' + x[0] + '"><span class="rb rb-' + x[0] + '">◆ ' + esc(x[0] === 'phoenix' ? (ru ? 'Феникс — высший уровень' : 'Phoenix — top level') : (ru ? x[1] + ' уровень призёра' : x[2] + ' winner level')) + '</span><em>' + (x[4] ? (ru ? 'от $' : 'from $') + x[4].toLocaleString('en-US') : (ru ? 'до $100' : 'under $100')) + ' · ' + RANK.filter(function (p) { return p.sum > 0 && p.t[0] === x[0]; }).length + (ru ? ' чел.' : ' people') + '</em><p>' + esc((ru ? TDR : TDE)[x[0]] || '') + '</p></div>'; }).join('') + '</div><button type="button" class="lgx"><span>' + esc(ru ? 'Показать все ранги' : 'Show all ranks') + '</span><span>' + esc(ru ? 'Свернуть' : 'Collapse') + '</span><i>▾</i></button></div>' +
        '<div class="rc"><div class="sr"><input type="search" class="srch" placeholder="' + esc(ru ? '🔍  Найти себя или партнёра по имени…' : '🔍  Find yourself or a partner by name…') + '"></div>' + head() + RANK.filter(function (p) { return p.sum > 0; }).slice(3).map(function (p, k) { return rowHtml(p, k + 3); }).join('') + '</div>';
      return;
    }
    renderHero(); renderStats(); renderNext(); renderCountries();
    ov.querySelector('.ft').innerHTML = cats.map(function (c) { var n = W.filter(function (w, i) { return !HIDE[i] && (c === 'all' || EV[w[4]][0] === c); }).length; return n ? '<button type="button" data-c="' + c + '" class="' + (c === cur ? 'on' : '') + '">' + esc(t[c]) + '<b>' + n + '</b></button>' : ''; }).join('');
    ov.querySelector('.gr').innerHTML = visible().map(function (x) { return cardHtml(x[0], x[1]); }).join(''); lkFly();
    ov.querySelector('.rc .lst').innerHTML = head() + RANK.slice(0, 10).map(rowHtml).join('');
  };
  var thx = function (w, i) {
    var cat = EV[w[4]][0], tx = THX[cat]; if (!tx) return '';
    var p = CARDP[i], ru = RU(), nm = p ? (/^(Dr\.|Prince|Princess)\s/.test(p.n) ? p.n : p.n.split(' ')[0]) : (w[8] ? (ru ? 'друзья' : 'friends') : w[0]);
    var extra = p && p.wins > 1 ? (ru ? ' Это уже ' + p.wins + '-е призовое участие — вы на ' + (RANK.indexOf(p) + 1) + '-м месте в рейтинге PHOINEXES!' : ' That is already prize entry #' + p.wins + ' — you are #' + (RANK.indexOf(p) + 1) + ' in the PHOINEXES rating!') : '';
    return '<div class="ty"><b>' + (ru ? 'БЛАГОДАРНОСТЬ' : 'THANK YOU') + '</b>' + esc(tx[ru ? 0 : 1].replace('{n}', nm) + extra) + '<small>— ' + (ru ? 'Команда PHOINEXES' : 'The PHOINEXES Team') + '</small></div>';
  };
  /* 08.12.2026: partners without their own poster open too — flag, rank, all results */
  var pdetail = function (key) {
    var p = null; RANK.forEach(function (x) { if (x.k === key) p = x; }); if (!p) return;
    var t = T(), ru = RU(), pos = RANK.indexOf(p) + 1;
    var res = R.filter(function (r) { return r[0] === key; }).map(function (r) { return '<li><span>' + esc(evT(r[4])) + '</span><b>' + (r[3] ? '$' + r[3].toLocaleString('en-US') : (ru ? 'приз' : 'prize')) + '</b></li>'; }).join('');
    var d = document.createElement('div'); d.className = 'dt';
    d.innerHTML = '<div class="bx"><div class="im pim0 tc-' + p.t[0] + '"' + (p.c ? ' style="--fg:url(https://flagcdn.com/w320/' + p.c + '.png)"' : '') + '><b>' + esc(p.n.replace(/^(Dr\.|Prince|Princess)\s+/, '').charAt(0)) + '</b><small>' + esc(ru ? 'Фото скоро появится' : 'Photo coming soon') + '</small></div><div>' +
      '<div class="k">PHOINEXES · ' + esc(ru ? 'Общий рейтинг · место ' : 'Overall rating · place ') + pos + '</div><h3>' + flag(p.c) + '<span>' + esc(p.n) + '</span></h3>' +
      (p.sum ? '<div class="pz">$' + p.sum.toLocaleString('en-US') + '</div>' : '') + badge(p) +
      '<ul class="rl">' + res + '</ul>' +
      '<div class="ty"><b>' + esc(ru ? 'Благодарность' : 'Thank you') + '</b>' + esc(ru ? 'Спасибо, ' + p.n + '! Ваш результат вдохновляет всю семью PHOINEXES. Так держать — новые вершины уже впереди! 🦅' : 'Thank you, ' + p.n + '! Your result inspires the whole PHOINEXES family. Keep going — new heights are ahead! 🦅') + '<small>' + esc(ru ? '— Команда PHOINEXES' : '— The PHOINEXES Team') + '</small></div>' +
      '<div class="bt"><a class="btn gh" href="' + CH + '" target="_blank" rel="noopener">' + esc(t.src) + '</a><button type="button" class="btn gh bk">' + esc(t.back) + '</button></div></div></div>';
    d.addEventListener('click', function (ev2) { if (ev2.target === d || ev2.target.closest('.bk')) d.remove(); });
    ov.appendChild(d);
  };
  var detail = function (i) {
    if (!(i >= 0)) return;
    var w = W[i], e = EV[w[4]], t = T(), ru = RU();
    var story = (ru ? w[6] : w[7]) || (ru ? e[4] : e[5]) || '', ev = ru ? e[4] : e[5];
    var d = document.createElement('div'); d.className = 'dt';
    d.innerHTML = '<div class="bx"><div class="im" style="' + bg(i, 1) + '"></div><div><div class="k">PHOINEXES · ' + esc(t[e[0]] || '') + '</div><h3>' + flag(w[1]) + '<span>' + esc(w[0]) + '</span></h3><div class="pz">' + esc(prize(w)) + '</div>' + badge(CARDP[i]) + '<div class="ev">' + esc(evT(w[4])) + '</div><div class="d">' + fmtD(w[5]) + '</div>' +
      (story ? '<p>' + esc(story) + '</p>' : '') + (w[6] && ev && ev !== story ? '<p>' + esc(ev) + '</p>' : '') + thx(w, i) +
      '<div class="bt">' + lkBtn(i) + '<a class="btn gh" href="' + CH + '" target="_blank" rel="noopener">' + esc(t.src) + '</a><button type="button" class="btn gh bk">' + esc(t.back) + '</button></div></div></div>';
    d.addEventListener('click', function (ev2) { if (ev2.target === d || ev2.target.closest('.bk')) d.remove(); });
    ov.appendChild(d);
  };
  var onKey = function (e) { if (e.key !== 'Escape' || !ov) return; var d = ov.querySelector('.dt'); if (d) d.remove(); else close(); };
  var close = function () {
    if (!ov) return; [].forEach.call(document.querySelectorAll('.siteHeader, .cabHeader'), function (hd0) { if (hd0.style.zIndex === '2147483100') { hd0.style.zIndex = ''; if (hd0.__phxPos) { hd0.style.position = ''; hd0.__phxPos = 0; } } });
    [].forEach.call(document.querySelectorAll('.phx-was-on'), function (a) { a.classList.remove('phx-was-on'); a.classList.add('phx-on'); });
    [].forEach.call(document.querySelectorAll('.phx-was-act'), function (a) { a.classList.remove('phx-was-act'); a.classList.add('active'); });
    clearInterval(nxT); ov.remove(); ov = null; document.documentElement.classList.remove('phx-wn-on'); document.removeEventListener('keydown', onKey);
    [].forEach.call(document.querySelectorAll('.phx-wnl.phx-on'), function (a) { a.classList.remove('phx-on'); });
    if (/^#winners/.test(location.hash)) try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
  };
  var logoSrc = function () { var im = document.querySelector('.logoLink img[src*="logo.svg"], .logoLink img[src*="logo"]'); return im ? im.src : '/assets/5cc3f13a/img/logo.svg'; };
  var open = function (show) {
    if (!ov) {
      var t = T(), ru = RU();
      ov = document.createElement('div'); ov.id = 'phx-wn'; ov.setAttribute('translate', 'no');
      ov.innerHTML = '<div class="top"><div class="lo"><img alt="PHOINEXES" src="' + logoSrc() + '"></div><nav class="sn">' + siteNav() + '</nav><div class="tb"></div><button type="button" class="x" aria-label="' + esc(t.close) + '">×</button></div>' +
        '<div class="in"><div class="hero"></div><div class="stats"></div><div class="nx"></div><div class="ctr"></div><div class="cols"><div class="gc"><h3>' + esc(ru ? 'Галерея победителей' : 'Winners gallery') + '</h3><div class="ft"></div><div class="gr"></div></div>' +
        '<div class="rc"><h3>' + esc(ru ? 'Общий рейтинг' : 'Overall rating') + '</h3><small>' + esc(ru ? 'По общей сумме призов · топ-10' : 'By total prizes · top 10') + '</small><div class="lst"></div><button type="button" class="btn gh more" data-go="rate">' + esc(ru ? 'Весь рейтинг' : 'Full rating') + ' (' + RANK.filter(function (p) { return p.sum > 0; }).length + ') →</button></div></div><div class="full"></div></div>';
      ov.querySelector('.x').addEventListener('click', close);
      ov.addEventListener('click', function (e) {
        var lk = e.target.closest('.lk[data-lk]'); if (lk) { e.stopPropagation(); lkToggle(+lk.getAttribute('data-lk'), lk); return; }
        var sn = e.target.closest('.sn [data-k]'); if (sn) { var oa = SNA[+sn.getAttribute('data-k')]; if (oa && !oa.classList.contains('phx-wnl')) { close(); setTimeout(function () { oa.click(); }, 30); } return; }
        var lx = e.target.closest('.lgx'); if (lx) { lx.parentNode.classList.toggle('open'); return; }
        var m = e.target.closest('.tb button'); if (m) { mode = m.getAttribute('data-m'); render(); ov.scrollTop = 0; return; }
        var g = e.target.closest('[data-go]'); if (g) { var go = g.getAttribute('data-go'); if (go === 'rate') { mode = 'rate'; render(); ov.scrollTop = 0; } else { var gc = ov.querySelector('.gc'); if (gc) ov.scrollTo({ top: gc.offsetTop - 70, behavior: 'smooth' }); } return; }
        var b = e.target.closest('.ft button'); if (b) { cur = b.getAttribute('data-c'); render(); return; }
        var c = e.target.closest('.cd,.fan .c,.rw,.pd'); if (c) { var ci = +c.getAttribute('data-i'); if (ci >= 0) detail(ci); else if (c.getAttribute('data-k')) pdetail(c.getAttribute('data-k')); }
      });
      /* 08.12.2026: while the gallery is scrolled, the overall rating folds to its top 3 (hover opens it again) */
      ov.addEventListener('scroll', function () { var rc = ov.querySelector('.cols .rc'), gc = ov.querySelector('.cols'); if (!rc || !gc) return; rc.classList.toggle('mini', ov.scrollTop > gc.offsetTop + 60); }, { passive: true });
      ov.addEventListener('input', function (e) { if (!e.target.classList.contains('srch')) return; var q = e.target.value.trim().toLowerCase(); [].forEach.call(ov.querySelectorAll('.full .rw'), function (r) { r.style.display = !q || r.getAttribute('data-n').indexOf(q) >= 0 ? '' : 'none'; }); });
      /* 08.12.2026: on the public pages the site's own header stays on top (same as on the main page) — the tab opens right under it */
      var hd = document.querySelector('.siteHeader');
      if (hd && !document.querySelector('.cabWrapper, .cabMenuContainer')) {
        try { window.scrollTo(0, 0); } catch (e) {}
        hd.classList.remove('phx-hfix'); var ph = document.querySelector('.phx-hph'); if (ph) ph.style.height = '0px';
        ov.classList.add('uh'); ov.style.top = Math.max(0, Math.round(hd.getBoundingClientRect().bottom)) + 'px';
        /* 09.12.2026: the header's own drop-downs (language list) open over the tab, not under it */
        if (getComputedStyle(hd).position === 'static') { hd.style.position = 'relative'; hd.__phxPos = 1; } hd.style.zIndex = '2147483100';
        /* 09.12.2026: only «Winners» is marked while the tab is open (the page's own item comes back on close) */
        [].forEach.call(document.querySelectorAll('.siteHeader .menuList a.phx-on:not(.phx-wnl), .siteHeader .menuList a.active:not(.phx-wnl)'), function (a) {
          if (a.classList.contains('phx-on')) { a.classList.remove('phx-on'); a.classList.add('phx-was-on'); }
          if (a.classList.contains('active')) { a.classList.remove('active'); a.classList.add('phx-was-act'); } });
        [].forEach.call(document.querySelectorAll('.siteHeader .phx-wnl'), function (a) { a.classList.add('phx-on'); });
      } else {
        /* 09.12.2026: in the cabinet the tab opens under the cabinet's top bar, so its language list (and the rest of the bar) stays usable */
        var ch = document.querySelector('.cabHeader');
        if (ch && ch.offsetHeight > 20 && ch.offsetHeight < 200) {
          try { window.scrollTo(0, 0); document.body.scrollTop = 0; } catch (e) {}
          var cb = Math.round(ch.getBoundingClientRect().bottom);
          if (cb > 20 && cb < 220) {
            ov.classList.add('uc', 'uh'); ov.style.top = cb + 'px'; /* 09.12.2026: no second menu row — the cabinet's own top bar stays visible above */
            if (getComputedStyle(ch).position === 'static') { ch.style.position = 'relative'; ch.__phxPos = 1; } ch.style.zIndex = '2147483100';
            /* 10.12.2026: the cabinet's left column (profile card + menu) stays whole — the tab opens to the right of it, not over it */
            var lcol = document.querySelector('.cabLeftContent');
            if (lcol) { var lr = lcol.getBoundingClientRect(); if (lr.width > 120 && lr.width < 420 && lr.left < 40 && lr.right < window.innerWidth * 0.45) { ov.style.left = Math.round(lr.right + 6) + 'px'; ov.classList.add('ul'); } }
          }
        }
      }
      document.body.appendChild(ov); document.documentElement.classList.add('phx-wn-on'); document.addEventListener('keydown', onKey);
    }
    mode = show === 'rate' ? 'rate' : 'gal'; render();
    lkLoad(function () { if (!ov) return; ov.classList.add('lkok'); var g = ov.querySelector('.gr'); if (g && mode === 'gal') g.innerHTML = visible().map(function (x) { return cardHtml(x[0], x[1]); }).join(''); lkPaint(); });
    clearInterval(window.__phxLkT); window.__phxLkT = setInterval(function () { if (!ov) { clearInterval(window.__phxLkT); return; } lkLoad(lkPaint); }, 30000);
    if (typeof show === 'number') detail(show);
  };
  window.phxWinnersOpen = open;
  /* any other header link closes the tab first */
  document.addEventListener('click', function (e) { if (!ov || !ov.classList.contains('uh')) return; var a = e.target.closest && e.target.closest('.siteHeader a, .cabHeader a'); if (a && !a.classList.contains('phx-wnl') && !a.closest('.langMenu, .langHead')) close(); }, true);

  /* menu items: site menu after «Zoom» (or «Обучение»), cabinet menu after «Обучение» */
  var cls = function (s) { return String(s || '').split(/\s+/).filter(function (k) { return k && !/active|current|phx-on|is-active|selected|phx-lnl|phx-zhl/.test(k); }).join(' '); };

  /* 08.12.2026: hovering the «Победители» menu item pops up three random winner cards */
  var wnh = null, wnhT = 0;
  var hoverPrev = function (a) {
    if (!window.matchMedia || !matchMedia('(hover:hover)').matches) return;
    a.addEventListener('mouseenter', function () {
      clearTimeout(wnhT); if (wnh) wnh.remove();
      var pool = DAY.slice(), pk = [];
      while (pk.length < 3 && pool.length) { var j = Math.floor(Math.random() * pool.length), c = pool.splice(j, 1)[0]; if (!pk.some(function (x) { return W[x][0] === W[c][0]; })) pk.push(c); }
      var r = a.getBoundingClientRect(), d = document.createElement('div'); d.className = 'phx-wnh'; d.setAttribute('translate', 'no');
      d.innerHTML = pk.map(function (i, k) { var pp = CARDP[i]; return '<i class="wc w' + k + (pp ? ' tc-' + pp.t[0] : '') + '" style="' + bg(i) + '"></i>'; }).join('') + '<b>' + esc(T().nav) + ' · ' + RANK.length + '</b>';
      var x = Math.max(160, Math.min(innerWidth - 160, r.left + r.width / 2)), y = r.bottom + 10;
      if (y + 200 > innerHeight) y = Math.max(8, r.top - 210);
      d.style.left = (x - 150) + 'px'; d.style.top = y + 'px';
      document.body.appendChild(d); wnh = d;
      requestAnimationFrame(function () { d.classList.add('on'); });
    });
    a.addEventListener('mouseleave', function () { var d = wnh; if (!d) return; d.classList.remove('on'); wnhT = setTimeout(function () { d.remove(); if (wnh === d) wnh = null; }, 220); });
    a.addEventListener('click', function () { if (wnh) { wnh.remove(); wnh = null; } });
  };
  /* 08.12.2026: the same order on every page — Обучение → Zoom → Победители */
  var fixOrder = function () {
    [].forEach.call(document.querySelectorAll('ul.menuList'), function (ul) {
      var L = ul.querySelector(':scope > li > .phx-lnl'); if (!L) return;
      var after = L.closest('li'), Z = ul.querySelector(':scope > li > .phx-zhl'), Wn = ul.querySelector(':scope > li > .phx-wnl');
      if (Z) { var zl = Z.closest('li'); if (after.nextElementSibling !== zl) ul.insertBefore(zl, after.nextSibling); after = zl; }
      if (Wn) { var wl = Wn.closest('li'); if (after.nextElementSibling !== wl) ul.insertBefore(wl, after.nextSibling); }
      /* same look as the neighbours: an icon when the other items have one */
      if (Wn && !Wn.querySelector('.phx-ni') && ul.querySelector(':scope > li > a .phx-ni')) { var ic = document.createElement('i'); ic.className = 'phx-ni'; ic.innerHTML = CAP; Wn.insertBefore(ic, Wn.firstChild); }
      /* 08.12.2026: when the header gets crowded (a button next to the menu is cut — «My of…»), the menu items get tighter */
      var hd = ul.closest('header, .siteHeader, .headerWrapper, .cabHeader') || ul.parentElement && ul.parentElement.parentElement;
      if (hd && !ul.classList.contains('phx-tight')) {
        var cut = [].some.call(hd.querySelectorAll('a, button'), function (x) { return !ul.contains(x) && x.offsetWidth > 0 && x.scrollWidth > x.clientWidth + 2; }) || ul.scrollWidth > ul.clientWidth + 2;
        if (cut) ul.classList.add('phx-tight');
      }
    });
  };
  var addNav = function () {
    setTimeout(fixOrder, 0);
    var t = T();
    [].forEach.call(document.querySelectorAll('ul.menuList'), function (ul) {
      if (ul.querySelector(':scope > li > .phx-wnl')) return;
      var ref = ul.querySelector(':scope > li > .phx-zhl') || ul.querySelector(':scope > li > .phx-lnl'); if (!ref) return;
      var mod = ul.querySelector(':scope > li > a[href="/about/"]') || ref;
      var li = document.createElement('li'), a = document.createElement('a');
      a.href = '#winners'; a.className = (cls(mod.className) + ' phx-wnl').trim();
      a.innerHTML = (mod.querySelector('.phx-ni') ? '<i class="phx-ni">' + CAP + '</i>' : '') + '<span>' + esc(t.nav) + '</span>';
      a.addEventListener('click', function (e) { e.preventDefault(); open(); }); hoverPrev(a);
      li.appendChild(a); var rl = ref.closest('li'); ul.insertBefore(li, rl.nextSibling);
    });
    [].forEach.call(document.querySelectorAll('ul.cabMenuList'), function (ul) {
      if (ul.querySelector('.phx-wnl')) return;
      var ref = ul.querySelector('.phx-lnl'), rl = ref && ref.closest('li'); if (!rl) return;
      var li = document.createElement('li'), a = document.createElement('a');
      a.href = '#winners'; a.className = 'phx-wnl';
      a.innerHTML = '<span class="cabIcon phx-lnc">' + CAP + '</span> <span>' + esc(t.nav) + '</span>';
      a.addEventListener('click', function (e) { e.preventDefault(); open(); }); /* no hover cards in the cabinet sidebar: they cover the menu */
      li.appendChild(a); ul.insertBefore(li, rl.nextSibling);
      /* 08.12.2026: the cabinet menu items appear one by one, hologram style (computers, once per page) */
      if (!window.__phxCabHolo && window.innerWidth >= 1000) {
        window.__phxCabHolo = 1; HTOP = ul.getBoundingClientRect().top;
        /* 10.12.2026: no letter generation any more — the items and the blocks under the menu simply fade in one after another */
        var fadeIn = function (e, d, dur) {
          return; /* 14.12.2026: no fade — the menu is already on screen, hiding it made it blink after F5 */
          e.style.opacity = '0'; dur = 500; /* 13.12.2026: plain fade from dark, no slide */
          setTimeout(function () { e.style.transition = 'opacity ' + dur + 'ms ease, transform ' + dur + 'ms ease'; e.style.opacity = '1'; e.style.transform = 'none';
            setTimeout(function () { e.style.transition = ''; e.style.opacity = ''; e.style.transform = ''; }, dur + 80); }, d);
        };
        [].forEach.call(ul.querySelectorAll(':scope > li'), function (x) { var e = x.querySelector('a') || x; fadeIn(e, wave(e), 700); });
        var nx = ul.nextElementSibling, pn = ul.parentElement && ul.parentElement.nextElementSibling;
        [nx, pn].forEach(function (e) { if (e && e.offsetHeight > 20 && !e.contains(ul)) fadeIn(e, wave(e), 900); });
      }
    });
  };

  /* winner of the day: individuals only; a fixed shuffled order, so nobody repeats until everyone has been shown (same person from another contest is fine) */
  /* 09.12.2026: the order of «Partner of the day» is fixed once and for all — new winners are added to the end of the queue,
     so adding cards never changes today's partner (before, every new card reshuffled the whole order) */
  /* 14.12.2026: Elizabeth (card 28) moved to the end of the queue — Tom shows today, the order goes on without repeats */
  /* 17.12.2026: Angelica Marchenko (card 30) moved to the end of the queue at the operator's request — Keliks (card 56, not shown yet) shows today */
  var DAYORD = [4,23,38,14,46,24,55,34,19,59,9,3,22,48,6,54,56,43,17,29,49,50,16,37,53,40,39,36,10,21,13,20,18,26,11,51,41,44,57,33,12,25,32,58,35,8,52,45,47,7,28,30];
  var DAY = (function () {
    var a = DAYORD.filter(function (i) { return W[i] && !W[i][8] && !HIDE[i]; });
    W.forEach(function (w, i) { if (!w[8] && !HIDE[i] && i !== 42 && i !== 2 && a.indexOf(i) < 0) a.push(i); });
    return a;
  })();
  /* 08.12.2026 = Andreas Fox (card 34); the shuffled order goes on from him, still without repeats */
  /* day 20796 (09.12.2026, days since 1970 in UTC = London winter time) is position 8 of the queue */
  var dayIdx = function () { var n = DAY.length; return DAY[(((Math.floor(Date.now() / 864e5) - 20796 + 8) % n) + n) % n]; };

  /* 08.12.2026: the cabinet cards appear one after another like the support-chat hologram — built from code, bottom to top */
  var GLH = '01#%$▲▼/AIX<>';
  /* 08.12.2026: one top-to-bottom wave for the left menu and the right cards — each piece starts by its height on the screen */
  var HTOP = null;
  var wave = function (el) { return 200; }; /* 13.12.2026: everything appears together */

  /* 08.12.2026: menu items — only the letters are generated: random code characters settle into the real text, left to right */
  var SCH = '01#%$<>/\\|AIX*+=';
  var scramble = function (el, delay, dur) {
    if (window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    /* 09.12.2026: keep the real menu text before the letters start changing (the tab's own menu copies it) */
    try { var la = (el.closest && el.closest('a')) || (el.querySelector && el.querySelector('a')) || el; if (!la.__phxTx) la.__phxTx = la.textContent; } catch (e) {}
    var nodes = [], w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
    while (w.nextNode()) if (/\S/.test(w.currentNode.nodeValue)) nodes.push(w.currentNode);
    if (!nodes.length) return;
    var orig = nodes.map(function (n) { return n.nodeValue; }), total = orig.join('').length;
    var paint = function (shown, noise) {
      var used = 0;
      nodes.forEach(function (n, j) {
        var o = orig[j], out = '';
        for (var c = 0; c < o.length; c++, used++) out += (/\s/.test(o[c]) || used < shown) ? o[c] : (used < shown + noise ? SCH.charAt((Math.random() * SCH.length) | 0) : ' ');
        n.nodeValue = out;
      });
    };
    paint(0, 0); el.classList.add('phx-scr');
    setTimeout(function () {
      var t0 = performance.now();
      var fr = function (now) {
        var k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 2);
        paint(Math.floor(total * e), Math.ceil(total * Math.min(1, k * 2.2)));
        if (k < 1) requestAnimationFrame(fr); else { nodes.forEach(function (n, j) { n.nodeValue = orig[j]; }); el.classList.remove('phx-scr'); }
      };
      requestAnimationFrame(fr);
    }, delay);
  };
  var holoIn = function (el, delay, dur, sm) {
    /* 13.12.2026: no code-glyph hologram (heavy) — the card simply fades in from dark, together with the rest */
    if (el.__phxFd) return; el.__phxFd = 1; el.style.opacity = '0';
    setTimeout(function () { el.style.transition = 'opacity .5s ease'; el.style.opacity = '1'; setTimeout(function () { el.style.transition = ''; el.style.opacity = ''; }, 600); }, 200);
    return;
    dur = dur || 1700;
    if (window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    el.classList.add('phx-hz');
    setTimeout(function () {
      var W = el.offsetWidth, H = el.offsetHeight;
      el.classList.remove('phx-hz'); if (!W || !H) return;
      var hc = sm ? 'phx-hsm' : 'phx-hin'; el.style.animationDuration = (dur + 100) + 'ms'; el.classList.add(hc); setTimeout(function () { el.classList.remove(hc); el.style.animationDuration = ''; }, dur + 200);
      if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
      var cv = document.createElement('canvas'), dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.className = 'phx-hfx'; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      el.appendChild(cv);
      var ctx = cv.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var CW = 11, CH = 14, cols = Math.ceil(W / CW), rows = Math.ceil(H / CH), t0 = performance.now(), DUR = dur;
      var fr = function (now) {
        var lk = Math.min(1, (now - t0) / DUR), k = 1 - Math.pow(1 - lk, 3), scan = H * (1 - k);
        ctx.clearRect(0, 0, W, H); ctx.font = '11px Consolas,"Courier New",monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        for (var y = 0; y < rows; y++) {
          var py = y * CH + CH / 2, dist = py - scan; if (dist < -CH) continue;
          for (var x = 0; x < cols; x++) {
            if (Math.random() < 0.6) continue;
            var a = (dist < CH * 3 ? 0.95 : Math.max(0, 0.5 - (dist / H) * 0.9)) * (1 - k * 0.85); if (a <= 0.03) continue;
            ctx.fillStyle = dist < CH * 2 ? 'rgba(255,220,190,' + a + ')' : 'rgba(253,' + (90 + ((Math.random() * 60) | 0)) + ',3,' + a + ')';
            ctx.fillText(GLH.charAt((Math.random() * GLH.length) | 0), x * CW + CW / 2, py);
          }
        }
        ctx.fillStyle = 'rgba(253,75,3,' + (0.9 * (1 - k)) + ')'; ctx.fillRect(0, scan - 1, W, 2);
        var g = ctx.createLinearGradient(0, scan - 30, 0, scan + 10); g.addColorStop(0, 'rgba(253,75,3,0)'); g.addColorStop(1, 'rgba(253,75,3,' + (0.25 * (1 - k)) + ')'); ctx.fillStyle = g; ctx.fillRect(0, scan - 30, W, 40);
        ctx.strokeStyle = 'rgba(255,130,50,' + (0.85 * (1 - k)) + ')'; ctx.lineWidth = 1.5; ctx.strokeRect(1, Math.max(1, scan), W - 2, H - Math.max(1, scan) - 1);
        if (k < 1) requestAnimationFrame(fr); else { cv.style.opacity = '0'; setTimeout(function () { cv.remove(); }, 700); }
      };
      /* sm: the element is assembled from code — each cell holds a glyph that flickers and then dissolves at its own moment, no lines */
      var TH = [];
      for (var q = 0; q < cols * rows; q++) TH.push(0.15 + Math.random() * 0.85);
      var fs = function (now) {
        var k = Math.min(1, (now - t0) / DUR);
        ctx.clearRect(0, 0, W, H); ctx.font = '11px Consolas,"Courier New",monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        for (var y = 0; y < rows; y++) for (var x = 0; x < cols; x++) {
          var th = TH[y * cols + x], left = th - k; if (left <= 0) continue;
          var a = Math.min(1, left * 4) * (k < 0.1 ? k * 10 : 1); if (Math.random() < 0.25) continue;
          var hot = left < 0.08;
          ctx.fillStyle = hot ? 'rgba(255,230,200,' + a + ')' : 'rgba(253,' + (90 + ((Math.random() * 70) | 0)) + ',3,' + (a * 0.85) + ')';
          ctx.fillText(GLH.charAt((Math.random() * GLH.length) | 0), x * CW + CW / 2, y * CH + CH / 2);
        }
        if (k < 1) requestAnimationFrame(fs); else { cv.style.opacity = '0'; setTimeout(function () { cv.remove(); }, 500); }
      };
      requestAnimationFrame(sm ? fs : fr);
    }, delay);
  };
  var addDay = function () {
    if (window.innerWidth < 1000) return;
    if (!document.querySelector('.cabWrapper, .cabMenuContainer')) return;
    var pdf = document.querySelector('.phx-pdfc.vt') || document.querySelector('.cabWrapper .phx-pdfc'), ex = document.querySelector('.phx-wnd');
    if (!pdf) return;
    /* show it only once the PDF block is in the right column — no flash on the left while the cabinet is still being arranged */
    var right = document.querySelector('.cabRightContent'); if (!right || !right.contains(pdf)) { if (ex) ex.remove(); return; }
    /* keep the card right under the PDF block (the cabinet moves that block into the right column) */
    if (ex) { if (ex.previousElementSibling !== pdf) pdf.parentNode.insertBefore(ex, pdf.nextSibling); return; }
    var i = dayIdx(), w = W[i], t = T(), pp = CARDP[i], now = new Date();
    var ds = ('0' + now.getUTCDate()).slice(-2) + '.' + ('0' + (now.getUTCMonth() + 1)).slice(-2);
    var d = document.createElement('div'); d.className = 'phx-wnd' + (pp ? ' tc-' + pp.t[0] : ''); d.setAttribute('translate', 'no');
    d.innerHTML = '<div class="k">' + CAP + '<span>' + esc(t.day) + '</span><em>' + ds + '</em></div>' +
      '<div class="ph"><div class="im" style="' + bg(i, 1) + '"></div>' + badge(pp) + '<div class="ov"><div class="nm">' + flag(w[1]) + '<span>' + esc(w[0]) + '</span></div><div class="pz">' + esc(prize(w)) + '</div></div></div>' +
      '<div class="tx"><div class="ev">' + esc(evT(w[4])) + (w[5] ? ' · ' + fmtD(w[5]) : '') + '</div><span class="al">' + esc(t.allw) + '</span></div>';
    /* 10.12.2026: a full poster (it already carries the name and the prize) is shown whole — no crop, no caption over it */
    if (IMG[i]) {
      d.classList.add('phx-full');
      var pim = new Image(); pim.onload = function () { var im = d.querySelector('.im'); if (im && pim.naturalWidth) im.style.aspectRatio = pim.naturalWidth + ' / ' + pim.naturalHeight; }; pim.src = IMG[i];
    }
    d.addEventListener('click', function () { open(); });
    pdf.parentNode.insertBefore(d, pdf.nextSibling);
    /* 08.12.2026: right column draws in order — PDF presentation, then «Партнёр дня», then Challenge 2.0 */
    if (!window.__phxPdfHolo) { window.__phxPdfHolo = 1; holoIn(pdf, 150, 2000, 1); }
    holoIn(d, 1600, 2400, 1);
  };

  /* 08.12.2026: Challenge 2.0 card under «Партнёр дня» in the cabinet sidebar — Violetta, perks, live timer; opens the Violetta window */
  var two = function (x) { return ('0' + x).slice(-2); };
  var wncT = 0;
  var addCh = function () {
    var ex = document.querySelector('.phx-wnc');
    if (Date.now() > NEXT.end) { if (ex) ex.remove(); return; }
    var day = document.querySelector('.phx-wnd');
    if (!day) { if (ex) ex.remove(); return; }
    if (ex) { if (ex.previousElementSibling !== day) day.parentNode.insertBefore(ex, day.nextSibling); return; }
    var lg = lgV(), V = VT[lg];
    var d = document.createElement('div'); d.className = 'phx-wnc'; d.setAttribute('translate', 'no'); if (lg === 'ar' || lg === 'fa') d.setAttribute('dir', 'rtl');
    d.innerHTML = '<div class="k"><span>CHRISTMAS CHALLENGE</span><em>LIVE</em></div>' +
      '<div class="ph"><i class="gl"></i><img src="' + VIO_IMG + '" alt=""><div class="nmv"><b>' + esc(V[0]) + '</b><small>' + esc(V[1]) + '</small></div></div>' +
      '<div class="tx"><ul><li>' + esc(V[3]) + '</li><li>' + esc(V[4]) + '</li></ul><div class="tl"><small>' + esc(V[7]) + '</small><span class="tt"></span></div><span class="go">' + esc(V[6]) + ' →</span></div>';
    d.addEventListener('click', function () { vio(); });
    day.parentNode.insertBefore(d, day.nextSibling); holoIn(d, document.querySelector('.phx-wnd.phx-hz') ? 3400 : 300, 2400, 1);
    var upd = function () { var t = document.querySelector('.phx-wnc .tt'); if (!t) return; var v = left4(); t.textContent = v[0] + ':' + two(v[1]) + ':' + two(v[2]) + ':' + two(v[3]); };
    if (NEXT.noTimer) { var tt0 = d.querySelector('.tt'); if (tt0) tt0.remove(); } else { upd(); clearInterval(wncT); wncT = setInterval(upd, 1000); }
  };

  var tick = function () { try { addNav(); addDay(); addCh(); } catch (e) {} };
  tick(); setTimeout(tick, 1500); setTimeout(tick, 4000);
  var dt = 0; new MutationObserver(function () { clearTimeout(dt); dt = setTimeout(tick, 400); }).observe(document.body, { childList: true, subtree: true });
  if (/^#winners/.test(location.hash)) setTimeout(function () { open(location.hash === '#winners-rating' ? 'rate' : undefined); }, 600);
  window.addEventListener('hashchange', function () { if (/^#winners/.test(location.hash)) open(location.hash === '#winners-rating' ? 'rate' : undefined); });
})();

/* 23.12.2026: day mode — the Challenge card perks in the cabinet were white on the white card */
;(function () { try { var st = document.createElement('style'); st.textContent = 'html.phx-day .phx-wnc .tx li{color:#3a2416!important}'; document.head.appendChild(st); } catch (e) {} })();
