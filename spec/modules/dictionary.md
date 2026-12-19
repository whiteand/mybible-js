# Dictionary module

Source: YAML key `dictionary_module`.

## 1. Overview

A dictionary module stores topics and HTML articles.

A Strong's lexicon is one dictionary type.

## 2. Identification

A dictionary file name uses the `.dictionary` suffix.

Example: `Strong.dictionary.SQLite3`.

The module MUST contain `info` and `dictionary`.

## 3. File structure

### info

See [../ambiguities.md](../ambiguities.md) for the commentary wording in the source.

Dictionary parameters:

- `language` — language of Bible modules that can use this dictionary
- `articles_language` — language of the articles; default is `language`
- `is_strong` — legacy flag; default `true`
- `is_word_forms` — legacy flag
- `type` — `explanatory`, `translator`, `concordance`, `lexicon`, or `strong lexicon`
- `standard_form_matching_type` — `exact`, `normalized form 1`, or `normalized form 2`
- `morphology_topic_reference`
- `cognate_strong_numbers_info`
- `synonymous_strong_numbers_info`
- `informative_references_to_verses`
- `default_topic`

If `type` is present, ignore `is_strong` and `is_word_forms`.

### dictionary

```sql
CREATE TABLE dictionary (topic TEXT, definition TEXT NOT NULL, short_definition
TEXT, lexeme TEXT, transliteration TEXT, pronunciation TEXT)
CREATE UNIQUE INDEX dictionary_topic ON dictionary(topic ASC)
```

A Strong's topic uses the prefix `H` or `G`.

A Strong's lexicon topic MUST start with `H`, `G`, or U+2042.

### Other tables

- `lookup_topics` — optional pre-index for `DICTIONARY`
- `morphology_indications`
- `morphology_topics`
- `cognate_strong_numbers`
- `synonymous_strong_numbers`
- `words` — optional word-form table, with two CREATE variants
- `lookup_words` — optional pre-index for `WORDS`
- `words_processing`
- `lookup_references`
- `content_fragments`

See [../ambiguities.md](../ambiguities.md) for lookup CREATE mismatches.

## 4. Data model

- A topic has an article in HTML content.
- A Strong's topic MAY have a short definition, lexeme, transliteration, and pronunciation.
- A word form MAY map to a standard form, with optional Bible place fields.
- Cognate and synonym groups use a `group_id` with no other meaning.

## 5. Parsing rules

Read `type` first when that parameter is present.

Parse `definition` as HTML content.

If the dictionary abbreviation equals the language code, `WORDS`, `WORDS_PROCESSING`, and `MORPHOLOGY_INDICATIONS` apply to all dictionaries in that language.

Use [../shared/dictionary-lookup.md](../shared/dictionary-lookup.md) for lookup.

## 6. Serialization rules

A writer MUST create `info` and `dictionary`.

A writer MUST write unique `topic` values.

A writer SHOULD write lookup tables when the writer can compute them.

A writer MUST preserve unknown tables and unknown `info` keys.

## 7. Validation rules

Structural validity:

- `dictionary.topic` values are unique.
- `definition` is not null.

Semantic validity:

- A strong lexicon topic starts with `H`, `G`, or U+2042.
- `morphology_topic_reference` has two `%s` placeholders when present.

Compatibility:

- File name uses `.dictionary.SQLite3`.

## 8. API requirements

The library MUST provide these operations:

- Identify a dictionary module
- Read metadata
- Retrieve a topic
- Search topics
- Read word forms and morphology when present
- Perform lookup
- Create or change a dictionary module
- Validate a dictionary module

## 9. Edge cases

- `WORDS.variation` MAY contain several forms separated by `|`.
- `WORDS` has no unique index.
- Lookup CREATE statements in the module section do not match later field lists.
- Greek, Hebrew, Russian, and Syriac Aramaic do not need `WORDS_PROCESSING`.

## 10. Test cases

| ID      | Input                       | Expected behavior      | Requirements |
| ------- | --------------------------- | ---------------------- | ------------ |
| DICT-T1 | `Strong.dictionary.SQLite3` | Identify as dictionary | DICT-001     |
| DICT-T2 | Topic `H7225`               | Return the article     | DICT-003     |
| DICT-T3 | Word with accents           | Compute NF1 and NF2    | DICT-008     |
| DICT-T4 | Missing `WORDS`             | Read succeeds          | CORE-008     |
