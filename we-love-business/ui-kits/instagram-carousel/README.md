# Instagram Carousel UI Kit

The hero surface of We Love Business. Covers are **1080×1350 (4:5)**, the native Instagram portrait format.

## Anatomy
1. **Top wordmark** — small "Julia Vargas" pill or plain text, centered, 4–5% from the top.
2. **Headline** — Lufga Black 900 at ~120–160px, line-height 0.9, tracking -3%. One **keyword in Chalkiez lilac** (1.2–1.5× the surrounding text size), often overlapping the lines above/below.
3. **Background** — full-bleed creator photo (default) OR flat beige OR flat dark.
4. **Arrow affordance** — literal `→` at the end of teaser lines.

## Variants in this kit
- `CoverPhoto.jsx` — creator photo + overlay headline (the most-used format).
- `CoverBeige.jsx` — flat beige, text-only (quote / statement format).
- `CoverDark.jsx` — flat ink, text-only (intro / section-breaker format).
- `InnerSlide.jsx` — numbered content slides (beige, body copy + pull quote).

## index.html
Opens the click-through prototype: swipe through a 6-slide carousel using left/right arrows or on-screen buttons.

## Usage notes
- **One script word per cover.** More than one breaks the hand-drawn feel.
- **Photo covers need a 0–20% vertical darken** on the text zone if the photo is bright. No full overlays.
- **Text may overlap the subject's face.** That's fine — it's the signature.
- **Never stack two different accents** (orange + lilac) on the same cover. Pick one family.
