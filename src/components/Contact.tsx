import { EMAIL } from "../data";
import { Em, Eyebrow, Red, SectionKicker } from "./ui";

export function Contact() {
  return (
    <section id="contact" className="section-pad pt-[120px] pb-[110px] max-md:pt-[90px]">
      <SectionKicker left="05 — YOUR TURN" right="LET'S MAKE SOMETHING MATTER" />
      <Eyebrow className="mt-[100px] max-md:mt-[75px]">HAVE A GOOD PROBLEM?</Eyebrow>
      <h2 className="reveal mt-[35px] mb-[70px] text-[length:clamp(90px,18vw,250px)] leading-[.75] font-bold tracking-[-.12em] max-xs:text-[25vw]">
        LET'S<br /><Em>BUILD</Em><Red />
      </h2>
      <div className="flex items-end justify-between max-md:block">
        <p className="reveal my-[13px] max-w-[350px] text-[13px] leading-[1.8] text-[#92908b]">
          I'm always interested in thoughtful conversations, interesting challenges, and opportunities to build
          useful things with good people.
        </p>
        <a
          data-magnetic
          href={`mailto:${EMAIL}`}
          className="reveal inline-block border-b border-brand pb-3 text-[length:clamp(17px,2.4vw,30px)] tracking-[-.05em] max-md:mt-[35px]"
        >
          {EMAIL} <span className="ml-[25px] text-brand">↗</span>
        </a>
      </div>
    </section>
  );
}
