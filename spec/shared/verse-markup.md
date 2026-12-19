# Verse markup

Source: YAML key `bible_module.verses.embedded_tags`.

## 1. Scope

Bible `verses.text` MAY contain the tags in this document.

This dialect is not the HTML content dialect.

## 2. Tags

| Tag            | Meaning                                                       |
| -------------- | ------------------------------------------------------------- |
| `<S>…</S>`     | One Strong's number, 1 to 4 digits, with no `H` or `G` prefix |
| `<m> …</m>`    | Morphology for the preceding Strong's number                  |
| `<i>…</i>`     | Inserted words that are not in the manuscript                 |
| `<J> … </J>`   | Words of Jesus                                                |
| `<n> … </n>`   | A note added to the Bible text                                |
| `<e> … </e>`   | Emphasized text                                               |
| `<t> … </t>`   | Indented text that starts on a new line                       |
| `<br/>`        | Line break                                                    |
| `<pb/>`        | Paragraph break                                               |
| `<f> ... </f>` | Footnote marker                                               |
| `<h> … </h>`   | Subheading inside a verse                                     |

The Strong's language comes from the book.

Old Testament books use Hebrew Strong's numbers.

New Testament books use Greek Strong's numbers.

A Bible module MAY set `strong_numbers_prefix` to `G` or `H`.

The Septuagint uses `G` for Old Testament Strong's numbers.

## 3. Paragraph rules

If a module contains `<pb/>` tags, a verse starts on a new line only in these cases:

- The verse is the first verse of a book.
- The verse is the first verse of a chapter.
- The previous text contains `<pb/>`.

## 4. Footnotes

The text inside `<f>` is the footnote marker.

A footnote commentaries module uses the same marker.

See [../modules/commentaries.md](../modules/commentaries.md).

## 5. Parsing rules

A reader MUST parse each tag in this document.

A reader MUST keep the verse text and the markup.

A reader MUST treat an unknown tag as a format error or as preserved markup.

The library requirement for unknown tags is in [../requirements.md](../requirements.md).

## 6. Serialization rules

A writer MUST write the tags in this document.

A writer MUST keep Strong's numbers without an `H` or `G` prefix.

## 7. Related documents

- [../modules/bible.md](../modules/bible.md)
- [book-numbers.md](book-numbers.md)
