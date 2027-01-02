import { StudyPlanner, CommunityCTA } from "./content-v2";
import archiveResources from "./archive-resources.json";
import {
  ResourceFilters,
  Checklist,
  DeltaFinder,
  OfficialHelp,
  Share,
} from "./interactive";
import { ArrowRight, BookOpen, ExternalLink, Play } from "lucide-react";
import type { ReactNode } from "react";
import {
  admission,
  pattern,
  registration,
  faq,
  pdf,
  review,
  delta,
  money,
  showsCode,
  state,
  sst,
} from "./model";
import { MentorshipSection } from "./mentorship";
import { NSETExamFormat, NSETVideoCards, NSETAdmissionSteps } from "./nset-update";

export const resourceHubPath = "/nset-preparation-resources";
export const resourceReviewDate = "2026-12-19";

type Resource = {
  id: string;
  title: string;
  creator: string;
  href: string;
  kind: "video" | "guide" | "pdf" | "recording";
  description: string;
  duration?: number;
  year?: number;
  context?: string;
};

function video(
  id: string,
  title: string,
  creator: string,
  duration: number,
  year: number,
  description: string,
  context: string,
): Resource {
  return {
    id,
    title,
    creator,
    duration,
    year,
    description,
    context,
    kind: "video",
    href: "https://www.youtube.com/watch?v=" + id,
  };
}

const khan = "Khan Academy India - English";
const scaler = "Scaler School of Technology";
const generalMath = "General mathematics · Foundation";
const generalReasoning = "General aptitude · Not NSET-specific";
const historicInterview = "Historical interview format · Check 2027 process";

