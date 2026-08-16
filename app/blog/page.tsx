import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts, getAllTags } from "@/lib/markdown";
import { SectionHeading } from "@/components/ui/section-heading";
import { PostCard } from "@/components/blog/post-card";
import { StaggerGroup, StaggerItem } from "@/components/motion/stagger";
import { CtaSection } from "@/components/sections/cta-section";
import { buildMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata: Metadata = buildMetadata({
  title: "Blog",
  description:
    "Notes on frontend architecture, Next.js, Framer Motion and the real-world engineering behind the products I build.",
  path: "/blog",
});

interface BlogPageProps {
  searchParams: Promise<{ tag?: string }>;
}

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const { tag } = await searchParams;
  const allPosts = getAllPosts();
  const tags = getAllTags();

  const filtered = tag ? allPosts.filter((p) => p.tags.includes(tag)) : allPosts;

  return (
    <>
      <section className="section pt-16">
        <div className="container">
          <SectionHeading
            eyebrow="Writing"
            title="Blog"
            description="Long-form notes on frontend architecture, performance and the engineering decisions behind what I build — written and published as plain Markdown."
          />

          <div className="mt-10 flex flex-wrap gap-2">
            <Link
              href="/blog"
              className={cn(
                "badge transition-colors",
                !tag && "border-primary/60 bg-primary/10 text-primary"
              )}
            >
              All ({allPosts.length})
            </Link>
            {tags.map(({ tag: t, count }) => (
              <Link
                key={t}
                href={`/blog?tag=${encodeURIComponent(t)}`}
                className={cn(
                  "badge transition-colors",
                  tag === t && "border-primary/60 bg-primary/10 text-primary"
                )}
              >
                {t} ({count})
              </Link>
            ))}
          </div>

          {filtered.length > 0 ? (
            <StaggerGroup className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((post) => (
                <StaggerItem key={post.slug}>
                  <PostCard post={post} />
                </StaggerItem>
              ))}
            </StaggerGroup>
          ) : (
            <p className="mt-16 text-center text-muted-foreground">
              No posts tagged &ldquo;{tag}&rdquo; yet.
            </p>
          )}
        </div>
      </section>
      <CtaSection />
    </>
  );
}
