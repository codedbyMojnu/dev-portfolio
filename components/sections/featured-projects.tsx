import { getFeaturedProjects } from "@/lib/markdown";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { ProjectCard } from "@/components/projects/project-card";
import { StaggerGroup, StaggerItem } from "@/components/motion/stagger";
import { ArrowRight } from "lucide-react";

export function FeaturedProjects() {
  const projects = getFeaturedProjects(3);

  return (
    <section className="section">
      <div className="container">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Selected work"
            title="Projects I've shipped"
            description="A mix of SaaS products, marketing sites and open-source tools — built end to end or as the lead frontend engineer."
          />
          <Button href="/projects" variant="secondary" size="sm" className="hidden sm:inline-flex">
            All projects <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        <StaggerGroup className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <StaggerItem key={project.slug}>
              <ProjectCard project={project} />
            </StaggerItem>
          ))}
        </StaggerGroup>

        <div className="mt-10 flex justify-center sm:hidden">
          <Button href="/projects" variant="secondary" size="sm">
            All projects <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
