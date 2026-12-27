// Shared by the build and the pages: the address of a Gospel reading, which Gospel is read at Sunday Matins, and which kathismata of the Psalter are read on a day.
const BOOKS = { Мт: 'matthew', Мк: 'mark', Лк: 'luke', Ин: 'john' };
// 'Лк 10:38–42; 11:27–28' is gospel/luke/10.38-42_11.27-28/. These addresses are permanent.
export function address(ref) {
  if (/; [А-Я]/.test(ref)) return 'gospel/great-thursday/'; // the only reading put together from more than one Gospel
  let chapter;
  return `gospel/${BOOKS[ref.slice(0, 2)]}/${ref.slice(3).split(/[,;] /).map(part => {
    const [a, b] = part.split('–').map(x => { const [c, v] = x.split(':'); if (v) chapter = c; return v ? `${c}.${v}` : x; });
    return `${a.includes('.') ? a : `${chapter}.${a}`}${b ? `-${b}` : ''}`;
  }).join('_')}/`;
}

export const MATINS = ['Мт 28:16–20', 'Мк 16:1–8', 'Мк 16:9–20', 'Лк 24:1–12', 'Лк 24:12–35', 'Лк 24:36–53', 'Ин 20:1–10', 'Ин 20:11–18', 'Ин 20:19–31', 'Ин 21:1–14', 'Ин 21:15–25'];
const GREAT = ['09-08', '09-14', '11-21', '12-25', '01-06', '02-02', '03-25', '08-06', '08-15'], EARLY = { 7: 1, 14: 4, 21: 5, 28: 7, 35: 8, 42: 10 };
// matinsBy(C)('2026-12-27') is 8. The eleven follow each other from the Sunday of All Saints to the Sunday before Palm Sunday; the Sundays after Pascha have their own.
// 0 on weekdays and on the great feasts, which have a Gospel of their own. The official calendars of 2009 to 2026 agree (test/books.mjs).
export const matinsBy = C => d => {
  const x = C.day(d), p = x.daysFromPascha;
  if (x.weekday.index || GREAT.includes(d.slice(5)) || [-7, 0, 49].includes(p)) return 0;
  const q = C.pascha(d.slice(0, 4) - 1), last = typeof q === 'string' ? Date.parse(q) : Date.UTC(q.getFullYear(), q.getMonth(), q.getDate());
  const n = p > 0 ? p : Math.round((Date.parse(d) - last) / 864e5);
  return EARLY[n] ?? (n - 56) / 7 % 11 + 1;
};

/* ---- the kathismata, from table 5 at the end of the Typikon. Each row, from Sunday to Saturday: Matins, Vespers, and in Lent the first, third, sixth and ninth hour ---- */
const row = s => s.split(' | ').map(d => d.split(' / ').map((x, i) => i ? +x : x === '0' ? [] : x.split(' ').map(Number)));
export const KATHISMATA = {
  summer: row('2 3 / 0 | 4 5 / 6 | 7 8 / 9 | 10 11 / 12 | 13 14 / 15 | 19 20 / 18 | 16 17 / 1'),
  winter: row('2 3 / 0 | 4 5 6 / 18 | 7 8 9 / 18 | 10 11 12 / 18 | 13 14 15 / 18 | 19 20 / 18 | 16 17 / 1'),
  lent: row('2 3 17 / 0 | 4 5 6 / 18 / 0 / 7 / 8 / 9 | 10 11 12 / 18 / 13 / 14 / 15 / 16 | 19 20 1 / 18 / 2 / 3 / 4 / 5 | 6 7 8 / 18 / 9 / 10 / 11 / 12 | 13 14 15 / 18 / 0 / 19 / 20 / 0 | 16 17 / 1'),
  fifth: row('2 3 17 / 0 | 4 5 6 / 10 / 0 / 7 / 8 / 9 | 11 12 13 / 19 / 14 / 15 / 16 / 18 | 20 1 2 / 7 / 3 / 4 / 5 / 6 | 8 / 12 / 0 / 9 / 10 / 11 | 13 14 15 / 18 / 0 / 19 / 20 / 0 | 16 17 / 1'),
  holy: row('2 3 / 0 | 4 5 6 / 18 / 0 / 7 / 8 / 0 | 9 10 11 / 18 / 0 / 12 / 13 / 0 | 14 15 16 / 18 / 0 / 19 / 20 / 0'),
};
// kathismataBy(C)('2027-01-18') is { matins: [4, 5, 6], vespers: 18, hours: [] }; undefined from Great Thursday to Bright Saturday, when the Psalter is not read.
// The Typikon names the week after the Sunday of the Prodigal Son in both of its first two rows; this follows the first.
export const kathismataBy = C => d => {
  const x = C.day(d), p = x.daysFromPascha, md = d.slice(5), w = x.weekday.index;
  if (p >= -3 && p < 7) return;
  const table = p >= -7 && p < 0 ? 'holy' : p >= -48 && p < 0 ? (p >= -20 && p <= -15 ? 'fifth' : 'lent') : p >= -62 && p < 0 || md >= '12-20' || md <= '01-14' || p >= 7 && md <= '09-21' ? 'summer' : 'winter';
  const [matins, vespers, ...hours] = KATHISMATA[table][w];
  return { matins, vespers, hours: hours.map((k, i) => [[1, 3, 6, 9][i], k]).filter(h => h[1]) };
};
