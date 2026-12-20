import { useEffect, useRef, useState } from "react";

/** Red "VIEW" bubble that follows the mouse and grows over elements marked `data-cursor`. */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const onMove = (e: MouseEvent) => {
      const el = ref.current;
      if (!el) return;
      el.style.left = `${e.clientX}px`;
      el.style.top = `${e.clientY}px`;
    };
    const onOver = (e: MouseEvent) => {
      setActive(e.target instanceof Element && e.target.closest("[data-cursor]") !== null);
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-active={active}
      className="pointer-events-none fixed top-0 left-0 z-[99] grid size-[74px] -translate-x-1/2 -translate-y-1/2 scale-0 place-items-center rounded-full bg-brand font-mono text-[9px] tracking-[.08em] text-ink transition-transform duration-[250ms] ease-in-out data-[active=true]:scale-100"
    >
      <span>VIEW</span>
    </div>
  );
}
