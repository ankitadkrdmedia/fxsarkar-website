import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CandlestickChart, Info, Layers, ShieldCheck } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { SiteFooter } from "@/components/SiteFooter";
import { FloatingConnect } from "@/components/FloatingConnect";

export const metadata: Metadata = {
  title: "Portfolio | Trade Screenshots — FXSarKar",
  description:
    "Trade screenshots and chart documentation by Vaibhav Nirgude. Focus on structure, liquidity, execution and risk — no simulated results or performance claims.",
};

const slots = [
  {
    tag: "Chart Study",
    title: "Market Structure & Liquidity",
    image: "/images/course-stage-1.jpg",
    icon: CandlestickChart,
    note: "Before any entry: higher-timeframe direction, structure and liquidity zones are mapped.",
  },
  {
    tag: "Execution View",
    title: "Entry, Invalidation & Target",
    image: "/images/chart-detail.jpg",
    icon: Layers,
    note: "Defined entry reasoning, stop-loss placement and risk-to-reward are planned in advance.",
  },
  {
    tag: "Review",
    title: "Process Over Outcome",
    image: "/images/course-stage-3.jpg",
    icon: ShieldCheck,
    note: "Both winning and losing trades are reviewed for the quality of the decision process.",
  },
];

export default function PortfolioPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#f2f2f2]">
      <SiteHeader />
      <PageHero
        index="08"
        kicker="Portfolio"
        title="Trade"
        highlight="Screenshots."
        desc="Chart documentation focused on analysis, structure and risk — not performance claims. Verified trade screenshots will be published here as they are recorded."
        image="/images/chart-detail.jpg"
      />

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            kicker="Documentation Framework"
            title="What a trade review"
            highlight="looks like."
            desc="Screenshots are used to document reasoning and process, supported by the complete trade journal."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {slots.map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.title} className="overflow-hidden border border-white/[0.09] bg-[#100f0d]">
                  <div className="relative aspect-[4/3]">
                    <Image src={s.image} alt="" fill sizes="(max-width:1024px) 92vw, 30vw" className="object-cover opacity-70" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/20 to-transparent" />
                    <div className="absolute left-4 top-4 flex items-center gap-2 border border-[#ebbc4f]/30 bg-[#0a0a0a]/75 px-3 py-2 backdrop-blur">
                      <Icon size={14} className="text-[#ebbc4f]" />
                      <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#ebbc4f]">{s.tag}</span>
                    </div>
                    <div className="absolute inset-x-0 bottom-0 p-5">
                      <p className="text-[9px] uppercase tracking-[0.18em] text-[#b9b3a4]">Placeholder · Documentation Slot</p>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-serif text-xl text-[#f2f2f2]">{s.title}</h3>
                    <p className="mt-2 text-[0.84rem] leading-6 text-[#a9a397]">{s.note}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-10 flex items-start gap-4 border border-[#ebbc4f]/20 bg-[#14110c] p-6">
            <Info size={20} className="mt-0.5 shrink-0 text-[#ebbc4f]" />
            <div>
              <p className="text-[0.9rem] font-medium text-[#f2f2f2]">No fabricated results</p>
              <p className="mt-1.5 text-[0.84rem] leading-6 text-[#b9b3a4]">
                Actual account size, verified profitability and trade screenshots have not been published. This
                portfolio deliberately avoids simulated results or misleading performance claims. When real documented
                charts are shared, they will appear here with full context and the standard risk disclaimer.
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/journal" className="btn-gold w-full sm:w-auto">View Trade Journal <ArrowRight size={14} /></Link>
            <Link href="/analysis" className="btn-outline w-full sm:w-auto">Market Analysis</Link>
          </div>
        </div>
      </section>

      <SiteFooter />
      <FloatingConnect />
    </div>
  );
}
