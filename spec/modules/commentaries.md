# Commentaries module

Source: YAML key `commentaries_module`.

## 1. Overview

A commentaries module stores commentary articles.

A footnote module is a commentaries module with `is_footnotes` set to `true`.

## 2. Identification

A commentaries file name uses the `.commentaries` suffix.

Example: `RCAS.commentaries.SQLite3`.

The module MUST contain `info` and `commentaries`.

## 3. File structure

### info

- `is_footnotes` — `true` or `false`, default `false`

The history mentions `COLOR_FOOTNOTE_MARKER`. The commentaries section does not define it.

### commentaries

```sql
CREATE TABLE commentaries (book_number NUMERIC, chapter_number_from NUMERIC,
verse_number_from NUMERIC, chapter_number_to NUMERIC, verse_number_to NUMERIC,
is_preceding NUMERIC, marker TEXT, text TEXT )
CREATE INDEX commentaries_index on commentaries(book_number,
chapter_number_from, verse_number_from)
```

`marker` is optional.

`is_preceding` is optional.

### books

This table is optional.

```sql
CREATE TABLE books (book_number NUMERIC, short_name TEXT)
```

## 4. Data model

- If `chapter_number_from` is 0, the article applies to the whole book.
- If `chapter_number_to` is null, the article applies to the end of the start chapter.
- If both end fields are null, the article applies to one verse.
- If `is_footnotes` is true, end fields MUST be empty.
- `text` is HTML content.

## 5. Parsing rules

Return articles that cover the requested Bible place.

Parse `text` as HTML content.

If `is_footnotes` is true, match `marker` to the Bible verse footnote marker.

If `is_preceding` is 1, the link belongs at the start of the range.

## 6. Serialization rules

A writer MUST create `info` and `commentaries`.

A writer MUST leave end fields empty for a footnote module.

A writer MUST preserve unknown tables and unknown `info` keys.

## 7. Validation rules

- Required tables exist.
- `chapter_number_from` is not null.
- Footnote markers in one verse are unique when `is_footnotes` is true.

## 8. API requirements

The library MUST provide these operations:

- Identify a commentaries module
- Read metadata
- Retrieve articles for a Bible place
- Retrieve a footnote by marker
- Read optional book abbreviations
- Create or change a commentaries module
- Validate a commentaries module

## 9. Edge cases

- A footnote module uses the same abbreviation as its Bible module.
- Several footnotes in one verse need different markers.
- An article MAY cover a range across chapters.

## 10. Test cases

| ID      | Input                       | Expected behavior            | Requirements |
| ------- | --------------------------- | ---------------------------- | ------------ |
| COMM-T1 | `RCAS.commentaries.SQLite3` | Identify as commentaries     | COMM-001     |
| COMM-T2 | Genesis 1:1                 | Return covering articles     | COMM-003     |
| COMM-T3 | Footnote marker `[1]`       | Return the matching footnote | COMM-004     |
