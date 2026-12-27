// What the pages of the Gospel, the Old Testament readings, the Psalter and the hymns need a script for: today's reading, the next date of a reading, and the search.
// The days come from the calendar (/calendar/) and the order of the Liturgy (order.js with /liturgy/tables.json). Without them the pages only lack the dates.
import { makeOrder } from './order.js';
import { address, kathismataBy, MATINS, matinsBy } from './places.js';
const C = window.BgOrthodoxCalendar, $ = id => document.getElementById(id), root = document.querySelector('link[rel="stylesheet"]').getAttribute('href').replace('books/style.css', '');
const matins = matinsBy(C), pad = n => String(n).padStart(2, '0'), now = new Date();
// The date n days from today, by the reader's own clock
const date = n => { const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + n); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
const LAST = '2099-12-31', today = date(0);
const said = (d, year) => new Intl.DateTimeFormat('bg', { weekday: 'long', day: 'numeric', month: 'long', ...year && { year: 'numeric' }, timeZone: 'UTC' }).format(new Date(d));
const el = (tag, ...kids) => { const e = document.createElement(tag); e.append(...kids); return e; };
const link = (href, ...kids) => { const a = el('a', ...kids); a.href = href; return a; };
const whole = s => s.replace(/(\d|(?<!\p{L})\p{L}{1,3}\.?) (?=\p{L}|\d)/gu, '$1\u00a0');

// The first day from today for which f gives something
const next = (f, most) => { for (let n = 0; n < most; n++) { const d = date(n); if (d > LAST) return; if (f(d)) return d; } };
const when = d => [d === today ? 'Днес, ' : 'Следващият път: ', link(`/liturgy/#${d}`, whole(said(d, true)))];

let order;
const ready = () => order ??= fetch('/liturgy/tables.json').then(r => r.ok ? r.json() : Promise.reject(new Error(r.status))).then(D => makeOrder(C, D)).catch(e => { order = null; throw e; });

/* ---- the next date of a reading ---- */
async function nextDate(p) {
  const { ref, matins: m, days } = p.dataset;
  if (days) { const d = next(d => C.day(d).daysFromPascha === +days, 800); if (d) p.append(d === today ? 'Днес, ' : 'Следващият път: ', link(`/calendar/#${d}`, whole(said(d, true)))); return; }
  const order = await ready();
  // Eight years reach 29 February from any day
  const d = next(d => order(d).go?.some(q => q.r === ref), 2930), at = m && next(d => matins(d) === +m, 800);
  if (at) p.append(el('span', at === today ? 'На утренята днес, ' : 'На утренята: ', whole(said(at, true))), ...d ? [el('br')] : []);
  if (d) p.append(...at ? ['На Литургията: ', link(`/liturgy/#${d}`, whole(said(d, true)))] : when(d));
  if (!d && !at) p.hidden = true;
}
if (C) for (const p of document.querySelectorAll('.when')) nextDate(p).catch(() => { p.hidden = true; });
if (C) for (const s of document.querySelectorAll('[data-next-matins]')) { const d = next(d => matins(d) === +s.dataset.nextMatins, 800); if (d) s.append(whole(said(d, d.slice(0, 4) !== today.slice(0, 4)))); }

/* ---- today ---- */
async function showToday(box) {
  const x = C.day(today), p = el('p');
  if (box.dataset.section === 'gospel') {
    const o = (await ready())(today), m = matins(today), read = r => link(root + address(r), whole(r));
    p.append(`${x.title.bg}. `);
    if (m) p.append('На утренята: ', read(MATINS[m - 1]), `, ${m}. утринно евангелие. `);
    if (o.go?.length) p.append('На Литургията: ', ...o.go.flatMap((q, i) => [i ? '; ' : '', read(q.r), q.of ? ` (${q.of})` : '']), '. ', link(`/liturgy/#${today}`, 'Цялата Литургия за днес'), '.');
    else p.append(o.lit ? 'На Литургията днес не се чете евангелие.' : o.why ?? 'Днес няма Литургия.');
  } else if (box.dataset.section === 'psalter') {
    const k = kathismataBy(C)(today), to = n => link(`${root}psalter/kathisma/${n}/`, `${n}.`), many = a => a.flatMap((n, i) => [i === 0 ? '' : i === a.length - 1 ? ' и ' : ', ', to(n)]), HOUR = { 1: 'първия', 3: 'третия', 6: 'шестия', 9: 'деветия' };
    if (!k) p.append('От Велики четвъртък до събота на Светлата седмица катизми не се четат.');
    else p.append('По Типика днес се четат: на утренята ', ...many(k.matins), whole(' катизма'), ...k.hours.flatMap(([h, n]) => [`, на ${HOUR[h]} час `, to(n)]), ...k.vespers ? [', на вечернята ', to(k.vespers)] : ['; на вечернята няма катизма'], k.vespers ? '' : '.');
  } else {
    const all = [...document.querySelectorAll('.weeks [data-days]')], a = all.find(a => +a.dataset.days === x.daysFromPascha);
    if (a) p.append(`Четивата за днес: `, link(a.getAttribute('href'), a.nextElementSibling.textContent), '.');
    else { const d = next(d => all.some(a => +a.dataset.days === C.day(d).daysFromPascha), 400); p.append('Днес няма четива от Великия пост. Следващите са в ', link(all.find(a => +a.dataset.days === C.day(d).daysFromPascha).getAttribute('href'), whole(said(d, true)))); }
  }
  box.append(el('h2', `Днес, ${said(today)}`), p);
}
const box = $('today');
if (box) (C ? showToday(box) : Promise.reject()).catch(() => { box.hidden = true; });

