// E = emphasized
// F = footnote
// S = strong
// M = morphology
// N = note
// PB = paragraphBreak
// I = inserted
// T = indent (OT quotation / poetry: new line, indented left and right)
export type BibleHtmlTagName =
  | "emphasized"
  | "footnote"
  | "strong"
  | "morphology"
  | "note"
  | "paragraphBreak"
  | "inserted"
  | "subheading"
  | "jesus"
  | "small"
  | "br"
  | "indent";

export type BibleHtmlTag = {
  readonly action: "enter" | "leave" | "self-closed";
  readonly tagName: BibleHtmlTagName;
};

export type BibleHtmlNode =
  | { readonly action: "text"; readonly textContent: string }
  | BibleHtmlTag;

export type TagConfig = {
  readonly tagName: BibleHtmlTagName;
};
