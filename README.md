# Movie Explorer

Movie Explorer is a small, responsive single-page app that showcases a curated set of films with animated UI cards, hover effects, search, sorting and favorites persistence. Files are separated into `index.html`, `styles.css`, and `app.js`.

Features
- Responsive grid of movie cards with poster, rating badge and favorite toggle
- Smooth hover animations, floating card motion and modal details
- Search and sort by year/rating
- Favorites persisted in `localStorage`

Run locally
1. Open `index.html` in a browser (double-click or serve over a simple HTTP server).

Quick serve (using Python 3):

```bash
python -m http.server 8000
# then open http://localhost:8000
```

Deployment
- Deploy to GitHub Pages by pushing this folder to a repo and enabling Pages from the repository settings (choose the main branch root).

Notes
- Posters use placeholder images; replace `poster` URLs in `app.js` with real images or an API if desired.
- The trailer button links to a YouTube search for the film title.

Posters
- This repo includes local, replaceable poster placeholders in the `posters/` folder. Swap any `posters/*.svg` file with your own `jpg/png` images while keeping the same filename, or update `poster` paths in `app.js`.


