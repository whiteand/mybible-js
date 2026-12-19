# Devotions module

Source: YAML key `devotions_module`.

## 1. Overview

A devotions module stores one article for each day of a series.

## 2. Identification

A devotions file name uses the `.devotions` suffix.

Example: `DCF-d.devotions.SQLite3`.

The module MUST contain `info` and `devotions`.

The format defines no extra devotion `INFO` parameters.

## 3. File structure

```sql
CREATE TABLE devotions (day NUMERIC, devotion TEXT)
CREATE UNIQUE INDEX devotions_index ON devotions (day ASC)
```

The CREATE statement names `devotion`. The field list names `text`.

See [../ambiguities.md](../ambiguities.md).

## 4. Data model

- `day` starts at 1.
- `devotion` is HTML content.

## 5. Parsing rules

Read the column `devotion`.

Parse the article as HTML content.

## 6. Serialization rules

A writer MUST create `info` and `devotions`.

A writer MUST write the column `devotion`.

A writer MUST preserve unknown tables and unknown `info` keys.

## 7. Validation rules

- Required tables exist.
- Day values are unique.
- Day values start at 1.

## 8. API requirements

The library MUST provide these operations:

- Identify a devotions module
- Read metadata
- Retrieve the article for a day
- Create or change a devotions module
- Validate a devotions module

## 9. Edge cases

- A series MAY omit a day number. The format does not require a contiguous series.
- HTML content rules apply to each article.

## 10. Test cases

| ID      | Input                     | Expected behavior     | Requirements |
| ------- | ------------------------- | --------------------- | ------------ |
| DEVO-T1 | `DCF-d.devotions.SQLite3` | Identify as devotions | DEVO-001     |
| DEVO-T2 | Day 1                     | Return the article    | DEVO-003     |
