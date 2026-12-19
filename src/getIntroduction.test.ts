import { describe, expect, it } from "vitest";
import { parseBibleModuleInfo } from "./bibleModuleInfo.ts";
import { getIntroduction } from "./getIntroduction.ts";
import type { BibleModule } from "./types.ts";

function moduleWith(introductions: BibleModule["introductions"]): BibleModule {
  return {
    id: "test",
    verses: [],
    books: [],
    info: parseBibleModuleInfo({ description: "test" }),
    introductions,
    stories: [],
    morphologyIndications: [],
    morphologyTopics: [],
  };
}

describe("getIntroduction", () => {
  it("returns null when the book has no introduction", () => {
    expect(getIntroduction(moduleWith([]), 10)).toBeNull();
  });

  it("returns the module introduction for book number 0", () => {
    const introduction = { bookNumber: 0, introduction: "Whole Bible" };
    expect(getIntroduction(moduleWith([introduction]), 0)).toBe(introduction);
  });

  it("returns the introduction for a book", () => {
    const genesis = { bookNumber: 10, introduction: "Genesis" };
    const matthew = { bookNumber: 470, introduction: "Matthew" };
    expect(getIntroduction(moduleWith([matthew, genesis]), 10)).toBe(genesis);
  });
});
