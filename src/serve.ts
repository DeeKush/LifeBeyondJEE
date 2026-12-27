import { createServer } from "node:http";
import { readFileSync, existsSync } from "node:fs";
import { extname } from "node:path";
import config from "../vercel.json";
const types: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "application/javascript",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".xml": "application/xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".pdf": "application/pdf",
  ".ico": "image/x-icon",
};
export const server = createServer((req, res) => {
  const url = new URL(req.url!, "http://localhost");
  const clean = url.pathname.replace(/\/+$/, "").replace(/\.html$/, "") || "/";
  const path =
    config.redirects.find((r) => !("has" in r) && !r.source.includes(":") && r.source === clean)
      ?.destination || clean;
  if (
    path !== url.pathname &&
    /^\/[\w/-]*$/.test(path) &&
    !path.startsWith("//")
  ) {
    res.writeHead(308, { Location: path + url.search });
    res.end();
    return;
  }
  let file =
    "dist" +
    (path === "/" ? "/index.html" : path + (extname(path) ? "" : ".html"));
  if (
    !/^\/[\w./-]*$/.test(path) ||
    path.includes("..") ||
    !existsSync(file) ||
    path === "/404"
  ) {
    res.statusCode = 404;
    file = "dist/404.html";
  }
  res.setHeader("Content-Type", types[extname(file)] || "text/plain");
  res.end(readFileSync(file));
}).listen(Number(process.env.PORT || 48219), "127.0.0.1", () =>
  console.log("Listening on", server.address()),
);
