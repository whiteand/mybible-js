import type { BibleModuleInfo } from "./bibleModuleInfo.ts";

export interface VerseRow {
  bookNumber: number;
  chapter: number;
  verse: number;
  text: string | null;
}

export interface BookRow {
  bookNumber: number;
  shortName: string;
  longName: string;
  bookColor: string;
  title?: string;
  sortingOrder?: number;
  isPresent?: boolean;
}

export interface IntroductionRow {
  bookNumber: number;
  introduction: string;
}

export interface StoryRow {
  bookNumber: number;
  chapter: number;
  verse: number;
  orderIfSeveral: number | null;
  title: string;
}

export interface MorphologyIndicationRow {
  indication: string;
  applicableTo: string;
  language: string | null;
  meaning: string;
}

export interface MorphologyTopicRow {
  indication: string;
  topic: string;
}

export interface BibleModule {
  id: string;
  verses: VerseRow[];
  books: BookRow[];
  info: BibleModuleInfo;
  introductions: IntroductionRow[];
  stories: StoryRow[];
  morphologyIndications: MorphologyIndicationRow[];
  morphologyTopics: MorphologyTopicRow[];
}
