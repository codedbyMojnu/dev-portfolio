import { Briefcase, GraduationCap } from "lucide-react";
import { education, experience } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/section-heading";
import { FadeIn } from "@/components/motion/fade-in";

export function ExperienceTimeline() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Career"
          title="Experience & education"
          description="Where I've worked, what I owned, and how I got here."
        />

        <div className="mt-14 grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div className="relative space-y-10 border-l border-border pl-8">
            {experience.map((item, i) => (
              <FadeIn key={item.company} delay={i * 0.08} className="relative">
                <span className="absolute -left-[calc(2rem+5px)] top-1.5 flex h-3 w-3 items-center justify-center rounded-full bg-primary ring-4 ring-primary/20" />
                <div className="flex flex-wrap items-center gap-2">
                  <Briefcase className="h-4 w-4 text-primary" />
                  <h3 className="font-display text-lg font-bold">{item.role}</h3>
                </div>
                <p className="mt-1 text-sm font-medium text-muted-foreground">
                  {item.company} · {item.location}
                </p>
                <p className="text-xs uppercase tracking-wide text-primary/80">
                  {item.period}
                </p>
                <ul className="mt-3 space-y-2">
                  {item.points.map((point) => (
                    <li
                      key={point}
                      className="flex gap-2 text-sm leading-relaxed text-muted-foreground"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted-foreground" />
                      {point}
                    </li>
                  ))}
                </ul>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.1} className="card-surface h-fit p-6">
            <div className="flex items-center gap-2">
              <GraduationCap className="h-4 w-4 text-primary" />
              <h3 className="font-display text-lg font-bold">Education</h3>
            </div>
            <div className="mt-4 space-y-4">
              {education.map((item) => (
                <div key={item.degree}>
                  <p className="font-semibold">{item.degree}</p>
                  <p className="text-sm text-muted-foreground">{item.school}</p>
                  <p className="text-xs uppercase tracking-wide text-primary/80">
                    {item.period}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
