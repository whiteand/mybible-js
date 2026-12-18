import { htmlToStream } from "./htmlToStream.ts";
import type { BibleHtmlNode } from "./types.ts";

function strongDepthDelta(node: BibleHtmlNode): number {
  if (node.action === "enter" && node.tagName === "strong") return 1;
  if (node.action === "leave" && node.tagName === "strong") return -1;
  return 0;
}

function strongIdFromNode(
  node: BibleHtmlNode,
  strongDepth: number,
): string | null {
  if (node.action !== "text" || strongDepth <= 0) return null;
  const id = node.textContent.trim();
  if (id === "") return null;
  return id;
}

export function htmlToStrongIds(textHtml: string): string[] {
  const ids: string[] = [];
  let strongDepth = 0;
  for (const node of htmlToStream(textHtml)) {
    strongDepth += strongDepthDelta(node);
    const id = strongIdFromNode(node, strongDepth);
    if (id !== null) ids.push(id);
  }
  return ids;
}
