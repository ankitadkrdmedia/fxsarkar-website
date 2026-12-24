"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Globe2,
  Pause,
  Play,
  TrendingUp,
} from "lucide-react";
import { journeyStages } from "@/data/program";

const icons = {
  book: BookOpen,
  globe: Globe2,
  trending: TrendingUp,
} as const;

const stages = journeyStages;

export function JourneyCarousel() {
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const regionRef = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  const count = stages.length;
  const hold = hovered || paused || !inView;

  const go = (dir: number) => setIndex((i) => (i + dir + count) % count);

  useEffect(() => {
    const el = regionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (hold) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => setIndex((i) => (i + 1) % count), 8500);
    return () => clearTimeout(timer);
  }, [index, hold, count]);

  return (
    <div
      ref={regionRef}
      role="region"
      aria-roledescription="carousel"
      aria-label="Forex Mastery Program — three-stage learning journey"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setHovered(true)}
      onBlurCapture={() => setHovered(false)}
    >
      {/* Stage tabs + controls */}
      <div className="flex flex-col gap-5 border-b border-white/[0.08] pb-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="grid flex-1 grid-cols-3 gap-3 sm:gap-6 lg:max-w-2xl">
          {stages.map((s, i) => {
            const active = i === index;
            return (
              <button
                key={s.no}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show stage ${s.no}: ${s.name}`}
                aria-pressed={active}
                className="group text-left"
              >
                <span className="flex items-center gap-2.5">
                  <span
                    className={`font-mono text-[11px] tracking-[0.14em] transition-colors ${
                      active ? "text-[#ebbc4f]" : "text-white/35 group-hover:text-white/60"
                    }`}
                  >
                    {s.no}
                  </span>
                  <span
                    className={`h-px flex-1 transition-colors duration-300 ${
                      active ? "bg-[#ebbc4f]" : "bg-white/10 group-hover:bg-white/25"
                    }`}
                  />
                </span>
                <span
                  className={`mt-2 block text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors sm:text-[11px] ${
                    active
                      ? "text-[#f2f2f2]"
                      : "text-[#8f8a80] group-hover:text-[#d3ccbd]"
                  }`}
                >
                  {s.name}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 self-end lg:self-auto">
          <span className="mr-2 font-mono text-[10px] tracking-[0.2em] text-[#8f8a80]">
            0{index + 1} / 0{count}
          </span>
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous stage"
            className="ctrl-btn"
          >
            <ArrowLeft size={16} />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next stage"
            className="ctrl-btn"
          >
            <ArrowRight size={16} />
          </button>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Play slideshow" : "Pause slideshow"}
            className="ctrl-btn"
          >
            {paused ? <Play size={13} /> : <Pause size={13} />}
          </button>
        </div>
      </div>

      {/* Slides */}
      <div
        className="overflow-hidden"
        onTouchStart={(e) => {
          touchX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 45) go(dx < 0 ? 1 : -1);
          touchX.current = null;
        }}
      >
        <div
          className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {stages.map(({ icon, ...s }, i) => {
            const Icon = icons[icon as keyof typeof icons];
            return (
              <article
                key={s.no}
                className="min-w-full"
                aria-hidden={i !== index}
                {...(i !== index ? { inert: true } : {})}
              >
                <div className="grid gap-9 py-9 sm:py-11 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14 lg:py-13">
                  <div className="flex flex-col justify-center">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                      <span className="inline-flex items-center gap-2 rounded-full border border-[#ebbc4f]/30 bg-[#ebbc4f]/[0.06] px-3 py-1.5 text-[9.5px] font-semibold uppercase tracking-[0.2em] text-[#ebbc4f]">
                        <Icon size={13} strokeWidth={1.9} /> {s.tag}
                      </span>
                      <span className="text-[9.5px] uppercase tracking-[0.18em] text-[#9d978a]">
                        {s.classes} · {s.weeks}
                      </span>
                    </div>

                    <div className="mt-7 flex items-start gap-4">
                      <span
                        aria-hidden="true"
                        className="mt-1 hidden font-serif text-[4.8rem] leading-[0.72] text-[#ebbc4f]/[0.16] sm:block"
                      >
                        {s.no}
                      </span>
                      <div>
                        <h3 className="font-serif text-[2.1rem] leading-[1.06] tracking-tight text-[#f2f2f2] sm:text-[2.65rem]">
                          {s.name}
                        </h3>
                        <p className="mt-4 max-w-xl text-[0.93rem] leading-7 text-[#b9b3a4] sm:text-[0.97rem] sm:leading-8">
                          {s.description}
                        </p>
                      </div>
                    </div>

                    <div className="mt-7 flex items-start gap-3 border-l-2 border-[#ebbc4f]/55 pl-4 sm:ml-[4.9rem]">
                      <p className="max-w-md font-serif text-[1.08rem] italic leading-snug text-[#e7dcc2] sm:text-[1.18rem]">
                        {s.takeaway}
                      </p>
                    </div>
                  </div>

                  <div className="relative self-center">
                    <span
                      aria-hidden="true"
                      className="absolute -right-2 -top-2 h-14 w-14 border-r border-t border-[#ebbc4f]/35"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-2 -left-2 h-14 w-14 border-b border-l border-[#ebbc4f]/35"
                    />
                    <div className="relative rounded-[4px] border border-white/[0.08] bg-gradient-to-b from-[#15130f] to-[#0d0c0a] p-5 sm:p-7">
                      <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
                        <p className="text-[9.5px] font-semibold uppercase tracking-[0.22em] text-[#ebbc4f]">
                          What you&apos;ll master
                        </p>
                        <span className="icon-medallion h-9 w-9">
                          <Icon size={15} strokeWidth={1.9} />
                        </span>
                      </div>
                      <ul>
                        {s.topics.map((t) => (
                          <li
                            key={t}
                            className="flex items-center gap-3 border-b border-white/[0.06] py-3.5 text-[0.85rem] leading-6 text-[#d3ccbd] last:border-0 last:pb-0"
                          >
                            <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full border border-[#ebbc4f]/30 text-[#ebbc4f]">
                              <Check size={10} strokeWidth={2.4} />
                            </span>
                            {t}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Autoplay progress */}
      <div className="h-[2px] w-full bg-white/[0.06]">
        <div
          key={index}
          className={`carousel-progress h-full bg-[#ebbc4f] ${hold ? "carousel-paused" : ""}`}
        />
      </div>
    </div>
  );
}
