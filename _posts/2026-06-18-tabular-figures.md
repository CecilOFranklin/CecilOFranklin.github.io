---
title: "Tabular figures are worth the trouble"
date: 2026-06-18
kind: til
tags: [typography, web]
---

Today I learned that the reason my index dates looked subtly jittery was that the serif face was
handing me *proportional* oldstyle figures — a `1` narrower than a `4` — so nothing lined up
column to column.

The fix is one line of CSS:

```css
.idx-date { font-feature-settings: "tnum" 1, "lnum" 1; }
```

`tnum` forces tabular (fixed-width) figures; `lnum` opts into lining figures for the mono
metadata while leaving oldstyle figures on in the prose. Dates snap into a clean column and the
whole index stops shimmering. A tiny thing that makes a dense list feel deliberate.
