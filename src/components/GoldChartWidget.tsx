"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

type TradingViewWidget = {
  widget: new (config: Record<string, unknown>) => unknown;
};

const widgetConfig = {
  autosize: true,
  symbol: "OANDA:XAUUSD",
  interval: "15",
  timezone: "Asia/Kolkata",
  theme: "dark",
  style: "1",
  locale: "en",
  backgroundColor: "rgba(10, 10, 10, 1)",
  gridColor: "rgba(235, 188, 79, 0.06)",
  allow_symbol_change: true,
  calendar: false,
  hide_side_toolbar: false,
  hide_top_toolbar: false,
  withdateranges: true,
  studies: [],
  show_popup_button: false,
  save_image: false,
};

export function GoldChartWidget({ height = "h-[460px] sm:h-[540px]" }: { height?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js";
    script.type = "text/javascript";
    script.async = true;
    script.innerHTML = JSON.stringify(widgetConfig);
    el.appendChild(script);

    return () => {
      el.innerHTML = "";
    };
  }, []);

  return (
    <div className="relative overflow-hidden border border-[#ebbc4f]/22 bg-[#0d0c0b]">
      <div className={`relative ${height} w-full`}>
        {/* Static brand chart sits underneath as a graceful offline fallback */}
        <div className="absolute inset-0">
          <Image
            src="/images/mentor-chart-art.jpg"
            alt="Gold candlestick chart visual"
            fill
            sizes="(max-width:1024px) 92vw, 60vw"
            className="object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-[#0a0a0a]/55" />
        </div>
        <div
          ref={containerRef}
          className="tradingview-widget-container absolute inset-0 z-10"
          aria-label="Live Gold (XAUUSD) market chart powered by TradingView"
        />
        <div className="pointer-events-none absolute left-4 top-4 z-20 flex items-center gap-2 border border-[#ebbc4f]/30 bg-[#0a0a0a]/85 px-3 py-2 backdrop-blur">
          <span className="relative flex h-2 w-2">
            <span className="pulse-dot absolute inline-flex h-full w-full rounded-full bg-[#ebbc4f]" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#ebbc4f]" />
          </span>
          <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#ebbc4f]">
            Live Gold · XAUUSD
          </span>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.07] bg-[#100f0d] px-4 py-3 text-[10px] uppercase tracking-[0.14em] text-[#9d978a]">
        <span>Chart data via TradingView · OANDA:XAUUSD</span>
        <span className="text-[#ebbc4f]/80">Educational viewing only</span>
      </div>
    </div>
  );
}
