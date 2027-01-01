import { ContactForm } from "@/components/ContactForm";

export function FinalCTA() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="py-20 sm:py-28">
      <div className="container-page">
        <div className="reveal relative overflow-hidden rounded-3xl border border-primary-glow/30 bg-linear-to-b from-primary/10 via-card to-card px-6 py-14 shadow-card sm:px-12 sm:py-20">
          <div aria-hidden="true" className="bg-grid mask-fade pointer-events-none absolute inset-0" />

          <div className="relative grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-center lg:gap-16">
            <div>
              <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.24em] text-cyan">
                <span aria-hidden="true" className="h-px w-8 bg-cyan/60" />
                Contact
              </p>
              <h2
                id="contact-title"
                className="mt-6 text-4xl font-semibold leading-[1.08] text-foreground sm:text-5xl"
              >
                Ready to make business <span className="text-gradient">easier?</span>
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
                Let's identify what's slowing your business down and explore how intelligent
                technology can help.
              </p>
              <p className="mt-5 text-sm font-medium text-foreground">
                No complicated process. Just a conversation about your business.
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-card p-6 shadow-card sm:p-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
