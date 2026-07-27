'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Activity, CheckCircle2, Droplet, Smile, Award, Zap } from 'lucide-react';
import { Card, CardHeader, CardTitle } from '@/components/ui/Card';
import { usePlannerStore } from '@/store/usePlannerStore';
import { MOOD_OPTIONS, calculateFocusScore } from '@/lib/utils';

export function ProductivitySummary() {
  const { activePlanner } = usePlannerStore();

  const tasks = activePlanner.tasks || [];
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.completed).length;
  const completionPercentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const waterCount = activePlanner.waterCount || 0;
  const waterGoal = activePlanner.waterGoal || 8;
  const moodOption = MOOD_OPTIONS.find((m) => m.type === activePlanner.mood);

  const focusScore = calculateFocusScore(activePlanner);

  let focusScoreBadge = { label: 'Getting Started', color: 'text-amber-700 bg-amber-50 border-amber-200' };
  if (focusScore >= 80) {
    focusScoreBadge = { label: 'Peak Focus! 🚀', color: 'text-emerald-800 bg-emerald-100 border-emerald-300' };
  } else if (focusScore >= 50) {
    focusScoreBadge = { label: 'Steady Progress 👍', color: 'text-sky-800 bg-sky-100 border-sky-300' };
  }

  return (
    <Card className="flex flex-col h-full bg-gradient-to-br from-white via-cream-50 to-amber-50/20 border-warm-border">
      <CardHeader>
        <CardTitle className="text-terracotta-700">
          <Activity className="w-5 h-5 text-terracotta-500" />
          Productivity Summary
        </CardTitle>

        <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${focusScoreBadge.color}`}>
          {focusScoreBadge.label}
        </span>
      </CardHeader>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-1">
        {/* Metric 1: Tasks Completion */}
        <div className="p-3 bg-white border border-warm-border rounded-2xl shadow-warm-sm flex flex-col justify-between">
          <div className="flex items-center justify-between text-warm-gray mb-1">
            <span className="text-xs font-semibold uppercase tracking-wider">Tasks</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          </div>
          <div>
            <div className="text-xl font-bold font-mono text-warm-charcoal">
              {completedTasks} / {totalTasks}
            </div>
            <div className="text-[11px] text-warm-gray font-medium mt-0.5">
              {completionPercentage}% completed
            </div>
          </div>
        </div>

        {/* Metric 2: Water Intake */}
        <div className="p-3 bg-white border border-warm-border rounded-2xl shadow-warm-sm flex flex-col justify-between">
          <div className="flex items-center justify-between text-warm-gray mb-1">
            <span className="text-xs font-semibold uppercase tracking-wider">Water</span>
            <Droplet className="w-4 h-4 text-sky-500" />
          </div>
          <div>
            <div className="text-xl font-bold font-mono text-warm-charcoal">
              {waterCount} / {waterGoal}
            </div>
            <div className="text-[11px] text-warm-gray font-medium mt-0.5">
              {Math.min(Math.round((waterCount / waterGoal) * 100), 100)}% daily goal
            </div>
          </div>
        </div>

        {/* Metric 3: Current Mood */}
        <div className="p-3 bg-white border border-warm-border rounded-2xl shadow-warm-sm flex flex-col justify-between">
          <div className="flex items-center justify-between text-warm-gray mb-1">
            <span className="text-xs font-semibold uppercase tracking-wider">Mood</span>
            <Smile className="w-4 h-4 text-amber-500" />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-2xl">{moodOption?.emoji || '😶'}</span>
            <div className="text-xs font-bold text-warm-charcoal truncate">
              {moodOption?.label || 'Not set'}
            </div>
          </div>
        </div>

        {/* Metric 4: Focus Score */}
        <div className="p-3 bg-gradient-to-br from-terracotta-500 to-terracotta-600 text-white rounded-2xl shadow-warm-md flex flex-col justify-between">
          <div className="flex items-center justify-between text-terracotta-100 mb-1">
            <span className="text-xs font-semibold uppercase tracking-wider">Focus Score</span>
            <Zap className="w-4 h-4 text-amber-200 fill-amber-200" />
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-bold font-mono">{focusScore}</span>
            <span className="text-xs text-terracotta-200">/ 100</span>
          </div>
        </div>
      </div>
    </Card>
  );
}
