# DESIGN.md · Success Mentorix (successmentorix.com)

The only source of colours, fonts and spacing for the main site. `src/app/(site)/sm.css` implements it. The Amity ad pages under `/amity` keep their own system in `docs/DESIGN-amity.md`.

## Idea
**Every fee in the open.** Success Mentorix is an independent counselling company that compares UGC-DEB entitled online degrees on their published figures. The page structure follows a comparison platform (mega-menu header, university, programme and course pages, compare tray, lead forms), and the figures are the heroes: fees set large in tabular numerals, the lowest figure in a row marked in saffron.

## Rules that come from the business
- Brand-first: the Success Mentorix logo leads every header. Universities are named in text; no university logo as a page header.
- Only real data from `src/content/site/`. No invented student counts, reviews, rankings, awards or press. No countdowns, "seats filling" or expiring coupons.
- Wording matches the partner agreement: independent counselling company, free for students, marketing fee from our education partner. Never "authorised admission partner" or "paid by the universities" (`SITE.howPaid`, `cleanClaims`).
- Disclaimer in three places: a line under each hero, the footer, and `/disclaimer`.

## Colour (OKLCH)
- Paper white. Surfaces `--sm-paper-2` `oklch(97.2% 0.006 255)` (pale grey sections) and `--sm-paper-3` `oklch(93.5% 0.012 255)`.
- Ink `oklch(25% 0.06 255)`: navy, all body text. Ink-2 `oklch(38% 0.05 255)`, muted `oklch(50% 0.03 255)`.
- Navy band `oklch(28% 0.075 255)` (#13284B) only for the header, hero, page heroes, closing band and footer. Every other section is white or pale grey.
- Saffron `oklch(78% 0.16 70)` (#F5A524): primary buttons, the lowest figure in a comparison, the active state of tabs. Text on saffron is ink. Never saffron text on paper.
- Saffron-soft `oklch(95% 0.04 70)` for the highlighted row of a fee table.
- Rule `oklch(88% 0.02 280)`; focus ring `oklch(55% 0.18 270)`; success `oklch(50% 0.12 150)`; error `oklch(52% 0.19 27)`.

## Type
- Display: **Rethink Sans** 700 (headings, figures in cards). Body: **Figtree** 400 and 600. Both from Google via `next/font`.
- Body 16px minimum, line height 1.55. Headings one weight, one colour. Figures use `font-variant-numeric: tabular-nums`.
- Labels, table heads and nav links: body face, a step smaller, sentence case, never tracked capitals, no eyebrows above headings.

## Shape and space
- Container 1240px max, centred; gutters `clamp(16px, 4vw, 40px)`.
- Radius: 14px cards, 10px inputs and small tiles, pills for buttons, chips and tabs.
- Cards sit on paper with a 1px rule border; no shadows except the open mega menu and the compare tray (one soft shadow).
- Section rhythm: `--sm-gap` `clamp(56px, 7vw, 96px)` between sections.

## Motion
- None on scroll. No reveals, no count-ups, no carousels that move by themselves.
- Only state changes: hover and pressed colours (150ms, colour and background only), the mega menu and the compare tray opening (opacity and transform, 150ms). All of it off under `prefers-reduced-motion`.

## Components
- **Header:** indigo bar with the SM logo and wordmark, "Programmes" and "Universities" mega menus, "Compare" with a count, phone link, saffron "Free counselling" button. On phones: logo, call icon and a menu button opening a full-height sheet.
- **Mega menu (Programmes):** two columns, After graduation and After 12th, each degree with its university count and lowest total fee.
- **Mega menu (Universities):** the four universities with NAAC grade and fees from.
- **University card:** name, location, NAAC grade, fees from, programme count, "View university" and "Add to compare".
- **Programme card:** degree short name, university, total fee large, EMI from, duration, "See fees and syllabus".
- **Fee ladder:** for one degree, each university's total fee as a horizontal bar on a shared scale, lowest in saffron, the figure printed at the end of each bar. Degree tabs above.
- **Compare tray:** fixed to the bottom once something is added, up to 3 universities, "Compare now" goes to `/compare?u=a,b,c`. Stored in `localStorage`; works without it.
- **Lead form:** name, mobile, programme; consent text names Success Mentorix as the one who calls. Posts to `/api/lead` with `source: "site"`.
- **FAQ:** native `<details>`; all answers in the HTML.
- **Footer:** indigo; link directory (programmes, universities, comparisons, cities, company, legal), the business statement, legal name, CIN, GSTIN, registered office.
