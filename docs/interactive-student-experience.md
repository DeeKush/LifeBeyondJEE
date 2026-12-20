# LifeBeyondJEE interactive student experience

This branch is for a non-indexable deployment preview. Production and DNS require separate approval.

Implemented journey links, January admissions timeline and calendar downloads, private eligibility checker, registration and study checklists, official help, resource filtering, local bookmarks/completion, click-to-load video playback, practice answer checking, Delta and mentorship selectors, college cost and ROI calculators, guide reading progress, and share controls. Existing referral status and public URL behavior are preserved. SSB remains pending.

## Source and assumptions

- Scaler admissions: https://www.scaler.com/school-of-technology/admission/ (retrieved 20 December 2026). January dates, age and maths requirements, and CS & AI and AI & Business tuition and triple-occupancy hostel/mess schedules checked. Presets exclude parallel degree fees and optional fourth-year accommodation; separate fields permit user estimates.
- Scaler foundation archive: https://www.scaler.com/event/nset-foundation-course-resource-hub-batch-2/ (retrieved 20 December 2026). Earlier session links are listed by Scaler. Individual file permissions were not established; the contextual link describes the archive with an access caveat.
- Existing 19 curated NSET resources and prior verification dates are retained.
- Delta and Topmate existing public offers are maintained. Final provider checkout terms apply.
- Financial values are illustrative, calculated locally, and never sent as analytics. Local study status can be reset independently from each checklist.

## Verification

Run npm run build, npm run check, npm run lint, npm test, and npm run qa with the local preview server. New unit cases cover the eligibility threshold, published SST cost preset math, refundable deposits, and ROI equal-investment handling.

The isolated browser harness runs with npx tsx tests/interactive-preview.ts. It intercepts requests for generated static files in Chrome so it works when localhost networking is unavailable. It checks all 23 generated routes at 320, 390 and 1440 pixels, runs axe on five priority routes at mobile and desktop, and exercises checklist persistence, resource filters, bookmarks and both financial calculators. Screenshots are saved under qa/.
