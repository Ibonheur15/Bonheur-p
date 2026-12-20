import { EMAIL, LINKEDIN } from "../data";

export function Footer() {
  return (
    <footer className="section-pad grid grid-cols-[1fr_2fr] gap-[70px] border-t border-line pt-[35px] pb-[25px] max-md:grid-cols-1 max-md:gap-[35px]">
      <a className="text-[45px] font-extrabold tracking-[-.1em]" href="#home">
        BI<span className="align-top font-mono text-[9px] tracking-normal text-brand">®</span>
      </a>
      <div className="mono flex justify-end gap-[35px] text-[10px] text-[#aaa] max-md:flex-wrap max-md:justify-start max-md:gap-5 max-xs:text-[8px] [&_a:hover]:text-brand">
        <a href={LINKEDIN} target="_blank" rel="noreferrer">LINKEDIN ↗</a>
        <a href={`mailto:${EMAIL}`}>EMAIL ↗</a>
        <a href="#home">BACK TO TOP ↑</a>
      </div>
      <div className="mono col-span-full flex justify-between border-t border-line pt-[18px] text-[8px] text-[#666] max-md:flex-wrap max-md:gap-3">
        <span>© 2026 BONHEUR IRAGUHA</span>
        <span className="max-md:order-3 max-md:w-full">BUILT WITH CURIOSITY. SHIPPED WITH PURPOSE.</span>
        <span>KIGALI, RWANDA</span>
      </div>
    </footer>
  );
}
