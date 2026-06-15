import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Global scroll-reveal system for all public pages.
 *
 * - Every <section> inside <main> fades up as it enters the viewport
 *   (opt out with data-no-reveal; .hero and .page-hero are excluded —
 *   they have their own CSS entrance choreography).
 * - Containers with data-reveal-children get a staggered child reveal.
 * - Honors prefers-reduced-motion: animations are skipped entirely.
 * - All tweens are reverted on route change so no element is ever left hidden.
 */
export default function useReveal() {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.utils
        // hook runs only inside PublicLayout, so a document-wide selector is safe
        // (career pages render sections without a <main> wrapper)
        .toArray("section:not(.hero):not(.page-hero):not([data-no-reveal])")
        .forEach((sec) => {
          gsap.from(sec, {
            y: 36,
            opacity: 0,
            duration: 0.9,
            ease: "power3.out",
            // clear inline styles after completion — a lingering transform on a
            // section would break position:fixed modals rendered inside it
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: sec, start: "top 86%", once: true },
          });
        });

      gsap.utils.toArray("[data-reveal-children]").forEach((wrap) => {
        if (!wrap.children.length) return;
        gsap.from(wrap.children, {
          y: 26,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.09,
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: wrap, start: "top 85%", once: true },
        });
      });
    });

    // Re-measure after images and DB-driven content settle
    const t = setTimeout(() => ScrollTrigger.refresh(), 400);

    return () => {
      clearTimeout(t);
      ctx.revert();
    };
  }, [pathname]);
}
