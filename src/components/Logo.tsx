import { siteConfig } from "@/config/siteConfig";
import { cn } from "@/lib/utils";

/** The NeuralEdge mark: two nodes joined by an edge that draws an "N". */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={cn("size-7", className)}>
      <defs>
        <linearGradient id="logo-mark-gradient" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" style={{ stopColor: "var(--primary-glow)" }} />
          <stop offset="1" style={{ stopColor: "var(--cyan)" }} />
        </linearGradient>
      </defs>
      <path
        d="M8 24V8l16 16V8"
        fill="none"
        stroke="url(#logo-mark-gradient)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="8" cy="24" r="3.2" className="fill-primary-glow" />
      <circle cx="24" cy="8" r="3.2" className="fill-cyan" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark />
      <span className="font-display text-[0.95rem] font-semibold tracking-[0.22em] text-foreground">
        {siteConfig.wordmark}
      </span>
    </span>
  );
}
