import { e as v, type ValidatedBy } from "quartet";

const optionalBooleanString = ["true", "false", undefined] as const;
const optionalString = [v.string, undefined] as const;

const isValidRawInfo = v({
  addSpaceBeforeFootnoteMarker: optionalBooleanString,
  articlesLanguage: optionalString,
  associatedBundle: optionalString,
  associatedTheme: optionalString,
  bookListRightToLeft: optionalBooleanString,
  bookListRightToLeftNt: optionalBooleanString,
  bookListRightToLeftOt: optionalBooleanString,
  chapterString: optionalString,
  chapterStringNt: optionalString,
  chapterStringOt: optionalString,
  chapterStringPs: optionalString,
  containsAccents: optionalBooleanString,
  description: optionalString,
  detailedInfo: optionalString,
  digits0To9: optionalString,
  fontScale: optionalString,
  historyOfChanges: optionalString,
  htmlStyle: optionalString,
  hyperlinkLanguages: optionalString,
  introductionString: optionalString,
  language: optionalString,
  localizedBookAbbreviations: optionalBooleanString,
  morphologyTopicReference: optionalString,
  origin: optionalString,
  region: optionalString,
  rightToLeft: optionalBooleanString,
  rightToLeftNt: optionalBooleanString,
  rightToLeftOt: optionalBooleanString,
  russianNumbering: optionalBooleanString,
  strongNumbers: optionalBooleanString,
  strongNumbersPrefix: ["G", "H", undefined],
  swapsNonLocalizedWordsInMixedLanguageLine: optionalBooleanString,
  [v.rest]: v.string,
});

type ReplaceBooleans<T> = {
  readonly [k in keyof T]: T[k] extends "true" | "false" | undefined ? boolean | undefined : T[k];
};

export type BibleModuleInfo = ReplaceBooleans<ValidatedBy<typeof isValidRawInfo>>;

function infoKeyFromName(name: string): string {
  if (name === "digits0-9") return "digits0To9";
  return name;
}

export function bibleInfoKeyFromSqlName(
  name: string,
  toCamelCase: (value: string) => string,
): string {
  return infoKeyFromName(toCamelCase(name));
}

export function parseBibleModuleInfo(rawInfo: Readonly<Record<string, string>>): BibleModuleInfo {
  if (!isValidRawInfo(rawInfo)) {
    throw new Error(
      `Invalid info in ${rawInfo.description ?? "module"}: \n${JSON.stringify(isValidRawInfo.explanations)}`,
    );
  }
  const parsedInfo: Record<string, string | boolean> = {};
  for (const key of Object.keys(rawInfo).toSorted((left, right) => left.localeCompare(right))) {
    const value = rawInfo[key]!;
    parsedInfo[key] = value === "true" ? true : value === "false" ? false : value;
  }
  // Validation already accepted this object; the mapped quartet type is not inferred from the loop.
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion
  return parsedInfo as BibleModuleInfo;
}
