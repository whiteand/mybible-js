import type { BibleModule } from "./types.ts";

export function getChapters(
  bibleModule: BibleModule,
  bookNumber: number,
): number[] {
  const chapters = new Set<number>();
  for (const verse of bibleModule.verses) {
    if (verse.bookNumber === bookNumber) chapters.add(verse.chapter);
  }
  return [...chapters].toSorted((a, b) => a - b);
}
