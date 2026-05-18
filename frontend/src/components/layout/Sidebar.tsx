import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Target, Users, LogOut, Shield } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { ROLES } from '../../constants/roles';

export const Sidebar: React.FC = () => {
  const { user, logout } = useAuth();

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
      roles: [ROLES.ADMIN], // Hides from Sales
    },
  ];

  return (
    <aside className="w-60 bg-white dark:bg-stone-900 border-r border-stone-200 dark:border-stone-850 h-screen flex flex-col justify-between hidden md:flex shrink-0">
      {/* Upper Logo area */}
      <div className="flex flex-col">
        <div className="h-16 px-6 border-b border-stone-150 dark:border-stone-850 flex items-center gap-2.5">
          <div className="bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 p-1.5 rounded flex items-center justify-center font-bold text-sm tracking-wide">
            GF
          </div>
          <span className="font-semibold text-sm text-stone-900 dark:text-stone-100 tracking-tight">
            GigFlow
          </span>
        </div>

        {/* Navigation Menu */}
        <nav className="p-4 flex flex-col gap-1">
          {links.map((link) => {
            // Apply role verification
            if (user && !link.roles.includes(user.role)) return null;

            return (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2 text-xs font-semibold rounded-md transition-colors ${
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

      {/* User Bio and Actions Footer */}
      <div className="border-t border-stone-150 dark:border-stone-850 p-4 flex flex-col gap-3">
        {/* Bio Card */}
        <div className="flex items-center gap-3 px-1">
          <div className="h-9 w-9 rounded-full bg-stone-100 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 flex items-center justify-center font-bold text-stone-700 dark:text-stone-200 text-sm">
            {user?.name.charAt(0).toUpperCase()}
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-xs font-semibold text-stone-850 dark:text-stone-100 truncate">
              {user?.name}
            </span>
            <span className="text-[10px] text-stone-400 dark:text-stone-500 font-medium uppercase tracking-wider flex items-center gap-1">
              {user?.role === ROLES.ADMIN ? (
                <>
                  <Shield size={10} className="text-red-500" />
                  Admin
                </>
              ) : (
                'Sales Team'
              )}
            </span>
          </div>
        </div>

        {/* Logout Button */}
        <button
          onClick={logout}
          className="flex items-center gap-3 w-full px-3 py-2 text-xs font-semibold text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-md transition-colors"
        >
          <LogOut size={16} />
          Sign Out
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
