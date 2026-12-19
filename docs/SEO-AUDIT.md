# LifeBeyondJEE release audit
19 December 2026 · [Search plan, keyword map and 30-day calendar](SEARCH-PLAN.md)

**Decision:** Review the isolated preview before any production change. Production baseline 504f223, preview code d55ac46 on codex/seo-discounts. No DNS, paid campaigns, production or old-site settings changed. No new tracking SDK. The preview project uses a preview-only command in Vercel settings. Its guard is not called by the normal production build.

## Scope and evidence

The React and TypeScript build emits full HTML with esbuild bundling a browser script. Retain this architecture. The crawl fetched the live sitemap, robots, 17 public pages, pending SSB, assets, linked sources, missing paths, redirects and alternate hosts. All 18 content pages matched the local baseline's visible body text, returned 200, had one H1, unique titles and descriptions and self-canonicals. There were no orphaned sitemap URLs. The sampled external links resolved, including a GitHub sign-in for new issues. The SSB dashboard response was only an application shell. The public homepage and codes are static HTML. Copying, calculators, filtering and the small-screen menu need JavaScript.

|Severity|Observed baseline|Change or remaining action|
|---|---|---|
|Critical|No sitewide indexing block, broken primary route or canonical mismatch found in the sample.|Preserve HTTPS apex. The production-mode build still emits 17 indexable documents.|
|High|The legacy scaler-nset-referral.vercel.app homepage returned 200 and self-canonical, overlapping the new referral page. This is a duplication risk, not evidence of lost rankings.|Do not change the old project until approved. Use [the seven-URL migration map](RELEASE.md), reconcile GSC landing URLs and retain verification and query strings.|
|High|The homepage displayed codes without savings. Landing descriptions described a status check, and Delta tiers lacked a use-case comparison.|Both discounts sit above copy controls in HTML. Fee conditions, a dated Delta comparison, provider-specific instructions and original practice links clarify the decision. SSB remains pending and excluded.|
|Medium|lifebeyondjee.vercel.app returned index,follow HTML pointing to the apex. www redirected correctly. Preview aliases required authentication.|Added a host-specific 308 to the apex for the public alias. Confirm on production after approval. No blanket redirect of preview domains.|
|Medium|The two legacy slash URLs each took two 308 responses.|Both spellings of /scaler-admission-guide and /scaler-nset-exam-guide now take one hop on the hosted preview. The source query survived the admission redirect test.|
|Medium|GA4 manually removed source URLs and query strings, including campaign tags.|Preserve only approved social source, medium and campaign combinations. No arbitrary query values, marks or code values in custom payloads. Full referral-source attribution and GA4 receipt remain unverified.|
|Medium|Organization and WebSite data lacked stable IDs. Articles did not link their cited source URLs in the graph.|Added linked WebPage, publisher, website, breadcrumb and article IDs, citations, language, page-level modification dates and richer social tags. Five articles use the visible publisher as author. No invented author profile, reviews, FAQ markup or offers.|
|Medium|CSS, JS and fonts revalidated on every visit.|Fingerprint these assets, minify CSS and cache immutable assets for a year. Preview responses confirmed CSS, JS and heading font headers. Keep HTML revalidatable.|
|Low|The literal /404 document returns 200 with noindex on Vercel. Unknown routes correctly return 404. Google verification HTML normalizes to an extensionless path.|Never link /404 or include it in the sitemap. Check verification from each webmaster account. Local simulation differs for /404. No arbitrary URL catchall.|
|Low|Sitemap updates previously depended on the global referral snapshot.|Modified dates now use the launch date and explicit per-page overrides. Set modified on substantial edits, update the matching article review label and keep unchanged dates intact. Do not set dates from the deployment clock.|

## Source and answer checks

