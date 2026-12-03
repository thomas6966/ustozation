# USTOZATION — landing page

Static landing page (HTML + CSS + vanilla JS) for the USTOZATION productivity course. No build step.

## Run locally
Open `index.html` in a browser, or serve the folder:

```
python -m http.server 8000
```

## Deploy
- **GitHub Pages:** Settings → Pages → Source "Deploy from a branch" → `main` / `(root)`.
- **Netlify / Vercel / Cloudflare Pages:** import the repo, no build command, publish directory `/`.

## Structure
- `index.html` — markup and Uzbek copy
- `styles.css` — design system and responsive layout
- `app.js` — dashboard demo, modules/FAQ accordions, pricing toggle, enrollment modal
- `assets/` — images

Pricing, testimonials and stats are demo placeholders.
