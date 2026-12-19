# MyBible format specification

## 1. Purpose

This specification defines complete support for MyBible modules.

The specification describes the format, the library requirements, the architecture, the tests, and the roadmap.

The specification follows the format. The specification does not follow the current Bible-only reader.

## 2. Source documents

The source format document is **MyBible Modules Format**, revision **2021-07-31**.

The working transcription is `sources/mybible-modules-format.yaml`.

The `sources/` directory is local. This specification is self-contained.

Each requirement cites a YAML key as a source locator.

## 3. Document map

| Document                                                   | Role                                       |
| ---------------------------------------------------------- | ------------------------------------------ |
| [README.md](README.md)                                     | Documentation strategy                     |
| [index.md](index.md)                                       | Entry point, STE rules, glossary           |
| [format-overview.md](format-overview.md)                   | Format as a whole                          |
| [requirements.md](requirements.md)                         | Functional and non-functional requirements |
| [capabilities.md](capabilities.md)                         | Capability matrix and status               |
| [ambiguities.md](ambiguities.md)                           | Source mismatches and open questions       |
| [architecture.md](architecture.md)                         | Target library architecture                |
| [testing.md](testing.md)                                   | Test strategy                              |
| [roadmap.md](roadmap.md)                                   | Implementation sequence                    |
| [shared/info-table.md](shared/info-table.md)               | Common `INFO` table                        |
| [shared/html-content.md](shared/html-content.md)           | HTML content dialect                       |
| [shared/verse-markup.md](shared/verse-markup.md)           | Bible verse markup                         |
| [shared/book-numbers.md](shared/book-numbers.md)           | Canonical book numbers                     |
| [shared/dictionary-lookup.md](shared/dictionary-lookup.md) | Dictionary lookup                          |
| [modules/bible.md](modules/bible.md)                       | Bible module                               |
| [modules/dictionary.md](modules/dictionary.md)             | Dictionary module                          |
| [modules/subheadings.md](modules/subheadings.md)           | Subheadings module                         |
| [modules/cross-references.md](modules/cross-references.md) | Cross references module                    |
| [modules/commentaries.md](modules/commentaries.md)         | Commentaries module                        |
| [modules/reading-plan.md](modules/reading-plan.md)         | Reading plan module                        |
| [modules/devotions.md](modules/devotions.md)               | Devotions module                           |
| [modules/bundle.md](modules/bundle.md)                     | Bundle module                              |
| [decisions/](decisions/)                                   | Architecture decision records              |

## 4. Writing rules

This specification uses ASD-STE100 Simplified Technical English.

- Use one meaning for each glossary word.
- Use format technical names as written.
- Use the active voice. Use the passive voice only when the agent is unknown.
- Write a descriptive sentence with a maximum of 25 words.
- Write one topic in each descriptive sentence.
- Write a procedural sentence with a maximum of 20 words.
- Write one instruction in each procedural sentence.
- Do not use contractions.
- Do not omit articles, subjects, or verbs.
- Keep SQL, examples, and quoted source text unchanged.

Requirement statements use RFC 2119 and RFC 8174 keywords in uppercase.

Write each requirement as one STE sentence.

## 5. Requirement keywords

| Keyword    | Meaning                                          |
| ---------- | ------------------------------------------------ |
| MUST       | Absolute requirement                             |
| MUST NOT   | Absolute prohibition                             |
| SHOULD     | Recommended behavior, with a justified exception |
| SHOULD NOT | Discouraged behavior, with a justified exception |
| MAY        | Optional function                                |

## 6. Glossary

| Term                    | Meaning                                                                |
| ----------------------- | ---------------------------------------------------------------------- |
| module                  | One MyBible data file, or one bundle file                              |
| module abbreviation     | The module name from the file name                                     |
| Bible module            | A module with verse text and no type suffix                            |
| dictionary module       | A module with the `.dictionary` suffix                                 |
| commentaries module     | A module with the `.commentaries` suffix                               |
| subheadings module      | A module with the `.subheadings` suffix                                |
| cross references module | A module with the `.crossreferences` suffix                            |
| reading plan module     | A module with the `.plan` suffix                                       |
| devotions module        | A module with the `.devotions` suffix                                  |
| bundle                  | A ZIP file with the `.bundle` suffix                                   |
| INFO table              | The `info` name-value table in each SQLite module                      |
| HTML content            | The HTML dialect for dictionary, commentary, and devotion text         |
| verse markup            | The short-tag dialect in Bible `verses.text`                           |
| book number             | A fixed MyBible Bible-book identifier                                  |
| Strong's number         | A Hebrew or Greek lexicon key with prefix `H` or `G`                   |
| lookup database         | The generated dictionary index that MyBible keeps for all dictionaries |
| reader                  | A library function that opens a module and returns data                |
| writer                  | A library function that creates or changes a module                    |
| complete read support   | Identify, read, validate, and test one module type                     |
| complete write support  | Create, change, validate, and test one module type                     |

## 7. Current status

The current library reads Bible modules.

See [capabilities.md](capabilities.md) for the status of each capability.

See [roadmap.md](roadmap.md) for the implementation sequence.

## 8. Out of scope for this format revision

This revision does not define Book, Map, or Audio Bible modules.

Those names appear only as examples in the strategy document.
