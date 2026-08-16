---
title: "Server vs. Client Components: A Practical Mental Model"
description: "A no-nonsense guide to deciding where a component should run in the Next.js App Router, with real examples from production code."
date: "2026-06-02"
tags: ["Next.js", "React", "App Router", "Performance"]
cover: "/images/covers/cover-01.svg"
draft: false
---

When the App Router shipped, the hardest habit to unlearn wasn't a new API — it was the instinct to reach for `useState` and `useEffect` before asking a simpler question: **does this component actually need the browser?**

Here's the mental model I use on every new component.

## Start on the server

Every component in `app/` is a Server Component by default. That's not a limitation, it's the fast path. Server Components can:

- Read files, hit a database, or call an internal API directly — no `fetch` waterfall from the client.
- Ship **zero JavaScript** to the browser for that component.
- Keep secrets (API keys, tokens) out of the client bundle entirely.

A blog post page, a pricing table, a footer — none of these need interactivity, so none of them need `"use client"`.

```tsx
// app/blog/[slug]/page.tsx — Server Component, no directive needed
export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  return <article dangerouslySetInnerHTML={{ __html: post.html }} />;
}
```

## Reach for the client only when you need it

A component earns `"use client"` when it needs one of these, and only these:

1. **State or effects** — `useState`, `useEffect`, `useRef`.
2. **Browser-only APIs** — `window`, `localStorage`, `IntersectionObserver`.
3. **Event handlers** — `onClick`, `onChange`, drag-and-drop.
4. **Animation libraries** like Framer Motion that rely on the above.

Everything else stays a Server Component. In this portfolio, that split looks like:

- `Navbar`, `ThemeToggle`, `ContactForm`, `MobileMenu` → client (state + events).
- `PostCard`, `ProjectCard`, the blog article body, the footer → server (pure render).

## Push "use client" down, not up

The most common mistake is marking a whole page as a Client Component because *one* button needs `onClick`. Instead, isolate the interactive piece and let everything else stay on the server:

```tsx
// Server Component (page.tsx) — renders instantly, no client JS
export default function ProjectPage() {
  return (
    <section>
      <ProjectHeader /> {/* server */}
      <LikeButton />    {/* client — the ONLY interactive part */}
    </section>
  );
}
```

This keeps the client bundle small and the Time-to-Interactive fast, because React only has to hydrate the tiny interactive slice, not the whole tree.

## The payoff

On this site, the blog and project detail pages render as pure HTML from Markdown at build time — there's no client-side data fetching, no loading spinner, and nothing to hydrate for the reading experience itself. The only client JavaScript that ships is for things that are *actually* interactive: the theme toggle, the mobile menu, and the scroll-triggered animations.

That's the whole trick: **default to the server, and be deliberate about every step back onto the client.**
