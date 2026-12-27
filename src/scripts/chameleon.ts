/**
 * カメレオンのように、画面中央にあるセクションの色へページ全体が変わる。
 * あわせて、ナビの現在地（aria-current）を更新する。
 */
export function initChameleonScroll() {
  const root = document.documentElement;
  // 背景色を変えるのは旧デザインのセクションだけ。ナビの現在地はid付きのセクションすべてで判定する
  const sections = [...document.querySelectorAll<HTMLElement>("#main > section[id], .chameleon-zone > section[id]")];
  const links = [...document.querySelectorAll<HTMLAnchorElement>(".global-nav__link[data-section]")];
  if (!("IntersectionObserver" in window) || sections.length === 0) return;

  const activate = (section: HTMLElement) => {
    if (section.dataset.theme) root.dataset.current = section.dataset.theme;
    for (const link of links) {
      if (link.dataset.section === section.id) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
  };

  let observer: IntersectionObserver | undefined;
  const observe = () => {
    observer?.disconnect();
    // rootMarginの%は幅基準になるため、高さからpxで中央の判定帯を作る
    const inset = Math.floor(window.innerHeight * 0.45);
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) activate(entry.target as HTMLElement);
        }
      },
      { rootMargin: `-${inset}px 0px -${inset}px 0px` },
    );
    sections.forEach((section) => observer!.observe(section));
  };

  observe();
  let frame = 0;
  window.addEventListener("resize", () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(observe);
  });
}
