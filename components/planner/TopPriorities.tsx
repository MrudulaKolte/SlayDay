'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Target, Check, Sparkles } from 'lucide-react';
import { Card, CardHeader, CardTitle } from '@/components/ui/Card';
import { usePlannerStore } from '@/store/usePlannerStore';
import { cn } from '@/lib/utils';

export function TopPriorities() {
  const { activePlanner, updatePriority, togglePriority } = usePlannerStore();
  const priorities = activePlanner.topPriorities || [];

  return (
    <Card className="relative overflow-hidden bg-gradient-to-br from-white via-cream-50 to-warm-muted/40">
      <CardHeader>
        <CardTitle className="text-terracotta-700">
          <Target className="w-5 h-5 text-terracotta-500" />
          Top Priorities
        </CardTitle>
        <span className="text-xs font-medium text-warm-gray bg-warm-muted px-2.5 py-1 rounded-full border border-warm-border">
          Focus 3
        </span>
      </CardHeader>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 mt-2">
        {priorities.map((item, idx) => (
          <PriorityCard
            key={item.id || idx}
            index={idx + 1}
            id={item.id}
            text={item.text}
            completed={item.completed}
            onUpdate={(val) => updatePriority(item.id, val)}
            onToggle={() => togglePriority(item.id)}
          />
        ))}
      </div>
    </Card>
  );
}

interface PriorityCardProps {
  index: number;
  id: string;
  text: string;
  completed: boolean;
  onUpdate: (val: string) => void;
  onToggle: () => void;
}

function PriorityCard({ index, text, completed, onUpdate, onToggle }: PriorityCardProps) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
      className={cn(
        'group relative flex items-start gap-3 p-3.5 rounded-2xl border transition-all duration-300',
        completed
          ? 'bg-emerald-50/70 border-emerald-200/80 shadow-warm-sm'
          : isFocused
          ? 'bg-white border-terracotta-400 shadow-warm-md ring-2 ring-terracotta-400/10'
          : 'bg-white/80 border-warm-border hover:border-warm-borderHover shadow-warm-sm'
      )}
    >
      {/* Checkbox button */}
      <button
        type="button"
        onClick={onToggle}
        className={cn(
          'mt-0.5 relative flex items-center justify-center w-6 h-6 rounded-lg border transition-all duration-200 shrink-0 cursor-pointer',
          completed
            ? 'bg-emerald-600 border-emerald-600 text-white shadow-sm'
            : 'border-warm-border hover:border-terracotta-500 bg-white text-transparent'
        )}
      >
        {completed && (
          <motion.div
            initial={{ scale: 0, rotate: -45 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          >
            <Check className="w-4 h-4 stroke-[3]" />
          </motion.div>
        )}
      </button>

      {/* Input / Display */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-1 mb-1">
          <span
            className={cn(
              'text-[10px] font-bold tracking-wider uppercase px-1.5 py-0.5 rounded-md',
              completed
                ? 'bg-emerald-100 text-emerald-800'
                : 'bg-cream-200 text-warm-gray'
            )}
          >
            Priority #{index}
          </span>
          {completed && (
            <motion.span
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-emerald-600 flex items-center text-xs gap-0.5"
            >
              <Sparkles className="w-3 h-3" /> Done
            </motion.span>
          )}
        </div>

        <input
          type="text"
          value={text}
          onChange={(e) => onUpdate(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={`Enter priority #${index}...`}
          className={cn(
            'w-full text-sm font-medium bg-transparent border-none p-0 focus:outline-none focus:ring-0 transition-all',
            completed
              ? 'line-through text-emerald-800/60 font-normal'
              : 'text-warm-charcoal placeholder:text-warm-lightGray'
          )}
        />
      </div>
    </motion.div>
  );
}
