import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  CalendarDays,
  CandlestickChart,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Compass,
  Globe,
  GraduationCap,
  LineChart,
  MessageCircle,
  Newspaper,
  NotebookPen,
  Route,
  Scale,
  Shield,
  Target,
  Users,
  Wallet,
} from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SectionHeading } from "@/components/SectionHeading";
import { SiteFooter } from "@/components/SiteFooter";
import { FloatingConnect } from "@/components/FloatingConnect";
import { identity } from "@/lib/content";

export const metadata: Metadata = {
  title: "Forex Mastery Program | FXSarKar",
  description:
    "A structured 48-class live online Forex education and mentorship program by Vaibhav Nirgude, Founder of FXSarKar. Learn price action, fundamentals, risk management and a repeatable process.",
};

const stats = [
  { value: "48", label: "Live Classes" },
  { value: "8", label: "Weeks of Mentorship" },
  { value: "60–90", label: "Minutes per Class" },
  { value: "3", label: "Structured Stages" },
];

const stages = [
  {
    number: "01",
    name: "Know the Forex",
    classes: "Classes 1–8",
    icon: BookOpen,
    image: "/images/course-stage-1.jpg",
    description:
      "Build a solid foundation in how the Forex market works, the tools you use and the risk rules that protect your capital.",
    points: [
      "Currency pairs, pips and pip value",
      "Lot sizes, leverage and margin",
      "Market sessions and liquidity",
      "TradingView, MT5 and risk basics",
    ],
  },
  {
    number: "02",
    name: "Understand the Forex",
    classes: "Classes 9–16",
    icon: Globe,
    image: "/images/course-stage-2.jpg",
    description:
      "Learn what actually moves currencies and gold. Read economic data and central bank decisions with real context.",
    points: [
      "Inflation: CPI and PPI",
      "Employment data and NFP",
      "Central banks, rates and FOMC",
      "USD strength, yields and gold",
    ],
  },
  {
    number: "03",
    name: "Be a Part of Forex",
    classes: "Classes 17–48",
    icon: Route,
    image: "/images/course-stage-3.jpg",
    description:
      "Move from understanding to execution with market structure, Smart Money Concepts and a repeatable top-down model.",
    points: [
      "BOS, CHOCH and liquidity",
      "Order Blocks and Fair Value Gaps",
      "Top-down 1H / 5M / 1M model",
      "Backtesting, journaling and psychology",
    ],
  },
];

const rhythm = [
  { time: "20 min", title: "Core Concept", desc: "One idea explained clearly, in plain language before the jargon.", icon: BookOpen },
  { time: "25 min", title: "Live Chart Demo", desc: "Real TradingView walkthroughs so you see the process in action.", icon: LineChart },
  { time: "20 min", title: "Guided Practice", desc: "Mark charts, complete exercises and apply the concept yourself.", icon: NotebookPen },
  { time: "10 min", title: "Q&A & Homework", desc: "Resolve doubts and leave with a clear practice task.", icon: MessageCircle },
];

