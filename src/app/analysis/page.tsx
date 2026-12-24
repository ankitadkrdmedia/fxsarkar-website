import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CandlestickChart, Info } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { LiveGoldChart } from "@/components/LiveGoldChart";
import { SiteFooter } from "@/components/SiteFooter";
import { FloatingConnect } from "@/components/FloatingConnect";
import { analysisFocus } from "@/lib/portfolio-data";

export const metadata: Metadata = {
  title: "Market Analysis | XAUUSD & Forex — FXSarKar",
  description:
    "Market observations and technical analysis framework for XAUUSD Gold and Forex: market structure, liquidity, key levels and potential scenarios.",
};

const frameworkRows = [
  {
    label: "XAUUSD Market Breakdown",
    questions: "What is the higher-timeframe direction? Where is price reacting and why?",
    focus: "1H structure and directional bias",
  },
  {
    label: "Key Support & Resistance",
    questions: "Which levels have repeatedly defended or rejected price?",
    focus: "Decision points and invalidation",
  },
  {
    label: "Liquidity Analysis",
    questions: "Where are equal highs, equal lows and resting liquidity?",
    focus: "Sweep behaviour and displacement",
  },
  {
    label: "Market Structure Observations",
    questions: "Has structure confirmed continuation (BOS) or shifted (CHOCH)?",
    focus: "Structure and multi-timeframe alignment",
  },
  {
    label: "Potential Trading Scenarios",
    questions: "What are the conditional continuation and reversal paths?",
    focus: "Plan A / Plan B, never prediction",
  },
];

export default function AnalysisPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#f2f2f2]">
      <SiteHeader />
      <PageHero
        index="07"
        kicker="Market Analysis"
        title="Understanding"
        highlight="Market Behaviour."
        desc="This section features my market observations and technical analysis — XAUUSD breakdowns, Forex analysis, key levels, liquidity and potential scenarios."
        image="/images/mentor-chart-art.jpg"
      />

      {/* LIVE CHART */}
      <section className="border-b border-white/[0.06] bg-[#0e0d0c] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading kicker="Live XAUUSD" title="Gold chart in" highlight="real time." />
            <p className="max-w-sm text-[0.84rem] leading-6 text-[#b9b3a4]">
              Used as the starting point for structural observation — not as a signals feed.
            </p>
          </div>
          <LiveGoldChart height={500} />
        </div>
      </section>

      {/* ANALYSIS FRAMEWORK */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div>
              <SectionHeading
                kicker="What This Section Covers"
                title="A clear lens on"
                highlight="price."
                desc="All analysis represents personal market observations and is not guaranteed to produce profitable results."
              />
              <div className="mt-9 grid gap-px bg-white/[0.08] sm:grid-cols-2">
                {analysisFocus.map((a) => {
                  const Icon = a.icon;
                  return (
                    <div key={a.title} className="bg-[#100f0d] p-5">
                      <Icon size={18} className="text-[#ebbc4f]" />
                      <p className="mt-3 text-[0.88rem] font-medium text-[#f2f2f2]">{a.title}</p>
                      <p className="mt-1 text-[0.78rem] leading-5 text-[#9d978a]">{a.text}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#ebbc4f]">Analysis Framework</p>
              <h3 className="mt-4 font-serif text-2xl text-[#f2f2f2] sm:text-3xl">How I read a market.</h3>
              <div className="mt-8 border-t border-white/[0.08]">
                {frameworkRows.map((r, i) => (
                  <div key={r.label} className="border-b border-white/[0.08] py-5">
                    <div className="flex items-start gap-4">
                      <span className="font-serif text-lg text-[#ebbc4f]/60">0{i + 1}</span>
                      <div>
                        <h4 className="text-[0.96rem] font-medium text-[#f2f2f2]">{r.label}</h4>
                        <p className="mt-1.5 text-[0.85rem] leading-6 text-[#b9b3a4]">{r.questions}</p>
                        <p className="mt-2 text-[10px] uppercase tracking-[0.14em] text-[#ebbc4f]/80">{r.focus}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-12 flex items-start gap-4 border border-[#ebbc4f]/20 bg-[#14110c] p-6">
            <Info size={20} className="mt-0.5 shrink-0 text-[#ebbc4f]" />
            <div>
              <p className="text-[0.9rem] font-medium text-[#f2f2f2]">Educational observations only</p>
              <p className="mt-1.5 text-[0.84rem] leading-6 text-[#b9b3a4]">
                Dated XAUUSD and Forex analysis notes will be published here as market observations. No trade signals,
                account management or guaranteed results are offered. Every level or scenario is conditional on price
                behaviour and risk rules.
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="btn-gold w-full sm:w-auto">Follow Market Notes <ArrowRight size={14} /></Link>
            <Link href="/strategy" className="btn-outline w-full sm:w-auto">Read the Strategy</Link>
          </div>
        </div>
      </section>

      <SiteFooter />
      <FloatingConnect />
    </div>
  );
}
