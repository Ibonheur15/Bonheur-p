import type { ReactNode } from "react";

const cx = (...parts: Array<string | undefined | false>) => parts.filter(Boolean).join(" ");

export function Dot({ className }: { className?: string }) {
  return (
    <i
      className={cx(
        "inline-block size-1.5 rounded-full bg-brand shadow-[0_0_12px_var(--color-brand)]",
        className,
      )}
    />
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cx(
        "reveal m-0 flex items-center gap-2.5 font-mono text-[10px] tracking-[.11em] text-[#b7b5b0]",
        className,
      )}
    >
      <Dot /> {children}
    </p>
  );
}

export function SectionKicker({ left, right }: { left: string; right: string }) {
  return (
    <div className="reveal mono flex justify-between border-t border-line pt-[18px] text-[10px] text-muted">
      <span>{left}</span>
      <span>{right}</span>
    </div>
  );
}

export function SectionHeading({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <h2
      className={cx(
        "reveal m-0 text-[length:clamp(48px,7.2vw,105px)] leading-[.98] font-bold tracking-[-.085em] max-xs:text-[13vw]",
        className,
      )}
    >
      {children}
    </h2>
  );
}

export function Em({ children }: { children: ReactNode }) {
  return <em className="text-brand not-italic">{children}</em>;
}

export function Red({ children = "." }: { children?: ReactNode }) {
  return <span className="text-brand">{children}</span>;
}

/** Heading on the left, short paragraph on the right. Stacks on small screens. */
export function SplitHead({
  heading,
  text,
  className,
}: {
  heading: ReactNode;
  text: string;
  className?: string;
}) {
  return (
    <div
      className={cx(
        "flex items-end justify-between pt-[85px] max-md:block max-md:pt-[60px]",
        className,
      )}
    >
      {heading}
      <p className="reveal m-0 mr-[5%] mb-2 max-w-[280px] text-xs leading-[1.9] text-[#92908b] max-md:mt-7 max-md:mr-0 max-md:mb-0">
        {text}
      </p>
    </div>
  );
}
