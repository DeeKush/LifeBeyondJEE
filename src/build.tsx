import {
  cpSync,
  mkdirSync,
  writeFileSync,
  copyFileSync,
  readFileSync,
} from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { build } from "esbuild";
import { Menu, ChevronRight } from "lucide-react";
import { pages, type Page } from "./pages";
import { domain, asOf, state, sst, delta } from "./model";
import tokens from "./design-tokens.json";
const live = process.env.VERCEL_ENV === "production";
const ga = process.env.VITE_GA_MEASUREMENT_ID || "G-8VY2KCD5JP";
const nav = [
  ["/#referrals", "Referrals"],
  ["/guides", "Guides"],
  ["/tools", "Tools"],
  ["/about", "About"],
];
function Layout({ page: p }: { page: Page }) {
  const url = domain + p.path,
    title = p.title + " | LifeBeyondJEE",
    image = domain + "/study.webp";
  const parent = p.article
    ? "/guides"
    : p.path.startsWith("/tools/")
      ? "/tools"
      : p.offer
        ? "/#referrals"
        : "";
  const trail = [
    ["/", "Home"],
    ...nav.filter(([href]) => href === parent),
    [p.path, p.title],
  ];
  const publisher = {
    "@type": "Organization",
    name: "LifeBeyondJEE",
    url: domain + "/",
    logo: domain + "/logo-icon.png",
  };
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      publisher,
      {
        "@type": "WebSite",
        name: "LifeBeyondJEE",
        url: domain + "/",
        publisher,
      },
      ...(p.path === "/"
        ? []
        : [
            {
              "@type": "BreadcrumbList",
              itemListElement: trail.map(([href, name], i) => ({
                "@type": "ListItem",
                position: i + 1,
                name,
                item: domain + href,
              })),
            },
          ]),
      ...(p.article
        ? [
            {
              "@type": "Article",
              headline: p.title,
              description: p.description,
              dateModified: asOf,
              mainEntityOfPage: url,
              image,
              author: publisher,
              publisher,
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
        <meta
          name="robots"
          content={live && !p.hidden ? "index,follow" : "noindex,follow"}
        />
        <link rel="canonical" href={url} />
        <link rel="icon" href="/logo-icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/logo-icon.png" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={p.description} />
        <meta property="og:url" content={url} />
        <meta property="og:type" content={p.article ? "article" : "website"} />
        <meta property="og:image" content={image} />
        <meta
          property="og:image:alt"
          content="A student’s study desk and application checklist"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <link
          rel="preload"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
          href="/manrope.woff2"
        />
        <link rel="stylesheet" href="/style.css" />
        {!p.hidden && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        )}
        <script src="/client.js" defer />
      </head>
      <body
        data-ga={live ? ga : undefined}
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
              {nav.map(([href, label]) => (
                <a
                  key={href}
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
              </small>
            </div>
            <div>
              <a href="/about">About</a>
              <a href="/contact">Contact & corrections</a>
            </div>
            <div>
              <a href="/editorial-policy">Editorial policy</a>
              <a href="/referral-disclosure">Referral disclosure</a>
              <a href="/privacy">Privacy</a>
            </div>
            <div>
              <a href={sst.officialInfoUrl}>Scaler admissions</a>
              <a href={delta.officialInfoUrl}>Delta Education</a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
mkdirSync("dist", { recursive: true });
cpSync("public", "dist", { recursive: true });
for (const font of ["manrope", "inter"]) {
  const root = "node_modules/@fontsource-variable/" + font;
  copyFileSync(
    root + "/files/" + font + "-latin-wght-normal.woff2",
    "dist/" + font + ".woff2",
  );
  copyFileSync(root + "/LICENSE", "dist/" + font + "-license.txt");
}
const write = (f: string, value: string) => writeFileSync("dist/" + f, value);
write(
  "style.css",
  ":root{" +
    Object.entries(tokens.colors)
      .map(([k, v]) => "--" + k + ":" + v)
      .join(";") +
    "}" +
    readFileSync("src/style.css", "utf8"),
);
await build({
  entryPoints: ["src/client.ts"],
  bundle: true,
  minify: true,
  outfile: "dist/client.js",
});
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
      .filter((p) => !p.hidden)
      .map(
        (p) =>
          "<url><loc>" +
          domain +
          p.path +
          "</loc><lastmod>" +
          asOf +
          "</lastmod></url>",
      )
      .join("\n") +
    "</urlset>",
);
write(
  "robots.txt",
  "User-agent: *\nAllow: /\nSitemap: " + domain + "/sitemap.xml\n",
);
console.log(
  "Built",
  pages.length,
  "static pages",
  live ? "production" : "preview (noindex)",
);
if (process.argv.includes("--serve")) await import("./serve");
