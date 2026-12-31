import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Calculator,
  ChartNoAxesCombined,
  GraduationCap,
  IndianRupee,
  Search,
  ShieldCheck,
  Clock,
  Layers,
  Trophy,
  FileText,
  Download,
  Play,
} from "lucide-react";
import type { ReactNode } from "react";
import type { Page } from "./pages";
import {
  admission,
  pattern,
  review,
  sst,
  delta,
  sstDegree,
  sstFees,
  sstStudentDirectory,
  sstCampus,
  sstScholarships,
} from "./model";
import { OfficialHelp, Share } from "./interactive";
import { subjects } from "./exam-tools";
import { JeePractice, MathsLinks, mathsSheet, jeeResources, jeeResourcePath, pdfPath } from "./jee-resources";
import { nsetVideos, videoUrl } from "./nset-update";

const hub = "/colleges/scaler-school-of-technology";
const resource = "/nset-preparation-resources";
const cost = "/tools/college-cost-calculator";
const roi = "/tools/college-roi-calculator";
const marks = "/tools/jee-main-marks-calculator";
const nta = "https://jeemain.nta.nic.in/documents/";
const bulletin =
  "https://www.nta.gov.in/uploads/202610241890224107_99f99f3e0d.pdf";
const josaa = "https://josaa.nic.in/or-cr/";
const iitm = "https://study.iitm.ac.in/ds/";
const bits =
  "https://www.bits-pilani.ac.in/admissions/online-programme/bachelor-of-science-in-computer-science";
