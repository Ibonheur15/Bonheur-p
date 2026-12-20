import { tickerPhrases } from "../data";

function Run() {
  return (
    <span className="whitespace-nowrap">
      {tickerPhrases.map((p) => (
        <span key={p}>
          {p} <b className="px-5 text-brand">✳</b>
        </span>
      ))}
      {"\u00A0"}
    </span>
  );
}

export function Ticker() {
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden border-y border-line py-[17px] font-mono text-[10px] tracking-[.15em] text-[#aaa]"
    >
      <div className="flex w-max animate-ticker">
        <Run />
        <Run />
      </div>
    </div>
  );
}
