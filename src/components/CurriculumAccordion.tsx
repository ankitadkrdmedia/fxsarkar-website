"use client";

import { useState } from "react";
import {
  BookOpen,
  ChartCandlestick,
  ChevronDown,
  Crosshair,
  Globe2,
  Layers,
  NotebookPen,
  Newspaper,
  ShieldCheck,
  Target,
} from "lucide-react";
import type { CurriculumModule, FocusIcon } from "@/data/program";

const icons: Record<FocusIcon, typeof BookOpen> = {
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
};

export function CurriculumAccordion({ modules }: { modules: CurriculumModule[] }) {
  const [openId, setOpenId] = useState<string | null>(modules[0]?.id ?? null);

  return (
    <div className="border-t border-white/[0.09]">
      {modules.map((mod) => {
        const open = openId === mod.id;
        const Icon = icons[mod.icon];
        return (
          <div key={mod.id} className="border-b border-white/[0.09]">
            <h3>
              <button
                type="button"
                onClick={() => setOpenId((prev) => (prev === mod.id ? null : mod.id))}
                aria-expanded={open}
                aria-controls={`module-${mod.id}`}
                className="group flex w-full items-center gap-4 py-5 text-left sm:gap-5 sm:py-6"
              >
                <span
                  className={`icon-medallion h-10 w-10 transition-colors duration-300 sm:h-11 sm:w-11 ${
                    open
                      ? "border-[#ebbc4f] bg-[#ebbc4f] text-[#0a0a0a]"
                      : "group-hover:border-[#ebbc4f]/55"
                  }`}
                >
                  <Icon size={17} strokeWidth={1.8} />
                </span>

                <span className="min-w-0 flex-1">
                  <span
                    className={`block font-serif text-[1.24rem] leading-tight transition-colors duration-300 sm:text-[1.45rem] ${
                      open ? "text-[#f6e3a8]" : "text-[#f2f2f2] group-hover:text-[#f6de8a]"
                    }`}
                  >
                    {mod.title}
                  </span>
                  <span className="mt-1.5 block text-[9.5px] uppercase tracking-[0.18em] text-[#9d978a]">
                    <span className="font-mono text-[#ebbc4f]/80">{mod.id}</span>
                    <span className="mx-2 text-white/20">/</span>
                    {mod.range}
                    <span className="mx-2 text-white/20">/</span>
                    {mod.items.length} classes
                  </span>
                </span>

                <span
                  aria-hidden="true"
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                    open
                      ? "rotate-180 border-[#ebbc4f]/50 text-[#ebbc4f]"
                      : "border-white/10 text-[#9d978a] group-hover:border-[#ebbc4f]/40 group-hover:text-[#ebbc4f]"
                  }`}
                >
                  <ChevronDown size={15} />
                </span>
              </button>
            </h3>

            <div
              id={`module-${mod.id}`}
              aria-hidden={!open}
              {...(!open ? { inert: true } : {})}
              className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <div className="pb-7 sm:pl-[3.9rem]">
                  <p className="max-w-2xl text-[0.88rem] leading-7 text-[#b9b3a4]">
                    {mod.desc}
                  </p>
                  <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                    {mod.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-[0.85rem] leading-6 text-[#d6cfc1]"
                      >
                        <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rotate-45 bg-[#ebbc4f]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
