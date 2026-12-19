import type { BibleModule, MorphologyIndicationRow } from "./types.ts";

export interface MorphologyLookupOptions {
  readonly lexiconLanguage?: string;
  readonly uiLanguage?: string;
}

function languageKey(language: string | null | undefined): string {
  return language ?? "";
}

function findMeaning(
  rows: readonly MorphologyIndicationRow[],
  indication: string,
  language: string | undefined,
): string | null {
  const match = rows.find(
    (row) => row.indication === indication && languageKey(row.language) === languageKey(language),
  );
  return match?.meaning ?? null;
}

export function getMorphologyMeaning(
  bibleModule: BibleModule,
  indication: string,
  options: MorphologyLookupOptions = {},
): string | null {
  const rows = bibleModule.morphologyIndications;
  for (const language of [options.lexiconLanguage, options.uiLanguage, "en", ""]) {
    if (language === undefined) continue;
    const meaning = findMeaning(rows, indication, language);
    if (meaning !== null) return meaning;
  }
  return null;
}

export function getMorphologyTopic(bibleModule: BibleModule, indication: string): string | null {
  return bibleModule.morphologyTopics.find((row) => row.indication === indication)?.topic ?? null;
}
