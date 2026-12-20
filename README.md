# Pettah Street Cafe & Dine

Website for Pettah Street Cafe & Dine, 285 Cashel Street, Christchurch.

Plain HTML, CSS and JavaScript. No build step and no dependencies.

## Run it

```bash
python3 -m http.server 4173
```

Then open http://localhost:4173. Any static host will serve it as is.

## Where things are

| File | What it holds |
| --- | --- |
| `index.html` | All page content and structure |
| `assets/js/data.js` | Hours, holiday hours, notice, menu, prices, review excerpts |
| `assets/js/site.js` | Opening animation, scroll scenes, menu tabs, form |
| `assets/css/site.css` | All styling. Brand colours are variables at the top |
| `assets/img`, `assets/video` | Photos and clips from the café's own posts |
| `assets/fonts` | Cormorant Garamond, Yaldevi and Noto Serif Tamil (all Open Font License) |

## Common changes

**Change a price.** Edit `price` in `assets/js/data.js`. `null` shows "Ask in store". The five headline plates also have their price in `index.html` (the "plates" section and the JSON-LD block).

**Change hours.** Edit `hours` in `data.js`. One-off days go in `special`, for example `"2027-02-06": null` for closed. The open/closed status and the hours table follow both, in New Zealand time. The normal hours are also in the JSON-LD block in `index.html`, which Google reads.

**Show a notice.** Edit `notice` in `data.js`. It disappears after its `until` date.

**Add a dish photo.** Save it as `assets/img/menu/<name>.webp` (about 480 x 560) and set `img: "<name>"` on the item.

## Adding ordering later

Every menu item has a stable `id`, a numeric price and a `channel` (`store` by default, or `delivery` for prices from Uber Eats). An API that returns the same shape as `data.js` can replace it without changing the page. The catering form writes an email for now; point its submit handler in `site.js` at an endpoint when there is one.

## Before going live

- When the site moves to its own domain, replace `https://openflowfun.github.io/pettah-street-cafe-and-dine/` everywhere in `index.html` (link previews, canonical link and JSON-LD).
- Have the café confirm the prices marked "Ask in store" and the closing time.
