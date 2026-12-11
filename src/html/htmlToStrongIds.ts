import { htmlToStream } from "./htmlToStream.ts";

export function htmlToStrongIds(textHtml: string): string[] {
  const ids: string[] = [];
  let inStrong = 0;
  for (const action of htmlToStream(textHtml)) {
    switch (action.action) {
      case "enter":
        if (action.tagName === "strong") inStrong += 1;
        break;
      case "leave":
        if (action.tagName === "strong") inStrong -= 1;
        break;
      case "text":
        if (inStrong > 0) {
          const id = action.textContent.trim();
          if (id !== "") ids.push(id);
        }
        break;
    }
  }
  return ids;
}
