import type { BibleModule, IntroductionRow } from "./types.ts";

export function getIntroduction(
  bibleModule: BibleModule,
  bookNumber: number,
): IntroductionRow | null {
  return (
    bibleModule.introductions.find(
      (introduction) => introduction.bookNumber === bookNumber,
    ) ?? null
  );
}
