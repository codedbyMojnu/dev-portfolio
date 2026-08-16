import { ArrowRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/motion/fade-in";
import { siteConfig } from "@/lib/constants";

export function CtaSection() {
  return (
    <section className="section">
      <div className="container">
        <FadeIn className="card-surface relative overflow-hidden px-8 py-16 text-center sm:px-16">
          <div className="absolute inset-0 bg-radial-fade" aria-hidden />
          <div
            className="absolute -left-10 -top-10 h-56 w-56 animate-blob rounded-full bg-primary/25 blur-3xl"
            aria-hidden
          />
          <div
            className="absolute -bottom-10 -right-10 h-56 w-56 animate-blob rounded-full bg-accent/25 blur-3xl [animation-delay:3s]"
            aria-hidden
          />

          <div className="relative">
            <h2 className="mx-auto max-w-xl text-balance font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Have a project in mind? Let&apos;s build something{" "}
              <span className="text-gradient">people actually enjoy using.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-md text-balance text-muted-foreground">
              I&apos;m currently available for freelance work and full-time
              opportunities.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button href="/contact">
                Start a conversation <ArrowRight className="h-4 w-4" />
              </Button>
              <Button href={`mailto:${siteConfig.email}`} variant="secondary">
                <Mail className="h-4 w-4" />
                {siteConfig.email}
              </Button>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
