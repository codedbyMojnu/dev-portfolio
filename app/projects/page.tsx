import type { Metadata } from "next";
import Link from "next/link";
import { getAllProjects } from "@/lib/markdown";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProjectCard } from "@/components/projects/project-card";
import { StaggerGroup, StaggerItem } from "@/components/motion/stagger";
import { CtaSection } from "@/components/sections/cta-section";
import { buildMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata: Metadata = buildMetadata({
  title: "Projects",
  description:
    "SaaS products, marketing sites and open-source tools built with React, Next.js and Tailwind CSS.",
  path: "/projects",
});

interface ProjectsPageProps {
  searchParams: Promise<{ tag?: string }>;
}

export default async function ProjectsPage({ searchParams }: ProjectsPageProps) {
  const { tag } = await searchParams;
  const allProjects = getAllProjects();

  const tags = Array.from(new Set(allProjects.flatMap((p) => p.tags))).sort();
  const filtered = tag
    ? allProjects.filter((p) => p.tags.includes(tag))
    : allProjects;

  return (
    <>
      <section className="section pt-16">
        <div className="container">
          <SectionHeading
            eyebrow="Portfolio"
            title="Projects"
            description="A selection of SaaS products, marketing sites, dashboards and open-source tools I've designed and built."
          />

          <div className="mt-10 flex flex-wrap gap-2">
            <Link
              href="/projects"
              className={cn(
                "badge transition-colors",
                !tag && "border-primary/60 bg-primary/10 text-primary"
              )}
            >
              All ({allProjects.length})
            </Link>
            {tags.map((t) => (
              <Link
                key={t}
                href={`/projects?tag=${encodeURIComponent(t)}`}
                className={cn(
                  "badge transition-colors",
                  tag === t && "border-primary/60 bg-primary/10 text-primary"
                )}
              >
                {t}
              </Link>
            ))}
          </div>

          {filtered.length > 0 ? (
            <StaggerGroup className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((project) => (
                <StaggerItem key={project.slug}>
                  <ProjectCard project={project} />
                </StaggerItem>
              ))}
            </StaggerGroup>
          ) : (
            <p className="mt-16 text-center text-muted-foreground">
              No projects tagged &ldquo;{tag}&rdquo; yet.
            </p>
          )}
        </div>
      </section>
      <CtaSection />
    </>
  );
}
