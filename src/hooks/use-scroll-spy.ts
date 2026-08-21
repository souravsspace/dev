import { useEffect, useState } from "react";

/**
 * Reports which of the given section ids is currently in view.
 *
 * Uses IntersectionObserver against a band in the upper half of the viewport
 * rather than scroll maths, so it costs nothing per frame and stays correct
 * when sections have wildly different heights.
 */
export function useScrollSpy(ids: string[]): string | null {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);

    if (elements.length === 0) {
      return;
    }

    const visible = new Set<string>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visible.add(entry.target.id);
          } else {
            visible.delete(entry.target.id);
          }
        }
        // Keep document order so scrolling up and down agree.
        const first = ids.find((id) => visible.has(id));
        setActiveId(first ?? null);
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );

    for (const element of elements) {
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, [ids]);

  return activeId;
}
