import { htmlToStream } from "./htmlToStream.ts";
import type { BibleHtmlNode, BibleHtmlTag } from "./types.ts";

function isEnterOrLeave(node: BibleHtmlNode): node is BibleHtmlTag & { action: "enter" | "leave" } {
  return node.action === "enter" || node.action === "leave";
}

function isFootnoteEnterOrLeave(
  node: BibleHtmlNode,
): node is BibleHtmlTag & { action: "enter" | "leave" } {
  return isEnterOrLeave(node) && node.tagName === "footnote";
}

function markerFrom(current: string): string | null {
  const marker = current.trim();
  return marker === "" ? null : marker;
}

export function htmlToFootnoteMarkers(textHtml: string): string[] {
  const markers: string[] = [];
  let footnoteDepth = 0;
  let current = "";
  for (const node of htmlToStream(textHtml)) {
    if (!isFootnoteEnterOrLeave(node)) {
      if (node.action === "text" && footnoteDepth > 0) current += node.textContent;
      continue;
    }
    if (node.action === "enter") {
      footnoteDepth += 1;
      continue;
    }
    footnoteDepth -= 1;
    if (footnoteDepth === 0) {
      const marker = markerFrom(current);
      if (marker !== null) markers.push(marker);
      current = "";
    }
  }
  return markers;
}