export const resourceGroups: {
  id: string;
  title: string;
  description: string;
  items: Resource[];
}[] = [
  {
    id: "mathematics",
    title: "Mathematics",
    description:
      "Build concept confidence before doing mixed questions. These free lessons cover topics on the NSET 2027 syllabus.",
    items: [
      video(
        "Zryrco_IrsA",
        "Intro to Combinations | Permutations and Combinations | Grade 11 | Math | Khan Academy",
        khan,
        417,
        2025,
        "Learn to distinguish selecting objects from arranging them. Try a new combination problem afterwards.",
        generalMath,
      ),
      video(
        "y0YQKrBWM-c",
        "All about Events (overview) | Probability | Grade 11 | Math | Khan Academy",
        khan,
        676,
        2025,
        "Review outcomes and events before moving to probability calculations.",
        generalMath,
      ),
      video(
        "ju3jthAPw2I",
        "Quadratic equations word problem: box dimensions | Math | Khan Academy (IN accent)",
        khan,
        334,
        2026,
        "Practise translating a geometry situation into an equation and checking which root makes sense.",
        generalMath,
      ),
      {
        id: "math-syllabus",
        title: "NSET 2027 mathematics topics",
        creator: "LifeBeyondJEE",
        href: pattern + "#part-2",
        kind: "guide",
        description:
          "Checklist for algebra, sequences, number theory, geometry, probability and other official mathematics topics.",
      },
    ],
  },
  {
    id: "logical-reasoning",
    title: "Logical reasoning",
    description:
      "Draw the constraints, eliminate contradictions, and explain your conclusion. General aptitude lessons can help build these transferable skills.",
    items: [
      video(
        "GYe98jwCn7g",
        "Seating Arrangement - Tricks & Shortcuts for 2026 - 2027 Placement tests, Job Interviews & Exams",
        "CareerRide",
        3486,
        2017,
        "Try the arrangements in a grid before comparing the worked methods. The original upload is from 2017 despite the refreshed title.",
        generalReasoning,
      ),
      video(
        "knFLfSr35wU",
        "Syllogism - Tricks & Shortcuts for 2026 - 2027 Placement tests, Job Interviews & Exams",
        "CareerRide",
        5091,
        2017,
        "Practise reasoning from statements and checking whether a conclusion must follow. Originally uploaded in 2017.",
        generalReasoning,
      ),
      video(
        "x0WkptLF6oE",
        "Direction Sense Test - Tricks & Shortcuts for 2026 - 2027 Placement tests, Job Interviews & Exams",
        "CareerRide",
        3065,
        2017,
        "Draw routes and track turns with arrows. Originally uploaded in 2017; use it for general problem-solving.",
        generalReasoning,
      ),
      {
        id: "reasoning-syllabus",
        title: "NSET 2027 logical reasoning topics",
        creator: "LifeBeyondJEE",
        href: pattern + "#part-3",
        kind: "guide",
        description:
          "Review arrangements, series, statements, data interpretation, puzzles and applied arithmetic.",
      },
    ],
  },
  {
    id: "practice-questions",
    title: "Practice questions",
    description:
      "Attempt problems before watching solutions. Track whether errors come from concepts, calculations, misreading or time pressure.",
    items: [
      {
        id: "six-worked-questions",
        title: "Six original NSET-style practice questions with solutions",
        creator: "LifeBeyondJEE",
        href: pattern + "#part-4",
        kind: "guide",
        description:
          "Try mathematics and reasoning examples, including typed responses and a multi-select item. Independent practice, not actual exam questions.",
      },
      video(
        "vFp0BkWQUlY",
        "Finding number of combinations | Permutations and Combinations | Grade 11 | Math | Khan Academy",
        khan,
        469,
        2025,
        "Pause and attempt each selection problem, then compare your answer with the worked example.",
        generalMath,
      ),
      video(
        "aaegTVuOq44",
        'The ONLY "35 questions" you need before NSET 2026 | Scaler School of Technology',
        "Shrimay Somani",
        17491,
        2026,
        "Optional long problem-solving session. Work on a few problems at a time; the original title is the creator's, and the session does not establish what will appear on the 2027 exam.",
        "Historical NSET 2026 practice · Creator may include promotions",
      ),
    ],
  },
  {
    id: "exam-preparation",
    title: "Exam preparation",
    description:
      "Start from the current official syllabus and plan a timed practice session. Use older guidance for preparation strategies, not current intake rules.",
    items: [
      {
        id: "official-2027-pdf",
        title: "NSET 2027 Preparation Guide",
        creator: scaler,
        href: pdf,
        kind: "pdf",
        description:
          "Official seven-page PDF covering the exam format, mathematics and logical reasoning syllabus, and preparation advice.",
      },
      {
        id: "seven-day-plan",
        title: "Seven-day NSET preparation plan",
        creator: "LifeBeyondJEE",
        href: pattern + "#part-5",
        kind: "guide",
        description:
          "Allocate concept revision, mixed exercises, a timed mock and a final review to separate days.",
      },
      video(
        "aLYAd0AxPbg",
        "How to prepare for Scaler NSET 2026? (Official Video)",
        scaler,
        1093,
        2026,
        "Use the programme director's preparation advice and discussion of exam strategies. Follow the 2027 PDF for the present paper format.",
        "Historical NSET 2026 guidance",
      ),
      {
        id: "registration-guide",
        title: "NSET registration, eligibility and dates",
        creator: "LifeBeyondJEE",
        href: admission,
        kind: "guide",
        description:
          "Check the current intake timeline and eligibility before paying or choosing an admission route.",
      },
    ],
  },
  {
    id: "interviews",
    title: "Interview preparation",
    description:
      "Explain a solution aloud, show how you check it and prepare to discuss a genuine project. Older interviews illustrate communication and reasoning; the current 2027 admissions page governs the process.",
    items: [
      video(
        "A_-QFzUgEM4",
        "SST Personal Interview Process/Guide 2025",
        scaler,
        1223,
        2025,
        "This video is linked on the current Scaler admissions page. Use it to understand interview preparation while checking the current AI and human-round instructions.",
        historicInterview,
      ),
      video(
        "bu3_Pxer5bk",
        "NSET Interview Experience by Selected Students - Part 1",
        scaler,
        1912,
        2024,
        "Observe how a student communicates their approach. The creator identifies the example as based on the 2023–24 syllabus.",
        "Historical 2023–24 syllabus example",
      ),
      video(
        "XSEMmL6RekQ",
        "NSET Interview Experience by Selected Students - Part 2",
        scaler,
        1012,
        2024,
        "A second historical interview demonstration. Pause before the answer and explain your own approach.",
        "Historical 2023–24 syllabus example",
      ),
      video(
        "SgjUjPlV0Qc",
        "How to prepare for Scaler AI & Human Interviews | Scaler School Of Technology | Scaler NSET 2026",
        "Delta Education",
        333,
        2026,
        "Short overview of interview preparation from Delta Education. The publisher also sells preparation programmes.",
        "Historical NSET 2026 guidance · Creator may include promotions",
      ),
    ],
  },
];

