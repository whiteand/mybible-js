import type { BibleModule, MorphologyIndicationRow } from "./types.ts";

export interface MorphologyLookupOptions {
  lexiconLanguage?: string;
  uiLanguage?: string;
}

function languageKey(language: string | null | undefined): string {
  return language ?? "";
}

function findMeaning(
  rows: MorphologyIndicationRow[],
  indication: string,
  language: string,
): string | null {
  const match = rows.find(
    (row) =>
      row.indication === indication && languageKey(row.language) === language,
  );
  return match?.meaning ?? null;
}

export function getMorphologyMeaning(
  bibleModule: BibleModule,
  indication: string,
  options: MorphologyLookupOptions = {},
): string | null {
  const rows = bibleModule.morphologyIndications;
  const languages = [
    options.lexiconLanguage,
    options.uiLanguage,
    "en",
    "",
  ].filter((language): language is string => language !== undefined);

  for (const language of languages) {
    const meaning = findMeaning(rows, indication, language);
    if (meaning !== null) return meaning;
  }
  return null;
}

export function getMorphologyTopic(
  bibleModule: BibleModule,
  indication: string,
): string | null {
  return (
    bibleModule.morphologyTopics.find((row) => row.indication === indication)
      ?.topic ?? null
  );
}
