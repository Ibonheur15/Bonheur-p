export function Statement() {
  return (
    <section data-statement className="section-pad bg-brand py-[130px] text-ink max-md:py-[90px]">
      <div className="mx-auto max-w-[1100px]">
        <span className="reveal mono block text-[9px]">A SIMPLE PRINCIPLE / 001</span>
        <h2
          data-statement-title
          className="reveal mt-[70px] mb-[80px] text-[length:clamp(58px,10.7vw,150px)] leading-[.88] font-bold tracking-[-.1em] max-md:mt-[55px] max-md:mb-[60px]"
        >
          Make it useful.<br />
          <span className="text-paper">Make it real.</span>
          <br />
          Keep moving<span className="text-paper">.</span>
        </h2>
        <div className="reveal mono flex justify-between border-t border-black/30 pt-4 text-[10px]">
          <span>THOUGHTFUL BY DESIGN</span>
          <span>BUILT WITH PURPOSE ↗</span>
        </div>
      </div>
    </section>
  );
}
