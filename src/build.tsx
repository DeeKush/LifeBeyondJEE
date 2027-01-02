import {
  cpSync,
  mkdirSync,
  writeFileSync,
  copyFileSync,
  readFileSync,
} from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { createHash } from "node:crypto";
import { build, transformSync } from "esbuild";
import { Menu, ChevronRight } from "lucide-react";
import { pages, type Page } from "./pages";
import { domain, state, sst, delta } from "./model";
import tokens from "./design-tokens.json";
import { mentor, sessions, mentorshipFAQs } from "./mentorship";
import { resourceGroups, resourceHubPath } from "./resources";
import { jeeResources, jeeResourcePath, pdfPath } from "./jee-resources";
import { nsetVideos, videoUrl } from "./nset-update";
// Editorial dates are independent of build time and offer rechecks.
const modified = (p: Page) => p.modified ?? "2026-12-19";
const indexable = (p: Page) => !p.hidden && !p.toolPending;
const live = process.env.VERCEL_ENV === "production";
const ga = process.env.VITE_GA_MEASUREMENT_ID || "G-8VY2KCD5JP";
const homeNav = [
  ["/exams", "Exams"],
  ["/colleges", "Colleges"],
  ["/guides", "Free resources"],
  ["/tools", "Tools"],
  ["/community", "Community"],
  ["/mentorship", "Mentorship"],
];
const nav = [
  ["/colleges", "Colleges"],
  ["/exams", "Exams"],
  ["/guides", "Resources"],
  ["/tools", "Tools"],
  ["/community", "Community"],
  ["/about", "About"],
];
function Layout({ page: p }: { page: Page }) {
  const url = domain + p.path,
    title = p.searchTitle ?? p.title + " | LifeBeyondJEE",
    image = domain + "/logo-icon.png";
  const parent =
    p.article || p.resourceCollection || p.path === jeeResourcePath
      ? "/guides"
      : p.path.startsWith("/tools/")
        ? "/tools"
        : p.offer
          ? "/application-discounts"
          : "";
  const trail = [
    ["/", "Home"],
    ...[...nav, ["/application-discounts", "Application discounts"]].filter(
      ([href]) => href === parent,
    ),
    [p.path, p.title],
  ];
  const publisher = { "@id": domain + "/#organization" };
  const person = { "@id": domain + "/about#deepak-kushwaha" };
  const hasMentor = p.path === "/about" || p.path === "/mentorship";
  const site = { "@id": domain + "/#website" };
  const page = { "@id": url + "#webpage" };
  const crumbs = { "@id": url + "#breadcrumb" };
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        ...publisher,
        "@type": "Organization",
        name: "LifeBeyondJEE",
        url: domain + "/",
        logo: domain + "/logo-icon.png",
        ...(hasMentor ? { founder: person } : {}),
      },
      ...(hasMentor
        ? [
            {
              ...person,
              "@type": "Person",
              name: mentor.name,
              url: domain + "/about#deepak-kushwaha",
              sameAs: [mentor.portfolio, mentor.topmate, mentor.linkedin],
              description:
                "Current SST student, batch of 2029, and founder of LifeBeyondJEE.",
            },
          ]
        : []),
      ...(p.path === "/mentorship"
        ? [
            ...sessions.map((session) => ({
              "@id": url + "#" + session.id,
              "@type": "Service",
              name: session.title,
              description: session.description,
              provider: person,
              offers: {
                "@type": "Offer",
                ...(session.price === 0
                  ? { price: 0, priceCurrency: "INR" }
                  : {}),
                url: session.bookingUrl,
              },
            })),
            {
              "@id": url + "#faq",
              "@type": "FAQPage",
              mainEntity: mentorshipFAQs.map(([question, answer]) => ({
                "@type": "Question",
                name: question,
                acceptedAnswer: { "@type": "Answer", text: answer },
              })),
            },
          ]
        : []),
      {
        ...site,
        "@type": "WebSite",
        name: "LifeBeyondJEE",
        url: domain + "/",
        publisher,
        inLanguage: "en-IN",
      },
      {
        ...page,
        "@type": "WebPage",
        name: p.title,
        url,
        description: p.description,
        isPartOf: site,
        inLanguage: "en-IN",
        ...(p.offer === sst
          ? { dateModified: modified(p), citation: [sst.officialInfoUrl, sst.officialFaqUrl] }
          : {}),
        ...(p.offer === delta
          ? {
              dateModified: modified(p),
              citation: [
                "https://www.thedelta.co.in/refer",
                delta.officialInfoUrl,
              ],
            }
          : {}),
        ...(p.resourceCollection
          ? {
              dateModified: modified(p),
              citation: [
                sst.officialInfoUrl,
                delta.officialInfoUrl,
                ...nsetVideos.map((v) => videoUrl(v.id)),
              ],
            }
          : {}),
        ...(p.path !== "/" ? { breadcrumb: crumbs } : {}),
        ...(p.path.startsWith("/tools/") && !p.toolPending
          ? { mainEntity: { "@id": url + "#calculator" } }
          : {}),
        ...(p.article ? { mainEntity: { "@id": url + "#article" } } : {}),
        ...(p.resourceCollection
          ? { mainEntity: { "@id": url + "#resources" } }
          : {}),
        ...(p.path === jeeResourcePath
          ? {
              mainEntity: { "@id": url + "#downloads" },
              dateModified: modified(p),
              isAccessibleForFree: true,
            }
          : {}),
      },
      ...(p.path.startsWith("/tools/") && !p.toolPending
        ? [
            {
              "@id": url + "#calculator",
              "@type": "WebApplication",
              name: p.title,
              url,
              applicationCategory: "EducationalApplication",
              operatingSystem: "Any",
              offers: { "@type": "Offer", price: 0, priceCurrency: "INR" },
            },
          ]
        : []),
      ...(p.path === jeeResourcePath
        ? [
            {
              "@type": "ItemList",
              "@id": url + "#downloads",
              name: "Free JEE Main 2027 preparation PDFs",
              itemListElement: jeeResources.map((r, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: r.name,
                item: {
                  "@type": "DigitalDocument",
                  name: r.name,
                  description: r.desc,
                  url: domain + pdfPath(r.file),
                  encodingFormat: "application/pdf",
                  isAccessibleForFree: true,
                  creator: publisher,
                },
              })),
            },
          ]
        : []),
      ...(p.resourceCollection
        ? [
            {
              "@id": url + "#resources",
              "@type": "ItemList",
              name: "Free NSET 2027 preparation resources",
              itemListElement: resourceGroups
                .flatMap((group) => group.items)
                .map((resource, index) => ({
                  "@type": "ListItem",
                  position: index + 1,
                  name: resource.title,
                  url: resource.href.startsWith("/")
                    ? domain + resource.href
                    : resource.href,
                })),
            },
          ]
        : []),
      ...(p.path !== "/"
        ? [
            {
              ...crumbs,
              "@type": "BreadcrumbList",
              itemListElement: trail.map(([href, name], i) => ({
                "@type": "ListItem",
                position: i + 1,
                name,
                item: domain + href,
              })),
            },
          ]
        : []),
      ...(p.article
        ? [
            {
              "@id": url + "#article",
              "@type": "Article",
              headline: p.title,
              description: p.description,
              dateModified: modified(p),
              mainEntityOfPage: page,
              image,
              author: publisher,
              publisher,
              inLanguage: "en-IN",
              citation: p.articleSources?.map(({ url }) => url),
            },
          ]
        : []),
    ],
  };
  return (
    <html lang="en-IN">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{title}</title>
        <meta name="description" content={p.description} />
        {live && p.path === "/" && (
          <meta
            name="msvalidate.01"
            content="6C2F368183F287C9DE12CEB0B7B8061E"
          />
        )}
        <meta
          name="robots"
          content={live && indexable(p) ? "index,follow" : "noindex,follow"}
        />
        <link rel="canonical" href={url} />
        <link rel="icon" href="/logo-icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/logo-icon.png" />
        <meta property="og:site_name" content="LifeBeyondJEE" />
        <meta property="og:locale" content="en_IN" />
        <meta property="og:image:width" content="512" />
        <meta property="og:image:height" content="512" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={p.description} />
        <meta name="twitter:image" content={image} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={p.description} />
        <meta property="og:url" content={url} />
        <meta property="og:type" content={p.article ? "article" : "website"} />
        <meta property="og:image" content={image} />
        <meta property="og:image:alt" content={"LifeBeyondJEE logo"} />
        <meta name="twitter:card" content="summary_large_image" />
        <link
          rel="preload"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
          href={p.path === "/" ? fonts.inter : fonts.manrope}
        />
        <link rel="stylesheet" href={styleURL} />
        {!p.hidden && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        )}
        <script src={scriptURL} defer />
      </head>
      <body
        data-ga={live && p.path !== "/404" ? ga : undefined}
        data-path={p.path}
        data-offer={p.offer?.id}
        data-status={p.offer ? state(p.offer) : undefined}
        data-article={p.article ? "yes" : undefined}
      >
        <a className="skip" href="#main">
          Skip to content
        </a>
        <header>
          <div className="wrap row">
            <a href="/" className="logo">
              <img
                src="/logo.svg"
                width="210"
                height="35"
                alt="LifeBeyondJEE home"
              />
            </a>
            <button
              aria-label="Navigation menu"
              aria-expanded="false"
              aria-controls="nav"
            >
              <Menu />
            </button>
            <nav id="nav" aria-label="Main">
              {(p.path === "/" ? homeNav : nav).map(([href, label]) => (
                <a
                  key={href}
                  className={
                    p.path === "/" && href === "/mentorship"
                      ? "home-nav-cta"
                      : undefined
                  }
                  href={href}
                  aria-current={
                    p.path === href
                      ? "page"
                      : parent === href
                        ? "location"
                        : undefined
                  }
                >
                  {label}
                </a>
              ))}
            </nav>
          </div>
        </header>
        <main id="main" className="wrap">
          {p.path !== "/" && (
            <nav aria-label="Breadcrumb">
              {trail.map(([href, label], i) =>
                i === trail.length - 1 ? (
                  <span key={href}>{label}</span>
                ) : (
                  <a href={href} key={href}>
                    {label}
                    <ChevronRight />
                  </a>
                ),
              )}
            </nav>
          )}
          {p.body}
        </main>
        <footer>
          <div className="wrap">
            <div>
              <a href="/">
                <img
                  src="/logo-white.svg"
                  alt="LifeBeyondJEE home"
                  width="185"
                  height="31"
                />
              </a>
              <small>
                Independent, student-led guidance.
                <br />
                We may earn referral commissions.
                {p.path === "/" && <><br/>Student and campus imagery is illustrative.</>}
              </small>
            </div>
            {p.path === "/" ? (
              <>
                <div>
                  <strong>Explore</strong>
                  <a href="/exams">Exams</a>
                  <a href="/colleges">Colleges</a>
                  <a href={jeeResourcePath}>Free resources</a>
                  <a href={resourceHubPath}>NSET resources</a>
                  <a href="/tools">Tools</a>
                </div>
                <div>
                  <strong>Connect</strong>
                  <a href="/about">About</a>
                  <a href="/mentorship">Mentorship</a>
                  <a href="/community">Community</a>
                  <a href="/contact">Contact &amp; corrections</a>
                  <a
                    href={mentor.portfolio}
                    data-mentorship-event="mentor_portfolio_click"
                    data-placement="footer"
                  >
                    Built by Deepak Kushwaha
                  </a>
                </div>
                <div>
                  <strong>Transparency</strong>
                  <a href="/editorial-policy">Editorial policy</a>
                  <a href="/referral-disclosure">Referral disclosure</a>
                  <a href="/application-discounts">Application discounts</a>
                  <a href="/privacy">Privacy</a>
                </div>
              </>
            ) : (
              <>
                <div>
                  <a href="/about">About</a>
                  <a href="/mentorship">Mentorship</a>
                  <a href={resourceHubPath}>Free NSET resources</a>
                  <a href="/contact">Contact & corrections</a>
                  <a
                    href={mentor.portfolio}
                    data-mentorship-event="mentor_portfolio_click"
                    data-placement="footer"
                  >
                    Built by Deepak Kushwaha
                  </a>
                </div>
                <div>
                  <a href="/editorial-policy">Editorial policy</a>
                  <a href="/application-discounts">Application discounts</a>
                  <a href="/referral-disclosure">Referral disclosure</a>
                  <a href="/community">Community</a>
                  <a href="https://www.reddit.com/r/LifeBeyondJEE/">Reddit</a>
                  <a href="/privacy">Privacy</a>
                </div>
                <div>
                  <a href={sst.officialInfoUrl}>Scaler admissions</a>
                  <a href={delta.officialInfoUrl}>Delta Education</a>
                </div>
              </>
            )}
          </div>
        </footer>
      </body>
    </html>
  );
}
mkdirSync("dist", { recursive: true });
cpSync("public", "dist", { recursive: true });
const write = (f: string, value: string) => writeFileSync("dist/" + f, value);
mkdirSync("dist/assets", { recursive: true });
function asset(name: string, extension: string, contents: Uint8Array | string) {
  const hash = createHash("sha256").update(contents).digest("hex").slice(0, 16);
  const path = "/assets/" + name + "-" + hash + "." + extension;
  writeFileSync("dist" + path, contents);
  return path;
}
function fontFile(font: string) {
  const root = "node_modules/@fontsource-variable/" + font;
  copyFileSync(root + "/LICENSE", "dist/" + font + "-license.txt");
  return asset(
    font,
    "woff2",
    readFileSync(root + "/files/" + font + "-latin-wght-normal.woff2"),
  );
}
const fonts = { inter: fontFile("inter"), manrope: fontFile("manrope") };
const tokensCSS =
  ":root{" +
  Object.entries(tokens.colors)
    .map(([k, v]) => "--" + k + ":" + v)
    .join(";") +
  "}";
