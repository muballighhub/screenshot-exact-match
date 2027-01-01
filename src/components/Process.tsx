import { SectionHeading } from "@/components/SectionHeading";

const steps = [
  {
    number: "01",
    title: "Understand",
    description:
      "We learn how your business operates, identify challenges and find opportunities for improvement.",
  },
  {
    number: "02",
    title: "Build",
    description: "We design and implement a solution around your processes, tools and goals.",
  },
  {
    number: "03",
    title: "Evolve",
    description: "We support, monitor and improve your solution as your business grows.",
  },
];

export function Process() {
  return (
    <section id="how-we-work" aria-labelledby="process-title" className="py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          id="process-title"
          eyebrow="How we work"
          title="From business problem to intelligent solution."
        />

        <ol className="relative mt-12 grid gap-10 lg:mt-20 lg:grid-cols-3 lg:gap-8">
          {/* Connecting line: vertical on small screens, horizontal on large ones. */}
          <span
            aria-hidden="true"
            className="absolute bottom-6 left-6 top-6 w-px bg-linear-to-b from-primary-glow via-cyan to-transparent lg:inset-x-0 lg:bottom-auto lg:left-6 lg:right-[16%] lg:top-6 lg:h-px lg:w-auto lg:bg-linear-to-r"
          />
          {steps.map((step) => (
            <li key={step.number} className="reveal relative pl-20 lg:pl-0 lg:pr-6">
              <span className="absolute left-0 top-0 flex size-12 items-center justify-center rounded-full border border-primary-glow bg-background font-display text-sm font-semibold text-cyan shadow-glow lg:static">
                {step.number}
              </span>
              <h3 className="text-2xl font-semibold uppercase tracking-[0.08em] text-foreground lg:mt-8">
                {step.title}
              </h3>
              <p className="mt-3 max-w-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
