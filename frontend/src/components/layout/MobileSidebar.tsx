import React, { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { X, LayoutDashboard, Target, Users, LogOut } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { ROLES } from '../../constants/roles';

interface MobileSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileSidebar: React.FC<MobileSidebarProps> = ({ isOpen, onClose }) => {
  const { user, logout } = useAuth();

  // Prevent background scrolling when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const links = [
    {
      to: '/dashboard',
      label: 'Dashboard',
      icon: <LayoutDashboard size={18} />,
      roles: [ROLES.ADMIN, ROLES.SALES],
    },
    {
      to: '/leads',
      label: 'Leads Directory',
      icon: <Target size={18} />,
      roles: [ROLES.ADMIN, ROLES.SALES],
    },
    {
      to: '/users',
      label: 'Users Directory',
      icon: <Users size={18} />,
      roles: [ROLES.ADMIN],
    },
  ];

  return (
    <div className="fixed inset-0 z-50 md:hidden flex">
      {/* Semi-transparent dark overlay */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-stone-950/60 backdrop-blur-[1px] transition-opacity duration-200"
      />

      {/* Drawer Panel */}
      <aside className="relative w-64 bg-white dark:bg-stone-900 border-r border-stone-200 dark:border-stone-850 h-full flex flex-col justify-between p-5 z-10 animate-in slide-in-from-left duration-250">
        
        {/* Upper Logo and Close button */}
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 p-1.5 rounded flex items-center justify-center font-bold text-xs">
                GF
              </div>
              <span className="font-semibold text-xs text-stone-900 dark:text-stone-100 tracking-tight">
                GigFlow Mobile
              </span>
            </div>
            <button
              onClick={onClose}
              className="text-stone-400 hover:text-stone-600 dark:hover:text-stone-200 p-1 rounded-md hover:bg-stone-50 dark:hover:bg-stone-800 transition-colors"
            >
              <X size={16} />
            </button>
          </div>

          {/* Nav links */}
          <nav className="flex flex-col gap-1.5">
            {links.map((link) => {
              if (user && !link.roles.includes(user.role)) return null;

              return (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2 text-xs font-semibold rounded-md transition-all ${
                      isActive
                        ? 'bg-stone-100 text-stone-900 dark:bg-stone-800 dark:text-stone-100'
                        : 'text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-250 hover:bg-stone-50 dark:hover:bg-stone-900/50'
                    }`
                  }
                >
                  {link.icon}
                  {link.label}
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Footer User Info and Logout trigger */}
        <div className="flex flex-col gap-4 border-t border-stone-150 dark:border-stone-850 pt-4">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-full bg-stone-100 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 flex items-center justify-center font-bold text-stone-700 dark:text-stone-250 text-sm">
              {user?.name.charAt(0).toUpperCase()}
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-xs font-semibold text-stone-850 dark:text-stone-100 truncate">
                {user?.name}
              </span>
              <span className="text-[9px] text-stone-400 dark:text-stone-500 font-medium uppercase tracking-wider">
                {user?.role === ROLES.ADMIN ? 'Administrator' : 'Sales Team'}
              </span>
            </div>
          </div>

          <button
            onClick={() => {
              onClose();
              logout();
            }}
            className="flex items-center gap-3 w-full px-3 py-2 text-xs font-semibold text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-md transition-colors"
          >
            <LogOut size={16} />
            Sign Out
          </button>
        </div>
      </aside>
    </div>
  );
};

export default MobileSidebar;
