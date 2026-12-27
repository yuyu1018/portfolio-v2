/** WAI-ARIAのタブ。矢印キー・Home・Endで切り替えられる */
export function initTabs(selector: string) {
  const list = document.querySelector<HTMLElement>(selector);
  if (!list) return;

  const tabs = [...list.querySelectorAll<HTMLButtonElement>('[role="tab"]')];

  const activate = (next: HTMLButtonElement, focus = false) => {
    for (const tab of tabs) {
      const selected = tab === next;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      const panel = document.getElementById(tab.getAttribute("aria-controls") ?? "");
      if (panel) panel.hidden = !selected;
    }
    if (focus) next.focus();
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activate(tab));
    tab.addEventListener("keydown", (event) => {
      const keys: Record<string, number> = {
        ArrowRight: index + 1,
        ArrowDown: index + 1,
        ArrowLeft: index - 1,
        ArrowUp: index - 1,
        Home: 0,
        End: tabs.length - 1,
      };
      if (!(event.key in keys)) return;
      event.preventDefault();
      activate(tabs[(keys[event.key] + tabs.length) % tabs.length], true);
    });
  });
}
