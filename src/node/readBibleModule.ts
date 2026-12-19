import sqlite3, { type Database } from "better-sqlite3";
import {
  bibleInfoKeyFromSqlName,
  parseBibleModuleInfo,
  type BibleModuleInfo,
} from "../bibleModuleInfo.ts";
import { getBibleModuleId, isBibleModuleFilePath } from "../bibleModulePath.ts";
import type {
  BibleModule,
  BookRow,
  IntroductionRow,
  MorphologyIndicationRow,
  MorphologyTopicRow,
  StoryRow,
  VerseRow,
} from "../types.ts";
import { snakeCaseToCamelCase } from "../utils/snakeCaseToCamelCase.ts";
import {
  columnNames,
  isPresentFlag,
  optionalNumber,
  requireTable,
  tableExists,
  textValue,
} from "./sqliteSchema.ts";

function readVerses(db: Database): VerseRow[] {
  requireTable(db, "verses");
  const statement = db.prepare<[], VerseRow>(
    `SELECT
  book_number AS bookNumber, chapter, verse, text
FROM verses
ORDER BY bookNumber ASC, chapter ASC, verse ASC;
  `,
  );
  return statement.all();
}

function bookSelectList(columns: ReadonlySet<string>, includeBooksAll: boolean): string {
  const fields = [
    "book_number AS bookNumber",
    "short_name AS shortName",
    "long_name AS longName",
    "book_color AS bookColor",
  ];
  if (columns.has("title")) fields.push("title");
  if (columns.has("sorting_order")) {
    fields.push("sorting_order AS sortingOrder");
  }
  if (includeBooksAll && columns.has("is_present")) {
    fields.push("is_present AS isPresent");
  }
  return fields.join(", ");
}

function mapBookRow(row: Readonly<Record<string, unknown>>): BookRow {
  const title = textValue(row.title);
  const sortingOrder = optionalNumber(row.sortingOrder);
  return {
    bookNumber: Number(row.bookNumber),
    shortName: textValue(row.shortName),
    longName: textValue(row.longName),
    bookColor: textValue(row.bookColor),
    ...(title === "" ? {} : { title }),
    ...(sortingOrder === undefined ? {} : { sortingOrder }),
    ...("isPresent" in row ? { isPresent: isPresentFlag(row.isPresent) } : {}),
  };
}

function readBooks(db: Database): BookRow[] {
  const useBooksAll = tableExists(db, "books_all");
  const tableName = useBooksAll ? "books_all" : "books";
  requireTable(db, tableName);
  const columns = columnNames(db, tableName);
  const orderBy = columns.has("sorting_order")
    ? "sortingOrder ASC, bookNumber ASC"
    : "bookNumber ASC";
  const statement = db.prepare<[], Record<string, unknown>>(
    `SELECT ${bookSelectList(columns, useBooksAll)}
FROM ${tableName}
ORDER BY ${orderBy};`,
  );
  return statement
    .all()
    .map((row: Readonly<Record<string, unknown>>) => mapBookRow(row))
    .filter((book) => book.isPresent !== false);
}

function readInfo(db: Database): BibleModuleInfo {
  requireTable(db, "info");
  const statement = db.prepare<[], { name: string; value: string }>(
    `SELECT
name, value
FROM info
ORDER BY name ASC;
  `,
  );
  const rawInfo = Object.fromEntries(
    statement
      .all()
      .map((row: Readonly<{ name: string; value: string }>) => [
        bibleInfoKeyFromSqlName(row.name, snakeCaseToCamelCase),
        row.value,
      ]),
  );
  return parseBibleModuleInfo(rawInfo);
}

function readIntroductions(db: Database): IntroductionRow[] {
  if (!tableExists(db, "introductions")) return [];
  return db
    .prepare<[], IntroductionRow>(
      `SELECT book_number AS bookNumber, introduction
FROM introductions
ORDER BY bookNumber ASC;`,
    )
    .all();
}

function readStories(db: Database): StoryRow[] {
  if (!tableExists(db, "stories")) return [];
  const columns = columnNames(db, "stories");
  const orderField = columns.has("order_if_several")
    ? "order_if_several AS orderIfSeveral"
    : "NULL AS orderIfSeveral";
  return db
    .prepare<[], StoryRow>(
      `SELECT
  book_number AS bookNumber, chapter, verse, ${orderField}, title
FROM stories
ORDER BY bookNumber ASC, chapter ASC, verse ASC, orderIfSeveral ASC;`,
    )
    .all();
}

function readMorphologyIndications(db: Database): MorphologyIndicationRow[] {
  if (!tableExists(db, "morphology_indications")) return [];
  const columns = columnNames(db, "morphology_indications");
  const languageField = columns.has("language") ? "language" : "NULL AS language";
  return db
    .prepare<[], MorphologyIndicationRow>(
      `SELECT indication, applicable_to AS applicableTo, ${languageField}, meaning
FROM morphology_indications
ORDER BY indication ASC, applicableTo ASC;`,
    )
    .all();
}

function readMorphologyTopics(db: Database): MorphologyTopicRow[] {
  if (!tableExists(db, "morphology_indications")) return [];
  if (!tableExists(db, "morphology_topics")) return [];
  return db
    .prepare<[], MorphologyTopicRow>(
      `SELECT indication, topic
FROM morphology_topics
ORDER BY indication ASC;`,
    )
    .all();
}

export function readBibleModule(sqlitePath: string): BibleModule {
  if (!isBibleModuleFilePath(sqlitePath)) {
    throw new Error(`Unexpected name for the bible module: ${sqlitePath}`);
  }

  const db = sqlite3(sqlitePath, {
    fileMustExist: true,
    readonly: true,
  });

  try {
    return {
      id: getBibleModuleId(sqlitePath),
      info: readInfo(db),
      books: readBooks(db),
      verses: readVerses(db),
      introductions: readIntroductions(db),
      stories: readStories(db),
      morphologyIndications: readMorphologyIndications(db),
      morphologyTopics: readMorphologyTopics(db),
    };
  } finally {
    db.close();
  }
}
