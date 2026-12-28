# Naura Jasmine Doelah — Portfolio Issue (`norasmine.github.io`)

Interactive static portfolio styled after an **ANALOG Editorial Magazine Spread** (`Vol. 1 · No. 1 · 2026`), featuring warm vintage editorial colors, spinning vinyl records & CD discs, magazine spread sliders, elevated pop-up cards, and a rising archive modal.

## Color Palette
- **Paper Cream**: `#F4F1EA` / `#EAE4D6`
- **Vinyl Black**: `#141414` / `#23211F`
- **Rust Brown**: `#6B2D1B`
- **Tangerine Orange**: `#EC6A3B`
- **Mustard Amber**: `#F4B63E`
- **Kelly Green**: `#138A5B`
- **Cobalt Indigo**: `#4859A8`

## Key Features
- **Interactive Spinning Elements**: Cover peeking vinyl, Profile iridescent CD disc, Campus vinyl badge, Research `X̄` turntable (spin speed reacts to `Stable` / `Mean Shift` / `High Volatility`), and Back Cover turntable deck with play/pause tonearm.
- **Magazine Sliders**: Horizontal coursework slide deck in Education + full 2-page **Leadership & Organisations spread carousel** (with `SLIDE` / `GRID` switcher, touch swipe, synced filters, and distribution bars).
- **Elevated Pop-Up Cards & Rising Modal**: Cards lift dynamically with opaque hover previews (no ghosting), opening a spring-animated rising archive modal with tabs (`Responsibilities`, `Programs`, `Documentation`, `Certificate`), 7-field Research archive, and 10-slot **Certificate Vault**.
- **Bilingual EN / ID**: Toggle between English and Indonesian anytime.
- **Strictly CV-sourced data**: Managed centrally in `data.js` (no GPA displayed, missing periods/fields clearly marked, `X̄` control chart labeled as illustrative simulation).
- **Motion-safe**: Honors `prefers-reduced-motion: reduce`.

## Folder Structure
```text
/
├── index.html
├── styles.css
├── data.js
├── script.js
├── README.md
└── assets/
    ├── Naura_Jasmine_Doelah_CV.pdf
    ├── statistics-desk.jpg
    ├── rupiah-research.jpg
    ├── certs/
    └── docs/
```

## Updating Photos & Certificates
Drop your portrait into `assets/` and update `meta.profilePhoto` in `data.js`. Certificates and documentation photos can be dropped into `assets/certs/` and `assets/docs/` and linked inside `data.js` (or previewed locally directly inside any modal).
