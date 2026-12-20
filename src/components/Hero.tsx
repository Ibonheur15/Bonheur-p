import { Eyebrow } from "./ui";

function OrbitRing({ className }: { className: string }) {
  return (
    <div
      className={`absolute rounded-full border before:absolute before:top-[12%] before:left-[18%] before:size-[7px] before:rounded-full before:bg-brand before:shadow-[0_0_20px_var(--color-brand)] before:content-[''] after:absolute after:right-[8%] after:bottom-[22%] after:size-1 after:rounded-full after:bg-brand after:shadow-[0_0_20px_var(--color-brand)] after:content-[''] ${className}`}
    />
  );
}

export function Hero() {
  return (
    <section
      id="home"
      className="section-pad hero relative flex min-h-svh flex-col justify-between overflow-hidden pt-[155px] pb-[58px] max-md:min-h-[92svh] max-md:pt-[120px]"
    >
      <div className="reveal mono flex justify-between text-[10px] text-muted">
        <span>KIGALI, RWANDA</span>
        <span className="max-md:hidden">BUILDING WHAT'S NEXT ↘</span>
        <span>2026 — PRESENT</span>
      </div>

      <div className="relative z-[2] mt-[7vh] max-md:mt-[10vh]">
        <Eyebrow>TECHNOLOGY / PRODUCT / EXECUTION</Eyebrow>
        <h1 className="relative mt-[34px] mb-[42px] text-[length:clamp(68px,12.7vw,190px)] leading-[.79] font-extrabold tracking-[-.105em] max-md:text-[length:clamp(64px,15vw,125px)] max-xs:text-[16vw]">
          <span className="block overflow-hidden pr-[.1em] pb-[.08em]"><span className="line-inner">I BUILD</span></span>
          <span className="block overflow-hidden pr-[.1em] pb-[.08em]"><span className="line-inner">DIGITAL</span></span>
          <span className="block overflow-hidden pr-[.1em] pb-[.08em]">
            <span className="line-inner text-brand">
              THAT MOVES<span className="text-paper">.</span>
            </span>
          </span>
        </h1>

        <div className="flex max-w-[900px] items-end justify-between max-xs:items-center">
          <p className="reveal my-3.5 max-w-[390px] text-sm leading-[1.8] text-[#a5a39e] max-md:max-w-[270px] max-md:text-xs">
            I'm <strong className="text-paper">Bonheur Iraguha</strong> — a technology and product builder turning
            real problems into useful digital products.
          </p>
          <a
            data-magnetic
            href="#work"
            aria-label="Explore selected work"
            className="grid size-[58px] place-items-center rounded-full border border-line text-[22px] transition-[background-color,border-color,color,rotate] duration-[350ms] hover:rotate-45 hover:border-brand hover:bg-brand hover:text-[#090909] max-xs:size-[45px] max-xs:shrink-0"
          >
            <span>↓</span>
          </a>
        </div>
      </div>

      <div className="hero-index mono flex items-center gap-6 text-[10px] text-muted max-md:text-[8px]">
        <span>01 / 04</span>
        <span className="max-xs:hidden">SCROLL TO EXPLORE</span>
        <span className="relative h-px w-[90px] overflow-hidden bg-line after:absolute after:h-px after:w-[35%] after:animate-scrollline after:bg-brand after:content-['']" />
      </div>

      <div
        aria-hidden="true"
        className="hero-orbit pointer-events-none absolute top-[29%] right-[7%] size-[340px] opacity-[.72] max-md:top-[35%] max-md:-right-[7%] max-md:size-[190px] max-md:opacity-40 max-xs:top-[42%] max-xs:-right-[15%]"
      >
        <OrbitRing className="inset-0 animate-orbit border-brand/45" />
        <OrbitRing className="inset-8 animate-orbit-rev border-white/12" />
        <div className="absolute inset-[44%] animate-core rounded-full bg-brand blur-[1px] shadow-[0_0_65px_rgba(239,68,59,.45)]" />
        <span className="absolute top-[43%] left-[42%] font-mono text-[8px] leading-[1.6] tracking-[.1em] text-[#aaa]">
          IDEA<br />INTO<br />IMPACT
        </span>
      </div>
    </section>
  );
}
