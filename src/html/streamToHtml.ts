import { DEFINED_TAGS } from "./tags.ts";
import type { BibleHtmlNode, BibleHtmlTagName, TagConfig } from "./types.ts";

function getRealTag(tagName: BibleHtmlTagName): string {
  const definedTag = Object.entries(DEFINED_TAGS).find(
    (entry: readonly [string, TagConfig]) => entry[1].tagName === tagName,
  );
  if (!definedTag) throw new Error("Failed to find defined tag for tag name: " + tagName);
  return definedTag[0];
}

export function streamToHtml(nodes: Iterable<BibleHtmlNode>): IteratorObject<string> {
  return Iterator.from(nodes).map((x) => {
    if (x.action === "text") {
      return x.textContent;
    }
    const tag = getRealTag(x.tagName);
    if (x.action === "self-closed") {
      return `<${tag}/>`;
    }
    if (x.action === "enter") {
      return `<${tag}>`;
    }
    return `</${tag}>`;
  });
}
