---
title: "Notes from Building a Bengali EdTech Platform at Scale"
description: "Lessons from building an MCQ-based exam prep SaaS with Next.js, Prisma, BullMQ and Redis — queues, AI question generation, and keeping a content-heavy app fast."
date: "2026-03-20"
tags: ["Next.js", "Node.js", "Prisma", "System Design"]
cover: "/images/covers/cover-03.svg"
draft: false
---

Most of what I've learned about real-world frontend architecture didn't come from a tutorial — it came from building a Bengali-language exam prep platform used by thousands of government-job candidates, where every millisecond of load time and every confusing UI state has a direct, visible cost.

## The shape of the problem

The platform serves MCQ practice sets for competitive exams (BCS, bank recruitment, primary teacher recruitment). That sounds simple until you account for:

- **Bulk content**: tens of thousands of questions across exams, subjects and topics, each needing cascading filters that stay fast.
- **Background work**: AI-assisted question generation, DOCX/PDF exports and social-media slide generation all need to happen off the request/response cycle.
- **Bengali typography**: legacy publishing still expects SutonnyMJ/Bijoy encoded text, not just Unicode.

## Queues, not request handlers, for anything slow

Anything that takes more than a second — generating a study routine, exporting a question set to DOCX, publishing a slide to Telegram — runs through a **BullMQ** worker backed by Redis, not inside the API route itself.

```ts
// enqueue instantly, respond instantly
await questionExportQueue.add("export-docx", { examId, userId });
return NextResponse.json({ status: "queued" });
```

The frontend polls (or, for the slicker flows, subscribes over SSE) for job status instead of holding a request open. This one decision is responsible for most of the platform feeling "fast" even though the underlying work is genuinely heavy.

## Cascading dropdowns without cascading requests

Exam → Subject → Topic selectors are deceptively hard to get right. The naive version re-fetches on every level change and flashes a loading state three times per selection. Instead, the full taxonomy is fetched once, cached client-side, and every subsequent level is a pure client-side filter:

```tsx
const subjects = useMemo(
  () => taxonomy.filter((s) => s.examId === selectedExam),
  [taxonomy, selectedExam]
);
```

One network request, zero perceived latency after the first paint.

## AI generation needs a human-in-the-loop UI, not a black box

Multi-provider AI question generation (Mistral, Gemini, OpenAI) is only useful if a teacher can review, edit and approve output before it goes live. The UI treats every generated question as a **draft** with a visible diff against the source text, not an auto-published result — trust matters more than speed here.

## The takeaway

The frontend patterns that mattered most weren't exotic — they were disciplined defaults: queue anything slow, cache anything static, and never let an AI feature ship without a review step. Good architecture, on a content platform like this, is mostly about respecting the reader's time.
