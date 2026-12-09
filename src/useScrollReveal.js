import { useLayoutEffect } from "react";

export function useScrollReveal(page) {
  useLayoutEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const root = page.current;

    root.querySelectorAll("[data-reveal-group]").forEach((group) => {
      const step = Number(group.dataset.revealGroup) || 80;
      const cycle = Number(group.dataset.revealCycle) || Infinity;
      Array.from(group.children).forEach((child, index) => {
        child.setAttribute("data-reveal", "");
        child.style.setProperty(
          "--reveal-delay",
          `${(index % cycle) * step}ms`,
        );
      });
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ isIntersecting, target }) => {
          if (!isIntersecting) return;
          const detail = target.closest("details");
          if (detail && !detail.open) return;
          target.classList.add("is-visible");
          if (!detail) observer.unobserve(target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );

    root.classList.add("has-reveal");
    root
      .querySelectorAll("[data-reveal]")
      .forEach((target) => observer.observe(target));
    return () => {
      observer.disconnect();
      root.classList.remove("has-reveal");
    };
  }, [page]);
}
