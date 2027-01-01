import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function PricingCTA() {
  return (
    <section aria-labelledby="pricing-title" className="pb-20 sm:pb-28">
      <div className="container-page">
        <div className="reveal relative overflow-hidden rounded-3xl border border-border bg-card p-8 sm:p-12 lg:p-16">
          <div
            aria-hidden="true"
            className="bg-dots pointer-events-none absolute inset-y-0 right-0 w-2/3 opacity-70 [mask-image:linear-gradient(to_left,black,transparent)]"
          />
          <div className="relative grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16">
            <div className="max-w-2xl">
              <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.24em] text-cyan">
                <span aria-hidden="true" className="h-px w-8 bg-cyan/60" />
                Your project
              </p>
              <h2
                id="pricing-title"
                className="mt-5 text-3xl font-semibold leading-[1.1] text-foreground sm:text-4xl lg:text-5xl"
              >
                Every business works differently.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
                Your processes, tools and goals are unique. Let's understand your requirements and
                explore the right solution for your business.
              </p>
            </div>
            <Button asChild variant="hero" size="xl" className="w-full sm:w-auto">
              <a href="#contact">
                Discuss Your Project
                <ArrowRight />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
