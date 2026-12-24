import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Shield, Target, TrendingUp } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { SiteFooter } from "@/components/SiteFooter";
import { FloatingConnect } from "@/components/FloatingConnect";
import { journey, otherMarkets, philosophy } from "@/lib/portfolio-data";

export const metadata: Metadata = {
  title: "About Me | Vaibhav Nirgude — FXSarKar",
  description:
    "The trader behind FXSarKar. Vaibhav Nirgude on trading philosophy, Gold (XAUUSD), Forex markets, institutional concepts and disciplined execution.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#f2f2f2]">
      <SiteHeader />
      <PageHero
        index="01"
        kicker="About Me"
        title="The Trader Behind"
        highlight="FXSarKar."
        desc="I believe trading is a skill developed through experience, discipline and continuous learning."
      />

      {/* PROFILE + BIO */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="relative">
            <div className="relative overflow-hidden border border-white/10">
              <div className="relative aspect-[4/5]">
                <Image
                  src="/images/mentor-portrait-detail.jpg"
                  alt="Vaibhav Nirgude — Founder of FXSarKar"
                  fill
                  sizes="(max-width:1024px) 92vw, 38vw"
                  className="object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/75 via-transparent to-transparent" />
              </div>
              <div className="border-t border-[#ebbc4f]/20 bg-[#100f0d] px-6 py-5">
                <p className="text-[9px] uppercase tracking-[0.22em] text-[#ebbc4f]">Founder · FXSarKar</p>
                <p className="mt-1 font-serif text-2xl text-[#f2f2f2]">Vaibhav Nirgude</p>
                <p className="mt-1 text-[0.82rem] text-[#a9a397]">Independent Forex Trader &amp; Market Analyst</p>
              </div>
            </div>
          </div>

          <div className="lg:pt-4">
            <SectionHeading kicker="Personal Profile" title="Independent trader, analyst" highlight="and learner." />
            <div className="mt-7 space-y-5 text-[0.96rem] leading-8 text-[#cfc8b9]">
              <p>
                I am Vaibhav Nirgude, an independent trader passionate about financial markets, technical analysis,
                price action and institutional trading concepts.
              </p>
              <p>
                My interest in financial markets has led me to explore different trading methodologies, including Smart
                Money Concepts, ICT concepts, price action and market structure analysis.
              </p>
              <p>
                I focus primarily on <span className="text-[#f2f2f2]">Gold (XAUUSD)</span> and Forex markets. My
                objective is to develop a structured trading approach that prioritizes capital preservation and
                consistent execution over emotional decision-making.
              </p>
              <p>
                My trading philosophy revolves around patience, precision, consistency and continuous improvement.
              </p>
            </div>

            <div className="mt-10 grid gap-px border border-white/[0.08] bg-white/[0.08] sm:grid-cols-3">
              {[
                { icon: TrendingUp, k: "Primary Focus", v: "Gold & Forex" },
                { icon: Target, k: "Method", v: "SMC · ICT · Price Action" },
                { icon: Shield, k: "Priority", v: "Capital Preservation" },
              ].map((x) => {
                const Icon = x.icon;
                return (
                  <div key={x.k} className="bg-[#100f0d] p-5">
                    <Icon size={18} className="text-[#ebbc4f]" />
                    <p className="mt-4 text-[9px] uppercase tracking-[0.18em] text-[#8f8a80]">{x.k}</p>
                    <p className="mt-1 text-[0.88rem] font-medium text-[#f2f2f2]">{x.v}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* JOURNEY */}
      <section id="journey" className="border-y border-white/[0.06] bg-[#0e0d0c] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div>
              <SectionHeading
                kicker="06 · Trading Journey"
                title="Learning. Practising."
                highlight="Improving."
                desc="Every trading experience provides an opportunity to learn. I believe long-term development matters more than short-term excitement."
              />
              <div className="mt-8 border-l-2 border-[#ebbc4f]/50 pl-5">
                <p className="font-serif text-xl italic leading-8 text-[#f2f2f2]">
                  “Long-term development matters more than short-term excitement.”
                </p>
              </div>
            </div>
            <div className="border-t border-white/[0.08]">
              {journey.map((j, i) => (
                <div key={j} className="flex items-start gap-5 border-b border-white/[0.08] py-5">
                  <span className="font-serif text-xl text-[#ebbc4f]/60">0{i + 1}</span>
                  <p className="text-[0.94rem] leading-7 text-[#d7d1c3]">{j}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PHILOSOPHY + MARKETS */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionHeading kicker="09 · My Philosophy" title="Discipline Over" highlight="Emotions." />
              <p className="mt-5 text-[0.94rem] leading-8 text-[#b9b3a4]">
                I believe successful trading requires patience, consistency and the ability to control emotions. Trading
                is not about winning every trade. It is about managing risk and making better decisions over time.
              </p>
              <ol className="mt-8 space-y-3">
                {philosophy.map((p, i) => (
                  <li key={p} className="flex items-start gap-4 border-b border-white/[0.07] pb-3">
                    <span className="font-serif text-lg text-[#ebbc4f]/70">{i + 1}.</span>
                    <span className="text-[0.92rem] text-[#e7e2d6]">{p}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="relative overflow-hidden border border-[#ebbc4f]/20 bg-[#12100d] p-7 sm:p-9">
              <div className="absolute inset-0 opacity-10" aria-hidden="true">
                <Image src="/images/mentor-chart-art.jpg" alt="" fill sizes="50vw" className="object-cover" />
              </div>
              <div className="relative">
                <p className="text-[9.5px] font-semibold uppercase tracking-[0.24em] text-[#ebbc4f]">03 · Trading Markets</p>
                <h3 className="mt-4 font-serif text-2xl text-[#f2f2f2] sm:text-3xl">Primary Market: Gold</h3>
                <p className="mt-3 text-[0.9rem] leading-7 text-[#cfc8b9]">
                  XAUUSD is my primary market of interest. I study gold price movements through market structure,
                  liquidity, institutional concepts and technical analysis.
                </p>
                <div className="mt-7 flex items-center justify-between border border-[#ebbc4f]/25 bg-[#ebbc4f]/[0.06] px-5 py-4">
                  <div>
                    <p className="font-serif text-2xl text-[#ebbc4f]">XAUUSD</p>
                    <p className="text-[10px] uppercase tracking-[0.16em] text-[#b9b3a4]">Gold · Primary</p>
                  </div>
                  <TrendingUp size={22} className="text-[#ebbc4f]" />
                </div>
                <p className="mt-7 text-[10px] uppercase tracking-[0.2em] text-[#9d978a]">Other Markets</p>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {otherMarkets.map((m) => (
                    <div key={m.symbol} className="border border-white/[0.08] bg-[#100f0d] px-4 py-3">
                      <p className="text-[0.88rem] font-semibold text-[#f2f2f2]">{m.symbol}</p>
                      <p className="text-[10px] text-[#8f8a80]">{m.type}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link href="/expertise" className="btn-gold w-full sm:w-auto">Trading Expertise <ArrowRight size={14} /></Link>
                  <Link href="/strategy" className="btn-outline w-full sm:w-auto">My Strategy</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-white/[0.06] bg-[#0e0d0c] py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 sm:px-8 md:flex-row md:items-center">
          <div className="flex items-center gap-4">
            <BookOpen size={22} className="text-[#ebbc4f]" />
            <div>
              <p className="font-serif text-xl text-[#f2f2f2]">10 · FXSarKar</p>
              <p className="mt-1 text-sm text-[#a9a397]">
                A trading identity built around knowledge, analytical thinking and disciplined practices.
              </p>
            </div>
          </div>
          <Link href="/course" className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#ebbc4f] hover:text-[#f6de8a]">
            Explore the Course <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      <SiteFooter />
      <FloatingConnect />
    </div>
  );
}
