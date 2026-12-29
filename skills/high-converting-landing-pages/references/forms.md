# Forms

## Golden rule: ask what the next step requires, no more and no less

- On average, fewer fields = more conversion. But it isn't absolute:
  - Michael Aagaard cut a form from 9 to 6 fields and conversions **fell** 14%: the removed fields were the ones people valued most.
  - MarketingExperiments went from 11 to 15 fields on a high-value assessment and conversions doubled: the audience wanted the detail.
- Key question: does the field help the visitor feel they will get something better or personalized? If so, it can stay. If it only serves your CRM, cut it or collect it later (progressive profiling).
- Quantity × quality trade-off: qualification fields (role, size, location, experience) reduce volume but improve the lead. Decide with the sales or recruiting team which metric matters (qualified leads, not just leads).

## Single-step vs. multi-step

| Situation | Format |
|---|---|
| 1–4 fields, light offer (e-book, newsletter) | Single-step |
| 5+ fields, consultation, quote, application, partnership | Multi-step |
| Needs to qualify first (region, company type, requirement) | Multi-step with conditional logic |

- Market data (Formstack, Venture Harbour): multi-step ~13.9% vs. single-page ~4.5% on average. Venture Harbour took a consulting form from 0.96% to 8.1% only by changing the presentation to several steps.
- One agency reported a form going from 1% to almost 20% when split into two steps with name/phone/email last. In the same report, multi-step did not win on low-value offers (e-books, guides).
- For short forms (< 5 fields), extra steps only add clicks.

### How to build a multi-step form (the "breadcrumb" pattern)

1. **Step 1 — an easy, low-risk question about the person's situation**, preferably with large clickable buttons (not a text field): "What best describes you?" [Dental assistant] [Office manager] [Dentist/owner].
2. **Step 2 — qualification/need** (location, availability, interest).
3. **Last step — contact** (name, email, phone). By now the person has invested effort and tends to finish.
- Progress bar ("Step 2 of 3") and a "Back" button.
- Conditional logic: hide irrelevant questions based on the answers.
- Gentle disqualification: if the answer isn't a fit, show a useful message instead of letting them submit.

## Form UX (Baymard / CXL)

- **One column.** In the CXL study, the single-column form was completed ~15 s faster than the multi-column one. Baymard shows that multi-column is misread in usability tests. Exception: closely related fields (first/last name) on the same line.
- **Labels above the field**, not only a placeholder. A placeholder label disappears while typing, and Baymard saw users delete what they wrote just to reread it.
- **Inline validation** (on leaving the field), with a message that says how to fix it. Don't list all errors at the top.
- Explicitly mark both required **and** optional fields.
- Right input types on mobile (`type="email"`, `type="tel"`, `inputmode="numeric"`) and correct `autocomplete`.
- Field size proportional to the expected content (short ZIP code, long address).
- "Why we ask" microcopy next to sensitive fields (phone: "So a coordinator can text you").
- Form title = benefit ("Get my free placement call"), not "Contact us".
- Submit button with the same copy as the page CTA.

## Fields that cause the most friction

Required phone, long free-text fields ("Tell us about yourself"), dropdowns with dozens of options, password (on sign-up), visible CAPTCHA, document requests. For each one: is it really needed now? Can it be optional? Can it come later?

## After submission

- Success state/thank-you page with a clear next step and timing.
- Immediate email/SMS confirmation.
- Response speed is part of conversion: a lead that waits goes cold.
