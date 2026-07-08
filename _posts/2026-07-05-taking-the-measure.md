---
title: "Taking the Measure of Things"
date: 2026-07-05
kind: essay
tags: [meta, method]
deck: "Why I keep a field notebook in public, and what I hope future-me finds in it."
math: true
---

Every survey begins the same way: you pick a point you can find again, drive a mark into the
ground, and write down where it is. Everything you measure afterward refers back to that mark.
Lose it, and the whole traverse is just a pile of numbers with nothing to hang them on.

This notebook is an attempt to drive a few marks. Not for anyone in particular — mostly for the
version of me who comes back through this country in a year or five, trying to remember what I
knew and why I believed it.

## The problem with remembering

I've noticed that ideas don't decay gracefully. They don't fade to a softer, humbler version of
themselves; they collapse into a single confident sentence that leaves out exactly the caveat
that mattered. A note written at the time is the only reliable defense.

So the rule here is simple: **write the measurement down while you're standing on the spot.**

## What counts as a measurement

Anything I'd want to re-derive later:

- A result, with enough of the working to reconstruct it.
- A dead end, labeled clearly so I don't walk down it twice.
- A rough estimate — the kind you do on the back of an envelope before committing.

For the last one, I lean on order-of-magnitude reasoning constantly. If a quantity $Q$ depends on
inputs $x_1, \dots, x_n$, I usually only trust the estimate

$$ Q \approx \prod_{i=1}^{n} x_i^{a_i} $$

once I've checked that each exponent $a_i$ makes dimensional sense. It's astonishing how often the
units alone tell you you've made a mistake.

## A small tool

Most of my notes end up with a scrap of code attached. Here's the kind of thing — a throwaway
helper for turning a pile of dated entries into year groups, which is more or less what this very
site does under the hood:

```python
from itertools import groupby

def by_year(entries):
    """Group dated entries into {year: [entries...]}, newest first."""
    entries = sorted(entries, key=lambda e: e.date, reverse=True)
    return {
        year: list(items)
        for year, items in groupby(entries, key=lambda e: e.date.year)
    }
```

Nothing clever. But it's written down, and a year from now I won't have to think about it again.

That's the whole idea. Take a sight, write it down, move on.
