import { Mail } from "lucide-react";
import { Logo } from "@/components/Logo";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { siteConfig } from "@/config/siteConfig";
import { mailtoUrl, whatsappUrl } from "@/lib/contact";

const linkClass = "text-muted-foreground transition-colors hover:text-foreground";
const iconLinkClass =
  "flex size-11 items-center justify-center rounded-xl border border-border bg-card text-foreground transition-colors hover:border-primary-glow hover:text-primary";
const headingClass = "text-xs font-semibold uppercase tracking-[0.22em] text-foreground";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="container-page grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,1fr))] lg:py-20">
        <div>
          <a href="#home" aria-label={`${siteConfig.name} home`} className="inline-block">
            <Logo />
          </a>
          <p className="mt-5 max-w-xs font-display text-lg leading-snug text-foreground">
            {siteConfig.tagline}
          </p>
        </div>

        <div>
          <h2 className={headingClass}>Services</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {siteConfig.footerServices.map((service) => (
              <li key={service}>
                <a href="#services" className={linkClass}>
                  {service}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Footer">
          <h2 className={headingClass}>Navigation</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {siteConfig.footerNav.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className={linkClass}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={headingClass}>Contact</h2>
          <ul className="mt-5 flex gap-3">
            {whatsappUrl ? (
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Message us on WhatsApp"
                  className={iconLinkClass}
                >
                  <WhatsAppIcon className="size-5" />
                </a>
              </li>
            ) : null}
            {mailtoUrl ? (
              <li>
                <a href={mailtoUrl} aria-label="Send us an email" className={iconLinkClass}>
                  <Mail aria-hidden="true" className="size-5" />
                </a>
              </li>
            ) : null}
          </ul>
          <a href="#contact" className={`mt-4 inline-block text-sm ${linkClass}`}>
            Send us a message
          </a>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="container-page flex flex-col gap-2 py-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>{siteConfig.copyright}</p>
          <p className="font-display tracking-wide">{siteConfig.brandStatement}</p>
        </div>
      </div>
    </footer>
  );
}
