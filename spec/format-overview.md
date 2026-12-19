# MyBible format overview

Source: YAML keys `document`, `general`, `info_table`, `content_fragments`, `html_content`.

## 1. Overview

MyBible modules are SQLite databases.

Each module contains tables and indexes.

A bundle is a ZIP file. A bundle is not a SQLite database.

The module abbreviation comes from the file name.

The `INFO` table does not store the module abbreviation.

## 2. File names

A SQLite module file name has this form:

```text
<module abbreviation><.module type suffix>.SQLite3
```

A module abbreviation MAY contain national characters.

The file suffix identifies the module type.

| Module type      | Suffix             | Example                       |
| ---------------- | ------------------ | ----------------------------- |
| Bible            | none               | `KJV+.SQLite3`                |
| Dictionary       | `.dictionary`      | `Strong.dictionary.SQLite3`   |
| Subheadings      | `.subheadings`     | `KJV-s.subheadings.SQLite3`   |
| Cross references | `.crossreferences` | `OBX.crossreferences.SQLite3` |
| Commentaries     | `.commentaries`    | `RCAS.commentaries.SQLite3`   |
| Reading plan     | `.plan`            | `AGV-p.plan.SQLite3`          |
| Devotions        | `.devotions`       | `DCF-d.devotions.SQLite3`     |
| Bundle           | `.bundle`          | `Aramaic.bundle.zip`          |

## 3. Module types

This format revision defines eight module types.

- Bible modules store verse text.
- Dictionary modules store topics and articles.
- Subheadings modules store verse subheadings.
- Cross references modules store verse links.
- Commentaries modules store commentary articles and footnotes.
- Reading plan modules store daily verse ranges.
- Devotions modules store daily articles.
- Bundles store related modules and related files.

## 4. SQLite conventions

Each SQLite module MUST contain an `info` table.

```sql
CREATE TABLE info (name TEXT, value TEXT)
```

Table names and column names use `snake_case` in SQL.

The format document also writes some table names in uppercase.

A reader MUST treat those names as the same tables.

Optional tables MAY be absent.

A reader MUST NOT fail only because an optional table is absent.

## 5. Common metadata

Each module uses the common `INFO` parameters.

See [shared/info-table.md](shared/info-table.md).

Some parameters apply only to some module types.

Each module specification lists the extra parameters for that type.

## 6. Shared structures

These structures apply to more than one module type:

- Common `INFO` parameters
- Optional `CONTENT_FRAGMENTS` table
- HTML content dialect
- Canonical book numbers
- Dictionary lookup data

Bible verse text uses a different markup dialect.

See [shared/verse-markup.md](shared/verse-markup.md).

## 7. CONTENT_FRAGMENTS

A module with HTML content MAY contain this table:

```sql
CREATE TABLE content_fragments (id TEXT, fragment TEXT)
CREATE UNIQUE INDEX content_fragments_index ON content_fragments (id)
```

The `id` value MUST NOT contain parentheses.

HTML content can insert a fragment with an `INCLUDE` comment.

See [shared/html-content.md](shared/html-content.md).

## 8. Relationships between module types

A commentaries module with the same abbreviation as a Bible module can supply footnotes.

A subheadings module can supply subheadings for Bible modules in the same language.

A dictionary module can explain words and Strong's numbers from a Bible module.

A cross references module adds verse links for a Bible place.

A reading plan module points to book, chapter, and verse numbers.

A bundle can contain several related modules and related files.

## 9. ZIP and bundle files

MyBible stores download files as ZIP archives.

The format document says that ZIP details are mainly for the MyBible team.

Before MyBible 4.8.0, ZIP names used this form:

```text
<module abbreviation><.module type suffix>.zip
```

Files inside that ZIP used these names:

- `.SQLite3` for the main module
- `<.module type suffix>.SQLite3` for an extra module

From MyBible 4.8.0, a bundle ZIP can contain a data-directory tree.

A bundle can contain modules, fonts, themes, bookmarks, and notes.

File names inside a ZIP MUST use UTF-8.

## 10. Format variations

The format document records history from 2015-09-15 to 2021-07-31.

A reader MUST accept modules that follow this revision.

A reader SHOULD accept older modules when the history describes a compatible change.

See [ambiguities.md](ambiguities.md) for source mismatches.

## 11. Related documents

- [shared/info-table.md](shared/info-table.md)
- [shared/html-content.md](shared/html-content.md)
- [shared/verse-markup.md](shared/verse-markup.md)
- [shared/book-numbers.md](shared/book-numbers.md)
- [shared/dictionary-lookup.md](shared/dictionary-lookup.md)
