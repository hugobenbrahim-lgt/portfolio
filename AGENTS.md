# Portfolio agent instructions

## Structure and conventions

- Keep the portfolio deployable as static HTML, CSS, and vanilla JavaScript. No build step or package install is needed. The home page and article gallery are in [index.html](./index.html), the biography is in [about.html](./about.html), and the readers are in [articles/](./articles/).
- Reuse the shared design tokens, local Manrope fonts, and responsive rules in [style.css](./style.css). Keep assets in [assets/](./assets/) and use relative paths (`assets/...` from the root, `../assets/...` from articles) so the site also works under a deployment subpath. Shared header and footer markup is repeated in the HTML; update it across the home, About, and canonical article pages when changing shared navigation.

## Bilingual content

- Keep French text in the HTML as the no-JavaScript default. When changing a `data-i18n` element, update its `fr` and `en` entries in [translations.js](./translations.js) and its French fallback in HTML. Update paired `data-aria-fr`/`data-aria-en` and `data-alt-fr`/`data-alt-en` where applicable. Translation strings replace the element's inner HTML; keep markup in those strings trusted and intentional.
- Load [translations.js](./translations.js) before [site-language.js](./site-language.js). The shared switch updates both language controls, document language, metadata, and reader visibility without changing the URL. Preserve the `portfolio-language` preference across pages and the French fallback if storage is unavailable.
- Use one gallery card and one canonical URL per article. Keep full FR/EN bodies in sibling `.reader-version` blocks with matching `lang` attributes; hide the English block by default. Keep article images local and retain source attribution and legacy `-en.html` redirects. When adding or removing an article, update the gallery count and affected continuation links as well as the card.

## Verify changes

- Preview from the project root with `python3 -m http.server 5173` and open `http://localhost:5173/`. There is no configured automated test or build command.
- For locale changes, switch FR/EN on a changed page, reload, and navigate to another page to confirm persistence. On readers, check that only the selected version is visible and that the title, date, and reading time match it. With JavaScript disabled, French content and navigation should still work.
- For layout or navigation changes, check narrow and wide layouts, keyboard access (including skip links and focus), and reduced motion. [script.js](./script.js) should leave the content visible when scroll reveals are skipped.
