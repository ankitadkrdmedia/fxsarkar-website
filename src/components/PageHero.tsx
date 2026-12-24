import Image from "next/image";

export function PageHero({
  index,
  kicker,
  title,
  highlight,
  desc,
  image = "/images/mentor-hero-bg.jpg",
}: {
  index: string;
  kicker: string;
  title: string;
  highlight?: string;
  desc: string;
  image?: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-white/[0.06] pt-[72px]">
      <div className="absolute inset-0">
        <Image src={image} alt="" fill priority sizes="100vw" className="object-cover object-center opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/90 to-[#0a0a0a]/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-[#0a0a0a]/40" />
        <div className="absolute inset-0 chart-grid opacity-15" />
      </div>
      <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <div className="flex items-center gap-4">
          <span className="font-serif text-2xl text-[#ebbc4f]/60">{index}</span>
          <div className="h-px w-12 bg-[#ebbc4f]/40" />
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#ebbc4f]">{kicker}</p>
        </div>
        <h1 className="fade-up mt-6 max-w-4xl font-serif text-[2.5rem] leading-[1.05] tracking-tight text-[#f2f2f2] sm:text-5xl lg:text-[4rem]">
          {title} {highlight && <span className="text-gold-gradient italic">{highlight}</span>}
        </h1>
        <p className="fade-up delay-1 mt-6 max-w-2xl text-[0.96rem] leading-8 text-[#cfc8b9] sm:text-lg">{desc}</p>
      </div>
    </section>
  );
}
