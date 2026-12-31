import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import {
  calculate,
  delta,
  sst,
  ssb,
  showsCode,
  state,
  asOf,
  domain,
} from "../src/model";
import { pages } from "../src/pages";
import { mentor, sessions } from "../src/mentorship";
import { articles } from "../src/articles";
import { pdf, pattern } from "../src/model";
import { resourceGroups, resourceHubPath } from "../src/resources";
test("referral gates and expiry", () => {
  assert.ok(delta.courses);
  assert.equal(sst.code, "DEEP6F37");
  assert.equal(delta.code, "DEEP2894");
  assert.equal(ssb.code, null);
  assert.equal(state(ssb), "pending");
  for (const o of [sst, delta]) {
    assert.equal(state(o), "code-only");
    assert.equal(state({ ...o, codeConfirmed: false }), "pending");
    assert.equal(state({ ...o, publication: "paused" }), "paused");
    assert.equal(state({ ...o, expiresAt: "2026-12-18" }, asOf), "expired");
  }
  const active = {
    ...delta,
    publication: "active" as const,
    promotionAllowed: true,
    benefitConfirmed: true,
    cohort: "test",
    steps: ["test"],
    verifiedAt: asOf,
  };
  assert.equal(state(active, asOf), "active");
  assert.equal(state({ ...active, expiresAt: "2026-12-18" }, asOf), "expired");
  assert.equal(state(active, "2027-02-01"), "pending");
  assert.equal(state({ ...active, publication: "paused" }), "paused");
  assert.throws(() =>
    state({ ...active, referralUrl: "https://example.org/" }),
  );
  assert.throws(() => state({ ...active, discount: 600 }));
});
test("calculations", () => {
  assert.equal(calculate(false, false, 480, 600), "80.00%");
  assert.equal(calculate(false, false, 0, 600), "0.00%");
  assert.equal(calculate(true, false, 1000, 50), "₹500 saved · ₹500 payable");
  assert.equal(calculate(true, true, 2999, 500), "₹500 saved · ₹2,499 payable");
  for (const [a, b] of [
    [1, 0],
    [2, 1],
    [-1, 2],
    [NaN, 2],
    [Infinity, 2],
  ])
    assert.throws(() => calculate(false, false, a, b));
  assert.throws(() => calculate(true, true, 20, 21));
  assert.throws(() => calculate(true, false, 20, 101));
});
test("static SEO, publication and internal links", () => {
  const sitemap = readFileSync("dist/sitemap.xml", "utf8");
  for (const key of ["title", "path", "description"] as const)
    assert.equal(new Set(pages.map((p) => p[key])).size, pages.length);
  for (const p of pages) {
    const html = readFileSync(
      "dist" + (p.path === "/" ? "/index" : p.path) + ".html",
      "utf8",
    );
    assert.equal(html.match(/<h1>/g)?.length, 1);
    assert.ok(html.includes('rel="canonical" href="' + domain + p.path + '"'));
    if (p.path === "/") {
      assert.doesNotMatch(html, /data-copy-offer=|DEEP6F37|DEEP2894|Code pending/);
      assert.match(html, /data-v2-search/);
    } else if (p.path === resourceHubPath) {
      assert.ok(html.includes(delta.code!));
      assert.ok(!html.includes(sst.code!));
      assert.equal(html.match(/data-copy-offer=/g)?.length, 1);
    } else if (!p.offer || !showsCode(state(p.offer)))
      assert.ok(!html.includes("DEEP"));
    else {
      assert.ok(html.includes(p.offer.code!));
      assert.ok(html.includes('data-copy-offer="' + p.offer.id + '"'));
      assert.ok(
        html.includes(
          'href="' + (p.offer.referralUrl ?? p.offer.officialInfoUrl) + '"',
        ),
      );
    }
    assert.equal(
      sitemap.includes("<loc>" + domain + p.path + "</loc>"),
      !p.hidden && !p.toolPending,
    );
    if (p.toolPending) assert.match(html, /noindex,follow/);
    if (!p.hidden) JSON.parse(html.match(/ld\+json">(.+?)<\/script>/)![1]);
    for (const [, href] of html.matchAll(/<a [^>]*href="(\/[^"#]*)/g))
      assert.ok(
        pages.some((q) => q.path === href) || (href.startsWith("/resources/") && existsSync("dist" + href)),
        href,
      );
  }
});

test("discounts and crawlable linked metadata", () => {
  const home = readFileSync("dist/index.html", "utf8");
  assert.doesNotMatch(home, /data-copy-offer=|50% off the Scaler NSET application fee|₹500 off eligible Delta courses/);
  assert.match(home, /application-discounts/);
  assert.doesNotMatch(home, /data-copy-offer="ssb-ug"/);
  const robots = readFileSync("dist/robots.txt", "utf8");
  assert.ok(
    robots.includes("Allow: /") && robots.includes(domain + "/sitemap.xml"),
  );
  for (const p of pages) {
    const html = readFileSync(
      "dist" + (p.path === "/" ? "/index" : p.path) + ".html",
      "utf8",
    );
    assert.ok(
      html.includes('property="og:url" content="' + domain + p.path + '"'),
    );
    assert.ok(html.includes('name="twitter:image"'));
    if (p.hidden) {
      assert.ok(html.includes("noindex,follow"));
      continue;
    }
    const graph = JSON.parse(html.match(/ld\+json">(.+?)<\/script>/)![1])[
      "@graph"
    ] as Record<string, unknown>[];
    const ids = new Set(graph.map((n) => n["@id"]));
    assert.equal(ids.size, graph.length);
    for (const [, id] of JSON.stringify(graph).matchAll(/"@id":"([^"]+)"/g))
      assert.ok(ids.has(id));
    const types = graph.map((n) => n["@type"]);
    for (const kind of ["Organization", "WebSite", "WebPage"])
      assert.ok(types.includes(kind));
    assert.equal(types.includes("BreadcrumbList"), p.path !== "/");
    assert.equal(types.includes("Article"), !!p.article);
    if (p.article)
      assert.ok(graph.find((n) => n["@type"] === "Article")?.citation);
    for (const [, path] of html.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g))
      assert.ok(readFileSync("dist" + path).length);
  }
});

test("mentorship links, booking prices, public resource and sitemap", () => {
  const html = readFileSync("dist/mentorship.html", "utf8");
  assert.ok(readFileSync("dist/sitemap.xml", "utf8").includes(domain + "/mentorship"));
  assert.ok(html.includes(mentor.resources));
  assert.ok(readFileSync("dist/about.html", "utf8").includes(mentor.resources));
  for (const session of sessions) {
    assert.ok(html.includes(session.bookingUrl));
    assert.ok(html.includes('data-service-price="' + session.price + '"'));
    assert.ok(html.includes(session.duration + " min"));
  }
  for (const page of pages) {
    const body = readFileSync("dist" + (page.path === "/" ? "/index" : page.path) + ".html", "utf8");
    assert.doesNotMatch(body, /github\.com\/DeeKush\/LifeBeyondJEE/i);
  }
});

test("current guide facts, sources and practice material", () => {
  for (const article of articles) {
    const html = readFileSync("dist" + article.path + ".html", "utf8");
    const graph = JSON.parse(html.match(/ld\+json">(.+?)<\/script>/)![1])["@graph"];
    assert.deepEqual(
      graph.find((node: { "@type": string }) => node["@type"] === "Article").citation,
      article.sources.map(source => source.url),
    );
    for (const source of article.sources)
      assert.ok(html.includes('href="' + source.url + '"'), source.url);
  }
  const nset = readFileSync("dist" + pattern + ".html", "utf8");
  assert.ok(nset.includes(pdf));
  assert.match(nset, /90 minutes/);
  assert.match(nset, /Mathematics<\/th><td>5<\/td><td>9<\/td><td>14<\/td><td>56<\/td>/);
  assert.match(nset, /Logical reasoning<\/th><td>4<\/td><td>7<\/td><td>11<\/td><td>44<\/td>/);
  assert.equal((nset.match(/<summary>Show solution<\/summary>/g) || []).length, 6);
});

test("free resource hub, attribution, sponsored conversion paths and schema", () => {
  const html = readFileSync("dist" + resourceHubPath + ".html", "utf8");
  const sitemap = readFileSync("dist/sitemap.xml", "utf8");
  assert.ok(sitemap.includes(domain + resourceHubPath));
  const graph = JSON.parse(html.match(/ld\+json">(.+?)<\/script>/)![1])["@graph"];
  const items = resourceGroups.flatMap(group => group.items);
  assert.equal(graph.find((node: { "@type": string }) => node["@type"] === "ItemList").itemListElement.length, items.length);
  for (const group of resourceGroups) {
    assert.ok(html.includes('id="' + group.id + '"'));
    for (const resource of group.items) {
      assert.ok(html.includes('data-resource-id="' + resource.id + '"'));
      assert.ok(html.includes('href="' + resource.href + '"'));
      assert.ok(html.includes(resource.creator));
      if (resource.kind === "video") {
        assert.ok(resource.duration && resource.year && resource.context);
      }
    }
  }
  assert.match(html, /rel="sponsored noopener" data-referral-offer="delta"/);
  assert.ok(html.includes(delta.referralUrl!));
  assert.match(html, /₹500 off eligible Delta courses/);
  for (const session of sessions) assert.ok(html.includes(session.bookingUrl));
  assert.doesNotMatch(html, /<iframe|type="email"|type="password"/);
  assert.match(html, /data-plan-form/);
  assert.ok(html.indexOf('id="interviews"') < html.indexOf('id="delta-support"'));
});
import { collegeCost, collegeRoi, eligibility } from "../src/journey";
test("eligibility boundary and unresolved results", () => {
  assert.match(eligibility(60, "yes"), /appear to meet/);
  assert.match(eligibility(59.99, "yes"), /may not meet/);
  assert.match(eligibility(null, "yes"), /uncertain/);
  assert.match(eligibility(100, "no"), /may not meet/);
});
test("college estimates account for deposits, scholarships and accommodation years", () => {
  const result = collegeCost({ years:4, admission:50000, tuition:[450000,525000,525000,250000], hostel:136000, mess:60000, scholarship:0, parallel:0, transport:0, equipment:0, personal:0, travel:0, inflation:0, deposit:25000, accommodationYears:3 });
  assert.equal(result.total, 2388000);
  assert.equal(result.cash, 2413000);
  assert.equal(result.yearly[3].living, 0);
  const roi = collegeRoi({ cost:100000, years:1, scholarship:0, annual:120000, growth:0, search:0, expenses:0, horizon:3, alternativeCost:100000, alternativeYears:1, alternativeAnnual:0 });
  assert.equal(roi.final.primary, 140000);
  assert.equal(roi.breakEven, 2);
  assert.equal(roi.comparative, null);
});
test("ROI independent assumptions, tuition-only scholarships and no break-even", () => {
  const result=collegeRoi({cost:1000000,tuitionPortion:400000,scholarship:50,years:4,annual:0,growth:0,search:12,expenses:10000,horizon:10,alternativeCost:200000,alternativeYears:2,alternativeAnnual:240000,alternativeGrowth:0,alternativeSearch:0,alternativeExpenses:5000});
  assert.equal(result.points[0].primary,-800000);
  assert.equal(result.final.primary,-1520000);
  assert.equal(result.final.alternative,1240000);
  assert.equal(result.breakEven,undefined);
});
test("ROI zero investment and delayed income",()=>{
  const result=collegeRoi({cost:0,tuitionPortion:0,scholarship:0,years:2,annual:120000,growth:0,search:12,expenses:5000,horizon:5,alternativeCost:0,alternativeYears:1,alternativeAnnual:0,alternativeGrowth:0,alternativeSearch:0,alternativeExpenses:0});
  assert.equal(result.final.primary,60000);
  assert.equal(result.comparative,null);
});

import { jeeMarks, percentage } from "../src/exam-tools";
test("JEE marks and extra percentage edge cases", () => {
  assert.equal(jeeMarks([{correct:18,wrong:3},{correct:15,wrong:4},{correct:12,wrong:3}]).total,170);
  assert.equal(jeeMarks(Array(3).fill({correct:0,wrong:25})).total,-75);
  assert.throws(()=>jeeMarks(Array(3).fill({correct:20,wrong:8})));
  assert.throws(()=>jeeMarks(Array(3).fill({correct:1.5,wrong:0})));
  assert.equal(percentage("marks",489,500),97.8);
  assert.equal(percentage("change",100,80),-20);
  assert.equal(percentage("of",25,200),50);
  assert.equal(percentage("target",60,500),300);
  assert.throws(()=>percentage("marks",1,0));
  assert.throws(()=>percentage("change",0,1));
});

test("Delta dashboard evidence and checkout guidance stay distinct", () => {
  const html = readFileSync("dist/" + delta.slug + ".html", "utf8");
  assert.match(html, /Last verified <time dateTime="2026-12-22">22 December 2026/);
  assert.match(html, /independent certification by Delta/);
  assert.ok(html.includes("https://www.thedelta.co.in/refer"));
  assert.ok(html.includes(">" + delta.referralUrl + "</a>"));
  assert.equal(html.match(/Where do I enter the Delta Education referral code/g)?.length, 1);
  for (const name of ["code", "discounts"]) {
    assert.match(html, new RegExp('<img [^>]*src="/delta-' + name + '.webp"[^>]*alt="[^"]+"'));
  }
  assert.doesNotMatch(html, /₹750|You earn/);
});

test("new resource downloads, current video references and indexable route", () => {
  const html = readFileSync("dist/jee-preparation-resources.html", "utf8");
  for (const [name, pages] of [["Maths-Cheat-Sheet","56"],["30-Day-Roadmap", "55"], ["30-Day-Print-Planner", "6"], ["Error-Book-and-Mock-Analysis", "8"]]) {
    const file = "LifeBeyondJEE-" + name + ".pdf";
    assert.ok(html.includes(file));
    assert.ok(html.includes(pages + " pages"));
    assert.equal(readFileSync("dist/resources/jee/" + file).subarray(0,4).toString(), "%PDF");
  }
  const hub = readFileSync("dist/nset-preparation-resources.html", "utf8");
  for (const id of ["d1YMiuGi6wE","nF5WoiejXYk"]) {
    assert.ok(hub.includes('data-feature-video="' + id + '"'));
    assert.ok(hub.includes("https://www.youtube.com/watch?v=" + id));
  }
  assert.ok(hub.includes("25 questions"));
  assert.ok(hub.includes("11:00 AM–12:30 PM IST"));
  assert.ok(readFileSync("dist/sitemap.xml","utf8").includes("/jee-preparation-resources"));
  assert.ok(!readFileSync("dist/sitemap.xml","utf8").includes("/tools/college-predictor"));
});

test("NSET guide jump targets, study plans, sources and JEE practice", () => {
  const html = readFileSync("dist" + pattern + ".html", "utf8");
  for(const id of ["part-0","part-1","part-2","part-3","part-4","part-5","part-6","exam-format","latest-videos"]){
    assert.equal(html.split('id="'+id+'"').length-1,1,id);
  }
  for(const count of [3,7,14]){
    assert.ok(html.includes('aria-controls="days-'+count+'"'));
    const tasks = Array.from(html.matchAll(new RegExp('data-task="'+count+'-([0-9]+)"',"g")), m=>m[1]);
    assert.equal(new Set(tasks).size,count);
  }
  for (const page of ["/exams/jee-main-2027","/jee-preparation-resources"]){
    const jee = readFileSync("dist"+page+".html","utf8");
    for(const topic of ["physics","chemistry","maths","mocks/build","mocks"]) {
      assert.ok(jee.includes('href="https://www.scaler.com/school-of-technology/resources/jee-pyq/'+topic+'"'));
    }
  }
});

test("The original maths PDF and NSET offer date remain reachable", () => {
  const read = (route:string) => readFileSync("dist/"+route+".html","utf8");
  const file = "/resources/jee/"+"LifeBeyondJEE-Maths-Cheat-Sheet"+".pdf";
  for(const path of ["index","jee-preparation-resources","exams/jee-main-2027"]){
    const html = read(path);
    assert.ok(html.includes('href="'+file+'"'),path);
    assert.ok(html.includes('data-jee-download="maths-cheat-sheet"'),path);
    assert.ok(html.includes('data-jee-preview="maths-cheat-sheet"'),path);
    assert.ok(html.includes('id="jee-pyqs"'),path);
  }
  const jee=read("jee-preparation-resources");
  assert.ok(jee.includes('id="downloads"') && jee.includes('id="mock-analysis"'));
  assert.ok(jee.includes('href="https://drive.google.com/file/d/1Y_ugwf2a3Sgufwpm0WBq8F49TdeViNUx/view"'));
  assert.equal((jee.match(/<article class="download-card"/g)||[]).length,4);
  assert.ok(read("guides/scaler-nset-admission").includes("28 Jan"));
});
