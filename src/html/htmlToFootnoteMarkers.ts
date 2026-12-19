import { htmlToStream } from "./htmlToStream.ts";
import type { BibleHtmlNode } from "./types.ts";

function footnoteDepthDelta(node: BibleHtmlNode): number {
  if (node.action === "enter" && node.tagName === "footnote") return 1;
  if (node.action === "leave" && node.tagName === "footnote") return -1;
  return 0;
}

function pushMarker(markers: string[], current: string): void {
  const marker = current.trim();
  if (marker !== "") markers.push(marker);
}

export function htmlToFootnoteMarkers(textHtml: string): string[] {
  const markers: string[] = [];
  let footnoteDepth = 0;
  let current = "";
  for (const node of htmlToStream(textHtml)) {
    const delta = footnoteDepthDelta(node);
    footnoteDepth += delta;
    if (delta < 0 && footnoteDepth === 0) {
      pushMarker(markers, current);
      current = "";
      continue;
    }
    if (node.action === "text" && footnoteDepth > 0) current += node.textContent;
  }
  return markers;
}
