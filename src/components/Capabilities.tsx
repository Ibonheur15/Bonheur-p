import { capabilities } from "../data";
import { Em, SectionHeading, SectionKicker } from "./ui";

export function Capabilities() {
  return (
    <section className="section-pad pt-[140px] pb-[150px] max-md:py-[100px]">
      <SectionKicker left="03 — WHAT I BRING" right="WAYS I WORK" />
      <SectionHeading className="pt-20 pb-[60px] max-md:pt-[60px] max-md:pb-10">
        Six ways I<br /><Em>show up.</Em>
      </SectionHeading>
      <div data-cap-list className="border-t border-line">
        {capabilities.map((c, i) => (
          <article
            key={c.title}
            className="reveal-x grid grid-cols-[14%_1fr_50px] items-center gap-[25px] border-b border-line py-[30px] transition-[padding,background-color] duration-[400ms] hover:bg-panel hover:px-[18px] max-md:grid-cols-[15%_1fr_25px] max-md:gap-3 max-md:py-[23px]"
          >
            <span className="text-[length:clamp(32px,5vw,65px)] font-medium tracking-[-.08em] text-[#393938] max-xs:text-[34px]">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div>
              <h3 className="m-0 mb-2 text-[length:clamp(20px,2.5vw,30px)] font-bold tracking-[-.05em] max-xs:text-[19px]">
                {c.title}
              </h3>
              <p className="m-0 text-[11px] leading-[1.7] text-[#888] max-md:max-w-[390px]">{c.text}</p>
            </div>
            <span className="text-right text-xl text-brand">↗</span>
          </article>
        ))}
      </div>
    </section>
  );
}
