import React from 'react';
import { Menu } from 'lucide-react';
import { ThemeToggle } from '../ui/ThemeToggle';
import { useAuth } from '../../hooks/useAuth';

interface TopbarProps {
  onOpenMobileMenu: () => void;
}

export const Topbar: React.FC<TopbarProps> = ({ onOpenMobileMenu }) => {
  const { user } = useAuth();

  return (
    <header className="h-16 bg-white dark:bg-stone-900 border-b border-stone-200 dark:border-stone-850 px-6 flex items-center justify-between w-full shrink-0">
      {/* Mobile Drawer Trigger Menu */}
      <button
        onClick={onOpenMobileMenu}
        aria-label="Open Mobile Menu"
        className="md:hidden p-2 rounded-md border border-stone-200 dark:border-stone-800 text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100 hover:bg-stone-50 dark:hover:bg-stone-850 transition-colors"
      >
        <Menu size={16} />
      </button>

      {/* Page Area Title (Left side) */}
      <div className="hidden md:flex flex-col">
        <span className="text-[10px] text-stone-400 dark:text-stone-500 font-semibold tracking-widest uppercase">
          Workspace
        </span>
        <span className="text-xs font-semibold text-stone-700 dark:text-stone-300">
          Smart Leads Hub
        </span>
      </div>

      {/* Right controls (Theme switches and small profiles) */}
      <div className="flex items-center gap-3">
        <ThemeToggle />
        
        {/* Mobile profile quick avatar */}
        <div className="h-8 w-8 rounded-full bg-stone-100 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 flex md:hidden items-center justify-center font-bold text-stone-700 dark:text-stone-250 text-xs">
          {user?.name.charAt(0).toUpperCase()}
        </div>
      </div>
    </header>
  );
};

export default Topbar;
