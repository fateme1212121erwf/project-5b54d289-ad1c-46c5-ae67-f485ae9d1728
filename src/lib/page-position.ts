import { useEffect, useRef, useState } from "react";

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

/**
 * Lets [data-reveal] elements arrive as they enter the screen. Only elements still
 * below it are hidden, so content shows even when this never runs.
 */
export function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          target.removeAttribute("data-wait");
          observer.unobserve(target);
        }
      },
      { rootMargin: "0px 0px -6% 0px" },
    );
    for (const element of document.querySelectorAll("[data-reveal]")) {
      if (element.getBoundingClientRect().top < window.innerHeight) continue;
      element.setAttribute("data-wait", "");
      observer.observe(element);
    }
    return () => {
      observer.disconnect();
      for (const element of document.querySelectorAll("[data-wait]")) {
        element.removeAttribute("data-wait");
      }
    };
  }, []);
}

/** Ref for a bar whose width follows how far the page has been read. */
export function useScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const update = () => {
      const room = document.documentElement.scrollHeight - window.innerHeight;
      const read = room > 0 ? Math.min(window.scrollY / room, 1) : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${read})`;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return bar;
}
