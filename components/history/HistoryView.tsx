'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { History as HistoryIcon, Search, Calendar, CheckCircle2, Droplet, ArrowRight, Trash2 } from 'lucide-react';
import { Card, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { usePlannerStore } from '@/store/usePlannerStore';
import { MOOD_OPTIONS } from '@/lib/utils';
import { format, parseISO } from 'date-fns';

export function HistoryView() {
  const { allPlanners, setSelectedDate, setActiveTab } = usePlannerStore();
  const [searchTerm, setSearchTerm] = useState('');

  const plannerList = Object.values(allPlanners).sort(
    (a, b) => new Date(b.dateStr).getTime() - new Date(a.dateStr).getTime()
  );

  const filteredPlanners = plannerList.filter((p) => {
    const formattedDate = format(parseISO(p.dateStr), 'MMMM d yyyy EEEE').toLowerCase();
    const matchesSearch =
      formattedDate.includes(searchTerm.toLowerCase()) ||
      p.dateStr.includes(searchTerm) ||
      p.notes?.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  const handleOpenDate = (dateStr: string) => {
    setSelectedDate(dateStr);
    setActiveTab('planner');
  };

  return (
    <Card className="max-w-4xl mx-auto bg-white/95 p-6 shadow-warm-md">
      <CardHeader className="mb-6">
        <CardTitle className="text-2xl text-terracotta-700">
          <HistoryIcon className="w-6 h-6 text-terracotta-500" />
          Planner History & Past Days
        </CardTitle>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-warm-lightGray absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search date, notes, or day..."
            className="w-full pl-9 pr-3 py-1.5 text-xs bg-cream-50 border border-warm-border rounded-xl focus:outline-none focus:bg-white focus:border-terracotta-500 text-warm-charcoal"
          />
        </div>
      </CardHeader>

      <div className="space-y-4">
        {filteredPlanners.length > 0 ? (
          filteredPlanners.map((planner) => {
            const dateObj = parseISO(planner.dateStr);
            const totalTasks = planner.tasks?.length || 0;
            const completedTasks = planner.tasks?.filter((t) => t.completed).length || 0;
            const moodOpt = MOOD_OPTIONS.find((m) => m.type === planner.mood);

            return (
              <motion.div
                key={planner.dateStr}
                whileHover={{ y: -2 }}
                className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 bg-cream-50/70 border border-warm-border rounded-2xl gap-4 hover:bg-white hover:border-warm-borderHover shadow-warm-sm transition-all"
              >
                {/* Date & Mood */}
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-terracotta-50 rounded-2xl border border-terracotta-200 text-center min-w-[75px]">
                    <div className="text-xs font-bold text-terracotta-600 uppercase">
                      {format(dateObj, 'MMM')}
                    </div>
                    <div className="text-xl font-bold font-serif text-warm-heading">
                      {format(dateObj, 'dd')}
                    </div>
                    <div className="text-[10px] text-warm-gray">
                      {format(dateObj, 'EEE')}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-base font-semibold text-warm-charcoal flex items-center gap-2">
                      {format(dateObj, 'EEEE, MMMM d, yyyy')}
                      {moodOpt && <span title={moodOpt.label}>{moodOpt.emoji}</span>}
                    </h3>
                    <div className="flex items-center gap-3 mt-1 text-xs text-warm-gray flex-wrap">
                      <span className="flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        {completedTasks}/{totalTasks} Tasks
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Droplet className="w-3.5 h-3.5 text-sky-500" />
                        {planner.waterCount || 0}/{planner.waterGoal || 8} Glasses
                      </span>
                      <span>•</span>
                      <span className="font-semibold text-terracotta-600">
                        Focus Score: {planner.focusScore || 0}%
                      </span>
                    </div>
                  </div>
                </div>

                {/* Open Button */}
                <Button
                  onClick={() => handleOpenDate(planner.dateStr)}
                  size="sm"
                  variant="outline"
                  className="self-end sm:self-auto gap-1"
                >
                  View Planner
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </motion.div>
            );
          })
        ) : (
          <div className="text-center py-12 text-warm-gray border border-dashed border-warm-border rounded-2xl bg-cream-50/50">
            <HistoryIcon className="w-10 h-10 text-warm-lightGray mx-auto mb-2" />
            <p className="text-sm font-medium">No history entries found matching your search.</p>
          </div>
        )}
      </div>
    </Card>
  );
}
