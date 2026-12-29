---
name: lp-page-speed
description: "Measure and fix landing page load speed with real data. Runs the Google PageSpeed Insights API on live URLs, interprets Core Web Vitals (LCP, INP, CLS) and applies code-level fixes for HTML and React pages: images, fonts, JavaScript, CSS, caching, CDN. Use when the user mentions page speed, load time, a slow page, PageSpeed Insights, Lighthouse, Core Web Vitals, page weight or image compression, even for \"my page feels slow\". Also check speed when reviewing any landing page."
---

# LP Page Speed — measure, fix, re-measure

Slow pages kill conversions before the copy is ever read. This skill's rule:
**never diagnose from vibes — measure first, fix in code, measure again.**

## Speed verdict scale

| Perceived load (mobile) | Verdict |
|---|---|
| ≤ 3.5s | Excellent — optimize at the margins |
| 3–5s | OK — clear gains available |
| > 5s | Urgent — fix before spending another dollar on traffic |

## Core Web Vitals budgets (mobile, the standard that matters)

| Metric | Good | Needs work | Poor | What it measures |
|---|---|---|---|---|
| **LCP** | ≤ 2.5s | 2.5–4s | > 4s | When the biggest element (usually the hero) renders |
| **INP** | ≤ 200ms | 200–500ms | > 500ms | Responsiveness to taps/clicks (replaced FID in 2024 — never report FID) |
| **CLS** | ≤ 0.1 | 0.1–0.25 | > 0.25 | Layout jumping while loading |
| **TTFB** | ≤ 800ms | 0.8–1.8s | > 1.8s | Server response time |

**Weight budgets for a landing page:** hero image < 200 KB · total JS < 200 KB
· total page < 1.5 MB (2 MB hard ceiling). A landing page is not an app — it
rarely needs more than minimal JS.

---

## Workflow

### Step 1 — Measure (pick the path that fits the input)

**A. Live URL → run the PageSpeed Insights API for real.** The keyless quota
is shared globally and frequently exhausted — if the response contains a quota
error, ask the user for a free API key (Google Cloud console → enable
"PageSpeed Insights API" → create API key, no billing needed) and retry with
`&key=API_KEY`. If no key is available, fall back to asking the user to run
https://pagespeed.web.dev manually and paste the results, then interpret them.

```bash
URL="https://example.com/lp"
KEY=""   # optional; append "&key=${KEY}" below when provided
curl -s "https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=${URL}&strategy=mobile&category=performance${KEY:+&key=$KEY}" -o psi.json

# Extract the numbers that matter
python3 - <<'EOF'
import json
d = json.load(open('psi.json'))
if 'error' in d:
    print("PSI API error:", d['error'].get('message'))
    print("→ If quota: request a free API key or fall back to pagespeed.web.dev")
    raise SystemExit
lh = d['lighthouseResult']
a = lh['audits']
print("Score:", round(lh['categories']['performance']['score']*100))
for k in ['largest-contentful-paint','cumulative-layout-shift','total-blocking-time',
          'server-response-time','total-byte-weight']:
    print(k, "→", a[k]['displayValue'])
# Field data (real users) when available
fd = d.get('loadingExperience', {}).get('metrics', {})
for m in ['LARGEST_CONTENTFUL_PAINT_MS','INTERACTION_TO_NEXT_PAINT','CUMULATIVE_LAYOUT_SHIFT_SCORE']:
    if m in fd: print("FIELD", m, fd[m]['percentile'], fd[m]['category'])
# Top opportunities, ranked by estimated savings
opps = [(v.get('details',{}).get('overallSavingsMs',0), v['title'])
        for v in a.values() if v.get('details',{}).get('type')=='opportunity']
for ms, t in sorted(opps, reverse=True)[:8]:
    if ms: print(f"OPPORTUNITY {ms:.0f}ms — {t}")
EOF
```

Run `strategy=desktop` too if desktop traffic matters, but mobile is the verdict.
Lab data (Lighthouse) shows what to fix; field data (CrUX) shows what real
users experience — report both when field data exists.

**B. Local HTML/React project, no URL yet → static pre-flight audit:**

