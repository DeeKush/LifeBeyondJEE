import {
  AdmissionTimeline,
  Eligibility,
  OfficialHelp,
  Checklist,
  CollegeTool,
  MentorFinder,
  Share,
  DeltaFinder,
} from "./interactive";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  NotebookPen,
  ListChecks,
  MessagesSquare,
  School,
  Calculator,
  IndianRupee,
  Copy,
  ExternalLink,
} from "lucide-react";
import {
  offers,
  sst,
  ssb,
  delta,
  state,
  showsCode,
  money,
  asOf,
  admission,
  pattern,
  registration,
  review,
  faq,
  sstStudentDirectory,
  type Offer,
} from "./model";
import { articles } from "./articles";
import {
  ContextualMentorshipCTA,
  MentorProfile,
  MentorshipPage,
  mentor,
} from "./mentorship";
import { ResourceHub, resourceHubPath } from "./resources";
import { JEEResources, JEEResourcePromo, jeeResourcePath } from "./jee-resources";
import type { ReactNode } from "react";
import { ContentHome, ToolsHub, PercentagePlus, v2Pages } from "./content-v2";
export type Page = {
  path: string;
  title: string;
  searchTitle?: string;
  description: string;
  body: ReactNode;
  modified?: string;
  hidden?: boolean;
  article?: boolean;
  articleSources?: readonly { label: string; url: string }[];
  resourceCollection?: boolean;
  toolPending?: boolean;
  offer?: Offer;
};
const bookIcons = [BookOpen, NotebookPen, ListChecks, School, MessagesSquare];
export const date = (
  <time dateTime={asOf}>
    {new Date(asOf).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    })}
  </time>
);
function benefit(o: Offer) {
  if (!showsCode(state(o))) return "";
  if (o.id === "sst-nset")
    return o.discount + "% off the Scaler NSET application fee";
  if (o.id === "delta")
    return money(o.discount!) + " off eligible Delta courses";
  return "";
}
function Guides({ home = false }) {
  return (
    <div className="grid two" id="library">
      {articles
        .slice(0, home ? 2 : undefined)
        .map(({ path, title, category }, i) => {
          const Icon = bookIcons[i];
          return (
            <a
              key={path}
              data-category={category}
              href={path}
              className="card guide"
            >
              <span className="icon">
                <Icon />
              </span>
              <span>
                <strong>{title}</strong>
                <small>
                  {category} · {date}
                </small>
              </span>
              <ArrowRight />
            </a>
          );
        })}
    </div>
  );
}
function CopyCode({ o, placement }: { o: Offer; placement?: string }) {
  const status = state(o);
  if (!showsCode(status)) return null;
  return (
    <div
      data-copy-offer={o.id}
      data-status={status}
      data-copy-placement={placement}
    >
      <div className="actions code-actions">
        <code tabIndex={0}>{o.code}</code>
        <button type="button" aria-label={"Copy code for " + o.title}>
          <Copy /> <span>Copy code</span>
        </button>
      </div>
      <div role="status" className="copy-feedback" />
    </div>
  );
}
const deltaVerified = "2026-12-22";

function DeltaVerification() {
  return (
    <section aria-labelledby="delta-verification">
      <h2 id="delta-verification">Referral verification</h2>
      <p>
        LifeBeyondJEE’s founder captured these screenshots from their Delta Education
        referral dashboard on 22 December 2026. They show the founder’s individual
        offer and do not constitute independent certification by Delta.
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))", gap: 16 }}>
        <figure style={{ margin: 0 }}>
          <img src="/delta-code.webp" width={548} height={190} loading="lazy"
            alt={`Delta dashboard showing referral code ${delta.code} and its matching referral link`} />
          <figcaption className="fine">
            Founder’s referral link for {delta.code}{" "}
            <a href={delta.referralUrl!} rel="sponsored noopener" style={{ overflowWrap: "anywhere" }}>{delta.referralUrl}</a>
          </figcaption>
        </figure>
        <figure style={{ margin: 0 }}>
          <img src="/delta-discounts.webp" width={610} height={174} loading="lazy"
            alt="Delta’s course table lists ₹500 off each of Elevate, Achiever and Elite for referred students" />
          <figcaption className="fine">
            Eligible students save {money(delta.discount!)} on any one of the three courses.
          </figcaption>
        </figure>
      </div>
      <p className="fine">
        Delta’s <a href="https://www.thedelta.co.in/refer">official referral programme</a>{" "}
        explains how individual codes and links work. Delta determines eligibility at checkout.
      </p>
    </section>
  );
}

