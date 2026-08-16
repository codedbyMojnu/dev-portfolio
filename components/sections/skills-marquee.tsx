import { skills } from "@/lib/constants";

const flatSkills = skills.flatMap((group) => group.items);
const loopSkills = [...flatSkills, ...flatSkills];

export function SkillsMarquee() {
  return (
    <section className="border-y border-border/60 bg-card/30 py-8">
      <div className="mask-fade-x overflow-hidden">
        <div className="flex w-max animate-marquee gap-10 hover:[animation-play-state:paused]">
          {loopSkills.map((skill, i) => (
            <span
              key={`${skill}-${i}`}
              className="flex items-center gap-2 whitespace-nowrap text-sm font-medium text-muted-foreground"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
