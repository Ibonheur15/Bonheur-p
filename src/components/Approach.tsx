import { processSteps } from "../data";
import { Em, SectionHeading, SectionKicker, SplitHead } from "./ui";

export function Approach() {
  return (
    <section id="approach" className="section-pad bg-surface pt-[70px] pb-[150px]">
      <SectionKicker left="04 — THE PROCESS" right="FROM PROBLEM TO RELEASE" />
      <SplitHead
        className="pb-[35px]"
        heading={
          <SectionHeading>
            Good ideas need<br />a <Em>way forward.</Em>
          </SectionHeading>
        }
        text="I believe the best work comes from a clear process, honest feedback, and the willingness to keep refining."
      />

      {/* The SVG must stay the first child so `even:` offsets steps 1, 3 and 5. */}
      <div data-process className="relative pt-[25px] pb-[30px]">
        <svg
          className="absolute inset-0 h-full w-full overflow-visible opacity-70 max-md:opacity-35"
          viewBox="0 0 1000 600"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            data-process-path
            d="M40 30 C 850 20, 120 150, 850 190 S 180 340, 850 390 S 300 520, 950 570"
            fill="none"
            stroke="var(--color-brand)"
            strokeWidth={1}
            strokeDasharray="5 8"
          />
        </svg>
        {processSteps.map((s, i) => (
          <div
            key={s.title}
            className="reveal relative grid min-h-[160px] max-w-[700px] grid-cols-[20%_1fr] items-start pt-7 pb-5 pl-[7%] even:ml-[42%] max-md:min-h-[145px] max-md:grid-cols-[18%_1fr] max-md:pl-0 max-md:even:ml-[22%] max-xs:min-h-[155px] max-xs:even:ml-[12%]"
          >
            <span className="text-[length:clamp(48px,7vw,90px)] leading-[.9] tracking-[-.1em] text-transparent [-webkit-text-stroke:1px_#42413e]">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div>
              <span className="mono block text-[8px] text-brand">{s.tag}</span>
              <h3 className="my-2 text-[27px] font-bold tracking-[-.06em]">{s.title}</h3>
              <p className="m-0 max-w-[300px] text-[11px] leading-[1.8] text-[#888]">{s.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
