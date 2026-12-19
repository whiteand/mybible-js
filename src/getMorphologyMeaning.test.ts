import { describe, expect, it } from "vitest";
import { parseBibleModuleInfo } from "./bibleModuleInfo.ts";
import { getMorphologyMeaning, getMorphologyTopic } from "./getMorphologyMeaning.ts";
import type { BibleModule } from "./types.ts";

function moduleWith(
  morphologyIndications: BibleModule["morphologyIndications"],
  morphologyTopics: BibleModule["morphologyTopics"] = [],
): BibleModule {
  return {
    id: "test",
    verses: [],
    books: [],
    info: parseBibleModuleInfo({ description: "test" }),
    introductions: [],
    stories: [],
    morphologyIndications,
    morphologyTopics,
  };
}

describe("getMorphologyMeaning", () => {
  const rows = [
    {
      indication: "V-PAI-3S",
      applicableTo: "",
      language: "ru",
      meaning: "ru-meaning",
    },
    {
      indication: "V-PAI-3S",
      applicableTo: "",
      language: "en",
      meaning: "en-meaning",
    },
    {
      indication: "V-PAI-3S",
      applicableTo: "",
      language: null,
      meaning: "plain-meaning",
    },
  ];

  it("prefers the lexicon language", () => {
    expect(
      getMorphologyMeaning(moduleWith(rows), "V-PAI-3S", {
        lexiconLanguage: "ru",
        uiLanguage: "en",
      }),
    ).toBe("ru-meaning");
  });

  it("falls back to the user interface language", () => {
    expect(
      getMorphologyMeaning(moduleWith(rows), "V-PAI-3S", {
        uiLanguage: "ru",
      }),
    ).toBe("ru-meaning");
  });

  it("falls back to English and then to an unspecified language", () => {
    expect(getMorphologyMeaning(moduleWith(rows), "V-PAI-3S")).toBe("en-meaning");
    expect(
      getMorphologyMeaning(
        moduleWith([
          {
            indication: "V-PAI-3S",
            applicableTo: "",
            language: null,
            meaning: "plain-meaning",
          },
        ]),
        "V-PAI-3S",
      ),
    ).toBe("plain-meaning");
  });

  it("returns null when no meaning matches", () => {
    expect(getMorphologyMeaning(moduleWith(rows), "N-NSM")).toBeNull();
  });
});

describe("getMorphologyTopic", () => {
  it("returns the topic for a full indication", () => {
    expect(
      getMorphologyTopic(
        moduleWith(
          [],
          [
            { indication: "N-NSM", topic: "G0000" },
            { indication: "V-PAI-3S", topic: "G5719" },
          ],
        ),
        "V-PAI-3S",
      ),
    ).toBe("G5719");
  });

  it("returns null when the indication has no topic", () => {
    expect(getMorphologyTopic(moduleWith([]), "V-PAI-3S")).toBeNull();
  });
});
