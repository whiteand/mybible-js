import { describe, expect, it } from "vitest";
import { parseBibleModuleInfo } from "./bibleModuleInfo.ts";
import { getStories } from "./getStories.ts";
import type { BibleModule, StoryRow } from "./types.ts";

const first: StoryRow = {
  bookNumber: 10,
  chapter: 1,
  verse: 1,
  orderIfSeveral: 1,
  title: "First",
};
const second: StoryRow = {
  bookNumber: 10,
  chapter: 1,
  verse: 1,
  orderIfSeveral: 2,
  title: "Second",
};

function moduleWith(stories: readonly StoryRow[]): BibleModule {
  return {
    id: "test",
    verses: [],
    books: [],
    info: parseBibleModuleInfo({ description: "test" }),
    introductions: [],
    stories,
    morphologyIndications: [],
    morphologyTopics: [],
  };
}

describe("getStories", () => {
  it("returns an empty list when the verse has no stories", () => {
    expect(getStories(moduleWith([]), 10, 1, 1)).toEqual([]);
  });

  it("returns stories for the verse in order", () => {
    const third: StoryRow = { ...first, orderIfSeveral: 3, title: "Third" };
    expect(getStories(moduleWith([second, first]), 10, 1, 1)).toEqual([first, second]);
    expect(getStories(moduleWith([third, first, second]), 10, 1, 1)).toEqual([
      first,
      second,
      third,
    ]);
  });

  it("ignores stories from another book, chapter, or verse", () => {
    expect(
      getStories(
        moduleWith([
          first,
          { ...first, bookNumber: 20, title: "Other book" },
          { ...first, chapter: 2, title: "Other chapter" },
          { ...first, verse: 2, title: "Other verse" },
        ]),
        10,
        1,
        1,
      ),
    ).toEqual([first]);
  });

  it("treats a null order as zero", () => {
    const unordered: StoryRow = {
      ...first,
      orderIfSeveral: null,
      title: "Only",
    };
    expect(getStories(moduleWith([second, unordered]), 10, 1, 1)).toEqual([unordered, second]);
    expect(getStories(moduleWith([unordered, second]), 10, 1, 1)).toEqual([unordered, second]);
  });
});
