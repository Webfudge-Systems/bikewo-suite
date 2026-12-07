/*
 * BikeWo hero: scroll-locked chapters.
 *
 * Same mechanic as the reference build, with illustrated scenes standing in for the video:
 *  - the page is locked while the hero plays; one wheel tick / swipe / key = one chapter
 *  - after the last chapter the lock releases and the page scrolls normally
 *  - scrolling back up at the top of the page re-enters the chapters
 *
 * In the full build `moveCamera()` is replaced by "seek the video to chapter N's transition clip,
 * then loop its idle segment" (see HERO_CONFIG notes in the README). Everything else stays.
 */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const skipIntro = new URLSearchParams(location.search).has("nointro") || reduce;

  const root = document.documentElement;
  const hero = $("#hero");
  const track = $("#track");
  const zoom = $("#zoom");
  const chapters = $$(".chapter");
  const dots = $$(".dot");
  const hots = $$(".hot");
  const hint = $("#hint");
  const TOTAL = chapters.length - 1;

  gsap.registerPlugin(ScrollTrigger);

  let step = 0;
  let animating = false;
  let ready = false;
  let cooldownUntil = 0;
  let atTop = window.scrollY < 4;

  /* ---------- lock / unlock ---------- */
  const lock = () => {
    root.classList.add("is-locked");
    if (window.scrollY !== 0) window.scrollTo(0, 0);
  };
  const unlock = () => root.classList.remove("is-locked");

  /* ---------- hotspot placement (maps scene coords to the "cover" crop) ---------- */
  function placeHotspots() {
    const vw = hero.clientWidth;
    const vh = hero.clientHeight;
    const s = Math.max(vw / 1920, vh / 1080);
    const ox = (vw - 1920 * s) / 2;
    const oy = vh - 1080 * s; // scenes are bottom-aligned
    hots.forEach((h) => {
      h.style.left = `${ox + Number(h.dataset.x) * s}px`;
      h.style.top = `${oy + Number(h.dataset.y) * s}px`;
    });
  }
  const closeHots = () =>
    hots.forEach((h) => {
      h.classList.remove("is-open");
      $(".hot-btn", h).setAttribute("aria-expanded", "false");
    });
  hots.forEach((h) =>
    $(".hot-btn", h).addEventListener("click", () => {
      const open = !h.classList.contains("is-open");
      closeHots();
      h.classList.toggle("is-open", open);
      $(".hot-btn", h).setAttribute("aria-expanded", String(open));
    })
  );

  const setActive = (idx = step) => {
    dots.forEach((d, i) => {
      d.classList.toggle("is-active", i === idx);
      d.setAttribute("aria-current", i === idx ? "true" : "false");
    });
  };

  // GSAP owns `transform`, so hotspots fade as a whole and only the button scales.
  const showHot = (i, delay = 0) => {
    gsap.fromTo(hots[i], { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, delay });
    gsap.fromTo($(".hot-btn", hots[i]), { scale: 0.4 }, { scale: 1, duration: 0.6, delay, ease: "back.out(2.2)" });
  };
  const hideHot = (i) => gsap.to(hots[i], { autoAlpha: 0, duration: 0.25 });

  /* ---------- the camera ---------- */
  function moveCamera(tl, next, d) {
    tl.to(track, { xPercent: -next * 20, duration: d, ease: "power3.inOut" }, 0);
    // a small push-in mid-move gives the "flying through the city" feel the video will have
    tl.to(zoom, { scale: 1.07, duration: d * 0.5, ease: "power2.out" }, 0);
    tl.to(zoom, { scale: 1, duration: d * 0.5, ease: "power2.in" }, d * 0.5);
  }

  function go(next) {
    if (!ready || animating || next === step || next < 0 || next > TOTAL) return;
    const dir = next > step ? 1 : -1;
    const d = reduce ? 0.01 : 1.5;
    const cur = chapters[step];
    const nxt = chapters[next];

    animating = true;
    lock();
    closeHots();
    hideHot(step);
    if (hint) gsap.to(hint, { autoAlpha: 0, duration: 0.3 });

    const tl = gsap.timeline({
      onComplete() {
        step = next;
        animating = false;
        cooldownUntil = performance.now() + 450;
        setActive();
        showHot(step);
        if (step === TOTAL) unlock();
      },
    });
    moveCamera(tl, next, d);
    tl.to(cur, { yPercent: -dir * 24, autoAlpha: 0, duration: 0.5, ease: "power2.in" }, 0);
    tl.fromTo(nxt, { yPercent: dir * 24, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.75, ease: "power3.out" }, d * 0.45);
    // the active chip changes at the same moment the new text lands
    tl.add(() => setActive(next), d * 0.45);
  }

  /* ---------- input: wheel, touch, keys, buttons ---------- */
  const goForward = () => {
    if (performance.now() < cooldownUntil) return;
    go(step + 1);
  };
  const goBack = () => {
    if (!atTop || performance.now() < cooldownUntil) return;
    go(step - 1);
  };

  // Same observer the reference site uses; wheelSpeed -1 maps "scroll down" to onUp.
  ScrollTrigger.observe({
    target: window,
    type: "wheel",
    wheelSpeed: -1,
    tolerance: 10,
    onUp: () => goForward(),
    onDown: () => goBack(),
  });

  let touchY = null;
  addEventListener("touchstart", (e) => (touchY = e.touches[0].clientY), { passive: true });
  addEventListener(
    "touchend",
    (e) => {
      if (touchY == null) return;
      const dy = touchY - e.changedTouches[0].clientY;
      touchY = null;
      if (Math.abs(dy) < 48) return;
      dy > 0 ? goForward() : goBack();
    },
    { passive: true }
  );

  addEventListener("keydown", (e) => {
    if (e.target.closest?.("input,textarea,select")) return;
    if (["ArrowDown", "PageDown", " "].includes(e.key) && step < TOTAL) {
      e.preventDefault();
      goForward();
    } else if (["ArrowUp", "PageUp"].includes(e.key) && atTop && step > 0) {
      e.preventDefault();
      goBack();
    }
  });

  dots.forEach((d, i) => d.addEventListener("click", () => go(i)));

  addEventListener("scroll", () => {
    atTop = window.scrollY < 4;
  }, { passive: true });
  addEventListener("resize", placeHotspots);

  /* ---------- intro ---------- */
  function splitWords(el) {
    el.setAttribute("aria-label", el.textContent.replace(/\s+/g, " ").trim());
    el.innerHTML = el.innerHTML
      .split(/<br\s*\/?>/i)
      .map((line) => line.trim().split(/\s+/).map((w) => `<span class="w" aria-hidden="true"><span class="wi">${w}</span></span>`).join(" "))
      .join("<br>");
    return $$(".wi", el);
  }

  const words = splitWords($("#h1"));
  placeHotspots();
  setActive();

  // initial states
  gsap.set(chapters, { autoAlpha: 0 });
  gsap.set(hots, { autoAlpha: 0 });
  gsap.set(words, { yPercent: 115 });
  gsap.set([".lede", ".btns"], { autoAlpha: 0, y: 18 });
  gsap.set("#introCard", { autoAlpha: 0, y: 40 });
  gsap.set(".dot", { autoAlpha: 0, y: 24 });
  gsap.set(".nav", { yPercent: -140 });
  gsap.set(hint, { autoAlpha: 0 });
  gsap.set(zoom, { scale: skipIntro ? 1 : 1.16 });

  function enterHero(delay = 0) {
    const tl = gsap.timeline({ delay, defaults: { ease: "power3.out" } });
    tl.to(zoom, { scale: 1, duration: skipIntro ? 0.01 : 2.4, ease: "power3.out" }, 0)
      .to(".nav", { yPercent: 0, duration: 0.9 }, 0.35)
      .to("#introCard", { autoAlpha: 1, y: 0, duration: 0.9 }, 0.3)
      .to(words, { yPercent: 0, duration: 0.95, stagger: 0.07 }, 0.4)
      .to([".lede", ".btns"], { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.1 }, 0.85)
      .to(chapters[0], { autoAlpha: 1, duration: 0.8 }, 1.0)
      .fromTo(chapters[0], { y: 30 }, { y: 0, duration: 0.9 }, 1.0)
      .to(".dot", { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.07 }, 1.1)
      .add(() => showHot(0), 1.5)
      .to(hint, { autoAlpha: 1, duration: 0.6 }, 1.9)
      .add(() => {
        ready = true;
      }, 1.2);
    return tl;
  }

  const curtain = $(".curtain");
  if (skipIntro || !curtain) {
    curtain?.remove();
    enterHero();
  } else {
    gsap.set(".curtain .wm, .curtain .tagline", { yPercent: 110 });
    gsap
      .timeline()
      .to(".curtain .wm", { yPercent: 0, duration: 0.9, ease: "power4.out" }, 0.1)
      .to(".curtain .tagline", { yPercent: 0, duration: 0.8, ease: "power4.out" }, 0.4)
      .to(".curtain-mark", { scale: 0.96, duration: 0.8, ease: "power2.inOut" }, 1.2)
      .to(curtain, { yPercent: -100, duration: 1.05, ease: "power4.inOut" }, 1.35)
      .add(() => enterHero(), 1.75)
      .add(() => curtain.remove(), 2.6);
  }

  lock();
})();
