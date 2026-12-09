"use client";

/**
 * Tracks the pointer over any descendant marked `data-spotlight`, writing its position
 * into that element's --mx / --my so CSS can paint a soft light that follows the cursor.
 */
export default function Spotlight({ children, className = "" }) {
  function handlePointerMove(event) {
    const target = event.target.closest?.("[data-spotlight]");
    if (!target) return;
    const rect = target.getBoundingClientRect();
    target.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    target.style.setProperty("--my", `${event.clientY - rect.top}px`);
  }

  return (
    <div className={className} onPointerMove={handlePointerMove}>
      {children}
    </div>
  );
}
