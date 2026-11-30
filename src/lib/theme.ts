import { useEffect } from 'react';

export function applyTheme(theme: 'dark' | 'light') {
  const root = document.documentElement;
  if (theme === 'dark') {
    root.classList.add('dark');
    root.style.colorScheme = 'dark';
  } else {
    root.classList.remove('dark');
    root.style.colorScheme = 'light';
  }
}

export function useThemeEffect(theme: 'dark' | 'light') {
  useEffect(() => {
    applyTheme(theme);
  }, [theme]);
}
