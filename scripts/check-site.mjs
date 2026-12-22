/** Checks the built site: every internal link leads to a page, and every
 * fragment to an element on it. Run `yarn build` first. */
import { existsSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { globSync } from "glob";

const outDir = "dist/client";
const { redirects = [] } = JSON.parse(readFileSync("vercel.json", "utf8"));

const pages = new Map(
  globSync(`${outDir}/**/*.html`).map((file) => [
    addressOf(file),
    readFileSync(file, "utf8"),
  ])
);

const problems = [];
for (const [address, html] of pages) {
  for (const href of attributes(html, "href")) {
    const problem = checkLink(address, href);
    if (problem != null) problems.push(`${address}: ${href} ${problem}`);
  }
}
for (const { source, destination } of redirects) {
  const problem = checkLink("/", destination);
  if (problem != null) problems.push(`redirect ${source}: ${problem}`);
}

console.log(`Checked ${pages.size} pages.`);
if (problems.length > 0) {
  console.error([...new Set(problems)].join("\n"));
  process.exit(1);
}

function checkLink(address, href) {
  const url = new URL(href, "http://site" + address);
  if (href === "") return "is empty";
  if (url.host !== "site") return null;

  const path = url.pathname.replace(/\/$/, "") || "/";
  const html = pages.get(path);
  if (html == null) {
    if (existsSync(join(outDir, path))) return null;
    return "has no page";
  }
  const id = decodeURIComponent(url.hash.slice(1));
  if (id !== "" && !attributes(html, "id").includes(id)) return "has no target";
  return null;
}

function addressOf(file) {
  const path = relative(outDir, file).replace(/(^|\/)index\.html$/, "");
  return "/" + path.replace(/\.html$/, "");
}

function attributes(html, name) {
  const pattern = new RegExp(`\\s${name}="([^"]*)"`, "g");
  return [...html.matchAll(pattern)].map((match) => match[1]);
}
