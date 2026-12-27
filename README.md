# cherkva.org

The consumer website: today's feast and fast, the services, and a link to the developer site.
One static page, in Bulgarian with an English switch. There is no build step.

The calendar is not copied here. The page loads `/calendar/bg-orthodox-calendar.js`, which GitHub Pages serves from
[cherkva/calendar](https://github.com/cherkva/calendar), so a correction there shows up here too.
Without it the page still shows the date, with a message that the calendar could not be loaded.

GitHub Pages shows `404.html` for a wrong address at any depth, so its links begin with `/`. The calendar, the Typikon and the Epistle book have their own.

The Epistle book is at `/epistle/`. It was at `/apostol/` on its first day, 26 December 2026. `apostol/index.html` and a script in `404.html` lead each link from there to the same page under `/epistle/`.

## The Liturgy

`liturgy/` is a draft open for feedback: the text of the Divine Liturgy for any date from 1970 to 2099. Readers write in a form on the page, with no account. Cloudflare Turnstile checks that a person is sending it. A small service outside this repository receives it and keeps only what they typed, the day and the text.
Its files are written by a build script that is not in this repository, so a change made by hand is lost at the next build.
It loads the calendar from `/calendar/` and the fonts from `/fonts/`. Until it has been reviewed, the page asks search engines not to list it (`noindex`).
Each text names its source. The texts belong to their translators and publishers, and no licence is given for them here. Those marked „чернова“ were translated by AI from Church Slavonic, and no person has reviewed them.

## The Gospel, the Old Testament readings, the Psalter and the hymns

These are the texts gathered for the Liturgy, as sections of their own, so that other services can be built from them.

- `gospel/`: the four Gospels by chapter, and every reading of the year with the days it is read on. `/gospel/luke/10.38-42_11.27-28/` is Luke 10:38–42; 11:27–28.
- `old-testament/`: the readings at Vespers in Great Lent and Holy Week.
- `psalter/`: the 151 psalms, the 20 kathismata, and the services each is read at. The numbers are those of the Septuagint. The text is from a Psalter in modern Bulgarian of 2011 that names no translator. Some of its dashes are missing, and it has not yet been compared with the Synod's Bible.
- `hymns/`: troparia, kontakia and stichera with their Church Slavonic. Search engines are asked not to list them (`noindex`), because no person has reviewed the translations.
- `books/`: the style and the scripts that the four share. The dates come from `/calendar/` and `/liturgy/tables.json`.

The same build script that is not in this repository writes them, so a change made by hand is lost. Published addresses do not change.
The Gospel and the Old Testament readings are from [Българска патриаршия (https://www.bg-patriarshia.bg)](https://www.bg-patriarshia.bg). The hymns say where each translation comes from. No licence is given for the texts here.

The fonts in `fonts/` are [Sofia Sans](https://github.com/lettersoup/Sofia-Sans), unchanged, under the [SIL Open Font License](fonts/OFL.txt).

## Text and translations

Bulgarian text is in the page itself. The English is in the `data-en` attribute of the same element.

The chosen language is kept in `localStorage` under `lang`, which this page shares with `/calendar/` and `/calendar/decisions/`.
`?lang=bg` or `?lang=en` in the address sets it. Links to and from cherkva.dev carry it, because another domain cannot read the stored choice.

## Sharing

The `og:` tags in `index.html` and the pictures in `social/` are what Facebook, Viber and the like show beside a link.
`/en/` is the address to share in English: it has English tags and goes on to `/?lang=en`.
The pictures are drawn by `social/make.js` in [cherkva/calendar](https://github.com/cherkva/calendar), and the "Share" button is its `share.js`. Give a changed picture a new name, because Facebook keeps the old one under the old address.

## When cherkva.org is connected

Set `cherkva.org` as the custom domain in this repository's Pages settings.
