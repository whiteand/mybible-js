import type { BibleModule, StoryRow } from "./types.ts";

export function getStories(
  bibleModule: BibleModule,
  bookNumber: number,
  chapter: number,
  verse: number,
): StoryRow[] {
  return bibleModule.stories
    .filter(
      (story) =>
        story.bookNumber === bookNumber &&
        story.chapter === chapter &&
        story.verse === verse,
    )
    .toSorted((a, b) => (a.orderIfSeveral ?? 0) - (b.orderIfSeveral ?? 0));
}
