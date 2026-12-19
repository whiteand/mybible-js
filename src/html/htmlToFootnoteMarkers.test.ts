import { describe, expect, it } from "vitest";
import { htmlToFootnoteMarkers } from "./htmlToFootnoteMarkers.ts";

describe("htmlToFootnoteMarkers", () => {
  it("returns nothing when the verse has no footnotes", () => {
    expect(htmlToFootnoteMarkers("In the beginning")).toEqual([]);
  });

  it("returns footnote markers in source order", () => {
    expect(htmlToFootnoteMarkers("дух <f>[1]</f> Божий <f>[2]</f>")).toEqual(["[1]", "[2]"]);
  });

  it("skips an empty footnote marker", () => {
    expect(htmlToFootnoteMarkers("<f>  </f>text")).toEqual([]);
  });

  it("keeps nested footnote text in one marker", () => {
    expect(htmlToFootnoteMarkers("<f>a<f>b</f>c</f>")).toEqual(["abc"]);
  });

  it("ignores other enter and leave tags", () => {
    expect(htmlToFootnoteMarkers("<e>word</e><f>[1]</f>")).toEqual(["[1]"]);
  });

  it("ignores a self-closed footnote tag", () => {
    expect(htmlToFootnoteMarkers("<f>a<f/>b</f>")).toEqual(["ab"]);
  });
});
