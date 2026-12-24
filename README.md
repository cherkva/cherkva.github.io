# cherkva.org

The consumer website: today's feast and fast, the services, and a link to the developer site.
One static page, in Bulgarian with an English switch. There is no build step.

The calendar is not copied here. The page loads `/calendar/bg-orthodox-calendar.js`, which GitHub Pages serves from
[cherkva/calendar](https://github.com/cherkva/calendar), so a correction there shows up here too.
Without it the page still shows the date, with a message that the calendar could not be loaded.

## Text and translations

Bulgarian text is in the page itself. The English is in the `data-en` attribute of the same element.

## When the domain is connected

1. Set `cherkva.org` as the custom domain in this repository's Pages settings.
2. In `index.html`, change `https://cherkva.github.io/cherkva.dev/` to `https://cherkva.dev/`.
