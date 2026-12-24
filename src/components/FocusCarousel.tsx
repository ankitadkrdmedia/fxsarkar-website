"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChartCandlestick,
  Crosshair,
  Globe2,
  Layers,
  NotebookPen,
  Newspaper,
  ShieldCheck,
  Target,
} from "lucide-react";
import { focusAreas } from "@/data/program";

const icons = {
  book: BookOpen,
  globe: Globe2,
  trending: Target,
  chart: ChartCandlestick,
  layers: Layers,
  crosshair: Crosshair,
  target: Target,
  shield: ShieldCheck,
  notebook: NotebookPen,
  newspaper: Newspaper,
} as const;

const areas = focusAreas;

export function FocusCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const p = max > 0 ? Math.min(1, Math.max(0, el.scrollLeft / max)) : 0;
    setProgress(p);
    setAtStart(el.scrollLeft <= 2);
    setAtEnd(el.scrollLeft >= max - 2);

    const children = Array.from(el.children) as HTMLElement[];
    let idx = 0;
    children.forEach((child, i) => {
      if (child.offsetLeft <= el.scrollLeft + 24) idx = i;
    });
    setActive(idx);
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const move = useCallback((dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const first = el.children[0] as HTMLElement | undefined;
    const gap = 16;
    const step = first ? first.offsetWidth + gap : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  }, []);

  return (
    <div>
      <div className="mb-5 flex items-center justify-between gap-4">
        <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9d978a]">
          08 Focus areas
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => move(-1)}
            disabled={atStart}
            aria-label="Previous focus area"
            className="ctrl-btn disabled:pointer-events-none disabled:opacity-30"
          >
            <ArrowLeft size={16} />
          </button>
          <button
            type="button"
            onClick={() => move(1)}
            disabled={atEnd}
            aria-label="Next focus area"
            className="ctrl-btn disabled:pointer-events-none disabled:opacity-30"
          >
            <ArrowRight size={16} />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        onScroll={update}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            move(1);
          } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            move(-1);
          }
        }}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Areas of focus — use the arrow buttons or swipe"
        className="no-scrollbar relative flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 outline-none focus-visible:ring-1 focus-visible:ring-[#ebbc4f]/60"
      >
        {areas.map((area, i) => {
          const Icon = icons[area.icon];
          return (
            <article
              key={area.title}
              aria-label={`${i + 1} of ${areas.length}: ${area.title}`}
              className="group relative flex w-[82%] shrink-0 snap-start flex-col rounded-[14px] border border-white/[0.08] bg-gradient-to-b from-[#16130f] via-[#100e0c] to-[#0c0b0a] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#ebbc4f]/40 hover:shadow-[0_26px_60px_rgba(0,0,0,0.45)] sm:w-[calc(50%-0.5rem)] sm:p-7 lg:w-[calc(33.333%-0.7rem)] xl:w-[calc(25%-0.75rem)]"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="font-serif text-[2.4rem] leading-none text-[#ebbc4f]/30 transition-colors duration-300 group-hover:text-[#ebbc4f]/55">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="icon-medallion h-12 w-12 transition-colors duration-300 group-hover:border-[#ebbc4f] group-hover:bg-[#ebbc4f] group-hover:text-[#0a0a0a]">
                  <Icon size={21} strokeWidth={1.7} />
                </span>
              </div>

              <h3 className="mt-8 font-serif text-[1.42rem] leading-[1.15] text-[#f2f2f2]">
                {area.title}
              </h3>
              <p className="mt-3 flex-1 text-[0.86rem] leading-6 text-[#b9b3a4]">
                {area.desc}
              </p>

              <div className="mt-6 flex items-center justify-between gap-3 border-t border-white/[0.07] pt-4 text-[9.5px] font-medium uppercase tracking-[0.16em]">
                <span className="inline-flex items-center gap-2 text-[#ebbc4f]">
                  <span className="h-1 w-1 rounded-full bg-[#ebbc4f]" />
                  {area.tag}
                </span>
                <span className="font-mono text-[9px] tracking-[0.14em] text-[#6f6b63]">
                  {String(i + 1).padStart(2, "0")} / {String(areas.length).padStart(2, "0")}
                </span>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-6 flex items-center gap-4">
        <span className="w-16 shrink-0 font-mono text-[10px] tracking-[0.16em] text-[#b9b3a4]">
          {String(active + 1).padStart(2, "0")}{" "}
          <span className="text-white/30">/ {String(areas.length).padStart(2, "0")}</span>
        </span>
        <div className="relative h-px flex-1 overflow-hidden bg-white/10">
          <div
            className="absolute inset-y-0 left-0 bg-[#ebbc4f] transition-[width] duration-200 ease-out"
            style={{ width: `${Math.max(8, progress * 100)}%` }}
          />
        </div>
        <span className="hidden shrink-0 text-[10px] uppercase tracking-[0.18em] text-white/35 sm:inline">
          Swipe or use arrows
        </span>
      </div>
    </div>
  );
}
