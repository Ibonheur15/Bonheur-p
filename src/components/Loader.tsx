export function Loader() {
  return (
    <div
      data-loader
      aria-hidden="true"
      className="fixed inset-0 z-[1000] flex flex-col justify-between bg-brand px-[7.2vw] py-7 text-[#090909]"
    >
      <div className="mono flex justify-between text-[10px]">
        <span>BI® / PORTFOLIO</span>
        <span>INDEPENDENT BUILDER</span>
      </div>
      <div className="text-[length:clamp(90px,20vw,280px)] leading-[.8] font-extrabold tracking-[-.105em]">
        BUILD<span className="text-paper">.</span>
      </div>
      <div className="mono flex justify-between text-[10px]">
        <span>LOADING EXPERIENCE</span>
        <span data-loader-count className="text-sm">00</span>
      </div>
      <div className="h-0.5 bg-black/20">
        <i data-loader-bar className="block h-full w-0 bg-[#090909]" />
      </div>
    </div>
  );
}
