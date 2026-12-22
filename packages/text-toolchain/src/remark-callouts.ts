/** Obsidian-style callouts for remark.
 *
 *   > [!note] Optional title
 *   > Body text
 *
 * becomes
 *
 *   <div class="callout" data-callout="note">
 *     <p class="callout-title">Optional title</p>
 *     <p>Body text</p>
 *   </div>
 *
 * The fold marker (`[!note]+` / `[!note]-`) is accepted and ignored. Blockquotes
 * without a marker are left untouched. A `:::note` container directive, where
 * `remark-directive` is enabled, gives the same output.
 */
import { visit } from "unist-util-visit";

const MARKER = /^\[!([A-Za-z][\w-]*)\]([+-])?[ \t]*/;

export default function remarkCallouts() {
  return (tree: any) => {
    visit(tree, "blockquote", transformBlockquote);
    visit(tree, "containerDirective", (node: any) =>
      markCallout(node, node.name)
    );
  };
}

function transformBlockquote(node: any) {
  const [first] = node.children;
  if (first?.type !== "paragraph") return;
  const [text] = first.children;
  if (text?.type !== "text") return;
  const match = MARKER.exec(text.value);
  if (match == null) return;

  // The marker's line is the title; the rest of the paragraph is body text.
  const [title, ...body] = text.value.slice(match[0].length).split("\n");
  text.value = body.join("\n");
  if (text.value === "") first.children.shift();
  if (first.children.length === 0) node.children.shift();

  markCallout(node, match[1].toLowerCase(), title.trim());
}

function markCallout(node: any, kind: string, title: string = "") {
  if (title === "") {
    title = kind.charAt(0).toUpperCase() + kind.slice(1);
  }
  node.children.unshift({
    type: "paragraph",
    data: { hName: "p", hProperties: { className: ["callout-title"] } },
    children: [{ type: "text", value: title }],
  });
  node.data = {
    ...node.data,
    hName: "div",
    hProperties: { className: ["callout"], "data-callout": kind },
  };
}
