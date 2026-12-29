# Signals in web pages

Contents: 1 Fake credibility · 2 Hero · 3 Layout · 4 Typography · 5 Color and surfaces · 6 Components and icons · 7 Motion · 8 On-page copy · 9 Technical execution · 10 Reading the extractor · 11 Trends

Format: signal, how it shows up, fix. "Ok if" marks legitimate use.

## 1. Fake credibility (always first, Critical)

| # | Signal | How it shows up | Fix |
|---|---|---|---|
| 1 | Invented proof | "Trusted by 5,000+ teams" on a new domain | A verifiable number, or nothing |
| 2 | Fabricated logos | Gray logo wall with no real relationship | Real customers, with permission |
| 3 | Fictional testimonial | Vague praise, generic name, AI portrait, stars with no platform | Full name, company, result and source link |
| 4 | Unbacked badge | SOC 2, HIPAA or "certified" with no document | Only what can be proven |
| 5 | Loose statistic | "10x", "+300%", "99.9% uptime" with no source or period | One true number, with a source |
| 6 | Invented interface | Dashboard full of fake data, floating phone | Real product screen, or a crop |
| 7 | No sign of a real business | No clickable phone, service area, license, team or guarantee | Add them. Weighs more for local services and high-ticket B2B |

## 2. Hero and first screen

| # | Signal | How it shows up | Fix |
|---|---|---|---|
| 8 | Stock hero | Centered title, one-line subtitle, two buttons, glow behind | Show the product, place or result |
| 9 | Pill above the title | "✨ Introducing X 2.0" with nothing new | Remove. Ok if it is real news or status |
| 10 | Competing buttons | Two or more solid buttons | One main action |
| 11 | Vague CTA | "Learn more", "Get started", "Submit" | Say what happens after the click |
| 12 | Empty subtitle | Names no product, audience or benefit, or repeats the H1 | Add new information |
| 13 | Misaligned promise | What the ad promised isn't on the first screen | Repeat the promise that earned the click |

## 3. Layout

| # | Signal | How it shows up | Fix |
|---|---|---|---|
| 14 | Three identical cards | Icon, short title, two vague lines, three times | As many items as exist, sized by importance |
| 15 | Bento without hierarchy | Blocks of varied sizes for no reason | Ok if the content has different weights |
| 16 | Card inside card | Box in a box | Group with space |
| 17 | Border on everything | `border: 1px solid` on every block | Proximity or background. Ok on fields and tables |
| 18 | Too many dividers | A line between every item | White space. Ok in tables and FAQs |
| 19 | 01 / 02 / 03 | Numbers on things that aren't steps | Only for a real sequence |
| 20 | Facade "How it works" | 3 steps that don't describe the process | Verifiable steps, with timing |
| 21 | Fixed order | Hero, logos, cards, testimonials, numbers, price, FAQ, CTA | The order of the buyer's questions |
| 22 | Everything centered | Titles, paragraphs and cards on the same axis | Left-align reading text |
| 23 | Single rhythm | Same padding and shape in every section | Tight inside a group, wide between groups |
| 24 | Off-scale spacing | 13px here, 18px there, 22px next to it | One scale only |
| 25 | Useless diagram | Flow with many boxes and generic labels | Understandable in 3 seconds, or remove |

## 4. Typography

| # | Signal | How it shows up | Fix |
|---|---|---|---|
| 26 | Unchosen font | Inter, Roboto, Arial or a system font everywhere | Font chosen for the brand. Ok if documented |
| 27 | Anti-Inter reflex | Geist, Space Grotesk or Instrument Serif | Same test: why this one? |
| 28 | Italic word | One "elegant" or colored word in the title | A single title style |
| 29 | Eyebrow | FEATURES, PRICING in caps above every title | A specific title that explains itself |
| 30 | Long uppercase | A whole subtitle in capitals | Normal case. Ok on labels of 1 to 3 words |
| 31 | Ornamental mono | Code font on a non-technical site | Only for code and data. Ok if it is the identity |
| 32 | Code-style label | `// about`, `~/projects`, `<features />` | Write the way people talk |
| 33 | Flat hierarchy | Title, subtitle and body almost equal, or more than 7 sizes | Few sizes, clear jumps |
| 34 | Tiny text | Captions and body too small | Cut the text, then enlarge it. 16px for mobile body |
| 35 | Squeezed letters | Negative `letter-spacing` on H2 and H3 too | Natural. Slight adjustment only on very large titles |
| 36 | Period in a title | "Build faster." | Remove it |
| 37 | Long line | More than 80 characters per line | 45 to 75 |

## 5. Color and surfaces

| # | Signal | How it shows up | Fix |
|---|---|---|---|
| 38 | Purple-blue gradient | Hero, buttons or menu in indigo and violet | Product or brand palette |
| 39 | Gradient text | Title or number with blended colors | Solid color, emphasis through size |
| 40 | Neon on dark | Near-black background, cyan or violet, glowing button | Dark only with a reason, no glow |
| 41 | Cream "good taste" kit | Beige background, serif title, terracotta | Purple's replacement. Does it come from the brand? |
| 42 | Reflex emerald | Green that appears when purple is banned | Name the brand hex |
| 43 | Blobs and orbs | Blurred stains behind the hero | Plain background or product |
| 44 | Timid palette | Several muted tones with the same weight | One dominant, one accent |
| 45 | Too much gray | Light text on white, gray on color, many opacities | 4.5:1 for body and three text levels |
| 46 | Glass | Blur with nothing behind it | Only over an image or moving content |
| 47 | Thin line with a wide shadow | Faint border and large shadow together | Choose one |
| 48 | Dithering or ASCII | Retro dots, drawing made of letters | Real image. Ok if it belongs to the brand |

