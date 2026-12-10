"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Handles two things on every page:
 * 1. Toggles `.is-scrolled` on the sticky header once the user scrolls down.
 * 2. Reveals any [data-reveal] element with a fade-up animation once it
 *    enters the viewport (skipped entirely if the user prefers reduced motion).
 */
export default function useScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const header = document.querySelector(".site-header");

    const onScroll = () => {
      if (!header) return;
      if (window.scrollY > 12) header.classList.add("is-scrolled");
      else header.classList.remove("is-scrolled");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const reduceMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const revealEls = document.querySelectorAll("[data-reveal]");

    let io;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    } else {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15 }
      );
      revealEls.forEach((el) => io.observe(el));
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (io) io.disconnect();
    };
  }, [pathname]);
}
