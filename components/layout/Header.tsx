'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Calendar as CalendarIcon, CheckCircle2, RefreshCw, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLiveClock } from '@/hooks/useLiveClock';
import { usePlannerStore } from '@/store/usePlannerStore';
import { useSettingsStore } from '@/store/useSettingsStore';
import { formatDateToKey } from '@/lib/utils';
import { format, addDays, subDays, parseISO } from 'date-fns';

export function Header() {
  const { settings } = useSettingsStore();
  const { timeStr, dateStr, dayOfWeek, greeting } = useLiveClock(settings.timeFormat === '24h');
  const { isSaving, selectedDateStr, setSelectedDate, activePlanner } = usePlannerStore();

  const isToday = selectedDateStr === formatDateToKey(new Date());

  const handlePrevDay = () => {
    const current = parseISO(selectedDateStr);
    const prev = subDays(current, 1);
    setSelectedDate(formatDateToKey(prev));
  };

  const handleNextDay = () => {
    const current = parseISO(selectedDateStr);
    const next = addDays(current, 1);
    setSelectedDate(formatDateToKey(next));
  };

  const handleTodayClick = () => {
    setSelectedDate(formatDateToKey(new Date()));
  };

  return (
    <header className="relative w-full bg-white/70 backdrop-blur-md border-b border-warm-border/80 px-4 sm:px-8 py-5 transition-all">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        
        {/* Left Side: Title & Greeting */}
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-widest text-terracotta-600 bg-terracotta-50 px-2.5 py-0.5 rounded-full border border-terracotta-200">
              {greeting}
            </span>
            {isSaving ? (
              <span className="inline-flex items-center gap-1 text-xs text-warm-gray animate-pulse">
                <RefreshCw className="w-3 h-3 animate-spin text-terracotta-500" />
                Autosaving...
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-xs text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                Autosaved
              </span>
            )}
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-warm-heading flex items-center gap-3">
            Daily Planner
            <Sparkles className="w-5 h-5 text-amber-500 hidden sm:inline-block" />
          </h1>
        </div>

        {/* Center: Date Navigation */}
        <div className="flex items-center gap-2 bg-cream-100 p-1.5 rounded-2xl border border-warm-border shadow-warm-sm">
          <button
            onClick={handlePrevDay}
            className="p-1.5 hover:bg-white text-warm-gray hover:text-warm-charcoal rounded-xl transition-colors"
            title="Previous Day"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          
          <div className="px-3 py-1 flex items-center gap-2 font-medium text-xs sm:text-sm text-warm-charcoal">
            <CalendarIcon className="w-4 h-4 text-terracotta-500" />
            <span>{dayOfWeek}, {format(parseISO(selectedDateStr), 'MMM d, yyyy')}</span>
          </div>

          <button
            onClick={handleNextDay}
            className="p-1.5 hover:bg-white text-warm-gray hover:text-warm-charcoal rounded-xl transition-colors"
            title="Next Day"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          {!isToday && (
            <button
              onClick={handleTodayClick}
              className="px-2.5 py-1 text-xs font-semibold text-terracotta-600 hover:bg-white rounded-lg transition-colors border border-terracotta-200 ml-1"
            >
              Today
            </button>
          )}
        </div>

        {/* Right Side: Live Clock */}
        <div className="flex items-center gap-3 self-end md:self-auto bg-warm-card px-4 py-2 rounded-2xl border border-warm-border shadow-warm-sm">
          <Clock className="w-4 h-4 text-amberWarm-500 animate-pulse" />
          <div className="text-right">
            <div className="text-sm font-mono font-semibold text-warm-charcoal tracking-tight">
              {timeStr}
            </div>
            <div className="text-[10px] uppercase font-semibold tracking-wider text-warm-lightGray">
              Live Time
            </div>
          </div>
        </div>

      </div>
    </header>
  );
}
