/**
 * Subtle in-view reveal for section headers, feature cards, and FAQ rows.
 * Skipped entirely when the visitor prefers reduced motion or lacks IntersectionObserver.
 */
export function initReveal() {
  if (typeof window === "undefined" || !("IntersectionObserver" in window)) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const items = Array.from(
    document.querySelectorAll(".section-center-head, .pillar, .faq-minimal-item, .faq-item, .page-hero-inner")
  );
  if (!items.length) return;

  items.forEach((item) => item.classList.add("reveal-item"));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
  );

  items.forEach((item) => observer.observe(item));
}