for(const item of archiveResources){const group=resourceGroups.find(g=>g.id===item.group);if(group)group.items.push({...item,kind:item.kind as Resource["kind"]});}

function durationLabel(seconds: number) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  return [
    hours ? String(hours) : null,
    hours ? String(minutes).padStart(2, "0") : String(minutes),
    String(seconds % 60).padStart(2, "0"),
  ]
    .filter((part) => part !== null)
    .join(":");
}

function ResourceCard({
  resource,
  category,
}: {
  resource: Resource;
  category: string;
}) {
  const Icon = ["video","recording"].includes(resource.kind) ? Play : BookOpen;
  const external = resource.href.startsWith("https://");
  return (
    <li
      className="resource-entry"
      data-resource-entry
      data-duration={resource.duration ?? 0}
    >
      <div className="resource-entry-icon" aria-hidden="true">
        <Icon />
      </div>
      <div className="resource-entry-body">
        <div className="resource-meta">
          <span>
            {resource.kind === "video"
              ? "Free video"
              : resource.kind === "recording" ? "Historical recording" : resource.kind === "pdf"
                ? "Official PDF"
                : "Free guide"}
          </span>
          {resource.duration !== undefined && (
            <span>{durationLabel(resource.duration)}</span>
          )}
          {resource.year && <span>{resource.year}</span>}
        </div>
        <h3>
          <a
            href={resource.href}
            data-resource-id={resource.id}
            data-resource-category={category}
            data-resource-kind={resource.kind}
          >
            {resource.title} {external && <ExternalLink aria-hidden="true" />}
          </a>
        </h3>
        <p className="resource-creator">By {resource.creator}</p>
        <p>{resource.description}</p>
        {resource.context && (
          <p className="resource-context">{resource.context}</p>
        )}
        <div className="actions resource-actions">
          <button type="button" data-saved aria-pressed="false">
            Save
          </button>
          <button type="button" data-done aria-pressed="false">
            Mark complete
          </button>
          {resource.kind === "video" && resource.href.includes("v=") && (
            <button
              type="button"
              data-video={new URL(resource.href).searchParams.get("v") ?? ""}
            >
              Watch here
            </button>
          )}
        </div>
      </div>
    </li>
  );
}

export const deltaCourseLinks = [
  {
    name: "Elevate",
    description:
      "For interview practice: two AI and two live one-to-one human mock interviews listed.",
    url: "https://www.thedelta.co.in/programmes/0b50690e-a69a-4814-a22f-bba66f54e9ef",
  },
  {
    name: "Achiever",
    description:
      "Adds 15 NSET-pattern mock tests, future season tests and a pre-exam live speed workshop to Elevate.",
    url: "https://www.thedelta.co.in/programmes/9a7f47f6-ca4f-4dd3-8fe8-caaf8b82022c",
  },
  {
    name: "Elite",
    description:
      "Adds full recorded syllabus lectures, topic-wise practice sheets and twice-weekly live doubt-solving with mentors to Achiever.",
    url: "https://www.thedelta.co.in/programmes/33aef261-f9bc-47c0-a4a0-e18297490021",
  },
] as const;

