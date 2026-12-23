/** An article: rendered markdown, with its section and headings beside it. */
import classNames from "classnames";
import { Link } from "@macrostrat/vike-navigation";
import { ContentPage } from "~/layouts";
import type { ContentPageData, TocEntry } from "./server";
import type { NavLink, SectionNavigation } from "./navigation";
import h from "./content.module.sass";

export function ContentArticle({ page }: { page: ContentPageData }) {
  const { html, toc, section, previous, next } = page;

  let sidebar = null;
  if (section != null || toc.length > 0) {
    sidebar = h(Sidebar, { section, toc });
  }

  return h(ContentPage, [
    h("div.layout", { className: classNames({ "with-sidebar": sidebar }) }, [
      h("div.article-column", [
        h(Prose, { html }),
        h(PageTurner, { previous, next }),
      ]),
      sidebar,
    ]),
  ]);
}

/** Server-rendered markdown, injected as HTML and not hydrated. */
export function Prose({ html, className }: ProseProps) {
  return h("article.prose", {
    className,
    dangerouslySetInnerHTML: { __html: html },
  });
}

interface ProseProps {
  html: string;
  className?: string;
}

/** Subsidiary navigation: the pages around this one, then its own sections.
 * The breadcrumb header is the primary navigation. */
function Sidebar({ section, toc }: SidebarProps) {
  let sectionBlock = null;
  if (section != null) {
    sectionBlock = h("nav.sidebar-block", { "aria-label": section.title }, [
      h("h2.sidebar-heading", section.title),
      h("ul.section-links", section.links.map(renderSectionLink)),
    ]);
  }

  let tocBlock = null;
  if (toc.length > 0) {
    tocBlock = h("nav.sidebar-block.toc", { "aria-label": "On this page" }, [
      h("h2.sidebar-heading", "On this page"),
      h("ul", toc.map(renderTocEntry)),
    ]);
  }

  return h("aside.sidebar", [sectionBlock, tocBlock]);
}

interface SidebarProps {
  section: SectionNavigation | null;
  toc: TocEntry[];
}

function renderSectionLink({ href, label }: NavLink) {
  return h("li", { key: href }, h(Link, { href }, label));
}

function renderTocEntry({ id, depth, text }: TocEntry) {
  return h(
    "li",
    { key: id, className: `depth-${depth}` },
    h("a", { href: `#${id}` }, text)
  );
}

export function PageTurner({ previous, next }: PageTurnerProps) {
  if (previous == null && next == null) return null;
  return h("nav.page-turner", { "aria-label": "Previous and next pages" }, [
    h(PageTurnerLink, { link: previous, label: "Previous", rel: "prev" }),
    h(PageTurnerLink, { link: next, label: "Next", rel: "next" }),
  ]);
}

interface PageTurnerProps {
  previous: NavLink | null;
  next: NavLink | null;
}

function PageTurnerLink({ link, label, rel }) {
  if (link == null) return null;
  return h("a.page-turner-link", { href: link.href, rel, className: rel }, [
    h("span.page-turner-label", label),
    h("span.page-turner-title", link.label),
  ]);
}
