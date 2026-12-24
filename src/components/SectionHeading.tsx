import type { ReactNode } from "react";

export function SectionHeading({
  kicker,
  title,
  highlight,
  desc,
  align = "left",
}: {
  kicker: string;
  title: string;
  highlight?: string;
  desc?: ReactNode;
  align?: "left" | "center";
}) {
  const center = align === "center";
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className={`section-kicker ${center ? "before:hidden" : ""}`}>
        {center && <span className="inline-block h-px w-8 bg-[#ebbc4f]" aria-hidden="true" />}
        {kicker}
        {center && <span className="inline-block h-px w-8 bg-[#ebbc4f]" aria-hidden="true" />}
      </p>
      <h2 className="mt-5 font-serif text-[2rem] leading-[1.12] tracking-tight text-[#f2f2f2] sm:text-4xl lg:text-[2.9rem]">
        {title} {highlight && <span className="text-gold-gradient italic">{highlight}</span>}
      </h2>
      {desc && <p className="mt-5 text-[0.95rem] leading-7 text-[#b9b3a4] sm:text-base sm:leading-8">{desc}</p>}
    </div>
  );
}