const curriculum = [
  {
    id: "01",
    title: "Know the Forex",
    range: "Classes 1–8",
    icon: BookOpen,
    items: [
      "Introduction to financial markets & Forex",
      "Currency pairs: majors, minors & crosses",
      "Bid, ask, spread, pips & pip value",
      "Lot sizes, leverage & margin",
      "Market sessions, liquidity & volatility",
      "Brokers, trading accounts & platform basics",
      "TradingView & MT5: charts, orders & tools",
      "Risk management basics, order types & foundation assessment",
    ],
  },
  {
    id: "02",
    title: "Understand the Forex",
    range: "Classes 9–16",
    icon: Newspaper,
    items: [
      "Fundamental analysis: how economic factors influence markets",
      "Inflation: CPI & PPI",
      "Employment data: NFP & unemployment",
      "Central banks, interest rates & FOMC",
      "Actual vs. forecast vs. previous data",
      "USD strength, Treasury yields & gold relationships",
      "Economic calendar analysis & high-impact news risk",
      "Fundamental case studies & weekly assessment",
    ],
  },
  {
    id: "03A",
    title: "Chart Reading & Structure",
    range: "Classes 17–22",
    icon: CandlestickChart,
    items: [
      "Candlesticks, wicks & price action",
      "Trends, ranges, HH, HL, LH & LL",
      "Support & resistance",
      "Demand & supply zones",
      "Break of Structure (BOS)",
      "Change of Character (CHOCH)",
    ],
  },
  {
    id: "03B",
    title: "Smart Money Concepts",
    range: "Classes 23–28",
    icon: BarChart3,
    items: [
      "Liquidity: equal highs/lows & swing liquidity",
      "Liquidity sweeps & stop-run concepts",
      "Order Blocks (OB)",
      "Fair Value Gaps (FVG)",
      "Inducement & displacement",
      "Premium, discount & Fibonacci applications",
    ],
  },
  {
    id: "03C",
    title: "Advanced Concepts",
    range: "Classes 29–34",
    icon: Compass,
    items: [
      "Quasimodo (QML) patterns",
      "Advanced market structure & dual CHOCH",
      "Combining liquidity, OB & FVG",
      "Multi-timeframe analysis",
      "Higher-timeframe zones & zone refinement",
      "Chart-marking workshop & setup identification",
    ],
  },
  {
    id: "03D",
    title: "Execution Model",
    range: "Classes 35–40",
    icon: Target,
    items: [
      "Build a top-down analysis routine",
      "1H higher-timeframe zone selection",
      "5M setup identification & filters",
      "1M entry confirmation",
      "Entry triggers, invalidation & stop-loss placement",
      "Take-profit planning, risk-to-reward & trade management",
    ],
  },
  {
    id: "03E",
    title: "Practical Development",
    range: "Classes 41–48",
    icon: GraduationCap,
    items: [
      "Create a written trading plan",
      "Strategy backtesting & chart replay",
      "Historical case study: valid setup",
      "Historical case study: failed setup",
      "Demo execution & trade journaling",
      "Psychology, discipline & common mistakes",
      "Student chart presentation & strategy review",
      "Final assessment, feedback & next-step plan",
    ],
  },
];

const outcomes = [
  "Explain forex terms, pairs, costs, leverage and margin with confidence.",
  "Interpret key economic releases and their effect on currencies and gold.",
  "Read price charts and mark market structure, liquidity and key zones.",
  "Write a trading plan with entry criteria, invalidation and risk limits.",
  "Practise analysis and execution on historical charts or a demo account.",
  "Keep a trading journal and review trades by process, not just outcome.",
];

const reasons = [
  { icon: Compass, title: "Structured Learning Path", text: "A clear three-stage journey from foundations to execution, so you always know what to learn next." },
  { icon: LineChart, title: "Live Chart-Based Teaching", text: "Concepts are taught on real charts with historical case studies, not just slides or theory." },
  { icon: Shield, title: "Risk-First Mindset", text: "Every lesson reinforces capital protection, defined invalidation and responsible decisions." },
  { icon: BookOpen, title: "Process Over Hype", text: "No signals and no guaranteed returns. You learn a repeatable process you can own and improve." },
  { icon: Users, title: "Mentor-Led Guidance", text: "Direct instruction, doubt-solving and feedback that help you build independent thinking." },
  { icon: Scale, title: "Practical & Honest", text: "Demo practice, journaling and real expectations. Trading involves risk, and we never hide that." },
];

const faqs = [
  { q: "Is this course suitable for beginners?", a: "Yes. The program starts from the absolute basics in Stage 1 (Know the Forex) and builds step by step. No prior trading experience is required." },
  { q: "How are the classes conducted?", a: "Classes are live, instructor-led online group sessions. Each session runs 60–90 minutes and includes concept teaching, live chart demonstration, guided practice and Q&A." },
  { q: "Will I get recordings and notes?", a: "Yes. Students receive digital class notes, chart-marking assignments and class recordings for a set period after the course, along with access to a private student group for questions." },
  { q: "Do you provide trading signals or guaranteed returns?", a: "No. FXSarKar provides education only. We do not provide investment advice, trading signals, account management or guaranteed results. The goal is to help you build your own process." },
  { q: "What do I need to get started?", a: "A laptop or phone with a stable internet connection, a free TradingView account and the willingness to learn and practise consistently. Platform setup is covered in the course." },
];

