// Feature tabs: WAI-ARIA APG tabs with automatic activation.
// Arrow keys move between tabs (wrapping), Home/End jump to the ends, and
// the focused tab's panel shows straight away. Only the selected tab is in
// the Tab order (roving tabindex); Tab from it goes into the panel.
// Without JS the tablist stays hidden and every panel shows.
const tablist = document.querySelector<HTMLElement>('[data-tabs]');

if (tablist) {
  const tabs = [...tablist.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
  const panelFor = (tab: HTMLButtonElement) =>
    document.getElementById(tab.getAttribute('aria-controls') ?? '');

  const select = (next: HTMLButtonElement) => {
    for (const tab of tabs) {
      const selected = tab === next;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      const panel = panelFor(tab);
      if (panel) panel.hidden = !selected;
    }
  };

  tablist.hidden = false;
  select(tabs.find((tab) => tab.getAttribute('aria-selected') === 'true') ?? tabs[0]!);

  tablist.addEventListener('click', (event) => {
    const tab = (event.target as Element).closest<HTMLButtonElement>('[role="tab"]');
    if (tab) select(tab);
  });

  tablist.addEventListener('keydown', (event) => {
    const current = tabs.indexOf(document.activeElement as HTMLButtonElement);
    if (current === -1) return;
    const last = tabs.length - 1;
    const target = {
      ArrowRight: current === last ? 0 : current + 1,
      ArrowLeft: current === 0 ? last : current - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    tabs[target]!.focus();
    select(tabs[target]!);
  });
}
