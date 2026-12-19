# HTML content

Source: YAML key `html_content`.

## 1. Scope

HTML content applies to dictionary, commentary, and devotion modules.

Bible introductions also use HTML.

Bible verse text uses verse markup. See [verse-markup.md](verse-markup.md).

## 2. Document tags

HTML content MUST NOT include `<html>` tags.

HTML content MUST NOT include `<body>` tags.

## 3. Fonts

HTML content MAY name a font file.

The font file is in the MyBible `user/fonts` directory.

A bundle MAY supply that font file.

## 4. Highlight colors

HTML content MAY use `<font color>` with an index from 0 to 5.

The same colors MAY use these keywords:

| Index | Keyword          |
| ----- | ---------------- |
| 0     | `%COLOR_TEXT%`   |
| 1     | `%COLOR_RED%`    |
| 2     | `%COLOR_GREEN%`  |
| 3     | `%COLOR_BLUE%`   |
| 4     | `%COLOR_PURPLE%` |
| 5     | `%COLOR_GREY%`   |

## 5. Hyperlinks

HTML content MAY use these targets:

```text
B:<book number> <chapter number>:<verse number>[-[<end chapter number>:]<end verse number>]
B:<book number> <chapter number>:<verse number #1>,<verse number #2>[<more comma-separated verse numbers>]
B:<book number> <chapter number>
B:<book number> <chapter number start>-<chapter number end>
S:<topic>
C:@<book number> <chapter number>:<verse number>
http://...
https://...
```

A Strong's lexicon topic MUST start with `G` or `H`.

## 6. Fragment includes

HTML content MAY include a fragment with this comment:

```text
<!-- INCLUDE(<fragment ID>) FROM(<module>) TEXTUAL(true|false) -->
```

`FROM` is optional. If `FROM` is absent, use the current module.

`TEXTUAL` is optional. If `TEXTUAL` is absent, the fragment is not user text.

A reader MUST replace each include comment before it interprets the article.

A reader MUST prevent recursive include loops.

The fragment ID is case-sensitive.

The fragment ID MUST NOT have leading or trailing spaces.

## 7. Parsing rules

A reader MUST keep the HTML content.

A reader MUST parse the hyperlink targets in this document.

A reader MUST resolve `INCLUDE` comments when the fragment table is present.

## 8. Serialization rules

A writer MUST store HTML content without `<html>` and `<body>` tags.

A writer SHOULD keep unknown HTML that the format does not forbid.

## 9. Related documents

- [info-table.md](info-table.md)
- [../modules/dictionary.md](../modules/dictionary.md)
- [../modules/commentaries.md](../modules/commentaries.md)
- [../modules/devotions.md](../modules/devotions.md)
