# Subheadings module

Source: YAML key `subheadings_module`.

## 1. Overview

A subheadings module supplies verse subheadings.

After download, MyBible can show those subheadings in Bible modules of the same language.

## 2. Identification

A subheadings file name uses the `.subheadings` suffix.

Example: `KJV-s.subheadings.SQLite3`.

The module MUST contain `info` and `subheadings`.

## 3. File structure

### info

- `font_size` — absolute size, or a relative value such as `+1` or `-2`
- `font_bold` — `true` or `false`, default `false`
- `font_italic` — `true` or `false`, default `false`
- `font_color_day`
- `font_color_night`

### subheadings

```sql
CREATE TABLE subheadings (book_number NUMERIC, chapter NUMERIC, verse NUMERIC,
order_if_several NUMERIC, subheading TEXT)
CREATE UNIQUE INDEX subheadings_index ON subheadings(book_number, chapter,
verse, order_if_several)
```

The CREATE statement names `chapter`. The field list names `chapter_number`.

See [../ambiguities.md](../ambiguities.md).

## 4. Data model

A subheading belongs to a book, chapter, and verse.

The subheading appears before that verse.

`order_if_several` MAY be null.

## 5. Parsing rules

Read the column `chapter`.

Treat subheading text as plain text.

Parse `<x> … </x>` as a Bible cross reference.

The first verse of the target range is the jump target.

## 6. Serialization rules

A writer MUST create `info` and `subheadings`.

A writer MUST write the column `chapter`.

A writer MUST preserve unknown tables and unknown `info` keys.

## 7. Validation rules

- Required tables exist.
- Book numbers follow the books reference.
- Several subheadings for one verse use distinct order values.

## 8. API requirements

The library MUST provide these operations:

- Identify a subheadings module
- Read metadata
- Retrieve subheadings for a verse
- Parse subheading cross references
- Create or change a subheadings module
- Validate a subheadings module

## 9. Edge cases

- One verse MAY have several subheadings.
- A subheading MAY contain more than one `<x>` link.

## 10. Test cases

| ID      | Input                        | Expected behavior       | Requirements |
| ------- | ---------------------------- | ----------------------- | ------------ |
| SUBH-T1 | `KJV-s.subheadings.SQLite3`  | Identify as subheadings | SUBH-001     |
| SUBH-T2 | Book 480, chapter 3, verse 5 | Return the subheadings  | SUBH-003     |
| SUBH-T3 | Text with `<x>480 3:5</x>`   | Parse the target        | SUBH-004     |
