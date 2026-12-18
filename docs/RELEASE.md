# Release and migration record, 19 December 2026

## Audit and scope

A. DeeKush/LifeBeyondJEE was an empty public repository. The separate DeeKush/DEEP6F37 checkout at 78ca846 used React, Vite, Tailwind and static prerendering. The new build retains React and static output with a small browser script. The old site's GA4 measurement ID, Google HTML verification and IndexNow file are preserved. Vercel listed scaler-referral-code. Confirm project linkage and aliases before migration.

B. The [live sitemap](https://scaler-nset-referral.vercel.app/sitemap.xml) and previous route registry supplied these seven routes. Index coverage, traffic and rankings are unknown. Export additional landing URLs from Search Console, Bing and GA4 before cutover. Use this mapping directly on the old host and its scaler-referral-code-zeta.vercel.app alias. Send a single 308 to the absolute apex destination and preserve query strings.

| Legacy path | Target on https://lifebeyondjee.in |
| --- | --- |
| / | /scaler-nset-referral-code |
| /scaler-nset-referral-code/ | /scaler-nset-referral-code |
| /nset-registration-guide/ | /nset-registration-guide |
| /scaler-nset-exam-guide/ | /guides/nset-syllabus-exam-pattern |
| /scaler-school-of-technology-review/ | /scaler-school-of-technology-review |
| /scaler-admission-guide/ | /guides/scaler-nset-admission |
| /scaler-nset-faq/ | /scaler-nset-faq |

The old homepage served referral intent. Keep the new homepage for discovery. The two renamed guide paths have permanent redirects in the new project too. Test slash normalization on Vercel. Legacy host redirects are staged here as instructions only. Preserve verification files and unknown-path 404s.

C. Shared layout, token palette, metadata, navigation, publication gates, offer conditions, guide templates and calculators are in src. Review the generated sitemap and source registry together.

D. In addition to the six distinct targets above, publish /, /delta-education-referral-code, /guides, /tools, /tools/percentage-calculator, /tools/fee-savings-calculator, /about, /contact, /privacy, /referral-disclosure and /editorial-policy. Exclude /ssb-ug-referral-code and the 404 document. All preview HTML carries noindex. Confirm 17 self-canonical pages in the production sitemap.

## Evidence and holds

- [Admissions](https://www.scaler.com/school-of-technology/admission/), [FAQ](https://www.scaler.com/school-of-technology/faq/) and [2027 prep guide](https://d2beiqkhq929f0.cloudfront.net/public_assets/assets/000/259/364/original/NSET_Guide_2027.pdf?1796966884) checked on 19 December. The intake-specific guide takes priority over ambiguous FAQ section counts and older cached 2026 pages. Recheck January dates before release. The fee example describes a policy. Obtain direct SST link and current referral eligibility, terms and checkout evidence before activation.
- The Delta referral URL returned the provider homepage after redirect. Attribution and automatic application are unproven. Recheck tier prices, enrolment, permission and checkout. The three fee examples are conditional owner-provided data.
- The SSB dashboard responded with an admissions shell. No verified offer, exam terminology or UG syllabus. Keep noindex. No founder identity or photograph published.
- No payment or application submitted. The referral codes are stored in source. Publishing a public Git branch would expose the source snapshot. Confirm promotion permission first.

## QA and launch

E. Run the README checks. Inspect desktop and mobile captures and any errors. Spot-check with a screen reader before release. Validate structured data externally, confirm the GitHub Issues correction workflow and check disclosure and privacy language with the owner. Check the GA stream with DebugView, including offer_view, referral_copy, referral_outbound_click, official_source_click, guide_view, tool_complete and contact_click. No calculator values or user-entered queries belong in analytics. Count conversions only from provider confirmations.

F. After approval, connect the intended repo to a protected Vercel preview first. Confirm the project and build root, noindex, routes, file verification, custom 404, SSL and analytics suppression. Save previous deployment and DNS settings. After separate production approval, follow [Vercel domain setup](https://vercel.com/docs/domains/working-with-domains/add-a-domain) with the records shown for the actual project. Verify ownership and certificates, redirect www to apex, apply the map after apex is healthy, and check each hop. Follow [Google site migration guidance](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes). Verify both properties in GSC, submit sitemap to Google and Bing, inspect important URLs and check eligibility for Change of Address. Retain redirects at least one year. Roll back by restoring the prior deployment and host settings, removing new redirects and checking the original canonicals, sitemap and GA4. Restore saved DNS only if needed and authorized.

## Measurement and editorial roadmap

Record a 28-day pre-move baseline. Monitor crawl errors, redirect chains and analytics daily for a week, then weekly. At 30 days compare clicks, impressions, CTR and position by query and page. Check field p75 LCP, CLS and INP separately. Monthly, sample consistent India English questions about application costs, syllabus and preparation and record model, date and cited URLs. No measured visibility or ranking claims. Prioritize original interview examples with consent, then dated fees and scholarships, a self-study versus paid prep comparison and finally sourced business school guidance. Hold percentile estimates until methodology is verified.
