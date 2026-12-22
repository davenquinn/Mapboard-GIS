/** An image that starts a paragraph is a figure.
 *
 *   ![right|250](https://…/topology-panel.png)
 *   The **Topology settings** panel
 *
 * The text after the image is the caption; without any, the alt text is. Obsidian
 * keeps an image's size after a pipe in its alt text, and so do we: a number is
 * the width in pixels, and `left`, `right` or `plain` (no frame) are classes.
 * An `.mp4` becomes a video that plays silently in a loop.
 */
import { visit } from "unist-util-visit";

const PLACEMENTS = new Set(["left", "right", "plain"]);
const VIDEO = /\.(mp4|m4v)$/i;

export default function remarkFigures() {
  return (tree: any) => {
    visit(tree, "paragraph", (node: any) => {
      const [image, ...caption] = node.children;
      if (image?.type !== "image") return;
      transformFigure(node, image, caption);
    });
  };
}

function transformFigure(node: any, image: any, caption: any[]) {
  const { alt, width, classes } = parseAlt(image.alt ?? "");
  image.alt = alt;
  if (VIDEO.test(image.url)) markVideo(image);

  if (caption[0]?.type === "text") {
    caption[0].value = caption[0].value.trimStart();
  }
  if (caption.length === 0 && alt !== "") {
    caption = [{ type: "text", value: alt }];
  }

  node.children = [image];
  if (caption.length > 0) {
    node.children.push({
      type: "emphasis",
      data: { hName: "figcaption" },
      children: caption,
    });
  }

  const hProperties: Record<string, unknown> = { className: classes };
  if (width != null) hProperties.style = `width: ${width}px`;
  node.data = { hName: "figure", hProperties };
}

function parseAlt(source: string) {
  const classes = ["figure"];
  const alt = [];
  let width: number | null = null;
  for (const part of source.split("|")) {
    const token = part.trim();
    if (/^\d+$/.test(token)) {
      width = Number(token);
    } else if (PLACEMENTS.has(token)) {
      classes.push(token);
    } else {
      alt.push(part);
    }
  }
  return { alt: alt.join("|").trim(), width, classes };
}

function markVideo(image: any) {
  image.data = {
    hName: "video",
    hProperties: {
      src: image.url,
      alt: undefined,
      "aria-label": image.alt || undefined,
      autoPlay: true,
      loop: true,
      muted: true,
      playsInline: true,
    },
  };
}
