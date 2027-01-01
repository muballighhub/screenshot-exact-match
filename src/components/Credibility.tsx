import { Crosshair, ShieldCheck, Target, type LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";

/**
 * NeuralEdge is an emerging company, so this section states working
 * principles rather than proof. When genuine testimonials, client logos or
 * results exist, add them below the principles: nothing here is invented.
 */
const principles: { title: string; icon: LucideIcon }[] = [
  { title: "Built around real business needs.", icon: Target },
  { title: "Designed for practical outcomes.", icon: Crosshair },
  { title: "Focused on responsible implementation.", icon: ShieldCheck },
];

export function Credibility() {
  return (
    <section aria-labelledby="principles-title" className="py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          id="principles-title"
          eyebrow="Our principles"
          title="How we approach every project."
        />

        <ul className="mt-12 grid overflow-hidden rounded-2xl border border-border lg:mt-16 lg:grid-cols-3">
          {principles.map(({ title, icon: Icon }, i) => (
            <li
              key={title}
              className="reveal flex items-start gap-5 border-b border-border bg-card/60 p-7 last:border-b-0 sm:p-9 lg:flex-col lg:border-b-0 lg:border-r lg:last:border-r-0"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-primary-glow/60 text-cyan">
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <div>
                <p aria-hidden="true" className="font-display text-xs tracking-[0.24em] text-muted-foreground">
                  PRINCIPLE 0{i + 1}
                </p>
                <h3 className="mt-2 text-xl font-semibold leading-snug text-foreground">{title}</h3>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
