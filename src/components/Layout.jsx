import React from 'react';
import Sidebar from './Sidebar';
import Bottomtray from './Bottomtray';

export default function Layout({ children }) {
  return (
    <div className="flex h-[calc(100vh-61px)] bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 relative overflow-hidden">
      {/* Sidebar for PC screens only */}
      <div className="hidden lg:flex h-full shrink-0">
        <Sidebar />
      </div>

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 h-full overflow-y-auto pb-16 lg:pb-0">
        {children}
      </main>

      {/* Bottom tray navigation for mobile screens only */}
      <Bottomtray />
    </div>
  );
}
