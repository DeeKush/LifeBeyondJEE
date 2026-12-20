import { ArrowRight, Video } from "lucide-react";

export const mentor = {
  name: "Deepak Kushwaha",
  portfolio: "https://deepakkushwaha.in/",
  topmate: "https://topmate.io/deepakkushwaha",
  linkedin: "https://www.linkedin.com/in/deepak-kush/",
  resources: "https://gist.github.com/DeeKush/cd464100e2853d02c86adc0e2c17a08d",
};

export const sessions = [
  {
    id: "quick-guidance",
    title: "Quick College & Admission Guidance",
    description:
      "Clear your initial doubts about JEE, NSET, SST and college admissions with a current SST student.",
    price: 0,
    duration: 10,
    bookingUrl: "https://topmate.io/deepakkushwaha/2468340",
    theme: "quick",
    image: "/mentorship-quick.webp",
    featured: false,
  },
  {
    id: "nset-guidance",
    title: "Scaler NSET 2027 & Interview Guidance",
    description:
      "Personalised guidance on NSET preparation, interview expectations, admission steps and scholarships.",
    price: 49,
    duration: 20,
    bookingUrl: "https://topmate.io/deepakkushwaha/2468355",
    theme: "nset",
    image: "/mentorship-nset.webp",
    featured: true,
  },
  {
    id: "sst-insights",
    title: "Scaler School of Technology — Honest Student Insights",
    description:
      "Discuss academics, fees, scholarships, hostel life, degree-related questions and college selection. Parents are welcome.",
    price: 99,
    duration: 30,
    bookingUrl: "https://topmate.io/deepakkushwaha/2468370",
    theme: "sst",
    image: "/mentorship-sst.webp",
    featured: false,
  },
] as const;

type Session = (typeof sessions)[number];
const priceLabel = (session: Session) =>
  session.price ? "₹" + session.price : "Free";

function BookingLink({
  session,
  placement,
  label,
}: {
  session: Session;
  placement: string;
  label?: string;
}) {
  return (
    <a
      className="button"
      href={session.bookingUrl}
      data-mentorship-event="mentorship_book_click"
      data-service-id={session.id}
      data-service-price={session.price}
      data-placement={placement}
      aria-label={label ?? `Book on Topmate — ${session.title} — ${priceLabel(session)}`}
    >
      {label ?? "Book on Topmate"} <ArrowRight />
    </a>
  );
}

export function MentorshipSection({
  home = false,
  placement = home ? "homepage" : "mentorship",
}: {
  home?: boolean;
  placement?: string;
}) {
  const resourceHub = placement === "resource_hub";
  const compact = home || resourceHub;
  return (
    <section
      id="mentoring-sessions"
      className="mentorship-section"
      data-mentorship-section={placement}
    >
      <div className="row">
        <h2>
          {resourceHub
            ? "Optional personalised mentoring with Deepak Kushwaha"
            : home
              ? "Need someone to talk to before deciding?"
              : "Choose your mentoring session"}
        </h2>
        {compact && (
          <a href="/mentorship">
            About mentoring <ArrowRight />
          </a>
        )}
      </div>
      {resourceHub && (
        <p>
          Choose a short one-to-one call with a current SST student if you need
          help making a study plan, preparing for interviews or deciding whether
          SST suits you.
        </p>
      )}
      <div className="grid mentorship-grid">
        {sessions.map((session) => (
          <div
            key={session.id}
            className={`mentorship-card mentoring-${session.theme}`}
            data-mentorship-service={session.id}
            data-service-price={session.price}
            data-placement={placement}
          >
            {!compact && (
              <img
                src={session.image}
                alt=""
                width="640"
                height="390"
                loading="lazy"
              />
            )}
            <div className="mentorship-card-body">
              {session.featured && (
                <p className="mentorship-feature">Featured NSET session</p>
              )}
              <h3>{session.title}</h3>
              <p>{session.description}</p>
              <div className="session-meta">
                <strong>{priceLabel(session)}</strong>
                <span>
                  <Video /> {session.duration} min · 1:1 video call
                </span>
              </div>
              <BookingLink session={session} placement={placement} />
            </div>
          </div>
        ))}
      </div>
      <p className="fine">
        Independent student guidance. Booking, final pricing and scheduling are
        handled by Topmate.
      </p>
    </section>
  );
}

