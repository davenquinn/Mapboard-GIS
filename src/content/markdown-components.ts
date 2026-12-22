/** Element overrides for markdown, keyed by callout kind, so that prose can
 * carry layout and still read plainly on GitHub or in an editor:
 *
 *   > [!cards]
 *   > - [Data types](data-types.md): Line and polygon types.
 *
 * is a grid of link cards;
 *
 *   > [!gallery]
 *   > ![300](https://…/first.png)
 *   > The first of several figures
 *
 * sets its figures side by side; and
 *
 *   > [!feature] Topology-aware
 *   > Why it matters.
 *   >
 *   > ![](https://…/topology.mp4)
 *
 * is a headed panel, with its text beside the figure if there is one. Any other
 * kind is an ordinary callout.
 *
 * Rendered to static HTML on the server, so nothing here may depend on
 * hydration. */
import {
  Children,
  createElement,
  isValidElement,
  type ReactElement,
  type ReactNode,
} from "react";
import { LinkCard } from "~/components/cards";
import { releasesPath } from "~/site";
import { slots } from "./slots";
import h from "./markdown-components.module.sass";

export const markdownComponents = { div: Block, a: ContentLink };

function Block(props) {
  const slot = props["data-slot-marker"];
  if (slot != null) return h(Slot, { name: slot });

  const { title, body } = calloutParts(props.children);
  switch (props["data-callout"]) {
    case "cards":
      return h(CardGrid, { body });
    case "gallery":
      return h("div.gallery", body);
    case "feature":
      return h(Feature, { title, body });
    default:
      return createElement("div", props);
  }
}

function Slot({ name }: { name: string }) {
  const Component = slots[name];
  if (Component == null) throw new Error(`Unknown slot component ${name}`);
  return h("div.slot", h(Component));
}

function CardGrid({ body }: { body: ReactNode[] }) {
  const items = body.filter(isList).flatMap(elementChildren);
  return h("div.card-grid", items.map(renderCard));
}

function renderCard(item: ReactElement<any>, key: number) {
  const nodes: any[] = Children.toArray(item.props.children);
  const link = nodes.find(isLink);
  if (link == null) throw new Error("A card needs a link");
  const { href, children: title } = link.props;

  const description = trimSeparator(nodes.slice(nodes.indexOf(link) + 1));
  let descriptionNode = null;
  if (description.length > 0) {
    descriptionNode = h("p.card-description", description);
  }
  return h(LinkCard, { key, href, title }, descriptionNode);
}

function Feature({ title, body }: { title: ReactNode; body: ReactNode[] }) {
  const figure = body.find((node) => isElement(node) && node.type === "figure");
  const text = body.filter((node) => node !== figure);
  let className = "text-only";
  if (figure != null) className = "with-figure";
  return h("section.feature", { className }, [
    h("div.feature-text", [h("h3.feature-title", title), text]),
    figure,
  ]);
}

/** Links to a release that begin "New in" mark where a feature arrived. */
function ContentLink(props) {
  const [text] = Children.toArray(props.children);
  const isNewFeature =
    props.href?.startsWith(releasesPath + "/") &&
    typeof text === "string" &&
    text.startsWith("New in ");
  if (isNewFeature) return h("a.new-feature", props);
  return createElement("a", props);
}

/** A callout's title and its content, without the whitespace between blocks. */
function calloutParts(children: ReactNode) {
  let title: ReactNode = null;
  const body: ReactNode[] = [];
  for (const child of Children.toArray(children) as any[]) {
    if (isElement(child) && child.props.className === "callout-title") {
      title = child.props.children;
    } else if (typeof child !== "string" || child.trim() !== "") {
      body.push(child);
    }
  }
  return { title, body };
}

/** The text after a card's link, less the colon or dash that introduces it. */
function trimSeparator(nodes: ReactNode[]): ReactNode[] {
  const [first, ...rest] = nodes;
  if (typeof first !== "string") return nodes;
  const text = first.replace(/^\s*[:—–-]?\s*/, "");
  if (text === "") return rest;
  return [text, ...rest];
}

function elementChildren(node: ReactElement<any>): ReactElement<any>[] {
  return Children.toArray(node.props.children).filter(isElement);
}

function isElement(node: unknown): node is ReactElement<any> {
  return isValidElement(node);
}

function isList(node: ReactNode): node is ReactElement<any> {
  return isElement(node) && node.type === "ul";
}

function isLink(node: ReactNode): node is ReactElement<any> {
  return isElement(node) && (node.props as any).href != null;
}
