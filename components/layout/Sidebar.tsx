'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  Calendar,
  History,
  LayoutTemplate,
  Settings,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Sparkles,
  Zap,
} from 'lucide-react';
import { usePlannerStore } from '@/store/usePlannerStore';
import { ActiveTab } from '@/types/planner';
import { cn } from '@/lib/utils';

interface SidebarProps {
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

export function Sidebar({ isCollapsed, onToggleCollapse }: SidebarProps) {
  const { activeTab, setActiveTab, activePlanner } = usePlannerStore();

  const NAV_ITEMS: { id: ActiveTab; label: string; icon: React.ReactNode }[] = [
    { id: 'planner', label: "Today's Planner", icon: <LayoutDashboard className="w-5 h-5" /> },
    { id: 'calendar', label: 'Calendar', icon: <Calendar className="w-5 h-5" /> },
    { id: 'history', label: 'History', icon: <History className="w-5 h-5" /> },
    { id: 'templates', label: 'Templates', icon: <LayoutTemplate className="w-5 h-5" /> },
    { id: 'settings', label: 'Settings', icon: <Settings className="w-5 h-5" /> },
  ];

  return (
    <aside
      className={cn(
        'relative h-full bg-white/80 backdrop-blur-md border-r border-warm-border flex flex-col justify-between p-4 transition-all duration-300 z-30 shrink-0 shadow-warm-sm',
        isCollapsed ? 'w-20' : 'w-64'
      )}
    >
      <div>
        {/* Logo / Brand Header */}
        <div className="flex items-center justify-between pb-6 mb-4 border-b border-warm-border/60">
          {!isCollapsed ? (
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-terracotta-500 to-terracotta-600 text-white rounded-2xl shadow-warm-md">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-serif font-bold text-warm-heading">Notion Planner</h2>
                <p className="text-[10px] font-semibold text-warm-gray tracking-wider uppercase">
                  Daily Workspace
                </p>
              </div>
            </div>
          ) : (
            <div className="p-2 bg-gradient-to-br from-terracotta-500 to-terracotta-600 text-white rounded-2xl shadow-warm-md mx-auto">
              <BookOpen className="w-5 h-5" />
            </div>
          )}

          <button
            onClick={onToggleCollapse}
            className="hidden lg:flex p-1.5 text-warm-gray hover:text-warm-charcoal hover:bg-cream-100 rounded-xl transition-colors"
            title={isCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
          >
            {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        {/* Nav Items */}
        <nav className="space-y-1.5">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={cn(
                  'w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-sm font-medium transition-all duration-200 cursor-pointer',
                  isActive
                    ? 'bg-terracotta-500 text-white shadow-warm-sm font-semibold'
                    : 'text-warm-gray hover:text-warm-charcoal hover:bg-cream-100/80'
                )}
                title={isCollapsed ? item.label : undefined}
              >
                <span className={cn('shrink-0', isActive ? 'text-white' : 'text-warm-gray')}>
                  {item.icon}
                </span>

                {!isCollapsed && <span className="truncate">{item.label}</span>}

                {!isCollapsed && isActive && (
                  <motion.div
                    layoutId="sidebarActiveIndicator"
                    className="w-1.5 h-1.5 rounded-full bg-white ml-auto"
                  />
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Mini Widget (Focus Score) */}
      {!isCollapsed && (
        <div className="p-4 bg-gradient-to-br from-amber-50 to-cream-100 rounded-3xl border border-warm-border/80 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-amber-900 flex items-center gap-1">
              <Zap className="w-3.5 h-3.5 text-amber-600 fill-amber-600" />
              Focus Index
            </span>
            <span className="text-xs font-mono font-bold text-terracotta-600">
              {activePlanner.focusScore || 0}%
            </span>
          </div>

          <div className="w-full h-2 bg-cream-200 rounded-full overflow-hidden border border-warm-border/40">
            <div
              className="h-full bg-terracotta-500 rounded-full transition-all duration-500"
              style={{ width: `${activePlanner.focusScore || 0}%` }}
            />
          </div>

          <p className="text-[10px] text-warm-gray leading-tight">
            Autosaved in browser storage. Ready for cloud sync.
          </p>
        </div>
      )}
    </aside>
  );
}
