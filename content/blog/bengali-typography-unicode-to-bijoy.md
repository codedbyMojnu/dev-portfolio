---
title: "The Web Never Solved Bengali Typography — So I Built a Bridge"
description: "Why traditional Bengali publishing still runs on legacy Bijoy/SutonnyMJ encoding, and how a small Node.js conversion pipeline keeps modern Unicode content compatible with it."
date: "2026-01-18"
tags: ["Node.js", "Typography", "Bengali", "Tooling"]
cover: "/images/covers/cover-04.svg"
draft: false
---

If you've only ever worked with Latin scripts, "text encoding" is a solved problem you never think about. Build anything for Bengali-language publishing and it stops being solved very quickly.

## Two worlds that don't talk to each other

Modern web content is Unicode — Kalpurush, SolaimanLipi, Noto Sans Bengali all render correctly in any browser. But a large share of Bangladesh's traditional print and publishing workflow still runs on **Bijoy/SutonnyMJ**, a pre-Unicode, glyph-order encoding from the 1990s that most page-layout software still expects.

That means content authored in a modern Unicode editor is, from a legacy publishing tool's point of view, simply garbled.

## Building the conversion layer

The fix is a deterministic character-and-cluster remapping pipeline, not a font swap. Bengali conjuncts (যুক্তাক্ষর) are the hard part — a visual cluster like ক্ষ is one semantic unit in Unicode but needs reordering into glyph-sequence order for SutonnyMJ:

```js
function convertCluster(cluster) {
  // Reorder matra, hasant and conjunct components into
  // legacy glyph-rendering order before mapping to SutonnyMJ codepoints.
  const reordered = reorderForLegacyRendering(cluster);
  return reordered.map((char) => UNICODE_TO_BIJOY_MAP[char] ?? char).join("");
}
```

The pipeline runs against a parsed `.docx` (via `python-docx`/XML walking rather than raw text), so formatting — bold, italics, headings — survives the conversion untouched. Only the run-level text content is remapped.

## Where this actually gets used

This isn't an academic exercise — it directly powers:

- **Ebook conversion**: React/JavaScript tutorial content written in Unicode Markdown gets converted to legacy-encoded `.docx` for traditional print-on-demand publishers who only accept Bijoy files.
- **Exam content publishing**: question banks authored once in Unicode can be exported both for the web (modern fonts) and for print partners (legacy encoding) from the same source file.

## The broader lesson

A lot of "solved" web problems are only solved for the scripts and workflows that got attention first. Bengali typography on the web works beautifully — right up until it meets a publishing industry that hasn't finished the migration yet. Bridging that gap with a small, well-tested conversion tool turned out to be more valuable than almost any UI work I shipped that quarter.
