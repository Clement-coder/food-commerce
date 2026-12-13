# Giro — animated Italian restaurant site (React + Vite)

## Run it
```bash
npm install
npm run dev        # open the local URL it prints
npm run build      # production files go to /dist
```

## Where things live
- `src/data/dishes.js` — the six dishes: name, subtitle, description, price, colours, floating ingredients
- `src/components/` — one file per section: Hero, SixPlates, DishSection, Cucina (conveyor), Tavola (spinning table), Visit (booking), Footer, Nav
- `src/hooks/useScrollEngine.js` — all scroll-linked animation (one requestAnimationFrame loop)
- `src/lib/draw.js` — the drawn food, plates, wooden table and ingredients (SVG)
- `src/styles.css` — all styling

## Swapping in real photos
In `DishSection.jsx` and the plate spots in `Hero.jsx`, `Cucina.jsx` and `Tavola.jsx`, replace
`dangerouslySetInnerHTML={{ __html: plate(d.k) }}` with an `<img src="/plates/pomodoro.png" />`
(put transparent, top-down PNGs in `/public/plates/`).

## Booking form
`src/components/Visit.jsx` → `submit()` only shows a message. Connect it to your backend,
an email service (e.g. EmailJS/Formspree) or a WhatsApp link before going live.

Sample content: name, menu, prices, address and phone are placeholders.
