import { useEffect, useState } from "react";

/**
 * Scrolls to an element, moves focus there and marks it briefly. The element may
 * still be on its way (a filter was just cleared), so it is looked up for a while.
 */
export function jumpTo(id: string, attempts = 60) {
  const element = document.getElementById(id);
  if (!element) {
    if (attempts > 0) requestAnimationFrame(() => jumpTo(id, attempts - 1));
    return;
  }
  if (!element.hasAttribute("tabindex")) element.setAttribute("tabindex", "-1");
  element.focus({ preventScroll: true });
  element.scrollIntoView({ block: element.tagName === "SECTION" ? "start" : "center" });
  if (element.tagName !== "SECTION") {
    element.dataset["found"] = "";
    setTimeout(() => delete element.dataset["found"], 2400);
  }
}

export function useScrolled(offset: number): boolean {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > offset);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [offset]);
  return scrolled;
}

/**
 * Id of the section crossing a line across the screen, or "" when none is.
 * `line` is its distance from the top in percent. With `keepLast`, the last
 * section stays active after it leaves.
 */
export function useActiveSection(
  ids: string[],
  { line = 45, keepLast = false }: { line?: number; keepLast?: boolean } = {},
): string {
  const [active, setActive] = useState("");
  const key = ids.join(" ");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const { id } = entry.target;
          if (entry.isIntersecting) setActive(id);
          else if (!keepLast) setActive((current) => (current === id ? "" : current));
        }
      },
      { rootMargin: `-${line}% 0px -${99 - line}% 0px` },
    );
    for (const id of key.split(" ")) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, [key, keepLast, line]);
  return active;
}
