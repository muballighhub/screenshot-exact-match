import { ArrowRight, ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  contactEmail,
  contactWhatsApp,
  mailtoUrl,
  primaryContactUrl,
  whatsappUrl,
} from "@/lib/contact";

const channels = [
  {
    label: "WhatsApp",
    value: contactWhatsApp,
    href: whatsappUrl,
    icon: MessageCircle,
    external: true,
    hint: "Opens a chat with a message ready to send",
  },
  {
    label: "Email",
    value: contactEmail,
    href: mailtoUrl,
    icon: Mail,
    external: false,
    hint: "Opens your email app",
  },
];

export function FinalCTA() {
  const primaryIsExternal = primaryContactUrl?.startsWith("http") ?? false;

  return (
    <section id="contact" aria-labelledby="contact-title" className="py-20 sm:py-28">
      <div className="container-page">
        <div className="reveal relative overflow-hidden rounded-3xl border border-primary-glow/50 bg-linear-to-b from-primary/35 via-card to-background px-6 py-16 text-center shadow-card sm:px-12 sm:py-24">
          <div aria-hidden="true" className="bg-grid mask-fade pointer-events-none absolute inset-0" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-40 left-1/2 size-[30rem] -translate-x-1/2 rounded-full bg-primary/40 blur-3xl"
          />

          <div className="relative mx-auto max-w-3xl">
            <p className="flex items-center justify-center gap-3 text-xs font-medium uppercase tracking-[0.24em] text-cyan">
              <span aria-hidden="true" className="h-px w-8 bg-cyan/60" />
              Contact
              <span aria-hidden="true" className="h-px w-8 bg-cyan/60" />
            </p>
            <h2
              id="contact-title"
              className="mt-6 text-4xl font-semibold leading-[1.05] text-foreground sm:text-5xl lg:text-6xl"
            >
              Ready to make business <span className="text-gradient">easier?</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Let's identify what's slowing your business down and explore how intelligent
              technology can help.
            </p>

            {primaryContactUrl ? (
              <Button asChild variant="hero" size="xl" className="mt-9 h-14 w-full px-8 sm:w-auto">
                <a
                  href={primaryContactUrl}
                  {...(primaryIsExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  Start a Conversation
                  <ArrowRight />
                </a>
              </Button>
            ) : null}
            <p className="mt-5 text-sm text-muted-foreground">
              No complicated process. Just a conversation about your business.
            </p>
          </div>

          <ul className="relative mx-auto mt-12 grid max-w-3xl grid-cols-1 gap-4 text-left sm:grid-cols-2">
            {channels.map(({ label, value, href, icon: Icon, external, hint }) => {
              const body = (
                <>
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-border bg-background text-cyan">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                      {label}
                    </span>
                    <span className="mt-1 block wrap-anywhere font-display text-base sm:text-lg font-medium text-foreground">
                      {value || "Details coming soon"}
                    </span>
                    {href ? (
                      <span className="mt-1 block text-sm text-muted-foreground">{hint}</span>
                    ) : null}
                  </span>
                  {href ? (
                    <ArrowUpRight
                      aria-hidden="true"
                      className="hidden size-5 shrink-0 text-muted-foreground transition-all sm:block group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan"
                    />
                  ) : null}
                </>
              );
              const base =
                "flex h-full items-start gap-4 rounded-2xl border border-border bg-background/70 p-5 backdrop-blur-sm";
              return (
                <li key={label} className="min-w-0">
                  {href ? (
                    <a
                      href={href}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className={`group ${base} transition-colors hover:border-primary-glow`}
                    >
                      {body}
                    </a>
                  ) : (
                    <div className={base}>{body}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
