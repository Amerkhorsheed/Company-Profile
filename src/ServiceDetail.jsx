import { useEffect, useRef } from "react";

export default function ServiceDetail({
  children,
  label,
  fullScreen = false,
  ...props
}) {
  const frame = useRef(0);
  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  function handleToggle(event) {
    const detail = event.currentTarget;
    cancelAnimationFrame(frame.current);
    if (!detail.open) {
      detail.querySelectorAll("[data-reveal].is-visible").forEach((item) => {
        item.classList.remove("is-visible");
      });
      return;
    }

    if (fullScreen) {
      frame.current = requestAnimationFrame(() => {
        const reduced = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;
        detail.scrollIntoView({
          behavior: reduced ? "auto" : "smooth",
          block: "start",
        });
      });
    }
  }

  const summary = (
    <>
      <span>{label}</span>
      <span className="detail-indicator" aria-hidden="true" />
    </>
  );

  return (
    <details
      {...props}
      className={fullScreen ? "service-detail erp-detail" : "service-detail"}
      onToggle={handleToggle}
    >
      <summary>
        {fullScreen ? (
          <span className="container summary-row">{summary}</span>
        ) : (
          summary
        )}
      </summary>
      {children}
    </details>
  );
}
