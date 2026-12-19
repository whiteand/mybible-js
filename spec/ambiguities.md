# Format ambiguities

This document lists source mismatches and open questions.

The source is MyBible Modules Format, revision 2021-07-31.

The specification keeps the source wording.

The specification does not silently correct the source.

## 1. Recorded mismatches

### AMB-001 LOOKUP_TOPICS create statement

The `LOOKUP_TOPICS` section CREATE statement names `lookup_words`.

The same statement names the column `topic_has`.

The field list names `topic_hash`.

A reader MUST accept the later lookup-table definition in `lookup_tables_and_views`.

A writer SHOULD use `lookup_topics` and `topic_hash`.

### AMB-002 LOOKUP_WORDS create statement

The module `LOOKUP_WORDS` CREATE statement lists these columns:

- `variation`
- `standard_form`
- `book_number`
- `chapter_number`
- `verse_number`

The field list names these columns:

- `word_nf1`
- `word_nf2`
- `topic_hash3`
- `topic_hash2`
- `topic_hash1`
- `book_number`
- `chapter_number`
- `verse_number`

The generated lookup table uses the field-list names, with `topic_hash1` and `topic_hash2`.

### AMB-003 lookup_topics.topic_nf2

The generated `lookup_topics` field list includes `topic_nf2`.

The CREATE TABLE statement does not include `topic_nf2`.

The `topics_by_topic` view selects `topic_nf2`.

A writer SHOULD include `topic_nf2` if the writer creates that view.

### AMB-004 subheadings chapter column

The CREATE TABLE statement names the column `chapter`.

The field list names `chapter_number`.

A reader MUST read the column `chapter`.

### AMB-005 devotions text column

The CREATE TABLE statement names the column `devotion`.

The field list names `text`.

A reader MUST read the column `devotion`.

### AMB-006 dictionary info introduction

The dictionary section heading is Dictionary Module.

The introduction calls the parameters commentary parameters.

The parameters in that section apply to dictionary modules.

### AMB-007 morphology_indications SQL

The Bible `morphology_indications` CREATE statement contains `language as TEXT`.

A reader MUST treat the column name as `language`.

### AMB-008 COLOR_FOOTNOTE_MARKER

The history entry for 2017-07-23 mentions `COLOR_FOOTNOTE_MARKER`.

The commentaries section does not define that color.

### AMB-009 introduction hyperlinks

Bible introductions name `B:` links and `http://` links.

HTML content also names `https://`, `S:`, and `C:@` links.

A reader SHOULD accept the HTML content link set in introductions.

### AMB-010 ZIP audience note

The ZIP section says that ZIP details are mainly for the MyBible team.

This specification still defines bundle identification and bundle contents.

### AMB-011 LOOKUP_WORDS hash name

The module `LOOKUP_WORDS` field list includes `topic_hash3`.

The generated lookup table does not define `topic_hash3`.

### AMB-012 lookup generation SQL

The lookup copy SQL contains a double comma: `topic_hash2,,`.

A reader of this specification MUST treat that comma as a source typo.

## 2. Current library differences

These items are library status. They are not format rules.

- The current path helper rejects only `.commentaries` and `.dictionary`.
- The current reader loads `info`, `books`, and `verses` only.
- The current info schema is a closed subset.
- The current book list comes from `ESV.SQLite3`.
- The current verse parser accepts `SMALL`.
- The format verse-tag list does not include `SMALL`.

## 3. Open questions

- MUST a reader accept `SMALL` in verse text?
- MUST a writer emit `topic_nf2` in `lookup_topics`?
- MUST a library implement the generated lookup database?
- MUST a library open bundle ZIP files?

See [decisions/0004-lookup-index-scope.md](decisions/0004-lookup-index-scope.md) for the lookup decision.
