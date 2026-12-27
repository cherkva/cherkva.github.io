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
