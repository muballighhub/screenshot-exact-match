import { ArrowDown, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HeroVisual } from "@/components/HeroVisual";

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative overflow-hidden">
      <div aria-hidden="true" className="bg-grid mask-fade pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="drift pointer-events-none absolute -left-40 top-24 size-[28rem] rounded-full bg-primary/15 blur-3xl"
      />

      <div className="container-page relative grid items-center gap-10 pb-16 pt-28 sm:pt-32 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-8 lg:pb-24 lg:pt-40">
        <div>
          <p className="inline-flex items-center gap-2.5 rounded-full border border-border bg-surface/70 px-3.5 py-1.5 text-xs font-medium tracking-wide text-muted-foreground">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-cyan" />
            AI Solutions &amp; Business Transformation
          </p>

          <h1
            id="hero-title"
            className="mt-6 text-[2.6rem] font-semibold leading-[1.02] text-foreground sm:text-6xl lg:text-[4.5rem]"
          >
            Make business work <span className="text-gradient">smarter.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            We help businesses simplify operations with AI consulting, custom AI agents and
            intelligent automation.
          </p>

          <ul className="mt-6 flex flex-col gap-2 text-sm font-medium text-foreground sm:flex-row sm:flex-wrap sm:gap-x-6">
            {["Less repetitive work.", "Better processes.", "More room to grow."].map((line) => (
              <li key={line} className="flex items-center gap-2.5">
                <span aria-hidden="true" className="h-px w-4 bg-cyan" />
                {line}
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="hero" size="xl">
              <a href="#contact">
                Contact Our Team
                <ArrowRight />
              </a>
            </Button>
            <Button asChild variant="outlineLight" size="xl">
              <a href="#services">
                Explore Our Services
                <ArrowDown />
              </a>
            </Button>
          </div>
        </div>

        <div className="mx-auto w-full max-w-md lg:max-w-none">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}
