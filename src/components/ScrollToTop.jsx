import { useEffect, useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname, search, hash } = useLocation();

  // Set manual scroll restoration once
  useLayoutEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  useLayoutEffect(() => {
    if (hash) {
      const id = requestAnimationFrame(() =>
        document.getElementById(hash.slice(1))?.scrollIntoView({ block: "start" })
      );
      return () => cancelAnimationFrame(id);
    }

    // Temporarily disable CSS scroll-behavior:smooth so the jump is instant.
    // Without this, browsers honour the CSS smooth rule even for JS-initiated
    // scrollTo calls, which delays the jump and lets the old position show.
    const html = document.documentElement;
    const prev = html.style.scrollBehavior;
    html.style.scrollBehavior = "auto";

    window.scrollTo(0, 0);
    document.body.scrollTop = 0;

    const id = requestAnimationFrame(() => {
      window.scrollTo(0, 0);
      html.style.scrollBehavior = prev; // restore smooth scroll
    });

    return () => cancelAnimationFrame(id);
  }, [pathname, search, hash]);

  // Belt-and-suspenders: run again after paint to catch any late layout shifts
  useEffect(() => {
    if (hash) return;
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}