function OfferPage({ o }: { o: Offer }) {
  const status = state(o),
    published = showsCode(status),
    business = o === ssb,
    prep = o === delta;
  return (
    <div className={"split " + o.accent}>
      <article>
        <h1>
          {o === sst ? "NSET referral code 2027 (Scaler)" : `${o.title} referral code`}
        </h1>
        <div className="note">
          <strong>{o.provider}</strong>
          {published ? (
            <>
              {prep ? (
                <p>
                  Use Delta Education referral code <strong>{o.code}</strong> for{" "}
                  <strong>{money(o.discount!)} off</strong> eligible Elevate, Achiever
                  and Elite courses. Confirm the discount in your order summary before paying.
                </p>
              ) : <p>LifeBeyondJEE’s Scaler NSET referral code for 2027 is <strong>{o.code}</strong>. Scaler’s <a href={sst.officialFaqUrl}>official application fee policy</a> offers eligible learner referrals 50% off the ₹1,000 fee (₹500 savings). Enter the code if the referral field is available and confirm the payable amount before paying. This is an individual learner referral, not an official universal coupon.</p>}
              {o === sst && <div className="discount-paper"><s>{money(o.standardFee!)}</s><span>{o.discount}% eligible referral reduction</span><strong>{money(o.illustrativePayable!)}</strong><small>Example payable amount. Confirm at checkout.</small></div>}
              <CopyCode o={o} />
              {!prep && <>
                <p className="fine">Code supplied by the referrer. The fee policy is confirmed; acceptance of this individual code at checkout has not been independently verified.</p>
              </>}
              {status === "active" && (
                <ol>
                  {o.steps.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ol>
              )}
            </>
          ) : (
            <p>
              {business
                ? "No undergraduate referral code has been confirmed."
                : status === "pending"
                  ? "Referral verification is pending. " +
                    (prep
                      ? "We haven’t confirmed the final price at checkout."
                      : "We haven’t confirmed a direct referral link for this intake.")
                  : "This offer is " + status + "."}
            </p>
          )}
          <small>{prep && published ? <>Last verified <time dateTime={deltaVerified}>22 December 2026</time></> : o === sst && published ? <>Fee policy checked <time dateTime="2027-01-02">2 January 2027</time></> : <>Updated {date}</>}</small>
        </div>
        <a
          className="button"
          data-offer-apply
          href={published && o.referralUrl ? o.referralUrl : o.officialInfoUrl}
          rel={published ? "sponsored noopener" : undefined}
        >
          {published
            ? prep
              ? "Open Delta referral link"
              : "Apply on Scaler"
            : business
              ? "Open Scaler UG dashboard"
              : prep
                ? "View Delta courses"
                : "Visit Scaler admissions"}{" "}
          <ArrowUpRight />
        </a>
        <p className="fine">
          {o === sst && <>Prepared by <a href="/about">Deepak Kushwaha</a>, SST student and Scaler Community Intern. LifeBeyondJEE is a separately run personal project, not an official Scaler admissions site.{" "}</>}We may earn a referral commission. The provider decides eligibility
          and final price.{" "}
          <a href="/referral-disclosure">Referral disclosure</a>
        </p>
        {business ? (
          <>
            <h2>Checking an undergraduate application</h2>
            <p>
              We have not confirmed the undergraduate test name, syllabus or
              referral terms. NSET information here covers Scaler School of
              Technology. Don’t use a postgraduate business programme’s fees or
              test rules for an undergraduate application.
            </p>
          </>
        ) : prep ? (
          <>
            {published && <DeltaVerification />}
            <h2>Compare Delta course fees</h2>
            <p>
              These <a href={delta.officialInfoUrl}>Delta Education</a> prices match the
              dashboard on 22 December 2026. Each example subtracts {money(o.discount!)} from
              the listed fee. Prices and eligibility can change.
            </p>
            <table>
              <thead>
                <tr>
                  <th>Course</th>
                  <th>Base fee</th>
                  <th>Example total after referral</th>
                </tr>
              </thead>
              <tbody>
                {o.courses!.map((c) => (
                  <tr key={c.name}>
                    <th>{c.name}</th>
                    <td>{money(c.standardPrice)}</td>
                    <td>{money(c.discountedPrice)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="fine">The owner-supplied programme terms list ₹500 off eligible courses. LifeBeyondJEE may earn a referral commission. Confirm the discount and terms at checkout.</p>
            <h2>Which Delta course fits your preparation?</h2>
            <p>
              Delta describes Elevate as interview practice, Achiever as mock
              tests plus interview preparation, and Elite as broader teaching
              with practice and doubt sessions. Choose based on what you still
              need to learn.
            </p>
            <p>
              For example, if you finish a timed paper comfortably but struggle
              to explain solutions aloud, start with a practice interview. If
              you lose time reading data tables, try the{" "}
              <a href={pattern}>free NSET practice questions</a> before buying a
              full course.
            </p>
            <p>Preparing for NSET 2027? Our <a href={resourceHubPath}>free NSET preparation resources and study planner</a> cover mathematics, logical reasoning, practice papers and interviews. Browse the official material first and check the <a href={pattern}>2027 syllabus and exam pattern</a> before choosing a paid course.</p>
            <p>Learn about <a href={resourceHubPath + "#delta-support"}>Delta Education's five co-founders, SST student mentors and course options</a> in our preparation resource hub, with information sourced from the provider.</p>
            <h2>Delta referral code questions</h2>
            <details><summary>How much can I save with {o.code}?</summary><p>Eligible students save {money(o.discount!)} on Elevate, Achiever or Elite. For example, Elevate drops from {money(o.courses![0].standardPrice)} to {money(o.courses![0].discountedPrice)}.</p></details>
            <details id="delta-code"><summary>Is DEEP2894 an official universal Delta discount code?</summary><p>It is the individual code supplied by LifeBeyondJEE's founder through Delta's referral programme. The programme issues individual codes to students and invited referrers. There is no evidence that DEEP2894 is a universal public code.</p></details>
            <details id="delta-code-checkout"><summary>Where do I enter the Delta Education referral code?</summary><p>Use the <a href={o.referralUrl!} rel="sponsored noopener">Delta referral link</a> or enter {o.code} in the referral field if one appears during checkout. Opening the link alone does not confirm the discount. Check the final amount before paying.</p></details>
            <details id="delta-code-not-working"><summary>What if the ₹500 Delta discount does not appear?</summary><p>Check whether the correct code is displayed, whether the course is eligible and whether its current price includes an existing offer. If the expected discount is missing, contact Delta through its official website before paying. LifeBeyondJEE cannot apply or guarantee a discount.</p></details>
            <details><summary>Can I prepare for NSET without paying for Delta?</summary><p>Start with the <a href={resourceHubPath}>free NSET preparation resources</a>, including historical practice papers, worked questions and official study material. Consider a paid course if you need additional structured lessons or mock interview feedback.</p></details>
            <details id="delta-nset-fee"><summary>Does the Delta code reduce the Scaler NSET application fee?</summary><p>DEEP2894 is for eligible Delta preparation courses. Scaler's application fee is a separate payment. Students who are ready to apply can check the <a href={"/" + sst.slug}>Scaler NSET referral code and application fee</a>.</p></details>
            <h2>My NSET preparation experience</h2>
            <p className="fine">Deepak Kushwaha, current SST student and LifeBeyondJEE founder</p>
            <blockquote>Most of my preparation was for JEE, so for NSET I mainly solved previous-year questions and practised with the resources Scaler provided. I was particularly curious about how the AI interview and the human interview would work. I did not take a paid preparation course because I was unaware of those options at the time. If I had known about a programme such as Delta with one-to-one mentoring, I would have considered it for interview preparation.</blockquote>
            <p>This is my personal preparation experience. I did not enrol in Delta, so I cannot evaluate its teaching or outcomes from first-hand use. Start with our <a href={resourceHubPath + "#interview-practice"}>free AI and human interview practice checklist</a> and compare current course features independently.</p>
            <h2>Is paid preparation worth it?</h2>
            <p>
              Try one timed mock and list the questions you couldn’t finish. If
              you can correct them with the official solutions, keep practising
              independently. If the same gaps recur, ask Delta for a sample
              lesson and check which tier covers your weak topics, support hours
              and access period.
            </p>
          </>
        ) : (
          <>
            <h2>What does NSET cost?</h2>
            <p>
              <a href={sst.officialFaqUrl}>Scaler’s fee FAQ</a> lists{" "}
              {money(o.standardFee!)} and describes a {o.discount}% reduction
              for eligible Scaler learner referrals. That would leave{" "}
              {money(o.illustrativePayable!)} to pay. This example does not
              confirm that a particular code will work.
              The public fee and learner referral policy were rechecked on 2 January 2027.
            </p>
            <h3>Speak with current SST students</h3>
            <p>Ask about student life and the admissions journey through the <a href={sstStudentDirectory}>official SST student directory</a>. Use the official admissions team for questions about your application or final fee.</p>
            <h3>January 2027 intake</h3>
            <p>The official application deadline is 9 January 2027 at 11:59 pm IST, and the NSET date is 10 January. Review the <a href={admission}>current admission requirements</a> before starting the application.</p>
            <h3 id="referral-eligibility">Who is eligible for the NSET application discount?</h3>
            <p>Scaler's FAQ describes the 50% application fee reduction for eligible learner referrals. The January SST intake separately requires birth on or after 1 July 2007 and at least 60% in Class XII Mathematics. Use <a href={sst.officialInfoUrl}>official Scaler admissions</a> to confirm both applicant eligibility and the final fee before payment. Read the <a href={registration}>NSET registration and troubleshooting guide</a> for help with the application.</p>
          </>
        )}
        {!prep && (
          <>
            {!business && (
              <>
                <h2>How to apply the NSET referral code</h2>
                <ol>
                  <li>Copy the code above. Open Scaler admissions and select your SST intake.</li>
                  <li>The admissions link is a general link. If Scaler shows a learner referral field, paste the code before you pay.</li>
                  <li>Check the application fee separately from tuition. A referral does not change the programme fee. If the field is missing or the fee is unchanged, ask the provider before paying.</li>
                </ol>
                <p>
                  Check <a href={admission}>2027 eligibility and dates</a> and the{" "}
                  <a href={registration}>registration checklist</a> before submitting.
                </p>
              </>
            )}
            <h2>Common questions</h2>
            {!business && <>
              <details>
                <summary>Where do I enter the Scaler NSET referral code?</summary>
                <p>Open the official Scaler admissions portal and follow the application steps. If a learner referral input is shown, enter DEEP6F37 and review the application fee before paying. If the field is missing, ask SST admissions for help.</p>
              </details>
              <details>
                <summary>Does the NSET referral code work for the January 2027 intake?</summary>
                <p>The official January intake lists ₹1,000 as the standard application fee. Scaler describes a 50% reduction for eligible learner referrals. Individual code acceptance depends on the application portal; confirm the ₹500 payable total before proceeding if a discount is offered.</p>
              </details>
              <details>
                <summary>Do I need a referral code to apply for NSET?</summary>
                <p>Referral use is optional. Check the <a href={registration}>registration checklist</a> for the application steps, and use official support if you have trouble with your fee.</p>
              </details>
            </>}
            <details>
              <summary>What if the total looks wrong?</summary>
              <p>Check the programme, intake and fee breakdown. If a referral field appears, check the spelling and look for a revised total. Pause before payment and ask the provider to confirm any difference.</p>
            </details>
            <details>
              <summary>Can a referral help with selection?</summary>
              <p>Treat a referral as a possible fee change only. It carries no promise of admission, scholarship or placement.</p>
            </details>
          </>
        )}
        {business ? (
          <p>
            For general college questions, explore{" "}
            <a href="/mentorship">student mentorship</a>.
          </p>
        ) : (
          <ContextualMentorshipCTA placement={o.slug} />
        )}
      </article>
      <aside>
        <h2>Before you pay</h2>
        <ol>
          <li>
            Confirm your{" "}
            {prep ? "course and access dates" : "programme and intake"} on the
            provider’s site.
          </li>
          <li>Check the fee and refund terms.</li>
          <li>Save the final receipt and application details privately.</li>
        </ol>
        <a href="/tools/fee-savings-calculator">
          Calculate fee savings <ArrowRight />
        </a>
        {!business && (
          <>
            <a href={prep ? pattern : admission}>
              {prep ? "NSET syllabus and practice" : "NSET admission guide"}{" "}
              <ArrowRight />
            </a>
            <a href={resourceHubPath}>
              Free NSET preparation resources <ArrowRight />
            </a>
          </>
        )}
        <a href="/contact">Report a correction</a>
      </aside>
    </div>
  );
}
const tools = [
  {
    path: "/tools/percentage-calculator",
    title: "Marks percentage calculator",
    description: "Calculate marks percentage from obtained and total marks, with a free private calculator and worked examples for students.",
    Icon: Calculator,
  },
  {
    path: "/tools/fee-savings-calculator",
    title: "Fee savings calculator",
    description:
      "Calculate fee savings and the final payable amount in INR using a fixed or percentage discount. Includes Scaler NSET and Delta examples.",
    Icon: IndianRupee,
  },
];
function Tool({ fee }: { fee: boolean }) {
  return (
    <div className="split">
      <form id="calculator" data-fee={fee} noValidate>
        {fee && (
          <label>
            Discount type
            <select id="type">
              <option value="percent">Percentage (%)</option>
              <option value="fixed">Fixed amount (₹)</option>
            </select>
          </label>
        )}
        <label>
          {fee ? "Original fee (₹)" : "Marks obtained"}
          <input
            type="number"
            required
            min="0"
            step="any"
            inputMode="decimal"
            id="a"
          />
        </label>
        <label>
          <span id="second">{fee ? "Discount (%)" : "Total marks"}</span>
          <input
            type="number"
            required
            min="0"
            step="any"
            inputMode="decimal"
            id="b"
          />
        </label>
        <div className="actions">
          <button>Calculate {fee ? "savings" : "percentage"}</button>
          <button className="outline" type="reset">
            Reset
          </button>
        </div>
        <output aria-live="polite" />
        {fee && (
          <div className="actions">
            <button type="button" data-fee-preset="scaler">
              Scaler example
            </button>
            <button type="button" data-fee-preset="delta">
              Delta example
            </button>
            <button type="button" data-fee-copy>
              Copy result
            </button>
            <span role="status" data-fee-status />
          </div>
        )}
        <small>Calculated on your device. Inputs aren’t saved or sent.</small>
      </form>
      <aside>
        <h2>How it works</h2>
        <p>
          {fee
            ? "Multiply the fee by the rate divided by 100, or subtract a fixed discount directly."
            : "Divide the marks obtained by the total and multiply by 100. Results are rounded to two decimal places."}
        </p>
        <h3>Example</h3>
        <p>
          {fee
            ? "50% of ₹1,000 saves ₹500. You pay ₹500. Check taxes and eligibility with the provider."
            : "480 ÷ 600 × 100 = 80%. A percentile would compare your performance with other students."}
        </p>
        <h3>{fee ? "What to check before payment" : "Using percentage for eligibility"}</h3>
        <p>{fee ? "Use the provider’s original fee and select the type of discount shown at checkout. Do not combine a fixed amount and percentage unless the provider explicitly allows both. The calculated payable amount excludes unlisted taxes or charges." : "Enter obtained marks and the maximum marks for the same set of subjects. For a combined percentage with different subject maximums, add the obtained marks and maximum marks first, then calculate. Follow the institution’s definition of eligible subjects."}</p>
        {!fee && <p>For NSET-specific requirements, see the <a href={admission}>Scaler NSET admission and eligibility guide</a>.</p>}
        {fee && (
          <p>
            Check the <a href={"/" + sst.slug}>Scaler NSET application fee</a>{" "}
            or compare{" "}
            <a href={"/" + delta.slug}>Delta Education course fees</a> before
            entering a discount.
          </p>
        )}
      </aside>
    </div>
  );
}
const simple = (
  path: string,
  title: string,
  description: string,
  body: ReactNode,
  modified?: string,
): Page => ({
  path,
  title,
  description,
  modified,
  body: (
    <article className="reading">
      <h1>{title}</h1>
      <p className="lead">{description}</p>
      {body}
    </article>
  ),
});
export const pages: Page[] = [
  {
    path: "/",
    title: "LifeBeyondJEE | Explore colleges, exams and student tools",
    searchTitle: "LifeBeyondJEE | Colleges, Exams & Student Tools",
    description:
      "Explore engineering colleges, JEE Main 2027 and NSET preparation, free student tools, admission guides and independent student experiences.",
    modified: "2027-01-02",
    body: <ContentHome />,
  },
  ...offers.map((o) => ({
    path: "/" + o.slug,
    title: o.title + " referral code" + (o === sst ? " 2027" : ""),
    searchTitle:
      showsCode(state(o)) && (o === sst || o === delta)
        ? o === sst
          ? `NSET Referral Code 2027: ${o.code} | Scaler 50% Off`
          : `Delta Education Referral Code | ${money(o.discount!)} Off | ${o.code}`
        : undefined,
    description: showsCode(state(o))
      ? o === sst
        ? `NSET referral code ${o.code} for Scaler 2027. Eligible learner referrals save ₹500 on the ₹1,000 application fee. How to apply and check the discount.`
        : `Use Delta Education referral code ${o.code} for ₹500 off eligible Elevate, Achiever or Elite courses. Compare NSET prep course prices and features.`
      : "Check " +
        o.summary +
        " referral status and official programme information.",
    offer: o,
    ...(o !== ssb ? {modified:o === sst ? "2027-01-02" : deltaVerified} : {}),
    hidden: o === ssb,
    body: (
      <>
        <OfferPage o={o} />
        {o === sst && (
          <>
            <AdmissionTimeline />
            <Eligibility />
            <OfficialHelp />
            <Share />
          </>
        )}
        {o === delta && (
          <>
            <DeltaFinder />
            <Share />
          </>
        )}
      </>
    ),
  })),
  {
    path: "/guides",
    title: "JEE and NSET preparation resources and admission guides",
    searchTitle: "Free JEE & NSET 2027 Preparation Resources | LifeBeyondJEE",
    description:
      "Explore NSET registration, exam preparation and student perspectives on SST.",
    body: (
      <>
        <h1>Preparation resources and admission guides</h1><JEEResourcePromo /><p className="lead">Find the right next step for Scaler NSET 2027, from checking eligibility to planning preparation and comparing the real costs of college.</p><section className="note"><h2>Where to start</h2><p>If you are applying, read the <a href={admission}>admission guide</a> and <a href={registration}>registration checklist</a> before booking your test. If you are preparing, read the <a href={pattern}>syllabus and exam pattern</a> and practice with the free resources below. Parents comparing programmes can use the <a href="/tools/college-cost-calculator">college cost calculator</a> and read the <a href={review}>SST student review</a>.</p><p>Published dates and eligibility can change. Follow the official sources linked from each guide before making an application or payment.</p></section>
        <div className="note">
          <h2>Free NSET preparation resources</h2>
          <p>
            Find verified videos, worked examples, the official PDF and
            interview resources by topic.
          </p>
          <a href={resourceHubPath}>
            Open the NSET resource hub <ArrowRight />
          </a>
        </div>
        <div className="actions filters">
          <input
            type="search"
            aria-label="Search guides"
            placeholder="Search guides"
          />
          <select aria-label="Filter guides">
            <option>All topics</option>
            {[...new Set(articles.map((a) => a.category))].map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
        <Guides />
        <p role="status" id="empty" hidden>
          No matches. Clear your search or try another topic.
        </p>
      </>
    ),
  },
  ...articles.map(({ title, path, description, sections, sources, modified }) => ({
    title,
    path,
    description,
    modified,
    searchTitle:
      path === pattern
        ? "NSET Syllabus 2027: Exam Pattern & PDF | LifeBeyondJEE"
        : path === admission ? "Scaler NSET 2027: Eligibility, Dates & Admission" : path === registration ? "Scaler NSET Registration 2027: How to Apply" : undefined,
    article: true,
    articleSources: sources,
    body: (
      <>
        <h1>{title}</h1>
        <p className="lead">{description}</p>
        <p className="fine">By LifeBeyondJEE · Reviewed {modified ? <time dateTime={modified}>{new Date(modified).toLocaleDateString("en-GB", {day: "numeric", month: "short", year: "numeric", timeZone: "UTC"})}</time> : date}</p>
        <div className="split article">
          <article>
            {sections.map(([heading, content], i) => (
              <section key={heading} id={"part-" + i}>
                <h2>{heading}</h2>
                {content}
              </section>
            ))}
            {path === pattern && (
              <p>
                Browse the{" "}
                <a href={resourceHubPath}>free NSET preparation resource hub</a>{" "}
                for topic-wise videos and practice material. Applying for the exam? Check the <a href={"/" + sst.slug}>NSET referral code and application fee discount</a> before paying. Need help choosing
                between mock tests and lessons? Compare{" "}
                <a href={"/" + delta.slug}>
                  Delta Education referral code and course fees
                </a>
                .
              </p>
            )}
            {path === admission && (
              <p>
                For a student perspective, read the{" "}
                <a href={review}>first-year SST review</a> and the{" "}
                <a href={faq}>NSET FAQ</a>.
              </p>
            )}
            {(path === registration || path === faq) && (
              <p>
                Find <a href={resourceHubPath}>free NSET study resources</a> for
                mathematics, reasoning and interview preparation.
              </p>
            )}
            {path === admission && (
              <>
                <AdmissionTimeline />
                <Eligibility />
              </>
            )}
            {path === registration && <><p>Before committing to a college, estimate tuition, accommodation and other expenses with the <a href="/tools/college-cost-calculator">college cost calculator</a>.</p><Checklist /></>}
            {[admission, review].includes(path) && (
              <p>
                Compare your estimated{" "}
                <a href="/tools/college-cost-calculator">college costs</a> and{" "}
                <a href="/tools/college-roi-calculator">education pathways</a>{" "}
                using your own assumptions.
              </p>
            )}
            {[admission, registration, faq].includes(path) && <OfficialHelp />}
            <Share />
            <ContextualMentorshipCTA
              placement={path.slice(1)}
              insights={path === review}
            />
            {path === review && (
              <p className="fine">
                Student perspective from the LifeBeyondJEE team.{" "}
                <a href="/about#deepak-kushwaha">
                  Meet founder Deepak Kushwaha
                </a>
                .
              </p>
            )}
            <h2>Official sources</h2>
            <div className="sources">
              {sources.map(({ label, url }) => (
                <a key={url} href={url}>
                  {label} <ExternalLink />
                </a>
              ))}
            </div>
            <p>
              <a href="/contact">Suggest a correction</a>
            </p>
          </article>
          <aside>
            <details open className="guide-toc">
              <summary>On this page</summary>
              {sections.map(([heading], i) => (
                <a key={heading} href={"#part-" + i}>
                  {heading}
                </a>
              ))}
            </details>
            <h2>Related reading</h2>
            <a href={path === admission ? registration : admission}>
              {path === admission
                ? "Registration checklist"
                : "Admission guide"}
            </a>
            <a href={"/" + sst.slug}>NSET referral details</a>
          </aside>
        </div>
      </>
    ),
  })),
  {
    path: jeeResourcePath,
    title: "Free JEE Main 2027 preparation resources",
    searchTitle: "Free JEE Main 2027 PDFs: 30-Day Roadmap, Planner & Error Book",
    description: "Preview and download three free JEE Main 2027 PDFs: 30-day roadmap, printable revision planner and mock analysis error book. No sign-up.",
    modified: "2026-12-28",
    body: <JEEResources />,
  },
  {
    path: resourceHubPath,
    title: "NSET 2027 preparation resources and exam guide",
    searchTitle: "Free NSET 2027 Preparation Resources, Pattern & Videos",
    description:
      "NSET 2027 exam pattern, 25 questions, marking scheme, official admissions video, free maths and reasoning practice, syllabus PDF and interviews.",
    resourceCollection: true,
    modified: "2026-12-28",
    body: (
      <ResourceHub
        copyDelta={<CopyCode o={delta} placement="resource_hub" />}
      />
    ),
  },
  {
    path: "/tools",
    title: "Student tools for marks percentages and fee savings",
    searchTitle: "Free Student Calculators: Fees, Marks & College ROI",
    description: "Free private student calculators for marks percentage, application fee savings, college costs and education ROI. No account required.",
    body: <ToolsHub />,
  },
  ...tools.map(({ path, title, description }, i) => ({
    path,
    title,
    description,
    ...(i ? { modified: "2026-12-22" } : {}),
    body: (
      <>
        <h1>{title}</h1>
        <p className="lead">{description}</p>
        <Tool fee={!!i} />
        {!i && <PercentagePlus />}
        {!!i && <section className="note"><h2>How to calculate a fee discount</h2><p>For a percentage discount, multiply the original fee by the discount percentage divided by 100. For a fixed discount, subtract the stated amount from the original fee. For example, a ₹1,000 fee with a 50% reduction leaves ₹500 payable. A ₹2,999 course with a fixed ₹500 reduction leaves ₹2,499 payable.</p><p>These are illustrative calculations. Confirm eligibility and the final payment with the provider. See the <a href="/application-discounts">application discount guide</a> and use the <a href="/tools/college-cost-calculator">college cost calculator</a> when comparing tuition and living expenses.</p></section>}
      </>
    ),
  })),
  ...[false, true].map((roi) => ({
    path: roi
      ? "/tools/college-roi-calculator"
      : "/tools/college-cost-calculator",
    title: roi ? "College ROI calculator" : "College cost calculator",
    searchTitle: roi
      ? "College ROI Calculator India | Compare Study Pathways"
      : "College Cost Calculator India | Tuition, Hostel & SST Fees",
    modified: "2026-12-20",
    description: roi
      ? "Compare college costs, take-home earnings, job-search time and break-even with a free, private education ROI calculator in INR."
      : "Estimate the total cost of college in India, including tuition, hostel, mess and one-time fees. Try editable SST fee presets and scholarship assumptions.",
    body: (
      <>
        <h1>{roi ? "College ROI calculator" : "College cost calculator"}</h1>
        <p className="lead">{roi ? "Compare two education pathways using your own costs, take-home earnings and living expenses." : "Plan tuition, accommodation, scholarships and additional college expenses in Indian rupees."}</p>
        <CollegeTool roi={roi} />
        <section className="note">
          <h2>Continue planning your college decision</h2>
          <p>{roi ? <>Start with the <a href="/tools/college-cost-calculator">college cost calculator</a> to estimate the investment for each pathway.</> : <>Use your estimate in the <a href="/tools/college-roi-calculator">college ROI calculator</a> to compare education pathways and model break-even.</>}</p>
          <p>For SST-specific context, read the <a href={review}>Scaler student review</a>, <a href={admission}>2027 admissions guide</a> and <a href="/tools/fee-savings-calculator">application fee savings calculator</a>.</p>
          <a href="/tools">All student tools</a>
        </section>
      </>
    ),
  })),
  simple(
    "/about",
    "About LifeBeyondJEE",
    "Meet LifeBeyondJEE, an independent student-led platform for NSET preparation, admission guides, college cost planning and optional mentoring after Class 12.",
    <>
      <MentorProfile placement="about" />
      <h2>Why we started</h2>
      <p>
        Our first guides grew out of an SST student’s experience in Bengaluru.
        Questions about a registration fee often lead to bigger ones. How much
        time will practice take? What is the hostel commute like? What costs
        should a family plan for?
      </p>
      <p>
        Read the <a href={review}>student review</a> for that perspective, or
        start with the <a href={faq}>NSET FAQ</a>. For individual questions,
        explore <a href="/mentorship">student mentorship</a>.
      </p>
      <h2>Talk to current SST students</h2>
      <p>The <a href={sstStudentDirectory}>official SST student directory</a> helps prospective students find current students and learn about life at Scaler School of Technology.</p>
      <h2>How we stay independent</h2>
      <p>
        Founder Deepak Kushwaha is an SST student and, since December 2026, a Scaler Community Intern. LifeBeyondJEE is his separately run personal project; it is not an official Scaler or Delta admissions channel. A qualifying referral may earn us a commission. Our <a href="/editorial-policy">editorial policy</a>{" "}
        explains how we check information.
      </p>
    </>,
  ),
  {
    path: "/mentorship",
    title: "NSET & Scaler Student Mentorship 2027",
    description:
      "Book a 1:1 session with a current SST student for NSET preparation, interview guidance, college selection, fees and honest Scaler student insights.",
    body: (
      <>
        <MentorshipPage finder={<MentorFinder />} />
      </>
    ),
  },
  simple(
    "/contact",
    "Contact & corrections",
    "Found an outdated date, price or link? Include the page address, the detail that changed and a public source.",
    <>
      <h2>Suggest a correction</h2>
      <p>
        Send the affected page and a public source using the founder's portfolio
        contact form. Leave out application numbers, marks, payment details and
        private screenshots.
      </p>
      <a className="button" href={mentor.portfolio + "#contact"}>
        Contact the founder <ArrowUpRight />
      </a>
      <OfficialHelp />
      <h2>Application support</h2>
      <p>
        For a payment or account issue, contact{" "}
        <a href={sst.officialFaqUrl}>Scaler support</a> or{" "}
        <a href={delta.officialInfoUrl}>Delta Education</a> directly. We can’t
        access your application.
      </p>
    </>,
  ),
  simple(
    "/privacy",
    "Privacy",
    "Learn how LifeBeyondJEE handles private calculator inputs, local study progress, analytics, referral links and external mentorship bookings.",
    <>
      <h2>What stays on your device</h2>
      <p>
        Calculator inputs and searches stay in your browser. Copying a code uses
        your clipboard. Study checklists and saved resources use local browser storage. You can optionally remember financial calculator inputs on your device, and transferring a cost estimate uses session storage. We don’t process applications or payments.
      </p>
      <h2>Traffic measurement</h2>
      <p>
        The production site uses Google Analytics 4 to measure pages viewed,
        link clicks, code copies and calculator completions. Google may use
        cookies and device identifiers. We omit input values and query strings
        from our events and skip analytics when Do Not Track is enabled. Hosting
        logs may include IP addresses and request details.
      </p>
      <p>
        External sites handle visits under their own policies. Topmate handles
        bookings and payments. <a href="/contact">Contact us</a> without sharing
        private information.
      </p>
    </>,
  ),
  simple(
    "/referral-disclosure",
    "Referral disclosure",
    "Learn how LifeBeyondJEE referral commissions work, what students save on eligible purchases and how to check offers before paying.",
    <>
      <p>
        Copying a code or following a link doesn’t establish a completed
        referral. Providers decide who qualifies, what you pay and whether a
        benefit applies. Always check the final total before payment.
      </p>
      <p>
        Based on Delta referral programme terms supplied by our founder on 20 December 2026, eligible course purchases provide ₹500 off for the student. LifeBeyondJEE may earn a commission on qualifying purchases. Rates and eligibility can change.
      </p>
      <h2>Founder affiliation</h2>
      <p>Deepak Kushwaha is an SST student and Scaler Community Intern. This personal site may earn referral commissions; its information is not official admissions advice. Verify offers, eligibility and payment directly with Scaler or the relevant provider.</p>
      <h2>Check the amount you will pay</h2>
      <p>The student's savings and the referrer's commission are separate amounts. For Scaler NSET, a learner referral reduction applies to the eligible application fee. Tuition scholarships have separate rules. For Delta Education, check the price and the course features before purchasing. Our <a href="/tools/fee-savings-calculator">fee savings calculator</a> can help you compare the displayed amounts.</p>
      <h2>How we select resources</h2>
      <p>We publish free preparation resources alongside optional paid services. Our <a href="/editorial-policy">editorial policy</a> explains how we evaluate sources. You can use the <a href={resourceHubPath}>NSET resource hub</a> without a code, purchase or mentorship booking.</p>
      <p>
        You can go straight to{" "}
        <a href={sst.officialInfoUrl}>Scaler admissions</a> or{" "}
        <a href={delta.officialInfoUrl}>Delta Education</a>. Reading our guides
        and using our tools is free.
      </p>
    </>,
    "2027-01-02",
  ),
  simple(
    "/editorial-policy",
    "Editorial policy",
    "We use current provider documents for admission rules and label student experience separately.",
    <>
      <h2>Sources and dates</h2>
      <p>
        We check intake-specific guides before general FAQs. Review dates
        describe when we read the material. A dashboard example alone cannot
        establish a live checkout benefit.
      </p>
      <h2>Student experience and exam preparation</h2>
      <p>We distinguish personal experiences from official admission rules. Historical recordings in our <a href={resourceHubPath}>preparation resource hub</a> retain their original creator attribution and may reflect an earlier exam format. Check the <a href={pattern}>current syllabus and exam pattern</a> for the latest official guide. Original practice questions are educational examples.</p>
      <h2>Paid services and referrals</h2>
      <p>We consider free materials first. When we discuss a paid preparation course, we distinguish the course's stated features from the founder's own experience. Our <a href="/referral-disclosure">referral disclosure</a> explains the potential financial interest, and our <a href="/mentorship">mentorship page</a> identifies independent student guidance. Admissions decisions and official application support remain with the institution.</p>
      <h2>Corrections</h2>
      <p>
        <a href="/contact">Send a source and the affected page</a>. We compare
        it with the provider’s current material, correct the page and update the
        review date. We pause offers when eligibility or availability is
        unclear.
      </p>
      <a href="/referral-disclosure">How referrals support this site</a>
    </>,
    "2026-12-20",
  ),
  ...v2Pages,
  {
    ...simple(
      "/404",
      "Page not found",
      "That address doesn’t match a current page.",
      <a className="button" href="/">
        Return home
      </a>,
    ),
    hidden: true,
  },
];

