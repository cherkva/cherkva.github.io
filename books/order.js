// The order of the Liturgy for any new style date: which antiphons, troparia, readings and verses the day has.
// Names only, no texts. The rules follow the Typikon (cherkva.org/typikon); where it is silent, the note says so.
// makeOrder(C, D): C is the calendar (bg-orthodox-calendar.js); D = { saints, gospels, ep } from build.mjs.

const by = (md, table) => table.find(([from, to]) => md >= from && md <= to);
const range = (n, a, b) => n >= a && n <= b;
const DOW = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
const MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];

/* ---- the fixed great feasts: forefeast, day, days within, leavetaking ---- */
const FEASTS = [
  // id, forefeast from, day, leavetaking, its Apostle
  ['bth', '09-07', '09-08', '09-12', 'september/8'], ['ex', '09-13', '09-14', '09-21', 'september/14'],
  ['en', '11-20', '11-21', '11-25', 'november/21'], ['nat', '12-20', '12-25', '12-31', 'december/25'],
  ['circ', '01-01', '01-01', '01-01', 'january/1'], ['theo', '01-02', '01-06', '01-14', 'january/6'],
  ['meet', '02-01', '02-02', '02-09', 'february/2'], ['tf', '08-05', '08-06', '08-13', 'august/6'],
  ['do', '08-14', '08-15', '08-23', 'august/15'], ['an', '03-24', '03-25', '03-25', 'march/25'],
];
const NAME = { bth: 'Рождество Богородично', ex: 'Въздвижение', en: 'Въведение Богородично', nat: 'Рождество Христово', circ: 'Обрезание Господне', theo: 'Богоявление', meet: 'Сретение', tf: 'Преображение', do: 'Успение Богородично', an: 'Благовещение' };
const FEAST = {
  nat: { al: [1, '18:2', '18:3'], com: 'deliver', after: 'nat', ps: [['110:1', '110:2', '110:3', '110:4'], ['111:1', '111:2', '111:3', '111:4'], ['109:1', '109:2', '109:3']] },
  theo: { al: [4, '28:1', '28:3'], com: 'grace', after: 'theo', ps: [['113:1', '113:2', '113:3', '113:5'], ['114:1', '114:2', '114:3', '114:5'], ['117:1', '117:2', '117:3', '117:4']] },
  meet: { al: [8, 'Лк 2:29', 'Лк 2:32'], com: 'cup', ps: [['44:2', '44:3'], ['44:4', '44:5', '44:6', '44:7'], ['44:11', '44:13', '44:18']] },
  bth: { al: [8, '44:11', '44:13'], com: 'cup', second: 'r_saints' }, en: { al: [8, '44:11', '44:13'], com: 'cup', second: 'r_saints' },
  do: { al: [2, '131:8', '131:11'], com: 'cup', second: 'r_saints' }, ex: { al: [1, '73:2', '73:12'], com: 'sign', after: 'ex' },
  tf: { al: [8, '88:12', '88:16'], com: 'light', after: 'tf' }, circ: { al: [8, '79:2', '36:30'], com: 'praise', after: 'circ' }, an: { al: [1, '71:6', '71:17'], com: 'sion' },
};

/* ---- kinds of saints: general troparion, alleluia, communion verse, general Apostle ---- */
const KIND = {
  theotokos: ['', 'св. Богородица', [8, '44:11', '44:13'], 'cup'],
  angels: ['g_angels', 'ангелите', [5, '148:2', '148:5'], 'angels'],
  prophet: ['g_prophet', 'пророк', [5, '98:6', '96:11'], 'memory', 'prophets'], prophets: ['g_prophet', 'пророци', [5, '98:6', '96:11'], 'rejoice', 'prophets'],
  apostle: ['g_apostle', 'апостол', [1, '88:6', '88:8'], 'earth', 'apostles'], apostles: ['g_apostles', 'апостоли', [1, '88:6', '88:8'], 'earth', 'apostles'],
  hierarch: ['g_hierarch', 'светител', [2, '36:30', '36:31'], 'memory', 'hierarch'], hierarchs: ['g_fathers', 'светители', [2, '131:9'], 'rejoice', 'hierarchs'],
  hieromartyr: ['g_hieromartyr', 'свещеномъченик', [2, '131:9'], 'memory', 'hieromartyr'], hieromartyrs: ['g_fathers', 'свещеномъченици', [2, '131:9'], 'rejoice', 'hieromartyrs'],
  martyr: ['g_martyr', 'мъченик', [4, '91:13'], 'memory', 'martyr'], martyrs: ['g_martyrs', 'мъченици', [4, '33:18', '33:20'], 'rejoice', 'martyrs'],
  womanmartyr: ['g_womanmartyr', 'мъченица', [1, '39:2', '32:1'], 'memory', 'women-martyrs'], womenmartyrs: ['g_womenmartyrs', 'мъченици', [1, '39:2', '32:1'], 'rejoice', 'women-martyrs'],
  monk: ['g_monk', 'преподобен', [1, '111:1', '111:2'], 'memory', 'venerable'], monks: ['g_fathers', 'преподобни', [1, '111:1', '111:2'], 'rejoice', 'venerables'],
  monkmartyr: ['g_monk', 'преподобномъченик', [1, '111:1', '111:2'], 'memory', 'monk-martyr'], monkmartyrs: ['g_fathers', 'преподобномъченици', [1, '111:1', '111:2'], 'rejoice', 'monk-martyrs'],
  nun: ['g_nun', 'преподобна', [1, '39:2', '32:1'], 'memory', 'venerable-women'], confessor: ['g_confessor', 'изповедник', [1, '111:1', '111:2'], 'memory', 'confessors'],
  unmerc: ['unmerc', 'безсребреници', [2, '132:1'], 'rejoice', 'unmercenaries'], desert: ['g_desert', 'пустинник', [1, '111:1', '111:2'], 'memory', 'venerable'],
  slez: ['slez', 'преподобен', [1, '111:1', '111:2'], 'memory', 'venerable'], forerunner: ['', '', [4, '91:13', '91:14'], 'memory'], righteous: ['', '', [1, '36:39'], 'rejoice'],
  boris: ['', '', [1, '88:20', '88:21'], 'memory', 'hierarch'], equal: ['', '', [2, '36:30', '36:31'], 'memory', 'hierarch'], nun_equal: ['', '', [1, '39:2', '32:1'], 'memory', 'venerable-women'],
};
const GENERAL = { 'mother-of-god': 'theotokos', 'bodiless-powers': 'angels', prophets: 'prophets', apostles: 'apostle', hierarch: 'hierarch', hierarchs: 'hierarchs', hieromartyr: 'hieromartyr', hieromartyrs: 'hieromartyrs',
  'monk-martyr': 'monkmartyr', 'monk-martyrs': 'monkmartyrs', martyr: 'martyr', martyrs: 'martyrs', venerable: 'monk', venerables: 'monks', unmercenaries: 'unmerc', 'women-martyrs': 'womanmartyr', 'women-monk-martyrs': 'womanmartyr', 'venerable-women': 'nun', confessors: 'confessor' };

