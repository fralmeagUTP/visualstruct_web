(() => {
  const gallery = document.querySelector("[data-carousel]");
  if (!gallery) return;
  const slides = Array.from(gallery.querySelectorAll("[data-slide]"));
  const counter = gallery.querySelector("[data-gallery-counter]");
  const status = gallery.querySelector("[data-gallery-status]");
  const toggle = gallery.querySelector("[data-gallery-toggle]");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  if (slides.length < 2) return;
  let index = 0;
  let timer = null;
  let playing = !motion.matches;
  let hover = false;

  function sync() {
    clearInterval(timer);
    timer = null;
    toggle.setAttribute("aria-label", playing ? gallery.dataset.pause : gallery.dataset.play);
    if (playing && !hover && !document.hidden) {
      timer = setInterval(() => show(1, false), 3000);
    }
  }
  function show(offset, announce) {
    index = (index + offset + slides.length) % slides.length;
    slides.forEach((slide, i) => { slide.hidden = i !== index; });
    counter.textContent = [index + 1, slides.length].map(n => String(n).padStart(2, "0")).join(" / ");
    if (announce) status.textContent = slides[index].querySelector("figcaption").innerText;
  }
  function manual(offset) {
    playing = false;
    show(offset, true);
    sync();
  }

  toggle.addEventListener("click", () => { playing = !playing; sync(); });
  toggle.addEventListener("keydown", event => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    manual(event.key === "ArrowLeft" ? -1 : 1);
  });
  gallery.addEventListener("pointerdown", ({ target }) => {
    if (target.closest(".vh-slide-open")) { playing = false; sync(); }
  });
  gallery.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "mouse") { hover = true; sync(); }
  });
  gallery.addEventListener("pointerleave", () => { hover = false; sync(); });
  gallery.addEventListener("focusin", ({ target }) => {
    if (target.matches(":focus-visible")) { playing = false; sync(); }
  });
  motion.addEventListener("change", (event) => { if (event.matches) { playing = false; sync(); } });
  document.addEventListener("visibilitychange", sync);
  toggle.hidden = false;
  sync();
})();
