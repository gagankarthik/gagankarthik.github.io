# Gagan Karthik, portfolio

Static, multi-page, no build step and no runtime dependencies. Live at <https://gagankarthik.github.io/>.

## Run locally

Serve the folder over HTTP (JavaScript modules don't load from `file://`):

```
npx serve
```

## Files

| File | What it does |
|---|---|
| `index.html`, `work.html`, `about.html`, `contact.html`, `404.html` | Pages. The header and footer are repeated in each one. |
| `assets/css/theme.css` | All styles. Colours are the variables at the top. |
| `assets/js/app.js` | Intro stepper, product drum, footer button and the contact form (opens the visitor's mail app, there is no backend). |
| `assets/img/*.webp` | Screenshots of the live products, 1440 x 799. |

## Common edits

- **Intro steps:** each `.step` in `index.html` matches one stepper button and one `.layer`. The colour of each step is set by `.intro[data-step="n"]` in `theme.css`.
- **Products:** each `.names` item in `index.html` and `work.html` matches one image in `.turn`, in the same order. Step colours are `.reel[data-step="n"]` in `theme.css`.
- **After changing CSS or JS:** bump the `?v=` number in every page.