export default function CoursePage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#f2f2f2]">
      <SiteHeader />

      {/* HERO */}
      <section className="relative overflow-hidden pt-[72px]">
        <div className="absolute inset-0">
          <Image src="/images/course-hero-art.jpg" alt="" fill priority sizes="100vw" className="object-cover object-center opacity-45" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/88 to-[#0a0a0a]/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-[#0a0a0a]/45" />
          <div className="absolute inset-0 chart-grid opacity-20" />
        </div>

        <div className="relative mx-auto grid min-h-[calc(100svh-72px)] max-w-7xl items-center gap-10 px-5 pb-12 pt-12 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:py-16">
          <div className="max-w-2xl">
            <p className="section-kicker fade-up"><span>Online Forex Education &amp; Mentorship</span></p>
            <h1 className="fade-up delay-1 mt-6 font-serif text-[2.7rem] leading-[1.02] tracking-[-0.02em] sm:text-6xl lg:text-[4.6rem]">
              Forex <span className="text-gold-gradient italic">Mastery</span> Program
            </h1>
            <p className="fade-up delay-2 mt-6 max-w-xl text-[0.98rem] leading-8 text-[#d6cfbf] sm:text-lg">
              A structured, rules-based path from your first currency pair to a written trading plan. Learn the market,
              read price action and manage risk, step by step — with{" "}
              <Link href="/" className="text-[#f2f2f2] underline decoration-[#ebbc4f]/60 underline-offset-4 hover:text-[#ebbc4f]">
                Vaibhav Nirgude
              </Link>
              , Founder of FXSarKar.
            </p>
            <div className="fade-up delay-3 mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#enroll" className="btn-gold w-full sm:w-auto">Join the Program <ArrowRight size={15} /></a>
              <a href="#curriculum" className="btn-outline w-full sm:w-auto">Explore Curriculum</a>
            </div>
            <div className="fade-up delay-4 mt-9 flex flex-wrap gap-x-6 gap-y-3 text-[11px] uppercase tracking-[0.14em] text-[#b9b3a4]">
              <span className="inline-flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-[#ebbc4f]" />Live instructor-led</span>
              <span className="inline-flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-[#ebbc4f]" />Risk-first approach</span>
              <span className="inline-flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-[#ebbc4f]" />Education only</span>
            </div>
          </div>

          <div className="fade-up delay-2 relative">
            <div className="relative overflow-hidden border border-[#ebbc4f]/22 bg-[#12100d] shadow-[0_30px_90px_rgba(0,0,0,0.55)]">
              <div className="relative aspect-[4/3.2]">
                <Image src="/images/course-stage-3.jpg" alt="Gold candlestick chart artwork representing structured market analysis" fill sizes="(max-width: 1024px) 92vw, 40vw" className="object-cover opacity-75" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.24em] text-[#ebbc4f]">FXSarKar Philosophy</p>
                  <p className="mt-2 font-serif text-2xl italic text-[#f2f2f2] sm:text-3xl">“Risk first. Profit second.”</p>
                </div>
              </div>
              <div className="grid grid-cols-2 divide-x divide-y divide-white/[0.07] border-t border-white/[0.07] bg-[#0f0e0c] sm:grid-cols-4 sm:divide-y-0">
                {stats.map((s) => (
                  <div key={s.label} className="px-3 py-4 text-center sm:px-4">
                    <p className="font-serif text-xl text-[#ebbc4f] sm:text-2xl">{s.value}</p>
                    <p className="mt-1 text-[9px] uppercase leading-4 tracking-[0.12em] text-[#9d978a]">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FORMAT / CLASSROOM */}
      <section className="border-y border-white/[0.06] bg-[#0e0d0c] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
            <div className="relative overflow-hidden border border-white/10">
              <div className="relative min-h-[430px]">
                <Image src="/images/course-brand-bg.jpg" alt="FXSarKar brand visual for live online classes" fill sizes="(max-width:1024px) 92vw, 46vw" className="object-cover opacity-55" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/60 to-[#0a0a0a]/20" />
                <div className="relative flex h-full flex-col justify-end p-7 sm:p-9">
                  <p className="section-kicker">Program Format</p>
                  <h3 className="mt-4 font-serif text-3xl text-[#f2f2f2] sm:text-4xl">Built for real learning.</h3>
                  <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6">
                    {[
                      { icon: BookOpen, label: "Total Classes", value: "48 Live Classes" },
                      { icon: CalendarDays, label: "Duration", value: "8 Weeks" },
                      { icon: Clock3, label: "Session Length", value: "60–90 Minutes" },
                      { icon: Users, label: "Delivery", value: "Live Online Group" },
                    ].map((f) => {
                      const Icon = f.icon;
                      return (
                        <div key={f.label} className="flex gap-3">
                          <Icon size={17} className="mt-0.5 shrink-0 text-[#ebbc4f]" />
                          <div>
                            <p className="text-[0.95rem] font-medium text-[#f2f2f2]">{f.value}</p>
                            <p className="mt-1 text-[11px] uppercase tracking-[0.12em] text-[#b9b3a4]">{f.label}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  <p className="mt-8 border-t border-white/10 pt-5 text-[0.84rem] leading-6 text-[#cfc8b9]">
                    6 live classes per week + 1 dedicated rest &amp; revision day for catch-up, independent chart review
                    and journaling.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <SectionHeading kicker="Classroom Rhythm" title="Every session" highlight="has a purpose." desc="A practical 75-minute structure that balances explanation, live market context and guided practice." />
              <div className="mt-8">
                {rhythm.map((r) => {
                  const Icon = r.icon;
                  return (
                    <div key={r.title} className="flex gap-5 border-b border-white/[0.08] py-5 first:pt-0 last:border-0">
                      <div className="icon-medallion h-11 w-11"><Icon size={18} /></div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                          <p className="text-[0.98rem] font-medium text-[#f2f2f2]">{r.title}</p>
                          <span className="font-serif text-sm text-[#ebbc4f]">{r.time}</span>
                        </div>
                        <p className="mt-1.5 text-[0.84rem] leading-6 text-[#b9b3a4]">{r.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
                  <span key={d} className="border border-[#ebbc4f]/20 bg-[#ebbc4f]/[0.05] px-3 py-1.5 text-[9px] uppercase tracking-[0.14em] text-[#e7dcc2]">{d} · Live</span>
                ))}
                <span className="border border-white/10 px-3 py-1.5 text-[9px] uppercase tracking-[0.14em] text-[#9d978a]">Sun · Revision</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* THREE-STAGE JOURNEY WITH STAGE IMAGES */}
      <section id="program" className="relative overflow-hidden py-20 sm:py-28">
        <div className="absolute inset-0 chart-grid opacity-10" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            kicker="The Learning Journey"
            title="From foundation"
            highlight="to execution."
            desc="The Forex Mastery Program is designed as a clear three-stage path. Each stage builds on the last, so you gain real understanding — not random information."
          />

          <div className="mt-14 space-y-14 sm:space-y-20">
            {stages.map((s, idx) => {
              const Icon = s.icon;
              const reverse = idx % 2 === 1;
              return (
                <div key={s.number} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                  <div className={`lg:col-span-5 ${reverse ? "lg:order-2" : ""}`}>
                    <div className="relative overflow-hidden border border-white/10 bg-[#12100d]">
                      <div className="relative aspect-[4/3.3]">
                        <Image src={s.image} alt={`${s.name} stage visual`} fill sizes="(max-width:1024px) 92vw, 40vw" className="object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/70 via-transparent to-transparent" />
                        <div className="absolute left-5 top-5 flex items-center gap-3 border border-[#ebbc4f]/30 bg-[#0a0a0a]/75 px-3 py-2 backdrop-blur">
                          <Icon size={15} className="text-[#ebbc4f]" />
                          <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#ebbc4f]">Stage {s.number}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className={`lg:col-span-7 ${reverse ? "lg:order-1" : ""}`}>
                    <div className="flex flex-wrap items-center gap-4">
                      <span className="font-serif text-4xl leading-none text-[#ebbc4f]/45">{s.number}</span>
                      <div className="h-px w-12 bg-[#ebbc4f]/40" />
                      <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#ebbc4f]">{s.classes}</span>
                    </div>
                    <h3 className="mt-4 font-serif text-3xl text-[#f2f2f2] sm:text-4xl">{s.name}</h3>
                    <p className="mt-4 max-w-xl text-[0.94rem] leading-7 text-[#b9b3a4]">{s.description}</p>
                    <ul className="mt-6 grid gap-3 border-t border-white/[0.08] pt-6 sm:grid-cols-2">
                      {s.points.map((p) => (
                        <li key={p} className="flex items-start gap-3 text-[0.86rem] text-[#d6d0c3]">
                          <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-[#ebbc4f]" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CURRICULUM */}
      <section id="curriculum" className="border-y border-white/[0.06] bg-[#0e0d0c] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              kicker="Complete Curriculum"
              title="48 live classes."
              highlight="One clear roadmap."
              desc="Every topic is taught sequentially so beginners and developing traders build complete clarity at each step. No confusion, no random lessons."
            />
            <p className="max-w-sm text-[0.84rem] leading-6 text-[#b9b3a4] lg:text-right">
              Tap a module to see the full class-by-class breakdown.
            </p>
          </div>

          <div className="mt-12 grid gap-4 xl:grid-cols-2">
            {curriculum.map((block) => {
              const Icon = block.icon;
              return (
                <details key={block.id} className="group border border-white/[0.08] bg-[#12100d] open:border-[#ebbc4f]/28">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-4 px-5 py-5 sm:px-6 [&::-webkit-details-marker]:hidden">
                    <div className="flex min-w-0 items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#ebbc4f]/20 bg-[#ebbc4f]/[0.05] text-[#ebbc4f]">
                        <Icon size={18} />
                      </div>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                          <span className="font-serif text-lg text-[#ebbc4f]/75">{block.id}</span>
                          <span className="text-[9px] uppercase tracking-[0.18em] text-[#9d978a]">{block.range}</span>
                        </div>
                        <h3 className="mt-1 font-serif text-[1.25rem] leading-tight text-[#f2f2f2] sm:text-[1.45rem]">{block.title}</h3>
                      </div>
                    </div>
                    <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center border border-white/10 text-[#9d978a] transition-all group-open:border-[#ebbc4f]/40 group-open:text-[#ebbc4f]">
                      <ChevronDown size={15} className="transition-transform group-open:rotate-180" />
                    </span>
                  </summary>
                  <div className="px-5 pb-6 sm:px-6">
                    <div className="mb-4 h-px bg-white/[0.08]" />
                    <ul className="space-y-2.5">
                      {block.items.map((item, i) => (
                        <li key={item} className="flex items-start gap-3 text-[0.84rem] leading-6 text-[#d3ccbd]">
                          <span className="mt-0.5 w-5 shrink-0 font-mono text-[10px] text-[#ebbc4f]/70">{String(i + 1).padStart(2, "0")}</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </details>
              );
            })}
          </div>
        </div>
      </section>

      {/* OUTCOMES / WHO */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionHeading
                kicker="What You Will Learn"
                title="Skills you can"
                highlight="actually use."
                desc="By the end of the program, you won't just know terms — you'll have a framework for reading the market and managing your decisions."
              />
              <div className="mt-8 space-y-4">
                {outcomes.map((o) => (
                  <div key={o} className="flex items-start gap-3 border-b border-white/[0.07] pb-4 last:border-0 last:pb-0">
                    <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-[#ebbc4f]" />
                    <p className="text-[0.9rem] leading-6 text-[#d7d1c3]">{o}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="border border-[#ebbc4f]/20 bg-[#12100d] p-7 sm:p-9">
                <p className="text-[9.5px] font-semibold uppercase tracking-[0.24em] text-[#ebbc4f]">Who this is for</p>
                <h3 className="mt-4 font-serif text-2xl leading-tight text-[#f2f2f2] sm:text-[2rem]">Built for serious learners.</h3>
                <div className="mt-8 space-y-6">
                  {[
                    { icon: GraduationCap, title: "Beginners", desc: "You're new to Forex and want a clear, honest starting point without confusion or hype." },
                    { icon: LineChart, title: "Developing traders", desc: "You know the basics but lack structure, consistency and a rules-based process." },
                    { icon: Shield, title: "Discipline-seekers", desc: "You want to stop chasing trades and start following a plan with proper risk management." },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.title} className="flex gap-4">
                        <div className="icon-medallion h-10 w-10"><Icon size={18} /></div>
                        <div>
                          <p className="font-medium text-[#f2f2f2]">{item.title}</p>
                          <p className="mt-1 text-[0.84rem] leading-6 text-[#b9b3a4]">{item.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="mt-8 border border-[#ebbc4f]/15 bg-[#ebbc4f]/[0.05] p-4">
                  <p className="text-[0.82rem] leading-6 text-[#d3ccbd]">
                    <span className="font-semibold text-[#ebbc4f]">Note:</span> This program is educational. It does not
                    provide signals, investment advice or profit guarantees.
                  </p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-4">
                <div className="border border-white/[0.08] bg-[#100f0d] p-5">
                  <Wallet size={18} className="text-[#ebbc4f]" />
                  <p className="mt-3 text-sm font-medium text-[#f2f2f2]">Risk-managed approach</p>
                  <p className="mt-1 text-[0.78rem] leading-5 text-[#9d978a]">Capital protection before profit chasing.</p>
                </div>
                <div className="border border-white/[0.08] bg-[#100f0d] p-5">
                  <NotebookPen size={18} className="text-[#ebbc4f]" />
                  <p className="mt-3 text-sm font-medium text-[#f2f2f2]">Journal &amp; review</p>
                  <p className="mt-1 text-[0.78rem] leading-5 text-[#9d978a]">Build decisions you can measure and improve.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY FXSARKAR */}
      <section className="border-y border-white/[0.06] bg-[#0e0d0c] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            align="center"
            kicker="Why FXSarKar"
            title="More than lessons."
            highlight="A trading mindset."
            desc="Education built around process, discipline and independent thinking — not signals, hype or false promises."
          />
          <div className="mt-12 grid gap-x-10 gap-y-8 border border-white/[0.08] bg-[#100f0d] p-7 sm:grid-cols-2 sm:p-9 lg:grid-cols-3">
            {reasons.map((r) => {
              const Icon = r.icon;
              return (
                <div key={r.title} className="flex gap-4">
                  <div className="icon-medallion h-10 w-10"><Icon size={16} /></div>
                  <div>
                    <h4 className="text-[0.95rem] font-semibold text-[#f2f2f2]">{r.title}</h4>
                    <p className="mt-1.5 text-[0.82rem] leading-6 text-[#a9a397]">{r.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ENROLLMENT */}
      <section id="enroll" className="relative overflow-hidden py-20 sm:py-28">
        <div className="absolute inset-0">
          <Image src="/images/course-hero-art.jpg" alt="" fill sizes="100vw" className="object-cover opacity-12" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/92 to-[#0a0a0a]/80" />
        </div>
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            align="center"
            kicker="Enrollment"
            title="Join the"
            highlight="Forex Mastery Program."
            desc="Choose the plan that fits you. Get full access to the structured 48-class live mentorship experience."
          />

          <div className="mx-auto mt-12 grid max-w-5xl gap-6 lg:grid-cols-2">
            <div className="plan-card p-7 sm:p-9">
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#b9b3a4]">Standard Enrollment</p>
              <div className="mt-5 flex items-end gap-3">
                <span className="font-serif text-5xl text-[#f2f2f2]">₹17,999</span>
              </div>
              <p className="mt-2 text-[0.88rem] text-[#b9b3a4]">Complete program · all 48 live classes</p>
              <div className="mt-7 h-px bg-white/[0.08]" />
              <ul className="mt-7 space-y-3.5">
                {[
                  "48 instructor-led live online classes",
                  "Digital class notes & chart-marking assignments",
                  "TradingView practice & chart-replay exercises",
                  "Weekly assessments & final practical assessment",
                  "Private student group for course questions",
                  "Class recordings for a set period after the course",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[0.86rem] leading-6 text-[#d3ccbd]">
                    <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[#ebbc4f]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <a href="#contact" className="btn-outline mt-8 w-full">Ask About Enrollment <ArrowRight size={14} /></a>
            </div>

            <div className="plan-card-gold relative p-7 sm:p-9">
              <div className="absolute right-5 top-5">
                <span className="bg-[#ebbc4f] px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.14em] text-[#0a0a0a]">Founding Batch</span>
              </div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#ebbc4f]">First Cohort Offer</p>
              <div className="mt-5 flex items-end gap-3">
                <span className="font-serif text-5xl text-[#ebbc4f]">₹14,999</span>
                <span className="mb-1.5 text-sm text-[#8f8a80] line-through">₹17,999</span>
              </div>
              <p className="mt-2 text-[0.88rem] text-[#b9b3a4]">Complete program · limited founding seats</p>
              <div className="mt-7 h-px bg-[#ebbc4f]/20" />
              <ul className="mt-7 space-y-3.5">
                {[
                  "Everything in Standard Enrollment",
                  "Founding batch pricing · save ₹3,000",
                  "Full 8-week structured mentorship",
                  "Direct mentor guidance & doubt-solving",
                  "Learn with the first FXSarKar cohort",
                  "Build your personal trading plan from day one",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[0.86rem] leading-6 text-[#f2f2f2]">
                    <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[#ebbc4f]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <a href="#contact" className="btn-gold mt-8 w-full">Enroll in Founding Batch <ArrowRight size={14} /></a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-white/[0.06] py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div>
            <SectionHeading kicker="FAQ" title="Common questions," highlight="clear answers." desc="A few things students usually ask before joining." />
            <p className="mt-8 text-[0.86rem] leading-7 text-[#b9b3a4]">
              Still unsure? Message us and we’ll share the full syllabus, schedule and terms.
            </p>
          </div>
          <div className="space-y-3">
            {faqs.map((f) => (
              <details key={f.q} className="group border border-white/[0.08] bg-[#12100d] open:border-[#ebbc4f]/20">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 sm:px-6 [&::-webkit-details-marker]:hidden">
                  <h3 className="pr-2 text-[0.95rem] font-medium text-[#f2f2f2] sm:text-[1.02rem]">{f.q}</h3>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-white/10 text-[#9d978a] transition-colors group-open:border-[#ebbc4f]/40 group-open:text-[#ebbc4f]">
                    <ChevronDown size={15} className="transition-transform group-open:rotate-180" />
                  </span>
                </summary>
                <div className="px-5 pb-6 sm:px-6">
                  <div className="mb-4 h-px bg-white/[0.08]" />
                  <p className="text-[0.86rem] leading-7 text-[#b9b3a4]">{f.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="border-t border-white/[0.06] bg-[#0e0d0c] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionHeading
                kicker="Contact"
                title="Ready to start your"
                highlight="trading journey?"
                desc="Reach out for the full syllabus, class schedule, fee details and enrollment terms. We'll help you understand if the program is the right fit for you."
              />
              <div className="mt-9 space-y-2">
                <a href={identity.instagramUrl} target="_blank" rel="noreferrer" className="group flex items-center gap-4 border-b border-white/[0.08] py-4">
                  <div className="icon-medallion h-11 w-11"><MessageCircle size={19} /></div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] uppercase tracking-[0.16em] text-[#9d978a]">Instagram</p>
                    <p className="mt-1 text-[0.95rem] font-medium text-[#f2f2f2] group-hover:text-[#ebbc4f]">{identity.instagram}</p>
                  </div>
                  <ArrowUpRight size={16} className="text-[#9d978a] group-hover:text-[#ebbc4f]" />
                </a>
                <div className="flex items-center gap-4 border-b border-white/[0.08] py-4">
                  <div className="icon-medallion h-11 w-11"><CalendarDays size={19} /></div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.16em] text-[#9d978a]">Next batch</p>
                    <p className="mt-1 text-[0.95rem] font-medium text-[#f2f2f2]">New dates announced soon</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="border border-[#ebbc4f]/20 bg-[#12100d] p-7 sm:p-9">
              <p className="text-[9.5px] font-semibold uppercase tracking-[0.24em] text-[#ebbc4f]">How to enroll</p>
              <h3 className="mt-4 font-serif text-2xl text-[#f2f2f2] sm:text-[1.9rem]">Simple &amp; transparent.</h3>
              <div className="mt-8">
                {[
                  { step: "01", title: "Message on Instagram", desc: "Tell us you're interested in the Forex Mastery Program." },
                  { step: "02", title: "Get the full details", desc: "Receive the syllabus, schedule, fee and enrollment terms." },
                  { step: "03", title: "Confirm your seat", desc: "Reserve your spot in the upcoming batch." },
                  { step: "04", title: "Start learning live", desc: "Join your live online classes and begin the journey." },
                ].map((s, i, arr) => (
                  <div key={s.step} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#ebbc4f]/40 font-serif text-sm text-[#ebbc4f]">{s.step}</div>
                      {i < arr.length - 1 && <div className="my-1.5 w-px flex-1 bg-[#ebbc4f]/20" />}
                    </div>
                    <div className={i < arr.length - 1 ? "pb-6" : ""}>
                      <p className="text-[0.95rem] font-medium text-[#f2f2f2]">{s.title}</p>
                      <p className="mt-1 text-[0.83rem] leading-6 text-[#b9b3a4]">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <a href={identity.instagramUrl} target="_blank" rel="noreferrer" className="btn-gold mt-7 w-full">
                <MessageCircle size={15} /> Message on Instagram
              </a>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
      <FloatingConnect />
    </div>
  );
}
