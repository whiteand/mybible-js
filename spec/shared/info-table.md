# INFO table

Source: YAML key `info_table`.

## 1. Structure

Each MyBible SQLite module contains this table:

```sql
CREATE TABLE info (name TEXT, value TEXT)
```

The table stores configuration parameters as name-value pairs.

The module abbreviation comes from the file name.

The `INFO` table does not repeat the module abbreviation.

## 2. Common parameters

### origin

This parameter gives the module origin.

The value SHOULD include the creator, the text source, and permission data.

### history_of_changes

This parameter gives the change history.

The latest change comes first.

Each change SHOULD include the date, the author, and the reason.

### language

This parameter gives the module language.

The value SHOULD be a two-letter Java locale code.

If the language has only a three-letter ISO 639-2 code, use that code.

If the language has only an ISO 639-3 code, use the English language name.

In that ISO 639-3 case, set the `region` parameter.

If the language has several writing systems, add the system name.

Examples: `zh Simplified`, `uz Cyrillic`.

### description

This parameter gives the module title for a module list.

The value is plain text.

### detailed_info

This parameter gives detailed module information.

The value MAY contain HTML tags.

### region

This parameter gives the region name in English.

Use this parameter with the ISO 639-3 language rule.

### russian_numbering

This parameter shows Russian numbering for Psalms, Song of Solomon, and Job.

Allowed values are `true` and `false`.

The default value is `false`.

### hyperlink_languages

This parameter lists extra dictionary-link languages.

The separator is `/`.

The parameter applies to Bible, dictionary, commentary, and devotion modules.

Example: `el/iw/en`.

### html_style

This parameter supplies CSS for HTML content.

The parameter applies to dictionary, commentary, and devotion modules.

MyBible adds the `<style>` tags.

MyBible also generates these classes:

- `footnote_header`
- `break_between_articles`
- `commentary_header`
- `commentary_popup_header`

The style MAY use these theme keywords:

- `%COLOR_TEXT%`
- `%COLOR_RED%`
- `%COLOR_GREEN%`
- `%COLOR_BLUE%`
- `%COLOR_PURPLE%`
- `%COLOR_GREY%`

## 3. Parsing rules

A reader MUST read each `name` and `value` pair.

A reader MUST treat unknown parameter names as extra metadata.

A reader MUST NOT fail only because an unknown parameter is present.

A writer MUST preserve unknown parameter names.

Boolean parameters use the strings `true` and `false`.

## 4. Related documents

- [../format-overview.md](../format-overview.md)
- Module specifications in [../modules/](../modules/)