## 6. Components and icons

| # | Signal | How it shows up | Fix |
|---|---|---|---|
| 49 | Same radius everywhere | Card, button, field and photo with the same large radius | Smaller corners on smaller elements |
| 50 | Colored side stripe | Thick line on the left or top of ordinary cards | Only on a real alert |
| 51 | Icon in a little square | Tinted block above every title | Icon only when it means something |
| 52 | Emoji as icon | 🚀 fast, 🔒 secure | One icon set, or none |
| 53 | The same five icons | Sparkle, lightning, shield, check, arrow | Icons from the subject |
| 54 | Sparkle for AI | ✨ on every AI feature | Say what the feature does |
| 55 | Fake terminal | Window with three dots on a non-technical product | Real screen |
| 56 | Untouched kit | shadcn/ui identical to the docs | Change color, radius and typography |
| 57 | Black border and hard shadow | Sticker-style badges, offset shadow | Only if it suits the brand |

The untouched kit is the most cited Reddit complaint about sites that look the same. Glass and bento hardly come up, so give them less weight.

## 7. Motion

| # | Signal | How it shows up | Fix |
|---|---|---|---|
| 58 | Everything fades up | Same entrance on every section | One entrance, or none |
| 59 | Pulsing dot | A "Live" that informs nothing | Static, or tied to a real status |
| 60 | Bounce | Windows and cards that overshoot | Short ease-out |
| 61 | Scrolling logo strip | Endless marquee | Static logos |
| 62 | Hover on everything | Card that rises without being clickable | Only on clickable items |
| 63 | Ornamental effects | Counter from 0 to X, typing text, glowing field | Remove |
| 64 | Ignores `prefers-reduced-motion` | Animation with no alternative | Respect it |

## 8. On-page copy

To rewrite the text, use the `ai-slop` skill. Here, only point out:
- **65. Any-competitor line:** "elevate", "unlock", "seamless", "take your X to the next level".
- **66. Redundant text:** a paragraph that repeats the title. One idea per block.
- **67. Missing specifics:** what it does, for whom, how, what it costs, limits.
- **68. Ornamental FAQ:** doesn't answer the real buying objections.

## 9. Technical execution

- **69. Generator leftovers:** "Built with v0", default favicon, broken image, placeholder.
- **70. Mobile:** overflow, layout merely shrunk, hidden proof, tap targets under 44px, CTA out of thumb reach.
- **71. Accessibility:** low contrast, invisible focus, several H1s, skipped levels.
- **72. Broken links and forms.**
- **73. Weight:** unoptimized video or image delaying the first screen on paid traffic.

## 10. Reading the extractor

| Line | Signals | How to read it |
|---|---|---|
| fonts | 26, 27, 31 | One default font dominating. Confirm whether it belongs to the brand |
| sizes | 33 | More than 7, or several values side by side (14, 15, 16, 17) |
| italic, letter-spacing, final period | 28, 35, 36 | Italic above 0. Spacing of -0.02em or less on H2 and H3 |
| uppercase, eyebrows, mono | 29 to 31 | Mono on P and LI weighs more than on SPAN |
| body <16px, text <12px | 34 | Check on mobile too |
| text colors | 45 | More than 5. A color with alpha 0 is gradient or hidden text |
| low contrast | 45, 71 | Skips backgrounds with an image, gradient or transparency. Check those in the screenshot |
| radii | 49 | One large value everywhere, or many values. 999px on a button is normal |
| gradients, glass, blobs | 38, 39, 43, 46 | May be an overlay on a photo. Confirm |
| cards, side stripe, lines | 14, 16 to 18, 50 | Card in card counts boxes with a border or shadow |
| pills | 9 | Already excludes menu and buttons. Status and filters are legitimate |
| solid buttons on 1st screen | 10 | More than one. Discount menu, chat, cookies and search field |
| centered paragraphs | 22 | Most of them centered |
| off the 4px scale | 24 | Above about 30%, look at the CSS. Default browser margins inflate small pages |
| infinite animation | 59, 61 | May be legitimate loading |
| numbers and proof to verify | 1 to 5 | Only a list. The person or the source confirms |
| leftovers, images, favicon | 69 | "Not declared" may still exist at /favicon.ico |
| overflow, targets <44px, h1 | 70, 71 | Run again at 390px when possible |

## 11. Trends (December 2026, review over time)

- **Fading:** purple gradient as the main signal.
- **Still useful:** default kit, lack of hierarchy.
- **Rising:** cream with serif and terracotta, italic serif title, emerald green.
- **Reported habits by tool:** Claude (beige paper, italic serif, editorial labels), GPT (thick border, hard shadow, badges), v0 (Geist and shadcn/ui). Use them to predict what to review, never to claim which tool made the page.
- In 100 launches analyzed in November 2026: 73 had inconsistent spacing, 58 had more than one solid button on the first screen, 53 had more than seven font sizes and only 9 had a purple gradient in the hero. The sample is developer products, analyzed by someone who sells design reviews (samvllaco.com). Don't cite it as a web-wide average.
