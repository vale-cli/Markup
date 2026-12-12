# RstLint

Markup rules for reStructuredText: the checks [`doc8`](https://github.com/PyCQA/doc8) makes, the mistakes docutils stops on or warns about, and the conventions Sphinx projects keep.

```ini
[*.rst]
BasedOnStyles = RstLint
```

## Rules

| Rule | What it asks for | From | Level | Default |
| ---- | ---------------- | ---- | ----- | ------- |
| `GridTable` | Every line of a grid table as wide as its border | docutils | error | on |
| `TableMargin` | No text between two columns of a simple table | docutils | error | on |
| `DuplicateAnchor` | No target named twice | docutils | error | on |
| `TitleUnderline` | An underline as long as its title, and an overline that matches it | docutils | error | on |
| `DirectiveSpacing` | A blank line before a directive, between a code directive and its code, and after a directive's body | docutils | warning | on |
| `UndefinedReference` | A target for every `name_` the page links to | docutils | warning | on |
| `NoDuplicateHeading` | No two sections with one title under the same parent | docutils | warning | on |
| `DefaultRole` | Double backticks around code, not single | docutils | warning | on |
| `ForeignMarkup` | No Markdown heading, code fence or `[text](address)` link | | warning | on |
| `CodeLanguage` | A language on every `code-block` | Sphinx | warning | on |
| `NoAltText` | `:alt:` on every image | docutils | warning | on |
| `NoEmptyLinks` | A link that goes somewhere | | warning | on |
| `NoTrailingSpaces` | No space at the end of a line | `doc8` D002 | warning | on |
| `NoHardTabs` | No tab outside a literal block | `doc8` D003 | warning | on |
| `SingleTrailingNewline` | A newline at the end of the file | `doc8` D005 | warning | on |
| `LineLength` | No line past 79 characters that could have been broken | `doc8` D001 | suggestion | off |
| `AdornmentStyle` | One underline character for each section level | Sphinx | suggestion | off |
| `UnusedTarget` | No target that nothing on the page links to | | suggestion | off |
| `NoMultipleBlanks` | One blank line, not several | | warning | off |

`doc8`'s other two checks have no rule. D000 is a page docutils can't parse, which is the parser's to report. D004 is a carriage return, and Vale reads a file's lines without them.

Three of the [core rules](../README.md#the-core) have no place here. A section level can't be skipped: a level is whatever adornment comes next, so there is no `HeadingIncrement`. Two sections at the top level are two sections, so there is no `SingleTitle`. And a block ends where its indentation does, so there is no `UnclosedBlock`.

A target given twice with the same address is passed over by `DuplicateAnchor`, as docutils passes over it.

## Options

A rule is switched on or off, given a level, or set, as any Vale rule is:

```ini
RstLint.LineLength = YES
RstLint.LineLength[max] = 100
RstLint.TitleUnderline[exact] = true
RstLint.AdornmentStyle = YES
RstLint.AdornmentStyle[styles] = #, *, =, -, ^, "
```

`TitleUnderline[exact]` reports an underline longer than its title as well as a shorter one. `AdornmentStyle[styles]` is the character for each level, from the page's title down.

## Fixes

`TitleUnderline`, `AdornmentStyle`, `NoTrailingSpaces`, `NoMultipleBlanks`, and `SingleTrailingNewline` carry a fix.

## How it is held

`GridTable`, `TableMargin` and `DirectiveSpacing`'s firing cases are ones docutils stops on or warns about, and the style's new rules report nothing on docutils' own documentation.
