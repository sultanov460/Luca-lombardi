"use client";

import { Children, ReactNode, useCallback, useEffect, useRef, useState } from "react";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";

interface RailProps {
  heading: string;
  children: ReactNode;
}

/** A swipeable row with arrows and a line that shows the position. */
export const Rail = ({ heading, children }: RailProps) => {
  const ref = useRef<HTMLUListElement>(null);
  const [view, setView] = useState({ left: 0, width: 1 });

  const measure = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    setView({
      left: el.scrollLeft / el.scrollWidth,
      width: el.clientWidth / el.scrollWidth,
    });
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const move = (dir: number) => {
    const el = ref.current;
    el?.scrollBy({ left: dir * el.clientWidth * 0.75, behavior: "smooth" });
  };

  const arrow =
    "grid size-12 place-items-center border border-current/30 transition-colors hover:border-current disabled:pointer-events-none disabled:opacity-35";

  return (
    <div>
      <div className="gutter mb-9 flex items-end justify-between gap-6">
        <h2 className="display reveal text-5xl md:text-7xl">{heading}</h2>
        {view.width < 0.99 && (
          <div className="flex gap-2 max-sm:hidden">
            <button type="button" onClick={() => move(-1)} disabled={view.left < 0.005} aria-label={`${heading}: previous`} className={arrow}>
              <FiArrowLeft size={20} />
            </button>
            <button type="button" onClick={() => move(1)} disabled={view.left + view.width > 0.995} aria-label={`${heading}: next`} className={arrow}>
              <FiArrowRight size={20} />
            </button>
          </div>
        )}
      </div>
      <ul
        ref={ref}
        onScroll={measure}
        className="gutter no-bar flex snap-x snap-proximity scroll-px-(--gutter) gap-3 overflow-x-auto md:gap-5"
      >
        {Children.map(children, (child) => (
          <li className="w-[72vw] shrink-0 snap-start sm:w-[320px] lg:w-[23.5vw] lg:max-w-[400px]">
            {child}
          </li>
        ))}
      </ul>
      {view.width < 0.99 && (
        <div className="gutter mt-9" aria-hidden>
          <div className="h-px bg-current/25">
            <div
              className="h-[3px] -translate-y-px bg-current"
              style={{ width: `${view.width * 100}%`, marginLeft: `${view.left * 100}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
};
