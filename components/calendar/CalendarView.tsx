'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  format,
  addMonths,
  subMonths,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  isToday,
  parseISO,
} from 'date-fns';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, CheckCircle, Sparkles } from 'lucide-react';
import { Card, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { usePlannerStore } from '@/store/usePlannerStore';
import { formatDateToKey } from '@/lib/utils';

export function CalendarView() {
  const { allPlanners, setSelectedDate, setActiveTab, selectedDateStr } = usePlannerStore();
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart, { weekStartsOn: 0 }); // Sunday start
  const endDate = endOfWeek(monthEnd, { weekStartsOn: 0 });

  const days = eachDayOfInterval({ start: startDate, end: endDate });

  const handleSelectDay = (day: Date) => {
    const key = formatDateToKey(day);
    setSelectedDate(key);
    setActiveTab('planner');
  };

  return (
    <Card className="max-w-4xl mx-auto bg-white/95 p-6 shadow-warm-md">
      <CardHeader className="mb-6">
        <CardTitle className="text-2xl text-terracotta-700">
          <CalendarIcon className="w-6 h-6 text-terracotta-500" />
          Interactive Calendar
        </CardTitle>

        <div className="flex items-center gap-3">
          <Button
            onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
            size="sm"
            variant="outline"
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>

          <span className="text-lg font-serif font-bold text-warm-heading min-w-[140px] text-center">
            {format(currentMonth, 'MMMM yyyy')}
          </span>

          <Button
            onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
            size="sm"
            variant="outline"
          >
            <ChevronRight className="w-4 h-4" />
          </Button>

          <Button
            onClick={() => setCurrentMonth(new Date())}
            size="sm"
            variant="secondary"
          >
            This Month
          </Button>
        </div>
      </CardHeader>

      {/* Days of week header */}
      <div className="grid grid-cols-7 gap-2 text-center mb-3">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
          <div key={day} className="text-xs font-bold uppercase tracking-wider text-warm-gray py-2">
            {day}
          </div>
        ))}
      </div>

      {/* Grid of Days */}
      <div className="grid grid-cols-7 gap-2">
        {days.map((day) => {
          const dateKey = formatDateToKey(day);
          const plannerData = allPlanners[dateKey];
          const isSelected = selectedDateStr === dateKey;
          const isCurrentMonth = isSameMonth(day, currentMonth);
          const isDayToday = isToday(day);

          const taskCount = plannerData?.tasks?.length || 0;
          const completedTasks = plannerData?.tasks?.filter((t) => t.completed).length || 0;
          const hasMood = !!plannerData?.mood;

          return (
            <motion.button
              key={dateKey}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handleSelectDay(day)}
              className={`min-h-[90px] p-2.5 rounded-2xl border flex flex-col justify-between text-left transition-all relative ${
                isSelected
                  ? 'bg-terracotta-50 border-terracotta-500 ring-2 ring-terracotta-500/30 shadow-warm-sm'
                  : isDayToday
                  ? 'bg-amber-50/60 border-amber-300'
                  : isCurrentMonth
                  ? 'bg-cream-50/40 border-warm-border hover:bg-white hover:border-warm-borderHover'
                  : 'bg-cream-100/30 border-transparent text-warm-lightGray opacity-50'
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`text-sm font-bold rounded-lg px-2 py-0.5 ${
                    isDayToday
                      ? 'bg-terracotta-500 text-white'
                      : isSelected
                      ? 'text-terracotta-700 font-extrabold'
                      : 'text-warm-charcoal'
                  }`}
                >
                  {format(day, 'd')}
                </span>

                {isDayToday && (
                  <span className="text-[10px] uppercase font-bold text-terracotta-600 bg-terracotta-100 px-1.5 py-0.5 rounded-md">
                    Today
                  </span>
                )}
              </div>

              {/* Day Indicators */}
              <div className="mt-2 space-y-1">
                {taskCount > 0 && (
                  <div className="flex items-center gap-1 text-[10px] font-medium text-warm-gray bg-white/80 px-1.5 py-0.5 rounded-md border border-warm-border/60">
                    <CheckCircle className={`w-3 h-3 ${completedTasks === taskCount ? 'text-emerald-600' : 'text-amber-500'}`} />
                    <span>{completedTasks}/{taskCount} tasks</span>
                  </div>
                )}
                {hasMood && (
                  <span className="text-xs inline-block" title={`Mood recorded`}>
                    {plannerData.mood === 'excellent' && '😁'}
                    {plannerData.mood === 'happy' && '😊'}
                    {plannerData.mood === 'calm' && '😌'}
                    {plannerData.mood === 'neutral' && '😐'}
                    {plannerData.mood === 'sad' && '😔'}
                    {plannerData.mood === 'stressed' && '😫'}
                  </span>
                )}
              </div>
            </motion.button>
          );
        })}
      </div>
    </Card>
  );
}
