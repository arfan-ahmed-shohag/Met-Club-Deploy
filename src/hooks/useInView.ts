import { useEffect, useState, type RefObject } from "react";

// True while the element is on screen (or within `rootMargin` of it). Used to
// pause videos, canvas loops and auto-playing animations once they scroll out
// of view, so they don't compete with scrolling on phones.
export function useInView(
  ref: RefObject<Element | null>,
  rootMargin = "100px",
): boolean {
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, rootMargin]);

  return inView;
}
