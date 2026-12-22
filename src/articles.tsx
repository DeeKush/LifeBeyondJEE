import {
  admission,
  pattern,
  registration,
  review,
  faq,
  sst,
  delta,
  pdf,
  sstProgramme,
  sstFees,
  sstScholarships,
  sstDegree,
  sstCampus,
  sstStudentDirectory,
} from "./model";
import type { ReactNode } from "react";
export const articles: {
  path: string;
  title: string;
  category: string;
  description: string;
  modified?: string;
  sources: { label: string; url: string }[];
  sections: [string, ReactNode][];
}[] = [
  {
    path: admission,
    modified: "2026-12-22",
    title: "Scaler NSET 2027 registration, eligibility and dates",
    category: "Admissions",
    description:
      "For the January intake, Scaler lists 9 January 2027 at 11:59 pm as the application deadline and 10 January as the NSET test date.",
    sources: [
      { label: "2027 SST admissions", url: sst.officialInfoUrl },
      { label: "2027 NSET preparation guide (PDF)", url: pdf },
      { label: "Scaler FAQs", url: sst.officialFaqUrl! },
      { label: "2027 fee structure", url: sstFees },
      { label: "Scholarships", url: sstScholarships },
      { label: "Official SST student directory", url: sstStudentDirectory },
    ],
    sections: [
      [
        "Who can apply?",
        <p>
          The <a href={sst.officialInfoUrl}>2027 SST admissions page</a>{" "}
          specifies a birth date of 1 July 2007 or later and at least 60% in
          Class XII Mathematics from a recognised board. Check your maths mark
          separately from your aggregate. Ask admissions about equivalent grades
          or pending results.
        </p>,
      ],
      [
        "Application steps",
        <ol>
          <li>
            Open the current intake on Scaler’s site. Match the programme name
            and dates with your plans.
          </li>
          <li>
            Enter your academic history and activities. Choose an achievement
            you can explain in detail.
          </li>
          <li>
            Review the <a href={"/" + sst.slug}>NSET application fee and Scaler referral code</a> and save
            your payment confirmation.
          </li>
          <li>
            Prepare a video essay about your interest in the programme. Follow
            the dashboard prompts to schedule your test and interviews.
          </li>
        </ol>,
      ],
      [
        "Selection routes",
        <>
          <p>The standard route uses the <a href={pattern}>NSET</a> for shortlisting. The 2027 admissions page also lists fast-track eligibility for JEE Main overall at 92 percentile or above, Mathematics or Physics at 95 percentile or above, or an SAT score of at least 1430.</p>
          <p>Fast-track applicants may proceed to interviews if eligible. Scaler describes a first interview with an AI interviewer and a second with a working technology professional. Confirm your route in the dashboard before skipping any test. Clearing a stated threshold does not guarantee selection.</p>
        </>,
      ],
      [
        "January timeline",
        <>
          <table>
            <caption>January 2027 intake, checked 22 December 2026 (IST)</caption>
            <thead><tr><th scope="col">Milestone</th><th scope="col">Date</th></tr></thead>
            <tbody>
              <tr><th scope="row">Application deadline</th><td>9 Jan, 11:59 pm</td></tr>
              <tr><th scope="row">NSET</th><td>10 Jan</td></tr>
              <tr><th scope="row">Result</th><td>12 Jan</td></tr>
              <tr><th scope="row">Interviews from</th><td>13 Jan</td></tr>
              <tr><th scope="row">Final offer</th><td>16 Jan</td></tr>
            </tbody>
          </table>
          <p>Dates may change. Confirm the official intake and your individual invitation. The current application fee is ₹1,000 before any applicable learner referral reduction. Use the <a href={registration}>registration checklist and application troubleshooting guide</a> and <a href={pattern}>2027 preparation guide</a> to plan your next steps.</p>
        </>,
      ],
      [
        "Scholarships and costs",
        <>
          <p>Scaler describes merit-based scholarships assessed on academic results and achievements, as well as merit-cum-need-based support for qualifying financial circumstances. The current FAQ states that the latter considers families earning under ₹5 lakh annually and requires supporting evidence. Scholarship awards are subject to evaluation and apply to tuition fees; they are separate from a referral discount on the application fee.</p>
          <p>Speak with current students through the <a href={sstStudentDirectory}>official SST student directory</a> to ask about day-to-day study and living arrangements.</p>
          <p>Check the <a href={sstScholarships}>current scholarship criteria</a> and fill out the official dashboard profile. Read our <a href={review}>SST student review and cost breakdown</a> before comparing offers.</p>
        </>,
      ],
    ],
  },
  {
    path: pattern,
    title: "NSET 2027 syllabus, exam pattern & preparation guide",
    category: "Preparation",
    description:
      "Explore the official NSET 2027 syllabus and 90-minute, 100-mark pattern, with six original practice questions, a seven-day study plan and the official PDF.",
    sources: [
      { label: "Official 2027 NSET preparation guide (PDF)", url: pdf },
      { label: "2027 SST admissions", url: sst.officialInfoUrl },
      { label: "Scaler FAQs and applicant practice toolkit", url: sst.officialFaqUrl! },
    ],
    sections: [
      ["How I prepared for NSET", <><p className="fine">Deepak Kushwaha, current SST student</p><p>I had already prepared for JEE, so my NSET preparation focused mainly on previous-year questions and Scaler-provided resources. The AI and human interviews were the stages I was most curious about. I recommend practising how you explain your thought process aloud, as well as solving questions under time pressure.</p><p>I was unaware of paid coaching options and did not use one. Explore <a href="/nset-preparation-resources">free NSET preparation materials</a> first, and decide whether you would benefit from extra interview practice or one-to-one feedback.</p></>],

      [
        "Question format",
        <>
          <p>The National Scholarship &amp; Entrance Test (NSET) 2027 is an online proctored test lasting 90 minutes. Scaler's <a href={pdf}>official NSET 2027 preparation guide (PDF)</a> specifies 100 marks across Mathematics and Logical Reasoning.</p>
          <table>
            <caption>Official NSET 2027 exam pattern (guide, page 4)</caption>
            <thead><tr><th scope="col">Section</th><th scope="col">Marks</th><th scope="col">Weight</th></tr></thead>
            <tbody>
              <tr><th scope="row">Mathematics</th><td>56</td><td>56%</td></tr>
              <tr><th scope="row">Logical Reasoning</th><td>44</td><td>44%</td></tr>
              <tr><th scope="row">Total</th><td>100</td><td>100%</td></tr>
            </tbody>
          </table>
          <p>Expect typed responses and multiple-choice items with five options; an item may have several correct answers. The PDF does not specify the number of questions, the exact marking rules or cutoffs. Follow the instructions in your current test dashboard.</p>
          <div className="note">
            <strong>Which exam duration should I follow?</strong>
            <p>Scaler's 2026 SST brochure described a 120-minute exam, while the current 2027 admissions page and 2027 preparation PDF both state 90 minutes. Use the current intake's rules and your test invitation.</p>
            <a href={pdf}>Read the official 2027 PDF</a>
          </div>
        </>,
      ],
      [
        "Mathematics",
        <>
          <p>Mathematics contributes 56 marks. Group the topics from the official guide (pages 4–5) by the type of problem you need to solve. These groups are our study organisation; Scaler has not published individual topic weights in the PDF.</p>
          <ul className="syllabus-topics">
            <li><strong>Algebra and sequences.</strong> Linear and quadratic equations, inequalities, absolute value, arithmetic and geometric progressions, exponentials and logarithms.</li>
            <li><strong>Functions and geometry.</strong> Function graphs, coordinate geometry, distance, lines, triangles, circles, area and volume.</li>
            <li><strong>Number skills.</strong> Number theory, modular arithmetic and remainders; ratios, proportions, averages, mixtures and alligation.</li>
            <li><strong>Counting and uncertainty.</strong> Permutations, combinations, sets, probability and statistics.</li>
          </ul>
          <p>Start each topic by writing the relevant formula and solving a simple example. Then practise mixed items without knowing which formula applies. Review mistakes involving signs, units, constraints and rounding.</p>
        </>,
      ],
      [
        "Logical reasoning",
        <>
          <p>Logical Reasoning contributes 44 marks. The guide includes both deduction and applied numerical reasoning.</p>
          <ul className="syllabus-topics">
            <li><strong>Arrangements and relationships.</strong> Ranking, seating, directions, family trees, clocks and calendars, multi-step puzzles.</li>
            <li><strong>Patterns and codes.</strong> Input-output rules, analogies, odd-one-out items, coding and decoding, series, cubes and dice, figure sequences.</li>
            <li><strong>Statements and data.</strong> Assumptions, conclusions, possible actions, truth-teller puzzles and binary conditions, syllogisms, sufficiency, Venn diagrams, caselets and sets, tables, pie, bar and line charts.</li>
            <li><strong>Applied arithmetic.</strong> Simple and compound interest, percentages, profit and loss, speed, distance and time, and work-rate problems.</li>
          </ul>
          <p>Sketch a grid for arrangements, show changes in direction with arrows, and translate conditions into short rules. For charts, check units and the denominator before calculating percentages.</p>
        </>,
      ],
      [
        "Six original practice questions with solutions",
        <>
          <p>These examples were written for LifeBeyondJEE to illustrate syllabus topics. They are independent practice questions and are not actual NSET papers or recalled exam items.</p>
          <p>
            <strong>Maths.</strong> A study group grows by 25%, then shrinks by
            20% of its larger size. If 40 students remain, how many started?
          </p>
          <details>
            <summary>Show solution</summary>
            <p>
              Multiply the original size by 1.25 and then 0.80. The product is
              1, so the group started with 40, grew to 50 and returned to 40.
            </p>
          </details>
          <p>
            <strong>Reasoning.</strong> Asha, Kiran and Dev each take a
            different slot at 9, 10 or 11. Dev goes after Asha. Kiran cannot go
            first or last. Who goes at 11?
          </p>
          <details>
            <summary>Show solution</summary>
            <p>
              Kiran occupies the middle slot. Asha must precede Dev, leaving 9
              for Asha and 11 for Dev.
            </p>
          </details>
          <p><strong>Maths, remainders (typed response).</strong> What is the remainder when 3⁵ is divided by 7?</p>
          <details><summary>Show solution</summary><p>3⁵ = 243. Since 7 × 34 = 238, the remainder is <strong>5</strong>.</p></details>
          <p><strong>Maths, probability (typed response).</strong> A bag contains three blue and two red counters. Two counters are drawn without replacement. What is the probability both are blue?</p>
          <details><summary>Show solution</summary><p>The first probability is 3/5; after a blue counter is removed, the second is 2/4. Their product is <strong>3/10 (30%)</strong>.</p></details>
          <p><strong>Reasoning, multi-select example.</strong> Every coder is a problem solver. Some students are coders. Which statements must follow?</p>
          <ol type="A">
            <li>Some students are problem solvers.</li>
            <li>All problem solvers are coders.</li>
            <li>Some coders are students.</li>
            <li>No student is a problem solver.</li>
            <li>All students are coders.</li>
          </ol>
          <details><summary>Show solution</summary><p><strong>A and C.</strong> The students who are coders must be problem solvers, and the overlap between students and coders works in both directions. The other claims are unsupported or contradicted.</p></details>
          <p><strong>Reasoning, data interpretation.</strong> A club initially has 40 members, including 10 who own a laptop. Ten more members join and six of those newcomers own laptops. What percentage of the new total owns a laptop?</p>
          <details><summary>Show solution</summary><p>There are now 16 laptop owners among 50 members. 16 ÷ 50 × 100 = <strong>32%</strong>.</p></details>
        </>,
      ],
      [
        "A week of preparation",
        <>
          <p>Use this adaptable seven-day plan if you have a week left. It is our suggested study routine, based on the guide's advice to build accuracy, practise both sections and work under time limits.</p>
          <ol>
            <li><strong>Day 1. Diagnose.</strong> Try mixed maths and reasoning problems, then log mistakes as concept, calculation, reading or timing errors.</li>
            <li><strong>Day 2. Algebra and numbers.</strong> Review equations, progressions, graphs and remainders. Redo missed problems.</li>
            <li><strong>Day 3. Geometry and counting.</strong> Practise areas, coordinates, probability and counting; finish with mixed arithmetic.</li>
            <li><strong>Day 4. Deduction.</strong> Work through arrangements, relations, directions and statement-based questions.</li>
            <li><strong>Day 5. Data and patterns.</strong> Read tables and graphs; practise codes and rate problems.</li>
            <li><strong>Day 6. Timed mock.</strong> Simulate a 90-minute session. An example split is 45 minutes maths, 35 reasoning, and 10 review if the interface permits. Adjust from your results.</li>
            <li><strong>Day 7. Review and readiness.</strong> Retry missed items without looking at solutions. Confirm your device, connection, test slot and instructions.</li>
          </ol>
          <p>Scaler's FAQ says registered applicants receive preparation material and a sample paper in the applicant workflow. Use that first. Compare <a href={"/" + delta.slug}>Delta Education referral code and course fees</a> if you want extra practice support.</p>
        </>,
      ],
      [
        "Where can I get the official NSET PDF and sample paper?",
        <>
          <p>The <a href={pdf}>official NSET Guide 2027 (PDF)</a> is linked from Scaler's <a href={sst.officialInfoUrl}>admissions page</a>. It explains the syllabus, marks and format. The FAQ directs applicants to the preparation toolkit after application; check your dashboard for the sample test and current rules.</p>
          <p>Next steps: check <a href={admission}>NSET registration, eligibility and dates</a>, use the <a href={registration}>registration checklist</a>, or read our <a href={faq}>NSET FAQs</a>. If you want personal guidance, see <a href="/mentorship">NSET mentoring sessions</a>.</p>
        </>,
      ],
    ],
  },
  {
    path: registration,
    modified: "2026-12-22",
    title: "Scaler NSET 2027 registration and application checklist",
    category: "Admissions",
    description:
      "Register for Scaler NSET by 9 January 2027 at 11:59 pm IST. Check eligibility, application steps, payment and test slot before the 10 January test.",
    sources: [
      { label: "2027 SST January admissions", url: sst.officialInfoUrl },
      { label: "Official NSET 2027 preparation guide (PDF)", url: pdf },
      { label: "Scaler FAQs", url: sst.officialFaqUrl! },
    ],
    sections: [
      [
        "How to register for NSET 2027",
        <>
          <p>Open the <a href={sst.officialInfoUrl}>official Scaler SST admissions page</a> and choose the January intake. Scaler lists a birth date on or after 1 July 2007 and at least 60% in Class XII Mathematics as eligibility requirements.</p>
          <ol>
            <li>Create or sign into your own applicant account and complete the personal and academic details.</li>
            <li>Review the application fee and any eligible learner referral reduction, then complete the payment in the official portal.</li>
            <li>Complete the video essay and follow the dashboard instructions for the test and interviews.</li>
            <li>Save your submission confirmation and check your assigned slot before the exam.</li>
          </ol>
        </>,
      ],
      [
        "Before you begin",
        <p>
          Check <a href={admission}>age and maths requirements</a> first. Copy
          your name and date of birth from school records. Have your board,
          passing year and subject marks ready. If a result is pending, follow
          the form’s instructions instead of entering an estimate.
        </p>,
      ],
      [
        "At checkout",
        <p>
          Check the applicant name, intake and amount on one screen. If you use a{" "}
          <a href={"/" + sst.slug}>Scaler NSET referral code</a>, confirm the
          deduction before you pay. If a
          payment stalls, check your bank and dashboard before retrying. Save a
          private receipt. Never share an OTP with someone offering a discount.
        </p>,
      ],
      [
        "After submission",
        <>
          <p>Confirm the application shows as submitted. Check the video essay and slot status separately. Record the date, start time and device requirements. Scaler's FAQ directs registered applicants to the NSET preparation toolkit. Read the <a href={pdf}>official NSET 2027 PDF</a> and use our <a href={pattern}>syllabus, practice questions and study plan</a> to prepare.</p>
          <p>Check your invitation before test day: the 2027 guide states the test is an online proctored, 90-minute assessment. Older brochures may contain different timing.</p>
        </>,
      ],
      [
        "Troubleshooting the NSET application",
        <>
          <p>Use this checklist if your application cannot move to the next step. Scaler admissions can confirm account-specific issues and eligibility.</p>
          <table>
            <caption>Common application problems and next steps</caption>
            <thead><tr><th scope="col">Problem</th><th scope="col">What to check</th></tr></thead>
            <tbody>
              <tr><th scope="row">Login or verification</th><td>Check the email or phone used to register, spam folder and official portal instructions. Keep verification codes private.</td></tr>
              <tr><th scope="row">Academic details unclear</th><td>Compare the form with your marksheet and ask admissions before entering an estimated result or selecting an equivalence.</td></tr>
              <tr><th scope="row">Referral discount missing</th><td>Check the <a href={"/" + sst.slug}>eligible fee reduction</a> and contact admissions before completing payment if the amount is unexpected.</td></tr>
              <tr><th scope="row">Payment deducted but pending</th><td>Save the transaction reference privately and confirm your payment status with admissions and your payment provider before paying again.</td></tr>
              <tr><th scope="row">Test slot or essay incomplete</th><td>Reopen the applicant dashboard, review the outstanding requirements and ask the official team about the deadline or assigned slot.</td></tr>
            </tbody>
          </table>
          <p>Once your slot is confirmed, use the <a href="/nset-preparation-resources">free preparation library</a> to study mathematics, reasoning and interviews.</p>
        </>,
      ],
    ],
  },
  {
    path: review,
    title: "Scaler School of Technology student review",
    category: "Student life",
    description:
      "A first-year student perspective on coding, hostel life and SST in Bengaluru, with current 2027 CS & AI fees, curriculum context and degree questions.",
    sources: [
      { label: "Official SST programme", url: sstProgramme },
      { label: "Official 2027 admission and fees", url: sstFees },
      { label: "Degree pathways", url: sstDegree },
      { label: "Campus life", url: sstCampus },
      { label: "Scaler FAQs", url: sst.officialFaqUrl! },
    ],
    sections: [
      [
        "First-year notes",
        <p>
          Our student contributor found peers building software projects and
          practising programming together early in the year. That environment
          suited someone keen to code. If you’re still exploring other
          engineering branches, compare the first two semesters with a broader
          programme before committing.
        </p>,
      ],
      [
        "Living near campus",
        <p>
          The contributor described a compact campus in a green neighbourhood
          and a hostel roughly 1.5 km away. Room options included doubles and
          triples at the time. Confirm the building, transport and meal
          arrangements for your batch before budgeting.
        </p>,
      ],
      [
        "Questions for a campus visit",
        <p>
          Ask to see a typical weekly timetable and a recent student project.
          Compare the full cost of tuition, accommodation, food and travel
          against your other offers. Check the awarding institution and
          recognition of any separate degree pathway directly with the
          institution. A single student’s experience cannot predict outcomes.
        </p>,
      ],
      [
        "Curriculum and degree pathways",
        <>
          <p>The 2026 SST brochure (pages 18–21) describes a foundation in programming and problem solving, followed by development projects, databases, operating systems and machine learning. It also describes hands-on learning and an industry immersion phase. Ask SST for the current semester plan and see the <a href={sstProgramme}>official programme overview</a>.</p>
          <p>Scaler's current programme page discusses independently pursuing parallel degrees from IIT Madras or BITS Pilani. Check the <a href={sstDegree}>degree pathway information</a> and the degree-awarding institution’s own requirements, study load, examinations and separate fees before choosing. Ask what support SST provides for that combination.</p>
        </>,
      ],
      [
        "2027 CS & AI fees and living expenses",
        <>
          <p>The <a href={sstFees}>current 2027 fee table</a>, checked 19 December 2026, lists the following amounts for the CS &amp; AI programme. The older 2026 brochure quotes different tuition and accommodation figures, so use the current offer and fee schedule when budgeting.</p>
          <table>
            <caption>Indicative CS &amp; AI cost breakdown, current admissions page</caption>
            <thead><tr><th scope="col">Cost component</th><th scope="col">Listed amount</th></tr></thead>
            <tbody>
              <tr><th scope="row">Admission fee</th><td>₹0.50 lakh</td></tr>
              <tr><th scope="row">Four-year SST tuition</th><td>₹17.50 lakh</td></tr>
              <tr><th scope="row">Hostel and mess, first three years</th><td>₹5.88 lakh</td></tr>
              <tr><th scope="row">Total shown by Scaler</th><td>₹23.88 lakh</td></tr>
            </tbody>
          </table>
          <p>The amount shown is a planning snapshot. It does not cover separate degree fees, deposits, optional transport or any changes to accommodation and meals. Hostel in the fourth year is optional according to the current page. Ask for the complete written offer, any scholarship terms, and the applicable refund policy.</p>
          <p>The 2026 brochure described shared rooms, cafeteria, laundry and study facilities. Current availability and room allocation may differ. Review <a href={sstCampus}>official campus information</a> and ask which building your batch would occupy.</p>
        </>,
      ],
    ],
  },
  {
    path: faq,
    title: "Scaler NSET frequently asked questions",
    category: "Admissions",
    description:
      "Quick answers about the test, retakes, application fees and preparing for an SST interview.",
    sources: [
      { label: "Scaler FAQs", url: sst.officialFaqUrl! },
      { label: "2027 SST admissions", url: sst.officialInfoUrl },
      { label: "Official 2027 NSET guide (PDF)", url: pdf },
    ],
    sections: [
      [
        "What is NSET?",
        <p>
          Scaler uses the National Scholarship and Entrance Test to assess
          applicants for admission and scholarships. See the{" "}
          <a href={pattern}>exam pattern</a> for topics and practice questions.
        </p>,
      ],
      [
        "Can I retake it?",
        <p>
          Scaler describes up to three NSET attempts in an academic year.
          Interview opportunities have separate limits. Check available intakes
          in your account before planning another attempt.
        </p>,
      ],
      [
        "What if I paid twice?",
        <p>
          Keep both payment references private and contact SST using its{" "}
          <a href={sst.officialFaqUrl}>application fee support details</a>.
          Check your application status before making another payment.
        </p>,
      ],
      [
        "How do I practise for an interview?",
        <p>
          Pick a problem you solved recently. Explain your first idea, a mistake
          and the check that convinced you the answer was correct. Then practise
          describing one project and why you chose it in under a minute.
        </p>,
      ],
      [
        "How long is the NSET 2027 exam and what does it cover?",
        <p>The current 2027 preparation PDF specifies 90 minutes and 100 marks: Mathematics 56, Logical Reasoning 44. Download the <a href={pdf}>official NSET 2027 preparation PDF</a> or use our <a href={pattern}>topic-wise syllabus and six worked practice questions</a>. Follow your current test invitation for the final rules.</p>,
      ],
      [
        "Does the application-fee referral affect tuition or scholarships?",
        <p>The official FAQ describes a 50% application-fee reduction for eligible Scaler learner referrals. Tuition scholarships have a separate evaluation process. See the <a href={"/" + sst.slug}>Scaler NSET referral details</a> and <a href={sstScholarships}>official scholarship information</a> before paying.</p>,
      ],
    ],
  },
];
