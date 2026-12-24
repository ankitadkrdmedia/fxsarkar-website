"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import { Logo } from "./Logo";

const links = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Expertise", href: "/expertise" },
  { label: "Strategy", href: "/strategy" },
  { label: "Analysis", href: "/analysis" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Journal", href: "/journal" },
  { label: "Course", href: "/course" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-[#0a0a0a]/88 backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" aria-label="FXSarKar home" className="shrink-0 py-2" onClick={() => setOpen(false)}>
          <Logo className="text-[26px] sm:text-[30px]" />
        </Link>

        <nav className="hidden items-center gap-5 xl:flex">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-[10px] font-medium uppercase tracking-[0.16em] transition-colors hover:text-[#ebbc4f] ${active ? "text-[#ebbc4f]" : "text-[#cfc8b9]"}`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <Link href="/contact" className="btn-gold hidden !px-5 !py-3 !text-[10px] sm:inline-flex">
            Contact <ArrowRight size={13} />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="inline-flex h-11 w-11 items-center justify-center border border-white/15 text-[#f2f2f2] transition-colors hover:border-[#ebbc4f]/60 hover:text-[#ebbc4f] xl:hidden"
          >
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="max-h-[calc(100svh-72px)] overflow-y-auto border-t border-white/[0.07] bg-[#0b0a09]/98 xl:hidden">
          <nav className="mx-auto max-w-7xl px-5 pb-7 pt-2 sm:px-8">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`flex items-center justify-between border-b border-white/[0.07] py-3.5 text-[12px] font-medium uppercase tracking-[0.18em] ${pathname === link.href ? "text-[#ebbc4f]" : "text-[#e7e2d6]"}`}
              >
                {link.label}
                <ArrowRight size={14} className="text-[#ebbc4f]/70" />
              </Link>
            ))}
            <Link href="/contact" onClick={() => setOpen(false)} className="btn-gold mt-6 w-full justify-center">
              Connect With Me <ArrowRight size={15} />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