// Readings under a date that belong to someone else than the saint of our table
const OTHER = { '07-05': ['преп. Атанасий Атонски'], '01-16': ['Веригите на св. апостол Петър', 'apostle'], '12-26': ['Събора на св. Богородица', 'theotokos'], '07-27': ['св. Седмочисленици', 'hierarchs'], '02-24': ['св. Йоан Кръстител', 'forerunner'] };

/* ---- alleluias ---- */
const AL_TONE = { 1: ['17:48', '17:51'], 2: ['19:2', '19:10'], 3: ['30:2', '30:3'], 4: ['44:5', '44:8'], 5: ['88:2', '88:3'], 6: ['90:1', '90:2'], 7: ['91:2', '91:3'], 8: ['94:1', '94:2'] };
const AL_WEEKDAY = [, [5, '148:2'], [4, '91:13', '91:14'], [8, '44:11', '44:13'], [1, '88:6', '88:8'], [1, '73:2', '73:12'], [4, '33:18', '33:20']];
// By fixed date, from Fr. Ivan Latkovski's Menaia
const AL_DATE = {
  '09-01': [4, '64:2', '64:12'], '09-23': [4, '91:13', '91:14'], '09-26': [1, '88:6', '88:8'], '10-01': [8, '44:11', '44:13'], '10-10': [4, '33:18', '33:20'], '10-14': [1, '39:2', '32:1'], '10-19': [8, '111:1', '111:2'],
  '10-26': [4, '91:13'], '11-01': [2, '132:1'], '11-08': [2, '148:2'], '12-06': [4, '131:9', '131:13'], '12-12': [4, '131:9', '131:13'], '12-26': [8, '131:8', '131:11'], '01-07': [5, '96:11', '96:12'], '01-30': [4, '88:6', '88:8'],
  '02-10': [4, '91:13'], '02-11': [4, '15:3'], '02-24': [4, '91:13', '84:12'], '03-09': [4, '65:1', '65:2'], '05-02': [1, '88:20', '88:21', '20:2'], '05-06': [4, '91:13', '91:14'], '05-11': [4, '131:9', '48:2'], '05-25': [5, '96:11', '84:12'],
  '06-24': [1, 'Лк 1:68', 'Лк 1:76'], '06-29': [4, '88:6', '88:8'], '07-01': [8, '111:1', '111:2'], '07-20': [4, '98:6'], '07-27': [2, '36:30', '131:9'], '08-01': [4, '73:2', '73:12', '33:18'], '08-18': [8, '111:1', '111:2'], '08-29': [4, '91:13', '91:14'],
};
const AL_SLUG = {
  'october/sunday-of-the-fathers': [1, '49:1', '49:5'], 'july/sunday-of-the-fathers': [1, '49:1', '49:5'], 'december/sunday-of-the-forefathers': [4, '98:6'], 'december/sunday-before-nativity': [4, '43:2', '43:8'], 'december/sunday-after-nativity': [4, '131:1'],
  'january/sunday-before-theophany': [8, '66:2'], 'january/sunday-after-theophany': [5, '88:2', '88:3'], 'september/sunday-before-exaltation': [1, '88:20', '88:22'], 'september/sunday-after-exaltation': [1, '73:2', '73:12'],
  'triodion/meatfare-saturday': [8, '64:5'], 'triodion/meatfare-sunday': [8, '94:1', '94:2'], 'triodion/cheesefare-saturday': [1, '91:14'], 'triodion/cheesefare-sunday': [6, '91:2'], 'triodion/theodore-saturday': [4, '91:13'], 'triodion/sunday-of-orthodoxy': [4, '98:6'],
  'triodion/veneration-of-the-cross': [1, '73:2', '73:12'], 'triodion/week-5-saturday': [8, '44:11', '44:13'], 'triodion/lazarus-saturday': [5, '92:1'], 'triodion/palm-sunday': [1, '97:1', '97:3'], 'triodion/great-thursday': [6, '40:2', '40:6', '40:10'],
  'pentecostarion/pascha': [4, '101:14', '101:20'], 'pentecostarion/bright-monday': [1, '88:6', '88:8'], 'pentecostarion/bright-tuesday': [8, '131:8', '131:11'], 'pentecostarion/bright-wednesday': [8, '44:11'], 'pentecostarion/bright-thursday': [4, '44:5', '44:8'],
  'pentecostarion/bright-friday': [8, '88:6', '88:8', '44:11'], 'pentecostarion/bright-saturday': [5, '92:1'], 'pentecostarion/thomas-sunday': [8, '94:1', '94:3'], 'pentecostarion/myrrh-bearing-women': [8, '84:2', '84:11'], 'pentecostarion/paralytic': [5, '88:2', '88:3'],
  'pentecostarion/mid-pentecost': [1, '73:2', '73:12'], 'pentecostarion/samaritan-woman': [4, '44:5', '44:8'], 'pentecostarion/blind-man': [8, '118:132', '118:133'], 'pentecostarion/ascension': [2, '46:6', '46:2'], 'pentecostarion/holy-fathers': [1, '49:1', '49:5'],
  'pentecostarion/pentecost': [1, '32:6', '32:13'], 'weeks/1/sunday': [4, '33:18', '33:20'], 'occasions/memorial-service': [8, '64:5'], 'triodion/john-of-the-ladder': [8, '91:2', '91:3'],
};
const SLAV_AL = /bright-(monday|tuesday|wednesday|thursday|saturday)|cheesefare-saturday|sunday-of-orthodoxy|sunday-before-exaltation|sunday-(before|after)-(nativity|theophany)$/;

