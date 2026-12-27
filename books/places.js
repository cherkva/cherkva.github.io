// Shared by the build and the pages: the address of a Gospel reading, and which Gospel is read at Sunday Matins.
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
