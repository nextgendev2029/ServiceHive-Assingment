import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useThemeStore } from '../../store/theme.store';

export const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useThemeStore();

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle Theme"
      className="p-2 rounded-md border border-stone-200 dark:border-stone-800 text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100 hover:bg-stone-50 dark:hover:bg-stone-850 active:scale-95 transition-all outline-none"
    >
      {theme === 'light' ? (
        <Moon size={16} className="transition-all animate-in fade-in spin-in-12 duration-200" />
      ) : (
        <Sun size={16} className="transition-all animate-in fade-in spin-in-12 duration-200" />
      )}
    </button>
  );
};

export default ThemeToggle;
