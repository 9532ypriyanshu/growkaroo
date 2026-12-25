import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { Site } from "./App";
import { pageMetadata, pagePaths } from "./lib/seo";
import { BRAND } from "./data/site";

// Produce the real routed page for every direct request, without a loader or entrance effects.
export function writePages(dir: string) {
  const template = readFileSync(join(dir, "index.html"), "utf8");
  const titles = new Set<string>();
  const descriptions = new Set<string>();
  for (const path of [...pagePaths, "/404"]) {
    const { title, description, meta, links, json } = pageMetadata(path);
    if (!title || !description || titles.has(title) || descriptions.has(description) || title.includes("undefined")) {
      throw new Error(`Missing or duplicate search metadata: ${path}`);
    }
    titles.add(title);
    descriptions.add(description);
    const head = renderToStaticMarkup(<>
      <title>{title}</title>
      {meta.map((attrs) => <meta key={attrs.name ?? attrs.property} {...attrs} data-page-meta="" />)}
      {links.map((attrs) => <link key={attrs.hrefLang ?? attrs.rel} {...attrs} data-page-meta="" />)}
      {json && <script type="application/ld+json" id="gk-page-jsonld" dangerouslySetInnerHTML={{ __html: json }} />}
    </>);
    const html = renderToStaticMarkup(
      <div id="root"><StaticRouter location={path}><AnimatePresence initial={false}><Site /></AnimatePresence></StaticRouter></div>,
    );
    // React 19 emits image preload links ahead of the root element.
    const start = html.indexOf('<div id="root">');
    if (start < 0 || !html.includes("<h1") || (json && html.includes("Error 404"))) throw new Error(`Invalid page: ${path}`);
    const doc = template.replace("<title>Grow Karoo</title>", () => head + html.slice(0, start))
      .replace('<div id="root"></div>', () => html.slice(start));
    if (!doc.includes(head) || !doc.includes("<main")) throw new Error(`Missing template slot: ${path}`);
    const file = join(dir, path === "/" ? "index.html" : `${path.slice(1)}.html`);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, doc);
  }
  const urls = pagePaths.map((path) => `  <url><loc>${BRAND.site}${path}</loc></url>`).join("\n");
  writeFileSync(join(dir, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
  console.log(`Pre-rendered ${pagePaths.length} canonical pages and the 404 page.`);
}
