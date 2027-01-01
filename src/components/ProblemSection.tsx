import { ArrowRight, Check, X } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";

const oldWay = [
  "Repetitive tasks handled manually.",
  "Customer enquiries falling through the cracks.",
  "Time wasted switching between tools.",
  "Processes that depend on constant human attention.",
];

const smarterWay = [
  "Automated everyday processes.",
  "Faster, more consistent customer responses.",
  "Connected business tools.",
  "Intelligent systems supporting your team.",
];

export function ProblemSection() {
  return (
    <section aria-labelledby="problem-title" className="border-t border-border bg-surface py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          id="problem-title"
          eyebrow="The problem"
          title="Your business should be moving forward, not stuck doing repetitive work."
        >
          <p>
            Manual processes, disconnected tools and repetitive tasks take time away from the work
            that matters.
          </p>
          <p className="font-medium text-foreground">There is a smarter way to operate.</p>
        </SectionHeading>

        <div className="relative mt-12 grid gap-5 lg:mt-16 lg:grid-cols-2 lg:gap-14">
          <div className="reveal rounded-2xl border border-dashed border-border bg-background/50 p-6 sm:p-9">
            <h3 className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
              The old way
            </h3>
            <ul className="mt-7 space-y-5">
              {oldWay.map((item) => (
                <li key={item} className="flex items-start gap-4 text-muted-foreground">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border border-border">
                    <X aria-hidden="true" className="size-3.5" />
                  </span>
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 z-10 hidden size-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-surface text-cyan lg:flex"
          >
            <ArrowRight className="size-5" />
          </div>

          <div className="reveal relative overflow-hidden rounded-2xl border border-primary-glow/60 bg-card p-6 shadow-card sm:p-9">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 size-64 rounded-full bg-primary/25 blur-3xl"
            />
            <h3 className="relative text-xs font-semibold uppercase tracking-[0.24em] text-cyan">
              A smarter way
            </h3>
            <ul className="relative mt-7 space-y-5">
              {smarterWay.map((item) => (
                <li key={item} className="flex items-start gap-4 text-foreground">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Check aria-hidden="true" className="size-3.5" />
                  </span>
                  <span className="font-medium leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
