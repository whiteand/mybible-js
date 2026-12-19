import Database from "better-sqlite3";
import { existsSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";

const sqliteOpen = vi.hoisted(() => ({
  options: null as
    | {
        fileMustExist?: boolean;
        readonly?: boolean;
      }
    | null
    | undefined,
}));

vi.mock("better-sqlite3", async (importOriginal) => {
  const actual = await importOriginal<{
    default: typeof import("better-sqlite3");
  }>();
  const ActualDatabase = actual.default;
  function TrackingDatabase(
    filePath: string,
    options?: Readonly<{ fileMustExist?: boolean; readonly?: boolean }>,
  ) {
    sqliteOpen.options = options;
    return new ActualDatabase(filePath, options);
  }
  TrackingDatabase.prototype = ActualDatabase.prototype;
  Object.assign(TrackingDatabase, ActualDatabase);
  return { default: TrackingDatabase };
});

import { readBibleModule } from "./readBibleModule.ts";

const directories: string[] = [];

afterEach(() => {
  for (const dir of directories.splice(0)) {
    rmSync(dir, { recursive: true, force: true });
  }
});

function tempPath(fileName: string): string {
  const dir = mkdtempSync(path.join(tmpdir(), "mybible-"));
  directories.push(dir);
  return path.join(dir, fileName);
}

function createModule(fileName: string): string {
  const filePath = tempPath(fileName);
  const db = new Database(filePath);
  db.exec(`
    CREATE TABLE info (
      name TEXT NOT NULL,
      value TEXT NOT NULL,
      PRIMARY KEY (name)
    );
    CREATE TABLE books (
      book_number NUMERIC NOT NULL,
      short_name TEXT NOT NULL,
      long_name TEXT NOT NULL,
      book_color TEXT NOT NULL,
      PRIMARY KEY (book_number)
    );
    CREATE TABLE verses (
      book_number NUMERIC,
      chapter NUMERIC,
      verse NUMERIC,
      text TEXT
    );
  `);
  const insertInfo = db.prepare("INSERT INTO info (name, value) VALUES (?, ?)");
  insertInfo.run("language", "en");
  insertInfo.run("description", "Test module");
  insertInfo.run("history_of_changes", "Initial");
  insertInfo.run("strong_numbers", "true");
  insertInfo.run("digits0-9", "0123456789");

  const insertBook = db.prepare(
    "INSERT INTO books (book_number, short_name, long_name, book_color) VALUES (?, ?, ?, ?)",
  );
  insertBook.run(470, "Mat", "Matthew", "0000ff");
  insertBook.run(10, "Gen", "Genesis", "000000");

  const insertVerse = db.prepare(
    "INSERT INTO verses (book_number, chapter, verse, text) VALUES (?, ?, ?, ?)",
  );
  insertVerse.run(20, 1, 1, "Exodus");
  insertVerse.run(10, 2, 1, "chapter two");
  insertVerse.run(10, 1, 2, "second");
  insertVerse.run(10, 1, 1, null);
  db.close();
  return filePath;
}

describe("readBibleModule", () => {
  it("throws when the path is not a bible module", () => {
    expect(() => readBibleModule("ESV.commentaries.SQLite3")).toThrow(
      "Unexpected name for the bible module: ESV.commentaries.SQLite3",
    );
  });

  it("throws when the file does not exist", () => {
    const filePath = tempPath("Missing.SQLite3");
    expect(() => readBibleModule(filePath)).toThrow(/unable to open database file/u);
    expect(existsSync(filePath)).toBe(false);
  });

  it("opens the database read-only and requires the file to exist", () => {
    const filePath = createModule("ESV.SQLite3");
    readBibleModule(filePath);
    expect(sqliteOpen.options).toEqual({
      fileMustExist: true,
      readonly: true,
    });
  });

  it("uses the file name as the module id", () => {
    const filePath = createModule("ESV.SQLite3");
    expect(readBibleModule(filePath).id).toBe("ESV");
  });

  it("returns books in book-number order", () => {
    const filePath = createModule("ESV.SQLite3");
    const books = readBibleModule(filePath).books;
    expect(books.map((book) => book.bookNumber)).toEqual([10, 470]);
    expect(books[0]).toStrictEqual({
      bookNumber: 10,
      shortName: "Gen",
      longName: "Genesis",
      bookColor: "000000",
    });
  });

  it("returns verses in book, chapter, and verse order", () => {
    const filePath = createModule("ESV.SQLite3");
    expect(
      readBibleModule(filePath).verses.map((verse) => [
        verse.bookNumber,
        verse.chapter,
        verse.verse,
        verse.text,
      ]),
    ).toEqual([
      [10, 1, 1, null],
      [10, 1, 2, "second"],
      [10, 2, 1, "chapter two"],
      [20, 1, 1, "Exodus"],
    ]);
  });

  it("converts info keys to camel case and flags to booleans", () => {
    const filePath = createModule("ESV.SQLite3");
    expect(readBibleModule(filePath).info).toEqual({
      description: "Test module",
      digits0To9: "0123456789",
      historyOfChanges: "Initial",
      language: "en",
      strongNumbers: true,
    });
  });

  it("returns empty optional tables when they are absent", () => {
    const module = readBibleModule(createModule("ESV.SQLite3"));
    expect(module.introductions).toEqual([]);
    expect(module.stories).toEqual([]);
    expect(module.morphologyIndications).toEqual([]);
    expect(module.morphologyTopics).toEqual([]);
  });

  it("prefers books_all and keeps only present books", () => {
    const filePath = tempPath("ESV.SQLite3");
    const db = new Database(filePath);
    db.exec(`
      CREATE TABLE info (name TEXT, value TEXT);
      CREATE TABLE books (
        book_number NUMERIC, short_name TEXT, long_name TEXT, book_color TEXT
      );
      CREATE TABLE books_all (
        book_number NUMERIC, short_name TEXT, long_name TEXT, title TEXT,
        book_color TEXT, is_present BOOLEAN, sorting_order NUMERIC
      );
      CREATE TABLE verses (
        book_number NUMERIC, chapter NUMERIC, verse NUMERIC, text TEXT
      );
      INSERT INTO info (name, value) VALUES ('description', 'Test');
      INSERT INTO books VALUES (10, 'Gen', 'Genesis', '#ccccff');
      INSERT INTO books_all VALUES
        (470, 'Mat', 'Matthew', 'Matthew', '#ff6600', 1, 2),
        (10, 'Gen', 'Genesis', 'Genesis', '#ccccff', 1, 1),
        (20, 'Exo', 'Exodus', '', '#ccccff', 0, 3),
        (30, 'Lev', 'Leviticus', NULL, '#ccccff', 1, 4),
        (40, 'Num', 'Numbers', '', '#ccccff', 1, 5);
      INSERT INTO verses VALUES (10, 1, 1, 'In the beginning');
    `);
    db.close();

    expect(readBibleModule(filePath).books).toStrictEqual([
      {
        bookNumber: 10,
        shortName: "Gen",
        longName: "Genesis",
        title: "Genesis",
        bookColor: "#ccccff",
        isPresent: true,
        sortingOrder: 1,
      },
      {
        bookNumber: 470,
        shortName: "Mat",
        longName: "Matthew",
        title: "Matthew",
        bookColor: "#ff6600",
        isPresent: true,
        sortingOrder: 2,
      },
      {
        bookNumber: 30,
        shortName: "Lev",
        longName: "Leviticus",
        bookColor: "#ccccff",
        isPresent: true,
        sortingOrder: 4,
      },
      {
        bookNumber: 40,
        shortName: "Num",
        longName: "Numbers",
        bookColor: "#ccccff",
        isPresent: true,
        sortingOrder: 5,
      },
    ]);
  });

  it("ignores is_present on the books table", () => {
    const filePath = tempPath("ESV.SQLite3");
    const db = new Database(filePath);
    db.exec(`
      CREATE TABLE info (name TEXT, value TEXT);
      CREATE TABLE books (
        book_number NUMERIC, short_name TEXT, long_name TEXT, book_color TEXT,
        is_present BOOLEAN
      );
      CREATE TABLE verses (
        book_number NUMERIC, chapter NUMERIC, verse NUMERIC, text TEXT
      );
      INSERT INTO info (name, value) VALUES ('description', 'Test');
      INSERT INTO books VALUES (10, 'Gen', 'Genesis', '#ccccff', 0);
      INSERT INTO verses VALUES (10, 1, 1, 'In the beginning');
    `);
    db.close();

    expect(readBibleModule(filePath).books).toStrictEqual([
      {
        bookNumber: 10,
        shortName: "Gen",
        longName: "Genesis",
        bookColor: "#ccccff",
      },
    ]);
  });

  it("reads books_all when the is_present column is absent", () => {
    const filePath = tempPath("ESV.SQLite3");
    const db = new Database(filePath);
    db.exec(`
      CREATE TABLE info (name TEXT, value TEXT);
      CREATE TABLE books (
        book_number NUMERIC, short_name TEXT, long_name TEXT, book_color TEXT
      );
      CREATE TABLE books_all (
        book_number NUMERIC, short_name TEXT, long_name TEXT, book_color TEXT
      );
      CREATE TABLE verses (
        book_number NUMERIC, chapter NUMERIC, verse NUMERIC, text TEXT
      );
      INSERT INTO info (name, value) VALUES ('description', 'Test');
      INSERT INTO books VALUES (10, 'Gen', 'Genesis', '#ccccff');
      INSERT INTO books_all VALUES (10, 'Gen', 'Genesis', '#ccccff');
      INSERT INTO verses VALUES (10, 1, 1, 'In the beginning');
    `);
    db.close();

    expect(readBibleModule(filePath).books).toStrictEqual([
      {
        bookNumber: 10,
        shortName: "Gen",
        longName: "Genesis",
        bookColor: "#ccccff",
      },
    ]);
  });

  it("reads introductions, stories, and morphology tables", () => {
    const filePath = tempPath("ESV.SQLite3");
    const db = new Database(filePath);
    db.exec(`
      CREATE TABLE info (name TEXT, value TEXT);
      CREATE TABLE books (
        book_number NUMERIC, short_name TEXT, long_name TEXT, book_color TEXT
      );
      CREATE TABLE verses (
        book_number NUMERIC, chapter NUMERIC, verse NUMERIC, text TEXT
      );
      CREATE TABLE introductions (book_number NUMERIC, introduction TEXT);
      CREATE TABLE stories (
        book_number NUMERIC, chapter NUMERIC, verse NUMERIC,
        order_if_several NUMERIC, title TEXT
      );
      CREATE TABLE morphology_indications (
        indication TEXT, applicable_to TEXT, language TEXT, meaning TEXT
      );
      CREATE TABLE morphology_topics (indication TEXT, topic TEXT);
      INSERT INTO info (name, value) VALUES ('description', 'Test');
      INSERT INTO books VALUES (10, 'Gen', 'Genesis', '#ccccff');
      INSERT INTO verses VALUES (10, 1, 1, 'In the beginning');
      INSERT INTO introductions VALUES (0, 'Whole Bible'), (10, 'Genesis');
      INSERT INTO stories VALUES (10, 1, 1, 2, 'Second'), (10, 1, 1, 1, 'First');
      INSERT INTO morphology_indications VALUES ('V-PAI-3S', '', 'en', 'verb');
      INSERT INTO morphology_topics VALUES ('V-PAI-3S', 'G5719');
    `);
    db.close();

    const module = readBibleModule(filePath);
    expect(module.introductions).toEqual([
      { bookNumber: 0, introduction: "Whole Bible" },
      { bookNumber: 10, introduction: "Genesis" },
    ]);
    expect(module.stories.map((story) => story.title)).toEqual(["First", "Second"]);
    expect(module.morphologyIndications).toEqual([
      {
        indication: "V-PAI-3S",
        applicableTo: "",
        language: "en",
        meaning: "verb",
      },
    ]);
    expect(module.morphologyTopics).toEqual([{ indication: "V-PAI-3S", topic: "G5719" }]);
  });

  it("reads stories that have no order column", () => {
    const filePath = tempPath("Orig.SQLite3");
    const db = new Database(filePath);
    db.exec(`
      CREATE TABLE info (name TEXT, value TEXT);
      CREATE TABLE books (
        book_number NUMERIC, short_name TEXT, long_name TEXT, book_color TEXT
      );
      CREATE TABLE verses (
        book_number NUMERIC, chapter NUMERIC, verse NUMERIC, text TEXT
      );
      CREATE TABLE stories (
        book_number NUMERIC, chapter NUMERIC, verse NUMERIC, title TEXT
      );
      INSERT INTO info (name, value) VALUES ('description', 'Test');
      INSERT INTO books VALUES (10, 'Gen', 'Genesis', '#ccccff');
      INSERT INTO verses VALUES (10, 1, 1, 'In the beginning');
      INSERT INTO stories VALUES (10, 1, 1, 'Heading');
    `);
    db.close();

    expect(readBibleModule(filePath).stories).toEqual([
      {
        bookNumber: 10,
        chapter: 1,
        verse: 1,
        orderIfSeveral: null,
        title: "Heading",
      },
    ]);
  });

  it("reads books that have a sorting order and numeric colors", () => {
    const filePath = tempPath("RSTI.SQLite3");
    const db = new Database(filePath);
    db.exec(`
      CREATE TABLE info (name TEXT, value TEXT);
      CREATE TABLE books (
        book_number NUMERIC, short_name NUMERIC, long_name TEXT,
        book_color NUMERIC, sorting_order NUMERIC
      );
      CREATE TABLE verses (
        book_number NUMERIC, chapter NUMERIC, verse NUMERIC, text TEXT
      );
      INSERT INTO info (name, value) VALUES ('description', 'Test');
      INSERT INTO books VALUES (470, 1, 'Matthew', 255, 2), (10, 2, 'Genesis', 0, 1);
      INSERT INTO verses VALUES (10, 1, 1, 'In the beginning');
    `);
    db.close();

    expect(readBibleModule(filePath).books).toEqual([
      {
        bookNumber: 10,
        shortName: "2",
        longName: "Genesis",
        bookColor: "0",
        sortingOrder: 1,
      },
      {
        bookNumber: 470,
        shortName: "1",
        longName: "Matthew",
        bookColor: "255",
        sortingOrder: 2,
      },
    ]);
  });

  it("reads morphology indications that have no language column", () => {
    const filePath = tempPath("ESV.SQLite3");
    const db = new Database(filePath);
    db.exec(`
      CREATE TABLE info (name TEXT, value TEXT);
      CREATE TABLE books (
        book_number NUMERIC, short_name TEXT, long_name TEXT, book_color TEXT
      );
      CREATE TABLE verses (
        book_number NUMERIC, chapter NUMERIC, verse NUMERIC, text TEXT
      );
      CREATE TABLE morphology_indications (
        indication TEXT, applicable_to TEXT, meaning TEXT
      );
      INSERT INTO info (name, value) VALUES ('description', 'Test');
      INSERT INTO books VALUES (10, 'Gen', 'Genesis', '#ccccff');
      INSERT INTO verses VALUES (10, 1, 1, 'In the beginning');
      INSERT INTO morphology_indications VALUES ('V-PAI-3S', '', 'verb');
    `);
    db.close();

    const module = readBibleModule(filePath);
    expect(module.morphologyIndications).toEqual([
      {
        indication: "V-PAI-3S",
        applicableTo: "",
        language: null,
        meaning: "verb",
      },
    ]);
    expect(module.morphologyTopics).toEqual([]);
  });

  it("ignores morphology topics when indications are absent", () => {
    const filePath = tempPath("ESV.SQLite3");
    const db = new Database(filePath);
    db.exec(`
      CREATE TABLE info (name TEXT, value TEXT);
      CREATE TABLE books (
        book_number NUMERIC, short_name TEXT, long_name TEXT, book_color TEXT
      );
      CREATE TABLE verses (
        book_number NUMERIC, chapter NUMERIC, verse NUMERIC, text TEXT
      );
      CREATE TABLE morphology_topics (indication TEXT, topic TEXT);
      INSERT INTO info (name, value) VALUES ('description', 'Test');
      INSERT INTO books VALUES (10, 'Gen', 'Genesis', '#ccccff');
      INSERT INTO verses VALUES (10, 1, 1, 'In the beginning');
      INSERT INTO morphology_topics VALUES ('V-PAI-3S', 'G5719');
    `);
    db.close();

    const module = readBibleModule(filePath);
    expect(module.morphologyIndications).toEqual([]);
    expect(module.morphologyTopics).toEqual([]);
  });

  it("closes the database after a successful read", () => {
    const filePath = createModule("ESV.SQLite3");
    const close = vi.spyOn(Database.prototype, "close");
    readBibleModule(filePath);
    expect(close).toHaveBeenCalled();
    close.mockRestore();
  });

  it("throws when a required table is missing", () => {
    const filePath = tempPath("Broken.SQLite3");
    const db = new Database(filePath);
    db.exec(`CREATE TABLE info (name TEXT, value TEXT);`);
    db.close();
    expect(() => readBibleModule(filePath)).toThrow(/Missing required table/u);
  });
});
