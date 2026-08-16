---
title: "CropsDex"
description: "An agricultural marketplace — inline product editing, primary payment method selection and multipart image uploads."
date: "2025-07-22"
stack: ["Next.js", "Formidable", "Tailwind CSS"]
tags: ["Marketplace", "Frontend"]
cover: "/images/covers/cover-06.svg"
liveUrl: ""
repoUrl: ""
featured: false
order: 5
draft: false
---

## Overview

CropsDex is an agricultural marketplace connecting farmers and buyers. I worked on the frontend product-management experience alongside a backend engineer who owned the schema layer.

## What I built

- **Inline field editing** (`EditFieldModal`) so sellers can update a single product attribute without leaving the listing page or triggering a full-page reload.
- A **"set primary payment method"** flow with clear, reversible confirmation states.
- An **Edit Product** page handling multipart image uploads via `formidable`, with optimistic UI updates while the upload completes in the background.

## Collaboration

Frontend and backend responsibilities were split cleanly — I owned the UI and client-side data flow, while the schema and API contracts were designed jointly to keep both sides moving in parallel rather than blocking on each other.

## Outcome

A product-editing experience that feels closer to a native app than a traditional form-and-submit marketplace flow, which noticeably reduced abandoned edits during internal testing.
