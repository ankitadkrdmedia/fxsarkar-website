"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { Activity, ExternalLink } from "lucide-react";

export function LiveGoldChart({
  height = 460,
  interval = "60",
}: {
  height?: number;
  interval?: string;
}) {
  const id = useId().replace(/:/g, "");
  const containerRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const host = containerRef.current;
    if (!host) return;

    const widget = document.createElement("div");
    widget.className = "tradingview-widget-container__widget";
    widget.style.height = "100%";
    widget.style.width = "100%";
    host.appendChild(widget);

    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js";
    script.type = "text/javascript";
    script.async = true;
    script.textContent = JSON.stringify({
      autosize: true,
      symbol: "OANDA:XAUUSD",
      interval,
      timezone: "Asia/Kolkata",
      theme: "dark",
      style: "1",
      locale: "en",
      backgroundColor: "rgba(10, 10, 10, 1)",
      gridColor: "rgba(235, 188, 79, 0.06)",
      allow_symbol_change: false,
      calendar: false,
      hide_side_toolbar: false,
      hide_top_toolbar: false,
      withdateranges: false,
      save_image: false,
      studies: [],
      show_popup_button: false,
      support_host: "https://www.tradingview.com",
    });
    script.onload = () => setReady(true);
    host.appendChild(script);

    return () => {
      host.innerHTML = "";
    };
  }, [id, interval]);

  return (
    <div className="relative overflow-hidden border border-[#ebbc4f]/20 bg-[#0d0c0b]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-[#12100d] px-4 py-3 sm:px-5">
        <div className="flex items-center gap-3">
          <span className="relative flex h-2 w-2">
            <span className="pulse-dot absolute inline-flex h-full w-full rounded-full bg-[#ebbc4f]" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#ebbc4f]" />
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#ebbc4f]">
            Live Gold Chart · XAUUSD
          </span>
          <span className="hidden text-[10px] uppercase tracking-[0.14em] text-[#8f8a80] sm:inline">
            OANDA · {interval === "60" ? "1H" : interval}
          </span>
        </div>
        <a
          href="https://www.tradingview.com/chart/?symbol=OANDA:XAUUSD"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.14em] text-[#b9b3a4] transition-colors hover:text-[#ebbc4f]"
        >
          <Activity size={13} /> TradingView <ExternalLink size={11} />
        </a>
      </div>

      <div className="relative" style={{ height }}>
        {!ready && (
          <div className="absolute inset-0" aria-hidden="true">
            <Image src="/images/chart-detail.jpg" alt="" fill sizes="(max-width: 1024px) 92vw, 60vw" className="object-cover opacity-60" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/80 via-[#0a0a0a]/30 to-[#0a0a0a]/40" />
            <div className="absolute inset-0 chart-grid opacity-25" />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <p className="text-[10px] uppercase tracking-[0.18em] text-[#ebbc4f]">Loading live XAUUSD chart…</p>
              <p className="mt-1 text-xs text-[#b9b3a4]">Market data powered by TradingView.</p>
            </div>
          </div>
        )}
        <div
          ref={containerRef}
          id={`tv-${id}`}
          className="tradingview-widget-container relative z-10 h-full w-full"
        />
      </div>
      <div className="border-t border-white/[0.06] bg-[#0f0e0c] px-4 py-2.5 text-[10px] leading-5 text-[#8f8a80] sm:px-5">
        Live market data is provided by TradingView for informational purposes. Chart levels shown are not trade recommendations.
      </div>
    </div>
  );
}
