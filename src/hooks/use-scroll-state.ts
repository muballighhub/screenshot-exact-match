import { useEffect, useState } from "react";

/**
 * Tracks whether the page has been scrolled and which of the given sections
 * is currently under the header, for the navigation's active state.
 */
export function useScrollState(sectionIds: readonly string[]) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>(sectionIds[0] ?? "");

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 12);
      const line = window.innerHeight * 0.35;
      let current = sectionIds[0] ?? "";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const last = sectionIds[sectionIds.length - 1];
      if (atBottom && last) current = last;
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [sectionIds]);

  return { scrolled, active };
}
