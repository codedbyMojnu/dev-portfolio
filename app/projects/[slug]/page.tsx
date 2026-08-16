import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import { getAllProjects, getProjectBySlug } from "@/lib/markdown";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/motion/fade-in";
import { CtaSection } from "@/components/sections/cta-section";
import { JsonLd } from "@/components/seo/json-ld";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/constants";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return {};

  return buildMetadata({
    title: project.title,
    description: project.description,
    path: `/projects/${project.slug}`,
    type: "article",
    tags: project.tags,
  });
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.description,
    creator: { "@type": "Person", name: siteConfig.name },
    url: `${siteConfig.url}/projects/${project.slug}`,
    keywords: project.tags.join(", "),
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <article className="section pt-16">
        <div className="container max-w-3xl">
          <FadeIn>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" /> All projects
            </Link>

            <div className="mt-6 flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <Badge key={tag}>{tag}</Badge>
              ))}
            </div>

            <h1 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              {project.title}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              {project.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              {project.liveUrl && (
                <Button href={project.liveUrl} size="sm">
                  Visit live site <ArrowUpRight className="h-3.5 w-3.5" />
                </Button>
              )}
              {project.repoUrl && (
                <Button href={project.repoUrl} variant="secondary" size="sm">
                  <Github className="h-3.5 w-3.5" /> View source
                </Button>
              )}
            </div>
          </FadeIn>

          <FadeIn delay={0.1} className="relative mt-10 aspect-[16/9] overflow-hidden rounded-2xl border border-border">
            <Image
              src={project.cover || "/images/covers/cover-01.svg"}
              alt=""
              fill
              unoptimized
              className="object-cover"
              priority
            />
          </FadeIn>

          <FadeIn delay={0.15} className="mt-10 flex flex-wrap gap-2 border-y border-border/60 py-6">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md bg-muted px-2.5 py-1.5 text-xs font-medium text-muted-foreground"
              >
                {tech}
              </span>
            ))}
          </FadeIn>

          <FadeIn delay={0.2}>
            <div
              className="prose prose-neutral mt-10 max-w-none dark:prose-invert prose-headings:font-display prose-headings:scroll-mt-24"
              dangerouslySetInnerHTML={{ __html: project.html }}
            />
          </FadeIn>
        </div>
      </article>
      <CtaSection />
    </>
  );
}
