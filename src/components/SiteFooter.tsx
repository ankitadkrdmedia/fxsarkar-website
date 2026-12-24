import Link from "next/link";
import { Logo } from "./Logo";
import { instagramHandle, instagramUrl } from "@/lib/portfolio-data";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/[0.06] bg-[#070707]">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Logo className="text-[34px]" withTagline />
            <p className="mt-6 font-serif text-xl italic text-[#ebbc4f]">
              Master The Market. Control The Risk. Build Consistency.
            </p>
            <p className="mt-4 max-w-md text-[0.88rem] leading-7 text-[#9d978a]">
              Vaibhav Nirgude — Founder of FXSarKar, independent trader and market analyst focused on Gold (XAUUSD),
              Forex markets, price action and institutional trading concepts.
            </p>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#ebbc4f] transition-colors hover:text-[#f6de8a]"
            >
              Instagram · @{instagramHandle}
            </a>
          </div>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#f2f2f2]">Explore</p>
            <ul className="mt-5 space-y-3 text-[0.86rem] text-[#9d978a]">
              {[
                { label: "Home", href: "/" },
                { label: "About", href: "/about" },
                { label: "Trading Expertise", href: "/expertise" },
                { label: "Trading Strategy", href: "/strategy" },
                { label: "Market Analysis", href: "/analysis" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="transition-colors hover:text-[#ebbc4f]">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#f2f2f2]">More</p>
            <ul className="mt-5 space-y-3 text-[0.86rem] text-[#9d978a]">
              {[
                { label: "Trade Screenshots", href: "/portfolio" },
                { label: "Trading Journal", href: "/journal" },
                { label: "Forex Mastery Program", href: "/course" },
                { label: "Connect", href: "/contact" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="transition-colors hover:text-[#ebbc4f]">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 gold-rule" />
        <div className="mt-7 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <p className="max-w-4xl text-[11px] leading-6 text-[#7f7a71]">
            <span className="font-semibold text-[#9d978a]">Disclaimer:</span> All content presented on this website is
            intended for educational and informational purposes only. Nothing here constitutes financial or investment
            advice. Trading Forex, CFDs and cryptocurrencies involves substantial financial risk. Past performance does
            not guarantee future results. Always conduct your own research and understand the risks before making
            financial decisions.
          </p>
          <p className="shrink-0 text-[11px] text-[#7f7a71]">© 2026 FXSarKar. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
