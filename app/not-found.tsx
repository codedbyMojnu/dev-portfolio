import { ArrowLeft, Compass } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/motion/fade-in";

export default function NotFound() {
  return (
    <section className="section flex min-h-[70vh] items-center pt-16">
      <div className="container">
        <FadeIn className="mx-auto max-w-md text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Compass className="h-7 w-7" />
          </div>
          <p className="mt-6 font-display text-6xl font-bold text-gradient">404</p>
          <h1 className="mt-3 font-display text-2xl font-bold">
            This page wandered off.
          </h1>
          <p className="mt-3 text-muted-foreground">
            The page you&apos;re looking for doesn&apos;t exist or may have
            moved. Let&apos;s get you back on track.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="/">
              <ArrowLeft className="h-4 w-4" /> Back home
            </Button>
            <Button href="/contact" variant="secondary">
              Contact me
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
