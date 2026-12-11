# DESIGN.md · Amity Online admissions site (Success Mentorix)

Brand source: `.hallmark/brand-spec.md` (read from amityonline.com, 11 Dec 2026). This file is the only source of colours, fonts and spacing; `src/app/tokens.css` implements it.

## Idea
A prospectus you can use: every Amity Online programme, its real fee and its rule for entry, laid out like a university index, with a counsellor one tap away.

## Colour
- Paper `oklch(99% 0.004 257)` white; surfaces `--color-paper-2` and `--color-paper-3` (Amity pale blue).
- Ink `oklch(32.3% 0.082 261.1)` Amity navy; night `oklch(25% 0.081 254.4)` for dark bands.
- Accent `oklch(85.9% 0.175 88.9)` Amity gold: primary actions and key figures only. Never body text on white.

## Type
- Inter (400/600/800) for display and body, loaded with next/font. Headings 800, one colour per heading.
- Body 16px minimum; labels in sentence case, no tracked capitals, no eyebrows.

## Shape and space
- Radius: 24px cards (`--radius-card`), 10px inputs, pills for buttons and segmented tabs.
- Container: 80% of the screen from 64rem up, capped at 1440px; full width with gutters `clamp(16px, 3vw, 40px)` below 64rem; section rhythm from `--section-gap-s`.
- Soft tints (`--color-*-soft`) give each programme family its own card colour: Management gold, Computing blue, Science teal, Commerce green, Arts and media violet, Policy rose.

## Programme cards (home)
- Segmented tabs: After graduation / After 12th, with counts. Both groups stay visible without scripting.
- Card top: flat soft tint of the family colour (no gradients) with a degree tile (MBA, M.Sc., B.Com), name, short hook, EMI as the big figure with a per-day figure, one-time price beside the struck list price, "You save ₹…" in green text (no badge), and a "See fees and eligibility" link.
- Card body: label and value rows split by thin rules (Duration, Specialisations or Recognition, Payment), no checkmark lists; then "Get free counselling for …", which fills the hero form.
- Every figure comes from `src/content/programmes.ts`; hooks describe the subject, never an outcome.

## Programme finder (home)
- Two-column quiz in one card: navy side panel with the heading and a three-step tracker (gold dot for the current step, a check plus the chosen answer for done steps); white side asks one question at a time.
- Answers are full-width option buttons with a one-line explanation and a number key (1 to 6 work on a keyboard). Picking an answer moves straight to the next step; a gold bar on top shows progress.
- Result: degree tile, name, EMI and one-time fee, "Fees and eligibility" and a gold "Get free counselling" that fills the hero form. When Amity has no degree in that subject at that level, say so and show the nearest ones.

## Why Amity (home)
- Navy band with a bento of tiles: one gold stat tile (2,50,000+ learners, count-up, with countries, hiring partners and years), then tiles that each pair a small drawn interface (degree card, accreditation chips, AI tutor chat, class schedule, career tools) with a heading and one line, and a #8 QS rank tile.
- Every figure is Amity's own published claim from `amityFacts` in `src/content/programmes.ts`. Drawings show features, never real students, names or results.
- Count-ups render the final number on the server and animate only when scrolled into view, never under reduced motion.

## Counsellor steps (home)
- Four steps in a row, joined by a dashed line between numbered navy dots (the last dot gold). Each step: title, one line, and a small drawing of that step (fee comparison from real programme data, document checklist, "Application submitted" on amityonline.com, a counsellor follow-up message). Rows line up with CSS subgrid.
- Under it, one gold "Talk to a counsellor, free" button to the hero form. States plainly that counselling is free and fees are paid to Amity.
- Tablet: two columns. Mobile: a vertical timeline with the line on the left.

## Fees page
- Three headline facts computed from the data (lowest fee, lowest EMI, biggest one-time saving), the first in gold.
- Fee explorer: plan picker (Pay once, Yearly, Per semester, Monthly EMI; navy when chosen) and level picker. Rows show what you pay each time, number of payments, Amity's effective total with the struck list price, and the saving in green ("No saving" for per semester). Mobile: each row becomes a card with labelled figures.
- The full every-plan table stays in the HTML inside "See every plan in one table" for search engines and no-JS.

## Specialisation picker (programme pages)
- Chips grouped by theme (Core management, Data and technology, Global business, Industry, Leadership and pathways; anything else in "More options"); one group shows no headings. The chosen chip turns navy with a gold check.
- A navy "Your pick" card names "Online MBA in …", shows duration and the standard EMI, warns that some specialisations cost more, and its gold button fills that specialisation into the enquiry form.
- Phones and tablets: the card shrinks to name and button and stays pinned above the sticky counselling bar while scrolling the chips.

## Footer
- Navy. Top: a closing line ("Your Amity Online degree starts with one free call.") and the gold counselling button to #enquire.
- Grid: Success Mentorix column (partner line in bold, full "not the official website" disclaimer, call and WhatsApp links when numbers are set), then After graduation, After 12th and Useful links.
- Bottom bar: copyright, privacy policy, fee-check date. Under it a large faded "Success Mentorix" wordmark (never "Amity", so the site never reads as Amity's own).

## Offers
- The current Amity offer lives in `offer` in `src/content/programmes.ts` (headline, session, end date). It shows in the top bar (with an "Ends …" tag), as a gold pill in the hero, and as an "Early-bird" note above fee sections. Every place is wrapped in `<Offer>`, which hides it after the end date; the top bar falls back to the session line.
- Never state a rupee saving for the offer unless Amity states it per plan; the counsellor confirms how it applies.

## Motion
- One reveal per section (opacity + 12px rise), figure swaps in the fee planner, step bar in the form.
- All of it off under `prefers-reduced-motion`.

## Pictures
- Hero photo slot (`data-slot="hero"`); replace with Amity-approved or own photography.
- Never invented testimonials, ratings or logos.
