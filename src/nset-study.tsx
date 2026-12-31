import { Share } from "./interactive";
import { ArrowRight, Download, CalendarDays, Clock3, ListChecks, BookmarkCheck } from "lucide-react";
import { admission, pdf, registration, delta } from "./model";
import type { ReactNode } from "react";

const schedule = [
  ["Find your weak spots", "Try three maths and three reasoning questions below. Record each miss as a concept, reading, calculation or timing error."],
  ["Algebra and numbers", "Solve one quadratic, one inequality and one remainder problem. Plot a function and check the domain."],
  ["Geometry and counting", "Draw a coordinate problem, then practise combinations and probability. Explain when order matters."],
  ["Reasoning on paper", "Map an arrangement in a grid. Try a syllogism and a truth-teller puzzle. Test each option against every condition."],
  ["Charts and rates", "Read a table and a pie chart. Solve a work-rate problem. Write the units and percentage base before calculating."],
  ["Sit a timed mock", "Use the applicant sample test if available. Set aside 90 uninterrupted minutes. Flag slow questions and reserve time to check typed answers."],
  ["Review and get ready", "Redo your three slowest questions without notes. Check your admit card, ID, camera, power supply and connection."],
];
const plans = [
  [schedule[0], ["Repair two weak topics", "Use one free lesson for each gap. Retry missed questions, then do a timed mixed set with both answer formats."], schedule[6]],
  schedule,
  [...schedule.slice(0,5), ["Mixed practice", "Alternate five maths and five reasoning problems. Check how long switching sections takes."],schedule[5],
  ["Audit the mock", "Compare your error log to day one. Rework incorrect MCQs and check the precision of typed answers."],
  ["Focus on maths", "Use two short sets on your weakest maths groups. Write out a second way to solve one problem."],
  ["Focus on reasoning", "Solve a caselet and a seating puzzle. Rewrite each condition as a rule."],
  ["Practise pacing", "Attempt a 30-minute mixed set. Mark where you spent too long and decide when to move on."],
  ["Repeat under exam conditions", "Run a second 90-minute simulation using fresh questions. Account for negative marks on MCQs."],
  ["Close the gaps", "Retry each remaining mistake from a blank page. Make a one-page revision list."], schedule[6]],
];
export function StudyPlan(){
  return <div className="study-plan">
    <p>Choose the time you have left. This is our suggested routine. Use the official sample test in your applicant dashboard when available.</p>
    <div className="study-options" role="group" aria-label="Plan length" hidden>
      {plans.map(p=><button key={p.length} type="button" data-length={p.length} aria-controls={"days-"+p.length} aria-pressed={p.length===7}>{p.length} days</button>)}
    </div>
    {plans.map(plan=><div id={"days-"+plan.length} key={plan.length} hidden={plan.length!==7}>
      <div className="study-progress"><progress value="0" max={plan.length} aria-label="Days completed"/><span role="status">0 of {plan.length} days</span></div>
      {plan.map(([title,task],i)=><label key={title}><input type="checkbox" data-task={plan.length+"-"+i}/><span><strong>Day {i+1} · {title}</strong>{task}</span></label>)}
    </div>)}
    <p className="fine" data-saved="">Tick a day as you finish it. Each plan has its own checklist.</p>
    <a href="/nset-preparation-resources">Find free lessons and mock practice <ArrowRight size={16}/></a>
  </div>
}

const jumps = [[1,"Exam pattern"],[2,"Maths syllabus"],[3,"Logical reasoning"],[5,"Study plan"],[4,"Practice questions"],[0,"Student tips"],[6,"Exam FAQs"]] as const;
export function StudyGuide({sections,sources}:{sections:[string,ReactNode][],sources:{label:string,url:string}[]}){
  return <div className="study">
    <div className="study-hero">
      <div>
        <span className="study-tag">Scaler School of Technology</span>
        <h1>NSET 2027 syllabus <br/>&amp; exam pattern</h1>
        <p>See what’s tested, build a daily study plan and try six practice questions with worked solutions.</p>
        <div className="actions"><a className="button" href="#part-5">Choose a study plan <ArrowRight size={18}/></a><a href={pdf}><Download size={17}/> Official syllabus PDF</a></div>
      </div>
      <div className="study-visual">
        <div className="study-metrics"><span><Clock3 size={18}/>90 minutes</span><span><ListChecks size={19}/>25 questions</span></div>
        <div className="study-chart">
          <div className="study-ring"><strong>100</strong>marks</div>
          <div><a href="#part-2">Mathematics <strong>56 marks</strong></a><a href="#part-3">Logical reasoning <strong>44 marks</strong></a></div>
        </div>
      </div>
    </div>
    <div className="study-dates"><CalendarDays size={20}/><span><b>January 2027</b> · Application deadline 9 Jan, 11:59 PM IST · Test 10 Jan. Check your admit card for your slot.</span><a href={registration}>Registration checklist</a></div>
    <div className="study-grid">
      <aside><nav aria-label="NSET guide"><strong>On this page</strong>{jumps.map(([i,name])=><a href={"#part-"+i} key={i}>{name}</a>)}</nav>
      <a className="study-next" href="/nset-preparation-resources"><BookmarkCheck size={19}/>Free NSET resources</a></aside>
      <article>{jumps.map(([i])=><section id={"part-"+i} key={i}>
        {i!==1&&<h2>{sections[i][0]}</h2>}{sections[i][1]}
      </section>)}
      <h2>Sources and further reading</h2>
      <p className="fine">Reviewed 31 December 2026 by LifeBeyondJEE. Scaler’s current instructions take precedence if the test changes.</p>
      <ul>{sources.map(s=><li key={s.url}><a href={s.url}>{s.label}</a></li>)}
      <li><a href="https://www.collegesimplified.in/blogs/scaler-school-of-technology-2027-nset-exam-pattern-syllabus-dates-and-preparation-tips">College Simplified’s NSET preparation article</a> (independent commentary)</li></ul>
      <p>Need help after the test? Read the <a href={admission}>admissions guide</a>. For optional paid practice, compare <a href={"/"+delta.slug}>Delta Education referral code and course fees</a>. We may earn a referral commission.</p>
      <Share/><a href="/contact">Suggest a correction</a>
      </article>
    </div>
  </div>
}