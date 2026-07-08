---
title: "Surveyor — this site"
date: 2026-07-01
updated: 2026-07-07
status: active
tags: [web, jekyll, typography]
summary: "A dark, serif field notebook built on Jekyll — the thing you're reading now."
repo: "https://github.com/CecilOFranklin/CecilOFranklin.github.io"
---

Surveyor is the site you're currently reading. It's a from-scratch Jekyll build with one goal: a
calm place to keep a public field notebook that looks composed with three entries and still works
with three hundred.

## Design

The whole thing is one idea — *a lamplit index*. Every listing is set like the table of contents
of a well-made book: warm serif type on a near-black ground, a single hairline rule as the only
structural device, and one amber accent used only for links and current state. No cards, no boxes,
no dashboard.

## Stack

- **Jekyll** with kramdown + Rouge, deployed on GitHub Pages.
- A single writing stream (`_posts`) tagged by `kind` — essay, note, TIL, or link — plus separate
  collections for projects and reading.
- Client-side tag filtering that syncs to a `?tag=` query param, so filtered views are shareable.
- KaTeX for math, loaded only on entries that ask for it.

It's deliberately low-maintenance: no build step beyond Jekyll, no JavaScript framework, nothing
that will rot if I ignore it for a year.
