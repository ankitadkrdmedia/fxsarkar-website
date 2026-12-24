import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, TrendingUp } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { SiteFooter } from "@/components/SiteFooter";
import { FloatingConnect } from "@/components/FloatingConnect";
import { expertise, otherMarkets } from "@/lib/portfolio-data";

export const metadata: Metadata = {
  title: "Trading Expertise | Vaibhav Nirgude — FXSarKar",
  description:
    "Trading expertise: Smart Money Concepts, ICT concepts, market structure, BOS, CHOCH, liquidity sweeps, FVG, order blocks, price action, multi-timeframe analysis and risk management.",
};

export default function ExpertisePage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#f2f2f2]">
      <SiteHeader />
      <PageHero
        index="02"
        kicker="Trading Expertise"
        title="Skills built on"
        highlight="structure & price."
        desc="My areas of focus include institutional concepts, market structure analysis, price action, multi-timeframe analysis and disciplined risk management."
        image="/images/course-hero-art.jpg"
      />

      {/* EXPERTISE GROUPS */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            kicker="Areas of Focus"
            title="A complete analytical"
            highlight="toolkit."
            desc="Each concept is studied in context — how liquidity, structure and price delivery interact across timeframes."
          />

          <div className="mt-14 space-y-16">
            {expertise.map((group, gi) => {
              const Icon = group.icon;
              return (
                <div key={group.group} className="grid gap-8 lg:grid-cols-[0.8fr_2.2fr] lg:gap-12">
                  <div>
                    <div className="flex items-center gap-4">
                      <span className="font-serif text-2xl text-[#ebbc4f]/55">0{gi + 1}</span>
                      <div className="icon-medallion h-11 w-11"><Icon size={19} /></div>
                    </div>
                    <h2 className="mt-5 font-serif text-2xl text-[#f2f2f2] sm:text-3xl">{group.group}</h2>
                  </div>
                  <div className="grid gap-px bg-white/[0.08] sm:grid-cols-2">
                    {group.items.map((item) => (
                      <div key={item.name} className="bg-[#100f0d] p-6 transition-colors hover:bg-[#151310]">
                        <h3 className="text-[0.96rem] font-medium text-[#f2f2f2]">{item.name}</h3>
                        <p className="mt-2 text-[0.82rem] leading-6 text-[#a9a397]">{item.note}</p>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* MARKETS */}
      <section id="markets" className="border-y border-white/[0.06] bg-[#0e0d0c] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading kicker="03 · Trading Markets" title="Where I focus" highlight="my analysis." />

          <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1.2fr] lg:items-stretch">
            <div className="relative overflow-hidden border border-[#ebbc4f]/25 bg-[#14110c] p-7 sm:p-9">
              <Image src="/images/chart-detail.jpg" alt="" fill sizes="45vw" className="object-cover opacity-18" />
              <div className="relative">
                <p className="text-[9.5px] font-semibold uppercase tracking-[0.24em] text-[#ebbc4f]">Primary Market</p>
                <div className="mt-5 flex items-center gap-4">
                  <div className="icon-medallion h-14 w-14"><TrendingUp size={24} /></div>
                  <div>
                    <p className="font-serif text-4xl text-[#ebbc4f]">XAUUSD</p>
                    <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-[#cfc8b9]">Gold</p>
                  </div>
                </div>
                <p className="mt-6 max-w-md text-[0.92rem] leading-7 text-[#d7d1c3]">
                  XAUUSD is my primary market of interest. I study gold price movements through market structure,
                  liquidity, institutional concepts and technical analysis.
                </p>
              </div>
            </div>

            <div className="border border-white/[0.08] bg-[#100f0d] p-7 sm:p-9">
              <p className="text-[9.5px] font-semibold uppercase tracking-[0.24em] text-[#9d978a]">Other Markets</p>
              <div className="mt-6 divide-y divide-white/[0.08]">
                {otherMarkets.map((m) => (
                  <div key={m.symbol} className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0">
                    <div>
                      <p className="text-[1rem] font-semibold text-[#f2f2f2]">{m.symbol}</p>
                      <p className="mt-0.5 text-[0.78rem] text-[#8f8a80]">{m.name}</p>
                    </div>
                    <span className="border border-[#ebbc4f]/20 bg-[#ebbc4f]/[0.05] px-3 py-1 text-[9px] uppercase tracking-[0.16em] text-[#e7dcc2]">
                      {m.type}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href="/strategy" className="btn-gold w-full sm:w-auto">See My Trading Strategy <ArrowRight size={14} /></Link>
            <Link href="/analysis" className="btn-outline w-full sm:w-auto">Market Analysis</Link>
          </div>
        </div>
      </section>

      <SiteFooter />
      <FloatingConnect />
    </div>
  );
}
