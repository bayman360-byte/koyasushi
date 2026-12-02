# KOYA SUSHI – Official Website

Static site (no build step). Branches: Obour – C3 Mall, Fifth Settlement – New Cairo, Heliopolis – Almaza. Instagram: [@koyasushieg](https://instagram.com/koyasushieg)

## How it works
The first screen is a four-scene story with one pinned sushi image. One wheel flick / swipe / arrow key = one scene:
0 Hero → 1 Crafted to Perfection (signature chips) → 2 Koya Combos (prices) → 3 Experience KOYA.
After scene 3 the page unlocks into normal scrolling: Our Story, Menu, Locations, Reservations, Ordering, Instagram, Contact.

## Structure
```
index.html        markup + SEO
css/style.css     base + lower sections
css/story.css     four-scene story
js/story.js       scenes, easing, input, combos list (edit COMBOS here)
js/app.js         menu, cart, WhatsApp ordering/reservations, admin panel
assets/           logo, float.webp (pinned sushi), hero.jpg (final scene), c1-c5 / i1-i3 crops, story.webp
```

## Before launch
- Replace the stock-style sushi photos (`float.webp`, `story.webp`, `c*.jpg`) with Koya's own photography.
- `js/app.js`: `S.wa` (WhatsApp number), `SEED` (dishes/prices), `BR` (branches).
- Facebook link in `index.html` (`#fbl`).
- Admin panel: `/#admin` (saved in the browser only).
