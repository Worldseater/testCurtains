document.addEventListener("DOMContentLoaded", () => {
  const section = document.querySelector(".dishes");
  if (!section) return;
  const pin = section.querySelector(".dishes__pin");
  const wrapper = section.querySelector(".dishes__wrapper");
  const preview = section.querySelector(".dishes__preview");

  const clamp = (v, min, max) => Math.min(Math.max(v, min), max);

  let maxTranslate = 0;
  let scrollSpan = 0;

  function recalc() {
    if (!preview) return;
    // Шторка должна уехать на полную ширину экрана
    maxTranslate = window.innerWidth;
    scrollSpan = maxTranslate;
    section.style.height = (scrollSpan + window.innerHeight) + "px";
    update();
  }

  function update() {
    const scrollY = window.pageYOffset || document.documentElement.scrollTop;
    const start = section.offsetTop;
    const end = start + scrollSpan;
    const progress = (end - start) > 0 ? clamp((scrollY - start) / (end - start), 0, 1) : 0;

    const x = -maxTranslate * progress;
    if (preview) preview.style.transform = `translate3d(${x}px, 0, 0)`;
  }

  window.addEventListener("load", recalc);
  window.addEventListener("resize", recalc, { passive: true });
  window.addEventListener("scroll", update, { passive: true });

  recalc();
});