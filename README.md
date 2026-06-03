# Armaan Restaurant — Website

Modern, responsive website for **Armaan Restaurant** — an Indian / Mughlai / tandoori
family restaurant on Mpaka Road, Zahid Park, Westlands, Nairobi.

The site is a dependency-free static build (HTML + Tailwind via CDN + vanilla JS) and
lives in **[`site/`](site/)**. Full documentation, the menu-editing guide, and deploy
instructions are in **[`site/README.md`](site/README.md)**.

## Quick start

```bash
cd site
python -m http.server 8000   # open http://localhost:8000
```

## Pages
- `site/index.html` — Home
- `site/menu.html` — Full menu (search + veg filter, rendered from `assets/js/menu-data.js`)
- `site/reservations.html` — Booking form (WhatsApp handoff)
- `site/about.html` — Story & gallery
- `site/contact.html` — Contact, message form & map

## Deploy
Static host (Netlify / Vercel) with **publish directory = `site`**, no build command.
See `site/README.md` for step-by-step instructions and the pre-launch checklist.
