# Armaan Restaurant — Website

A modern, responsive, multi-page website for **Armaan Restaurant**, an Indian / Mughlai
/ tandoori family restaurant on Mpaka Road, Zahid Park, Westlands, Nairobi.

Built as a fast, dependency-free static site (HTML + Tailwind via CDN + vanilla JS).
No build step, no framework — just open the files or drop the folder on any static host.

---

## What's inside

| Page | File | Purpose |
|------|------|---------|
| Home | `index.html` | Hero, featured dishes, story preview, reviews, reservation CTA, map |
| Menu | `menu.html` | Full menu (168 items) with category tabs, live search and a **Veg-only** filter |
| Reservations | `reservations.html` | Booking form → opens WhatsApp with details pre-filled |
| About | `about.html` | Story, values, dish gallery |
| Contact | `contact.html` | Contact cards, message form, embedded Google Map, directions |

```
site/
├── index.html  menu.html  reservations.html  about.html  contact.html
├── robots.txt  sitemap.xml  README.md
└── assets/
    ├── css/theme.css           # design tokens + custom styles
    ├── js/
    │   ├── config.js           # Tailwind theme (colors, fonts) — loads on every page
    │   ├── main.js             # nav drawer, scroll reveal, form → WhatsApp handoff
    │   ├── menu-data.js        # ← THE MENU. Edit prices/dishes here (single source of truth)
    │   └── menu.js             # renders menu-data.js into menu.html
    └── img/                    # real Armaan food photos (extracted from the provided PDFs)
```

## Design system — "Warm Heritage Modern"

- **Fonts:** EB Garamond (serif headings) + Hanken Grotesk (sans body)
- **Colours:** deep clay/orange primary `#9e3d00`, charcoal `#1a1a1a`, ivory `#faf9f6`, gold accent
- Sticky frosted header, soft 4–12px radii, generous whitespace, reveal-on-scroll, reduced-motion safe.

## Editing the menu

Open `assets/js/menu-data.js`. Each category is an object; each dish looks like:

```js
{ name: "Butter Chicken", price: 1000, tags: ["bestseller"], img: "kadai-chicken.png",
  desc: "Diced chicken in a buttery tomato curry…" }
```

- `price` is a number in KES (formatted automatically as `KES 1,000`).
- `tags` (optional): `veg`, `spicy`, `signature`, `bestseller`, `chef` → render as coloured chips. `veg` also drives the Veg-only filter.
- `img` (optional): a filename in `assets/img/` — adds a thumbnail to that dish.

Save and refresh — `menu.html` re-renders. No build needed.

## Contact / booking behaviour

Forms have **no backend**. On submit they open WhatsApp to **+254 706 202 222**
with the details pre-filled, and show an on-page confirmation. To wire up real
email/DB submission later, swap the handlers in `assets/js/main.js` for a service
like Formspree, Netlify Forms, or a Supabase function.

## Run locally

Any static server works. For example:

```bash
cd site
python -m http.server 8000      # then open http://localhost:8000
```

(Opening `index.html` directly in a browser also works; a server is only needed so
the embedded Google Map and relative asset paths behave exactly as in production.)

## Deploy

### Netlify
1. Drag-and-drop the `site/` folder onto <https://app.netlify.com/drop>, **or**
2. Connect a Git repo → Build command: *(none)* → Publish directory: `site`.

### Vercel
1. `npm i -g vercel` then run `vercel` inside `site/`, **or**
2. Import the repo on vercel.com → Framework preset: **Other** → Output dir: `site`.

Both serve the static files instantly. Point your domain
(`armaanrestaurant.co.ke`) at the host and you're live.

## Before launch — please confirm / update

These were filled with the best available info; verify them:

- **Phone / WhatsApp:** `+254 706 202 222` (from the menu's delivery line). Update in
  `main.js`, all five HTML files, and the WhatsApp links if it changes.
- **Email:** none was provided — add a real address on the Contact page if you have one.
- **Address:** "Mpaka Road, Zahid Park, Westlands" — confirm the exact plot/building.
- **Social links:** Instagram/Facebook footer links are placeholders (`#`).
- **Reviews:** the three testimonials are representative samples; replace with real
  Google reviews when convenient (the 4.2★ / 73-review figure is from Google Maps).
- **Photos:** all food images are real Armaan photos extracted from the supplied PDFs.
  There's no wide interior shot — add one for the hero/about if you have it.
- **Canonical domain** in the `<head>` tags and `sitemap.xml` assumes
  `armaanrestaurant.co.ke` — change if the real domain differs.
