import {
  Activity,
  BarChart3,
  Brain,
  CandlestickChart,
  Compass,
  GitBranch,
  Gauge,
  Layers,
  LineChart,
  LockKeyhole,
  Radar,
  Repeat2,
  Shield,
  Target,
  TrendingUp,
  Waves,
} from "lucide-react";

export const instagramHandle = "itsvaibhav__555";
export const instagramUrl = "https://www.instagram.com/itsvaibhav__555/";

export const expertise = [
  {
    group: "Institutional Concepts",
    icon: Layers,
    items: [
      { name: "Smart Money Concepts (SMC)", note: "Understanding institutional order flow and intent." },
      { name: "ICT Trading Concepts", note: "Time, liquidity and engineered price delivery." },
      { name: "Liquidity Sweeps", note: "Identifying stop-runs before directional moves." },
      { name: "Order Blocks", note: "Mapping institutional origin zones." },
      { name: "Fair Value Gaps (FVG)", note: "Tracking imbalance and mitigation." },
    ],
  },
  {
    group: "Structure & Price Action",
    icon: CandlestickChart,
    items: [
      { name: "Market Structure Analysis", note: "Reading the sequence of highs and lows." },
      { name: "Break of Structure (BOS)", note: "Confirming continuation in trend." },
      { name: "Change of Character (CHOCH)", note: "Spotting early shifts in behaviour." },
      { name: "Price Action", note: "Interpreting candles and reaction at key zones." },
      { name: "Fibonacci Analysis", note: "Measuring premium, discount and retracements." },
    ],
  },
  {
    group: "Zones, Execution & Risk",
    icon: Shield,
    items: [
      { name: "Supply and Demand Zones", note: "Locating areas of imbalance and reaction." },
      { name: "Support and Resistance", note: "Defining levels that shape decisions." },
      { name: "Multi-Timeframe Analysis", note: "Aligning 1H, 5M and 1M context." },
      { name: "Risk Management", note: "Predefined risk and structured trade review." },
    ],
  },
];

export const primaryMarket = {
  symbol: "XAUUSD",
  name: "Gold",
  description:
    "XAUUSD is my primary market of interest. I study gold price movements through market structure, liquidity, institutional concepts and technical analysis.",
  icon: TrendingUp,
};

export const otherMarkets = [
  { symbol: "EURUSD", name: "Euro / US Dollar", type: "Forex" },
  { symbol: "GBPUSD", name: "British Pound / US Dollar", type: "Forex" },
  { symbol: "USDJPY", name: "US Dollar / Japanese Yen", type: "Forex" },
  { symbol: "BTCUSDT", name: "Bitcoin / Tether", type: "Crypto" },
  { symbol: "NAS100", name: "Nasdaq 100 Index", type: "Index" },
  { symbol: "US30", name: "Dow Jones Industrial Average", type: "Index" },
];

export const timeframeModel = [
  {
    tf: "1H",
    title: "Overall Direction",
    icon: Compass,
    points: [
      "Overall market direction.",
      "Major market structure.",
      "Important liquidity zones.",
      "Supply and demand areas.",
    ],
  },
  {
    tf: "5M",
    title: "Entry Zone",
    icon: Radar,
    points: [
      "Entry zone identification.",
      "Market structure shifts.",
      "Liquidity confirmation.",
      "Trade setup development.",
    ],
  },
  {
    tf: "1M",
    title: "Execution Precision",
    icon: Target,
    points: [
      "Entry refinement.",
      "Price action confirmation.",
      "Execution precision.",
    ],
  },
];

export const riskPrinciples = [
  "Protecting trading capital.",
  "Maintaining predefined risk.",
  "Avoiding emotional trading.",
  "Following a structured trading plan.",
  "Prioritizing risk-to-reward opportunities.",
  "Reviewing every trade.",
];

export const philosophy = [
  "Patience before execution.",
  "Analysis before decisions.",
  "Risk management before profits.",
  "Discipline before emotions.",
  "Consistency before perfection.",
];

export const journey = [
  "Understanding financial markets.",
  "Developing technical analysis skills.",
  "Studying institutional trading concepts.",
  "Improving trade execution.",
  "Building emotional discipline.",
  "Maintaining a structured trading journal.",
];

export const analysisFocus = [
  { icon: CandlestickChart, title: "XAUUSD Market Breakdown", text: "Structure, liquidity and institutional levels on Gold." },
  { icon: BarChart3, title: "Forex Market Analysis", text: "Directional context across major currency pairs." },
  { icon: GitBranch, title: "Key Support & Resistance", text: "Levels that define decision points and invalidation." },
  { icon: Waves, title: "Liquidity Analysis", text: "Equal highs, equal lows and sweep behaviour." },
  { icon: Activity, title: "Market Structure Observations", text: "BOS, CHOCH and multi-timeframe alignment." },
  { icon: Repeat2, title: "Potential Trading Scenarios", text: "Conditional plans for continuation and reversal." },
];

export const journalFields = [
  { label: "Trading instrument", icon: BarChart3 },
  { label: "Market conditions", icon: Activity },
  { label: "Entry price", icon: Target },
  { label: "Stop-loss", icon: Shield },
  { label: "Take-profit", icon: TrendingUp },
  { label: "Risk-to-reward ratio", icon: Gauge },
  { label: "Entry reasoning", icon: LineChart },
  { label: "Trade outcome", icon: Repeat2 },
  { label: "Lessons learned", icon: Brain },
];

export const expertiseIcons = { LockKeyhole, Gauge, Brain };