```bash
# Oversized assets
find . -path ./node_modules -prune -o -type f \( -name '*.jpg' -o -name '*.png' -o -name '*.jpeg' -o -name '*.gif' -o -name '*.webp' \) -size +150k -print -exec du -h {} \;
# Render-blocking scripts (no defer/async/module)
grep -rn '<script src' --include='*.html' . | grep -vE 'defer|async|type="module"'
# Images missing dimensions (CLS risk)
grep -rn '<img' --include='*.html' --include='*.jsx' --include='*.tsx' . | grep -v 'width='
# Font loading without display swap
grep -rn 'fonts.googleapis' -r . | grep -v 'display=swap'
```

**C. User pasted a PSI/Lighthouse report → interpret it directly**; map each
flagged opportunity to a fix below.

### Step 2 — Fix, in this order of impact

Attack the largest measured opportunity first, not the easiest. Typical
priority for landing pages:

**1. Images (usually the #1 win)**
```html
<!-- Hero: modern format, sized, prioritized, preloaded -->
<link rel="preload" as="image" href="/hero.avif" fetchpriority="high">
<picture>
  <source srcset="/hero.avif" type="image/avif">
  <source srcset="/hero.webp" type="image/webp">
  <img src="/hero.jpg" alt="..." width="1200" height="630" fetchpriority="high">
</picture>
<!-- Everything below the fold -->
<img src="/proof.webp" loading="lazy" decoding="async" width="800" height="450" alt="...">
```
Convert/compress in the container: `cwebp -q 80 in.jpg -o out.webp` or Python
Pillow (`img.save('out.webp', quality=80)`). Use `srcset` so phones never
download desktop-size files. Target: hero < 200 KB, every other image < 100 KB.

**2. Fonts (a silent LCP killer on brand-heavy LPs)**
- Load only the weights actually used (2–3 max, e.g. 300/400/600 — not the
  whole family).
- Self-host with `font-display: swap` and `<link rel="preload" as="font"
  type="font/woff2" crossorigin>`, or keep Google Fonts with
  `&display=swap` + `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>`.
- Subset when possible (`latin` only cuts most files in half).

**3. JavaScript**
- `defer` every script; analytics/pixels load after `window.load`:
```html
<script>addEventListener('load',()=>{setTimeout(()=>{/* inject gtag/fbq here */},1500)})</script>
```
- React LP: lazy-load below-the-fold sections
  (`const Faq = lazy(() => import('./Faq'))`), check the bundle
  (`npx vite-bundle-visualizer` or `source-map-explorer`), replace heavy libs
  (moment → date-fns or native `Intl`; lodash → per-method imports or vanilla).
- A static LP often needs **zero** framework — if the page is static content +
  a form, plain HTML beats hydration.

**4. CSS / critical path**
- Inline the critical above-the-fold CSS in `<head>`; load the rest with
  `media="print" onload="this.media='all'"` or split files.
- Remove unused frameworks; purge unused Tailwind/Bootstrap classes.

**5. CLS**
- Every `<img>`, embed, and ad slot gets `width`/`height` or `aspect-ratio`.
- Reserve space for late content (skeletons with fixed `min-height`).
- Never inject banners above existing content after load.

**6. Server, caching, delivery**
- Put the LP behind a CDN (Cloudflare free tier is enough): enable Brotli,
  auto-minify, and cache static assets with
  `Cache-Control: public, max-age=31536000, immutable` (hashed filenames).
- HTML itself: short cache or `no-cache` so copy updates ship instantly.
- TTFB > 800ms on a static LP means the host/CDN is wrong, not the code.

**WordPress/builder pages (secondary path):** cache plugin (WP Rocket / W3
Total Cache), compress images before upload (TinyPNG/Squoosh), disable unused
plugins/theme scripts, put Cloudflare in front. Deep code fixes don't apply —
say so instead of pretending.

### Step 3 — Re-measure and report

Re-run Step 1 after fixes. Report as a before/after table:

```
| Metric | Before | After | Budget | Status |
|--------|--------|-------|--------|--------|
| Performance score | 58 | 94 | ≥ 90 | ✅ |
| LCP | 4.8s | 1.9s | ≤ 2.5s | ✅ |
...
```

Close with: remaining opportunities (if any) ranked by estimated ms savings,
and one monitoring tip (re-test after every new pixel/script is added — third
party scripts are how fast pages rot).

## Anti-patterns to refuse

- Reporting FID (dead metric — use INP).
- "Install more plugins to go faster" on a code-owned page.
- Optimizing the Lighthouse score while ignoring field data that says real
  users are fine (or vice versa).
- Lazy-loading the hero image (it delays LCP — the hero is the one image that
  must load eagerly).
