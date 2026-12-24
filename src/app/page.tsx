import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  CandlestickChart,
  Compass,
  GitBranch,
  Layers,
  LineChart,
  Repeat2,
  Shield,
  Target,
  TrendingUp,
  Waves,
} from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SectionHeading } from "@/components/SectionHeading";
import { LiveGoldChart } from "@/components/LiveGoldChart";
import { SiteFooter } from "@/components/SiteFooter";
import { FloatingConnect } from "@/components/FloatingConnect";
import { InstagramIcon } from "@/components/InstagramIcon";
import {
  analysisFocus,
  instagramHandle,
  instagramUrl,
  otherMarkets,
  philosophy,
} from "@/lib/portfolio-data";

const quickLinks = [
  { href: "/about", label: "About Me", note: "The trader behind FXSarKar", icon: Compass },
  { href: "/expertise", label: "Trading Expertise", note: "SMC, structure & price action", icon: Layers },
  { href: "/strategy", label: "Trading Strategy", note: "1H · 5M · 1M + risk model", icon: Target },
  { href: "/journal", label: "Trade Journal", note: "Every trade has a lesson", icon: LineChart },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#f2f2f2]">
      <SiteHeader />

      {/* HERO + PROFESSIONAL TRADER PROFILE */}
      <section className="relative overflow-hidden pt-[72px]">
        <div className="absolute inset-0">
          <Image src="/images/mentor-hero-bg.jpg" alt="" fill priority sizes="100vw" className="object-cover object-center opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/88 to-[#0a0a0a]/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-[#0a0a0a]/40" />
          <div className="absolute inset-0 chart-grid opacity-20" />
        </div>

        <div className="relative mx-auto grid min-h-[calc(100svh-72px)] max-w-7xl items-center gap-12 px-5 pb-12 pt-12 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14 lg:py-16">
          <div className="max-w-2xl">
            <p className="section-kicker fade-up"><span>Vaibhav Nirgude · Founder of FXSarKar</span></p>
            <h1 className="fade-up delay-1 mt-6 font-serif text-[2.7rem] leading-[1.02] tracking-[-0.02em] sm:text-6xl lg:text-[4.6rem]">
              Master The Market.
              <br />
              <span className="text-gold-gradient italic">Control The Risk.</span>
              <br />
              Build Consistency.
            </h1>
            <p className="fade-up delay-2 mt-6 max-w-xl text-[0.98rem] leading-8 text-[#d6cfbf] sm:text-lg">
              Welcome to my professional trading portfolio. I am Vaibhav Nirgude, an independent trader passionate
              about financial markets, technical analysis, price action and institutional trading concepts.
            </p>
            <p className="fade-up delay-2 mt-4 max-w-xl text-[0.92rem] leading-7 text-[#b9b3a4]">
              My primary focus is understanding market behaviour, identifying high-probability trading opportunities
              and maintaining a disciplined approach to risk management.
            </p>

            <div className="fade-up delay-3 mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#live-chart" className="btn-gold w-full sm:w-auto">
                Live Gold Chart <ArrowRight size={15} />
              </a>
              <Link href="/about" className="btn-outline w-full sm:w-auto">
                About the Trader <ArrowRight size={15} />
              </Link>
            </div>

            <div className="fade-up delay-4 mt-10 grid max-w-lg grid-cols-3 gap-5 border-t border-white/[0.09] pt-7">
              {[
                { k: "Primary Market", v: "Gold · XAUUSD" },
                { k: "Approach", v: "SMC & Price Action" },
                { k: "Core Principle", v: "Risk Before Profit" },
              ].map((x) => (
                <div key={x.k}>
                  <p className="text-[9px] uppercase tracking-[0.18em] text-[#8f8a80]">{x.k}</p>
                  <p className="mt-1.5 text-[0.8rem] font-medium text-[#e7e2d6] sm:text-[0.88rem]">{x.v}</p>
                </div>
              ))}
            </div>
          </div>

          {/* PROFESSIONAL TRADER PROFILE */}
          <div className="fade-up delay-2 relative mx-auto w-full max-w-[25rem] lg:max-w-none">
            <div className="absolute -inset-3 hidden border border-[#ebbc4f]/15 sm:block" aria-hidden="true" />
            <div className="relative overflow-hidden border border-[#ebbc4f]/25 bg-[#12100d] shadow-[0_35px_100px_rgba(0,0,0,0.65)]">
              <div className="relative aspect-[4/5]">
                <Image
                  src="/images/mentor-portrait.jpg"
                  alt="Vaibhav Nirgude — Founder of FXSarKar, Independent Forex Trader & Market Analyst"
                  fill
                  priority
                  sizes="(max-width: 1024px) 88vw, 38vw"
                  className="object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
                <div className="absolute left-4 top-4 border border-[#ebbc4f]/35 bg-[#0a0a0a]/70 px-3 py-2 backdrop-blur">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#ebbc4f]">Trader Profile</p>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#ebbc4f]">Founder · FXSarKar</p>
                  <p className="mt-2 font-serif text-3xl text-[#f2f2f2] sm:text-4xl">Vaibhav Nirgude</p>
                  <p className="mt-1 text-[0.8rem] text-[#b9b3a4]">Independent Forex Trader &amp; Market Analyst</p>
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-white/[0.08] bg-[#0f0e0c] px-6 py-4">
                <span className="text-[10px] uppercase tracking-[0.16em] text-[#9d978a]">Forex · Gold · Crypto</span>
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.14em] text-[#ebbc4f] hover:text-[#f6de8a]"
                >
                  <InstagramIcon size={14} /> @{instagramHandle}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 1. LIVE GOLD MARKET CHART */}
      <section id="live-chart" className="border-y border-white/[0.06] bg-[#0e0d0c] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              kicker="Live Market View"
              title="Live Gold"
              highlight="Market Chart."
              desc="Tracking XAUUSD in real time through market structure, liquidity and institutional concepts."
            />
            <div className="flex flex-wrap gap-2 lg:justify-end">
              <span className="chip"><TrendingUp size={12} /> XAUUSD · Primary Market</span>
              <span className="chip"><BarChart3 size={12} /> 1H / 5M / 1M</span>
            </div>
          </div>

          <div className="mt-10">
            <LiveGoldChart height={480} />
          </div>

          <div className="mt-6 grid gap-px border border-white/[0.07] bg-white/[0.07] sm:grid-cols-2 lg:grid-cols-3">
            {otherMarkets.slice(0, 3).map((m) => (
              <div key={m.symbol} className="flex items-center justify-between bg-[#100f0d] px-5 py-4">
                <div>
                  <p className="text-[0.9rem] font-semibold text-[#f2f2f2]">{m.symbol}</p>
                  <p className="mt-0.5 text-[11px] text-[#8f8a80]">{m.name}</p>
                </div>
                <span className="text-[9px] uppercase tracking-[0.16em] text-[#ebbc4f]/80">{m.type}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. LATEST XAUUSD MARKET ANALYSIS */}
      <section id="xauusd-analysis" className="relative overflow-hidden py-20 sm:py-28">
        <div className="absolute inset-0">
          <Image src="/images/mentor-chart-art.jpg" alt="" fill sizes="100vw" className="object-cover opacity-14" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/90 to-[#0a0a0a]/70" />
        </div>
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div>
              <SectionHeading
                kicker="Market Observations"
                title="Latest XAUUSD"
                highlight="Market Analysis."
                desc="Gold is my primary market of interest. I study XAUUSD price movements through market structure, liquidity, institutional concepts and technical analysis."
              />
              <div className="mt-8 border-l-2 border-[#ebbc4f]/50 pl-5">
                <p className="font-serif text-xl italic leading-8 text-[#f2f2f2]">
                  “Analysis before decisions. Patience before execution.”
                </p>
              </div>
              <div className="mt-9">
                <Link
                  href="/analysis"
                  className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#ebbc4f] transition-colors hover:text-[#f6de8a]"
                >
                  Open Market Analysis <ArrowRight size={14} />
                </Link>
              </div>
            </div>

            <div className="border-t border-white/[0.08]">
              {analysisFocus.map((a, i) => {
                const Icon = a.icon;
                return (
                  <div key={a.title} className="flex items-start gap-4 border-b border-white/[0.08] py-5">
                    <span className="font-serif text-lg text-[#ebbc4f]/55">0{i + 1}</span>
                    <div className="icon-medallion h-10 w-10"><Icon size={17} /></div>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-[0.95rem] font-medium text-[#f2f2f2]">{a.title}</h3>
                      <p className="mt-1 text-[0.83rem] leading-6 text-[#a9a397]">{a.text}</p>
                    </div>
                  </div>
                );
              })}
              <p className="mt-5 text-[11px] leading-6 text-[#8f8a80]">
                All analysis represents personal market observations for educational purposes and is not guaranteed to
                produce profitable results. Dated XAUUSD breakdowns are published as market notes — no trade signals are
                issued.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK NAVIGATION / PORTFOLIO SECTIONS */}
      <section className="border-y border-white/[0.06] bg-[#0e0d0c] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading kicker="Explore the Portfolio" title="A structured view of" highlight="my trading." />
          <div className="mt-10 divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {quickLinks.map((l) => {
              const Icon = l.icon;
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className="group flex items-center gap-5 py-5 transition-colors hover:bg-white/[0.015] sm:gap-7 sm:px-3"
                >
                  <div className="icon-medallion h-11 w-11 group-hover:border-[#ebbc4f]/60"><Icon size={18} /></div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-serif text-xl text-[#f2f2f2] transition-colors group-hover:text-[#ebbc4f] sm:text-2xl">
                      {l.label}
                    </h3>
                    <p className="mt-0.5 text-[0.82rem] text-[#9d978a]">{l.note}</p>
                  </div>
                  <ArrowUpRight size={18} className="shrink-0 text-[#8f8a80] transition-colors group-hover:text-[#ebbc4f]" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* PHILOSOPHY BAND */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[#ebbc4f]/35 bg-[#ebbc4f]/[0.05]">
                <Shield size={30} className="text-[#ebbc4f]" />
              </div>
              <p className="section-kicker mt-8">My Philosophy</p>
              <h2 className="mt-5 font-serif text-3xl leading-tight text-[#f2f2f2] sm:text-5xl">
                Discipline Over <span className="text-gold-gradient italic">Emotions.</span>
              </h2>
              <p className="mt-5 max-w-md text-[0.92rem] leading-7 text-[#b9b3a4]">
                Trading is not about winning every trade. It is about managing risk and making better decisions over
                time.
              </p>
            </div>
            <div className="grid gap-px bg-white/[0.08] sm:grid-cols-2">
              {philosophy.map((p, i) => (
                <div key={p} className="flex items-start gap-4 bg-[#100f0d] p-6">
                  <span className="font-serif text-xl text-[#ebbc4f]/60">0{i + 1}</span>
                  <p className="text-[0.92rem] leading-6 text-[#e7e2d6]">{p}</p>
                </div>
              ))}
              <div className="flex items-center gap-4 bg-[#14110c] p-6">
                <Waves size={18} className="text-[#ebbc4f]" />
                <p className="text-[0.85rem] italic text-[#d3ccbd]">Patience · Precision · Consistency · Continuous improvement</p>
              </div>
              <Link href="/contact" className="group flex items-center justify-between bg-[#14110c] p-6 transition-colors hover:bg-[#1b1710]">
                <span className="text-[0.85rem] font-semibold uppercase tracking-[0.16em] text-[#ebbc4f]">Let’s Connect</span>
                <ArrowRight size={17} className="text-[#ebbc4f] transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
      <FloatingConnect />
    </div>
  );
}
