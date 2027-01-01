import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  align?: "left" | "center";
  className?: string;
  id?: string;
}

/** Small label, section headline and optional supporting text. */
export function SectionHeading({
  eyebrow,
  title,
  children,
  align = "left",
  className,
  id,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "reveal max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      <p
        className={cn(
          "flex items-center gap-3 text-xs font-medium uppercase tracking-[0.24em] text-cyan",
          align === "center" && "justify-center",
        )}
      >
        <span aria-hidden="true" className="h-px w-8 bg-cyan/60" />
        {eyebrow}
      </p>
      <h2
        id={id}
        className="mt-5 text-3xl font-semibold leading-[1.1] text-foreground sm:text-4xl lg:text-5xl"
      >
        {title}
      </h2>
      {children ? (
        <div className="mt-5 space-y-3 text-base leading-relaxed text-muted-foreground sm:text-lg">
          {children}
        </div>
      ) : null}
    </div>
  );
}
