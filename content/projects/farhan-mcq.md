---
title: "Farhan MCQ"
description: "A Bengali-language EdTech SaaS platform for government job exam preparation — BCS, NTRCA, bank and primary teacher recruitment."
date: "2026-04-01"
stack: ["Next.js", "Node.js", "Express", "Prisma", "BullMQ", "Redis", "MinIO"]
tags: ["SaaS", "EdTech", "Full-Stack"]
cover: "/images/covers/cover-01.svg"
liveUrl: "https://farhanmcq.com"
repoUrl: ""
featured: true
order: 1
draft: false
---

## Overview

Farhan MCQ is a full-stack exam-preparation platform serving Bengali-speaking candidates preparing for government job exams — BCS, NTRCA, bank recruitment and primary teacher recruitment. I own the platform end-to-end: architecture, frontend, backend and the background-job infrastructure that powers content generation.

## My role

- Designed and built the **Next.js** frontend, including a dynamic PDF library with a MinIO-backed paywall.
- Built the **Node.js/Express + Prisma** backend, including AI provider key management (AES-256-GCM encrypted, multi-provider: Mistral, Gemini, OpenAI, Anthropic).
- Built a **BullMQ + Redis** job pipeline for nightly AI question generation, slide generation (`@napi-rs/canvas`) and social auto-publishing to Telegram/Facebook.
- Debugged and hardened a multi-provider AI question-generation pipeline, including SSE streaming fixes and consistent error surfacing across providers.

## Highlights

- Cascading exam → subject → topic filters across tens of thousands of seeded questions, with sub-100ms perceived filter time.
- An AI-powered study-routine generator that adapts to a candidate's exam date and weak topics.
- A slide-generation system producing branded, exam-ready social media graphics automatically.

## Outcome

The platform now runs a nightly automated content pipeline with zero manual question entry for supported exam categories, while keeping every AI-generated question behind a human review step before publication.
