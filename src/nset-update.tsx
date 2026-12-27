import { ArrowRight, Play, ExternalLink } from "lucide-react";
import { admission, pattern, registration, pdf, sst } from "./model";
export const nsetVideos = [
  {id:"d1YMiuGi6wE", title:"Scaler School of Technology Admissions 2027 | Full Process", creator:"Scaler School of Technology", displayDate:"27 Dec 2026", duration:"9:12", date:"2026-12-27", lang:"English", points:["Follow the complete application journey: eligibility, registration, video essay, slot booking, shortlisting, interviews, offer and onboarding.","Class XII students can apply before their final marks arrive; update results in the applicant dashboard. A complete academic and achievement profile matters for admissions and scholarships.","Regular and eligible fast-track applicants still need interviews. The first round is AI-led; the second is with an industry professional. Up to three NSET attempts and up to two interview attempts are described for the academic year."]},
  {id:"nF5WoiejXYk", title:"How to Crack Scaler NSET 2027? (New Pattern, Syllabus & Free Resources)", creator:"Shrimay Somani", displayDate:"25 Dec 2026", duration:"3:30", date:"2026-12-25", lang:"Hindi", points:["The new paper has 25 questions in 90 minutes. Maths carries 56 marks; reasoning carries 44. The MCQs require the complete correct set; typed answers have no negative marking.","Prioritise permutations and combinations, probability and number theory as suggested by the creator. These are study recommendations, not guaranteed chapter weights.","Start with free NSET lessons and mocks, relevant JEE Main maths PYQs and aptitude-style reasoning practice. Filter practice against the official NSET syllabus. The creator also promotes paid Delta courses."]},
] as const;
export const videoUrl = (id:string)=>"https://www.youtube.com/watch?v="+id;
export function NSETExamFormat({compact=false}:{compact?:boolean}) {
  return <section className={"nset-format"+(compact?" nset-compact":"")} id="exam-format">
    <h2>NSET 2027 exam pattern</h2>
    <p>25 questions, 100 marks, 90 minutes. The January 10 exam is scheduled for 11:00 AM–12:30 PM IST, online and proctored on HireTest. Use a laptop or desktop and confirm the platform and timing in your admit card.</p>
    <div className="nset-table-wrap"><table className="nset-pattern-table"><caption>Question and marks distribution</caption><thead><tr><th scope="col">Section</th><th scope="col">MCQ</th><th scope="col">Typed</th><th scope="col">Total</th><th scope="col">Marks</th></tr></thead><tbody><tr><th scope="row">Mathematics</th><td>5</td><td>9</td><td>14</td><td>56</td></tr><tr><th scope="row">Logical reasoning</th><td>4</td><td>7</td><td>11</td><td>44</td></tr><tr><th scope="row">Total</th><td>9</td><td>16</td><td>25</td><td>100</td></tr></tbody></table></div>
    <div className="nset-marking"><div><h3>MCQs · 5 options</h3><p><strong>+4</strong> exact correct option set · <strong>−1</strong> incorrect or incomplete · <strong>0</strong> unattempted.</p><p>One or more options may be correct; partial selections do not receive credit.</p></div><div><h3>Typed answers</h3><p><strong>+4</strong> correct · <strong>0</strong> incorrect · <strong>0</strong> unattempted.</p><p>Check the required answer format before submitting.</p></div></div>
    <p className="fine">Section-level split and platform from the supplied 2027 pattern; total questions, timing and marking rules corroborated by the recent <a href={videoUrl(nsetVideos[0].id)}>official admissions video</a> and <a href={videoUrl(nsetVideos[1].id)}>preparation video</a>. Check the <a href={pdf}>official syllabus PDF</a> and your dashboard for final instructions.</p>
    {compact&&<a href={pattern}>Full syllabus and worked questions <ArrowRight size={17}/></a>}
  </section>;
}
export function NSETVideoCards({only}:{only?:string}) {
  return <section className="nset-videos" id="latest-videos">
    <h2>{only ? "Watch the related video" : "Latest NSET 2027 videos"}</h2>
    <p>Watch the original videos, then use the key takeaways below to plan your next steps.</p>
    <div className={only?"featured-videos one":"featured-videos"}>
      {nsetVideos.filter(v=>!only||v.id===only).map(v=><article key={v.id} className="featured-video">
        <div className="video-shell"><button type="button" className="video-preview-button" data-feature-video={v.id} data-video-title={v.title} aria-label={"Play "+v.title}>
          <img src={"https://i.ytimg.com/vi/"+v.id+"/hqdefault.jpg"} alt="" loading="lazy" width={480} height={360}/>
          <span className="video-play"><Play fill="currentColor" size={23}/></span><span className="video-duration">{v.duration}</span>
        </button></div>
        <div className="video-copy"><div className="resource-meta"><span>{v.creator}</span><span>{v.displayDate}</span><span>{v.lang}</span></div><h3>{v.title}</h3><ul>{v.points.map(p=><li key={p}>{p}</li>)}</ul><a href={videoUrl(v.id)} target="_blank" rel="noopener">Watch on YouTube <ExternalLink size={15}/></a></div>
      </article>)}
    </div>
    <p className="fine">Key takeaways are paraphrased from auto-generated captions retrieved on 28 December 2026. Captions may misrecognise names or terms; official admissions instructions take precedence.</p>
    {!only&&<div className="actions"><a href={admission}>Full admissions guide <ArrowRight size={17}/></a><a href={pattern}>Full syllabus and preparation plan <ArrowRight size={17}/></a></div>}
  </section>;
}
export function NSETAdmissionSteps() {
  return <div className="admission-update"><ol className="admission-steps">
    <li><strong>Check eligibility.</strong> At least 60% in Class XII Mathematics and born on or after 1 July 2007. Current Class XII students can apply with results pending.</li>
    <li><strong>Register and fill details.</strong> Verify your phone, enter academic details and pay the application fee if proceeding.</li>
    <li><strong>Complete your profile.</strong> Add relevant test scores, achievements, projects or certificates; this may inform shortlisting or scholarships.</li>
    <li><strong>Submit the video essay.</strong> The official video describes a mandatory short essay of up to 2–3 minutes on your genuine motivation for applying. Re-record before final submission if needed.</li>
    <li><strong>Select intake and slot.</strong> The dashboard unlocks admit card, mock tests, previous papers and exam access after booking.</li>
    <li><strong>Shortlisting.</strong> The regular route uses total NSET score, alone or with profile assessment, without sectional cutoffs according to the official video. Eligible fast-track candidates may bypass NSET, not interviews.</li>
    <li><strong>Interviews.</strong> AI round (about 30–40 minutes, maths and communication), then a human round with an industry professional, including maths questions and programme interest.</li>
    <li><strong>Offer and onboarding.</strong> Review any scholarship, fees, degree options and seat-blocking terms before accepting. Programme start depends on intake.</li>
  </ol><p className="fine">Based on Scaler's <a href={videoUrl(nsetVideos[0].id)}>27 December 2026 admissions video</a>; confirm your own dates and instructions in the <a href={sst.officialInfoUrl}>official portal</a>. <a href={registration}>Registration checklist</a>.</p></div>;
}
