import { describe, expect, it } from "vitest";
import {
  getBibleModuleId,
  getBookBy,
  getBookByLongName,
  getBookByNumber,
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
    expect(getVerse).toBeTypeOf("function");
    expect(getVerseBy).toBeTypeOf("function");
    expect(strongLanguageForBook).toBeTypeOf("function");
  });
});
