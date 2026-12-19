import type { BibleModuleInfo } from "./bibleModuleInfo.ts";

export interface VerseRow {
  readonly bookNumber: number;
  readonly chapter: number;
  readonly verse: number;
  readonly text: string | null;
}

export interface BookRow {
  readonly bookNumber: number;
  readonly shortName: string;
  readonly longName: string;
  readonly bookColor: string;
  readonly title?: string;
  readonly sortingOrder?: number;
  readonly isPresent?: boolean;
}

export interface IntroductionRow {
  readonly bookNumber: number;
  readonly introduction: string;
}

export interface StoryRow {
  readonly bookNumber: number;
  readonly chapter: number;
  readonly verse: number;
  readonly orderIfSeveral: number | null;
  readonly title: string;
}

export interface MorphologyIndicationRow {
  readonly indication: string;
  readonly applicableTo: string;
  readonly language: string | null;
  readonly meaning: string;
}

export interface MorphologyTopicRow {
  readonly indication: string;
  readonly topic: string;
}

export interface BibleModule {
  readonly id: string;
  readonly verses: readonly VerseRow[];
  readonly books: readonly BookRow[];
  readonly info: BibleModuleInfo;
  readonly introductions: readonly IntroductionRow[];
  readonly stories: readonly StoryRow[];
  readonly morphologyIndications: readonly MorphologyIndicationRow[];
  readonly morphologyTopics: readonly MorphologyTopicRow[];
}