/* ---- the search on the front pages: [address, name, what it says beside it, places in the Bible, 1 for a chapter, other words] ---- */
const q = $('q'), MOST = 40;
const words = s => s.toLowerCase().normalize('NFD').replace(/[\u0300\u0301]/g, '').normalize('NFC').match(/[\p{L}\d]+/gu) ?? [];
const SMALL = new Set(['св', 'свети', 'света', 'на', 'в', 'във', 'и', 'от', 'за', 'г', 'ден', 'евангелие', 'евангелието', 'глава', 'гл', 'стих', 'ст', 'тропар', 'кондак']);
const NAMES = { Мт: ['мт', 'мат', 'матей', 'матея'], Мк: ['мк', 'марк', 'марка', 'марко'], Лк: ['лк', 'лука'], Ин: ['ин', 'йоан', 'йоана', 'иоан', 'иоана'], Пс: ['пс', 'псалом', 'псалма', 'псалми'] };
let index;
const load = () => index ??= fetch('search.json').then(r => r.ok ? r.json() : Promise.reject(new Error(r.status))).then(all => all.map(([to, name, note, spans, chapter, more = '']) => ({ to, name, note, spans, chapter, words: words(`${name} ${note} ${more}`) })));
// 'Лк 10', 'Лука 10:38': a Gospel, a chapter and a verse
function placeIn(all) {
  // In the Psalter a number by itself is a psalm
  const some = all.filter(w => !SMALL.has(w)), [name, c, v, ...rest] = $('today')?.dataset.section === 'psalter' && /^\d/.test(some[0]) && !some.includes('катизма') ? ['пс', ...some] : some, book = Object.keys(NAMES).find(b => NAMES[b].includes(name));
  if (!book || !/^\d+$/.test(c ?? '') || v && !/^\d+$/.test(v) || rest.length > 1) return;
  const from = c * 1000 + (+v || 1), to = c * 1000 + (+v || 999);
  return ([b, x, y]) => b === book && x <= to && from <= y;
}
let turn = 0;
async function search() {
  const mine = ++turn, all = words(q.value), found = $('found'), results = $('results');
  document.querySelector('.home').classList.toggle('searching', all.length > 0);
  if (!all.length) { found.textContent = ''; results.replaceChildren(); return []; }
  let items;
  try { items = await load(); } catch {
    index = null;
    if (mine === turn) found.textContent = 'Търсенето не можа да се зареди. Опитайте пак.';
    return [];
  }
  if (mine !== turn) return []; // a slower answer to older words must not replace a newer one
  const some = all.filter(w => !SMALL.has(w)), wanted = some.length ? some : all, at = placeIn(all);
  const hits = at ? items.filter(i => i.spans.some(at)).sort((a, b) => b.chapter - a.chapter) : items.filter(i => wanted.every(w => i.words.some(x => /^\d/.test(w) ? x === w : x.startsWith(w))));
  found.textContent = !hits.length ? 'Няма нищо с тези думи.' : hits.length === 1 ? '1 място' : `${hits.length} места${hits.length > MOST ? `, показани са първите ${MOST}` : ''}`;
  results.replaceChildren(...hits.slice(0, MOST).map(i => el('li', link(i.to, whole(i.name)), ...i.note ? [' ', Object.assign(el('span', whole(i.note)), { className: 'ref' })] : [])));
  return [...results.querySelectorAll('a')];
}
if (q) {
  q.addEventListener('focus', () => load().catch(() => { index = null; }), { once: true });
  q.addEventListener('input', search);
  $('search').addEventListener('submit', async e => { e.preventDefault(); const hits = await search(); if (hits.length === 1) location.href = hits[0].href; else hits[0]?.focus(); });
  // After Back the field can still hold the words
  window.addEventListener('pageshow', () => { if (q.value) search(); });
}
