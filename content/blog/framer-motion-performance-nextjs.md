---
title: "Framer Motion in Next.js Without Tanking Your Performance Score"
description: "How to use Framer Motion for scroll reveals, page transitions and micro-interactions without shipping unnecessary JavaScript or janky animations."
date: "2026-05-14"
tags: ["Framer Motion", "Performance", "Next.js", "Animation"]
cover: "/images/covers/cover-02.svg"
draft: false
---

Animation is the difference between a portfolio that looks *finished* and one that looks *shipped*. It's also one of the easiest places to quietly wreck your Lighthouse score. A few rules I follow on every project.

## 1. Animate transform and opacity — nothing else

Every animation on this site only touches `transform` and `opacity`. Both are handled on the compositor thread, so the browser never has to re-run layout or paint on each frame.

```tsx
<motion.div
  initial={{ opacity: 0, y: 24 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, margin: "-80px" }}
  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
/>
```

Avoid animating `width`, `height`, `top`, or `box-shadow` directly — they force layout recalculation on every tick.

## 2. `viewport={{ once: true }}` is non-negotiable

Scroll-triggered reveals should fire once. Without `once: true`, Framer Motion keeps observing the element for the lifetime of the page, which adds up fast on a content-heavy page like a blog index with a dozen cards animating in and out as you scroll.

## 3. Isolate motion to client leaf components

Framer Motion needs `"use client"`, which means every file that imports it — and everything it renders — gets shipped to the browser. The fix is composition: keep a small `<FadeIn>` wrapper as the only client boundary, and pass server-rendered content in as `children`.

```tsx
// components/motion/fade-in.tsx — the ONLY client component
"use client";
export function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
    >
      {children}
    </motion.div>
  );
}
```

```tsx
// app/page.tsx — stays a Server Component
<FadeIn>
  <ProjectCard project={project} /> {/* still server-rendered */}
</FadeIn>
```

React can render Server Components as children of a Client Component without converting them — this is the single most useful pattern for keeping an animated site fast.

## 4. Respect `prefers-reduced-motion`

A genuinely modern site is also a considerate one. Framer Motion's `useReducedMotion` hook lets you swap spring transitions for a simple fade for users who've asked their OS to minimize motion:

```tsx
const shouldReduceMotion = useReducedMotion();
const transition = shouldReduceMotion ? { duration: 0.15 } : { type: "spring", stiffness: 120 };
```

## 5. Stagger sparingly

Staggered children look great for a 3-card grid. They look like a slot machine for a 30-item blog list. I cap `staggerChildren` groups at a handful of items and let anything beyond that fade in independently via `whileInView`.

Animation should earn its keep — every motion on this site exists to clarify hierarchy or confirm an action, not to show off.
