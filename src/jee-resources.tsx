import { ArrowRight, Download, FileText } from "lucide-react";
export const jeeResourcePath = "/jee-preparation-resources";
export const mathsSheet = { id:"maths-cheat-sheet", name:"JEE Main Maths Cheat Sheet", file:"LifeBeyondJEE-Maths-Cheat-Sheet", pages:56, preview:["1","2"], desc:"Revise 42 worked patterns across 14 maths units, from sets and quadratics to calculus and vectors.", use:"Use the index on page 2. Try a pattern on pages 4 to 17, cover the solution, then practise the same concept on a fresh question." } as const;
export const jeeResources = [
  mathsSheet,
  { id:"roadmap", name:"30-day JEE Main roadmap", file:"LifeBeyondJEE-30-Day-Roadmap", pages:55, preview:["01","02"], desc:"Choose a beginner or revision route, use the 25-day topic grid, attempt chapter drills and reserve the final five days for timed papers and corrections.", use:"Start with the diagnostic and select a pace that matches how much syllabus you already know." },
  { id:"print-planner", name:"30-day printable study planner", file:"LifeBeyondJEE-30-Day-Print-Planner", pages:6, preview:["1","2"], desc:"Print subject-by-subject daily checklists for Physics, Chemistry and Mathematics. Follow the beginner or revision plan and record your progress.", use:"Keep it beside your desk, tick completed topics and repeat days where you still need help." },
  { id:"mock-analysis", name:"Error book & mock analysis", file:"LifeBeyondJEE-Error-Book-and-Mock-Analysis", pages:8, preview:["1","2"], desc:"Review right, wrong, skipped and slow questions, identify the first mistake, log the correction and schedule a retry without hints.", use:"Fill it after every mock; revisit the same mistakes before your next paper." },
] as const;
export const pdfPath = (file:string) => "/resources/jee/" + file + ".pdf";
const previewPath = (file:string, page:string) => "/resources/previews/" + file + "-" + page + ".jpg";
export const driveSheet = "https://drive.google.com/file/d/1Y_ugwf2a3Sgufwpm0WBq8F49TdeViNUx/view";
export function MathsLinks({place}:{place:string}) {
  return <div className="sheet-links">
    <a className="button" href={pdfPath(mathsSheet.file)} download data-jee-download={mathsSheet.id} data-placement={place}><Download size={17}/> Download free PDF</a>
    <a className="button outline" href={pdfPath(mathsSheet.file)} data-jee-preview={mathsSheet.id} data-placement={place} target="_blank" rel="noopener">Preview PDF</a>
  </div>
}
export function JEEResourcePromo() {
  return <div className="download-promo"><div><h2>Free JEE Main 2027 resources</h2><p>Revise with the Maths Cheat Sheet, plan study sessions and review mock mistakes. Free PDFs with no sign-up.</p><a href={jeeResourcePath+"#maths-cheat-sheet"}>Maths Cheat Sheet</a> · <a href={jeeResourcePath+"#jee-pyqs"}>Chapter PYQs</a></div><a className="button" href={jeeResourcePath}>Explore free PDFs <ArrowRight /></a></div>;
}
const pyqUrl = "https://www.scaler.com/school-of-technology/resources/jee-pyq";
const mathsPractice = [
  [
    "Functions",
    "relations-and-functions"
  ],
  [
    "Quadratic equations",
    "complex-numbers-and-quadratic-equations"
  ],
  [
    "Matrices",
    "matrices"
  ],
  [
    "Counting",
    "permutations-and-combinations"
  ],
  [
    "Binomial theorem",
    "binomial-theorem"
  ],
  [
    "Sequences",
    "sequences-and-series"
  ],
  [
    "Derivatives",
    "limits-and-derivatives"
  ],
  [
    "Integrals",
    "integrals"
  ],
  [
    "Differential equations",
    "differential-equations"
  ],
  [
    "Straight lines",
    "straight-lines"
  ],
  [
    "3D geometry",
    "three-dimensional-geometry"
  ],
  [
    "Vectors",
    "vector-algebra"
  ],
  [
    "Probability",
    "probability"
  ],
  [
    "Trigonometry",
    "trigonometric-functions"
  ]
] as const;

