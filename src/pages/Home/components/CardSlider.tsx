import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import { useInView } from "../../../hooks/useInView";

// Horizontal card slider shared by the Home chapter and MET Playbook sections:
// previous/next buttons, mouse drag, touch scrolling (scroll-snap via the
// `chapter-slider` class) and an auto-advance every 4 seconds that pauses on
// hover or drag and is off when the visitor prefers reduced motion.
export default function CardSlider({
  previousLabel,
  nextLabel,
  children,
}: {
  previousLabel: string;
  nextLabel: string;
  children: ReactNode;
}) {
  const sliderRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef({
    active: false,
    startX: 0,
    scrollLeft: 0,
    moved: false,
  });
  const pauseAutoSlideRef = useRef(false);
  // No auto-advance while the slider is off screen (saves work while scrolling).
  const inView = useInView(sliderRef);
  const inViewRef = useRef(inView);
  useEffect(() => {
    inViewRef.current = inView;
  }, [inView]);

  const stepWidth = (slider: HTMLDivElement) => {
    const firstCard = slider.firstElementChild as HTMLElement | null;
    if (!firstCard) return 0;
    const gap =
      Number.parseFloat(window.getComputedStyle(slider).columnGap) || 0;
    return firstCard.getBoundingClientRect().width + gap;
  };

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const intervalId = window.setInterval(() => {
      const slider = sliderRef.current;
      if (
        !slider ||
        pauseAutoSlideRef.current ||
        !inViewRef.current ||
        document.hidden
      )
        return;
      const step = stepWidth(slider);
      if (!step) return;

      const maxScrollLeft = Math.max(
        0,
        slider.scrollWidth - slider.clientWidth,
      );
      const atEnd = maxScrollLeft - slider.scrollLeft <= 2;

      if (atEnd) slider.scrollTo({ left: 0, behavior: "smooth" });
      else
        slider.scrollTo({
          left: Math.min(slider.scrollLeft + step, maxScrollLeft),
          behavior: "smooth",
        });
    }, 4000);

    return () => window.clearInterval(intervalId);
  }, []);

  const slide = (direction: -1 | 1) => {
    const slider = sliderRef.current;
    if (!slider) return;
    const step = stepWidth(slider);
    const maxScrollLeft = Math.max(0, slider.scrollWidth - slider.clientWidth);
    slider.scrollTo({
      left: Math.max(
        0,
        Math.min(slider.scrollLeft + direction * step, maxScrollLeft),
      ),
      behavior: "smooth",
    });
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => slide(-1)}
        aria-label={previousLabel}
        className="absolute -left-5 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-red-100 bg-white text-red-700 shadow-md transition hover:bg-red-50"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        type="button"
        onClick={() => slide(1)}
        aria-label={nextLabel}
        className="absolute -right-5 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-red-100 bg-white text-red-700 shadow-md transition hover:bg-red-50"
      >
        <ChevronRight size={20} />
      </button>
      <div
        ref={sliderRef}
        className="chapter-slider flex cursor-grab gap-4 overflow-x-auto px-1 pt-5 pb-10 active:cursor-grabbing sm:gap-5"
        onMouseEnter={() => {
          pauseAutoSlideRef.current = true;
        }}
        onMouseLeave={() => {
          pauseAutoSlideRef.current = false;
        }}
        onFocus={() => {
          pauseAutoSlideRef.current = true;
        }}
        onBlur={() => {
          pauseAutoSlideRef.current = false;
        }}
        onPointerDown={(event) => {
          pauseAutoSlideRef.current = true;
          if (
            event.pointerType !== "mouse" ||
            event.button !== 0 ||
            !sliderRef.current
          )
            return;
          dragRef.current = {
            active: true,
            startX: event.clientX,
            scrollLeft: sliderRef.current.scrollLeft,
            moved: false,
          };
        }}
        onPointerMove={(event) => {
          const drag = dragRef.current;
          if (!drag.active || !sliderRef.current) return;
          const delta = event.clientX - drag.startX;
          if (Math.abs(delta) > 4) drag.moved = true;
          sliderRef.current.scrollLeft = drag.scrollLeft - delta;
        }}
        onPointerUp={() => {
          pauseAutoSlideRef.current = false;
          if (!dragRef.current.active) return;
          dragRef.current.active = false;
          window.setTimeout(() => {
            dragRef.current.moved = false;
          }, 0);
        }}
        onPointerCancel={() => {
          dragRef.current.active = false;
          pauseAutoSlideRef.current = false;
        }}
        onClickCapture={(event) => {
          if (dragRef.current.moved) {
            event.preventDefault();
            event.stopPropagation();
            dragRef.current.moved = false;
          }
        }}
      >
        {children}
      </div>
    </div>
  );
}
