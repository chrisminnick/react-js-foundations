# reactjsfoundations.com

The website for *ReactJS Foundations* by Chris Minnick, built with [Astro](https://astro.build) and deployed on Netlify.

## Structure

- `src/pages/` — the site's pages (home, book, what's new, training, about, contact, thanks)
- `src/data/site.js` — book details, retailer links, reviews, and chapter list used across pages
- `src/layouts/Base.astro` — shared header, footer, and meta tags
- `public/_redirects` — Netlify redirects from the old site's URLs, plus the fallback for the examples app
- `examples-app/` — the original Create React App site with runnable code listings from the book. It's built into `dist/examples` and served at `/examples`.
- `netlify.toml` — build settings (Netlify reads it from this folder, the site's base directory)

## Commands

```sh
npm install
npm run dev                       # Astro dev server
SKIP_EXAMPLES=1 npm run build     # build just the Astro site
npm run build                     # build the site and the examples app into dist/
```

## Contact form

The contact form uses Netlify Forms. Submissions show up in the Netlify dashboard under Forms. Set where notification emails go in Site configuration > Forms > Form notifications.

## Analytics

Google Analytics 4.

| Event | When it fires |
| --- | --- |
| `generate_lead` | A contact form submission reaches `/thanks/`. Includes `interest`. |
