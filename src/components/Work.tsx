import type { ReactNode } from "react";
import { Em, Red, SectionHeading, SectionKicker, SplitHead } from "./ui";

type ProjectProps = {
  index: string;
  category: string;
  role: string;
  name: string;
  type: string;
  description: string;
  href: string;
  visual: ReactNode;
  visualClassName: string;
};

function Project({ index, category, role, name, type, description, href, visual, visualClassName }: ProjectProps) {
  return (
    <article className="reveal mb-[100px] max-md:mb-[70px]">
      <div className="mono flex justify-between pb-3.5 text-[10px] text-[#777]">
        <span>{index} / {category}</span>
        <span>{role}</span>
      </div>
      <div
        data-cursor
        data-clip
        className={`relative h-[clamp(280px,48vw,650px)] overflow-hidden max-md:h-[60vw] max-md:min-h-[240px] max-xs:min-h-[210px] ${visualClassName}`}
      >
        {visual}
      </div>
      <div className="grid grid-cols-[1fr_1fr_60px] items-center gap-[30px] border-b border-line py-7 max-md:grid-cols-[1fr_45px] max-md:gap-[15px]">
        <div>
          <h3 className="m-0 mb-2 text-[32px] font-bold tracking-[-.06em] max-md:text-[27px]">
            {name}
            <span className="align-top font-mono text-[10px] text-brand">®</span>
          </h3>
          <p className="mono m-0 text-[9px] text-[#777]">{type}</p>
        </div>
        <p className="max-w-[440px] text-xs leading-[1.8] text-[#999] max-md:col-span-full max-md:row-start-2 max-md:m-0">
          {description}
        </p>
        <a
          data-cursor
          href={href}
          target="_blank"
          rel="noreferrer"
          aria-label={`Visit ${name}`}
          className="grid size-12 place-items-center rounded-full border border-line text-xl transition-[background-color,border-color,color,rotate] duration-300 hover:rotate-45 hover:border-brand hover:bg-brand hover:text-ink max-md:col-start-2 max-md:row-start-1"
        >
          ↗
        </a>
      </div>
    </article>
  );
}

const corner = "mono absolute top-[22px] left-[22px] text-[10px] text-[#777]";

export function Work() {
  return (
    <section id="work" className="section-pad bg-surface pt-[70px] pb-[150px]">
      <SectionKicker left="02 — SELECTED WORK" right="IDEAS MADE TANGIBLE" />
      <SplitHead
        className="pb-[65px] max-md:pb-[45px]"
        heading={
          <SectionHeading>
            A few things<br />I'm <Em>building</Em><Red />
          </SectionHeading>
        }
        text="Different problems. One consistent focus: build products that make a meaningful difference to the people who use them."
      />

      <Project
        index="01"
        category="PRODUCT"
        role="FOUNDER · SOMAPIX"
        name="SomaPix"
        type="EVENT PHOTO DISCOVERY PLATFORM"
        description="Connecting event photographers with people looking for photos from the moments they were part of. Searchable galleries and AI-powered face recognition help people find their photos."
        href="https://somapix.com"
        visualClassName="bg-[#111]"
        visual={
          <>
            <div className="visual-grid" />
            <div className="absolute top-[16%] left-[9%] text-[length:clamp(160px,30vw,420px)] leading-none font-extrabold tracking-[-.13em] text-[#f0efeb] max-xs:text-[45vw]">
              S<span className="align-top text-[.24em] tracking-normal text-brand">↗</span>
            </div>
            <div className="mono absolute right-[8%] bottom-[12%] flex flex-col gap-2 text-right text-[10px] text-[#aaa] max-md:text-[7px]">
              <span>EVENTS, FOUND.</span>
              <span>PHOTOGRAPHY, CONNECTED.</span>
            </div>
            <div className={corner}>SOMAPIX / 001</div>
          </>
        }
      />

      <Project
        index="02"
        category="CLOUD"
        role="PRODUCT / AQS CLOUD"
        name="AQS Cloud"
        type="CLOUD PLATFORM"
        description="A cloud platform shaped around the needs of people building and shipping digital products. Focused on giving builders a place to move faster."
        href="https://aqscloud.online/"
        visualClassName="bg-[#e94137] text-[#0b0b0b]"
        visual={
          <>
            <div className="absolute inset-0 flex justify-around opacity-20">
              {[0, 1, 2, 3, 4].map((i) => (
                <i key={i} className="h-[140%] w-px origin-top rotate-[35deg] bg-[#090909]" />
              ))}
            </div>
            <div className="absolute top-[18%] left-[8%] text-[length:clamp(150px,29vw,400px)] leading-none font-extrabold tracking-[-.13em] max-xs:text-[42vw]">
              AQS<span className="text-[#f2eee8]">.</span>
            </div>
            <div className="absolute bottom-[13%] left-[9%] font-mono text-[10px] tracking-[.12em] max-xs:text-[7px]">
              THE CLOUD FOR BUILDERS WHO MOVE FAST.
            </div>
            <div className="absolute top-[18%] right-[11%] size-[clamp(90px,15vw,210px)] animate-float rounded-full border border-black/50 shadow-[inset_0_0_0_22px_rgba(0,0,0,.06),0_0_0_24px_rgba(0,0,0,.05)]" />
            <div className={corner}>AQS CLOUD / 002</div>
          </>
        }
      />

      <div className="reveal mono flex justify-between border-t border-line pt-[18px] text-[10px] text-[#777]">
        <span>MORE IN PROGRESS</span>
        <span>ALWAYS BUILDING ↗</span>
      </div>
    </section>
  );
}
