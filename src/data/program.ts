export type FocusIcon =
  | "book"
  | "globe"
  | "trending"
  | "chart"
  | "layers"
  | "crosshair"
  | "target"
  | "shield"
  | "notebook"
  | "newspaper";

export type JourneyStage = {
  no: string;
  tag: string;
  name: string;
  classes: string;
  weeks: string;
  icon: FocusIcon;
  description: string;
  takeaway: string;
  topics: string[];
};

export const journeyStages: JourneyStage[] = [
  {
    no: "01",
    tag: "Foundation",
    name: "Know the Forex",
    classes: "Classes 1–8",
    weeks: "Weeks 1–2",
    icon: "book",
    description:
      "Start from zero and get comfortable with how the Forex market works, the numbers on a chart and the tools you will use every day.",
    takeaway:
      "Read the market's foundations — pairs, pips, lots, leverage, sessions and risk — with confidence.",
    topics: [
      "Financial markets & Forex introduction",
      "Currency pairs: majors, minors & crosses",
      "Bid, ask, spread, pips & pip value",
      "Lot sizes, leverage & margin",
      "Market sessions, liquidity & volatility",
      "TradingView & MT5 essentials",
      "Risk management basics & assessment",
    ],
  },
  {
    no: "02",
    tag: "Macro Context",
    name: "Understand the Forex",
    classes: "Classes 9–16",
    weeks: "Weeks 2–3",
    icon: "globe",
    description:
      "Learn what actually moves currencies and gold. Read economic data, inflation, employment and central bank decisions with real context.",
    takeaway:
      "Interpret high-impact news and explain why price can react differently from expectations.",
    topics: [
      "Fundamental analysis & economic drivers",
      "Inflation: CPI and PPI",
      "Employment data: NFP & unemployment",
      "Central banks, interest rates & FOMC",
      "Actual vs forecast vs previous data",
      "USD strength, Treasury yields & gold",
      "Economic calendar & news risk",
    ],
  },
  {
    no: "03",
    tag: "Execution",
    name: "Be a Part of Forex",
    classes: "Classes 17–48",
    weeks: "Weeks 3–8",
    icon: "trending",
    description:
      "Move from understanding to execution. Master market structure, Smart Money Concepts and a repeatable top-down model — then practice it.",
    takeaway:
      "Build a written trading plan with clear entry criteria, invalidation, stop-loss and risk limits.",
    topics: [
      "Market structure: BOS & CHOCH",
      "Liquidity, Order Blocks & Fair Value Gaps",
      "Quasimodo, premium & discount zones",
      "Multi-timeframe analysis",
      "1H / 5M / 1M execution model",
      "Backtesting, journaling & psychology",
      "Final assessment & next-step plan",
    ],
  },
];

export type FocusArea = {
  icon: FocusIcon;
  title: string;
  tag: string;
  desc: string;
};

export const focusAreas: FocusArea[] = [
  {
    icon: "globe",
    title: "Forex Market Foundations",
    tag: "Classes 1–8",
    desc: "Pairs, sessions, liquidity, pips, lot sizing and how the global Forex market actually works.",
  },
  {
    icon: "newspaper",
    title: "Economic & News Analysis",
    tag: "Classes 9–16",
    desc: "Read CPI, PPI, NFP, central-bank decisions and high-impact news with real context.",
  },
  {
    icon: "chart",
    title: "Chart Reading & Structure",
    tag: "Classes 17–22",
    desc: "Candlesticks, trends, ranges, support and resistance, BOS and CHOCH — the language of price.",
  },
  {
    icon: "layers",
    title: "Smart Money Concepts",
    tag: "Classes 23–28",
    desc: "Liquidity, order blocks, fair value gaps, inducement and displacement explained clearly.",
  },
  {
    icon: "crosshair",
    title: "Advanced Concepts",
    tag: "Classes 29–34",
    desc: "Quasimodo, premium and discount zones, multi-timeframe alignment and zone refinement.",
  },
  {
    icon: "target",
    title: "Execution Model",
    tag: "Classes 35–40",
    desc: "A repeatable 1H / 5M / 1M top-down routine with entry triggers, invalidation and targets.",
  },
  {
    icon: "shield",
    title: "Risk Management",
    tag: "Applied in every module",
    desc: "Define risk before entry: stop-loss placement, position sizing and risk-to-reward planning.",
  },
  {
    icon: "notebook",
    title: "Trading Plan & Psychology",
    tag: "Classes 41–48",
    desc: "Backtesting, journaling, discipline and a written plan you can review and improve.",
  },
];

export type CurriculumModule = {
  id: string;
  title: string;
  range: string;
  desc: string;
  icon: FocusIcon;
  items: string[];
};

export const curriculum: CurriculumModule[] = [
  {
    id: "01",
    title: "Know the Forex",
    range: "Classes 1–8",
    desc: "Market foundations, terminology, platforms and the risk rules every trader needs first.",
    icon: "book",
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
    desc: "Learn what drives currencies and gold: inflation, jobs data, central banks and news risk.",
    icon: "globe",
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
    desc: "Read price action with confidence: candles, trends, key zones and structural shifts.",
    icon: "chart",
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
    desc: "Understand liquidity, order blocks, imbalances and how institutional footprints form.",
    icon: "layers",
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
    desc: "Combine concepts across timeframes and refine zones with advanced structures.",
    icon: "crosshair",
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
    desc: "A repeatable top-down routine: 1H context, 5M setup, 1M confirmation and risk placement.",
    icon: "target",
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
    desc: "Turn knowledge into a written plan with backtesting, journaling and honest review.",
    icon: "notebook",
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
