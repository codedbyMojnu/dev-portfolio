import { ArrowRight, MapPin, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StaggerGroup, StaggerItem } from "@/components/motion/stagger";
import { siteConfig } from "@/lib/constants";

const stats = [
  { label: "Years building for the web", value: "3+" },
  { label: "Shipped projects", value: "10+" },
  { label: "Open-source stars", value: "34+" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Decorative background — pure CSS, zero client JS */}
      <div
        className="absolute inset-0 bg-grid-pattern bg-grid mask-fade-x opacity-60"
        aria-hidden
      />
      <div className="absolute inset-0 bg-radial-fade" aria-hidden />
      <div
        className="absolute -left-24 top-10 h-72 w-72 animate-blob rounded-full bg-primary/30 blur-3xl"
        aria-hidden
      />
      <div
        className="absolute -right-16 top-40 h-80 w-80 animate-blob rounded-full bg-accent/25 blur-3xl [animation-delay:4s]"
        aria-hidden
      />

      <div className="container relative pb-20 pt-16 sm:pt-24 lg:pb-28 lg:pt-32">
        <StaggerGroup className="mx-auto max-w-3xl text-center">
          <StaggerItem>
            <div className="badge mx-auto">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              Available for freelance &amp; full-time roles
            </div>
          </StaggerItem>

          <StaggerItem>
            <h1 className="mt-6 text-balance font-display text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
              Frontend developer crafting{" "}
              <span className="text-gradient">fast, accessible</span>{" "}
              interfaces.
            </h1>
          </StaggerItem>

          <StaggerItem>
            <p className="mx-auto mt-6 max-w-xl text-balance text-base leading-relaxed text-muted-foreground sm:text-lg">
              I&apos;m {siteConfig.name}, a frontend web developer building
              performant, animated, SEO-friendly products with React, Next.js
              and Tailwind CSS.
            </p>
          </StaggerItem>

          <StaggerItem>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Button href="/projects">
                View my work
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button href="/contact" variant="secondary">
                Get in touch
              </Button>
            </div>
          </StaggerItem>

          <StaggerItem>
            <p className="mt-6 flex items-center justify-center gap-1.5 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" />
              {siteConfig.location}
            </p>
          </StaggerItem>
        </StaggerGroup>

        <StaggerGroup className="mx-auto mt-16 grid max-w-2xl grid-cols-3 gap-4 border-t border-border/60 pt-10">
          {stats.map((stat) => (
            <StaggerItem key={stat.label} className="text-center">
              <p className="font-display text-2xl font-bold sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                {stat.label}
              </p>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