export function JeePractice({home=false}:{home?:boolean}){
  const placement = home ? "home" : "jee_prep";
  const outbound = (label:string, slug:string) => <a key={slug} href={pyqUrl+"/"+slug}
    data-resource-id={"solv-"+slug.replaceAll("/","-")} data-resource-category="jee"
    data-resource-kind="practice" data-placement={placement}>{label}<ArrowRight size={15} aria-hidden="true"/></a>;
  return <div className="jee-practice" id="jee-pyqs">
    <h3>Practise JEE Main past questions by chapter</h3>
    <p className="fine">Free on Scaler Solv, an external site. You can try questions first. Scaler asks for phone verification to see results and worked solutions.</p>
    <div>{outbound("Maths","maths")}{outbound("Physics","physics")}{outbound("Chemistry","chemistry")}{outbound("Build a mock","mocks/build")}{outbound("Past papers & full mocks","mocks")}</div>
    {!home && <>
      <p>Choose a topic from the Maths Cheat Sheet, attempt five PYQs without notes, then record mistakes in the <a href={jeeResourcePath+"#mock-analysis"}>error book</a>. Retry them before building a timed mock.</p>
      <details className="chapter-list" open>
        <summary>Maths chapter-wise PYQs</summary>
        <div>{mathsPractice.map(([name,slug])=>outbound(name,"maths/"+slug))}</div>
      </details>
      <p><strong>Previous-year question papers from NTA</strong><br/>JEE Main B.Tech, 4 April 2026 · <a href="https://cdnbbsr.s3waas.gov.in/s3f8e59f4b2fe7c5705bf878bbd494ccdf/uploads/2026/04/202604091916616339.pdf" data-resource-id="nta-apr-04-1" data-resource-category="jee" data-resource-kind="paper" data-placement={placement}>Shift 1 PDF</a> · <a href="https://cdnbbsr.s3waas.gov.in/s3f8e59f4b2fe7c5705bf878bbd494ccdf/uploads/2026/04/20260409432593766.pdf" data-resource-id="nta-apr-04-2" data-resource-category="jee" data-resource-kind="paper" data-placement={placement}>Shift 2 PDF</a></p>
      <p className="fine">Past shifts are available by chapter. Check each full test’s label on <a href={pyqUrl} data-resource-id="solv-jee" data-resource-category="jee" data-resource-kind="practice" data-placement={placement}>Solv</a> to distinguish mocks from original papers.</p>
    </>}
  </div>
}
export function JEEResources() {
  return <>
    <section className="sheet-hero" id={mathsSheet.id}>
      <div>
        <span className="resource-kicker">FREE PDF · JEE MAIN 2027</span>
        <h1>Maths Cheat Sheet</h1>
        <p className="lead">Find a question pattern, revise the formula and try it on a past paper. Start on page 2 to jump straight to your chapter.</p>
        <MathsLinks place="jee_resources"/>
        <p className="fine">{mathsSheet.pages} pages · 4 MB · No sign-up · <a href={driveSheet}>View on Google Drive</a></p>
        <p><a href="#jee-pyqs">Practise chapter-wise PYQs</a> · <a href="#downloads">All {jeeResources.length} PDFs</a></p>
      </div>
      <a href={pdfPath(mathsSheet.file)} target="_blank" rel="noopener" data-jee-preview={mathsSheet.id} data-placement="jee_cover">
        <img src={previewPath(mathsSheet.file,"1")} width="340" height="481" alt="Preview the Maths Cheat Sheet PDF in a new tab"/>
      </a>
    </section>
    <section className="sheet-index">
      <h2>What’s inside the Maths Cheat Sheet?</h2>
      <p>Start with the reel solution on page 3. Pages 4 to 17 cover 42 patterns across 14 units. Pages 18 and 19 link examples to past papers. The formula sheets run from page 20 to 56.</p>
      <p>For example, revise matrices and determinants on page 6, check the formulas on pages 25 to 27, then <a href={pyqUrl+"/maths/matrices"} data-resource-id="solv-matrices" data-resource-category="jee" data-resource-kind="practice" data-placement="sheet">try matrix questions on Scaler Solv</a>. Scaler requests phone verification for results and solutions.</p>
      <p className="fine">A recurring method can appear in different questions. The sheet’s examples are revision prompts. They cannot tell you what will appear in your shift.</p>
    </section>
    <section><h2>Practise chapter by chapter</h2><JeePractice /></section>
    <section id="downloads"><h2>Download your preparation toolkit</h2><div className="download-grid">
    {jeeResources.map(r=><article className="download-card" key={r.id} id={r.id===mathsSheet.id?"sheet-preview":r.id}>
      <a className="download-cover" data-jee-preview={r.id} href={pdfPath(r.file)} target="_blank" rel="noopener" aria-label={"Open "+ r.name +" PDF"}>
        <img src={previewPath(r.file,r.preview[0])} alt={"First page preview of "+r.name} loading="lazy" />
      </a>
      <div className="download-body"><div className="resource-meta"><span><FileText size={15} /> PDF</span><span>{r.pages} pages</span><span>Free</span></div><h3>{r.name}</h3><p>{r.desc}</p><p className="fine">{r.use}</p>
      <div className="download-actions"><a className="button" href={pdfPath(r.file)} download data-jee-download={r.id} aria-label={"Download PDF: "+r.name}><Download size={18}/> Download PDF</a><a className="button outline" data-jee-preview={r.id} href={pdfPath(r.file)} target="_blank" rel="noopener" aria-label={"Open PDF: "+r.name}>Open PDF</a></div>
      <details className="pdf-preview"><summary>Preview pages 1–2</summary><div>{r.preview.map((page,i)=><a key={page} href={previewPath(r.file,page)} target="_blank" rel="noopener"><img src={previewPath(r.file,page)} alt={r.name+" sample page "+(i+1)} loading="lazy"/></a>)}</div></details>
      </div></article>)}
    </div></section>
    <section className="note"><h2>How to use these resources together</h2><ol><li>Use the roadmap to pick a realistic sequence of topics.</li><li>Print the planner and record daily practice, rather than trying to finish everything at once.</li><li>Attempt timed papers and log your errors in the error book. Retry missed questions before taking another test.</li></ol><p>Check the <a href="/exams/jee-main-2027">JEE Main 2027 exam guide</a> and <a href="/tools/jee-main-marks-calculator">JEE marks calculator</a>. Preparing for Scaler too? Visit the <a href="/nset-preparation-resources">free NSET preparation hub</a>.</p></section>
  </>;
}
