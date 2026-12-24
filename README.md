# FXSarKar — Professional Trading Portfolio

A dark, premium trading portfolio and education website for **Vaibhav Nirgude**, Founder of FXSarKar. Built with Next.js (App Router), TypeScript and Tailwind CSS v4.

## Run locally

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000`.

> This project runs with Webpack (`next dev --webpack` / `next build --webpack`) because Turbopack native bindings are not available in the current Android environment.

## Production build

```bash
pnpm build
pnpm start
```

## Pages

| Route | Content |
| --- | --- |
| `/` | Home — professional trader profile, **Live Gold (XAUUSD) Market Chart**, **Latest XAUUSD Market Analysis**, trader philosophy |
| `/about` | About Me — the trader behind FXSarKar, personal profile, trading journey, philosophy and markets |
| `/expertise` | Trading Expertise — 14 skills across SMC/ICT, structure & price action, zones & risk; primary and other markets |
| `/strategy` | Trading Strategy — 1H / 5M / 1M multi-timeframe model, risk management (1:3 R:R objective), core principles |
| `/analysis` | Market Analysis — live XAUUSD chart, analysis framework and educational observations |
| `/portfolio` | Trade Screenshots — documentation framework with honest placeholders (no fabricated results) |
| `/journal` | Trade Journal — 9-field trade review structure |
| `/contact` | Connect — Instagram `@itsvaibhav__555` and trading interests |
| `/course` | Forex Mastery Program — full 48-class course page |

## Key components

- `src/components/LiveGoldChart.tsx` — embedded TradingView live `OANDA:XAUUSD` chart with branded fallback
- `src/components/SiteHeader.tsx` — responsive navigation across all pages
- `src/components/SiteFooter.tsx` — shared footer with full educational risk disclaimer
- `src/components/FloatingConnect.tsx` — floating connect CTA
- `src/components/PageHero.tsx`, `SectionHeading.tsx`, `InstagramIcon.tsx`, `Logo.tsx` — shared UI
- `src/lib/portfolio-data.ts`, `src/lib/content.ts` — structured content
- `public/images/` — portrait, bull emblem and chart artwork curated from the supplied FXSarKar PDFs

## Brand

- Midnight Black `#0A0A0A`
- Royal Gold `#EBBC4F`
- Pearl White `#F2F2F2`
- Playfair Display (headlines) + Montserrat (body)

## Content integrity

No account size, verified profitability, simulated trade screenshots or guaranteed results are claimed. All analysis and journal material is educational and informational only. Contact channel is Instagram `@itsvaibhav__555` — replace placeholder details only if real ones are provided.
