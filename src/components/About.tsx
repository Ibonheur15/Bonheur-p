import { EMAIL } from "../data";
import { Em, Red, SectionHeading, SectionKicker } from "./ui";

export function About() {
  return (
    <section id="about" className="section-pad pt-[150px] pb-[110px] max-md:pt-[100px]">
      <SectionKicker left="01 — A LITTLE ABOUT ME" right="THE PERSON BEHIND THE BUILD" />
      <div className="grid grid-cols-[1.2fr_.8fr] gap-[10%] pt-[100px] pb-[80px] max-md:grid-cols-1 max-md:gap-[45px] max-md:pt-[65px] max-md:pb-[55px]">
        <SectionHeading>
          Curious by<br />nature. <Em>Practical</Em><br />by design<Red />
        </SectionHeading>
        <div className="reveal relative max-w-[440px] pt-3 text-[13px] leading-[1.9] text-[#999791] max-md:ml-[12%]">
          <span className="text-2xl text-brand">✳</span>
          <p className="my-[30px] text-[21px] leading-[1.45] text-paper">
            I work at the intersection of technology, product thinking, and entrepreneurship.
          </p>
          <p className="my-[13px]">
            I like getting close to the problem, understanding what people actually need, and bringing the right
            solution to life. That means moving between ideas, product decisions, software, business, and the
            details that make something work in the real world.
          </p>
          <p className="my-[13px]">
            For me, building is not just about launching. It's about learning, improving, and making something
            genuinely useful.
          </p>
          <a
            className="mono mt-6 inline-flex items-center gap-7 border-b border-brand pb-3 text-[10px] text-paper"
            href={`mailto:${EMAIL}`}
          >
            LET'S BUILD SOMETHING <span className="text-base text-brand">↗</span>
          </a>
        </div>
      </div>
      <div className="mono flex justify-between border-t border-line pt-[18px] text-[10px] text-[#666]">
        <span>BASED IN RWANDA</span>
        <span>WORKING EVERYWHERE ↗</span>
      </div>
    </section>
  );
}
