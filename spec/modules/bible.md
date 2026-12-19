# Bible module

Source: YAML key `bible_module`.

## 1. Overview

A Bible module stores Bible verse text.

The module can also store introductions, stories, and morphology data.

## 2. Identification

A Bible module file name has no type suffix.

Example: `KJV+.SQLite3`.

The file MUST end with `.SQLite3`.

The file MUST NOT use another module type suffix.

A Bible module MUST contain `info`, and either `books` or `books_all`, and `verses`.

## 3. File structure

### info

The module uses the common `INFO` parameters and these Bible parameters:

- `chapter_string`
- `chapter_string_ot`
- `chapter_string_nt`
- `chapter_string_ps`
- `introduction_string`
- `strong_numbers`
- `right_to_left`
- `right_to_left_ot`
- `right_to_left_nt`
- `book_list_right_to_left`
- `book_list_right_to_left_ot`
- `book_list_right_to_left_nt`
- `digits0-9`
- `font_scale`
- `strong_numbers_prefix`
- `contains_accents`
- `add_space_before_footnote_marker`
- `associated_theme`
- `morphology_topic_reference`
- `morphology_topic_reference_<language>`

### books

```sql
CREATE TABLE books (book_number NUMERIC, book_color TEXT, short_name TEXT,
long_name TEXT, sorting_order NUMERIC)
```

`sorting_order` is optional.

### books_all

```sql
CREATE TABLE books_all (book_number NUMERIC, book_color TEXT, short_name TEXT,
title TEXT, long_name TEXT, is_present BOOLEAN, sorting_order NUMERIC)
```

MyBible looks for `BOOKS_ALL` first. If that table is absent, MyBible uses `BOOKS`.

### verses

```sql
CREATE TABLE verses (book_number NUMERIC, chapter NUMERIC, verse NUMERIC, text TEXT)
CREATE UNIQUE INDEX verses_index ON verses (book_number, chapter, verse)
```

### introductions

This table is optional.

```sql
CREATE TABLE introductions (book_number NUMERIC, introduction TEXT, PRIMARY KEY
(book_number))
```

Book number `0` is the introduction for the whole module.

### stories

This table is optional.

```sql
CREATE TABLE stories (book_number NUMERIC, chapter NUMERIC, verse NUMERIC,
order_if_several NUMERIC, title TEXT)
CREATE UNIQUE INDEX stories_index ON stories(book_number, chapter, verse,
order_if_several)
```

### morphology_indications

This table is optional.

```sql
CREATE TABLE morphology_indications (indication TEXT, applicable_to TEXT,
language as TEXT, meaning TEXT)
CREATE UNIQUE INDEX morphology_indications_index ON morphology_indications
(indication ASC, applicable_to, language ASC)
```

See [../ambiguities.md](../ambiguities.md) for `language as TEXT`.

### morphology_topics

This table is optional. MyBible looks for it only when `MORPHOLOGY_INDICATIONS` is present.

```sql
CREATE TABLE morphology_topics (indication TEXT, topic TEXT)
CREATE UNIQUE INDEX morphology_topics_index ON morphology_topics (indication ASC)
```

## 4. Data model

- A book has a number, names, a color, and optional sort order.
- A verse has a book number, a chapter, a verse number, and text.
- Chapter numbers start at 1 and have no gaps.
- Verse numbers start at 1 and have no gaps.
- An empty verse still has a row with empty text.
- Book numbers follow [../shared/book-numbers.md](../shared/book-numbers.md).

## 5. Parsing rules

Read `books_all` first when that table is present.

Return only books that the module contains.

Read verse text with [../shared/verse-markup.md](../shared/verse-markup.md).

Use `strong_numbers_prefix` when that parameter is present.

Otherwise use `H` before Matthew and `G` from Matthew.

Find a morphology meaning in this order:

1. Bible module, Strong lexicon language
2. Current Strong lexicon module
3. Bible module, user interface language
4. Bible module, English
5. Bible module, unspecified language

## 6. Serialization rules

A writer MUST create `info`, `verses`, and `books` or `books_all`.

A writer MUST write empty-text rows for missing verses in a numbered range.

A writer MUST keep verse markup.

A writer MUST preserve unknown tables and unknown `info` keys.

## 7. Validation rules

Structural validity:

- Required tables exist.
- `verses` has the required columns.
- Each verse book number has a books row.

Semantic validity:

- Chapter and verse numbers have no gaps.
- Book numbers are canonical or present in the module books table.

Compatibility:

- File name has no other module suffix.
- Verse tags are in the verse-markup list.

Recoverable inconsistency:

- An orphan verse is not accessible in MyBible.

## 8. API requirements

The library MUST provide these operations:

- Identify a Bible module
- Read metadata
- Enumerate books
- Enumerate chapters
- Retrieve a verse
- Parse verse markup
- Read introductions, stories, and morphology when present
- Create or change a Bible module
- Validate a Bible module

These operations are requirements. They are not final method names.

## 9. Edge cases

- A module can contain only some books.
- A module can use `books` without `books_all`.
- A bilingual module can set Old Testament and New Testament direction separately.
- `digits0-9` is effective only when the value has exactly 10 characters.
- Footnote markers connect to a commentaries module with the same abbreviation.

## 10. Test cases

| ID       | Input                      | Expected behavior            | Requirements |
| -------- | -------------------------- | ---------------------------- | ------------ |
| BIBLE-T1 | `KJV+.SQLite3`             | Identify as Bible            | BIBLE-001    |
| BIBLE-T2 | Genesis 1:1                | Return the verse text        | BIBLE-004    |
| BIBLE-T3 | Verses in one chapter      | Keep chapter and verse order | BIBLE-005    |
| BIBLE-T4 | Module with `books_all`    | Prefer `books_all`           | BIBLE-006    |
| BIBLE-T5 | Verse with `<S>7225</S>`   | Parse the Strong's number    | BIBLE-011    |
| BIBLE-T6 | Missing optional `stories` | Read succeeds                | CORE-008     |
