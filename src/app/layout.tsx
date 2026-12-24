import type { Metadata, Viewport } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://fxsarkar.com"),
  title: "Vaibhav Nirgude | FXSarKar — Independent Forex Trader & Market Analyst",
  description:
    "Master The Market. Control The Risk. Build Consistency. Professional trading portfolio of Vaibhav Nirgude, Founder of FXSarKar — Gold (XAUUSD), Forex, Smart Money Concepts, price action and disciplined risk management.",
  keywords: [
    "FXSarKar",
    "Vaibhav Nirgude",
    "Forex trader",
    "Market analyst",
    "XAUUSD",
    "Gold analysis",
    "Smart Money Concepts",
    "price action",
    "market structure",
    "risk management",
    "trade journal",
    "Forex Mastery Program",
  ],
  openGraph: {
    title: "Vaibhav Nirgude | FXSarKar — Independent Forex Trader & Market Analyst",
    description:
      "Master The Market. Control The Risk. Build Consistency. Trading portfolio, market analysis and structured education by FXSarKar.",
    type: "website",
    images: [
      {
        url: "/images/mentor-hero-bg.jpg",
        width: 1600,
        height: 900,
        alt: "FXSarKar — Trade with precision, win with patience",
      },
    ],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0a0a",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${montserrat.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