- [Scaler admissions](https://www.scaler.com/school-of-technology/admission/) displayed the July 2007 birth cutoff, 60% Class XII mathematics criterion and January 2027 intake. [Fee FAQ](https://www.scaler.com/school-of-technology/faq/) describes eligible learner referrals at half the application fee. Check the actual applicant's revised total before payment. The button points to general admissions, without invented tracking parameters.
- [Delta Education](https://www.thedelta.co.in/) listed Elevate ₹2,999, Achiever ₹5,999 and Elite ₹7,999. The supplied referral URL redirected with 307 to the provider. ₹500 off and the example totals ₹2,499, ₹5,499 and ₹7,499 are based on the owner's dashboard. No account, order, eligibility, live redemption, automatic attribution or payment was verified. Check weekly and pause the code if terms change.
- Both commercial actions retain sponsored links and disclosures. The [2027 guide](https://d2beiqkhq929f0.cloudfront.net/public_assets/assets/000/259/364/original/NSET_Guide_2027.pdf?1796966884) and fee FAQ are linked close to factual answers. The existing SST review is explicitly a single student account. A future named author profile needs consent.
- Robots allows all paths, including OAI-SearchBot. This also leaves GPTBot permitted. These are separate search and training choices under [OpenAI's crawler documentation](https://platform.openai.com/docs/bots). No training-policy change was requested. No llms.txt added because current HTML and the sitemap cover the same public material and there is no separate maintained use case. See [Google AI guidance](https://developers.google.com/search/docs/appearance/ai-features), [sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) and [Article documentation](https://developers.google.com/search/docs/appearance/structured-data/article).

## Tests and diagnostic comparison

|Local mobile homepage|Baseline|Candidate|
|---|---:|---:|
|Lighthouse 12.8.2 performance|98|99|
|Lighthouse accessibility|100|100|
|Lighthouse LCP|2.25 s|2.19 s|
|Lighthouse CLS|0.0184|0.0184|
|Lighthouse total blocking time|0 ms|0 ms|
|Lighthouse preview SEO|69|69|
|Uncompressed CSS|11,723 B|9,360 B|
|Uncompressed client JS|3,645 B|3,969 B|

Preview SEO intentionally loses the crawlability check. A separate local production-mode homepage run passed all scored Lighthouse SEO checks (100). The interactive script grew by 324 bytes to support privacy-filtered campaign tags. The primary image still uses high priority and 540/1080 responsive WebP sources. No additional third-party requests are needed. The local build does not load GA4 outside the apex. One separate cold-cache Playwright sample at 390 px, 150 ms latency, 200 KB/s and 4× CPU slowdown returned LCP 3.94 → 2.02 s on home, 1.53 → 1.20 s on Scaler and 1.02 → 0.90 s on admission, with CLS zero. Single samples are variable and do not establish a causal speed improvement. No field p75 or INP data. Monitor LCP ≤2.5 s, INP ≤200 ms and CLS ≤0.1 by device in CrUX and GSC.

- [x] TypeScript and ESLint passed. Production-mode and preview builds each passed four unit suites. JSON-LD parsed locally with graph references and article source checks. External rich result validation still needs a public release.
- [x] Chrome checked 19 routes at 320, 375, 390, 768, 1024 and 1440 px plus 200% CSS zoom at 768. Desktop/mobile axe WCAG 2.0/2.1 A and AA scans reported no violations in tested rules. Reviewed the two homepage captures. No manual screen reader certification.
- [x] Tested navigation, touch, filters, both calculators, clipboard success and selection fallback, exact Delta link, pending SSB and local analytics queue. Provider sales and GA4 reporting were not tested. Validate events in DebugView after release.
- [x] Hosted preview verified both discounts, all 18 page responses and canonical/noindex settings, JSON-LD parsing, unknown 404, redirect paths and immutable asset headers. See local qa/preview-crawl.log and qa/browser-seo.log. Lighthouse JSON, screenshots and local baseline logs are intentionally outside Git.
- [ ] After approval, deploy the reviewed SHA to the existing lifebeyondjee project with production settings. Do not promote preview artifacts containing noindex. Keep current DNS. Verify HTTPS, www and Vercel alias redirects, both sponsored destinations, actual 404s, metadata, sitemap and GA4. If a regression occurs restore production 504f223. Handle the old project separately.
- [ ] Follow the [measurement and distribution plan](SEARCH-PLAN.md) for GSC, Bing, field performance, non-spam outreach and answer-engine checks. Review display eligibility and pricing again before each intake.
