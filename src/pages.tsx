import {
  JourneyLinks,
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
  GraduationCap,
  Layers,
  BriefcaseBusiness,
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
  MentorshipSection,
  mentor,
} from "./mentorship";
import { ResourceHub, resourceHubPath } from "./resources";
import type { ReactNode } from "react";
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
  offer?: Offer;
};
const icons = [GraduationCap, Layers, BriefcaseBusiness],
  bookIcons = [BookOpen, NotebookPen, ListChecks, School, MessagesSquare];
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
function Home() {
  return (
    <>
      <section className="hero">
        <div>
          <h1>
            Explore your options <span>beyond JEE.</span>
          </h1>
          <p>
            Student-led admission guides, exam prep resources and referral codes
            for your next step after Class 12.
          </p>
          <div className="actions">
            <a className="button" href="#referrals">
              Explore referral codes <ArrowRight />
            </a>
            <a className="button outline" href="/guides">
              Read guides
            </a>
          </div>
        </div>
        <img
          src="/study.webp"
          srcSet="/study-small.webp 540w, /study.webp 1080w"
          sizes="(max-width: 740px) 90vw, 538px"
          width="1080"
          height="720"
          fetchPriority="high"
          alt="Study plan with a checklist to explore options, check fees and apply"
        />
      </section>
      <JourneyLinks />
      <section id="referrals">
        <h2>Referral codes</h2>
        <div className="grid">
          {offers.map((o, i) => {
            const Icon = icons[i];
            return (
              <div className={"referral-card " + o.accent} key={o.id}>
                <a className="card" href={"/" + o.slug}>
                  <span className="icon">
                    <Icon />
                  </span>
                  <span>
                    <strong>{o.title}</strong>
                    <small>{o.summary}</small>
                  </span>
                  <ArrowRight />
                </a>
                {showsCode(state(o)) ? (
                  <div>
                    <p className="benefit">{benefit(o)}</p>
                    <CopyCode o={o} />
                  </div>
                ) : (
                  <div className="pending-code">
                    {o === ssb ? "Code pending" : "Code unavailable"}
                  </div>
                )}
              </div>
            );
          })}
        </div>
        <small className="referral-terms">
          We may earn a <a href="/referral-disclosure">referral commission</a>.
          Scaler’s discount applies to eligible learner referrals. Confirm the
          final price with each provider before paying.
        </small>
      </section>
      <section>
        <div className="row">
          <h2>Latest guides</h2>
          <a href="/guides">
            All guides <ArrowRight />
          </a>
        </div>
        <Guides home />
        <p>
          <a href={resourceHubPath}>
            Explore free NSET preparation resources <ArrowRight />
          </a>
        </p>
      </section>
      <AdmissionTimeline />
      <OfficialHelp />
      <MentorshipSection home />
      <Share />
      <section className="note">
        <h2>From a student at SST</h2>
        <p>
          LifeBeyondJEE began with questions about applying to Scaler School of
          Technology. Our student notes cover the things a form can’t tell you,
          like what daily life on campus feels like.
        </p>
        <a href="/about">
          About LifeBeyondJEE <ArrowRight />
        </a>
      </section>
    </>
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
          {o.title} referral code{o === sst ? " 2027" : ""}
        </h1>
        <div className="note">
          <strong>{o.provider}</strong>
          {published ? (
            <>
              <p>Use {o.title} referral code <strong>{o.code}</strong> when the provider accepts referrals for your application or chosen course. {prep ? "Open the referral link and check the ₹500 discount on eligible courses in the order summary." : "Scaler's official learner referral policy offers eligible applicants ₹500 off the ₹1,000 NSET application fee (50%)."}</p>
              <CopyCode o={o} />
              <p>
                <strong>{benefit(o)}</strong>
                {o === sst
                  ? " for eligible Scaler learner referrals."
                  : " on Elevate, Achiever and Elite."}
              </p>
              <p>
                {prep
                  ? "Check that the reduction appears in your order summary."
                  : "Use the code only if Scaler offers a learner referral field."}
              </p>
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
          <small>Updated {date}</small>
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
          We may earn a referral commission. The provider decides eligibility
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
            <h2>Compare Delta course fees</h2>
            <p>
              <a href={delta.officialInfoUrl}>Delta Education</a> lists these
              course fees, rechecked on 20 December 2026. The example totals use the{" "}
              {money(o.discount!)} reduction in the referral programme terms supplied by our founder on 20 December 2026. Public course pages establish the listed prices. Confirm your actual discount at checkout. Referral rates and eligibility can change.
            </p>
            <table>
              <thead>
                <tr>
                  <th>Course</th>
                  <th>Base fee</th>
                  <th>Example total after referral</th>
                  <th>Referrer commission</th>
                </tr>
              </thead>
              <tbody>
                {o.courses!.map((c) => (
                  <tr key={c.name}>
                    <th>{c.name}</th>
                    <td>{money(c.standardPrice)}</td>
                    <td>{money(c.discountedPrice)}</td>
                    <td>{money(c.referrerCommission)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="fine">The programme terms currently list a ₹500 discount for the referred student on each eligible course. LifeBeyondJEE may earn ₹300, ₹500 or ₹750 depending on the course purchased. Commission rates at the time of purchase determine actual earnings.</p>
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
              The public fee and learner referral policy were rechecked on 20 December 2026.
            </p>
            <h3>Speak with current SST students</h3>
            <p>Ask about student life and the admissions journey through the <a href={sstStudentDirectory}>official SST student directory</a>. Use the official admissions team for questions about your application or final fee.</p>
            <h3>January 2027 intake</h3>
            <p>The official application deadline is 9 January 2027 at 11:59 pm IST, and the NSET date is 10 January. Review the <a href={admission}>current admission requirements</a> before starting the application.</p>
          </>
        )}
        {!business && (
          <>
            <h2>How do I use {o.code}?</h2>
            <ol>
              <li>
                Copy the code above.{" "}
                {prep
                  ? "Open the Delta referral link and select the course you want."
                  : "Open Scaler admissions and select your SST intake."}
              </li>
              <li>
                {prep
                  ? "Check the order summary first. If the saving is missing and a code field appears, paste the code once."
                  : "The admissions link is a general link. If Scaler shows a learner referral field, paste the code before you pay."}
              </li>
              <li>
                {prep
                  ? "Compare the final amount with the matching course row above."
                  : "Check the application fee separately from tuition. A referral does not change the programme fee."}{" "}
                If the field is missing or the fee is unchanged, ask the
                provider before paying.
              </li>
            </ol>
            {!prep && (
              <p>
                Check <a href={admission}>2027 eligibility and dates</a> and the{" "}
                <a href={registration}>registration checklist</a> before
                submitting.
              </p>
            )}
          </>
        )}
        <h2>Common questions</h2>
        {prep && <details><summary>How much can I save with DEEP2894?</summary><p>The supplied Delta referral terms list ₹500 off Elevate, Achiever and Elite for eligible referred students. The referrer may earn up to ₹750 on an Elite purchase. Verify the student discount on your order summary before payment.</p></details>}
        {!business && <>
          <details>
            <summary>{prep ? "Where do I enter the Delta Education referral code?" : "Where do I enter the Scaler NSET referral code?"}</summary>
            <p>{prep ? "Open the Delta referral URL, choose your course, and check the order summary. If a referral input is offered, enter DEEP2894. Confirm the final payable amount before completing payment." : "Open the official Scaler admissions portal and follow the application steps. If a learner referral input is shown, enter DEEP6F37 and review the application fee before paying. If the field is missing, ask SST admissions for help."}</p>
          </details>
          <details>
            <summary>{prep ? "Can I prepare for NSET without paying for Delta?" : "Do I need a referral code to apply for NSET?"}</summary>
            <p>{prep ? <>Start with the <a href={resourceHubPath}>free NSET preparation resources</a>, including historical practice papers, worked questions and official study material. Consider a paid course if you need additional structured lessons or mock interview feedback.</> : <>Referral use is optional. Check the <a href={registration}>registration checklist</a> for the application steps, and use official support if you have trouble with your fee.</>}</p>
          </details>
        </>}
        <details>
          <summary>What if the total looks wrong?</summary>
          <p>
            Check the programme, intake and fee breakdown. If a referral field
            appears, check the spelling and look for a revised total. Pause
            before payment and ask the provider to confirm any difference.
          </p>
        </details>
        <details>
          <summary>
            {prep
              ? "Does opening a link apply a code?"
              : "Can a referral help with selection?"}
          </summary>
          <p>
            {prep
              ? "Opening the course page alone doesn’t confirm a discount. Check the order summary before you enrol."
              : "Treat a referral as a possible fee change only. It carries no promise of admission, scholarship or placement."}
          </p>
        </details>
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
    title: "Scaler NSET & Delta Education referral codes",
    description:
      "Copy Scaler NSET and Delta Education referral codes, compare application and course fees, and check 2027 NSET eligibility with independent student guides.",
    body: <Home />,
  },
  ...offers.map((o) => ({
    path: "/" + o.slug,
    title: o.title + " referral code" + (o === sst ? " 2027" : ""),
    searchTitle:
      showsCode(state(o)) && (o === sst || o === delta)
        ? o === sst
          ? `Scaler NSET Referral Code 2027 | ${o.discount}% Off | ${o.code}`
          : `Delta Education Referral Code | ${money(o.discount!)} Off | ${o.code}`
        : undefined,
    description: showsCode(state(o))
      ? o === sst
        ? `Copy Scaler NSET referral code ${o.code} for ${o.discount}% off eligible 2027 application fees. See where to enter it and confirm your total before paying.`
        : `Use Delta Education referral code ${o.code} for ₹500 off eligible Elevate, Achiever or Elite courses. Compare NSET prep course prices and features.`
      : "Check " +
        o.summary +
        " referral status and official programme information.",
    offer: o,
    ...(o !== ssb ? {modified:"2026-12-20"} : {}),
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
    title: "NSET admission guides, exam preparation and SST student life",
    searchTitle: "NSET 2027 Admission & Preparation Guides | LifeBeyondJEE",
    description:
      "Explore NSET registration, exam preparation and student perspectives on SST.",
    body: (
      <>
        <h1>Admission guides</h1><p className="lead">Find the right next step for Scaler NSET 2027, from checking eligibility to planning preparation and comparing the real costs of college.</p><section className="note"><h2>Where to start</h2><p>If you are applying, read the <a href={admission}>admission guide</a> and <a href={registration}>registration checklist</a> before booking your test. If you are preparing, read the <a href={pattern}>syllabus and exam pattern</a> and practice with the free resources below. Parents comparing programmes can use the <a href="/tools/college-cost-calculator">college cost calculator</a> and read the <a href={review}>SST student review</a>.</p><p>Published dates and eligibility can change. Follow the official sources linked from each guide before making an application or payment.</p></section>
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
  ...articles.map(({ title, path, description, sections, sources }) => ({
    title,
    path,
    description,
    searchTitle:
      path === pattern
        ? "NSET Syllabus 2027: Exam Pattern & PDF | LifeBeyondJEE"
        : path === admission ? "Scaler NSET 2027: Registration, Eligibility & Dates" : undefined,
    article: true,
    articleSources: sources,
    body: (
      <>
        <h1>{title}</h1>
        <p className="lead">{description}</p>
        <p className="fine">By LifeBeyondJEE · Reviewed {date}</p>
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
                for topic-wise videos and practice material. Need help choosing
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
    path: resourceHubPath,
    title: "NSET 2027 preparation resources",
    searchTitle: "Free NSET 2027 Preparation Resources | LifeBeyondJEE",
    description:
      "Free NSET 2027 resources by topic: mathematics, logical reasoning, practice questions, official preparation PDF, exam strategy and interview videos.",
    resourceCollection: true,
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
    body: (
      <>
        <h1>Student tools</h1><section className="note"><h2>Choose the calculator for your decision</h2><p>Use marks percentage to convert exam marks into a percentage, or fee savings to check the amount payable after a discount. If you are comparing colleges, start with total tuition and living costs, then use the ROI calculator to compare different study durations and take-home earnings assumptions.</p><p>All calculations run locally in your browser. College cost and ROI estimates are planning examples. Confirm actual fees, scholarship eligibility and programme details with the institution.</p></section>
        <p className="lead">Check your marks or plan an application budget.</p>
        {[
          ...tools,
          {
            path: "/tools/college-cost-calculator",
            title: "College cost calculator",
            description: "Estimate total study and living costs.",
            Icon: Calculator,
          },
          {
            path: "/tools/college-roi-calculator",
            title: "College ROI calculator",
            description: "Compare education pathways with your assumptions.",
            Icon: IndianRupee,
          },
        ].map(({ path, title, description, Icon }) => (
          <a key={path} className="card tool" href={path}>
            <span className="icon">
              <Icon />
            </span>
            <span>
              <strong>{title}</strong>
              <small>{description}</small>
            </span>
            <ArrowRight />
          </a>
        ))}
      </>
    ),
  },
  ...tools.map(({ path, title, description }, i) => ({
    path,
    title,
    description,
    body: (
      <>
        <h1>{title}</h1>
        <p className="lead">{description}</p>
        <Tool fee={!!i} />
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
        We don’t represent Scaler or Delta. A qualifying referral may earn us a
        commission. Our <a href="/editorial-policy">editorial policy</a>{" "}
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
        Based on Delta referral programme terms supplied by our founder on 20 December 2026, eligible course purchases provide ₹500 off for the student. LifeBeyondJEE may receive ₹300 for Elevate, ₹500 for Achiever or ₹750 for Elite. Rates can change.
      </p>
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
    "2026-12-20",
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
