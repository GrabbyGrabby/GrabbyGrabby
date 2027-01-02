import { themeSwitch } from 'theme-fx';
import venom from 'theme-fx/venom';

const THEME_KEY = 'theme';
const LIGHT_META = '#c8daf2';
const DARK_META = '#0f1524';

export function isDarkMode() {
  return document.documentElement.classList.contains('dark');
}

function syncMeta(dark: boolean) {
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? DARK_META : LIGHT_META);
}

export function applyTheme(dark: boolean) {
  document.documentElement.classList.toggle('dark', dark);
  try {
    localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light');
  } catch {}
  syncMeta(dark);
}

export function mountThemeSwitch(button: string | Element, onFlip: (dark: boolean) => void) {
  syncMeta(isDarkMode());
  const fx = themeSwitch(button, {
    effect: venom,
    flip: (dark) => {
      applyTheme(dark);
      onFlip(dark);
    },
  });
  return () => fx.destroy();
}
