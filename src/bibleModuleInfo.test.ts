import { describe, expect, it } from "vitest";
import {
  bibleInfoKeyFromSqlName,
  parseBibleModuleInfo,
} from "./bibleModuleInfo.ts";
import { snakeCaseToCamelCase } from "./utils/snakeCaseToCamelCase.ts";

function validInfo(
  extra: Record<string, string> = {},
): Record<string, string> {
  return {
    description: "English Standard Version",
    historyOfChanges: "Initial",
    language: "en",
    ...extra,
  };
}

describe("parseBibleModuleInfo", () => {
  it("parses the required text fields", () => {
    expect(parseBibleModuleInfo(validInfo())).toEqual({
      description: "English Standard Version",
      historyOfChanges: "Initial",
      language: "en",
    });
  });

  it.each(["uk", "en", "grc", "ru", "Original", "de", "zh Simplified"] as const)(
    "accepts %s as a language",
    (language) => {
      expect(parseBibleModuleInfo(validInfo({ language })).language).toBe(
        language,
      );
    },
  );

  it("accepts a slash-separated hyperlink language list", () => {
    expect(
      parseBibleModuleInfo(validInfo({ hyperlinkLanguages: "el/iw/en" }))
        .hyperlinkLanguages,
    ).toBe("el/iw/en");
  });

  it("converts a true flag into a boolean", () => {
    expect(
      parseBibleModuleInfo(validInfo({ strongNumbers: "true" })).strongNumbers,
    ).toBe(true);
  });

  it("converts a false flag into a boolean", () => {
    expect(
      parseBibleModuleInfo(validInfo({ containsAccents: "false" }))
        .containsAccents,
    ).toBe(false);
  });

  it("keeps an optional text field as a string", () => {
    expect(
      parseBibleModuleInfo(validInfo({ chapterString: "Chapter" })).chapterString,
    ).toBe("Chapter");
  });

  it("accepts a Greek or Hebrew Strong's prefix", () => {
    expect(
      parseBibleModuleInfo(validInfo({ strongNumbersPrefix: "G" }))
        .strongNumbersPrefix,
    ).toBe("G");
    expect(
      parseBibleModuleInfo(validInfo({ strongNumbersPrefix: "H" }))
        .strongNumbersPrefix,
    ).toBe("H");
  });

  it("keeps an unknown field", () => {
    expect(
      parseBibleModuleInfo(validInfo({ publisher: "Crossway" })),
    ).toMatchObject({ publisher: "Crossway" });
  });

  it("returns fields in sorted order", () => {
    expect(
      Object.keys(
        parseBibleModuleInfo(
          validInfo({ strongNumbers: "true", chapterString: "Chapter" }),
        ),
      ),
    ).toEqual([
      "chapterString",
      "description",
      "historyOfChanges",
      "language",
      "strongNumbers",
    ]);
  });

  it("accepts a module with no description", () => {
    const { description: _description, ...withoutDescription } = validInfo();
    expect(parseBibleModuleInfo(withoutDescription).language).toBe("en");
  });

  it("throws when a flag is not true or false", () => {
    expect(() =>
      parseBibleModuleInfo(validInfo({ rightToLeft: "yes" })),
    ).toThrow(/Invalid info/);
  });

  it("names the module in the error when description is absent", () => {
    expect(() => parseBibleModuleInfo({ rightToLeft: "yes" })).toThrow(
      /Invalid info in module/,
    );
  });
});

describe("bibleInfoKeyFromSqlName", () => {
  it("maps digits0-9 to a JavaScript key", () => {
    expect(bibleInfoKeyFromSqlName("digits0-9", snakeCaseToCamelCase)).toBe(
      "digits0To9",
    );
  });
});
