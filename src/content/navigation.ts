/** The site's navigation, derived from the content tree. A page's place comes
 * from its path, and its order and label from its frontmatter. */
import type { ContentPage, PageIndex } from "@mapboard/text-toolchain";

export interface NavLink {
  href: string;
  label: string;
}

export interface NavNode extends NavLink {
  children: NavNode[];
}

/** The pages listed beside an article. */
export interface SectionNavigation {
  title: string;
  links: NavLink[];
}

/** The pages under each top-level section, nested and in order. */
export function buildNavigation(index: PageIndex): NavNode[] {
  const childrenOf = new Map<string, ContentPage[]>();
  for (const page of Object.values(index)) {
    if (page.href === "/") continue;
    const parent = parentPage(index, page.href);
    childrenOf.set(parent, [...(childrenOf.get(parent) ?? []), page]);
  }

  function nodesUnder(href: string): NavNode[] {
    const pages = childrenOf.get(href) ?? [];
    return pages.sort(comparePages).map((page) => ({
      href: page.href,
      label: labelFor(page),
      children: nodesUnder(page.href),
    }));
  }

  return nodesUnder("/");
}

/** The pages beneath this one or, for a page with none, its siblings. */
export function sectionNavigation(
  navigation: NavNode[],
  href: string
): SectionNavigation | null {
  const trail = findTrail(navigation, href);
  const node = trail
    .reverse()
    .find((candidate) => candidate.children.length > 0);
  if (node == null) return null;
  return { title: node.label, links: node.children.map(toLink) };
}

/** The pages before and after this one, reading its section straight through. */
export function readingNeighbors(navigation: NavNode[], href: string) {
  const [section] = findTrail(navigation, href);
  let pages: NavNode[] = [];
  if (section != null) pages = flatten(section);
  const position = pages.findIndex((node) => node.href === href);
  return {
    previous: toLink(pages[position - 1]),
    next: toLink(pages[position + 1]),
  };
}

export function crumbLabels(
  index: PageIndex,
  href: string
): Record<string, string> {
  const labels: Record<string, string> = {};
  let current = href;
  while (current !== "/") {
    labels[current] = labelFor(index[current]);
    current = parentPage(index, current);
  }
  return labels;
}

/** The nearest ancestor with a page: `/docs/ios/releases` belongs to `/docs`. */
function parentPage(index: PageIndex, href: string): string {
  const segments = href.split("/").slice(0, -1);
  while (segments.length > 1) {
    const candidate = segments.join("/");
    if (index[candidate] != null) return candidate;
    segments.pop();
  }
  return "/";
}

function findTrail(nodes: NavNode[], href: string): NavNode[] {
  for (const node of nodes) {
    if (node.href === href) return [node];
    const rest = findTrail(node.children, href);
    if (rest.length > 0) return [node, ...rest];
  }
  return [];
}

function flatten(node: NavNode): NavNode[] {
  return [node, ...node.children.flatMap(flatten)];
}

function comparePages(a: ContentPage, b: ContentPage): number {
  const order = (a.order ?? Infinity) - (b.order ?? Infinity);
  // Two pages without an order differ by NaN.
  if (order !== 0 && !Number.isNaN(order)) return order;
  return labelFor(a).localeCompare(labelFor(b));
}

function labelFor(page: ContentPage): string {
  return page.navTitle ?? page.title;
}

function toLink(node: NavNode | undefined): NavLink | null {
  if (node == null) return null;
  return { href: node.href, label: node.label };
}
