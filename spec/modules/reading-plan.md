# Reading plan module

Source: YAML key `reading_plan_module`.

## 1. Overview

A reading plan module stores daily verse ranges.

The plan content is language-neutral.

The module still stores descriptions in several languages.

## 2. Identification

A reading plan file name uses the `.plan` suffix.

Example: `AGV-p.plan.SQLite3`.

The module MUST contain `info` and `reading_plan`.

## 3. File structure

### info

- `description_<language>` — description in a two-letter language

If a language description is absent, use `description`.

### reading_plan

The source description writes `readin plan items`.

```sql
CREATE TABLE reading_plan (day NUMERIC, evening NUMERIC, item NUMERIC,
book_number NUMERIC, start_chapter NUMERIC, start_verse NUMERIC, end_chapter
NUMERIC, end_verse NUMERIC)
CREATE INDEX reading_plan_index on reading_plan (day, evening, item)
```

## 4. Data model

- `day` starts at 1.
- The maximum `day` value is the plan length.
- `evening` is usually 0. Some plans use 1 for an evening portion.
- `item` sorts portions in one day and evening value.
- Empty `start_verse` means the first verse.
- Empty `end_verse` means the last verse of `end_chapter`.
- `end_chapter` MUST NOT be empty.

## 5. Parsing rules

Return items for a day in `evening` and `item` order.

Resolve empty start and end verses when a Bible module is available.

## 6. Serialization rules

A writer MUST create `info` and `reading_plan`.

A writer MUST write `end_chapter`.

A writer MUST preserve unknown tables and unknown `info` keys.

## 7. Validation rules

- Required tables exist.
- Day numbers start at 1 and have no unexplained gaps.
- Book numbers follow the books reference.

## 8. API requirements

The library MUST provide these operations:

- Identify a reading plan module
- Read metadata
- Retrieve items for a day
- Report the plan length
- Create or change a reading plan module
- Validate a reading plan module

## 9. Edge cases

- One day MAY have morning and evening items.
- One item MAY cover more than one chapter.

## 10. Test cases

| ID      | Input                | Expected behavior             | Requirements |
| ------- | -------------------- | ----------------------------- | ------------ |
| PLAN-T1 | `AGV-p.plan.SQLite3` | Identify as reading plan      | PLAN-001     |
| PLAN-T2 | Day 1                | Return the day items in order | PLAN-003     |
