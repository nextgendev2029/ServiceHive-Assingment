import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import MobileSidebar from './MobileSidebar';
import { ToastContainer } from '../ui/Toast';

export const AppLayout: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#FBFBFA] dark:bg-[#0C0C0C] transition-colors duration-200">
      {/* 1. Left Sidebar Navigation (Desktop only) */}
      <Sidebar />

      {/* 2. Responsive Mobile Drawer */}
      <MobileSidebar
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />

      {/* 3. Right Viewport Frame */}
      <div className="flex flex-col flex-1 h-full min-w-0 overflow-hidden">
        {/* Topbar navigation info */}
        <Topbar onOpenMobileMenu={() => setIsMobileMenuOpen(true)} />

        {/* Dynamic page outlet viewport */}
        <main className="flex-1 overflow-y-auto px-6 py-6 bg-stone-50/50 dark:bg-stone-900/10">
          <div className="max-w-6xl mx-auto w-full">
            <Outlet />
          </div>
        </main>
      </div>

      {/* 4. Global Toast alerts overlay */}
      <ToastContainer />
    </div>
  );
};

export default AppLayout;
