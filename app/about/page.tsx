import type { Metadata } from "next";
import Image from "next/image";
import { Download, Briefcase } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FadeIn } from "@/components/motion/fade-in";
import { StaggerGroup, StaggerItem } from "@/components/motion/stagger";
import { ExperienceTimeline } from "@/components/sections/experience-timeline";
import { CtaSection } from "@/components/sections/cta-section";
import { skills, siteConfig } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About",
  description:
    "Frontend web developer specializing in React.js, Next.js and Tailwind CSS — the story, the stack, and how I approach building for the web.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <section className="section pt-16">
        <div className="container grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:items-center">
          <FadeIn>
            <div className="relative mx-auto aspect-square w-full max-w-sm overflow-hidden rounded-2xl border border-border">
              <Image
                src="/images/covers/cover-04.svg"
                alt={`${siteConfig.name} — ${siteConfig.role}`}
                fill
                unoptimized
                className="object-cover"
              />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-background/80 to-transparent p-6">
                <div>
                  <p className="font-display text-xl font-bold text-foreground">
                    {siteConfig.name}
                  </p>
                  <p className="text-sm text-muted-foreground">{siteConfig.role}</p>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              About me
            </p>
            <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
              I turn designs and ideas into fast, reliable web products.
            </h1>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>
                I&apos;m a Computer Science & Engineering graduate and frontend
                web developer based in {siteConfig.location}. My core stack is
                React.js, Next.js, TypeScript and Tailwind CSS — I care about
                building interfaces that are fast by default, accessible
                without being asked, and maintainable by whoever touches the
                codebase after me.
              </p>
              <p>
                Alongside client and product work, I run a few of my own
                projects: a Bengali EdTech exam-prep platform, a creator
                monetization tool, and an open-source Bengali React
                documentation site with a genuine community around it. That
                mix — shipping for clients and maintaining my own
                products — keeps me honest about what &quot;done&quot;
                actually means.
              </p>
              <p>
                Outside of code, I spend a lot of time thinking about Bengali
                typography and publishing workflows, and mentoring junior
                developers who are just getting comfortable with React.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={siteConfig.resumeUrl} external>
                <Download className="h-4 w-4" /> Download résumé
              </Button>
              <Button href="/contact" variant="secondary">
                <Briefcase className="h-4 w-4" /> Work with me
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="section bg-card/20">
        <div className="container">
          <SectionHeading
            eyebrow="Toolbox"
            title="Skills & technologies"
            description="The tools I reach for daily, grouped by where they sit in the stack."
          />
          <StaggerGroup className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map((group) => (
              <StaggerItem key={group.category} className="card-surface p-6">
                <h3 className="font-display text-sm font-semibold text-primary">
                  {group.category}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <Badge key={item}>{item}</Badge>
                  ))}
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <ExperienceTimeline />
      <CtaSection />
    </>
  );
}
