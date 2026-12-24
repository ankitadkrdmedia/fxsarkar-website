import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Gauge, Shield } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { SiteFooter } from "@/components/SiteFooter";
import { FloatingConnect } from "@/components/FloatingConnect";
import { philosophy, riskPrinciples, timeframeModel } from "@/lib/portfolio-data";

export const metadata: Metadata = {
  title: "Trading Strategy | Vaibhav Nirgude — FXSarKar",
  description:
    "Multi-timeframe analysis (1H, 5M, 1M), structured risk management and a 1:3 risk-to-reward objective — the trading methodology of Vaibhav Nirgude.",
};

export default function StrategyPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#f2f2f2]">
      <SiteHeader />
      <PageHero
        index="04"
        kicker="My Trading Strategy"
        title="Multi-Timeframe"
        highlight="Analysis."
        desc="My approach involves analysing different timeframes to understand market direction and identify potential entries — from higher-timeframe context to precise execution."
        image="/images/course-stage-3.jpg"
      />

      {/* TIMEFRAME MODEL */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            kicker="Top-Down Framework"
            title="Three timeframes."
            highlight="One clear process."
            desc="Each timeframe has one job. Context flows from 1H to 5M to 1M so entries are taken with alignment rather than guesswork."
          />

          <div className="relative mt-14 grid gap-6 lg:grid-cols-3 lg:gap-0">
            {timeframeModel.map((t, i) => {
              const Icon = t.icon;
              return (
                <div
                  key={t.tf}
                  className={`relative border border-white/[0.09] bg-[#100f0d] p-7 sm:p-8 lg:p-9 ${
                    i === 2 ? "lg:border-[#ebbc4f]/30" : ""
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <span className="font-serif text-5xl leading-none text-gold-gradient">{t.tf}</span>
                    <div className="icon-medallion h-11 w-11"><Icon size={19} /></div>
                  </div>
                  <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#ebbc4f]">
                    Step 0{i + 1}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl text-[#f2f2f2]">{t.title}</h3>
                  <div className="mt-6 h-px bg-white/[0.08]" />
                  <ul className="mt-6 space-y-3">
                    {t.points.map((p) => (
                      <li key={p} className="flex items-start gap-3 text-[0.88rem] leading-6 text-[#d7d1c3]">
                        <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-[#ebbc4f]" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                  {i < timeframeModel.length - 1 && (
                    <div className="hidden lg:absolute lg:-right-3 lg:top-1/2 lg:z-20 lg:flex lg:h-6 lg:w-6 lg:-translate-y-1/2 lg:items-center lg:justify-center lg:rounded-full lg:border lg:border-[#ebbc4f]/40 lg:bg-[#0a0a0a] lg:text-[#ebbc4f]">
                      <ArrowRight size={12} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* RISK MANAGEMENT */}
      <section id="risk" className="border-y border-white/[0.06] bg-[#0e0d0c] py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <p className="section-kicker">05 · Risk Management</p>
            <h2 className="mt-5 font-serif text-[2rem] leading-[1.12] tracking-tight text-[#f2f2f2] sm:text-4xl lg:text-[3rem]">
              Risk management is one of the most important aspects of my <span className="text-gold-gradient italic">trading philosophy.</span>
            </h2>
            <p className="mt-6 max-w-md text-[0.95rem] leading-8 text-[#b9b3a4]">
              Every decision starts with defined risk. A structured plan and a reviewed trade history keep execution
              disciplined instead of emotional.
            </p>

            <div className="mt-9 border border-[#ebbc4f]/25 bg-[#14110c] p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <Gauge size={20} className="text-[#ebbc4f]" />
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#ebbc4f]">Preferred Objective</p>
              </div>
              <p className="mt-4 font-serif text-5xl text-[#f2f2f2]">1 : 3</p>
              <p className="mt-2 text-[0.86rem] leading-6 text-[#b9b3a4]">
                My preferred risk-to-reward objective is 1:3, depending on market conditions and setup quality.
              </p>
            </div>
          </div>

          <div>
            <div className="border-t border-white/[0.08]">
              {riskPrinciples.map((r, i) => (
                <div key={r} className="flex items-start gap-5 border-b border-white/[0.08] py-5">
                  <span className="font-serif text-lg text-[#ebbc4f]/60">0{i + 1}</span>
                  <div className="flex items-center gap-3">
                    <Shield size={16} className="shrink-0 text-[#ebbc4f]" />
                    <p className="text-[0.95rem] leading-7 text-[#e7e2d6]">{r}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/journal" className="btn-gold w-full sm:w-auto">Explore the Trade Journal <ArrowRight size={14} /></Link>
              <Link href="/analysis" className="btn-outline w-full sm:w-auto">Market Analysis</Link>
            </div>
          </div>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            align="center"
            kicker="09 · My Philosophy"
            title="Discipline Over"
            highlight="Emotions."
            desc="Trading is not about winning every trade. It is about managing risk and making better decisions over time."
          />
          <div className="mx-auto mt-12 grid max-w-4xl gap-px bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-5">
            {philosophy.map((p, i) => (
              <div key={p} className="bg-[#100f0d] p-5 text-center">
                <p className="font-serif text-2xl text-[#ebbc4f]/70">0{i + 1}</p>
                <p className="mt-3 text-[0.85rem] leading-6 text-[#e7e2d6]">{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
      <FloatingConnect />
    </div>
  );
}
