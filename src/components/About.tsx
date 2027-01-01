import { SectionHeading } from "@/components/SectionHeading";
import { siteConfig } from "@/config/siteConfig";

export function About() {
  const words = siteConfig.brandStatement.split(" ");

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative overflow-hidden border-t border-border bg-surface py-20 sm:py-28"
    >
      <div className="container-page grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-20">
        <SectionHeading
          id="about-title"
          eyebrow="About NeuralEdge"
          title="Technology should make things easier, not more complicated."
        />

        <div className="reveal space-y-5 text-lg leading-relaxed text-muted-foreground lg:pt-12">
          <p className="text-foreground">
            We believe AI should solve real problems, not add another layer of complexity.
          </p>
          <p>
            That's why we focus on understanding your business first, building around your needs
            and delivering solutions with practical value.
          </p>
        </div>
      </div>

      <div className="container-page mt-14 lg:mt-20">
        <p
          aria-label={siteConfig.brandStatement}
          className="reveal flex flex-col gap-x-8 gap-y-1 border-t border-border pt-10 font-display text-4xl font-semibold leading-tight tracking-tight sm:text-6xl lg:flex-row lg:text-7xl"
        >
          {words.map((word, i) => (
            <span
              key={word}
              aria-hidden="true"
              className={i === words.length - 1 ? "text-gradient" : "text-foreground"}
            >
              {word}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
