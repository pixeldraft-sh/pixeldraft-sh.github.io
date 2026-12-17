# Pixel Draft — studio site

Founded by **Siddhi** and **Harshit**.

A seven-page, hand-written marketing site for a web/app development studio. No build step, no dependencies, no framework — plain HTML, CSS and one small JS file.

Layout and structure follow the editorial "studio" pattern: light paper background, heavy uppercase display type, mono micro-labels, and placeholder blocks everywhere an image or video would sit.

## Pages

| File | Purpose |
|------|---------|
| `index.html` | Intro loader, word-by-word hero with founder arch, brand marquee, Instagram/reels band, 3D coverflow of work, video, case-study road, services, flip-badge team, video testimonials, FAQ + slot picker, giant-letter footer. Uses `assets/css/home.css` + `assets/js/home.js` |
| `work.html` | Filterable portfolio grid (All / Websites / Apps) |
| `case-studies.html` | Three case studies with headline metric, results and a 4-step timeline |
| `services.html` | Eight service rows, process timeline, FAQ, dark CTA |
| `about.html` | Studio story, stats, team grid, timeline, dark CTA |
| `blog.html` | Six post cards + newsletter callout |
| `contact.html` | Slot picker, contact details, enquiry form, FAQ |

## Run it

Double-click `index.html`, or serve the folder:

```bash
python -m http.server 8080
```

Then open http://localhost:8080

## Structure

```
portfolio/
├── index.html
├── work.html
├── case-studies.html
├── services.html
├── about.html
├── blog.html
├── contact.html
├── assets/
│   ├── css/home.css     (homepage)
│   ├── css/style.css    (inner pages)
│   ├── js/home.js       (homepage)
│   └── js/main.js       (inner pages)
└── README.md
```

## Replacing the placeholders

Every image and video slot is a `div.ph` with a dashed outline and a mono label chip:

```html
<div class="ph ph--16x9" data-label="Project image — 1600×900"></div>
```

Swap it for a real asset (keep the ratio class on a wrapper if you need it):

```html
<div class="ph ph--16x9"><img src="assets/img/halden.jpg" width="1600" height="900" alt="Halden dashboard"></div>
```

For a video slot, replace the whole `.ph--video` div:

```html
<video controls poster="assets/img/reel-poster.jpg">
  <source src="assets/video/reel.mp4" type="video/mp4">
</video>
```

Aspect ratios available: `ph--16x9`, `ph--4x3`, `ph--tall` (3:4 reels), `ph--wide`, `ph--video`. The label text comes from `data-label`, so you can change it without touching CSS.

## Theming

All colour, radius, type and spacing values live in the `:root` block at the top of `assets/css/style.css`. Change `--accent` to reskin the whole site.

| Token | Value | Role |
|-------|-------|------|
| `--paper` | `#FAFAF6` | page background |
| `--paper-2` | `#f1f1ee` | grey sections |
| `--ink` | `#111111` | text + dark sections |
| `--accent` | `#1FC85A` | highlights, pills, buttons |

Fonts are Anton (display), Figtree (body), Instrument Serif italic (accents) and IBM Plex Mono (inner-page labels), loaded from Google Fonts — swap the `<link>` in each page head to change them.

## Homepage behaviour (`assets/js/home.js`)

- Intro loader (pure CSS: wordmark wipe + green bar, slides up at 1.25s), then header / headline words / arch animate in
- Team badges are generated from the `TEAM` array at the top of the file — edit names, roles and colours there
- Coverflow: drag, swipe or arrows; caption updates from each card's `data-name` / `data-desc`
- Marquees are duplicated at runtime (`[data-clone]`) for a seamless loop
- Scroll reveal (`.rv` → `.on`), count-up (`[data-count]`), FAQ accordion, slot picker, follow-cursor

## Inner-page behaviour (`assets/js/main.js`)

- Mobile nav toggle (`.burger` → `.nav.open`, syncs `aria-expanded`)
- Scroll reveal via `IntersectionObserver` on `.reveal`
- Carousel arrows: `[data-rail-prev="id"]` / `[data-rail-next="id"]` scroll the matching `#id` by two cards, with disabled state sync
- Portfolio filter: `.filter` buttons show/hide `[data-cat]` cards
- Demo forms: `form[data-demo]` prevents submit, shows `.form__ok`, resets
- `[data-year]` fills the current year in footers

## Notes

- All copy, names, numbers and logos are sample content — replace before launch. Nothing is copied verbatim from any reference site; only the section structure and visual pattern are mirrored.
- The forms are front-end only; wire them to Formspree / Netlify Forms / your API.
- No third-party trackers, no cookies, no analytics.