export function ContextualMentorshipCTA({
  insights = false,
  placement,
}: {
  insights?: boolean;
  placement: string;
}) {
  const session = sessions[insights ? 2 : 1];
  return (
    <section className="mentorship-callout" data-mentorship-section={placement}>
      <div
        data-mentorship-service={session.id}
        data-service-price={session.price}
        data-placement={placement}
      >
        <h2>
          {insights
            ? "Still unsure whether SST is right for you?"
            : "Preparing for NSET?"}
        </h2>
        <p>
          {insights
            ? "Discuss academics, fees, campus life and college options with a current SST student. Parents are welcome."
            : "Get personalised preparation and interview guidance from a current SST student."}
        </p>
        <div className="actions">
          <BookingLink
            session={session}
            placement={placement}
            label={`${insights ? "Talk to an SST student" : "Get NSET guidance"} — ${priceLabel(session)}`}
          />
          <a href="/mentorship">Explore mentorship</a>
        </div>
      </div>
    </section>
  );
}

export function MentorProfile({ placement }: { placement: string }) {
  return (
    <section id="deepak-kushwaha" className="mentor-profile">
      <h2>Meet your mentor</h2>
      <h3>{mentor.name}</h3>
      <p className="fine">
        Current SST student · Batch of 2029 · JEE Main 97.84 percentile ·
        Mathematics 99.5 percentile
      </p>
      <p>
        I'm Deepak, a current SST student who has gone through the engineering
        admission and college selection journey. I founded LifeBeyondJEE and am
        building ScalerOne to make student life easier.
      </p>
      <div className="mentor-links">
        <a
          href={mentor.portfolio}
          data-mentorship-event="mentor_portfolio_click"
          data-placement={placement}
        >
          Personal portfolio
        </a>
        <a
          href={mentor.topmate}
          data-mentorship-event="topmate_profile_click"
          data-placement={placement}
        >
          Topmate profile
        </a>
        <a href={mentor.linkedin}>LinkedIn</a>
        <a href={mentor.resources}>Student resources &amp; open discussion</a>
      </div>
    </section>
  );
}

export const mentorshipFAQs = [
  [
    "Can I talk to a current Scaler student before applying?",
    "Yes. Deepak is a current SST student from the 2029 batch. Choose a free introductory call or a longer session based on your questions.",
  ],
  [
    "Which mentoring session should I choose?",
    "Choose the free 10-minute call for initial questions, the ₹49 20-minute NSET session for preparation and interview guidance, or the ₹99 30-minute SST insights session for college decisions.",
  ],
  [
    "Can I book a free introductory call?",
    "Yes. Quick College & Admission Guidance is a free 10-minute video call.",
  ],
  [
    "Can my parents join the SST insights session?",
    "Yes. Parents are welcome to join the 30-minute SST insights session.",
  ],
  [
    "Do you help with NSET interview preparation?",
    "Yes. The NSET guidance session covers preparation, interview expectations and admission steps.",
  ],
  [
    "Are you an official Scaler admissions counsellor?",
    "Mentorship is independent student guidance. Deepak does not represent Scaler, Delta Education or any other institution.",
  ],
  [
    "Does booking a session guarantee admission or a scholarship?",
    "No. Admission and scholarship decisions are made by the institution. Mentoring cannot guarantee admission, scholarships, rankings or placements.",
  ],
  [
    "How do I book, reschedule or cancel a session?",
    "Choose a session on Topmate, select a slot and follow the booking instructions. Review the current terms and your booking confirmation for rescheduling and cancellation options.",
  ],
] as const;

export function MentorshipPage({
  finder,
}: {
  finder?: import("react").ReactNode;
}) {
  return (
    <>
      <section className="mentorship-hero">
        <img
          className="mentor-portrait"
          src="/deepak-portrait.webp"
          width="480"
          height="435"
          alt="Deepak Kushwaha, LifeBeyondJEE founder and SST student"
        />
        <h1>Get guidance from someone who's been through it.</h1>
        <p className="lead">
          Confused about NSET, Scaler admissions or choosing the right college
          after JEE? Connect with a current SST student for honest,
          experience-based guidance.
        </p>
        <p className="fine">
          JEE Main 97.84%ile · SST Batch 2029 · 1:1 mentoring
        </p>
        <a className="button" href="#mentoring-sessions">
          Explore mentoring sessions <ArrowRight />
        </a>
      </section>
      {finder}
      <MentorshipSection />
      <section className="reading mentorship-reading">
        <h2>How it works</h2>
        <ol>
          <li>Choose a session.</li>
          <li>Select a convenient slot on Topmate.</li>
          <li>Join the video call and discuss your questions.</li>
        </ol>
        <MentorProfile placement="mentorship" />
        <h2>Common questions</h2>
        {mentorshipFAQs.map(([question, answer]) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
        <section className="note mentorship-disclosure">
          <h2>Independent student mentorship</h2>
          <p>
            Mentoring is optional and does not represent any institution. There
            are no admission, scholarship, ranking or placement guarantees. We
            may earn from eligible referrals, but you can book without using any
            referral code. See our{" "}
            <a href="/referral-disclosure">referral disclosure</a> and{" "}
            <a href="https://topmate.io/terms">Topmate terms</a>.
          </p>
        </section>
      </section>
    </>
  );
}
