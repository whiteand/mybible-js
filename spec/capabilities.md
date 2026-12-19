# Capability matrix

Status lives only in this document.

Read support and write support are separate.

## 1. Status values

- Not started
- In progress
- Implemented
- Tested
- Complete
- Blocked

A capability is Complete only after these four conditions:

1. The library implements the capability.
2. Tests cover the capability.
3. The result matches this specification.
4. The documentation lists known limitations.

## 2. Module matrix

| Module           | Identify    | Read        | Write       | Validate    |
| ---------------- | ----------- | ----------- | ----------- | ----------- |
| Bible            | Tested      | Tested      | Not started | Not started |
| Dictionary       | Not started | Not started | Not started | Not started |
| Subheadings      | Not started | Not started | Not started | Not started |
| Cross references | Not started | Not started | Not started | Not started |
| Commentaries     | Not started | Not started | Not started | Not started |
| Reading plan     | Not started | Not started | Not started | Not started |
| Devotions        | Not started | Not started | Not started | Not started |
| Bundle           | Not started | Not started | Not started | Not started |

## 3. Bible capabilities

| Bible capability        | Status      | Requirements         |
| ----------------------- | ----------- | -------------------- |
| Module identification   | Tested      | BIBLE-001, CORE-001  |
| Metadata extraction     | Tested      | BIBLE-002, INFO-001  |
| Book enumeration        | Tested      | BIBLE-003            |
| Chapter enumeration     | Tested      | BIBLE-003            |
| Verse retrieval         | Tested      | BIBLE-004, BIBLE-005 |
| Verse markup            | Tested      | BIBLE-011, VERSE-001 |
| Footnotes               | Tested      | BIBLE-012            |
| Introductions           | Tested      | BIBLE-008            |
| Stories                 | Tested      | BIBLE-009            |
| Morphology              | Tested      | BIBLE-010            |
| `books_all`             | Tested      | BIBLE-006            |
| Cross references        | Not started | XREF-003             |
| Formatting preservation | Tested      | VERSE-002            |
| Module creation         | Not started | BIBLE-013            |
| Validation              | Not started | BIBLE-014            |

## 4. Shared capabilities

| Capability             | Status      | Requirements           |
| ---------------------- | ----------- | ---------------------- |
| Common INFO read       | Tested      | CORE-006, INFO-001     |
| HTML content parse     | Not started | CORE-012, HTML-001     |
| Fragment include       | Not started | CORE-013, CORE-014     |
| Canonical book numbers | Tested      | CORE-015, CORE-016     |
| Dictionary lookup      | Not started | DICT-008, DICT-009     |
| Lookup database        | Not started | LOOKUP-001, LOOKUP-002 |

## 5. Current limitations

- The verse parser accepts `SMALL`, which the format verse-tag list does not name.
- Morphology lookup uses Bible-module rows only. It does not open a Strong lexicon module.
- Introduction HTML is stored as source text. HTML content parsing is a later phase.
- The library does not write or validate Bible modules.
