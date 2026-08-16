# Md. Mojnu Miah — Portfolio

A modern, animated portfolio built with **Next.js (App Router)**, **Tailwind CSS**, and
**Framer Motion** — with a lightweight, Markdown-powered blog and project case-study
system designed to be as SEO-friendly and fast as possible.

Design priorities, in order: **fast**, **crawlable**, **consistent**, **maintainable**.
Every visual and architectural decision in this codebase traces back to one of those
four words.

---

## Table of contents

1. [Tech stack](#tech-stack)
2. [Quick start](#quick-start)
3. [Project structure](#project-structure)
4. [The content system (blog & projects)](#the-content-system-blog--projects)
5. [SEO — what's actually implemented](#seo--whats-actually-implemented)
6. [The contact form → Gmail](#the-contact-form--gmail)
7. [Design system](#design-system)
8. [Animation approach (Framer Motion)](#animation-approach-framer-motion)
9. [Component & architecture patterns](#component--architecture-patterns)
10. [Available scripts](#available-scripts)
11. [Deployment (Vercel)](#deployment-vercel)
12. [Customizing this for yourself](#customizing-this-for-yourself)
13. [Known trade-offs & what I'd do next](#known-trade-offs--what-id-do-next)

---

## Tech stack

| Concern         | Choice                                            | Why |
|------------------|----------------------------------------------------|-----|
| Framework        | **Next.js 16** (App Router)                         | Server Components by default, file-based routing, built-in `sitemap`/`robots`/`opengraph-image` generation. |
| Styling          | **Tailwind CSS 3.4**                                 | Utility-first, tiny production CSS, first-class dark mode. |
| Animation        | **Framer Motion**                                    | Scroll reveals, page transitions, layout animations — isolated to small Client Components. |
| Content          | **Markdown** (`gray-matter` + `remark`/`rehype`)      | No CMS, no database — content is just files you can `git diff`. |
| Contact delivery | **Nodemailer** + Gmail SMTP (App Password)            | Mail lands directly in a real Gmail inbox, no third-party form service. |
| Validation       | **Zod**                                              | Same schema shared by the client form and the API route. |
| Icons            | **lucide-react**                                     | Tree-shakable, no icon-font weight. |
| Theming          | **next-themes**                                       | Class-based dark mode, no flash-of-wrong-theme. |
| Toasts           | **react-hot-toast**                                    | ~5kb, used only on the contact page. |

No CMS. No database. No heavyweight "docs engine" (Nextra/Contentlayer/Docusaurus) —
see [The content system](#the-content-system-blog--projects) for why that was a
deliberate choice, not an omission.

---

## Quick start

```bash
# 1. Install dependencies
npm install

# 2. Copy the env template and fill in your values
cp .env.example .env.local

# 3. Run the dev server
npm run dev
# → http://localhost:3000
```

To produce a production build locally (recommended before every deploy):

```bash
npm run build
npm start
```

**Requires Node.js 18.18+ (Node 20+ recommended).**

---

## Project structure

```
app/
├─ layout.tsx                 Root layout: theme provider, nav, footer, JSON-LD
├─ template.tsx                Per-navigation page transition (Framer Motion)
├─ page.tsx                    Home
├─ globals.css                 Design tokens (CSS variables) + Tailwind layers
├─ opengraph-image.tsx         Default OG image (auto-generated PNG, no static asset)
├─ sitemap.ts                  Dynamic sitemap.xml (pulls every post/project)
├─ robots.ts                   robots.txt
├─ not-found.tsx                Custom 404
├─ about/page.tsx
├─ projects/
│  ├─ page.tsx                 Project grid + tag filter (via ?tag= search param)
│  └─ [slug]/
│     ├─ page.tsx              Case-study page (generateStaticParams → SSG)
│     └─ opengraph-image.tsx   Per-project OG image
├─ blog/
│  ├─ page.tsx                 Post grid + tag filter
│  └─ [slug]/
│     ├─ page.tsx              Article page (generateStaticParams → SSG)
│     └─ opengraph-image.tsx   Per-post OG image
├─ contact/page.tsx
└─ api/contact/route.ts        POST handler → sends email via Nodemailer

components/
├─ layout/                     Navbar, Footer, MobileMenu, ThemeToggle, ScrollProgress
├─ motion/                     FadeIn, StaggerGroup/Item, PageTransition — the ONLY
│                               Client Components that import framer-motion
├─ ui/                         Button, Badge, Container, SectionHeading
├─ sections/                   Hero, FeaturedProjects, SkillsMarquee,
│                               ExperienceTimeline, LatestPosts, CtaSection
├─ blog/PostCard.tsx
├─ projects/ProjectCard.tsx
├─ contact/ContactForm.tsx     The one "real" interactive form (Client Component)
├─ seo/JsonLd.tsx
└─ providers/ThemeProvider.tsx

content/
├─ blog/*.md                   Blog posts — just add a file, it appears on the site
└─ projects/*.md                Project case studies — same idea

lib/
├─ markdown.ts                 The whole Markdown → HTML content engine
├─ seo.ts                       buildMetadata() — one function, consistent SEO everywhere
├─ email.ts                     Nodemailer transporter + sendContactEmail()
├─ validations.ts                Zod schema (shared client + server)
├─ constants.ts                  Single source of truth: nav, skills, experience, socials
└─ utils.ts                      cn(), formatDate(), estimateReadingTime(), slugify()

types/content.ts                Post / Project / Heading TypeScript types
public/images/covers/*.svg      Procedurally generated, on-brand cover art (no photos needed)
public/resume.pdf                Placeholder — replace with your real résumé
```

---

## The content system (blog & projects)

### Why Markdown files instead of a CMS or a "docs engine"

The brief asked for a docs engine "if needed." It wasn't. A blog and a set of project
case studies are two flat collections of documents with front-matter — that's a solved
problem with `gray-matter` and a `remark`/`rehype` pipeline, and reaching for something
like Nextra, Docusaurus or Contentlayer here would mean:

- Shipping a router/theme layer you don't need (you already have the App Router).
- A heavier `node_modules` and a slower build, for a handful of posts.
- Framework-specific content APIs to learn and maintain, instead of plain Markdown.

Instead, **`lib/markdown.ts`** is the entire "docs engine": ~150 lines that read files
from `content/blog/` and `content/projects/`, parse front-matter, and convert the body
to static HTML **at build time**. Nothing about rendering the content requires
JavaScript in the browser — the blog post you read is plain HTML, styled with
Tailwind's `@tailwindcss/typography` plugin.

### Adding a new blog post

Create a new file in `content/blog/`, e.g. `content/blog/my-new-post.md`:

```markdown
---
title: "Your Post Title"
description: "One or two sentences — this becomes the meta description and card excerpt."
date: "2026-08-16"
tags: ["Next.js", "Performance"]
cover: "/images/covers/cover-02.svg"
draft: false
---

Your content here, written in normal Markdown — headings, **bold**, `code`,
fenced code blocks with syntax highlighting, lists, tables (via GFM), links, etc.

## This becomes a Table of Contents entry

Sub-headings (`##`/`###`) are automatically extracted into the sidebar TOC and get
anchor links.
```

That's it — no registration step. `getAllPosts()` reads the directory at build time,
`generateStaticParams()` turns it into a statically generated route
(`/blog/my-new-post`), and it's automatically added to `sitemap.xml`, the blog index,
the tag filter, and gets its own auto-generated Open Graph image.

Set `draft: true` to keep a post out of the production build/listing while still being
able to preview it locally (`npm run dev` shows drafts; `npm run build` hides them).

### Adding a new project

Same idea, in `content/projects/`:

```markdown
---
title: "Project Name"
description: "One-sentence pitch."
date: "2026-08-01"
stack: ["Next.js", "Prisma", "Tailwind CSS"]
tags: ["SaaS"]
cover: "/images/covers/cover-05.svg"
liveUrl: "https://example.com"
repoUrl: "https://github.com/you/repo"
featured: true     # shows on the homepage (max 3)
order: 1            # controls sort order on /projects
draft: false
---

Full case-study content in Markdown — same pipeline as blog posts.
```

### The Markdown pipeline itself

```
gray-matter               → splits front-matter from content
remark-parse               → Markdown → AST
remark-gfm                  → tables, strikethrough, task lists, autolinks
remark-rehype                 → Markdown AST → HTML AST
rehype-slug                    → adds id="..." to every heading
rehype-autolink-headings        → wraps headings in a clickable anchor
rehype-highlight                 → syntax highlighting for fenced code blocks (build time only)
rehype-stringify                  → HTML AST → HTML string
```

The output HTML is injected with `dangerouslySetInnerHTML` inside a Server Component —
which is safe here specifically because the HTML is generated from **your own
Markdown files at build time**, not from user input.

---

## SEO — what's actually implemented

This was a hard requirement, so here's the exhaustive list rather than a vague promise:

- **Full static generation (SSG)** for every blog post and project via
  `generateStaticParams()` — Google (and every other crawler) receives complete,
  pre-rendered HTML on the first request. No client-side data fetching stands between
  a bot and your content.
- **Per-route `generateMetadata()`** — every page has a unique, correct `<title>`,
  meta description, and canonical URL via the shared `buildMetadata()` helper in
  `lib/seo.ts`, so there's no risk of duplicate-title pages.
- **Automatic Open Graph images** — `opengraph-image.tsx` files (root, per-post,
  per-project) use `next/og` to render a unique, on-brand PNG per page at build time.
  Zero static image assets to maintain, and social shares always look right.
- **JSON-LD structured data** — `Person` + `WebSite` site-wide, `BlogPosting` +
  `BreadcrumbList` on articles, `CreativeWork` on projects. See `components/seo/json-ld.tsx`.
- **`sitemap.xml` and `robots.txt`** generated from live content (`app/sitemap.ts`,
  `app/robots.ts`) — add a Markdown file, it's in the sitemap on the next build. No
  manual sitemap maintenance, ever.
- **Semantic HTML** — `<article>`, `<time datetime>`, one `<h1>` per page, a real
  heading hierarchy, a "skip to content" link for keyboard/screen-reader users.
- **Server-rendered tag filtering** — `/blog?tag=Next.js` and `/projects?tag=SaaS` are
  implemented with the App Router's `searchParams`, not client-side `useState`. That
  means filtered views are real, shareable, crawlable URLs with real server-rendered
  HTML — not a client-only UI state that a bot (or a user who disables JS) never sees.
- **Reading time & dates** computed at build time, exposed via `<time datetime>` for
  machine-readability.
- **Zero web-font network request** — the whole site uses a native system font stack
  (see [Design system](#design-system) for why), which also means one less
  render-blocking request on every page load, which is itself a Core Web Vitals win.

If you deploy this and want to verify it yourself: view-source any `/blog/[slug]` page
— the entire article is sitting right there in the HTML, no JavaScript required to see
it.

---

## The contact form → Gmail

The form on `/contact` posts to `app/api/contact/route.ts`, which uses **Nodemailer**
with a Gmail SMTP transporter to deliver the message directly to
**`thisismojnu@gmail.com`** (configurable via `GMAIL_USER`).

### One-time setup

1. Enable **2-Step Verification** on the Gmail account (required for App Passwords):
   `https://myaccount.google.com/security`
2. Create an **App Password**: `https://myaccount.google.com/apppasswords`
   (choose "Mail" as the app — you'll get a 16-character password).
3. Add both to `.env.local` (see `.env.example`):

   ```bash
   GMAIL_USER=thisismojnu@gmail.com
   GMAIL_APP_PASSWORD=xxxxxxxxxxxxxxxx
   ```

4. On Vercel (or wherever you deploy), add the same two variables under
   **Project Settings → Environment Variables**.

That's the entire setup — no third-party form service, no webhook, no extra account.

### What's protected against abuse

- **Zod validation** — shared schema between the client form and the API route, so
  the server never trusts client-side validation alone.
- **Honeypot field** (`company_website`) — invisible to real users via CSS, but bots
  that blindly fill every form field will trip it; those submissions are silently
  discarded (the client still sees a "success" state, so the bot doesn't learn to
  adapt).
- **Basic in-memory rate limiting** — 5 submissions per 10 minutes per IP. This is
  intentionally simple (see the comment in `route.ts`) — if you deploy to a
  multi-instance serverless environment and get spam, swap it for Upstash Redis or
  similar; the function signature (`isRateLimited(ip)`) is designed to be a drop-in
  replacement.
- **Reply-To is set to the sender's email**, so you can hit "Reply" in Gmail directly.

---

## Design system

### Why no Google Fonts

The visible font stack is a **native system font stack** (`ui-sans-serif, system-ui,
-apple-system, "Segoe UI", Roboto, ...`) rather than a `next/font/google` import. This
was a deliberate choice, not a fallback:

- **Zero external network request** for fonts — one less render-blocking resource,
  which directly helps Largest Contentful Paint and Cumulative Layout Shift.
- **No third-party request to Google** on every page load (a genuine, if minor,
  privacy plus).
- Every OS's system font (San Francisco, Segoe UI, Roboto, etc.) is already a
  well-designed, highly legible UI typeface — the visual identity here comes from
  color, spacing, motion and layout, not from a licensed display font.

If you'd prefer a custom typeface, swapping in `next/font/google` (e.g. `Inter` +
`Space Grotesk`) is a five-minute change — see
[Customizing this for yourself](#customizing-this-for-yourself).

### Tokens

Every color in the site is a CSS variable defined once in `app/globals.css` (as raw
HSL components) and consumed through Tailwind's `theme.extend.colors`
(`tailwind.config.ts`), e.g. `bg-background`, `text-foreground`, `border-border`,
`bg-primary`. Both the light theme (`:root`) and dark theme (`.dark`) define the same
variable names with different values — **components never hardcode a color**, so
light/dark mode and any future re-theme is a matter of editing ~20 lines in one file.

```css
:root { --primary: 262 83% 58%; --background: 0 0% 100%; ... }
.dark { --primary: 263 90% 68%; --background: 224 48% 6%; ... }
```

This is the mechanism behind requirement #4 ("same color palette, every page, every
component") — it's not a matter of discipline while building, it's structurally
impossible to introduce an inconsistent color, because there's only ever one variable
to reach for.

### Reusable primitives

`components/ui/` — `Button`, `Badge`, `Container`, `SectionHeading` — are used on
every single page. Change the button's border-radius once in `globals.css`
(`.btn-primary`), and every button across the entire site updates.

---

## Animation approach (Framer Motion)

Every animation in this project follows one rule: **animate only `transform` and
`opacity`**, and **keep Framer Motion isolated to small "client leaf" components** so
Server Components can stay Server Components.

- **`components/motion/fade-in.tsx`** — the single wrapper used for scroll-triggered
  reveals (`whileInView`, `viewport={{ once: true }}`). Respects
  `prefers-reduced-motion` via `useReducedMotion()`.
- **`components/motion/stagger.tsx`** — `StaggerGroup` + `StaggerItem` for grids of
  cards (projects, posts, skills) that should reveal in sequence.
- **`components/motion/page-transition.tsx`** — used by `app/template.tsx`, so every
  route change gets a subtle fade/slide, using the App Router's native
  per-navigation `template.tsx` convention.
- **The scroll-progress bar** (`components/layout/scroll-progress.tsx`) uses
  `useScroll` + `useSpring` for a physically-smoothed progress indicator.
- **The skills marquee** on the homepage is **pure CSS** (`@keyframes marquee` in
  `tailwind.config.ts`) — no JavaScript at all, because a continuously-looping
  animation doesn't need a JS animation library.

The blog post "Framer Motion in Next.js Without Tanking Your Performance Score"
(`content/blog/framer-motion-performance-nextjs.md`) documents this pattern in detail
— it's not just marketing copy, it's literally describing this codebase.

---

## Component & architecture patterns

- **Server Components by default.** Almost nothing in `components/sections/`,
  `components/blog/`, or `components/projects/` has `"use client"` — they fetch
  content directly (`getAllPosts()`, `getFeaturedProjects()`) and render server-side.
- **`"use client"` pushed to the leaves.** Interactivity (the mobile menu, theme
  toggle, contact form, and anything importing Framer Motion) is isolated to the
  smallest possible component, which is then composed into Server Component pages as
  `children` — React allows a Client Component to render Server Component children
  without converting them, and this codebase relies on that constantly.
- **URL as state, not `useState`, for filtering.** Both `/blog` and `/projects` use
  `searchParams` (an async prop in the App Router) for tag filtering rather than
  client-side state — this keeps filtered views as real, bookmarkable, crawlable
  URLs, and requires zero client JavaScript for what is fundamentally a navigation
  action.
- **One metadata function, not fifteen.** `buildMetadata()` in `lib/seo.ts` is called
  from every route's `generateMetadata`/`metadata` export, so title templates, OG
  tags, and canonical URLs can never drift out of sync between pages.
- **One constants file.** `lib/constants.ts` is the single source of truth for
  navigation links, skills, experience, education and social URLs — it's imported by
  the navbar, footer, homepage, and about page, so updating your job title or adding a
  new skill happens in exactly one place.

---

## Available scripts

```bash
npm run dev         # Start the dev server (http://localhost:3000)
npm run build        # Production build (also type-checks)
npm start              # Serve the production build
npm run lint             # ESLint (flat config, Next.js + TypeScript rules)
npm run typecheck          # tsc --noEmit
```

This project was built and verified end-to-end with:

```bash
npm run typecheck   # ✓ 0 errors
npm run lint          # ✓ 0 errors, 0 warnings
npm run build           # ✓ 30/30 routes generated successfully
```

---

## Deployment (Vercel)

1. Push this repository to GitHub/GitLab/Bitbucket.
2. Import it on [vercel.com/new](https://vercel.com/new).
3. Add environment variables (Project Settings → Environment Variables):
   - `NEXT_PUBLIC_SITE_URL` — your production domain, e.g. `https://mojnu.dev`
   - `GMAIL_USER` — `thisismojnu@gmail.com`
   - `GMAIL_APP_PASSWORD` — the 16-character App Password
4. Deploy. That's it — no build configuration needed, Vercel auto-detects Next.js.

Any other Node.js host (Netlify, Render, a VPS with `next start`) works too; the only
requirement is that the two Gmail environment variables are set wherever the
`/api/contact` route actually executes.

---

## Customizing this for yourself

- **Your info**: edit `lib/constants.ts` — name, role, bio blurb, email, phone,
  location, social links, skills, experience, education.
- **Your résumé**: replace `public/resume.pdf` with your real PDF (same filename, or
  update `siteConfig.resumeUrl`).
- **Your content**: add/edit/remove files in `content/blog/` and `content/projects/`.
- **Your colors**: edit the HSL values in `app/globals.css` (`:root` and `.dark`) —
  everything downstream updates automatically.
- **A custom typeface**: in `app/layout.tsx`, re-add a `next/font/google` import (e.g.
  `Inter`, `Space Grotesk`) and pass the resulting `variable` class on `<html>`; then
  point `tailwind.config.ts`'s `fontFamily.sans`/`display` at `var(--font-inter)` /
  `var(--font-space-grotesk)`.
- **Cover art**: `public/images/covers/cover-01.svg` … `cover-06.svg` are plain,
  hand-editable SVG gradients — open any one in a text editor and tweak the gradient
  stops, or swap in real screenshots (any image works fine as `cover:` in front-matter).

---

## Known trade-offs & what I'd do next

Being upfront about this, the way I'd want a developer handing this off to me to be:

- **Rate limiting is in-memory**, which resets on every server restart/redeploy and
  doesn't share state across serverless function instances. Fine for a personal
  portfolio's traffic; swap for Upstash Redis (a few lines in `route.ts`) if this
  starts getting real spam volume.
- **No blog search** — with 4 seed posts, a search box would be premature. The tag
  filter covers discovery at this scale; if the blog grows past ~30 posts, a small
  client-side fuzzy search (e.g. over a build-time-generated JSON index) would be the
  next natural addition, kept as an isolated Client Component like everything else
  interactive here.
- **No RSS feed** — straightforward to add (`app/blog/rss.xml/route.ts` iterating
  `getAllPosts()`) if you want one; left out only because it wasn't in the brief.
- **`resume.pdf` is a placeholder** — see [Customizing this for yourself](#customizing-this-for-yourself).
- **Social links in `lib/constants.ts`** point to placeholder handles
  (`github.com/mojnu-miah`, etc.) — update them to your real profiles before shipping.
