import { Hero } from "@/components/sections/hero";
import { SkillsMarquee } from "@/components/sections/skills-marquee";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { ExperienceTimeline } from "@/components/sections/experience-timeline";
import { LatestPosts } from "@/components/sections/latest-posts";
import { CtaSection } from "@/components/sections/cta-section";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({ path: "/" });

export default function HomePage() {
  return (
    <>
      <Hero />
      <SkillsMarquee />
      <FeaturedProjects />
      <ExperienceTimeline />
      <LatestPosts />
      <CtaSection />
    </>
  );
}
