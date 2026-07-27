'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Header } from '@/components/layout/Header';
import { Sidebar } from '@/components/layout/Sidebar';
import { TopPriorities } from '@/components/planner/TopPriorities';
import { TaskList } from '@/components/planner/TaskList';
import { NotesSection } from '@/components/planner/NotesSection';
import { AppointmentsSection } from '@/components/planner/AppointmentsSection';
import { WaterTracker } from '@/components/planner/WaterTracker';
import { MoodTracker } from '@/components/planner/MoodTracker';
import { ProductivitySummary } from '@/components/planner/ProductivitySummary';
import { CalendarView } from '@/components/calendar/CalendarView';
import { HistoryView } from '@/components/history/HistoryView';
import { TemplatesView } from '@/components/templates/TemplatesView';
import { SettingsView } from '@/components/settings/SettingsView';
import { usePlannerStore } from '@/store/usePlannerStore';
import { useSettingsStore } from '@/store/useSettingsStore';
import { useTemplateStore } from '@/store/useTemplateStore';
import { cn } from '@/lib/utils';
import { Menu, X } from 'lucide-react';

export default function Home() {
  const { initStore, activeTab, isLoading: isPlannerLoading } = usePlannerStore();
  const { loadSettings, settings, isLoading: isSettingsLoading } = useSettingsStore();
  const { loadTemplates } = useTemplateStore();

  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  useEffect(() => {
    initStore();
    loadSettings();
    loadTemplates();
  }, [initStore, loadSettings, loadTemplates]);

  const fontClass =
    settings.fontFamily === 'serif'
      ? 'font-serif'
      : settings.fontFamily === 'mono'
        ? 'font-mono'
        : 'font-sans';

  const themeBgClass =
    settings.theme === 'soft-cream'
      ? 'bg-[#FCFAF7]'
      : settings.theme === 'terracotta'
        ? 'bg-[#FFF9F6]'
        : settings.theme === 'sage'
          ? 'bg-[#F6F8F6]'
          : settings.theme === 'dark-charcoal'
            ? 'bg-[#1E1917] text-white'
            : 'bg-[#FAF7F2]';

  if (isPlannerLoading || isSettingsLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-[#FAF7F2]">
        <div className="w-12 h-12 border-4 border-terracotta-200 border-t-terracotta-500 rounded-full animate-spin mb-4" />
        <p className="text-sm font-serif font-semibold text-warm-charcoal animate-pulse">
          Loading your Daily Planner...
        </p>
      </div>
    );
  }

  return (
    <div className={cn('min-h-screen flex flex-col', fontClass, themeBgClass)}>
      {/* Top Header */}
      <Header />

      {/* Main Container */}
      <div className="flex-1 flex overflow-hidden relative">

        {/* Desktop Sidebar */}
        <div className="hidden md:block">
          <Sidebar
            isCollapsed={isSidebarCollapsed}
            onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
          />
        </div>

        {/* Mobile Sidebar Overlay Drawer */}
        <AnimatePresence>
          {isMobileSidebarOpen && (
            <div className="fixed inset-0 z-50 md:hidden flex">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsMobileSidebarOpen(false)}
                className="fixed inset-0 bg-warm-charcoal/40 backdrop-blur-sm"
              />
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 250 }}
                className="relative z-10 w-72 h-full bg-white shadow-warm-lg"
              >
                <div className="p-2 text-right">
                  <button
                    onClick={() => setIsMobileSidebarOpen(false)}
                    className="p-2 text-warm-gray hover:text-warm-charcoal rounded-xl"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <Sidebar
                  isCollapsed={false}
                  onToggleCollapse={() => setIsMobileSidebarOpen(false)}
                />
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Main Content View Container */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8 space-y-6 max-w-7xl mx-auto w-full">

          {/* Mobile Menu Trigger */}
          <div className="md:hidden flex items-center justify-between bg-white/80 p-3 rounded-2xl border border-warm-border mb-2 shadow-warm-sm">
            <button
              onClick={() => setIsMobileSidebarOpen(true)}
              className="flex items-center gap-2 text-xs font-semibold text-warm-charcoal"
            >
              <Menu className="w-5 h-5 text-terracotta-500" />
              Menu Navigation
            </button>
            <span className="text-xs font-serif font-bold text-terracotta-600 capitalize">
              {activeTab === 'planner' ? "Today's Planner" : activeTab}
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={settings.animationsEnabled ? { opacity: 0, y: 15 } : false}
              animate={{ opacity: 1, y: 0 }}
              exit={settings.animationsEnabled ? { opacity: 0, y: -15 } : undefined}
              transition={{ duration: 0.25 }}
            >
              {activeTab === 'planner' && (
                <div className="space-y-6">
                  {/* 1. Top Priorities Section */}
                  <TopPriorities />

                  {/* 2. Main Two-Column Section: Tasks & Schedule/Notes */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

                    {/* Left Column: Tasks List */}
                    <div className="lg:col-span-7">
                      <TaskList />
                    </div>

                    {/* Right Column: Appointments */}
                    <div className="lg:col-span-5">
                      <AppointmentsSection />
                    </div>
                  </div>

                  {/* 3. Water & Mood Trackers Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <WaterTracker />
                    <MoodTracker />
                  </div>

                  {/* 4. Productivity Summary & Focus Index */}
                  <ProductivitySummary />
                </div>
              )}

              {activeTab === 'calendar' && <CalendarView />}
              {activeTab === 'history' && <HistoryView />}
              {activeTab === 'templates' && <TemplatesView />}
              {activeTab === 'settings' && <SettingsView />}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
