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
  [k in keyof T]: T[k] extends "true" | "false" | undefined
    ? boolean | undefined
    : T[k];
};

export type BibleModuleInfo = ReplaceBooleans<
  ValidatedBy<typeof isValidRawInfo>
>;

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

export function parseBibleModuleInfo(
  rawInfo: Record<string, string>,
): BibleModuleInfo {
  if (!isValidRawInfo(rawInfo)) {
    throw new Error(
      `Invalid info in ${rawInfo.description ?? "module"}: \n${JSON.stringify(isValidRawInfo.explanations)}`,
    );
  }
  return Object.fromEntries(
    Object.entries(rawInfo)
      .toSorted((a, b) => a[0].localeCompare(b[0]))
      .map((x) => [
        x[0],
        x[1] === "true" ? true : x[1] === "false" ? false : x[1],
      ]),
  ) as BibleModuleInfo;
}
