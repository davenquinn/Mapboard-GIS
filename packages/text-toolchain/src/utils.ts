import matter from "gray-matter";
import { readFileSync } from "fs";
import slugify from "@sindresorhus/slugify";
import { globSync } from "glob";
import { join } from "path";

/** A markdown file and the frontmatter that places it on the site. */
export interface ContentPage {
  /** The page's address: the file's path, slugged and without its extension. */
  href: string;
  /** Path relative to the content directory. */
  contentFile: string;
  title: string;
  /** A shorter title for breadcrumbs and navigation. */
  navTitle?: string;
  description?: string;
  /** Position among its siblings; pages without one follow, by title. */
  order?: number;
}

export type PageIndex = Record<string, ContentPage>;

/** Files under this directory are never published. */
const DRAFTS = "__drafts__";

/** Walk the content tree and index its pages by address. */
export function buildPageIndex(contentDir: string): PageIndex {
  const index: PageIndex = {};
  const files = globSync("**/*.md", { cwd: contentDir, posix: true }).sort();
  for (const contentFile of files) {
    if (contentFile.startsWith(DRAFTS)) continue;
    const source = readFileSync(join(contentDir, contentFile), "utf8");
    const { data } = matter(source);
    if (typeof data.title !== "string") {
      throw new Error(`${contentFile}: a page needs a \`title\``);
    }
    const href = hrefForFile(contentFile);
    index[href] = {
      href,
      contentFile,
      title: data.title,
      navTitle: data.navTitle,
      description: data.description,
      order: data.order,
    };
  }
  return index;
}

/** `docs/projects/file-format.md` -> `/docs/projects/file-format`. `index` and
 * `README` pages stand for their directory. */
function hrefForFile(contentFile: string): string {
  const tokens = contentFile
    .replace(/\.md$/, "")
    .split("/")
    .map((token) => slugify(token));
  const last = tokens[tokens.length - 1];
  if (last === "index" || last === "readme") tokens.pop();
  return "/" + tokens.join("/");
}
