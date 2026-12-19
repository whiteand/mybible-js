import { describe, expect, it } from "vitest";
import { parseBibleModuleInfo } from "./bibleModuleInfo.ts";
import { getChapters } from "./getChapters.ts";
import type { BibleModule, VerseRow } from "./types.ts";

function moduleWith(verses: readonly VerseRow[]): BibleModule {
  return {
    id: "test",
    verses,
    books: [],
    info: parseBibleModuleInfo({ description: "test" }),
    introductions: [],
    stories: [],
    morphologyIndications: [],
    morphologyTopics: [],
  };
}

describe("getChapters", () => {
  it("returns an empty list when the book has no verses", () => {
    expect(getChapters(moduleWith([]), 10)).toEqual([]);
  });

  it("returns unique chapters in order", () => {
    expect(
      getChapters(
        moduleWith([
          { bookNumber: 10, chapter: 2, verse: 1, text: "b" },
          { bookNumber: 10, chapter: 1, verse: 1, text: "a" },
          { bookNumber: 10, chapter: 1, verse: 2, text: "c" },
          { bookNumber: 20, chapter: 3, verse: 1, text: "d" },
        ]),
        10,
      ),
    ).toEqual([1, 2]);
  });
});
