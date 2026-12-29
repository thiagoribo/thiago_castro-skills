# Speed, mobile and technical

## Mobile is the main case

- Unbounce: about 4 in 5 landing page visits come from phones, but phones convert less than desktop. That gap is the biggest opportunity for gains.
- Design and review first at ~375–390 px wide.
- Mobile checklist:
  - Headline readable without zoom (≥ 28 px in the hero), body ≥ 16 px.
  - CTA visible on the first screen, full width, ≥ 44 px high.
  - Hero visual doesn't push the CTA off the screen.
  - Form with the right keyboard per field and autocomplete.
  - Nothing covering the CTA (chat, cookie banner, popups).
  - Sticky CTA after the hero leaves the screen.
  - Thumb test: everything clickable is within reach and spaced out.

## Speed

- Google: as load time goes from 1 s to 10 s, the probability of a mobile bounce rises 123%; from 1 s to 3 s, ~32%.
- Google: as the number of page elements grows a lot, conversion probability plummets. Less is more.
- Targets (Core Web Vitals): LCP < 2.5 s, INP < 200 ms, CLS < 0.1.
- How to get there:
  - Images in WebP/AVIF, properly sized, `loading="lazy"` below the fold; hero image with `fetchpriority="high"` and no lazy loading.
  - Reserve space for images/embeds (width/height) to avoid layout shift.
  - Fonts: 2 families at most, `font-display: swap`.
  - Video: a light thumbnail that loads the player only on click.
  - Cut third-party scripts that don't help conversion; load pixels/analytics asynchronously.
  - Measure with PageSpeed Insights / Lighthouse on the mobile profile.

## Tracking (no optimization without it)

- Conversion event on form submit/thank-you page.
- UTMs on every campaign link; capture UTMs in hidden form fields to learn which source brings **qualified** leads.
- Heatmaps/recordings (e.g. Hotjar, Microsoft Clarity) to see where people stop and what they try to click.
- Form funnel: start rate, abandonment per step/field.

## A/B tests

- Test one hypothesis at a time, with enough traffic. Low-traffic pages should test big changes (new headline/offer), not details (button color).
- Suggested order: headline/promise → offer and form → proof → CTA copy → layout.
- Benchmarks are baselines, not targets: compare the page with itself over time.

## Accessibility (it also converts)

AA text contrast (4.5:1), real field labels, visible focus, image alt text, buttons with text (not only an icon), logical tab order.

## Search and AI

A clear question-and-answer structure (FAQ with clear titles) also helps search engines and AI assistants understand and cite the page.
