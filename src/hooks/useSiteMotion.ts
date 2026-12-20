import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

/**
 * Runs the intro sequence, smooth scrolling, scroll reveals and magnetic links.
 * `onIntroDone` is called once the loader has slid away.
 */
export function useSiteMotion(
  root: RefObject<HTMLElement | null>,
  onIntroDone: () => void,
) {
  useEffect(() => {
    const scope = root.current;
    if (!scope) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      onIntroDone();
      return;
    }

    // Smooth scrolling driven by the GSAP ticker
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.9 });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const cleanups: Array<() => void> = [];

    const ctx = gsap.context(() => {
      // Intro: loader counts up, slides away, then the hero enters
      const count = scope.querySelector<HTMLElement>("[data-loader-count]");
      const counter = { n: 0 };
      gsap
        .timeline()
        .to(counter, {
          n: 100,
          duration: 1.25,
          ease: "power2.inOut",
          onUpdate: () => {
            if (count) count.textContent = String(Math.round(counter.n)).padStart(2, "0");
          },
        })
        .to("[data-loader-bar]", { width: "100%", duration: 1.3, ease: "power2.inOut" }, 0)
        .to("[data-loader]", { yPercent: -100, duration: 1, ease: "power4.inOut", onComplete: onIntroDone }, 1.45)
        .fromTo(".line-inner", { yPercent: 115 }, { yPercent: 0, duration: 1.15, stagger: 0.12, ease: "power4.out" })
        .fromTo(
          ".hero .reveal, .hero-index",
          { y: 25, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power3.out" },
          "<0.1",
        )
        .from(".hero-orbit", { scale: 0.6, opacity: 0, duration: 1.5, ease: "power3.out", clearProps: "transform,opacity" }, "<");

      // Scroll reveals
      gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) => {
        if (el.closest("#home")) return;
        gsap.to(el, {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      gsap.to(".reveal-x", {
        opacity: 1,
        x: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: "[data-cap-list]", start: "top 78%", once: true },
      });

      gsap.fromTo(
        "[data-process-path]",
        { strokeDashoffset: 1000, strokeDasharray: 1000 },
        {
          strokeDashoffset: 0,
          duration: 2.8,
          ease: "none",
          scrollTrigger: { trigger: "[data-process]", start: "top 70%", end: "bottom 70%", scrub: 1 },
        },
      );

      gsap.to("[data-statement-title]", {
        yPercent: -8,
        ease: "none",
        scrollTrigger: { trigger: "[data-statement]", start: "top bottom", end: "bottom top", scrub: true },
      });

      gsap.utils.toArray<HTMLElement>("[data-clip]").forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: "inset(0 0 100% 0)" },
          {
            clipPath: "inset(0 0 0% 0)",
            duration: 1.2,
            ease: "power4.inOut",
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          },
        );
      });

      // Magnetic links
      scope.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
        const onMove = (e: MouseEvent) => {
          const r = el.getBoundingClientRect();
          gsap.to(el, {
            x: (e.clientX - r.left - r.width / 2) * 0.12,
            y: (e.clientY - r.top - r.height / 2) * 0.12,
            duration: 0.3,
            overwrite: "auto",
          });
        };
        const onLeave = () => gsap.to(el, { x: 0, y: 0, duration: 0.4, overwrite: "auto" });
        el.addEventListener("mousemove", onMove);
        el.addEventListener("mouseleave", onLeave);
        cleanups.push(() => {
          el.removeEventListener("mousemove", onMove);
          el.removeEventListener("mouseleave", onLeave);
        });
      });
    }, scope);

    // Web fonts change layout, so recompute trigger positions once they load
    void document.fonts.ready.then(() => ScrollTrigger.refresh());

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [root, onIntroDone]);
}
