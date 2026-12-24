import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Info, NotebookPen } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { SiteFooter } from "@/components/SiteFooter";
import { FloatingConnect } from "@/components/FloatingConnect";
import { journalFields } from "@/lib/portfolio-data";

export const metadata: Metadata = {
  title: "Trade Journal | Trading Records — FXSarKar",
  description:
    "Every trade has a lesson. The structured trade review journal of Vaibhav Nirgude: instrument, conditions, entry, stop-loss, target, R:R, reasoning, outcome and lessons.",
};

export default function JournalPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#f2f2f2]">
      <SiteHeader />
      <PageHero
        index="09"
        kicker="Trade Journal"
        title="Every Trade Has"
        highlight="a Lesson."
        desc="My trading journal documents my trading decisions and learning process. Both winning and losing trades are part of the learning process."
        image="/images/mentor-hero-bg.jpg"
      />

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div>
              <SectionHeading
                kicker="Review Structure"
                title="Nine fields."
                highlight="One honest review."
                desc="Each trade review captures the context, the plan and the lesson — so improvement is measured by process, not by a single outcome."
              />
              <div className="mt-8 border-l-2 border-[#ebbc4f]/50 pl-5">
                <p className="font-serif text-xl italic leading-8 text-[#f2f2f2]">
                  “Review the trade, not just the result.”
                </p>
              </div>
              <div className="mt-9 flex items-start gap-4 border border-[#ebbc4f]/20 bg-[#14110c] p-5">
                <Info size={19} className="mt-0.5 shrink-0 text-[#ebbc4f]" />
                <p className="text-[0.84rem] leading-6 text-[#b9b3a4]">
                  This is the journal framework I use to document trades. Actual filled trade records are not displayed
                  here, in line with the commitment to avoid unverified performance claims.
                </p>
              </div>
            </div>

            <div className="border-t border-white/[0.08]">
              {journalFields.map((f, i) => {
                const Icon = f.icon;
                return (
                  <div key={f.label} className="flex items-center gap-5 border-b border-white/[0.08] py-5">
                    <span className="w-7 font-serif text-lg text-[#ebbc4f]/55">0{i + 1}</span>
                    <div className="icon-medallion h-10 w-10"><Icon size={17} /></div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[0.94rem] font-medium text-[#f2f2f2]">{f.label}</p>
                    </div>
                    <NotebookPen size={15} className="shrink-0 text-[#6f6a61]" />
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-14 grid gap-px border border-white/[0.08] bg-white/[0.08] sm:grid-cols-3">
            {[
              { k: "Before Entry", v: "Instrument, conditions, reasoning, stop-loss and target defined." },
              { k: "During Trade", v: "Follow the plan. Avoid emotional decisions and impulsive changes." },
              { k: "After Close", v: "Record outcome, R:R and the lesson — win or loss." },
            ].map((x) => (
              <div key={x.k} className="bg-[#100f0d] p-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#ebbc4f]">{x.k}</p>
                <p className="mt-3 text-[0.86rem] leading-6 text-[#cfc8b9]">{x.v}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/strategy" className="btn-gold w-full sm:w-auto">Risk &amp; Strategy <ArrowRight size={14} /></Link>
            <Link href="/portfolio" className="btn-outline w-full sm:w-auto">Trade Screenshots</Link>
          </div>
        </div>
      </section>

      <SiteFooter />
      <FloatingConnect />
    </div>
  );
}