const reddit = "https://www.reddit.com/r/LifeBeyondJEE/";
type Link = [string, string, string];
const toolLinks: Link[] = [
  ["JEE marks calculator", marks, "Calculate Paper 1 raw marks."],
  [
    "Percentile predictor",
    "/tools/jee-percentile-predictor",
    "Historical data pending. Learn how normalization works.",
  ],
  [
    "Rank predictor",
    "/tools/jee-rank-predictor",
    "Official candidate data required.",
  ],
  [
    "College predictor",
    "/tools/college-predictor",
    "Historical cutoff dataset pending.",
  ],
  ["College cost calculator", cost, "Estimate tuition and living costs."],
  ["College ROI calculator", roi, "Compare costs, savings and cash flow."],
  [
    "Percentage calculator",
    "/tools/percentage-calculator",
    "Marks, percentages and everyday maths.",
  ],
  [
    "Application fee savings",
    "/tools/fee-savings-calculator",
    "Compare discounts with fees.",
  ],
  [
    "Exam calendar",
    "/exams/calendar",
    "Follow published exam and admission dates.",
  ],
];
const sstLinks: Link[] = [
  ["Admissions & NSET", admission, "Eligibility, application and interviews."],
  [
    "Degrees & academics",
    "/guides/sst-degree-options",
    "Certificate and separate university qualifications.",
  ],
  [
    "IIT Madras BS pathway",
    "/guides/iit-madras-bs-at-sst",
    "Independent data science degree structure and fees.",
  ],
  [
    "BITS Pilani degree pathway",
    "/guides/bits-pilani-degree-at-sst",
    "Independent online computer science degree and honours option.",
  ],
  [
    "Fees & scholarships",
    "/guides/sst-fees-scholarships",
    "Tuition, accommodation, financial support and deposits.",
  ],
  [
    "Hostel & food",
    "/guides/sst-hostel-life",
    "Rooms, meals and questions before joining.",
  ],
  [
    "Internships & careers",
    "/guides/sst-internships-and-placements",
    "Industry immersion and outcome evidence.",
  ],
  [
    "Parent guide",
    "/guides/sst-parent-guide",
    "Qualifications, costs and questions before paying.",
  ],
  [
    "Student experience",
    review,
    "A current student's perspective and trade-offs.",
  ],
];
export function LinkCards({ items }: { items: Link[] }) {
  return (
    <div className="v2-cards" data-search-items>
      {items.map(([title, href, desc]) => (
        <a className="v2-card" href={href} key={href} data-search-item>
          <span className="icon">
            {href === cost || href === roi ? (
              <IndianRupee />
            ) : href.includes("predictor") ? (
              <ChartNoAxesCombined />
            ) : href.includes("calculator") ? (
              <Calculator />
            ) : href.includes("calendar") ? (
              <CalendarDays />
            ) : (
              <BookOpen />
            )}
          </span>
          <strong>{title}</strong>
          <small>{desc}</small>
          <ArrowRight className="card-arrow" />
        </a>
      ))}
    </div>
  );
}
function SearchBox({ label }: { label: string }) {
  return (
    <label className="v2-search">
      <Search aria-hidden="true" />
      <span className="sr-only">{label}</span>
      <input type="search" data-v2-search placeholder={label} />
    </label>
  );
}
function Searchable({ items, label }: { items: Link[]; label: string }) {
  return (
    <div data-v2-filter>
      <SearchBox label={label} />
      <LinkCards items={items} />
      <p role="status" data-v2-empty hidden>
        No matching results. Try a different term.
      </p>
    </div>
  );
}
export function CommunityCTA() {
  return (
    <section className="v2-community">
      <div>
        <h2>Ask the student community</h2>
        <p>
          Discuss admissions, study plans and college decisions on
          r/LifeBeyondJEE.
        </p>
      </div>
      <a className="button outline" href={reddit}>
        Join community <ArrowRight />
      </a>
    </section>
  );
}
const exams = [
  ["9 Jan", "SST January application deadline", "11:59 PM IST"],
  ["10 Jan", "NSET January exam", "Time in applicant portal"],
  [
    "20, 21, 22, 23, 24 & 28 Jan",
    "JEE Main Session 1",
    "Check allotted date and shift",
  ],
  ["2–7 Apr", "JEE Main Session 2", "Check NTA notices"],
];
const homePaths = [
  {
    icon: ChartNoAxesCombined,
    title: "Preparing for JEE",
    desc: "Syllabus, revision strategies and free preparation resources.",
    href: "/exams/jee-main-2027",
  },
  {
    icon: BookOpen,
    title: "Preparing for NSET",
    desc: "Exam pattern, guides and practice resources.",
    href: resource,
  },
  {
    icon: GraduationCap,
    title: "Exploring colleges",
    desc: "Compare institutions, programmes, fees and degrees.",
    href: "/colleges",
  },
  {
    icon: CalendarDays,
    title: "Planning admissions",
    desc: "Understand timelines, processes and next steps.",
    href: "/exams/calendar",
  },
];
const homeResources = [
  { title: "Maths Cheat Sheet", desc: "Revise 42 patterns, check formulas and try a related PYQ." },
  {
    title: "30-Day JEE Roadmap",
    desc: "A day-wise plan with topics, revision cycles and mock practice.",
  },
  {
    title: "30-Day Print Planner",
    desc: "A printable planner to schedule study, revision and mock tests.",
  },
  {
    title: "Error Book & Mock Analysis",
    desc: "Log mistakes, analyse mocks and plan focused revision.",
  },
];
function HomeSectionTitle({
  children,
  subtitle,
  href,
  label,
}: {
  children: ReactNode;
  subtitle?: string;
  href?: string;
  label?: string;
}) {
  return (
    <div className="home-section-heading">
      <div>
        <h2>{children}</h2>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {href && (
        <a className="home-text-link" href={href}>
          {label} <ArrowRight />
        </a>
      )}
    </div>
  );
}
function HomeImageCard({
  title,
  desc,
  href,
  label,
  image,
  alt,
}: {
  title: string;
  desc?: string;
  href: string;
  label: string;
  image: string;
  alt: string;
}) {
  return (
    <a className="home-image-card" href={href}>
      <img
        src={image}
        alt={alt}
        loading="lazy"
        decoding="async"
        width="286"
        height="180"
      />
      <div className="home-image-card-body">
        <h3>{title}</h3>
        {desc && <p>{desc}</p>}
        <span className="home-text-link">
          {label} <ArrowRight />
        </span>
      </div>
    </a>
  );
}
export function ContentHome() {
  const search: Link[] = [
    [mathsSheet.name, jeeResourcePath+"#maths-cheat-sheet", "Math mathematics cheat sheet formulas patterns shortcuts PDF"],
    ["Chapter-wise JEE Main PYQs",jeeResourcePath+"#jee-pyqs","Solv PYQ maths chemistry physics mock papers"],
    [
      "JEE Main 2027",
      "/exams/jee-main-2027",
      "Exam dates, marks and preparation",
    ],
    [
      "NSET preparation",
      resource,
      "Free resources, study plan, interview practice",
    ],
    [
      "Scaler School of Technology",
      hub,
      "College, fees, degree, admission, hostel, careers",
    ],
    ...sstLinks,
    ...toolLinks,
    ["NSET syllabus", pattern, "Exam pattern and practice"],
    [
      "Free JEE PDFs",
      jeeResourcePath,
      "30-day roadmap, printable planner and error book",
    ],
    ["All resources", "/guides", "Admission and student guides"],
    [
      "Application discounts",
      "/application-discounts",
      "Referral codes and application savings",
    ],
    ["Student mentorship", "/mentorship", "One-to-one guidance and admissions"],
  ];
  return (
    <div className="home-redesign">
      <a className="home-alert" href={resource}>
        <CalendarDays aria-hidden="true" />
        <strong>NSET 2027 applications close 9 Jan · Exam 10 Jan</strong>
        <span>
          View NSET guide <ArrowRight />
        </span>
      </a>
      <section className="home-hero" aria-label="Introduction">
        <div className="home-hero-content">
          <h1>
            Your future goes <span>beyond JEE.</span>
          </h1>
          <p className="home-lead">
            Prepare smarter, discover engineering pathways, and make informed
            college decisions.
          </p>
          <div className="home-actions">
            <a className="button" href={jeeResourcePath}>
              Explore free resources <ArrowRight />
            </a>
            <a className="button outline" href="/colleges">
              Explore colleges <ArrowRight />
            </a>
          </div>
          <div className="home-shortcuts">
            <a href="#home-pdf-maths-cheat-sheet">Maths Cheat Sheet</a>
            <a href="#jee-pyqs">Chapter-wise PYQs</a>
          </div>
          <div data-v2-filter className="home-search">
            <SearchBox label="Search exams, colleges, resources, tools" />
            <div data-home-results hidden>
              <LinkCards items={search} />
              <p role="status" data-v2-empty hidden>
                No matching results. Try a different term.
              </p>
            </div>
          </div>
        </div>
        <div className="home-hero-photo">
          <img
            src="/home/study-group.webp"
            srcSet="/home/study-group-small.webp 360w, /home/study-group.webp 558w"
            sizes="(max-width: 700px) 92vw, 48vw"
            alt="Illustrative scene of students studying together at a library table"
            width="558"
            height="362"
            fetchPriority="high"
            decoding="async"
          />
        </div>
      </section>
      <div className="home-trust">
        <ShieldCheck aria-hidden="true" />
        <strong>Independent, student-led guidance</strong>
        <span>
          Free resources · <a href="/editorial-policy">Clear sources</a> ·{" "}
          <a href="/referral-disclosure">Referral disclosure</a>
        </span>
      </div>
      <section className="home-section" aria-labelledby="home-pathways">
        <h2 id="home-pathways">What are you looking for?</h2>
        <div className="home-grid four">
          {homePaths.map(({ icon: Icon, title, desc, href }) => (
            <a className="home-path-card" href={href} key={href}>
              <span className="home-icon">
                <Icon aria-hidden="true" />
              </span>
              <h3>{title}</h3>
              <p>{desc}</p>
              <ArrowRight className="home-arrow" aria-hidden="true" />
            </a>
          ))}
        </div>
      </section>
      <section className="home-section">
        <HomeSectionTitle href="/exams/calendar" label="View exam calendar">
          Upcoming exams &amp; deadlines
        </HomeSectionTitle>
        <div className="home-grid three home-deadlines">
          {[
            ["9", "SST application deadline", "11:59 PM IST", admission],
            ["10", "NSET January exam", "11:00 AM–12:30 PM IST", pattern],
            [
              "20–28",
              "JEE Main Session 1",
              "20, 21, 22, 23, 24 & 28 Jan",
              "/exams/jee-main-2027",
            ],
          ].map(([day, title, detail, href]) => (
            <a href={href} className="home-date-card" key={title}>
              <span className="home-date">
                <strong>{day}</strong>
                <span>JAN</span>
              </span>
              <span className="home-date-copy">
                <strong>{title}</strong>
                <small>{detail}</small>
              </span>
            </a>
          ))}
        </div>
      </section>
      <section className="home-section" id="free-resources">
        <HomeSectionTitle
          subtitle="Preview any PDF or download it for offline revision. No sign-up needed."
          href={jeeResourcePath}
          label="View all resources"
        >
          Free JEE preparation <span>resources</span>
        </HomeSectionTitle>
        <div className="home-grid four home-pdfs">
          {jeeResources.map((r, i) => (
            <article className="home-resource-card" key={r.id} id={"home-pdf-"+r.id}>
              <a
                href={pdfPath(r.file)} target="_blank" rel="noopener" data-jee-preview={r.id}
                className="home-pdf-cover" data-placement="home_preview"
                aria-label={"Preview " + homeResources[i].title + " PDF (new tab)"}
              >
                <img
                  src={
                    "/home/" +
                    r.file +
                    "-" +
                    r.preview[0] +
                    ".webp"
                  }
                  loading="lazy"
                  decoding="async"
                  alt={"Actual first page of " + r.name}
                />
              </a>
              <div className="home-resource-body">
                <h3>{homeResources[i].title}</h3>
                <p>{homeResources[i].desc}</p>
                <div className="home-pdf-meta">
                  <FileText size={17} aria-hidden="true" />
                  {r.pages} pages
                </div>
                <div className="home-resource-actions">
                  <a
                    className="button outline" data-jee-preview={r.id} data-placement="home"
                    href={pdfPath(r.file)}
                    target="_blank"
                    rel="noopener"
                    aria-label={
                      "Preview " +
                      homeResources[i].title +
                      " PDF (opens in new tab)"
                    }
                  >
                    Preview
                  </a>
                  <a
                    className="button"
                    href={pdfPath(r.file)}
                    download
                    data-jee-download={r.id} data-placement="home"
                    aria-label={"Download PDF: " + homeResources[i].title}
                  >
                    Download PDF <Download size={17} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
        <JeePractice home />
      </section>
      <section className="home-nset" id="nset" data-intake="january">
        <div className="home-nset-copy">
          <h2>
            Preparing for <span>NSET 2027?</span>
          </h2>
          <p>
            Get the key details, exam pattern, and a focused preparation plan
            for the NSET January exam.
          </p>
          <div className="home-nset-stats">
            <span>
              <Clock aria-hidden="true" />
              90 min
            </span>
            <span>
              <Layers aria-hidden="true" />
              25 questions
            </span>
            <span>
              <Trophy aria-hidden="true" />
              100 marks
            </span>
          </div>
          <div className="home-nset-date">
            <CalendarDays aria-hidden="true" /> Exam date: 10 January 2027
          </div>
          <div className="home-actions">
            <a href={resource} className="button">
              Explore free NSET guide <ArrowRight />
            </a>
            <a href={pattern} className="home-text-link">
              Exam pattern &amp; syllabus <ArrowRight />
            </a>
          </div>
        </div>
        <div className="home-videos" aria-label="Related NSET videos">
          {nsetVideos.map((v) => (
            <article className="home-video" key={v.id}>
              <div className="video-shell">
                <button
                  type="button"
                  className="video-preview-button"
                  data-feature-video={v.id}
                  data-video-title={v.title}
                  aria-label={"Play " + v.title}
                >
                  <img
                    loading="lazy"
                    decoding="async"
                    width="480"
                    height="360"
                    src={"https://i.ytimg.com/vi/" + v.id + "/hqdefault.jpg"}
                    alt=""
                  />
                  <span className="video-play">
                    <Play fill="currentColor" aria-hidden="true" />
                  </span>
                  <span className="video-duration">{v.duration}</span>
                </button>
              </div>
              <div>
                <a href={videoUrl(v.id)} target="_blank" rel="noopener">
                  {v.title}
                </a>
                <small>{v.creator}</small>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="home-section">
        <HomeSectionTitle href="/tools" label="See all tools">
          Tools that actually <span>help</span>
        </HomeSectionTitle>
        <div className="home-grid two">
          <article className="home-tool-card">
            <div className="home-tool-heading">
              <span className="home-icon">
                <Calculator aria-hidden="true" />
              </span>
              <div>
                <h3>JEE marks calculator</h3>
                <p>
                  Calculate Paper 1 raw marks from correct and incorrect
                  answers.
                </p>
              </div>
            </div>
            <form className="home-quick-form" data-home-tool="marks">
              <div className="home-tool-fields">
                <label>
                  Correct answers
                  <input
                    name="correct"
                    type="number"
                    min="0"
                    max="75"
                    step="1"
                    defaultValue="60"
                    required
                  />
                </label>
                <label>
                  Incorrect answers
                  <input
                    name="wrong"
                    type="number"
                    min="0"
                    max="75"
                    step="1"
                    defaultValue="10"
                    required
                  />
                </label>
              </div>
              <div className="home-tool-result">
                <span>Raw marks</span>
                <output aria-live="polite">230</output>
                <small>out of 300</small>
              </div>
            </form>
            <a className="home-text-link" href={marks}>
              Calculate marks in detail <ArrowRight />
            </a>
          </article>
          <article className="home-tool-card">
            <div className="home-tool-heading">
              <span className="home-icon">
                <IndianRupee aria-hidden="true" />
              </span>
              <div>
                <h3>College cost calculator</h3>
                <p>Estimate tuition and living costs for your programme.</p>
              </div>
            </div>
            <form className="home-quick-form" data-home-tool="cost">
              <div className="home-tool-fields">
                <label>
                  Tuition / year (₹)
                  <input
                    name="tuition"
                    type="number"
                    min="0"
                    max="100000000"
                    step="1000"
                    defaultValue="250000"
                    required
                  />
                </label>
                <label>
                  Living / year (₹)
                  <input
                    name="living"
                    type="number"
                    min="0"
                    max="100000000"
                    step="1000"
                    defaultValue="100000"
                    required
                  />
                </label>
                <label>
                  Duration (years)
                  <select name="years" defaultValue="4">
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                      <option key={n}>{n}</option>
                    ))}
                  </select>
                </label>
              </div>
              <div className="home-tool-result">
                <span>Total estimated cost</span>
                <output aria-live="polite">₹14,00,000</output>
                <small>Before any extras</small>
              </div>
            </form>
            <a className="home-text-link" href={cost}>
              Estimate college costs in detail <ArrowRight />
            </a>
          </article>
        </div>
      </section>
      <section className="home-section">
        <HomeSectionTitle subtitle="Explore different routes to engineering, understand eligibility and compare what matters.">
          Your options <span>beyond JEE</span>
        </HomeSectionTitle>
        <div className="home-grid three">
          <HomeImageCard
            title="Engineering entrance exams"
            desc="JEE, NSET and other options."
            href="/exams"
            label="Explore exams"
            image="/home/exams.webp"
            alt="Illustration of a student preparing for an exam"
          />
          <HomeImageCard
            title="Explore colleges"
            desc="Admissions, degree pathways and fees."
            href="/colleges"
            label="Find colleges"
            image="/home/colleges.webp"
            alt="Illustration of students walking together on a college campus"
          />
          <HomeImageCard
            title="College cost & decisions"
            desc="Compare affordability and important questions."
            href={cost}
            label="Get guidance"
            image="/home/decisions.webp"
            alt="Illustration of a student researching college options"
          />
        </div>
      </section>
      <section className="home-section">
        <HomeSectionTitle href="/guides" label="View all guides">
          Latest guides &amp; updates
        </HomeSectionTitle>
        <div className="home-grid three">
          <HomeImageCard
            title="NSET 2027 exam pattern"
            href={pattern}
            label="Read guide"
            image="/home/exam-guide.webp"
            alt="Illustrative exam answer sheet and pencil"
          />
          <HomeImageCard
            title="Scaler admission guide"
            href={admission}
            label="Read guide"
            image="/home/campus.webp"
            alt="Illustrative academic building, not the Scaler campus"
          />
          <HomeImageCard
            title="Degree & academic pathways"
            href="/guides/sst-degree-options"
            label="Read guide"
            image="/home/books.webp"
            alt="Illustration of engineering textbooks"
          />
        </div>
      </section>
      <section className="home-mentorship" data-mentorship-section="homepage">
        <div>
          <h2>
            Real guidance, from a <span>student perspective.</span>
          </h2>
          <p>
            LifeBeyondJEE is independently run by Deepak Kushwaha, a student who
            has been through the JEE journey.
          </p>
          <div className="home-actions">
            <a
              className="button"
              href="/mentorship"
              data-mentorship-event="mentorship_page_click"
              data-placement="homepage"
            >
              Explore 1:1 mentorship <ArrowRight />
            </a>
            <a className="button outline" href="/community">
              Join the student community <ArrowRight />
            </a>
          </div>
          <small>
            Independent guidance. Some application links may earn us a{" "}
            <a href="/referral-disclosure">referral commission</a>.
          </small>
        </div>
        <img
          src="/home/planning.webp"
          loading="lazy"
          decoding="async"
          width="365"
          height="247"
          alt="Illustrative study planning notebook with exam, college and application checklist"
        />
      </section>
    </div>
  );
}
export function ToolsHub() {
  return (
    <>
      <h1>Useful tools for every student</h1>
      <p className="lead">
        Free calculators and exam planning tools. No account required.
      </p>
      <div data-v2-filter>
        <SearchBox label="Find a tool" />
        <h2>JEE Main 2027</h2>
        <LinkCards items={[...toolLinks.slice(0, 4), toolLinks[8]]} />
        <h2>College and everyday maths</h2>
        <LinkCards items={toolLinks.slice(4, 8)} />
        <p role="status" data-v2-empty hidden>
          No matching tools. Try a different term.
        </p>
      </div>
      <section className="note">
        <h2>Choose the right tool</h2>
        <p>
          Raw marks, percentage, NTA percentile and AIR have different meanings.
          Predictions are withheld until reliable data is available. Cost and
          ROI are planning estimates using your own assumptions.
        </p>
      </section>
    </>
  );
}
export function MarksCalculator() {
  return (
    <>
      <h1>JEE Main marks calculator</h1>
      <p className="lead">
        Calculate expected raw marks for JEE Main 2027 Paper 1 using the
        published marking scheme.
      </p>
      <div className="v2-tool">
        <form data-jee-marks className="note">
          <h2>Enter your responses</h2>
          {subjects.map((subject, i) => (
            <fieldset key={subject}>
              <legend>{subject}</legend>
              <div className="v2-counts">
                <label>
                  Correct
                  <input
                    name={`correct${i}`}
                    type="number"
                    min="0"
                    max="25"
                    step="1"
                    required
                    defaultValue={0}
                  />
                </label>
                <label>
                  Incorrect
                  <input
                    name={`wrong${i}`}
                    type="number"
                    min="0"
                    max="25"
                    step="1"
                    required
                    defaultValue={0}
                  />
                </label>
                <p>
                  Unattempted <strong data-unattempted={i}>25</strong>
                </p>
              </div>
            </fieldset>
          ))}
          <div className="actions">
            <button>Calculate</button>
            <button className="outline" type="reset">
              Reset
            </button>
          </div>
        </form>
        <section className="note v2-result">
          <h2>Expected raw marks</h2>
          <output data-jee-result aria-live="polite">
            Enter your responses to calculate.
          </output>
          <button
            type="button"
            className="outline"
            data-v2-copy="[data-jee-result]"
          >
            Copy result
          </button>
          <span role="status" data-v2-copy-status />
        </section>
      </div>
      <section className="reading">
        <h2>How the score is calculated</h2>
        <p>
          Paper 1 has 25 questions per subject: 4 for a correct answer, minus 1
          for an incorrect answer, zero for an unanswered question. Numerical
          questions also have negative marking. The total is out of 300 and may
          be negative. Dropped questions or multiple correct answers follow
          NTA's final answer-key rules. This calculator assumes the ordinary
          scoring rules; the final official score can differ.
        </p>
        <p>
          Raw score percentage does not equal percentile. See the{" "}
          <a href={bulletin}>2027 information bulletin</a> and{" "}
          <a href="/tools/jee-percentile-predictor">
            normalization explanation
          </a>
          .
        </p>
      </section>
      <Share />
    </>
  );
}
export function PercentagePlus() {
  return (
    <section className="note">
      <h2>More percentage calculations</h2>
      <div className="v2-tool">
        <form data-percent-plus>
          <label>
            Calculation
            <select name="mode">
              <option value="of">Percentage of a number</option>
              <option value="change">Percentage change</option>
              <option value="target">Marks required for a target</option>
              <option value="marks">Marks percentage</option>
            </select>
          </label>
          <label data-percent-a>
            Percentage
            <input name="a" type="number" step="any" required />
          </label>
          <label data-percent-b>
            Number
            <input name="b" type="number" step="any" required />
          </label>
          <div className="actions">
            <button>Calculate</button>
            <button type="reset" className="outline">
              Reset
            </button>
          </div>
        </form>
        <div>
          <h3>Result</h3>
          <output data-percent-result aria-live="polite">
            Enter values.
          </output>
          <p>
            For subjects with different maximum marks, add all obtained marks
            and all maximum marks before calculating the percentage.
          </p>
          <button
            type="button"
            className="outline"
            data-v2-copy="[data-percent-result]"
          >
            Copy result
          </button>
          <span role="status" data-v2-copy-status />
        </div>
      </div>
    </section>
  );
}
function PendingPrediction({
  kind,
}: {
  kind: "percentile" | "rank" | "college";
}) {
  const college = kind === "college";
  return (
    <>
      <h1>
        {college ? "Find colleges for your rank" : `JEE Main ${kind} predictor`}
      </h1>
      <p className="lead">
        {college
          ? "Compare official historical opening and closing ranks when a validated dataset is available."
          : "Understand the calculation and uncertainty before using any estimate."}
      </p>
      <div className="v2-tool">
        <section className="note">
          <h2>{college ? "What you will need" : "Before estimating"}</h2>
          {college ? (
            <ul>
              <li>Official JEE Main AIR or category rank, as applicable</li>
              <li>Category, seat pool, state of eligibility and quota</li>
              <li>JoSAA year, round, institute and programme</li>
            </ul>
          ) : (
            <ul>
              <li>Paper, year and session</li>
              <li>
                {kind === "percentile"
                  ? "Exam date and shift with validated marks observations"
                  : "Unique appeared candidate count and official percentile"}
              </li>
              <li>Final NTA result for official scores</li>
            </ul>
          )}
          {kind === "percentile" && (
            <form data-raw-score>
              <label>
                Expected raw marks (out of 300)
                <input
                  name="marks"
                  type="number"
                  min="-75"
                  max="300"
                  step="1"
                  required
                />
              </label>
              <div className="actions">
                <button>Calculate raw-score percentage</button>
                <button type="reset" className="outline">
                  Reset
                </button>
              </div>
              <output data-raw-result aria-live="polite">
                Enter raw marks to calculate the percentage of maximum marks.
              </output>
            </form>
          )}
          <a href={college ? josaa : nta}>
            Official records <ArrowRight />
          </a>
        </section>
        <section className="note v2-result">
          <h2>Data pending</h2>
          <p>
            No {kind} estimate is available. The required verified data has not
            been connected. We will only enable results after validation.
          </p>
          {kind === "percentile" && (
            <p>
              Use the <a href={marks}>marks calculator</a> to calculate raw
              marks independently.
            </p>
          )}
          {college && (
            <p>
              IIT admission uses JEE Advanced ranks. JoSAA rank types cannot be
              interchanged. Historical thresholds are not admission
              probabilities.
            </p>
          )}
        </section>
      </div>
      <section className="reading">
        <h2>Methodology</h2>
        {kind === "percentile" ? (
          <p>
            NTA percentile compares your raw score with scores in the same
            shift. The proportion of candidates with an equal or lower raw score
            is multiplied by 100. A 2027 conversion needs actual shift
            observations. The official normalization method alone cannot map a
            given score to a percentile.
          </p>
        ) : kind === "rank" ? (
          <p>
            A rough scenario can be based on unique appeared candidates
            multiplied by the share above the percentile, plus one. Ties,
            distinct shifts and best-of-two-session policies affect the final
            rank. Category rank cannot be calculated this way.
          </p>
        ) : (
          <p>
            Filter official historical JoSAA records by year and round, matching
            the applicable rank type, quota, category and seat pool. The closing
            rank is a historical threshold. Explore{" "}
            <a href="/colleges">other pathways</a> independently of JoSAA.
          </p>
        )}
        <p>
          See{" "}
          {college ? (
            <a href={josaa}>JoSAA opening and closing ranks</a>
          ) : (
            <a href={bulletin}>NTA's 2027 bulletin</a>
          )}
          .
        </p>
      </section>
    </>
  );
}
export function StudyPlanner() {
  return (
    <section className="v2-tool" data-study-planner>
      <form className="note" data-plan-form>
        <h2>Your preparation plan</h2>
        <label>
          Time until exam
          <select name="days">
            <option>7</option>
            <option>14</option>
            <option>21</option>
            <option>30</option>
          </select>
        </label>
        <label>
          Current level
          <select name="level">
            <option value="start">Starting out</option>
            <option value="basics">Know basics</option>
            <option value="revision">Revision</option>
          </select>
        </label>
        <label>
          Study minutes each day
          <select name="minutes" defaultValue="120">
            <option>30</option>
            <option>60</option>
            <option>90</option>
            <option>120</option>
            <option>180</option>
          </select>
        </label>
        <div className="actions">
          <button>Build my plan</button>
          <button type="reset" className="outline">
            Reset
          </button>
        </div>
      </form>
      <div className="note">
        <h2>Today's tasks</h2>
        <p data-plan-status role="status">
          Build your plan to get time allocations and links to free exercises.
        </p>
        <div data-plan-tasks />
        <p className="fine">
          Suggested allocations, not an official study plan. Progress stays on
          your device.
        </p>
      </div>
    </section>
  );
}
const furtherReading: Record<string, [string,string][]> = {
  "/guides/sst-degree-options":[["Qualifications after SST","https://www.collegesimplified.in/blogs/scaler-school-of-technology-degree-what-qualification-do-students-receive-after-graduation-2026-g-1"],["BITS Pilani and SST comparison","https://www.collegesimplified.in/blogs/scaler-school-of-technology-vs-bits-pilani-2027-courses-fees-placements-parallel-degrees-fee-w"]],
  "/guides/sst-fees-scholarships":[["Tuition, hostel and parallel degree costs","https://www.collegesimplified.in/blogs/scaler-school-of-technology-2027-fees-structure-tuition-hostel-parallel-degrees-and-scholarships"]],
  "/guides/sst-parent-guide":[["Parent and student decision guide","https://www.collegesimplified.in/blogs/scaler-school-of-technology-2027-parent-student-decision-guide-questions-to-ask-before-enrolling"]],
  "/guides/sst-hostel-life":[["Bengaluru hostel and mess guide","https://www.collegesimplified.in/blogs/scaler-school-of-technology-2027-campus-life-hostel-mess-guide-bengaluru"]],
  "/guides/sst-internships-and-placements":[["Internships and pre-placement offers","https://www.collegesimplified.in/blogs/scaler-school-of-technology-2027-placements-packages-stipends-ppos-and-career-outcomes"]]
};
function editorial(
  path: string,
  title: string,
  description: string,
  sections: [string, ReactNode][],
  sources: { label: string; url: string }[],
): Page {
  const extra = furtherReading[path];
  return {
    path,
    title,
    description,
    modified: extra || path === "/exams/jee-main-2027" ? "2026-12-31" : "2026-12-20",
    article: true,
    articleSources: sources,
    body: (
      <>
        <h1>{title}</h1>
        <p className="lead">{description}</p>
        <p className="fine">
          Reviewed {extra || path === "/exams/jee-main-2027" ? "31" : "20"} December 2026 · Independent editorial guide
        </p>
        <div className="v2-editorial">
          <aside className="note">
            <h2>On this page</h2>
            {sections.map(([name], i) => (
              <a key={name} href={`#section-${i + 1}`}>
                {name}
              </a>
            ))}
          </aside>
          <article className="reading">
            {sections.map(([name, body], i) => (
              <section key={name} id={`section-${i + 1}`}>
                <h2>{name}</h2>
                {body}
              </section>
            ))}
            <h2>Official sources</h2>
            <ul>
              {sources.map((s) => (
                <li key={s.url}>
                  <a href={s.url}>{s.label}</a>
                </li>
              ))}
            </ul>
            <p>
              {extra && <><strong>Further reading from College Simplified</strong><br/>{extra.map(([name,url])=><a href={url} key={url}>{name}<br/></a>)}</>}
              <a href="/contact">Suggest a correction</a> ·{" "}
              <a href={hub}>Explore the SST guide</a>
            </p>
          </article>
        </div>
        <CommunityCTA />
      </>
    ),
  };
}
const sstSources = [
  { label: "SST admissions and fees", url: sst.officialInfoUrl! },
  { label: "SST official FAQ", url: sst.officialFaqUrl! },
];
const degreeGuides: Page[] = [
  editorial(
    "/guides/iit-madras-bs-at-sst",
    "IIT Madras BS pathway alongside SST",
    "Explore the IIT Madras BS in Data Science alongside SST, including independent admission, fees, online coursework and in-person assessments.",
    [
      [
        "Qualification and entry",
        <p>
          The IIT Madras programme offers staged foundation, diploma, BSc and BS
          exits. Its admissions page describes a qualifier process and
          eligibility rules. Follow the university's published requirements
          instead of assuming an SST offer includes admission.
        </p>,
      ],
      [
        "Fees and study load",
        <p>
          The university's fee schedule for Foundation entrants from January
          2026 lists the BS total at ₹3.86 to ₹4.50 lakh. Fees vary by course
          registration and applicable support. Confirm your cohort, assessment
          timetable and travel expenses before enrolling in a parallel
          programme.
        </p>,
      ],
      [
        "Questions to ask",
        <p>
          Check exam centre availability, progression and maximum completion
          duration directly. For higher study, verify the intended programme's
          eligibility with its awarding institution. Compare the{" "}
          <a href="/guides/sst-degree-options">separate degree pathways</a> and
          use the <a href={cost}>cost calculator</a>.
        </p>,
      ],
    ],
    [
      { label: "IIT Madras degree programme", url: iitm },
      {
        label: "Admissions and qualifier",
        url: "https://study.iitm.ac.in/ds/admissions.html",
      },
      {
        label: "Academic fee schedule",
        url: "https://study.iitm.ac.in/ds/academics.html",
      },
      { label: "SST certification", url: sstDegree },
    ],
  ),
  editorial(
    "/guides/bits-pilani-degree-at-sst",
    "BITS Pilani CS degree alongside SST",
    "BITS Pilani offers an online BSc in Computer Science and an optional fourth-year honours track. This is a separate university programme from SST's certificate.",
    [
      [
        "Qualification",
        <p>
          The programme's official page describes a three-year bachelor’s degree
          with flexibility to complete it within six years and an optional
          honours year. The university describes online coursework and
          assessments.
        </p>,
      ],
      [
        "Admission and cost",
        <p>
          Confirm your entry requirements and current fee schedule with BITS
          Pilani, including charges for the honours track. Budget independently
          of SST tuition. Do not assume that SST admission automatically enrols
          you in BITS.
        </p>,
      ],
      [
        "Compare your options",
        <p>
          Verify your actual degree title, assessment rules, workload, exit
          options and target postgraduate eligibility. See the{" "}
          <a href="/guides/sst-degree-options">degree comparison</a> and{" "}
          <a href="/guides/iit-madras-bs-at-sst">IIT Madras pathway</a>.
        </p>,
      ],
    ],
    [
      { label: "BITS Pilani official degree programme", url: bits },
      { label: "SST certification", url: sstDegree },
    ],
  ),
];
export const v2Pages: Page[] = [
  ...degreeGuides,
  {
    path: "/colleges",
    title: "Explore engineering college options",
    modified: "2026-12-22",
    description:
      "Compare college qualifications, admissions, costs and student experience using independent guides.",
    body: (
      <>
        <h1>Explore colleges</h1>
        <p className="lead">
          Start with qualifications, admissions, total cost and the evidence you
          need to make a decision.
        </p>
        <LinkCards
          items={[
            [
              "Scaler School of Technology",
              hub,
              "Independent SST information and guides.",
            ],
            ["College costs", cost, "Compare the financial commitment."],
            [
              "JoSAA college options",
              "/tools/college-predictor",
              "Historical cutoff data pending.",
            ],
          ]}
        />
        <section className="note">
          <h2>How to choose an engineering college in India</h2>
          <p>
            Build a shortlist from programmes you can realistically enter and
            afford. Compare the actual qualification, curriculum and total
            four-year expenses. If you are considering a new-age computer
            science programme, ask which institution awards the credential and
            what separate enrolment or examinations are required.
          </p>
          <ul>
            <li>
              Check the college's current admission route and your eligibility
              using the <a href="/exams">engineering entrance exam guide</a>.
            </li>
            <li>
              Compare tuition, housing, food, university fees and refundable
              deposits with the <a href={cost}>college cost calculator</a>.
            </li>
            <li>
              Review actual student projects, the published curriculum and
              career outcome methodology. Ask how many students the reported
              figures represent.
            </li>
            <li>
              Compare alternatives using the{" "}
              <a href="/tools/college-roi-calculator">
                education ROI calculator
              </a>{" "}
              with your own income and cost assumptions.
            </li>
          </ul>
          <p>
            If a programme requires parallel degree enrolment, read the{" "}
            <a href="/guides/sst-degree-options">qualification comparison</a>{" "}
            and confirm the awarding institution's policies before deciding.
            Review the offer and refund terms before paying a deposit.
          </p>
        </section>
        <CommunityCTA />
      </>
    ),
  },
  {
    path: hub,
    title: "Scaler School of Technology student guide",
    description:
      "Explore SST admissions, university degree options, 2027 fees, hostel life, internships and parent questions from an independent student resource.",
    body: (
      <>
        <h1>Scaler School of Technology</h1>
        <p className="lead">
          An independent guide for applicants and parents. Explore academics,
          costs, qualifications and student life before deciding.
        </p>
        <div className="v2-editorial">
          <aside className="note">
            <h2>In this guide</h2>
            {sstLinks.map(([name, href]) => (
              <a key={href} href={href}>
                {name}
              </a>
            ))}
          </aside>
          <Searchable items={sstLinks} label="Search questions about SST" />
        </div>
        <section data-v2-filter className="reading">
          <h2>Frequently asked questions about SST</h2>
          <SearchBox label="Search frequently asked questions" />
          <details data-search-item id="faq-eligibility">
            <summary>Who is eligible for the January 2027 intake?</summary>
            <p>
              Scaler's current admissions page specifies at least 60% in Class
              XII Mathematics and birth on or after 1 July 2007. Check your
              exact circumstances with admissions before paying.{" "}
              <a href={admission}>Admissions and eligibility</a>.
            </p>
          </details>
          <details data-search-item id="faq-degree">
            <summary>Does SST award a BTech degree?</summary>
            <p>
              SST describes its own certificate and separate university degree
              pathways. IIT Madras and BITS Pilani have independent admission
              and completion requirements.{" "}
              <a href="/guides/sst-degree-options">Compare degree pathways</a>.
            </p>
          </details>
          <details data-search-item id="faq-cost">
            <summary>What fees and expenses should a family plan for?</summary>
            <p>
              Consider admission and tuition, separate university fees,
              accommodation, mess, refundable deposits, travel and personal
              expenses. Confirm the current offer and scholarship terms.{" "}
              <a href="/guides/sst-fees-scholarships">
                Fees and scholarships guide
              </a>
              .
            </p>
          </details>
          <details data-search-item id="faq-hostel">
            <summary>What should I ask about hostel rooms and food?</summary>
            <p>
              Check room allocation, facilities, commute, meal options and
              current fee and refund rules with the official team.{" "}
              <a href="/guides/sst-hostel-life">Hostel and food guide</a>.
            </p>
          </details>
          <details data-search-item id="faq-careers">
            <summary>Are internships or placements guaranteed?</summary>
            <p>
              SST describes mandatory industry immersion and an alternative
              supervised project for students who do not secure an internship.
              Career outcomes depend on individual circumstances.{" "}
              <a href="/guides/sst-internships-and-placements">
                Career evidence guide
              </a>
              .
            </p>
          </details>
          <p role="status" data-v2-empty hidden>
            No matching questions. Try different search terms.
          </p>
          <p className="fine">
            Reviewed 20 December 2026. Sources:{" "}
            <a href={sst.officialInfoUrl}>SST admissions</a>,{" "}
            <a href={sstDegree}>certification</a> and{" "}
            <a href={sst.officialFaqUrl}>official FAQ</a>.
          </p>
        </section>
        <OfficialHelp />
        <CommunityCTA />
      </>
    ),
  },
  {
    path: "/exams",
    title: "Engineering entrance exams beyond JEE 2027",
    searchTitle: "Engineering Entrance Exams Other Than JEE 2027",
    modified: "2026-12-22",
    description:
      "Compare Indian engineering admission routes for 2027, including JEE Main, NSET, BITSAT, VITEEE and new-age college entrance tests.",
    body: (
      <>
        <h1>Engineering entrance exams beyond JEE 2027</h1>
        <p className="lead">
          Indian engineering applicants can consider JEE Main alongside
          university-specific tests such as BITSAT and VITEEE, and entrance
          tests for technology-focused colleges such as NSET and NSAT.
        </p>
        <LinkCards
          items={[
            [
              "JEE Main 2027",
              "/exams/jee-main-2027",
              "Dates, scoring and official documents.",
            ],
            ["NSET admission", admission, "Eligibility and intake timeline."],
            [
              "NSET preparation",
              resource,
              "Free mathematics, reasoning and interviews.",
            ],
            ["Exam calendar", "/exams/calendar", "Published exam dates."],
          ]}
        />
        <section className="note" id="exam-alternatives">
          <h2>Which entrance exams can you take besides JEE?</h2>
          <table>
            <caption>
              Example admission routes and official information, checked 22
              December 2026
            </caption>
            <thead>
              <tr>
                <th scope="col">Exam</th>
                <th scope="col">Admission pathway</th>
                <th scope="col">Current information</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">JEE Main</th>
                <td>
                  Engineering admission through participating institutions and
                  eligibility for JEE Advanced.
                </td>
                <td>
                  <a href="/exams/jee-main-2027">2027 guide</a> and{" "}
                  <a href="https://examination.nta.gov.in/exams/jee/">NTA</a>.
                </td>
              </tr>
              <tr>
                <th scope="row">BITSAT</th>
                <td>BITS Pilani first-degree admission route.</td>
                <td>
                  <a href="https://admissions.bits-pilani.ac.in/">
                    Official BITS admissions
                  </a>
                  . Confirm the 2027 application calendar.
                </td>
              </tr>
              <tr>
                <th scope="row">VITEEE</th>
                <td>
                  Engineering admission to VIT institutions through the exam and
                  counselling.
                </td>
                <td>
                  <a href="https://viteee.vit.ac.in/">Official 2027 VITEEE</a>{" "}
                  lists 31 March as its application deadline.
                </td>
              </tr>
              <tr>
                <th scope="row">Scaler NSET</th>
                <td>
                  SST test and interviews, with a published fast-track route for
                  eligible candidates.
                </td>
                <td>
                  <a href={admission}>January 2027 admission guide</a> and{" "}
                  <a href={sst.officialInfoUrl}>Scaler admissions</a>.
                </td>
              </tr>
              <tr>
                <th scope="row">Newton NSAT</th>
                <td>Newton School of Technology admission route.</td>
                <td>
                  <a href="https://www.newtonschool.co/newton-school-of-technology-nst/nsat">
                    Official NSAT 2027 information
                  </a>
                  .
                </td>
              </tr>
              <tr>
                <th scope="row">Polaris PAT</th>
                <td>Polaris School of Technology admission information.</td>
                <td>
                  <a href="https://polariscampus.com/admissions">
                    Official admissions
                  </a>
                  . Confirm dates for the current intake.
                </td>
              </tr>
            </tbody>
          </table>
          <h3>How should you prioritise preparation?</h3>
          <p>
            Keep your JEE and board preparation on schedule, particularly
            physics, chemistry and mathematics. Add institution-specific
            aptitude or interview practice once you understand each test. Record
            separate deadlines, exam fees, eligibility and counselling
            requirements. Compare the exact qualification and total cost in the{" "}
            <a href="/colleges">college decision guide</a> before choosing where
            to apply.
          </p>
          <p>
            For January NSET, use the{" "}
            <a href={resource}>free preparation resources</a> and the{" "}
            <a href="/nset-registration-guide">registration checklist</a>. Check
            each provider for updated rules and dates before making an
            application.
          </p>
        </section>
      </>
    ),
  },
  {
    path: "/exams/calendar",
    title: "JEE Main and NSET exam calendar 2027",
    description:
      "Check published JEE Main Session 1 and Session 2 examination dates and SST January 2027 application milestones.",
    body: (
      <>
        <h1>Exam calendar 2027</h1>
        <p className="lead">
          Current published dates, checked 20 December 2026. Individual test or
          interview slots are assigned by the respective authority.
        </p>
        <div className="note">
          <table>
            <thead>
              <tr>
                <th>Date (IST)</th>
                <th>Milestone</th>
                <th>Time</th>
              </tr>
            </thead>
            <tbody>
              {exams.map(([d, t, time]) => (
                <tr key={t}>
                  <td>{d}</td>
                  <td>{t}</td>
                  <td>{time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Official sources: <a href={nta}>NTA documents</a> and{" "}
          <a href={sst.officialInfoUrl}>SST admissions</a>. Refer to the
          individual admit card and applicant portal for changes.
        </p>
        <a href={admission}>Full SST intake timeline</a>
      </>
    ),
  },
  editorial(
    "/exams/jee-main-2027",
    "JEE Main 2027: dates, marks and preparation",
    "JEE Main Session 1 is scheduled for 20, 21, 22, 23, 24 and 28 January 2027. Paper 1 has 75 questions across physics, chemistry and mathematics.",
    [
      [
        "Exam dates",
        <p>
          Session 2 is scheduled for 2 to 7 April 2027. Confirm your allotted
          date and shift on the official portal. See the{" "}
          <a href="/exams/calendar">exam calendar</a>.
        </p>,
      ],
      [
        "Paper 1 marking scheme",
        <p>
          Each of the three subjects contains 20 multiple-choice and five
          numerical questions. Correct answers score four, incorrect answers
          lose one and unanswered questions score zero. Final answer keys can
          change scoring. Use our <a href={marks}>marks calculator</a>.
        </p>,
      ],
      [
        "Preparation plan",
        <p>
          Use the official syllabus to identify topics, solve a timed paper,
          then review errors by concept and time spent. Revisit weak chapters
          before attempting another timed paper. Compare practice marks only
          against your own prior results. Download the{" "}
          <a href={jeeResourcePath}>
            free Maths Cheat Sheet, 30-day roadmap, planner and error book
          </a>
          .
        </p>,
      ],
      [
        "Chapter-wise PYQs and mock tests",
        <><MathsLinks place="jee_exam"/><p>Use the <a href={jeeResourcePath+"#maths-cheat-sheet"}>Maths Cheat Sheet</a> for a quick formula check before attempting chapter questions.</p><JeePractice /></>,
      ],
      [
        "Percentile and rank",
        <p>
          Percentiles are shift-relative scores. We have no verified historical
          shift dataset for a marks-to-percentile estimate, and 2027 ranks are
          unavailable before results. See{" "}
          <a href="/tools/jee-percentile-predictor">the methodology</a>.
        </p>,
      ],
    ],
    [
      { label: "NTA 2027 information bulletin", url: bulletin },
      { label: "Official documents and syllabus", url: nta },
    ],
  ),
  editorial(
    "/guides/sst-degree-options",
    "Understanding SST's degree pathways",
    "Compare SST's programme certificate with independent IIT Madras and BITS Pilani degree pathways, entry requirements and separate fees.",
    [
      [
        "Direct answer",
        <p>
          SST's certification page recommends independent degrees from IIT
          Madras or BITS Pilani for the CS &amp; AI pathway. Verify your exact
          programme and awarding institution in writing.
        </p>,
      ],
      [
        "Compare pathways",
        <table>
          <thead>
            <tr>
              <th>Item</th>
              <th>IIT Madras BS</th>
              <th>BITS Pilani BSc</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th>Focus</th>
              <td>Data science and applications</td>
              <td>Computer science</td>
            </tr>
            <tr>
              <th>Study</th>
              <td>Online coursework and in-person quizzes</td>
              <td>Online programme and assessments</td>
            </tr>
            <tr>
              <th>Path</th>
              <td>Foundation, diploma, degree levels</td>
              <td>Three-year degree, optional honours year</td>
            </tr>
            <tr>
              <th>Cost</th>
              <td>Separate university fees</td>
              <td>Separate university fees</td>
            </tr>
          </tbody>
        </table>,
      ],
      [
        "SST or an on-campus engineering degree?",
        <>
          <p>SST awards a programme certificate. For the CS &amp; AI pathway, an independent degree requires separate admission, payment and academic progress. Check <a href={sstDegree}>Scaler’s qualification guidance</a> against the university’s own offer.</p>
          <p>The <a href="/guides/bits-pilani-degree-at-sst">online BITS Pilani BSc in Computer Science</a> is distinct from a residential BITS B.E. If you want an on-campus engineering branch, check the <a href="https://admissions.bits-pilani.ac.in/">BITS admissions portal</a> for that route. Confirm which career services each enrolment gives you.</p>
          <p>For an IIT or a conventional engineering college, compare the exact branch and campus. Ask to see a semester of core subjects, lab work and electives. At SST, include time for online coursework, university exams and project reviews in the same week. Compare the <a href="/guides/sst-fees-scholarships">combined cost</a> over the same number of years.</p>
        </>,
      ],
      [
        "Higher education and employment",
        <p>
          Ask the destination university, examination authority or employer
          about its exact qualification requirements. Recognition and admission
          are programme-specific. No foreign equivalence or Woolf pathway is
          confirmed here.
        </p>,
      ],
      [
        "Before accepting an offer",
        <p>
          Ask for written confirmation of admission, assessment location,
          separate fees, exit credentials and timetable overlap. Plan both sets
          of costs with the <a href={cost}>college cost calculator</a>.
        </p>,
      ],
    ],
    [
      { label: "SST certification and pathways", url: sstDegree },
      { label: "IIT Madras BS programme", url: iitm },
      { label: "BITS Pilani computer science", url: bits },
    ],
  ),
  editorial(
    "/guides/sst-fees-scholarships",
    "SST 2027 fees and scholarships",
    "Budget for tuition, admission, indicative hostel and mess charges, separate study costs and refundable deposits before committing to SST.",
    [
      [
        "What does SST cost for 2027?",
        <>
          <p>Scaler’s <a href={sstFees}>four-year schedule</a> totals <strong>₹23.88 lakh for CS &amp; AI</strong> and <strong>₹24.88 lakh for AI &amp; Business</strong>. Both examples use a triple room and meals for three years. A separately awarded university degree costs extra.</p>
          <div className="guide-figures">{[
            ["Admission","₹50,000","₹50,000"],["Year 1 tuition","₹4.5 lakh","₹5 lakh"],["Year 2 tuition","₹5.25 lakh","₹5.5 lakh"],["Year 3 tuition","₹5.25 lakh","₹5.5 lakh"],["Year 4 tuition","₹2.5 lakh","₹2.5 lakh"],["Room and food for 3 years","₹5.88 lakh","₹5.88 lakh"],["Illustrative total","₹23.88 lakh","₹24.88 lakh"]
          ].map(([label,cs,ai])=><div key={label}><strong>{label}</strong><span>CS &amp; AI <b>{cs}</b></span><span>AI &amp; Business <b>{ai}</b></span></div>)}</div>
          <p>For CS &amp; AI, Scaler’s indicative parallel degree estimates bring the example to ₹27.74 lakh with IIT Madras (add ₹3.86 lakh) or ₹28.48 lakh with BITS Pilani (add ₹4.60 lakh). Confirm the university’s fee schedule before relying on these estimates.</p>
          <p>Allow for a ₹25,000 refundable deposit, travel, a laptop, loan interest and fourth-year housing if needed. A larger room or revised mess charges change the total. See the <a href="/guides/sst-hostel-life">room and meal breakdown</a>.</p>
        </>,
      ],
      [
        "Scholarships",
        <p>
          Scaler describes merit and merit-cum-need awards. Prepare family income records if applying for need-based aid. Budget at full price until you have a written award. Ask which tuition components the award covers, its continuation
          conditions, and whether other costs remain payable. An application
          referral discount does not reduce tuition. Review the{" "}
          <a href={sstScholarships}>official scholarship information</a>.
        </p>,
      ],
      [
        "Before payment",
        <p>
          Confirm refund rules, whether any booking payment is credited,
          separate university fees and any financing charges. Use the{" "}
          <a href={cost}>college cost calculator</a> and compare monthly
          affordability.
        </p>,
      ],
    ],
    sstSources,
  ),
  editorial(
    "/guides/sst-parent-guide",
    "SST parent guide: before accepting an offer",
    "Evaluate the qualification, full cost, residency, evidence of career outcomes and alternatives before committing funds.",
    [
      [
        "Qualification",
        <p>
          Request the exact certificate and separate university degree details.
          Review our{" "}
          <a href="/guides/sst-degree-options">degree pathway guide</a>.
        </p>,
      ],
      [
        "Financial commitment",
        <p>
          Collect the complete written fee schedule, scholarship conditions,
          refundable deposit and withdrawal policy. Include other living and
          degree expenses in your <a href={cost}>cost estimate</a>.
        </p>,
      ],
      [
        "Student support and career evidence",
        <p>
          Ask for the current cohort and completion year, verifiable outcomes
          with denominators, residence policies and support contacts. Compare to
          other institutions using the same criteria. Read the{" "}
          <a href="/guides/sst-internships-and-placements">career guide</a> and{" "}
          <a href={review}>student review</a>.
        </p>,
      ],
      [
        "A family meeting before you pay",
        <>
          <details><summary>Ask the student to explain a typical week</summary><p>Put campus classes, independent university work, commute, meals and rest in one timetable. Which deadline moves if two assessments clash?</p></details>
          <details><summary>Ask admissions for the withdrawal calculation</summary><p>Write down a date you might receive another college offer. Request the rupee amount refundable on that date for tuition, housing and the separate degree, plus the repayment timeline.</p></details>
          <details><summary>Ask two current students the same questions</summary><p>Use <a href={sstStudentDirectory}>Scaler’s student directory</a> to find students from different years. Ask what cost surprised them and how they got help when a course became difficult.</p></details>
        </>,
      ],
      [
        "Questions for the admissions team",
        <>
          <p>
            Confirm the exact intake, qualification, refund deadline and any
            unresolved fees before paying.
          </p>
          <OfficialHelp />
        </>,
      ],
    ],
    sstSources,
  ),
  editorial(
    "/guides/sst-hostel-life",
    "SST hostel, food and campus life",
    "SST describes a residential programme in Bengaluru. Accommodation fees and specific arrangements should be checked against your current offer.",
    [
      [
        "What does a year in residence cost?",
        <>
          <p>The <a href={sstFees}>2027 schedule</a> lists ₹1.36 lakh for a triple, ₹1.69 lakh for a double and ₹1.95 lakh for a large double per year. With the optional ₹60,000 annual mess plan, that works out to <strong>₹1.96 lakh, ₹2.29 lakh or ₹2.55 lakh</strong> respectively. Fees can change each year.</p>
          <p>Ask to see the room you would actually occupy. Test the Wi-Fi where you would study, trace the commute and check laundry hours, late entry and medical assistance. Optional bus service costs ₹15,000 per semester. Fourth-year housing is optional and billed separately.</p>
          <p>On a <a href={sstCampus}>campus visit</a>, ask a coding or sports club member how often they meet during assessment weeks. Try a normal mess meal and check whether your dietary needs are covered on weekends.</p>
        </>,
      ],
      [
        "Room and residence",
        <p>
          The official admission page lists triple, double and large-double room
          types, with accommodation fees subject to change. Ask which room is
          confirmed, what is provided, how roommate requests work, and the
          current commute.
        </p>,
      ],
      [
        "Meals",
        <p>
          Scaler describes breakfast, lunch and dinner with vegetarian,
          nonvegetarian and Jain choices, and an optional mess fee determined at
          the beginning of the academic year. Confirm current prices, dietary
          requirements and availability directly.
        </p>,
      ],
      [
        "Campus support",
        <p>
          Ask about study spaces, transport, accessibility, laundry, Wi-Fi,
          visitor policies and emergency contact arrangements. Historic student
          reports may no longer reflect the campus. Check the{" "}
          <a href={sstCampus}>official campus page</a> and speak to current
          students.
        </p>,
      ],
    ],
    sstSources,
  ),
  editorial(
    "/guides/sst-internships-and-placements",
    "SST internships and placement questions",
    "Scaler describes one year of mandatory industry immersion in its programme. A placement outcome or paid internship is not guaranteed by this description.",
    [
      [
        "Industry immersion",
        <p>
          The provider describes industry immersion after the study period, and
          its FAQ describes a supervised project contingency when an internship
          is not secured. Obtain the current cohort curriculum and eligibility
          in writing.
        </p>,
      ],
      [
        "How to read the first batch figures",
        <>
          <p><a href="https://www.scaler.com/school-of-technology/career-outcomes/">Scaler’s career outcomes page</a> reports that 96.3% of eligible first-batch students received at least one internship offer. That denominator excludes anyone deemed ineligible. Ask how many students were eligible, started work and completed a paid internship.</p>
          <p>Scaler reports 76% of the full founding batch placed and ₹20.4 lakh average annual CTC among offer recipients. The ₹33 lakh average covers the top quarter. These are provider-reported figures checked on 31 December 2026. A pre-placement offer (PPO) may arrive before the placement season ends.</p>
          <p>For a realistic budget, ask for the median fixed pay, variable pay, joining conditions and how many interns converted to full-time jobs. A stipend covers the internship period. Annual CTC may include stock or bonuses. Use your own take-home estimate in the <a href="/tools/college-roi-calculator">ROI calculator</a>.</p>
        </>,
      ],
      [
        "Placement evidence",
        <p>
          Ask for actual graduating SST cohort outcomes, the number eligible and
          participating, the measurement date, median compensation and
          definition of placement. We do not have an independently validated
          graduating-cohort report for publishing statistics.
        </p>,
      ],
      [
        "Compare fairly",
        <p>
          Compare curricula, qualifications, learning support and total
          investment. Scaler Academy outcomes belong to a different programme
          and cannot be treated as SST outcomes.
        </p>,
      ],
    ],
    sstSources,
  ),
  {
    path: "/community",
    title: "LifeBeyondJEE student community",
    description:
      "Explore independent student discussions about entrance exams, college options and education planning.",
    body: (
      <>
        <h1>Student community</h1>
        <p className="lead">
          Ask questions, share your experience and connect with peers. Community
          discussions are independent of official admissions.
        </p>
        <CommunityCTA />
        <p>
          For application-specific questions, contact the provider directly.
        </p>
        <OfficialHelp />
      </>
    ),
  },
  {
    path: marks,
    title: "JEE Main 2027 marks calculator",
    description:
      "Calculate expected Paper 1 raw marks by subject using the verified 2027 +4, -1 and zero marking scheme. Free and private.",
    body: <MarksCalculator />,
  },
  ...(["percentile", "rank", "college"] as const).map((kind) => ({
    path:
      kind === "college"
        ? "/tools/college-predictor"
        : `/tools/jee-${kind}-predictor`,
    title:
      kind === "college"
        ? "College predictor: historical cutoff methodology"
        : `JEE Main ${kind} predictor: methodology and data status`,
    description: `Learn the official ${kind} methodology, required data and limits. Estimates are withheld until the historical dataset is verified.`,
    body: <PendingPrediction kind={kind} />,
    toolPending: true,
  })),
  {
    path: "/application-discounts",
    title: "Application discounts and referral codes",
    modified: "2026-12-22",
    description:
      "Find relevant referral information for eligible Scaler NSET applications and Delta Education preparation courses, with transparent terms.",
    body: (
      <>
        <h1>Application discounts</h1>
        <p className="lead">
          For students who have chosen to apply or purchase. Check eligibility
          and the final amount directly with the provider.
        </p>
        <LinkCards
          items={[
            [
              "Scaler NSET referral code",
              "/" + sst.slug,
              "Application fee and eligibility.",
            ],
            [
              "Delta Education referral code",
              "/" + delta.slug,
              "Eligible preparation course discounts.",
            ],
          ]}
        />
        <section className="note">
          <h2>What should you check before paying an application fee?</h2>
          <p>
            Confirm the provider and intake, the base fee or course price, and
            the final amount shown in its payment portal. An application
            discount relates to that individual transaction. College tuition
            scholarships have separate criteria and should be documented in the
            admission offer before you rely on them in your budget.
          </p>
          <p>
            Eligible Scaler NSET learner referrals may reduce the application
            fee. Delta Education's separate programme applies to eligible
            preparation course purchases. If a referral reduction does not
            appear, confirm the current terms with the provider before paying.
            Use the{" "}
            <a href="/tools/fee-savings-calculator">fee savings calculator</a>{" "}
            to check the arithmetic and the{" "}
            <a href={resource}>free NSET resources</a> to decide whether paid
            preparation is useful for you.
          </p>
        </section>
        <p>
          <a href="/referral-disclosure">Referral disclosure</a>
        </p>
      </>
    ),
  },
];
