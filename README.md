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

## Vespers

`vespers/` is a draft open for feedback too: the order and the text of Vespers for any evening from 1970 to 2099. The date in its address is the evening itself, `/vespers/#2026-12-27`, though the service belongs to the next day.
A program puts the order together from the Typikon, whose paragraphs for that evening are printed at the end of the page. The weekday hymns of the Octoechos are drafts translated by AI (Claude) from the Church Slavonic, which the page can show beside them, with an English draft (`vespers/week/`, `vespers/theotokia/`). The readings on the eves of feasts and saints and the kneeling prayers of Pentecost (`vespers/reading/`) are the Holy Synod's own translation, from its book of these readings („Паримийник“, Sofia, 1935), with the Church Slavonic and an English draft beside them. So are the hymns of the saints and of the weekdays of the Triodion and the Pentecostarion (`vespers/saint/`), except those that Fr. Ivan Latkovski has translated. Since 2026-12-29 no evening has a text marked as missing („Липсва“).
Where Vespers is joined with the Liturgy, the page leads to `/liturgy/`. It takes the dates from `/calendar/`, the Epistles from `/liturgy/epistle/` and the fonts from `/fonts/`. The form, the build script, `noindex` and the rule about licences are those of the Liturgy.

The dismissals of the feasts, which begin with words of their own, are drafts from the old Church Slavonic Service Book in three languages, the same on the Liturgy, Vespers, Matins and, in Holy Week, the Hours.

## Matins

`matins/` is a draft open for feedback as well: Matins for the Sundays, Holy Week, the great feasts and the saints whose hymns our books have, 15,602 days from 1970 to 2099, `/matins/#2027-01-10`. Bright Week has Paschal Matins. On other days the page leads to the nearest day that has a service: weekdays need a Menaion and the weekday Octoechos.
The fixed part is that of the Service Book by Hieromonk Ephrem (2022). The canons, stichera and most other hymns are Fr. Ivan Latkovski's translations. What they lack is a draft by Claude from the Church Slavonic, marked „чернова“; so are the Lamentations of Great Saturday.
A program puts the order together from the Typikon, whose paragraphs for that day are printed at the end of the page. The Typikon does not say which Gospel is read on feasts and saints' days. Those references come from Russian tables and have not been checked against a Bulgarian source.
It takes the dates from `/calendar/`, the Gospels from `/liturgy/`, the theotokia after the troparia from `/vespers/tone/` and the fonts from `/fonts/`. The form, the build script, `noindex` and the rule about licences are those of the Liturgy.

## The Hours

`hours/` is a draft open for feedback as well: the First, Third, Sixth and Ninth Hours for any date from 1970 to 2099, `/hours/#2026-12-28`. In Great Lent they are the Lenten Hours with the Typika, on the eves of the Nativity and Theophany and on Great Friday the Royal Hours, and in Bright Week the Paschal Hours.
The prayers are those of the Book of Hours of the Holy Synod (1996) in modern Bulgarian, and the psalms are those of `psalter/`. A program chooses the troparion, the kontakion and the kathismata of the day after the Typikon, whose paragraphs are printed at the end of the page. What no book at hand has in Bulgarian is a draft by Claude from the Church Slavonic, marked „чернова“.
It takes the dates from `/calendar/`, the readings from `/liturgy/`, the kathismata from `/vespers/kathisma/` and the fonts from `/fonts/`. The form, the build script, `noindex` and the rule about licences are those of the Liturgy.

## The Gospel, the Old Testament readings, the Psalter and the hymns

These are the texts gathered for the Liturgy, as sections of their own, so that other services can be built from them.

- `gospel/`: the four Gospels by chapter, and every reading of the year with the days it is read on. `/gospel/luke/10.38-42_11.27-28/` is Luke 10:38–42; 11:27–28. In modern Bulgarian and Church Slavonic.
- `old-testament/`: the readings at Vespers in Great Lent and Holy Week.
- `psalter/`: the 151 psalms, the 20 kathismata, and the services each is read at. The numbers are those of the Septuagint. The text is from a Psalter in modern Bulgarian of 2011 that names no translator. On 27 December 2026 all 150 psalms were compared with the [Bible of the Bulgarian Patriarchate](https://bg-patriarshia.bg/bible-old-testament-22). It is the same translation, and the misprints and missing dashes were corrected after it. Under each verse stand its Church Slavonic (from the service books at azbyka.ru) and an English draft by Claude from the Church Slavonic, shown by two switches.
- `hymns/`: troparia, kontakia and stichera with their Church Slavonic. Search engines are asked not to list them (`noindex`), because no person has reviewed the translations.
- `books/`: the style and the scripts that the four share. The dates come from `/calendar/` and `/liturgy/tables.json`.

The same build script that is not in this repository writes them, so a change made by hand is lost. Published addresses do not change.
The Gospel and the Old Testament readings are from [Българска патриаршия (https://www.bg-patriarshia.bg)](https://www.bg-patriarshia.bg). The Church Slavonic of the Gospels, and of the Epistles on the pages of the services, is that of the Moscow service books (Gospel 1984, Apostle 1989), from the files of the [Slavonic Computing Initiative](https://github.com/slavonic/cu-md-sandbox) under the MIT licence, whose notice is in `liturgy/new-testament-license.txt`. A program turned it into civil letters, and nobody has read it yet. The hymns say where each translation comes from. No licence is given for the texts here.

The fonts in `fonts/` are [Sofia Sans](https://github.com/lettersoup/Sofia-Sans) under the [SIL Open Font License](fonts/OFL.txt). One change: in `sofia-sans-cyrillic.woff2` the letters я, ю and э have a place for the accent, which Church Slavonic needs.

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