/* ---- the Old Testament at Vespers in Lent, Monday to Friday: Genesis and Proverbs; in Holy Week Exodus and Job ---- */
export const LENT_OT = [
  'Битие 1:1–13 + Притчи 1:1–20 / Битие 1:14–23 + Притчи 1:20–33 / Битие 1:24–2:3 + Притчи 2:1–22 / Битие 2:4–19 + Притчи 3:1–18 / Битие 2:20–3:20 + Притчи 3:19–34',
  'Битие 3:21–4:7 + Притчи 3:34–4:22 / Битие 4:8–15 + Притчи 5:1–15 / Битие 4:16–26 + Притчи 5:15–6:3 / Битие 5:1–24 + Притчи 6:3–20 / Битие 5:32–6:8 + Притчи 6:20–7:1',
  'Битие 6:9–22 + Притчи 8:1–21 / Битие 7:1–5 + Притчи 8:32–9:11 / Битие 7:6–9 + Притчи 9:12–18 / Битие 7:11–8:3 + Притчи 10:1–22 / Битие 8:4–21 + Притчи 10:31–11:12',
  'Битие 8:21–9:7 + Притчи 11:19–12:6 / Битие 9:8–17 + Притчи 12:8–22 / Битие 9:18–10:1 + Притчи 12:23–13:9 / Битие 10:32–11:9 + Притчи 13:19–14:6 / Битие 12:1–7 + Притчи 14:15–26',
  'Битие 13:12–18 + Притчи 14:27–15:4 / Битие 15:1–15 + Притчи 15:7–19 / Битие 17:1–9 + Притчи 15:20–16:9 / Битие 18:20–33 + Притчи 16:17–17:17 / Битие 22:1–18 + Притчи 17:17–18:5',
  'Битие 27:1–41 + Притчи 19:16–25 / Битие 31:3–16 + Притчи 21:3–21 / Битие 43:26–31; 45:1–16 + Притчи 21:23–22:4 / Битие 46:1–7 + Притчи 23:15–24:5 / Битие 49:33–50:26 + Притчи 31:8–31',
];
export const HOLY_OT = { '-6': ['Изход 1:1–20', 'Иов 1:1–12'], '-5': ['Изход 2:5–10', 'Иов 1:13–22'], '-4': ['Изход 2:11–22', 'Иов 2:1–10'], '-3': ['Изход 19:10–19', 'Иов 38:1–23; 42:1–5', 'Исаия 50:4–11'] };

/* ---- the resurrection prokeimena by tone stand in the Apostle at the 9th to the 16th Sunday ---- */
const TONE_SUNDAY = t => `weeks/${t === 8 ? 9 : t + 9}/sunday`;

const WEEKDAY = [{ v: 'fixed_ant1', r: 'r_virgin' }, { v: 'fixed_ant2', r: 'r_saints' }, { beat: 1 }];
const SUNDAY = [{ whole: ['102', '145'] }, { v: [], r: 'r_res', times: 3 }, { beat: 1 }];

// On Sundays only the first saint of the date has a troparion, but here others, or none
const SUNDAY_SAINTS = { '07-13': [], '07-15': [1], '07-27': [0, 1], '08-01': [], '08-23': [], '09-13': [], '10-01': [0, 1], '10-18': [0, 1] };

const NOTE = {
  gen: 'За светия без собствен тропар в книгите, които имаме, стои общият тропар за такъв светия.',
  late: 'Книгата от 1926 г. няма апостол за този ден. Когато Пасха е късна, седмиците ѝ не стигат. Затова стоят общите четива за светията.',
  week: 'Апостолът от 1926 г. печата към това четиво и прокимена за деня от седмицата. Тук стои прокименът на празника.',
  slav: 'Мястото на евангелието е по славянския ред и не е сверено с българско богослужебно евангелие.',
  com: 'Типикът не назовава причастния за делничните дни на празника. Взет е причастният на самия празник.',
  dis: 'Празничният отпуст не е в Служебника, който ползваме. Тук стои обикновеният.',
  both: 'Показани са и неделните четива, и тези на светията. Официалните календари от 2022 г. насам дават първо неделните, а другите в скоби. По-старите дават най-често само едните.',
  bothw: 'Показани са и четивата на светията, и редовните за деня от седмицата.',
  sat: 'Общото правило в Типика за съботите е кондакът „Яко начатки естества“. Таблицата в края му не прави разлика за събота и дава „Предстателство християн“.',
  alweek: 'Алилуарият за този ден го няма в книгите, които имаме. Взет е този на неделята.',
  alslav: 'Алилуарият е по славянския ред. Книгите, които имаме, не го дават.',
};

