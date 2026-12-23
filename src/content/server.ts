/** Server side of the content pages: find the markdown page for an address,
 * render it to HTML, and describe its place on the site.
 *
 * Imported only from `+data` and `+onBeforePrerenderStart` hooks. Pages are
 * rendered to static HTML here, once, and are not hydrated: the browser gets
 * finished markup rather than the markdown and its components. */
import h from "@macrostrat/hyper";
import { buildPageIndex } from "@mapboard/text-toolchain";
import { join } from "node:path";
import { renderToString } from "react-dom/server";
import { markdownComponents } from "./markdown-components";
import {
  buildNavigation,
  crumbLabels,
  readingNeighbors,
  sectionNavigation,
  type NavLink,
  type SectionNavigation,
} from "./navigation";

// Not relative to this file: the build moves it into dist/server.
const pageIndex = buildPageIndex(join(process.cwd(), "content"));
const navigation = buildNavigation(pageIndex);

const modules = import.meta.glob("/content/**/*.md");

export interface TocEntry {
  depth: number;
  id: string;
  text: string;
}

export interface ContentPageData {
  title: string;
  description?: string;
  html: string;
  toc: TocEntry[];
  /** Breadcrumb labels for this page and its ancestors, keyed by address. */
  crumbs: Record<string, string>;
  section: SectionNavigation | null;
  previous: NavLink | null;
  next: NavLink | null;
}

export async function getContentPage(
  urlPathname: string
): Promise<ContentPageData | null> {
  const href = normalizePath(urlPathname);
  const page = pageIndex[href];
  if (page == null) return null;

  const module = await modules[`/content/${page.contentFile}`]();
  const html = renderMarkdown(module);

  return {
    title: page.title,
    description: page.description,
    html,
    toc: tableOfContents(html),
    crumbs: crumbLabels(pageIndex, href),
    section: sectionNavigation(navigation, href),
    ...readingNeighbors(navigation, href),
  };
}

/** Every address in the content tree. */
export function contentAddresses(): string[] {
  return Object.keys(pageIndex);
}

/** A compiled markdown module, as HTML. */
export function renderMarkdown(module: any): string {
  return renderToString(h(module.default, { components: markdownComponents }));
}

function normalizePath(path: string): string {
  return path.replace(/\/+$/, "") || "/";
}

const HEADING = /<h([23])\b[^>]*\bid="([^"]+)"[^>]*>([\s\S]*?)<\/h\1>/g;

function tableOfContents(html: string): TocEntry[] {
  return [...html.matchAll(HEADING)].map(([, depth, id, content]) => ({
    depth: Number(depth),
    id,
    text: plainText(content),
  }));
}

function plainText(html: string): string {
  return html
    .replace(/<[^>]+>/g, "")
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .trim();
}
