import { ArrowRight, Download, FileText } from "lucide-react";
export const jeeResourcePath = "/jee-preparation-resources";
export const jeeResources = [
  { id:"roadmap", name:"30-day JEE Main roadmap", file:"LifeBeyondJEE-30-Day-Roadmap", pages:55, preview:["01","02"], desc:"Choose a beginner or revision route, use the 25-day topic grid, attempt chapter drills and reserve the final five days for timed papers and corrections.", use:"Start with the diagnostic and select a pace that matches how much syllabus you already know." },
  { id:"print-planner", name:"30-day printable study planner", file:"LifeBeyondJEE-30-Day-Print-Planner", pages:6, preview:["1","2"], desc:"Print subject-by-subject daily checklists for Physics, Chemistry and Mathematics. Follow the beginner or revision plan and record your progress.", use:"Keep it beside your desk, tick completed topics and repeat days where you still need help." },
  { id:"mock-analysis", name:"Error book & mock analysis", file:"LifeBeyondJEE-Error-Book-and-Mock-Analysis", pages:8, preview:["1","2"], desc:"Review right, wrong, skipped and slow questions, identify the first mistake, log the correction and schedule a retry without hints.", use:"Fill it after every mock; revisit the same mistakes before your next paper." },
] as const;
export const pdfPath = (file:string) => "/resources/jee/" + file + ".pdf";
const previewPath = (file:string, page:string) => "/resources/previews/" + file + "-" + page + ".jpg";
export function JEEResourcePromo() {
  return <div className="download-promo"><div><h2>Free JEE Main 2027 resources</h2><p>Get the 30-day roadmap, printable planner and mock analysis error book. Preview all three before downloading.</p></div><a className="button" href={jeeResourcePath}>Explore free PDFs <ArrowRight /></a></div>;
}
const pyqUrl = "https://www.scaler.com/school-of-technology/resources/jee-pyq";
export function JeePractice(){
  return <div className="jee-practice" id="jee-pyqs">
    <h3><a href={pyqUrl} data-resource-id="solv-jee" data-resource-category="jee" data-resource-kind="practice" data-placement="jee_prep">JEE Main previous year questions by Scaler <ArrowRight size={19}/></a></h3>
    <p>Pick a chapter on Solv and try ten questions without notes. Log your mistakes in the error book, then build a timed test from the chapters you missed.</p>
    <div>{[["Physics","physics"],["Chemistry","chemistry"],["Maths","maths"],["Build a mock","mocks/build"],["Full papers","mocks"]].map(([name,slug])=><a key={slug} href={pyqUrl+"/"+slug} data-resource-id={"solv-"+slug.replace("/","-")} data-resource-category="jee" data-resource-kind="practice" data-placement="jee_prep">{name} <ArrowRight size={15}/></a>)}</div>
    <p className="fine">Free external practice from Scaler. Full mocks have 75 questions in 3 hours. Scaler asks for phone verification to view results and worked solutions. Check disputed answers against the NTA key.</p>
  </div>
}
export function JEEResources() {
  return <>
    <section className="download-hero"><span className="resource-kicker">JEE MAIN 2027 · FREE PREPARATION</span><h1>Prepare smarter in the final month</h1><p className="lead">Three original LifeBeyondJEE PDFs to plan your revision, track your progress and learn from mock tests. Free downloads, no sign-up required.</p><a className="button" href="#downloads">Browse all 3 resources <ArrowRight /></a><p className="fine">Independent study material. No score or percentile is guaranteed.</p></section>
    <section id="downloads"><h2>Download your preparation toolkit</h2><div className="download-grid">
    {jeeResources.map(r=><article className="download-card" key={r.id} id={r.id}>
      <a className="download-cover" href={pdfPath(r.file)} target="_blank" rel="noopener" aria-label={"Open "+ r.name +" PDF"}>
        <img src={previewPath(r.file,r.preview[0])} alt={"First page preview of "+r.name} loading="lazy" />
      </a>
      <div className="download-body"><div className="resource-meta"><span><FileText size={15} /> PDF</span><span>{r.pages} pages</span><span>Free</span></div><h3>{r.name}</h3><p>{r.desc}</p><p className="fine">{r.use}</p>
      <div className="download-actions"><a className="button" href={pdfPath(r.file)} download data-jee-download={r.id}><Download size={18}/> Download PDF</a><a className="button outline" href={pdfPath(r.file)} target="_blank" rel="noopener">Open PDF</a></div>
      <details className="pdf-preview"><summary>Preview pages 1–2</summary><div>{r.preview.map((page,i)=><a key={page} href={previewPath(r.file,page)} target="_blank" rel="noopener"><img src={previewPath(r.file,page)} alt={r.name+" sample page "+(i+1)} loading="lazy"/></a>)}</div></details>
      </div></article>)}
    </div></section>
    <section><h2>Practise chapter by chapter</h2><JeePractice /></section><section className="note"><h2>How to use these resources together</h2><ol><li>Use the roadmap to pick a realistic sequence of topics.</li><li>Print the planner and record daily practice, rather than trying to finish everything at once.</li><li>Attempt timed papers and log your errors in the error book. Retry missed questions before taking another test.</li></ol><p>Check the <a href="/exams/jee-main-2027">JEE Main 2027 exam guide</a> and <a href="/tools/jee-main-marks-calculator">JEE marks calculator</a>. Preparing for Scaler too? Visit the <a href="/nset-preparation-resources">free NSET preparation hub</a>.</p></section>
  </>;
}