function DeltaOption({ copyDelta }: { copyDelta: ReactNode }) {
  const published = showsCode(state(delta));
  return (
    <section className="resource-support note" aria-labelledby="delta-support">
      <h2 id="delta-support">
        <a href={delta.officialInfoUrl} data-resource-id="delta-official-site" data-resource-category="structured-preparation" data-resource-kind="guide">Delta Education</a> for structured NSET preparation
      </h2>
      <p>
        Delta Education is an independent, student-founded preparation provider
        for NSET and other new-age engineering entrance exams. Its paid courses
        cover mathematics, logical reasoning, timed mock tests and interview
        preparation, with live sessions and mentor feedback depending on the
        course. Delta says its team has gone through the SST selection process
        themselves and helps conduct mock interviews and review application essays.
      </p>
      <h3>Who founded Delta Education and who mentors students?</h3>
      <p>Delta's official website introduces five co-founders from Scaler School of Technology. Their published roles are:</p>
      <ul>
        <li><strong>Sourashis Sarkar</strong>, Co-founder and CEO. Delta describes him as an ICPC regionalist and former SST teaching assistant.</li>
        <li><strong>Krishna Patidar</strong>, Co-founder and CTO. He builds Delta's learning platform.</li>
        <li><strong>Shreshtha Sharma</strong>, Co-founder and Head of Operations. She manages its operations.</li>
        <li><strong>Shrimay Somani</strong>, Co-founder and Head of Growth. He also produces college and admissions videos, including on Delta's channels.</li>
        <li><strong>Hemkesh Kantawala</strong>, Co-founder and Head of Finance. His published background includes serving on SST's student council.</li>
      </ul>
      <p>Delta says its mentors are SST students who have cleared the selection process. The public team profiles do not specify which person teaches every subject or how individual mentors are assigned. Ask Delta about the instructor and availability for your chosen course.</p>
      <p className="fine">Team and course details are based on the <a href={delta.officialInfoUrl}>official Delta website</a>, reviewed <time dateTime="2026-12-20">20 December 2026</time>. Delta states that it operates independently of the colleges for which it offers preparation.</p>
      <h3>Which course should you choose?</h3>
      <ul className="resource-course-list">
        {deltaCourseLinks.map((course) => (
          <li key={course.name}>
            <a
              href={course.url}
              data-resource-id={course.name.toLowerCase() + "-course"}
              data-resource-category="structured-preparation"
              data-resource-kind="course"
            >
              {course.name}
            </a>
            <span>{course.description}</span>
          </li>
        ))}
      </ul>
      <p>Try Delta's <a href="https://www.youtube.com/@DeltaEducation-18" data-resource-id="delta-free-channel" data-resource-category="structured-preparation" data-resource-kind="video">free public lessons on YouTube</a> before deciding whether a paid programme is right for you. Check the individual course page for the current instructor, access period and exact inclusions.</p>
      {published && (
        <div className="resource-discount">
          <h3>{money(delta.discount!)} off eligible Delta courses</h3>
          <p>
            The referral programme terms supplied by our founder on 20 December 2026 list ₹500 off each eligible Delta course. Confirm the current terms and final discount at checkout before paying.
          </p>
          {copyDelta}
          <div className="actions">
            <a
              className="button"
              href={delta.referralUrl!}
              rel="sponsored noopener"
              data-referral-offer={delta.id}
              data-referral-status={state(delta)}
              data-placement="resource_hub"
            >
              Compare courses on Delta <ArrowRight />
            </a>
            <a href={"/" + delta.slug}>Delta Education referral code and fees</a>
          </div>
        </div>
      )}
      <p className="fine">
        LifeBeyondJEE may earn a{" "}
        <a href="/referral-disclosure">referral commission</a> if you use our
        code. You do not need a paid course to use the free resources here.
      </p>
    </section>
  );
}

