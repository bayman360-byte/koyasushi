# KOYA SUSHI – Official Website

Static website for KOYA SUSHI (Obour – C3 Mall, Fifth Settlement – New Cairo, Heliopolis – Almaza).
Instagram: [@koyasushieg](https://instagram.com/koyasushieg)

## Structure
```
index.html        # page markup + SEO
css/style.css     # styles
js/app.js         # menu, cart, WhatsApp ordering/reservations, admin panel
assets/logo.jpg   # official logo (do not modify)
```

## Before launch – edit in `js/app.js`
- `S.wa` – WhatsApp number (format `201012345678`)
- `SEED` – dishes and prices
- `BR` – branch names, addresses, and map search text

## Deploy on GitHub Pages
1. Push to a repo, branch `main`.
2. Settings → Pages → Source: **GitHub Actions**.
3. The workflow in `.github/workflows/pages.yml` publishes the site.

## Notes
- Admin panel: open `/#admin`. Edits are saved in the browser's localStorage only (not shared). A real admin needs a backend/database.
- Replace the emoji placeholders with real dish photos (`assets/dishes/`).
- Branch photos: add `assets/branches/obour.jpg`, `newcairo.jpg`, `almaza.jpg` (landscape, ~1200×600). Until then a branded placeholder shows.
