import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/Logo";
import { siteConfig } from "@/config/siteConfig";
import { useScrollState } from "@/hooks/use-scroll-state";
import { cn } from "@/lib/utils";

const sectionIds = siteConfig.nav.map((item) => item.id);

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { scrolled, active } = useScrollState(sectionIds);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300",
        open
          ? "border-border bg-background"
          : scrolled
            ? "border-border bg-background/85 backdrop-blur-md"
            : "border-transparent bg-transparent",
      )}
    >
      <div className="container-page flex h-16 items-center justify-between gap-6 lg:h-18">
        <a href="#home" aria-label={`${siteConfig.name} home`} onClick={() => setOpen(false)}>
          <Logo />
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {siteConfig.nav.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "relative rounded-md px-3.5 py-2 text-sm transition-colors",
                      isActive
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-x-3.5 -bottom-0.5 h-px bg-cyan transition-opacity duration-300",
                        isActive ? "opacity-100" : "opacity-0",
                      )}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild variant="hero" className="hidden h-10 rounded-lg px-5 sm:inline-flex">
            <a href="#contact">Contact Our Team</a>
          </Button>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-lg border border-border bg-surface/70 text-foreground transition-colors hover:border-primary-glow lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border bg-background lg:hidden"
      >
        <nav aria-label="Mobile" className="container-page py-4">
          <ul className="flex flex-col">
            {siteConfig.nav.map((item, index) => {
              const isActive = active === item.id;
              return (
                <li key={item.id} className="border-b border-border/60 last:border-b-0">
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? "true" : undefined}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "flex items-center justify-between py-4 font-display text-lg",
                      isActive ? "text-foreground" : "text-muted-foreground",
                    )}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={cn("text-xs tracking-widest", isActive && "text-cyan")}
                    >
                      0{index + 1}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
          <Button asChild variant="hero" size="xl" className="mt-5 w-full">
            <a href="#contact" onClick={() => setOpen(false)}>
              Contact Our Team
            </a>
          </Button>
        </nav>
      </div>
    </header>
  );
}
