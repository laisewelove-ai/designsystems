# Course Landing · UI Kit

Sales page for the We Love Business course. Where Julia/Laise's Instagram followers convert into students.

## Anatomy
- **Sticky header** — WLB wordmark left, CTA pill right.
- **Hero** — headline with one Chalkiez-lilac keyword, kicker eyebrow in uppercase orange, supporting photo of the creator, primary orange CTA.
- **Social-proof bar** — creator photo thumbs + numeric bragging.
- **"Pra quem é" and "Não é pra você se"** — two-column honest pitch.
- **Curriculum list** — numbered modules, beige cards.
- **Bonus stack** — dark section, contrast break.
- **FAQ** — accordion on beige.
- **Final CTA + footer** — centered, dark, with umbrella mark.

## Components
`Header.jsx`, `Hero.jsx`, `SocialBar.jsx`, `ForWho.jsx`, `Curriculum.jsx`, `Bonus.jsx`, `FAQ.jsx`, `FinalCTA.jsx`, `Footer.jsx`, `ui.jsx` (shared `Button`, `Pill`, `SectionLabel`).

## Notes
- CTA copy is always first-person from the reader: "Quero participar", "Quero entrar", "Bora".
- Section labels use the uppercase orange eyebrow (`.wlb-eyebrow` in the global CSS).
- One Chalkiez accent per section, max.
- The brand does NOT use purple-to-lilac gradient backgrounds — sections alternate beige / dark / beige flat.
