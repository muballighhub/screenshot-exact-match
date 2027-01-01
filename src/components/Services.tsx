import { Compass, Sparkles, Workflow, type LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";

interface Service {
  number: string;
  label: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

const services: Service[] = [
  {
    number: "01",
    label: "AI Consulting",
    title: "Know where AI can make a difference.",
    description:
      "We help you identify opportunities, improve existing processes and find practical ways to introduce AI into your business.",
    icon: Compass,
  },
  {
    number: "02",
    label: "Custom AI Agents",
    title: "Give repetitive tasks a smarter way forward.",
    description:
      "We build AI agents designed around your business needs, helping handle enquiries, support workflows and assist your team.",
    icon: Sparkles,
  },
  {
    number: "03",
    label: "Business Automation",
    title: "Make your processes work together.",
    description:
      "We connect your business tools and automate repetitive tasks so your team can spend less time on manual work.",
    icon: Workflow,
  },
];

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          id="services-title"
          eyebrow="Services"
          title="Practical AI. Real business solutions."
        >
          <p>
            We help you understand where AI fits, build the right solutions and make your business
            processes easier.
          </p>
        </SectionHeading>

        <ul className="mt-12 grid gap-5 lg:mt-16 lg:grid-cols-3">
          {services.map(({ number, label, title, description, icon: Icon }) => (
            <li key={number} className="reveal">
              <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary-glow/70 hover:shadow-card sm:p-8">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-linear-to-r from-primary-glow to-cyan transition-transform duration-500 group-hover:scale-x-100"
                />
                <div className="flex items-start justify-between">
                  <span className="flex size-12 items-center justify-center rounded-xl border border-border bg-background text-cyan transition-colors duration-300 group-hover:border-primary-glow group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon aria-hidden="true" className="size-5.5" />
                  </span>
                  <span
                    aria-hidden="true"
                    className="font-display text-5xl font-semibold leading-none text-border transition-colors duration-300 group-hover:text-primary-glow/50"
                  >
                    {number}
                  </span>
                </div>
                <p className="mt-9 text-xs font-semibold uppercase tracking-[0.22em] text-cyan">
                  {label}
                </p>
                <h3 className="mt-3 text-2xl font-semibold leading-snug text-foreground">
                  {title}
                </h3>
                <p className="mt-4 leading-relaxed text-muted-foreground">{description}</p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
