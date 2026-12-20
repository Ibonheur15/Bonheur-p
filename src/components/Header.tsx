import { useState } from "react";
import { EMAIL, navLinks } from "../data";
import { Dot } from "./ui";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="section-pad absolute top-0 left-0 z-30 flex h-[86px] w-full items-center justify-between border-b border-line max-md:h-[70px]">
        <a className="text-[25px] font-extrabold tracking-[-.09em]" href="#home" aria-label="Bonheur Iraguha home">
          BI<span className="align-top font-mono text-[9px] tracking-normal text-brand">®</span>
        </a>

        <nav className="flex gap-[38px] max-md:hidden" aria-label="Main navigation">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="mono text-[9px] text-[#c7c5c0]">
              {l.label.toUpperCase()} <b className="ml-[5px] text-[8px] font-normal text-brand">{l.no}</b>
            </a>
          ))}
        </nav>

        <a className="mono flex items-center gap-[9px] text-[9px] text-[#c7c5c0] max-md:hidden" href={`mailto:${EMAIL}`}>
          <Dot /> OPEN TO GOOD IDEAS
        </a>

        <button
          type="button"
          className="hidden cursor-pointer flex-col gap-1.5 border-0 bg-transparent p-3 max-md:flex"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="h-px w-6 bg-paper" />
          <span className="h-px w-6 bg-paper" />
        </button>
      </header>

      <div
        inert={!open}
        className={`fixed inset-0 z-[25] hidden flex-col justify-center gap-[22px] bg-brand px-[7vw] pt-[120px] pb-[50px] transition-[clip-path] duration-[600ms] ease-[cubic-bezier(.7,0,.2,1)] max-md:flex ${
          open ? "[clip-path:inset(0)]" : "[clip-path:inset(0_0_100%_0)]"
        }`}
      >
        {navLinks.map((l) => (
          <a
            key={l.href}
            href={l.href}
            onClick={() => setOpen(false)}
            className="text-[length:clamp(48px,12vw,90px)] leading-none font-extrabold tracking-[-.09em]"
          >
            {l.label} <sup className="font-mono text-[10px] tracking-normal">{l.no}</sup>
          </a>
        ))}
      </div>
    </>
  );
}
