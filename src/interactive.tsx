import {
  checklist,
  helpEmail,
  milestones,
  officialAdmissions,
} from "./journey";
import { delta, money } from "./model";
import { deltaCourseLinks } from "./resources";
export function Share({ label = "Share this page" }: { label?: string }) {
  return (
    <div className="actions share-controls">
      <button type="button" data-share>
        {label}
      </button>
      <button type="button" data-share-copy>
        Copy link
      </button>
      <a href="https://wa.me/" data-whatsapp>
        WhatsApp
      </a>
      <span role="status" data-share-status />
    </div>
  );
}
export function JourneyLinks() {
  return (
    <section>
      <h2>What are you working on?</h2>
      <div className="grid two journey-links">
        {[
          ["Applying to Scaler", "/nset-registration-guide"],
          ["Preparing for NSET", "/nset-preparation-resources"],
          ["Comparing college costs", "/tools/college-cost-calculator"],
          ["Looking for personal guidance", "/mentorship"],
        ].map(([title, url]) => (
          <a className="card" key={url} href={url}>
            {title} →
          </a>
        ))}
      </div>
    </section>
  );
}
export function AdmissionTimeline() {
  return (
    <section className="note">
      <h2>January 2027 admission timeline</h2>
      <p>
        Dates are in Indian Standard Time. Confirm changes on the{" "}
        <a href={officialAdmissions}>official admissions page</a>.
      </p>
      <p role="status" data-next-milestone />
      <ol className="timeline">
        {milestones.map(([name, date], i) => (
          <li key={name} data-milestone={date}>
            <strong>{name}</strong>{" "}
            <time dateTime={date}>
              {new Date(date).toLocaleDateString("en-IN", {
                timeZone: "Asia/Kolkata",
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
              {i === 0 && " · 11:59 pm IST"}
            </time>{" "}
            <button type="button" data-calendar={i}>
              Add to calendar
            </button>
          </li>
        ))}
      </ol>
    </section>
  );
}
export function Eligibility() {
  return (
    <section className="note">
      <h2>Check NSET eligibility</h2>
      <p>
        Published criteria include at least 60% in Class XII Mathematics and a
        birth date on or after 1 July 2007. This is a private self-check.
      </p>
      <form data-eligibility>
        <label>
          Class XII Mathematics percentage (leave blank if pending)
          <input name="marks" type="number" min="0" max="100" step="any" />
        </label>
        <label>
          Were you born on or after 1 July 2007?
          <select name="age">
            <option value="unsure">Not sure</option>
            <option value="yes">Yes</option>
            <option value="no">No</option>
          </select>
        </label>
        <button type="submit">Check eligibility</button>
        <output aria-live="polite" />
      </form>
    </section>
  );
}
export function OfficialHelp() {
  return (
    <section className="note">
      <h2>Need official Scaler admissions help?</h2>
      <p>
        For application, fee or account questions, email SST admissions directly
        at <a href={"mailto:" + helpEmail}>{helpEmail}</a>.
      </p>
      <div className="actions">
        <button type="button" data-copy-text={helpEmail}>
          Copy email
        </button>
        <a className="button" href={"mailto:" + helpEmail}>
          Send email
        </a>
        <a href={officialAdmissions}>Official admissions</a>
      </div>
      <details>
        <summary>Compose a topic-specific email</summary>
        <label>
          Topic
          <select data-help-topic>
            {[
              "Application",
              "Payment",
              "Referral",
              "Eligibility",
              "Scholarship",
              "Test slot",
            ].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
        <label>
          Editable message
          <textarea
            data-help-message
            defaultValue="Hello SST Admissions, I have a question about my application. Could you please clarify? Thank you."
          />
        </label>
        <a className="button" data-help-mail href={"mailto:" + helpEmail}>
          Send email
        </a>
      </details>
      <p className="fine">Never share passwords or payment details.</p>
    </section>
  );
}
export function Checklist({ plan = false }: { plan?: boolean }) {
  const items = plan
    ? [
        "Review syllabus and try a diagnostic",
        "Study algebra and functions",
        "Practise geometry and trigonometry",
        "Work on logical reasoning",
        "Attempt timed practice",
        "Review errors and interview topics",
        "Complete a mock and revise",
      ]
    : checklist;
  return (
    <section
      className="note"
      data-checklist={plan ? "study-plan" : "registration"}
    >
      <h2>{plan ? "7-day study planner" : "Your registration checklist"}</h2>
      <p>
        Progress stays on this device. <span data-check-progress />
      </p>
      <progress max={items.length} value={0} />
      <div className="checklist-items">
        {items.map((x, i) => (
          <label key={x}>
            <input type="checkbox" data-check-index={i} />{" "}
            {plan ? "Day " + (i + 1) + ": " : ""}
            {x}
          </label>
        ))}
      </div>
      <button type="button" data-check-reset>
        Reset progress
      </button>
    </section>
  );
}
export function ResourceFilters({
  topics,
}: {
  topics: { id: string; title: string }[];
}) {
  return (
    <section className="note" data-resource-controls>
      <h2>Find your next resource</h2>
      <div className="actions">
        <input
          type="search"
          aria-label="Search resources"
          placeholder="Search resources"
          data-res-search
        />
        <select aria-label="Resource topic" data-res-topic>
          <option value="">All topics</option>
          {topics.map((t) => (
            <option value={t.id} key={t.id}>
              {t.title}
            </option>
          ))}
        </select>
        <select aria-label="Resource type" data-res-kind>
          <option value="">All types</option>
          <option value="video">Video</option><option value="recording">Historical recording</option>
          <option value="pdf">PDF</option>
          <option value="guide">Guide</option>
        </select>
        <select aria-label="Resource duration" data-res-duration>
          <option value="">Any duration</option>
          <option value="short">Under 20 min</option>
          <option value="long">20 min or more</option>
        </select>
        <label>
          <input type="checkbox" data-res-saved /> Saved only
        </label>
      </div>
      <p role="status" data-res-count />
    </section>
  );
}
export function DeltaFinder() {
  return (
    <div className="note">
      <h3>Find a preparation option</h3>
      <label>
        What do you need?
        <select data-delta-choice>
          <option value="">Free resources or unsure</option>
          <option value="0">Interview practice</option>
          <option value="1">Mocks and interviews</option>
          <option value="2">Structured lessons and mentor support</option>
        </select>
      </label>
      <p data-delta-answer>Start with free practice in this hub.</p>
      <a data-delta-link hidden href={deltaCourseLinks[0].url}>
        View provider course
      </a>
      <p className="fine">
        Features vary by course. The {money(delta.discount!)} discount is
        conditional on current checkout terms.
      </p>
    </div>
  );
}
export function MentorFinder() {
  return (
    <section className="note">
      <h2>Find a mentoring session</h2>
      <label>
        What would you like help with?
        <select data-mentor-choice>
          <option value="0">A short introductory chat</option>
          <option value="1">NSET and interviews</option>
          <option value="2">Student life at SST</option>
        </select>
      </label>
      <p data-mentor-answer>Free introductory call</p>
      <a
        data-mentor-link
        className="button"
        href="https://topmate.io/deepakkushwaha/2468340"
      >
        View session
      </a>
      <Share />
    </section>
  );
}
type Field = [string, string, number, number?, number?];
const costFields: Field[] = [
  ["years", "Programme duration (years)", 4, 1, 10],
  ["admission", "Admission fee (₹)", 0],
  ["tuition", "Annual tuition (₹)", 0],
  ["tuition2", "Year 2 tuition (optional)", 0],
  ["tuition3", "Year 3 tuition (optional)", 0],
  ["tuition4", "Year 4 tuition (optional)", 0],
  ["accommodationYears", "Years of hostel and mess", 4, 0, 10],
  ["hostel", "Annual hostel (₹)", 0],
  ["mess", "Annual mess (₹)", 0],
  ["scholarship", "Tuition scholarship (%)", 0, 0, 100],
  ["parallel", "Parallel annual fees (₹)", 0],
  ["transport", "Annual transport (₹)", 0],
  ["equipment", "Equipment (one-time ₹)", 0],
  ["personal", "Monthly personal expenses (₹)", 0],
  ["travel", "Annual travel (₹)", 0],
  ["inflation", "Annual living-cost inflation (%)", 0, 0, 100],
  ["deposit", "Refundable deposit (₹)", 0],
];
const roiFields: Field[] = [
  ["cost", "Total education cost (₹)", 0],
  ["years", "Study duration (years)", 4, 1, 10],
  ["tuitionPortion", "Tuition included in total cost (₹)", 0],
  ["scholarship", "Tuition scholarship (%)", 0, 0, 100],
  ["annual", "Annual take-home earnings (₹)", 0],
  ["growth", "Annual earnings growth (%)", 0, 0, 100],
  ["search", "Job-search duration (months)", 0, 0, 120],
  ["expenses", "Monthly living expenses after study (₹)", 0],
  ["alternativeCost", "Alternative education cost (₹)", 0],
  ["alternativeYears", "Alternative duration (years)", 4, 0, 10],
  ["alternativeAnnual", "Alternative annual take-home earnings (₹)", 0],
  ["alternativeGrowth", "Alternative annual earnings growth (%)", 0, 0, 100],
  ["alternativeSearch", "Alternative job-search months", 0, 0, 120],
  [
    "alternativeExpenses",
    "Alternative monthly living expenses after study (₹)",
    0,
  ],
  ["conservative", "Conservative earnings multiplier (%)", 80, 0, 200],
  ["optimistic", "Optimistic earnings multiplier (%)", 120, 0, 200],
];
export function CollegeTool({ roi = false }: { roi?: boolean }) {
  return (
    <section>
      <p>
        Enter your own assumptions in rupees. Values stay in your browser.
        Results are estimates for planning.
      </p>
      <form data-college-tool={roi ? "roi" : "cost"} className="note">
        {!roi && (
          <label>
            Editable tuition preset
            <select data-cost-preset>
              <option value="">Custom</option>
              <option value="cs">SST CS &amp; AI (published 2027 fees)</option>
              <option value="ai">
                SST AI &amp; Business (published 2027 fees)
              </option>
            </select>
          </label>
        )}
        {((roi
          ? [
              ["Your education costs", roiFields.slice(0, 4)],
              ["Your earnings and living expenses", roiFields.slice(4, 8)],
              ["Alternative pathway", roiFields.slice(8, 14)],
              ["Advanced assumptions", roiFields.slice(14)],
            ]
          : ([
              [
                "Tuition",
                costFields.filter((f) =>
                  [
                    "years",
                    "admission",
                    "tuition",
                    "tuition2",
                    "tuition3",
                    "tuition4",
                    "scholarship",
                  ].includes(f[0]),
                ),
              ],
              [
                "Living expenses",
                costFields.filter((f) =>
                  [
                    "accommodationYears",
                    "hostel",
                    "mess",
                    "personal",
                    "travel",
                  ].includes(f[0]),
                ),
              ],
              [
                "Additional costs",
                costFields.filter((f) =>
                  ["parallel", "transport", "equipment", "deposit"].includes(
                    f[0],
                  ),
                ),
              ],
              [
                "Advanced assumptions",
                costFields.filter((f) => f[0] === "inflation"),
              ],
            ] as [string, Field[]][])
        ) as [string, Field[]][]).map(([title, group]) => (
          <fieldset className="finance-group" key={title}>
            <legend>{title}</legend>
            <div className="grid two">
              {group.map(([name, label, value, min = 0, max = 1000000000]) => (
                <label key={name}>
                  {label}
                  <input
                    name={name}
                    type="number"
                    defaultValue={value}
                    min={min}
                    max={max}
                    step="1"
                    required
                  />
                  {max <= 200 && (
                    <input
                      type="range"
                      aria-label={label + " slider"}
                      data-slider={name}
                      min={min}
                      max={max}
                      step="1"
                      defaultValue={value}
                    />
                  )}
                  <small data-formatted={name} />
                </label>
              ))}
            </div>
          </fieldset>
        ))}
        {roi ? (
          <>
            <label>
              Comparison horizon from start
              <select name="horizon" defaultValue="10">
                <option>3</option>
                <option>5</option>
                <option>10</option>
                <option>15</option>
                <option>20</option>
              </select>
            </label>
            <label>
              Scenario
              <select name="scenario">
                <option value="1">Base (your inputs)</option>
                <option value=".8">
                  Conservative (editable)
                </option>
                <option value="1.2">Optimistic (editable)</option>
              </select>
            </label>
          </>
        ) : (
          <p className="fine">
            Optional year-specific tuition of zero uses the annual tuition.
            Hostel and mess apply for the number of years selected. Other living
            costs apply each year. Presets use published triple-occupancy fees,
            exclude optional Year 4 accommodation and parallel degree fees, and
            are editable. See <a href={officialAdmissions}>official fees</a>.
          </p>
        )}
        <div className="actions">
          <button type="submit">Calculate</button>
          <button type="reset">Reset</button>
          <button type="button" data-print>
            Print
          </button>
          <button type="button" data-copy-result>
            Copy results
          </button>
        </div>
        <div data-financial-result aria-live="polite" />
        <div data-financial-chart />
        {!roi && (
          <button type="button" data-transfer-cost>
            Use this result in ROI calculator
          </button>
        )}
        <label className="save-finance">
          <input type="checkbox" data-save-finance /> Remember my inputs on this
          device (optional)
        </label>
      </form>
      <p className="fine">
        {roi
          ? "Education costs are assumed paid at enrolment; no financing, investment returns, taxes beyond take-home salary, or deposit recovery is modelled. A tuition scholarship applies only to the specified tuition portion. Net cumulative earnings subtract education costs and living expenses from take-home earnings. The time horizon starts at enrolment for both pathways. Break-even is the first modelled year with non-negative cumulative cash flow. Comparative ROI is the cumulative difference divided by positive incremental education cost."
          : "Net cost includes tuition after scholarship, living costs with annual inflation, admission and equipment. Refundable deposits are shown separately and added only to cash required."}
      </p>
      <Share />
    </section>
  );
}
