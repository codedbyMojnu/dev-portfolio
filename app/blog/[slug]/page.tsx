import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { getAllPosts, getPostBySlug, getRelatedPosts } from "@/lib/markdown";
import { Badge } from "@/components/ui/badge";
import { PostCard } from "@/components/blog/post-card";
import { FadeIn } from "@/components/motion/fade-in";
import { CtaSection } from "@/components/sections/cta-section";
import { JsonLd } from "@/components/seo/json-ld";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/constants";
import { formatDate, toISODate } from "@/lib/utils";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return {};

  return buildMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    type: "article",
    publishedTime: toISODate(post.date),
    modifiedTime: toISODate(post.updated ?? post.date),
    tags: post.tags,
  });
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const related = getRelatedPosts(post, 2);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: toISODate(post.date),
    dateModified: toISODate(post.updated ?? post.date),
    author: { "@type": "Person", name: siteConfig.name, url: siteConfig.url },
    publisher: { "@type": "Person", name: siteConfig.name },
    mainEntityOfPage: `${siteConfig.url}/blog/${post.slug}`,
    keywords: post.tags.join(", "),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${siteConfig.url}/blog` },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: `${siteConfig.url}/blog/${post.slug}`,
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <JsonLd data={breadcrumbJsonLd} />

      <article className="section pt-16">
        <div className="container max-w-3xl">
          <FadeIn>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" /> All articles
            </Link>

            <div className="mt-6 flex flex-wrap gap-1.5">
              {post.tags.map((tag) => (
                <Link key={tag} href={`/blog?tag=${encodeURIComponent(tag)}`}>
                  <Badge>{tag}</Badge>
                </Link>
              ))}
            </div>

            <h1 className="mt-4 text-balance font-display text-3xl font-bold tracking-tight sm:text-4xl">
              {post.title}
            </h1>

            <div className="mt-4 flex items-center gap-3 text-sm text-muted-foreground">
              <span className="font-medium text-foreground">{siteConfig.name}</span>
              <span aria-hidden>·</span>
              <time dateTime={toISODate(post.date)}>{formatDate(post.date)}</time>
              <span aria-hidden>·</span>
              <span>{post.readingTime}</span>
            </div>
          </FadeIn>

          {post.cover && (
            <FadeIn delay={0.1} className="relative mt-10 aspect-[16/9] overflow-hidden rounded-2xl border border-border">
              <Image
                src={post.cover}
                alt=""
                fill
                unoptimized
                priority
                className="object-cover"
              />
            </FadeIn>
          )}

          <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_220px]">
            <FadeIn delay={0.15} className="min-w-0">
              <div
                className="prose prose-neutral max-w-none dark:prose-invert prose-headings:font-display prose-headings:scroll-mt-24 prose-pre:rounded-xl"
                dangerouslySetInnerHTML={{ __html: post.html }}
              />
            </FadeIn>

            {post.headings.length > 0 && (
              <FadeIn delay={0.2} className="hidden lg:block">
                <div className="sticky top-24 rounded-2xl border border-border bg-card/40 p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    On this page
                  </p>
                  <ul className="mt-3 space-y-2 text-sm">
                    {post.headings.map((heading) => (
                      <li
                        key={heading.slug}
                        className={heading.depth === 3 ? "pl-3" : ""}
                      >
                        <a
                          href={`#${heading.slug}`}
                          className="text-muted-foreground transition-colors hover:text-primary"
                        >
                          {heading.text}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            )}
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="section bg-card/20 pt-0">
          <div className="container">
            <h2 className="font-display text-xl font-bold">Related articles</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {related.map((relatedPost) => (
                <PostCard key={relatedPost.slug} post={relatedPost} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaSection />
    </>
  );
}