const styles = readFileSync("src/style.css", "utf8")
  .replace("/manrope.woff2", fonts.manrope)
  .replace("/inter.woff2", fonts.inter);
const styleURL = asset(
  "style",
  "css",
  transformSync(tokensCSS + styles, { loader: "css", minify: true }).code,
);
const script = await build({
  entryPoints: ["src/client.ts"],
  bundle: true,
  minify: true,
  write: false,
});
const scriptURL = asset("client", "js", script.outputFiles[0].contents);
for (const page of pages) {
  const name = page.path === "/" ? "/index" : page.path;
  mkdirSync("dist" + name.slice(0, name.lastIndexOf("/")), { recursive: true });
  write(
    name.slice(1) + ".html",
    "<!doctype html>" + renderToStaticMarkup(<Layout page={page} />),
  );
}
write(
  "sitemap.xml",
  '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    pages
      .filter(indexable)
      .map(
        (p) =>
          "<url><loc>" +
          domain +
          p.path +
          "</loc><lastmod>" +
          modified(p) +
          "</lastmod></url>",
      )
      .join("\n") +
    "</urlset>",
);
write(
  "robots.txt",
  "# Public search crawlers, including Brave Search, may fetch indexable educational pages.\nUser-agent: *\nAllow: /\n\nUser-agent: OAI-SearchBot\nUser-agent: Claude-SearchBot\nUser-agent: Claude-User\nUser-agent: ChatGPT-User\nAllow: /\n\nSitemap: " +
    domain +
    "/sitemap.xml\n",
);
console.log(
  "Built",
  pages.length,
  "static pages",
  live ? "production" : "preview (noindex)",
);
if (process.argv.includes("--serve")) await import("./serve");
