import {
  admission,
  pattern,
  registration,
  review,
  faq,
  sst,
  delta,
  pdf,
} from "./model";
import type { ReactNode } from "react";
export const articles: {
  path: string;
  title: string;
  category: string;
  description: string;
  sections: [string, ReactNode][];
}[] = [
  {
    path: admission,
    title: "Scaler NSET 2027 registration, eligibility and dates",
    category: "Admissions",
    description:
      "For the January intake, Scaler lists 9 January 2027 at 11:59 pm as the application deadline and 10 January as the NSET test date.",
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
            Review the <a href={"/" + sst.slug}>application fee</a> and save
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
        <p>
          The standard route uses the <a href={pattern}>NSET</a> for
          shortlisting. Scaler also describes an interview route for qualifying
          JEE Main or SAT scores. Confirm your route in the application before
          skipping any test. The interviews cover reasoning, communication and
          motivation.
        </p>,
      ],
      [
        "January timeline",
        <p>
          Scaler lists results on 12 January, interviews from 13 January and a
          final offer date of 16 January 2027. These dates can change. Follow
          your individual invitation and check the dashboard before making
          travel plans.
        </p>,
      ],
    ],
  },
  {
    path: pattern,
    title: "NSET syllabus & exam pattern 2027",
    category: "Preparation",
    description:
      "The 2027 NSET is a 90-minute online proctored test worth 100 marks. Mathematics carries 56 marks and Logical Reasoning carries 44.",
    sections: [
      [
        "Question format",
        <p>
          The <a href={pdf}>2027 preparation guide</a> lists typed answers and
          multiple-choice questions. More than one option may be correct. Read
          each prompt before choosing an answer. The marks split does not tell
          you the question count.
        </p>,
      ],
      [
        "Mathematics",
        <p>
          Revise sequences, equations, inequalities, functions, graphs,
          logarithms, exponents and remainders. Include coordinate geometry,
          areas and volumes, number theory, ratios, mixtures, averages, sets,
          counting, probability and statistics.
        </p>,
      ],
      [
        "Logical reasoning",
        <p>
          Practise ordering, seating, family trees, directions, coding, visual
          patterns, cubes, clocks and calendars. Work through data tables,
          charts, syllogisms, binary conditions and puzzles. Include interest,
          percentages, profit, speed and work problems.
        </p>,
      ],
      [
        "Two practice questions",
        <>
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
        </>,
      ],
      [
        "A week of preparation",
        <p>
          On day one, use a timed sample to separate knowledge gaps from time
          pressure. Spend days two and three on weak maths topics and days four
          and five on reasoning sets. Try a full mock on day six. On day seven
          redo missed questions without looking at solutions. Scaler’s FAQ
          points registered applicants to the dashboard after slot selection.
          If you need extra mock tests, compare{" "}
          <a href={"/" + delta.slug}>Delta Education courses and referral savings</a>{" "}
          with the practice material you already have.
        </p>,
      ],
    ],
  },
  {
    path: registration,
    title: "NSET registration checklist",
    category: "Admissions",
    description:
      "Keep your school records, an accessible email account and your preferred test date handy before opening the application.",
    sections: [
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
        <p>
          Confirm the application shows as submitted. Check the video essay and
          slot status separately. Record the date, start time and device
          requirements. Open the official practice material early enough to test
          your setup.
        </p>,
      ],
    ],
  },
  {
    path: review,
    title: "Scaler School of Technology student review",
    category: "Student life",
    description:
      "A first-year student’s account of coding, hostel life and the trade-offs of studying at SST in Bengaluru.",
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
    ],
  },
  {
    path: faq,
    title: "Scaler NSET frequently asked questions",
    category: "Admissions",
    description:
      "Quick answers about the test, retakes, application fees and preparing for an SST interview.",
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
    ],
  },
];
