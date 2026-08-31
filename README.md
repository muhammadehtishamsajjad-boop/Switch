# Switch Protocol

Marketing website for SWITCH — an intelligent capital network (FluxShares, private MEV-aware execution, AI risk intelligence). Plain HTML/CSS/JS static site, no build step required. Visual identity: "Vault" — institutional minimal, warm concrete, ink, bottle-green, brass hairlines.

## Run locally

Just open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy

This is a static site, so it can be deployed as-is to GitHub Pages, Netlify, Vercel, or any static host — no build command needed.

## Structure

- `index.html` — page markup
- `css/styles.css` — styles
- `js/script.js` — nav toggle + form handling
- `assets/` — favicon and other static assets
