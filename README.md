![fallow health](.github/badges/health.svg)
![coverage](.github/badges/coverage.svg)

# @whiteand/mybible

Read [MyBible](https://mybible.zone) `.SQLite3` modules: books, verses, module info, and the HTML used in verse text.

Entry points:

- `@whiteand/mybible` — lookups, types, and path helpers
- `@whiteand/mybible/html` — verse HTML helpers
- `@whiteand/mybible/node` — opens module files (needs Node and [`better-sqlite3`](https://github.com/WiseLibs/better-sqlite3))

## Install

```bash
npm install @whiteand/mybible better-sqlite3
```

## Usage

```ts
import { getVerse } from "@whiteand/mybible";
import { htmlToPlain } from "@whiteand/mybible/html";
import { readBibleModule } from "@whiteand/mybible/node";

const module = readBibleModule("./UBIO.SQLite3");

const verse = getVerse(module, 10, 1, 1); // Genesis 1:1
if (verse?.text) {
  console.log(htmlToPlain(verse.text));
}
```

`readBibleModule` opens the file read-only and returns `{ id, info, books, verses, introductions, stories, morphologyIndications, morphologyTopics }`. The path must end in `.SQLite3` and must not use another module type suffix. The reader prefers `books_all` when that table is present.

Book numbers follow the MyBible scheme (Matthew is `470`). `strongLanguageForBook` returns `"H"` for the Old Testament and `"G"` for the New Testament, unless the module sets `strong_numbers_prefix`.

## Verse HTML

Verse `text` is a small HTML subset (emphasis, footnotes, Strong's numbers, and similar). Import helpers from `@whiteand/mybible/html`:

| Function                        | Result                        |
| ------------------------------- | ----------------------------- |
| `htmlToPlain`                   | Plain text                    |
| `htmlToStrongIds`               | Strong's numbers in the verse |
| `htmlToFootnoteMarkers`         | Footnote markers in the verse |
| `htmlToStream` / `streamToHtml` | Token stream and the reverse  |

## Lookup

- `getBookByNumber`, `getBookByLongName`, `getBookBy`
- `getChapters`
- `getVerse`, `getVerseBy`
- `getIntroduction`, `getStories`
- `getMorphologyMeaning`, `getMorphologyTopic`

Lookups return `null` when nothing matches.
