# Dictionary lookup

Source: YAML keys `dictionary_module.dictionary_lookup`, `dictionary_module.lookup_tables_and_views`, `dictionary_module.lookup_data_generation`.

## 1. Scope

This document describes dictionary lookup.

Module files can contain lookup tables.

MyBible also builds a lookup database for all downloaded dictionaries.

See [../decisions/0004-lookup-index-scope.md](../decisions/0004-lookup-index-scope.md).

## 2. Lookup modes

MyBible has two lookup modes: Strong and Dictionaries.

In Strong mode, MyBible first searches strong-lexicon dictionaries by Strong's number.

In Dictionaries mode, MyBible first searches dictionaries that are not strong lexicons.

## 3. Normalized forms

### NF1

1. Apply language pre-processing from `WORDS_PROCESSING`.
2. Convert the word to lowercase.
3. Keep diacritics as separate Unicode code points.
4. Apply language post-processing from `WORDS_PROCESSING`.

### NF2

1. Apply language pre-processing.
2. Convert the word to lowercase.
3. Remove all diacritic characters.
4. Apply language post-processing.

### NF0

1. Apply language pre-processing.
2. Keep diacritics as separate Unicode code points.
3. Apply language post-processing.

NF0 does not convert the word to lowercase.

Concordance dictionaries use NF0 in place of exact topic search.

## 4. WORDS_PROCESSING

Greek, Hebrew, Russian, and Syriac Aramaic use hardcoded processing.

Other languages MAY supply `WORDS_PROCESSING` rows.

The `type` value is `pre` or `post`.

A reader MUST ignore other `type` values.

## 5. Regular word lookup

Stage 1 uses NF1 and NF2.

Stage 2 uses NF2 only.

The language list contains:

- The Bible module `language` value
- The Bible module `hyperlink_languages` values
- `el` and `Original` if the word contains Greek letters
- `iw`, `he`, and `Original` if the word contains Hebrew letters

## 6. Strong's number lookup

A Strong's number lookup searches `topics_by_word1` and `topics_by_word2`.

The search value is the Strong's number in lowercase.

## 7. Topic cross-reference lookup

A dictionary topic link searches the `topics_by_topic` view.

The search uses the referenced topic with no change.

## 8. Lookup algorithm

The first tap of a word uses steps I.1 to I.6.

A repeated tap of the same word uses the Any Dictionary filter.

Each filter returns Found, Found Many, or Not Found.

The format document defines these filters:

- Current Strong's Lexicon
- Current Strong's Lexicon for Current Place
- NF0 in Current Dictionary
- Current Dictionary for Current Place
- Current Dictionary for Default Topic
- Current Dictionary
- Any Dictionary
- Any Dictionary for Current Place Plus Matching Topics in Concordance Dictionaries

## 9. Generated lookup tables

The lookup database contains these objects:

- `dictionaries`
- `lookup_words`
- `lookup_topics`
- `lookup_references`
- `topics_by_word1`
- `topics_by_word2`
- `topics_by_topic`

`matching_type` values:

| Parameter value     | matching_type |
| ------------------- | ------------- |
| `normalized form 1` | 1             |
| `normalized form 2` | 2             |
| `exact`             | 3             |

The default `matching_type` is 2.

## 10. Lookup data generation

1. Open the current lookup database.
2. Create a new lookup database.
3. Create the `DICTIONARIES` table.
4. Index changed dictionaries.
5. Copy unchanged dictionary rows.
6. Create indexes and views.
7. Replace the current lookup database.

See [../ambiguities.md](../ambiguities.md) for source SQL mismatches.

## 11. Related documents

- [../modules/dictionary.md](../modules/dictionary.md)
- [../requirements.md](../requirements.md)