export function makeOrder(C, D) {
  const { saints, gospels: G, ep: E } = D;
  const num = n => `${n}-${n % 10 === 1 && n % 100 !== 11 ? 'ва' : n % 10 === 2 && n % 100 !== 12 ? 'ра' : [7, 8].includes(n % 10) && ![17, 18].includes(n % 100) ? 'ма' : 'та'}`;

  // One address of the Apostle from the calendar: its reading, and what to call it when the day has several
  function reading(e, row, md) {
    const [path, hash] = e.url.split('/epistle/')[1].split('#'), slug = path.replace(/\/$/, '');
    const m = slug.match(/^([a-z]+)\/(\d+)$/), date = m && MONTHS.includes(m[1]) ? `${String(MONTHS.indexOf(m[1]) + 1).padStart(2, '0')}-${m[2].padStart(2, '0')}` : null;
    let i = 0;
    if (slug === 'december/24' || slug === 'january/5') i = E[slug].findIndex(a => /вечернята/i.test(a.of ?? ''));
    else if (slug === 'triodion/great-saturday') i = 1;
    else if (/^general\//.test(slug) && /^\d$/.test(hash ?? '')) i = hash - 1;
    let s = e.bg.replace(/^Апостол, /, '').replace(/: [^:]*$/, '').replace(/ \((?:общ апостол|преместена)[^)]*\)/, '');
    const day = s.match(/^(понеделник|вторник|сряда|четвъртък|петък|събота), (\d+)\. седмица/), sun = s.match(/^(\d+)\. неделя(.*)$/);
    if (day) s = `${day[1]} от ${num(+day[2])} седмица${/Пасха/.test(s) ? ' след Пасха' : ''}`;
    else if (sun) s = `${num(+sun[1])} неделя${sun[2]}`;
    else if (/^\d+ [а-я]+/.test(s)) {
      s = s.replace(/^\d+ [а-я]+(?:, )?/, '').replace('(Гергьовден)', 'св. Георги').replace('отдание', 'отданието').trim();
      if (!s) { const r = row?.s ?? []; s = OTHER[date]?.[0] ?? (date === md && FEASTS.find(q => q[2] === md) ? NAME[FEASTS.find(q => q[2] === md)[0]] : ''); }
      if (!s) { const r = row?.s ?? []; s = r.length === 1 ? r[0].label : r.length && /^(?!t_)./.test(r[0].id ?? '') && /^(t_.*)?$/.test(r[1].id ?? '') ? r[0].label : 'светиите на деня'; }
    }
    s = s.replace(/^Неделя/, 'Неделята').replace(/^Събота/, 'Съботата').replace(/^Доростолски/, 'Доростолските').replace(/преподобн[иа] /, 'преп. ');
    // Some saints borrow the Apostle of a weekday or a Sunday
    const lent = slug === 'weeks/1/monday' && !day ? md === '11-09' ? 'hierarch' : 'monk' : slug === 'weeks/15/sunday' && !sun ? 'martyrs' : null;
    return { slug, i, of: `за ${s}`, lent, date, own: !!date && date === md, week: !lent && /^weeks\/|^pentecostarion\/week-|^triodion\/(?:meat|cheese)fare-(?!s)/.test(slug), general: lent ?? (/^general\//.test(slug) && GENERAL[slug.slice(8)]) };
  }

  const hymn = s => {
    if (s.id) return /^t_|^pains$/.test(s.id) ? { id: s.id, of: `Тропар на ${s.label}` } : { id: s.id }; // the Menaion has one text for several saints
    const k = KIND[s.tr ?? s.kind];
    if (k === KIND.slez) return { id: 'slez', name: s.name, cn: s.cn, of: `Тропар на ${s.label}` };
    return { id: k[0], name: s.name, cn: s.cn, of: `Общ тропар за ${k[1]}, за ${s.label}`, g: 1 };
  };

  return function order(iso) {
    const [y, m, dd] = iso.split('-').map(Number), md = iso.slice(5), x = C.day(iso);
    const p = x.daysFromPascha, w = x.weekday.index, sun = w === 0;
    const days = p >= 0 ? p : Math.round((Date.UTC(y, m - 1, dd) - Date.parse(isoOf(C.pascha(y - 1)))) / 864e5);
    const tone = (Math.floor(days / 7) + 7) % 8 + 1;
    const ids = new Set(x.observances.map(o => o.id).filter(Boolean)), sid = x.observances.find(o => o.type === 'sunday')?.id;
    const typ = x.typikon.map(t => t.url.split('/typikon/')[1]);
    const dateOf = a => { const q = a.match(/^([a-z]+)\/(\d+)\//); return q && MONTHS.includes(q[1]) ? `${String(MONTHS.indexOf(q[1]) + 1).padStart(2, '0')}-${q[2].padStart(2, '0')}` : null; };
    const n = new Set();

    const r = {
      d: iso, wd: x.weekday.bg, t: x.title.bg, en: x.title.en, o: x.observances.filter(o => o.name.bg !== x.title.bg && o.type !== 'civil').map(o => o.name.bg),
      typ: x.typikon.map(t => ({ bg: t.bg, url: t.url })), lit: 'chr', tone, sun, n: [],
    };

    /* the great feast whose days these are */
    let feast, stage;
    for (const [id, fore, day, leave, slug] of FEASTS) if (md >= fore && md <= leave) { feast = { id, slug, ...FEAST[id] }; stage = md < day ? 'fore' : md === day ? 'day' : md === leave ? 'leave' : 'in'; }
    if (md === '03-26' && w === 6 && [-36, -29, -22].includes(p)) { feast = { id: 'an', slug: 'march/25', ...FEAST.an }; stage = 'leave'; }
    if (feast?.id === 'an' && stage === 'fore' && w !== 0 && w !== 6) feast = stage = undefined;
    // The Meeting ends early when the memorial Saturday falls within its days (Typikon, 10 February, case 4)
    const meetEarly = p === -58 && (md === '02-09' || md === '02-10');
    if (meetEarly) { feast = { id: 'meet', slug: 'february/2', ...FEAST.meet }; stage = 'leave'; }
    const f = feast?.id, on = stage === 'day', within = stage === 'day' || stage === 'in' || stage === 'leave';

    /* is there a Liturgy, and which */
    const royal = w === 5 && x.epistle.some(e => /december\/24|january\/5/.test(e.url)) && md !== '12-24' && md !== '01-05';
    const ownEp = x.epistle.some(e => dateOf(e.url.split('/epistle/')[1] ?? '') === md);
    const moved = [...new Set(typ.map(dateOf).filter(q => q && q !== md && q !== '02-02' && !(meetEarly && q === '02-10' && md === '02-10')))].map(q => q === '04-23' ? '05-06' : q).filter(q => saints[q]);
    const movedRows = moved.map(q => ({ ...saints[q], md: q }));
    const none = why => ({ ...r, lit: null, why, st: names(x.observances, md, null, movedRows) }); // Vespers and Matins name the saints also where there is no Liturgy
    if (p === -2) return none('На Велики петък не се служи Литургия. Четат се царските часове, а следобед е вечернята с изнасянето на Плащаницата.');
    if (royal) return none(`Днес се четат царските часове. ${/^12/.test(md) ? 'Рождество Христово' : 'Богоявление'} е в ${md === '12-22' || md === '01-03' ? 'понеделник' : 'неделя'}, затова те са преместени в петък и Литургия няма.`);
    if ((p === -53 || p === -51) && !ownEp) return none('В сряда и петък на Сирната седмица не се служи Литургия.');
    const lent = range(p, -48, -9) && w > 0 && w < 6;
    if (lent && md !== '03-25') {
      if ((w === 3 || w === 5 || p === -17) && md === '03-24') return none('Утре е Благовещение. Типикът не предвижда Преждеосвещена литургия в навечерието.');
      if (w === 3 || w === 5 || p === -17 || ownEp) r.lit = 'pre';
      else return none('В понеделник, вторник и четвъртък на Великия пост не се служи Литургия, освен ако се падне по-голям празник.');
    }
    if (range(p, -6, -4)) r.lit = 'pre';
    if (md === '01-01' || [-42, -35, -28, -21, -14].includes(p) && md !== '03-25') r.lit = 'bas';
    if (p === -3 || p === -1) { r.lit = 'ves'; r.ves = p === -3 ? 'thu' : 'sat'; }
    if (md === '12-24' || md === '01-05') { if (w > 0 && w < 6) { r.lit = 'ves'; r.ves = md === '12-24' ? 'nat' : 'theo'; } }
    if ((md === '12-25' || md === '01-06') && w < 2) r.lit = 'bas';

    /* the saints: today's, and a service that the Typikon moves here */
    const today = saints[md];
    const saintsCase = typ.some(a => a.startsWith('general/saints/'));
    let eps = r.lit === 'ves' || !/^(12-24|01-05)$/.test(md) ? x.epistle : x.epistle.filter(e => !/december\/24|january\/5/.test(e.url));
    eps = eps.map(e => reading(e, saints[(q => q === '04-23' ? '05-06' : q)(dateOf(e.url.split('/epistle/')[1]) ?? md)] ?? today, md));
    if (md === '05-06' || moved.includes('05-06')) for (const e of eps) if (e.slug === 'april/23') e.own = true;
    // Triodion Sundays bring a general Apostle for their own saint, and the 3rd Sunday after Pentecost the one of the martyrs of Dorostol
    const dorostol = p === 70 && eps.some(e => e.slug === 'april/23');
    const own = eps.some(e => e.own || (e.general || e.date) && ![-35, -21, -14, 70].includes(p));
    const keeps = !!today && (own || saintsCase || !within && stage !== 'fore' && typ.some(a => dateOf(a) === md)) && !(on && f !== 'circ');
    const celebrated = keeps || movedRows.length > 0;
    const row = movedRows.length && !(today && (own || typ.some(a => dateOf(a) === md))) ? movedRows[0] : today;
    r.keeps = celebrated;

    /* readings */
    if (r.lit === 'pre') eps = eps.filter(e => !e.week);
    if (!eps.length && r.lit !== 'pre' && row) {
      const k = row.s[0].kind, slug = 'general/' + (KIND[k][4] ?? 'venerable');
      eps = [{ slug, i: 0, of: '', general: k }]; n.add(NOTE.late);
    }
    const queue = movedRows.flatMap(q => q.go ?? []).concat(today?.go ?? []);
    const go = [];
    const gospelOf = e => {
      if (e.lent === 'martyrs') return { r: 'Мт 10:32–38' };
      const g = G.slug[e.slug]; if (g) return g;
      const wk = !e.lent && e.slug.match(/^weeks\/(\d+)\/([a-z]+)$/);
      if (wk) return wk[2] === 'sunday' ? G.sunday[+wk[1] === 1 ? 'allsaints' : sid] ?? G.sunday['pentecost' + wk[1]] ?? G.sunday[{ 2: 'bulgariansaints', 16: 'talents', 17: 'canaanite' }[wk[1]]] : week(`weeks/${wk[1]}`, wk[2]);
      const q = e.slug.match(/^(pentecostarion)\/(bright|week-\d)-([a-z]+)$/) ?? e.slug.match(/^(triodion)\/(meatfare|cheesefare)-([a-z]+)$/);
      if (q) return week(`${q[1]}/${q[2]}`, q[3]);
      const fixed = e.date && G.fixed[e.date];
      if (fixed && (e.own || e.date === md)) return fixed;
      if (md === '08-23') return G.fixed['08-23'];
      const dated = eps.some(o => o.date);
      if ((e.date || e.general && !dated) && queue.length) return queue.shift();
      const k = e.general ? (e.general === 'apostle' && row?.s[0].kind === 'apostles' ? 'apostles' : e.general) : row?.s[Math.min(eps.filter(o => o.date || o.general).indexOf(e), row.s.length - 1)]?.kind;
      return G.kind[k] ?? (k && G.kind[GENERAL[KIND[k]?.[4]]]);
    };
    const week = (key, day) => { const g = G.weeks[key]?.[DOW.indexOf(day) - 1]; return g && { r: g, slav: 1 }; };
    const several = eps.length > 1;
    r.ap = eps.map(e => ({ slug: e.slug, i: e.i, ...(several && { of: e.of }) }));
    for (const e of eps) {
      const g = p === 70 && e.slug === 'april/23' ? G.kind.martyr : gospelOf(e);
      if (!g) { (r.miss ??= []).push('gospel ' + e.slug); continue; }
      if (go.some(q => q.r === g.r)) { delete go.find(q => q.r === g.r).of; continue; }
      go.push({ r: g.r, ...(several && { of: e.of }), ...(g.slav && { slav: 1 }) });
    }
    if (go.length === 1) delete go[0].of;
    // A Sunday that keeps its own Apostle but the feast's Gospel, or the reverse
    if (md === '03-25' && p === -42) go.splice(0, 9, { r: G.fixed['03-25'].r });
    r.go = go;
    if (r.lit === 'pre' && range(p, -6, -4)) r.go = [{ r: ['Мт 24:3–35', 'Мт 24:36–26:2', 'Мт 26:6–16'][p + 6] }];
    if (r.go.some(g => g.slav)) n.add(NOTE.slav);
    if (several && r.lit !== 'pre') n.add(sun ? NOTE.both : NOTE.bothw);

    /* prokeimena: of the feast in its days, by tone on ordinary Sundays, else as the Apostle prints them */
    const seen = new Set(), prs = [], al = [];
    const pk = (slug, i, of, all) => (E[slug]?.[i]?.pk ?? []).slice(0, all ? 9 : 1).forEach((q, k) => { if (!seen.has(q)) { seen.add(q); prs.push({ slug, i, k, ...(of && { of }) }); } });
    const addAl = (a, of) => { if (a && !al.some(q => q.v[0] === a[1])) al.push({ t: a[0], v: a.slice(1), ...(of && { of }) }); };
    const days2 = within && !sun && f !== 'circ' && md !== '12-26' && md !== '01-07';   // the weekdays of a feast; the two synaxes have their own
    if (days2 && !eps.some(e => /saturday-/.test(e.slug)) && !(on && E[feast.slug])) { pk(feast.slug, 0, celebrated && own && !on ? 'на празника' : ''); if (eps.some(e => e.week)) n.add(NOTE.week); }
    if (days2) addAl(feast.al, own && !on ? 'на празника' : '');
    const weekSunday = range(p, 7, 55) ? { 1: 'thomas-sunday', 2: 'myrrh-bearing-women', 3: 'paralytic', 4: 'samaritan-woman', 5: 'blind-man', 6: 'holy-fathers', 7: 'pentecost' }[Math.floor(p / 7)] : null;
    for (const e of eps) {
      const of = several ? e.of : '', tonal = sun && !e.lent && /^weeks\/\d+\/sunday$/.test(e.slug) && p !== 56 || /^triodion\/(publican|prodigal)/.test(e.slug);
      if (tonal) { pk(TONE_SUNDAY(tone), 0, of); addAl([tone, ...AL_TONE[tone]], of); continue; }
      if (!(days2 && e.week)) pk(e.slug, e.i, of, e.slug === 'pentecostarion/bright-friday');
      const k = e.general || e.date && OTHER[e.date]?.[1] || e.date && (e.date === md ? today : movedRows.find(q => q.md === e.date) ?? row)?.s[0].kind;
      const a = AL_SLUG[e.slug] ?? (on && e.slug === feast.slug ? feast.al : null) ?? (e.date && !e.general ? e.own ? AL_DATE[md] ?? AL_DATE[row?.md] : AL_DATE[e.date === '04-23' ? '05-06' : e.date] : null) ?? (k ? KIND[k]?.[2] : null);
      if (a) { if (SLAV_AL.test(e.slug)) n.add(NOTE.alslav); if (!(days2 && /saturday-/.test(e.slug))) addAl(a, of); }
      else if (days2) continue;
      else if (sun) addAl([tone, ...AL_TONE[tone]], of);
      else if (weekSunday && !e.date) { addAl(AL_SLUG[`pentecostarion/${weekSunday}`], of); n.add(NOTE.alweek); }
      else addAl(range(p, -36, -22) ? AL_WEEKDAY[6] : AL_WEEKDAY[w], of);
    }
    if (al.length === 1) delete al[0].of;
    if (prs.length === 1) delete prs[0].of;
    Object.assign(r, { prs, al });
    if (r.ves) r.al = { nat: [{ t: 5, v: ['109:1', '109:2'] }], theo: [{ t: 6, v: ['44:2', '44:3'] }], sat: [] }[r.ves] ?? r.al;

    /* hymns after the entrance */
    const tro = [], add = (...a) => { for (const q of a) { const h = typeof q === 'string' ? { id: q } : q; if (!tro.some(o => o.patron ? h.patron : o.id === h.id && o.name === h.name)) tro.push(h); } };
    const patron = { patron: 1 }, mine = (today?.s ?? []).filter((q, i) => !sun || (SUNDAY_SAINTS[md] ?? [0]).includes(i)).map(hymn), theirs = movedRows.flatMap(q => q.s.map(s => ({ ...hymn(s), day: q.md }))), res = `res${tone}`;
    const kept = [...theirs, ...(keeps ? mine : [])];
    const SPECIAL = { beforeCross: null, forefathers: 'forefathers', beforeNativity: 'bef_nat', afterNativity: 'joseph', lent1: 'orthodoxy', lent2: 'palamas', lent3: 'ex', bulgariansaints: 'bulgaria', allsaints: 'allsaints' };
    const fathers = eps.some(e => /sunday-of-the-fathers/.test(e.slug));
    if (p >= 0 && p <= 6) add('pascha', 'ypakoe', ...theirs, ...(own ? mine : []));
    else if (range(p, 7, 13)) add('thomas', ...kept, ...(kept.length ? [patron] : []));
    else if (range(p, 14, 20)) add('res2', 'myrrh', 'joseph_noble', ...kept, patron);
    else if (range(p, 21, 23)) add('res3', ...kept, patron);
    else if (p === 24) add('midpent', ...kept, ...(kept.length ? [patron] : []));
    else if (p === 28) add('res4', 'midpent', ...kept, patron);
    else if (range(p, 25, 31)) add('midpent', ...kept, ...(p === 31 ? [] : [patron]));
    else if (range(p, 32, 34)) add('res4', ...kept, patron);
    else if (range(p, 35, 37)) add('res5', ...kept, patron);
    else if (p === 38) add('pascha', 'ypakoe', ...kept);
    else if (p === 39) add('asc', ...kept);
    else if (p === 42) add('res6', ...(md === '05-21' ? kept : ['asc']), 'fathers', ...kept, patron);
    else if (range(p, 40, 47)) add('asc', ...kept, ...(p === 47 ? [] : [patron]));
    else if (p === 48 || p === -57) add('departed', patron);
    else if (range(p, 49, 55)) add('pent', ...theirs, ...(p === 49 || p === 50 && !own ? [] : keeps ? mine : []), ...(p > 50 && kept.length ? [patron] : []));
    else if (p === 56) add('res8', 'allsaints', ...kept, patron);
    else if (p === -43) add('theodore', ...kept, patron);
    else if (md === '03-25' && !sun) add('an');
    else if (p === -15) add('commanded', ...(md === '03-24' ? ['fore_an'] : []), patron);
    else if (md === '03-24' && w === 6 && p !== -43) add('fore_an', patron);
    else if (p === -8) add('lazarus');
    else if (p === -7) add('lazarus', 'palm2');
    else if (on || stage === 'leave' && !sun || md === '12-26' && !sun) {
      const lord = ['nat', 'theo', 'ex', 'tf'].includes(f);
      if (sun && !lord) add(res, ...(SPECIAL[sid] && !(f === 'an' && p !== -42) ? [SPECIAL[sid]] : []));
      if (on && ['bth', 'en', 'do', 'meet'].includes(f) && !sun) add(f);
      else add(f);
      if (md === '01-01') add('basil');
      if (md === '11-25') add('clement_o');
      if (md === '03-26') add('g_angels');
      if (meetEarly) add(...(md === '02-09' ? theirs : mine));
      if (sun && !lord || md === '01-01' || md === '11-25' || meetEarly) add(patron);
    } else {
      if (sun) {
        add(res);
        if (md === '01-05') add('eve_theo'); else if (within || stage === 'fore') add(stage === 'fore' ? md === '12-24' ? 'eve_nat' : 'fore_' + f : f);
        if (fathers) add('fathers');
        if (p === -21) add({ id: 'slez', name: 'Йоане', cn: 'Иоанне', of: 'Тропар на преп. Йоан Лествичник' });
        if (p === -14) add({ id: 'g_nun', name: 'Марийо', cn: 'Марие', of: 'Общ тропар за преподобна, за преп. Мария Египетска', g: 1 });
        if (SPECIAL[sid]) add(SPECIAL[sid]);
        if (md === '09-01') add('indict', 'rejoice');
        if (md === '08-01') add('ex');
        if (md === '01-04') add('onuph');
        else add(...kept);
        if (dorostol) add({ id: 'g_martyrs', of: 'Общ тропар за мъченици, за Доростолските мъченици', g: 1 });
      } else {
        const fore = stage === 'fore' && (md === '12-24' ? 'eve_nat' : md === '01-05' ? 'eve_theo' : 'fore_' + f);
        if (md === '01-04') add('onuph', fore, patron);
        else {
          if (fore) add(fore); else if (within) add(f);
          if (ids.has('memorial-archangels')) add('allsaints_sat', 'remember');
          else if ([-36, -29, -22].includes(p)) add('allsaints_sat', ...kept);
          else {
            if (md === '09-01') add('indict', 'rejoice');
            if (md === '08-01') add('ex');
            if (md === '08-16') add('image');
            if (moved.includes('12-20')) add('allsaints_sat');
            add(...theirs, ...mine);
            if (p === -50) { const q = tro.find(q => q.id === 'g_fathers'), of = 'Тропар на всички преподобни отци'; if (q) q.of = `${of}, и за ${q.of.split(', за ')[1]}`; else add({ id: 'g_fathers', of }); }
          }
        }
      }
      if (md === '09-13') add('renew');
      if (md === '09-09') add('ancestors');
      add(patron);
    }
    r.tro = tro.filter(q => q.id || q.patron);
    if (r.lit === 'pre' || r.lit === 'ves') delete r.tro; // no troparia after the entrance of Vespers
    else if (r.tro.some(q => q.g)) n.add(NOTE.gen);

    /* kontakion: Typikon, appendix 4 */
    const kon = () => {
      if (p === 5) return ['spring_k', 'pascha_k'];
      if (range(p, 8, 13)) return 'thomas_k';
      if (range(p, 24, 31) && p !== 28) return 'midpent_k';
      if (p === 37) return 'blind_k';
      if (range(p, 0, 38)) return 'pascha_k';
      if (range(p, 39, 47)) return 'asc_k';
      if (p === 48 || p === -57 || ids.has('memorial-archangels')) return 'departed_k';
      if (range(p, 49, 55)) return 'pent_k';
      if (p === 56 && md !== '07-01' || md === '06-24' && range(p, 57, 62) || moved.includes('12-20')) return 'firstfruits_k';
      if (p === -8) return 'lazarus_k';
      if (p === -7) return 'palm_k';
      if (md === '03-24' && (w === 0 || w === 6)) return 'fore_an_k';
      if (md === '03-25' || md === '03-26' || p === -15) return 'an_k';
      if (range(p, -48, -9)) return sun ? p >= -21 && md > '03-25' ? 'ph_k' : 'an_k' : range(p, -36, -22) ? 'firstfruits_k' : 'ph_k';
      const own4 = { [-70]: 'publican_k', [-63]: 'prodigal_k', [-56]: 'meatfare_k', [-49]: 'cheesefare_k' }[p];
      if (own4 && md > '02-09') return own4;
      if (p === -50 && !celebrated) return 'firstfruits_k';
      const day = { '09-01': 'indict_k', '09-07': 'fore_bth_k', '09-13': 'fore_ex_k', '10-01': 'pokrov_k', '11-20': 'fore_en_k', '12-09': 'anna_conc_k', '01-01': 'circ_k', '02-01': 'fore_meet_k', '07-02': 'robe_k', '07-25': 'anna_k', '08-05': 'fore_tf_k', '08-14': 'fore_do_k', '08-31': 'belt_k' }[md];
      if (day) return day;
      if (md === '08-01' && !sun) return 'ex_k';
      const [, , k] = by(md, [['09-02', '09-12', 'bth_k'], ['09-14', '09-21', 'ex_k'], ['09-22', '11-07', 'ph_k'], ['11-08', '11-25', 'en_k'], ['11-26', '12-24', 'fn_k'], ['12-25', '12-31', 'nat_k'], ['01-02', '01-05', 'fore_theo_k'],
        ['01-06', '01-14', 'theo_k'], ['01-15', '02-09', 'meet_k'], ['02-10', '07-26', 'ph_k'], ['07-27', '08-13', 'tf_k'], ['08-15', '08-23', 'do_k'], ['08-24', '08-30', 'bth_k']]);
      if (meetEarly) return 'meet_k';
      if (k === 'ph_k' && w === 6 && !celebrated) { n.add(NOTE.sat); return 'firstfruits_k'; }
      return k;
    };

    /* antiphons and entrance */
    const feastAnt = (id, second) => { const v = i => FEAST[id]?.ps?.[i - 1] ?? `ant_${id}${i}`; return [{ v: v(1), r: 'r_virgin' }, { v: v(2), r: second }, { v: v(3), r: id === 'palm' ? 'lazarus' : id }]; };
    const second = sun && !on ? 'r_res' : sun && !['ex', 'nat', 'theo', 'tf'].includes(f) ? 'r_res' : FEAST[f]?.second ?? `r_${f}`;
    let ant = sun ? SUNDAY : WEEKDAY, ent = sun ? 'e_res' : 'e_saints';
    if (range(p, 0, 38)) { ent = 'e_pascha'; if (p <= 7 || sun || [13, 20, 23, 24, 31, 34, 37, 38].includes(p) || celebrated) ant = feastAnt('pascha', 'r_pascha'); }
    else if (range(p, 39, 47)) { ent = p === 42 ? 'e_res' : 'e_asc'; if ([39, 47].includes(p) || p === 42 && md !== '05-21') ant = feastAnt('asc', p === 42 ? 'r_res' : 'r_asc'); }
    else if (range(p, 49, 55)) { ent = 'e_pent'; if ([49, 50, 55].includes(p)) ant = feastAnt('pent', 'r_pent'); }
    else if (p === -7) { ent = 'e_palm'; ant = feastAnt('palm', 'r_palm'); }
    else if (p === -8) { ent = 'e_res'; ant = SUNDAY; }
    else if (within) {
      if (f === 'circ') { ant = feastAnt('circ', sun ? 'r_res' : 'r_circ'); ent = sun ? 'e_res' : 'e_circ'; }
      else {
        if (on || stage === 'leave' || md === '12-26' || md === '12-27' || md === '01-07' || sun && (f === 'nat' || f === 'theo') && md !== '01-11') ant = feastAnt(f, second);
        else if (f === 'tf' && w === 6 && md !== '08-09') ant = feastAnt(f, 'r_tf');
        const lord = on && ['ex', 'nat', 'theo', 'tf'].includes(f);
        if (!sun || lord) ent = { ex: 'e_ex', nat: 'e_nat', theo: 'e_theo', meet: 'e_meet', an: stage === 'leave' ? 'e_come_an' : 'e_an', tf: 'e_tf' }[f] ?? 'e_saints';
        else if (f === 'meet' && (on || stage === 'leave')) ent = 'e_meet_res';
        else if (f === 'an') ent = 'e_an_res';
        else if (f === 'tf') ent = 'e_tf_res';
      }
    } else if (p === -42 || p === -28) ant = p === -42 // the Typikon names the refrains only; the verses follow Greek practice, see README
      ? [{ v: ['92:1a', '92:1b', '105:2', '106:2a'], r: 'r_virgin', greek: 1 }, { v: ['106:8', '106:32', '32:18', '101:21'], r: 'r_res', greek: 1 }, { v: ['68:35', '117:24', '29:13b'], r: 'orthodoxy', greek: 1 }]
      : [{ v: ['4:7b', '59:6', '67:19a', '60:6'], r: 'r_virgin', greek: 1 }, { v: ['97:3b', '131:7', '73:12', '45:11'], r: 'r_res', greek: 1 }, { v: ['98:5', '27:9a', '27:9b'], r: 'ex', greek: 1 }];
    if (r.lit !== 'pre' && r.lit !== 'ves') Object.assign(r, { ant, ent, kon: [].concat(kon()) });

    /* instead of „Свети Боже“ */
    r.tris = range(p, 0, 6) || [38, 49, 50, 55, -8, -1].includes(p) || range(p, 51, 54) && celebrated || ['12-25', '12-26', '01-06', '01-07', '01-14'].includes(md) || md === '12-31' && !sun ? 'elitsi' : md === '09-14' || p === -28 ? 'cross' : 'holy';

    /* instead of „Достойно есть“ */
    r.za = p === 7 || p === 13 ? 'z_thomas' : p === 24 || p === 31 ? 'z_midpent' : range(p, 0, 38) ? 'z_pascha' : p === 39 || p === 47 || range(p, 40, 46) && !sun && celebrated ? 'z_asc' : [49, 50, 55].includes(p) || range(p, 51, 54) && celebrated ? 'z_pent'
      : { [-15]: 'z_big', [-8]: 'z_lazarus', [-7]: 'z_palm', [-1]: 'z_saturday' }[md === '03-25' ? 99 : p] ?? { '09-08': 'z_bth', '09-12': 'z_bth', '09-14': 'z_ex', '09-21': 'z_ex2', '11-25': 'z_en', '12-25': 'z_nat', '12-26': 'z_nat2', '12-31': 'z_nat2', '01-06': 'z_theo', '01-07': 'z_theo2', '01-14': 'z_theo', '02-02': 'z_meet', '02-09': 'z_meet', '03-25': 'z_an', '08-06': 'z_tf', '08-13': 'z_tf', '08-15': 'z_do', '08-23': 'z_do' }[md]
      ?? (md === '11-21' && !sun ? 'z_en' : meetEarly ? 'z_meet' : r.lit === 'bas' || r.lit === 'ves' ? 'o_tebe' : 'dostoino');
    if (md === '01-14' && sun) r.za = 'z_theo2';

    /* communion verse */
    const saintCom = q => ({ '05-02': p > 6 && 'earth', '05-11': p < 7 && 'memory', '03-09': r.lit === 'pre' && 'memory' })[md] || q?.com || q && KIND[q.s[0].kind][3];
    const com = () => {
      const P = { 0: 'body', 7: 'jerusalem', 13: 'jerusalem', 24: 'eat', 28: 'body', 31: 'eat', 37: 'memory', 38: 'body', 39: 'up', 47: 'up', 48: 'chosen', 49: 'spirit', 50: 'spirit', 55: 'spirit', 56: 'rejoice', [-7]: 'palm', [-8]: 'lazarus', [-43]: 'memory', [-15]: 'cup', [-28]: 'sign', [-57]: 'chosen', [-3]: 'supper', [-1]: 'com_sat' }[p];
      if (md === '03-25') return 'sion';
      if (P) return P;
      if (r.lit === 'ves') return 'praise';
      if (md === '03-26' && stage === 'leave') return 'angels';
      if (on || stage === 'leave' && !(sun && md === '09-12') || md === '12-26' || md === '12-27' && !sun) return feast.com;
      if (sun) {
        if (md === '09-01') return 'crown';
        if (md === '10-01') return 'cup';
        if (md === '11-08') return 'angels';
        if (range(p, 7, 38) && ['05-11', '05-25'].includes(md)) return 'body';
        if (md === '05-08' || md === '01-30' && p === -70) return 'earth';
        return 'praise';
      }
      if (md === '09-01') return 'crown';
      if (md === '08-01') return 'sign';
      if (range(p, 1, 38)) return celebrated ? saintCom(row) : 'body';
      if (range(p, 40, 46)) { if (celebrated) return saintCom(row); n.add(NOTE.com); return 'up'; }
      if (range(p, 51, 54)) { if (celebrated) return saintCom(row); n.add(NOTE.com); return 'spirit'; }
      if (within) { if (own && celebrated) return saintCom(row); n.add(NOTE.com); return feast.com; }
      if (w === 6 && !celebrated && stage !== 'fore') return 'chosen';
      return saintCom(row);
    };
    if (r.lit !== 'pre') r.com = com(); else if (keeps) r.com = saintCom(today);

    /* instead of „Видяхме истинската светлина“ */
    r.after = range(p, 0, 38) ? 'pascha' : range(p, 39, 47) ? 'asc' : p === 48 ? 'departed' : p === 49 ? 'pent' : { [-8]: 'lazarus', [-7]: 'lazarus', [-3]: 'supper', [-1]: 'thief', [-28]: 'ex' }[p]
      ?? { '09-14': 'ex', '09-21': 'ex', '12-25': 'nat', '12-26': 'nat', '12-31': 'nat', '01-06': 'theo', '01-14': 'theo', '01-01': 'circ', '08-06': 'tf', '08-13': 'tf' }[md]
      ?? (md === '01-07' && !sun ? 'theo' : r.ves === 'nat' ? 'nat' : r.ves === 'theo' ? 'theo' : 'vidyahme');
    r.bright = range(p, 0, 6) || p === 38;

    if (moved.length) n.add(`Службата на ${movedRows.map(q => q.s[0].label).join(' и ')} е преместена на този ден по Типика.`);
    if (!range(p, 0, 6) && p !== 38 && (on || ['12-26', '12-31', '01-14'].includes(md) || [-8, -7, -3, -1, 24, 39, 47, 49, 50].includes(p))) n.add(NOTE.dis);
    r.st = names(x.observances, md, r.lit, movedRows);
    r.p = p;
    if (r.lit === 'pre' || (r.lit === 'ves' && r.ves === 'thu')) r.ot = p < -7 ? LENT_OT[Math.floor((p + 48) / 7)].split(' / ')[w - 1].split(' + ') : HOLY_OT[p];
    r.n = [...n];
    return r;
  };
}

const isoOf = d => typeof d === 'string' ? d : `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
// The names for the dismissal; the author of the Liturgy and St John the Baptist are in it already
function names(obs, md, lit, movedRows) {
  const skip = ['Йоан Кръстител', lit === 'chr' ? 'Йоан Златоуст' : 'Василий Велики'];
  return movedRows.map(q => q.s[0].label).concat(obs.filter(o => o.type === 'fixed').map(o => o.name.bg)
    .map(s => (s.match(/^(?:Събор|Пренасяне мощите|Честни вериги) на (св\..*)/) || [0, s])[1]).map(s => s.replace(/^Св\. Трисветители.*/, 'св. Трисветители'))
    .filter(s => /^(св\.|Св\.|Преп|Свещеном|Блажена)/.test(s) && !/Богоявление/.test(s) && !skip.some(q => s.includes(q))).map(s => s.replace(/^./, c => c.toLowerCase())))
    .filter((s, i, a) => a.indexOf(s) === i);
}
