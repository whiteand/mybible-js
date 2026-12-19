# Cross references module

Source: YAML key `cross_references_module`.

## 1. Overview

A cross references module stores extra verse links.

MyBible shows those links for a Bible verse.

## 2. Identification

A cross references file name uses the `.crossreferences` suffix.

Example: `OBX.crossreferences.SQLite3`.

The module MUST contain `info` and `cross_references`.

## 3. File structure

### info

- `description_<language>` — description in a two-letter language
- `requires_reverse_processing` — default false

If a language description is absent, use `description`.

### cross_references

```sql
CREATE TABLE cross_references (book NUMERIC, chapter NUMERIC, verse NUMERIC,
verse_end NUMERIC, book_to NUMERIC, chapter_to NUMERIC, verse_to_start NUMERIC,
verse_to_end NUMERIC, votes NUMERIC)
CREATE INDEX book_and_chapter ON cross_references(book, chapter)
CREATE INDEX book_and_chapter_to ON cross_references(book_to, chapter_to)
CREATE INDEX book_chapter_verse ON cross_references(book, chapter, verse)
```

The `book_and_chapter_to` index is not necessary when reverse processing is false.

## 4. Data model

A row links a source range to a target range.

`verse_end` is 0 or null for a single source verse.

`verse_to_end` is 0 for a single target verse.

`votes` sorts links by relevance.

## 5. Parsing rules

Return links for the requested book, chapter, and verse.

If reverse processing is true, combine from-to and to-from links.

Remove duplicate links after that combination.

## 6. Serialization rules

A writer MUST create `info` and `cross_references`.

A writer SHOULD create the reverse index when reverse processing is true.

A writer MUST preserve unknown tables and unknown `info` keys.

## 7. Validation rules

- Required tables exist.
- Book numbers follow the books reference.
- Target verse ranges are consistent.

## 8. API requirements

The library MUST provide these operations:

- Identify a cross references module
- Read metadata
- Retrieve links for a verse
- Apply reverse processing when required
- Create or change a cross references module
- Validate a cross references module

## 9. Edge cases

- A source range MAY cover several verses.
- Reverse processing can add links that the table does not store as from-to rows.

## 10. Test cases

| ID      | Input                              | Expected behavior            | Requirements |
| ------- | ---------------------------------- | ---------------------------- | ------------ |
| XREF-T1 | `OBX.crossreferences.SQLite3`      | Identify as cross references | XREF-001     |
| XREF-T2 | One verse                          | Return the stored links      | XREF-003     |
| XREF-T3 | `requires_reverse_processing=true` | Add reverse links            | XREF-004     |
