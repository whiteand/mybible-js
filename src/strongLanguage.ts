import { BookNumber } from "./bookNumber.ts";

export type StrongLanguage = "G" | "H";

/** MyBible: Matthew is the first New Testament book. */
export const FIRST_NEW_TESTAMENT_BOOK_NUMBER: number = BookNumber.Matthew;

export function isNewTestamentBook(bookNumber: number): boolean {
  return bookNumber >= FIRST_NEW_TESTAMENT_BOOK_NUMBER;
}

export function strongLanguageForBook(bookNumber: number, prefix?: StrongLanguage): StrongLanguage {
  if (prefix === "G" || prefix === "H") return prefix;
  return isNewTestamentBook(bookNumber) ? "G" : "H";
}
