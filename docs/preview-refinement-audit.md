# 2.0 preview refinement audit

## Design changes

- Cost inputs grouped into tuition, living costs, additional costs and advanced assumptions. Results recalculate locally, with numeric fields and paired sliders for bounded assumptions.
- ROI compares independent earnings growth, job search and post-study expenses. Scholarship applies to the tuition portion, and transferred cost has scholarship reset to avoid a second reduction. Cost transfer is session-only.
- Scaler historical archive: 8 publicly retrievable documents and 7 Drive recording file listings confirmed on 20 December 2026. Drive returned a large-file virus-scan notice for recordings; playback and runtime are not established. One separate Google Docs mock test could not be retrieved and was excluded.
- Founder portrait removed before production at the owner's request. Mentorship finder precedes service cards. Official email drafts and canonical sharing updated.
- Preview uses noindex. Existing referral codes and pending SSB state retained.

## Model assumptions

Education costs are treated as initial investment at enrolment. Earnings commence after study and job-search period; living expenses begin at graduation, including the search period. Annual growth is applied after each 12 months of earnings. Scholarships reduce only the specified tuition component. Alternative pathway receives independent total net education cost, duration, income, growth, search and living-expense assumptions. Refundable deposit is excluded from investment. No loans, tax calculation, investment returns, discounting, inflation of post-study costs, or future deposit receipts are assumed. Break-even is the first non-negative annual checkpoint after graduation; comparative ROI is shown only for positive incremental investment.

## Evidence

Local browser harness covers 23 routes at 320, 390, 768, 1440 pixels and targeted axe tests. Screenshots are in qa/before and qa/interactive-*.png. Tests cover persistent checklist, resource searching and saving, cost preset, live calculation, transfer, ROI chart, invalid tuition, email topic draft, absence of portrait, canonical share and reduced-motion media query. No full manual screen-reader session, video playback, or exhaustive provider checkout/link test has been performed.
