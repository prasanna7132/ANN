import React from 'react';
import { cn } from '@/lib/utils';
import { LayoutDashboard, Beaker, BarChart3, Network, Microscope } from 'lucide-react';
import { ViewType } from '@/types';

interface SidebarProps {
  currentView: ViewType;
  onViewChange: (view: ViewType) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, onViewChange }) => {
  const navItems = [
    { id: 'DASHBOARD' as ViewType, label: 'Student Dashboard', icon: LayoutDashboard },
    { id: 'LAB' as ViewType, label: 'Experiment Lab', icon: Beaker },
    { id: 'ANALYTICS' as ViewType, label: 'Faculty Analytics', icon: BarChart3 },
    { id: 'MAPPING' as ViewType, label: 'LO/PO Mapping', icon: Network },
  ];

  return (
    <aside className="bg-surface-container text-primary-brand border-r border-outline-variant h-screen w-64 fixed left-0 top-0 flex flex-col pt-20 space-y-2 z-40">
      <div className="px-6 mb-6">
        <span className="text-[12px] font-bold tracking-[0.05em] text-secondary uppercase font-sans">VIRTUAL LAB</span>
      </div>
      <nav className="flex flex-col space-y-1 w-full px-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id)}
            className={cn(
              "flex items-center gap-4 px-4 py-3 rounded-full transition-all duration-200 group text-left cursor-pointer",
              currentView === item.id
                ? "bg-primary-brand text-on-primary font-semibold shadow-sm"
                : "text-secondary hover:text-primary-brand hover:bg-surface-container-high"
            )}
          >
            <item.icon size={20} className={cn(currentView === item.id ? "opacity-100" : "opacity-70 group-hover:opacity-100")} />
            <span className="text-[14px] font-sans">{item.label}</span>
          </button>
        ))}
      </nav>
      <div className="mt-auto p-4">
        <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-3 flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-on-tertiary-container animate-pulse" />
          <span className="text-[12px] font-bold tracking-wider text-secondary uppercase font-sans">System Online</span>
        </div>
      </div>
    </aside>
  );
};
