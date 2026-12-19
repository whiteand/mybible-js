import { describe, expect, it } from "vitest";
import {
  getBibleModuleId,
  getBookBy,
  getBookByLongName,
  getBookByNumber,
  getChapters,
  getIntroduction,
  getMorphologyMeaning,
  getMorphologyTopic,
  getStories,
  getVerse,
  getVerseBy,
  strongLanguageForBook,
} from "./index.ts";

describe("package entry", () => {
  it("exports the public API", () => {
    expect(getBibleModuleId).toBeTypeOf("function");
    expect(getBookBy).toBeTypeOf("function");
    expect(getBookByLongName).toBeTypeOf("function");
    expect(getBookByNumber).toBeTypeOf("function");
    expect(getChapters).toBeTypeOf("function");
    expect(getIntroduction).toBeTypeOf("function");
    expect(getMorphologyMeaning).toBeTypeOf("function");
    expect(getMorphologyTopic).toBeTypeOf("function");
    expect(getStories).toBeTypeOf("function");
    expect(getVerse).toBeTypeOf("function");
    expect(getVerseBy).toBeTypeOf("function");
    expect(strongLanguageForBook).toBeTypeOf("function");
  });
});
