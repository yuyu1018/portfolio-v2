declare global {
  interface Window {
    __ywReady?: boolean;
  }
}

/** [data-reveal] の要素を、画面に入った時にふわっと表示する */
export function initReveal() {
  window.__ywReady = true;
  const targets = document.querySelectorAll<HTMLElement>("[data-reveal]");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const start = () => {
    if (reduced || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-revealed"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    targets.forEach((el) => observer.observe(el));
  };

  start();
}
