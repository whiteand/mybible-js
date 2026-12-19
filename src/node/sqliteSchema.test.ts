import Database from "better-sqlite3";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import {
  columnNames,
  isPresentFlag,
  optionalNumber,
  requireTable,
  tableExists,
  textValue,
} from "./sqliteSchema.ts";

const directories: string[] = [];

afterEach(() => {
  for (const dir of directories.splice(0)) {
    rmSync(dir, { recursive: true, force: true });
  }
});

function openTempDb(): Database.Database {
  const dir = mkdtempSync(path.join(tmpdir(), "mybible-"));
  directories.push(dir);
  return new Database(path.join(dir, "schema.SQLite3"));
}

describe("sqliteSchema", () => {
  it("detects a table and its columns", () => {
    const db = openTempDb();
    db.exec("CREATE TABLE books (book_number NUMERIC, short_name TEXT)");
    expect(tableExists(db, "books")).toBe(true);
    expect(tableExists(db, "verses")).toBe(false);
    expect([...columnNames(db, "books")]).toEqual(["book_number", "short_name"]);
    db.close();
  });

  it("throws when a required table is absent", () => {
    const db = openTempDb();
    expect(() => {
      requireTable(db, "verses");
    }).toThrow("Missing required table: verses");
    db.close();
  });

  it("normalizes text, numbers, and present flags", () => {
    expect(textValue(12)).toBe("12");
    expect(textValue(true)).toBe("true");
    expect(textValue(1n)).toBe("1");
    expect(textValue({ id: 1 })).toBe("");
    expect(textValue(null)).toBe("");
    expect(optionalNumber("3")).toBe(3);
    expect(optionalNumber(null)).toBeUndefined();
    expect(optionalNumber("")).toBeUndefined();
    expect(optionalNumber("x")).toBeUndefined();
    expect(isPresentFlag(0)).toBe(false);
    expect(isPresentFlag("0")).toBe(false);
    expect(isPresentFlag("false")).toBe(false);
    expect(isPresentFlag(false)).toBe(false);
    expect(isPresentFlag(1)).toBe(true);
    expect(isPresentFlag(null)).toBe(true);
    const missing = undefined;
    expect(isPresentFlag(missing)).toBe(true);
    expect(optionalNumber(missing)).toBeUndefined();
    expect(textValue(missing)).toBe("");
  });
});