export function ResourceHub({ copyDelta }: { copyDelta: ReactNode }) {
  return (
    <>
      <section className="resource-intro">
        <span className="resource-kicker">JANUARY INTAKE · NSET 10 JANUARY</span>
        <h1>NSET 2027: complete free preparation guide</h1>
        <p className="lead">
          Get the new exam pattern, free study material, current admissions process, practice questions and interview guidance.
        </p>
        <p className="fine">
          2027 exam and admissions content updated <time dateTime="2026-12-28">28 December 2026</time>. Existing library links last reviewed <time dateTime={resourceReviewDate}>19 December 2026</time>.
        </p>
        <div className="resource-current">
          <div>
            <strong>90 minutes</strong>
            <span>Online proctored test</span>
          </div>
          <div>
            <strong>25 questions</strong>
            <span>9 MCQs + 16 typed</span>
          </div>
          <div>
            <strong>100 marks</strong>
            <span>56 Maths + 44 LR</span>
          </div>
        </div>
        <p>
          For the January 2027 intake, Scaler lists the application deadline as
          9 January at 11:59 pm and NSET on 10 January. Current eligibility
          includes a birth date on or after 1 July 2007 and at least 60% in
          Class XII Mathematics. Check{" "}
          <a href={sst.officialInfoUrl}>official admissions requirements</a>{" "}
          before applying. If you have decided to register, see the <a href={"/" + sst.slug}>NSET referral code and eligible application fee discount</a>.
        </p>
        <div className="actions">
          <a
            className="button"
            href={pdf}
            data-resource-id="official-2027-pdf"
            data-resource-category="exam-preparation"
            data-resource-kind="pdf"
          >
            Open official preparation PDF <ExternalLink />
          </a>
          <a href="#mathematics">
            Browse the free resources <ArrowRight />
          </a>
        </div>
        <nav className="nset-quick-nav" aria-label="Guide sections"><a href="#exam-format">Exam pattern</a><a href="#latest-videos">Latest videos</a><a href="#admission-process">Admission steps</a><a href="#mathematics">Free lessons</a><a href="#interview-practice">Interviews</a></nav>
      </section>
      <NSETExamFormat compact />
      <NSETVideoCards />
      <section className="note" id="admission-process"><h2>How the 2027 admission process works</h2><NSETAdmissionSteps/><a href={admission}>All eligibility and admission dates <ArrowRight size={16}/></a></section>
      <section className="note" id="how-to-prepare-for-nset">
        <h2>How to prepare for Scaler NSET 2027</h2>
        <p>Start with the <a href={pdf}>official NSET preparation guide</a> and take a timed diagnostic covering mathematics and logical reasoning. Spend the next study sessions correcting mistakes, then attempt a fresh timed paper. Practise explaining each solution aloud for interview preparation. LifeBeyondJEE's free lesson library, study planner and interview exercises are available without registration.</p>
        <h3>Try a short original diagnostic</h3>
        <p>These are independent practice exercises, not official NSET questions. Try each before opening the explanation.</p>
        <details><summary>Mathematics: A price increases by 20% and then decreases by 20%. What is the net percentage change?</summary><p>Start with ₹100. The first change gives ₹120, and the second gives ₹96. The net change is a 4% decrease because the two percentages use different bases.</p></details>
        <details><summary>Mathematics: Two fair six-sided dice are rolled. What is the probability that their sum is 9?</summary><p>There are 36 equally likely ordered outcomes. The four favourable outcomes are (3,6), (4,5), (5,4), and (6,3). The probability is 4/36 = 1/9.</p></details>
        <details><summary>Logical reasoning: All coders in a club are students. Some students play chess. Must any coder play chess?</summary><p>No. The chess-playing students could all be outside the coder subgroup. Draw two sets within the student group to see why the overlap is not guaranteed.</p></details>
        <p>Record which errors came from concepts, arithmetic or interpretation. Use the <a href="#mathematics">mathematics library</a>, <a href="#logical-reasoning">reasoning resources</a> and <a href="#interview-practice">interview practice</a> to address those gaps.</p>
        <p>If free practice reveals a need for structured instruction or individual feedback, compare the <a href={"/" + delta.slug}>Delta Education NSET preparation courses and DEEP2894 referral eligibility</a>. The founder's listed benefit is ₹500 off eligible courses, subject to checkout verification. We may earn a commission when a referral qualifies.</p>
      </section>
      <StudyPlanner />
      <section className="note"><h2>Free practice from Scaler and Delta</h2><p>Registered applicants should first use their official SST dashboard mock and previous papers. Shrimay Somani also recommends free lessons and mocks in <a href={delta.officialInfoUrl}>Delta Education’s free preparation section</a>, relevant JEE Main mathematics PYQs, and aptitude-style reasoning practice. Verify the current test format and do not treat older mock questions or creator recommendations as the actual 2027 paper.</p><a href="https://www.youtube.com/@DeltaEducation-18">More free lessons on Delta’s YouTube channel</a></section>
      <ResourceFilters topics={resourceGroups} />
      <nav className="resource-jump" aria-label="Resource topics">
        {resourceGroups.map((group) => (
          <a
            key={group.id}
            href={"#" + group.id}
            data-resource-id={"jump-" + group.id}
            data-resource-category={group.id}
            data-resource-kind="topic"
          >
            {group.title}
          </a>
        ))}
      </nav>
      {resourceGroups.map((group) => (
        <section
          key={group.id}
          className="resource-group"
          id={group.id}
          aria-labelledby={group.id + "-heading"}
        >
          <h2 id={group.id + "-heading"}>{group.title}</h2>
          <p>{group.description}</p>
          <ul className="resource-grid">
            {group.items.map((resource) => (
              <ResourceCard
                key={resource.id}
                resource={resource}
                category={group.id}
              />
            ))}
          </ul>
          {group.id === "practice-questions" && (
            <div className="resource-drill">
              <h3>Try these three quick questions</h3>
              <p>
                Independent practice written for this hub. Attempt each before
                opening its solution.
              </p>
              <details data-resource-solution="linear-equation">
                <summary>Maths: If 3x + 7 = 22, what is x?</summary>
                <p>
                  Subtract 7 from both sides: 3x = 15. Divide by 3.{" "}
                  <strong>x = 5.</strong>
                </p>
              </details>
              <details data-resource-solution="direction-sense">
                <summary>
                  Reasoning: You walk 6 km east, then 8 km north. How far are
                  you from the start?
                </summary>
                <p>
                  The shortest distance is the hypotenuse: √(6² + 8²) = √100 ={" "}
                  <strong>10 km.</strong>
                </p>
              </details>
              <details data-resource-solution="probability">
                <summary>
                  Maths: A fair die is rolled once. What is the probability of
                  rolling a number greater than 4?
                </summary>
                <p>
                  Two of the six outcomes qualify, 5 and 6. The probability is
                  2/6 = <strong>1/3.</strong>
                </p>
              </details>
            </div>
          )}
          {group.id === "interviews" && (
            <div className="resource-drill" id="interview-practice">
              <h3>Free AI and human interview practice checklist</h3>
              <p>These are original exercises for explaining your thinking. They are practice prompts, not questions from a live NSET interview. Scaler describes AI and human interview stages in its <a href={sst.officialInfoUrl}>official admission process</a>.</p>
              <ol>
                <li><strong>Introduction (60 seconds).</strong> Explain why you are interested in the programme, one specific activity that shaped your interests and what you hope to learn.</li>
                <li><strong>AI-style explanation (90 seconds).</strong> Record yourself answering: Why does the shortest route from a point 6 km east and 8 km north have length 10 km? State the assumption that the directions are perpendicular, show the calculation and check the units.</li>
                <li><strong>Human-style follow-up.</strong> Explain why the same answer would change if the two paths met at a different angle. Describe what information you would need and how you would find the distance.</li>
                <li><strong>Review your answer.</strong> Check that you answered the question directly, stated an assumption, explained your steps and interrupted yourself when a calculation looked wrong. Repeat without reading a script.</li>
              </ol>
              <p>If you want feedback from another person, compare <a href={"/" + delta.slug}>Delta's interview practice tiers</a> or explore <a href="/mentorship">independent student mentoring</a>. Features and availability depend on the chosen course or session.</p>
            </div>
          )}
          {group.id === "exam-preparation" && (
            <p className="resource-tip">
              Scaler tells registered applicants to find the official sample
              test and additional material in their dashboard after selecting an
              NSET slot. The links above are public resources. See the{" "}
              <a href={registration}>registration checklist</a> or{" "}
              <a href={faq}>NSET FAQs</a> if you need the applicant workflow.
            </p>
          )}
        </section>
      ))}
      <section className="note">
        <h2>Official historical foundation course archive</h2><p>Individual public documents and recording file listings from Scaler’s 2024 foundation archive are grouped above. Historical practice supplements the current 2027 syllabus. Recording playback and actual runtime were not verified.</p>
        <a href="https://www.scaler.com/event/nset-foundation-course-resource-hub-batch-2/">
          Open Scaler�s foundation course archive
        </a>
      </section>
      <Checklist plan />
      <DeltaFinder />
      <DeltaOption copyDelta={copyDelta} />
      <OfficialHelp />
      <CommunityCTA />
      <Share />
      <MentorshipSection placement="resource_hub" />
      <section className="note resource-editorial">
        <h2>How we choose resources</h2>
        <p>
          We select freely accessible lessons for syllabus relevance, clear
          explanations and the opportunity to practise. General aptitude lessons
          and previous-intake videos are labelled accordingly. External creators
          retain ownership and may promote their own products. Their inclusion
          does not imply an affiliation or guarantee an exam outcome.
        </p>
        <p>
          Use the current official admissions page for requirements, the{" "}
          <a href={pattern}>NSET guide</a> for the full syllabus and the{" "}
          <a href={review}>SST student review</a> for college-cost context. Our{" "}
          <a href="/editorial-policy">editorial policy</a> explains how we check
          sources. <a href="/contact">Report an outdated link</a>.
        </p>
      </section>
    </>
  );
}
