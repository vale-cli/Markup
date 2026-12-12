# Markup [![Build + Test](https://github.com/vale-cli/Markup/actions/workflows/main.yml/badge.svg)](https://github.com/vale-cli/Markup/actions/workflows/main.yml) ![Vale version](https://img.shields.io/badge/vale-%3E%3D%20v3.32.0-blue.svg) ![license](https://img.shields.io/github/license/mashape/apistatus.svg)

Markup rules for every format [Vale](https://github.com/vale-cli/vale) reads, as Vale styles: one style per format, each with the same [core](#the-core), plus the rules of the format's own linters and conventions.

These styles are for teams that already run Vale and want their markup rules in the same pass.

| Style | Format | Rules |
| ----- | ------ | ----- |
| `markdownlint` | Markdown: the rules of [`markdownlint`](https://github.com/DavidAnson/markdownlint) 0.42.2 ([LICENSE](https://github.com/DavidAnson/markdownlint/blob/main/LICENSE)) | [docs/markdownlint.md](docs/markdownlint.md) |
| `rumdl` | Markdown: the rules [`rumdl`](https://github.com/rvben/rumdl) 0.3.8 ([LICENSE](https://github.com/rvben/rumdl/blob/main/LICENSE)) has beyond `markdownlint`'s | [docs/rumdl.md](docs/rumdl.md) |
| `mdx` | MDX: what it takes differently from Markdown | [docs/mdx.md](docs/mdx.md) |
| `AsciiDocLint` | AsciiDoc: the Asciidoctor recommended practices | [docs/asciidoc.md](docs/asciidoc.md) |
| `RstLint` | reStructuredText: `doc8`, docutils, and Sphinx conventions | [docs/rst.md](docs/rst.md) |
| `OrgLint` | Org: unclosed blocks, links to nothing on the page, and Markdown written in Org | |
| `LaTeXLint` | LaTeX: unmatched environments, references to no label, and Markdown written in LaTeX | |

## Getting Started

Add the package to your configuration file and run `vale sync`, then name the styles for each format you lint:

```ini
StylesPath = styles
MinAlertLevel = suggestion

Packages = Markup

[*.md]
BasedOnStyles = markdownlint, rumdl

[*.mdx]
BasedOnStyles = markdownlint, rumdl, mdx

[*.{adoc,asciidoc}]
BasedOnStyles = AsciiDocLint

[*.rst]
BasedOnStyles = RstLint

[*.org]
BasedOnStyles = OrgLint

[*.tex]
BasedOnStyles = LaTeXLint
```

The package switches off the rules that are a convention a project chooses, such as `LineLength`, and the Markdown rules that don't hold in MDX.

## The core

Each style written for its format, the ones named `…Lint`, has these rules under its own name: `AsciiDocLint.NoTrailingSpaces`, `RstLint.NoTrailingSpaces`, and so on. A style leaves one out only where the format makes it meaningless, and says why. The Markdown styles keep their tools' rules instead.

| Rule | What it asks for | Level |
| ---- | ---------------- | ----- |
| `CodeLanguage` | A language on every code block | warning |
| `DuplicateAnchor` | No anchor written twice | error |
| `HeadingIncrement` | No skipped heading level | warning |
| `LineLength` | Lines within the limit (off until asked for) | suggestion |
| `NoAltText` | Alternative text on every image | warning |
| `NoDuplicateHeading` | No two sibling sections with the same title | warning |
| `NoEmptyLinks` | A destination on every link | warning |
| `NoHardTabs` | Spaces, not tabs | warning |
| `NoMultipleBlanks` | One blank line, not several | warning |
| `NoTrailingSpaces` | No trailing spaces | warning |
| `SingleTitle` | One title per page | warning |
| `SingleTrailingNewline` | A newline at the end of the file | warning |
| `UnclosedBlock` | Every block closed | error |
| `ForeignMarkup` | The format's own markup, not Markdown's | warning |

## Options

A rule is switched off, given a level, or set, as any Vale rule is:

```ini
markdownlint.NoInlineHtml = NO
markdownlint.LineLength = error
markdownlint.LineLength[max] = 100
markdownlint.UlStyle[prefer] = dash
```

[OPTIONS.md](OPTIONS.md) has the setting for each option `markdownlint` has.

## Fixes

A rule with a fix is applied with Vale's own command. It lints the page again after each pass, until nothing changes, and takes back a fix that leaves another rule something new to report:

```console
$ vale fix --apply docs
```

Each Markdown fix is held to the tool's own.

## Development

```console
$ cd script
$ npm install
$ cd ..
$ ./test.sh   # run each rule's cases, then compare them with markdownlint and rumdl
```

[docs/development.md](docs/development.md) has the rest.
