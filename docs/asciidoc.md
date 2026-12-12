# AsciiDocLint

Markup rules for AsciiDoc: the [Asciidoctor recommended practices](https://asciidoctor.org/docs/asciidoc-recommended-practices/), and the [core](../README.md#the-core) every format's style has. It's written from the practices, and it isn't a port of another linter.

```ini
[*.{adoc,asciidoc}]
BasedOnStyles = AsciiDocLint
```

## Rules

### Recommended practices

| Rule | What it asks for | Level | Default |
| ---- | ---------------- | ----- | ------- |
| `DelimiterMatch` | A block closed by the delimiter that opens it, at the same length | error | on |
| `SectionTitleStyle` | `== Title`, not `== Title ==` | warning | on |
| `NoSetextTitles` | No underlined titles | warning | on |
| `DelimiterLength` | A block delimiter of four characters, no more | warning | on |
| `ListMarkerDepth` | As many asterisks as the item is deep; a dash only in a list that holds no other | warning | on |
| `HeaderAttributes` | The document's attributes right under its title | warning | on |
| `SentencePerLine` | One sentence on each line, and no sentence wrapped over two | suggestion | off |
| `AttributePrefix` | `url-` or `uri-` on an attribute that holds a URL, `cnt-` on a counter | suggestion | off |
| `AuthorLine` | An author line under the document's title | suggestion | off |
| `UrlAttributes` | An attribute for a URL the page writes more than once | suggestion | off |

The practices also ask that two lists side by side be split with `//-`. A rule can't tell two lists that have fused from one list, so there is none.

### The core

| Rule | What it asks for | Level | Default |
| ---- | ---------------- | ----- | ------- |
| `DuplicateAnchor` | No ID given twice | error | on |
| `HeadingIncrement` | No skipped section level | warning | on |
| `SingleTitle` | One document title | warning | on |
| `NoDuplicateHeading` | No two sections with one title under the same parent | warning | on |
| `ForeignMarkup` | No Markdown `[text](address)` link | warning | on |
| `NoEmptyLinks` | A link that goes somewhere | warning | on |
| `NoAltText` | Alternative text on every image | warning | on |
| `CodeLanguage` | A language on every `[source]` block | warning | on |
| `NoTrailingSpaces` | No space at the end of a line | warning | on |
| `NoMultipleBlanks` | One blank line, not several | warning | on |
| `NoHardTabs` | No tab outside a listing | warning | on |
| `SingleTrailingNewline` | A newline at the end of the file | warning | on |
| `LineLength` | No line past 80 characters that could have been broken | suggestion | off |

`DelimiterMatch` is the format's `UnclosedBlock`. Asciidoctor reads Markdown's headings, fences and bold itself, so `ForeignMarkup` reports only a link.

## Options

A rule is switched on or off, or given a level, as any Vale rule is:

```ini
AsciiDocLint.AuthorLine = YES
AsciiDocLint.SentencePerLine = YES
AsciiDocLint.LineLength[max] = 100
```

## Fixes

`SectionTitleStyle`, `DelimiterLength`, `ListMarkerDepth`, `HeaderAttributes`, `NoTrailingSpaces`, `NoMultipleBlanks`, and `SingleTrailingNewline` carry a fix.
