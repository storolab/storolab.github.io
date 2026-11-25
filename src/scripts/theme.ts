export type ThemePref = 'auto' | 'light' | 'dark';

const KEY = 'theme';
const ORDER: ThemePref[] = ['auto', 'light', 'dark'];
const LABELS: Record<ThemePref, string> = {
  auto: 'Darstellung: Automatisch',
  light: 'Darstellung: Hell',
  dark: 'Darstellung: Dunkel',
};

const media = window.matchMedia('(prefers-color-scheme: dark)');

export function getPref(): ThemePref {
  try {
    const v = localStorage.getItem(KEY);
    if (v === 'light' || v === 'dark' || v === 'auto') return v;
  } catch {
    /* Storage nicht verfügbar */
  }
  return 'auto';
}

function apply(pref: ThemePref): void {
  const dark = pref === 'dark' || (pref === 'auto' && media.matches);
  const root = document.documentElement;
  root.dataset.theme = dark ? 'dark' : 'light';
  root.dataset.themePref = pref;
  document
    .querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')
    .forEach((m) => m.setAttribute('content', dark ? '#1e1e20' : '#f5f5f7'));
  document.querySelectorAll<HTMLElement>('[data-theme-toggle]').forEach((btn) => {
    btn.setAttribute('aria-label', LABELS[pref]);
    btn.setAttribute('title', LABELS[pref]);
  });
  window.dispatchEvent(new CustomEvent('themechange', { detail: { pref, dark } }));
}

export function setPref(pref: ThemePref): void {
  try {
    localStorage.setItem(KEY, pref);
  } catch {
    /* ignore */
  }
  apply(pref);
}

export function cyclePref(): ThemePref {
  const next = ORDER[(ORDER.indexOf(getPref()) + 1) % ORDER.length] ?? 'auto';
  setPref(next);
  return next;
}

export function initTheme(): void {
  apply(getPref());
  media.addEventListener('change', () => {
    if (getPref() === 'auto') apply('auto');
  });
  document.querySelectorAll<HTMLElement>('[data-theme-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => cyclePref());
  });
}
