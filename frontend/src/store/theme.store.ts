import { create } from 'zustand';

interface ThemeState {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  initializeTheme: () => void;
}

const THEME_KEY = 'gigflow_theme';

export const useThemeStore = create<ThemeState>((set, get) => ({
  theme: 'light',

  toggleTheme: () => {
    const nextTheme = get().theme === 'light' ? 'dark' : 'light';
    localStorage.setItem(THEME_KEY, nextTheme);
    
    // Sync classlist on HTML tag
    if (nextTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    set({ theme: nextTheme });
  },

  initializeTheme: () => {
    const storedTheme = localStorage.getItem(THEME_KEY) as 'light' | 'dark' | null;
    let activeTheme: 'light' | 'dark' = 'light';

    if (storedTheme) {
      activeTheme = storedTheme;
    } else {
      // Fallback to media check
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      activeTheme = prefersDark ? 'dark' : 'light';
    }

    if (activeTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    set({ theme: activeTheme });
  },
}));
