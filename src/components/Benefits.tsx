import { Clock, Gauge, MessagesSquare, Network, type LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { cn } from "@/lib/utils";

interface Benefit {
  title: string;
  description: string;
  icon: LucideIcon;
  /** Grid span and the treatment that sets this block apart. */
  className: string;
  decoration: string;
  iconClassName: string;
}

const benefits: Benefit[] = [
  {
    title: "Save valuable time",
    description: "Reduce repetitive tasks and free your team to focus on important work.",
    icon: Clock,
    className: "lg:col-span-7 border-primary-glow/50 bg-linear-to-br from-primary/30 via-card to-card",
    decoration: "bg-grid opacity-40",
    iconClassName: "bg-primary text-primary-foreground",
  },
  {
    title: "Improve efficiency",
    description: "Create smoother processes with fewer unnecessary manual steps.",
    icon: Gauge,
    className: "lg:col-span-5 border-border bg-card",
    decoration: "bg-dots opacity-60",
    iconClassName: "border border-border bg-background text-cyan",
  },
  {
    title: "Stay responsive",
    description: "Make customer communication and follow-ups more consistent.",
    icon: MessagesSquare,
    className: "lg:col-span-5 border-border bg-background",
    decoration: "",
    iconClassName: "border border-primary-glow/60 bg-card text-primary-glow",
  },
  {
    title: "Work smarter",
    description: "Connect your tools and make better use of your business information.",
    icon: Network,
    className: "lg:col-span-7 border-cyan/40 bg-linear-to-tl from-cyan/15 via-surface to-surface",
    decoration: "",
    iconClassName: "bg-cyan text-background",
  },
];

export function Benefits() {
  return (
    <section aria-labelledby="benefits-title" className="border-y border-border bg-surface py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          id="benefits-title"
          eyebrow="Benefits"
          title="More than technology. Better ways to work."
        />

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-12">
          {benefits.map(({ title, description, icon: Icon, className, decoration, iconClassName }, i) => (
            <li
              key={title}
              className={cn(
                "reveal relative overflow-hidden rounded-2xl border p-7 sm:p-8",
                className,
              )}
            >
              {decoration ? (
                <div
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute inset-y-0 right-0 w-1/2 [mask-image:linear-gradient(to_left,black,transparent)]",
                    decoration,
                  )}
                />
              ) : null}
              <div className="relative flex items-center justify-between">
                <span
                  className={cn("flex size-12 items-center justify-center rounded-xl", iconClassName)}
                >
                  <Icon aria-hidden="true" className="size-5.5" />
                </span>
                <span aria-hidden="true" className="font-display text-sm tracking-widest text-muted-foreground">
                  0{i + 1} / 04
                </span>
              </div>
              <h3 className="relative mt-10 text-xl font-semibold uppercase tracking-[0.06em] text-foreground sm:text-2xl">
                {title}
              </h3>
              <p className="relative mt-3 max-w-md leading-relaxed text-muted-foreground">
                {description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
