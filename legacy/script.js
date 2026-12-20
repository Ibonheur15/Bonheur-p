(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const loader = document.querySelector(".loader");
  const menuButton = document.querySelector(".menu-toggle");
  const mobileMenu = document.querySelector(".mobile-menu");

  // Smooth scrolling
  let lenis;
  if (!reduceMotion && window.Lenis) {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.9 });
    if (window.gsap && window.ScrollTrigger) {
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((time) => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
      requestAnimationFrame(raf);
    }
  }

  // Intro sequence
  const start = () => {
    if (reduceMotion || !window.gsap) {
      loader?.remove();
      document.querySelectorAll(".reveal").forEach(el => { el.style.opacity = 1; el.style.transform = "none"; });
      document.querySelectorAll(".line-inner").forEach(el => el.style.transform = "none");
      return;
    }
    const count = document.querySelector(".loader-count");
    const bar = document.querySelector(".loader-line i");
    const state = { n: 0 };
    gsap.to(state, { n: 100, duration: 1.25, ease: "power2.inOut", onUpdate: () => count.textContent = String(Math.round(state.n)).padStart(2,"0") });
    gsap.to(bar, { width: "100%", duration: 1.3, ease: "power2.inOut" });
    gsap.to(loader, { yPercent: -100, duration: 1, delay: 1.45, ease: "power4.inOut", onComplete: () => {
      loader.remove();
      gsap.to(".line-inner", { y: "0%", duration: 1.15, stagger: .12, ease: "power4.out" });
      gsap.fromTo(".hero-meta,.hero .eyebrow,.hero-foot,.hero-index", { y: 25, opacity: 0 }, { y: 0, opacity: 1, duration: .8, stagger: .1, ease: "power3.out" });
      gsap.fromTo(".hero-orbit", { scale: .6, opacity: 0 }, { scale: 1, opacity: .72, duration: 1.5, ease: "power3.out" });
    }});
  };
  window.addEventListener("load", start, { once: true });
  setTimeout(() => { if (document.querySelector(".loader")) start(); }, 2200);

  // Scroll reveals and animated path
  if (window.gsap && window.ScrollTrigger && !reduceMotion) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.utils.toArray(".reveal").forEach((el) => {
      if (el.closest(".hero")) return;
      gsap.to(el, { opacity: 1, y: 0, duration: .9, ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 88%", once: true } });
    });
    gsap.fromTo(".cap-card", { opacity: 0, x: -35 }, { opacity: 1, x: 0, duration: .7, stagger: .12, ease: "power3.out",
      scrollTrigger: { trigger: ".cap-list", start: "top 78%", once: true } });
    gsap.fromTo(".process-path path", { strokeDashoffset: 1000, strokeDasharray: 1000 }, { strokeDashoffset: 0, duration: 2.8, ease: "none",
      scrollTrigger: { trigger: ".process", start: "top 70%", end: "bottom 70%", scrub: 1 } });
    gsap.to(".statement h2", { yPercent: -8, ease: "none", scrollTrigger: { trigger: ".statement", start: "top bottom", end: "bottom top", scrub: true } });
    document.querySelectorAll(".project-visual").forEach((visual) => {
      gsap.fromTo(visual, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 1.2, ease: "power4.inOut",
        scrollTrigger: { trigger: visual, start: "top 85%", once: true } });
    });
  } else {
    document.querySelectorAll(".reveal").forEach(el => { el.style.opacity = 1; el.style.transform = "none"; });
  }

  // Magnetic links
  if (!reduceMotion) document.querySelectorAll(".magnetic").forEach(el => {
    el.addEventListener("mousemove", e => {
      const r = el.getBoundingClientRect(), x = e.clientX - r.left - r.width/2, y = e.clientY - r.top - r.height/2;
      el.style.transform = `translate(${x*.12}px, ${y*.12}px)`;
    });
    el.addEventListener("mouseleave", () => el.style.transform = "");
  });

  // Custom cursor
  const cursor = document.querySelector(".cursor");
  if (window.matchMedia("(pointer:fine)").matches && cursor) {
    window.addEventListener("mousemove", e => { cursor.style.left = e.clientX+"px"; cursor.style.top = e.clientY+"px"; });
    document.querySelectorAll(".project-visual,.project-arrow").forEach(el => {
      el.addEventListener("mouseenter", () => cursor.classList.add("active"));
      el.addEventListener("mouseleave", () => cursor.classList.remove("active"));
    });
  }

  // Mobile navigation
  menuButton?.addEventListener("click", () => {
    const open = mobileMenu.classList.toggle("open");
    menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.classList.toggle("menu-open", open);
  });
  mobileMenu?.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    mobileMenu.classList.remove("open"); document.body.classList.remove("menu-open");
  }));

  // Subtle project card tilt
  if (!reduceMotion && window.matchMedia("(pointer:fine)").matches) {
    document.querySelectorAll(".project-visual").forEach(card => {
      card.addEventListener("mousemove", e => {
        const r = card.getBoundingClientRect(), dx = (e.clientX-r.left)/r.width-.5, dy = (e.clientY-r.top)/r.height-.5;
        card.style.setProperty("--mx", `${dx*12}px`); card.style.setProperty("--my", `${dy*12}px`);
      });
      card.addEventListener("mouseleave", () => { card.style.setProperty("--mx","0px"); card.style.setProperty("--my","0px"); });
    });
  }
})();