'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Smile, Sparkles, MessageSquare } from 'lucide-react';
import { Card, CardHeader, CardTitle } from '@/components/ui/Card';
import { usePlannerStore } from '@/store/usePlannerStore';
import { MOOD_OPTIONS, cn } from '@/lib/utils';
import { MoodType } from '@/types/planner';

export function MoodTracker() {
  const { activePlanner, setMood } = usePlannerStore();
  const currentMood = activePlanner.mood;
  const moodNote = activePlanner.moodNote || '';

  const [showNoteInput, setShowNoteInput] = useState(false);
  const [localNote, setLocalNote] = useState(moodNote);

  const selectedOption = MOOD_OPTIONS.find((m) => m.type === currentMood);

  const handleSelectMood = (type: MoodType) => {
    if (currentMood === type) {
      setMood(null); // toggle off if clicked again
    } else {
      setMood(type);
    }
  };

  const handleNoteBlur = () => {
    setMood(currentMood, localNote);
  };

  return (
    <Card className="flex flex-col h-full bg-gradient-to-br from-amber-50/30 via-white to-warm-muted/30">
      <CardHeader>
        <CardTitle className="text-amber-800">
          <Smile className="w-5 h-5 text-amber-600" />
          Daily Mood Tracker
        </CardTitle>

        {selectedOption && (
          <span className="text-xs font-semibold text-warm-gray flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-amber-500" />
            Selected: {selectedOption.label}
          </span>
        )}
      </CardHeader>

      <div className="flex flex-col justify-between flex-1 space-y-3 mt-1">
        {/* Mood Selection Options (6 cards) */}
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
          {MOOD_OPTIONS.map((opt) => {
            const isSelected = currentMood === opt.type;
            return (
              <motion.button
                key={opt.type}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleSelectMood(opt.type)}
                className={cn(
                  'flex flex-col items-center justify-center p-3 rounded-2xl border transition-all duration-200 cursor-pointer shadow-warm-sm',
                  isSelected
                    ? `${opt.bg} ring-2 ring-amber-500/30 font-bold border-amber-400 scale-[1.03]`
                    : 'bg-white border-warm-border hover:bg-cream-50 hover:border-warm-borderHover'
                )}
              >
                <span className="text-2xl sm:text-3xl mb-1">{opt.emoji}</span>
                <span className={cn('text-[11px] font-medium transition-colors', isSelected ? opt.color : 'text-warm-gray')}>
                  {opt.label}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Optional Mood Reflection Note */}
        <div className="pt-2 border-t border-warm-border/60">
          {!showNoteInput && !moodNote ? (
            <button
              onClick={() => setShowNoteInput(true)}
              className="inline-flex items-center gap-1.5 text-xs text-warm-gray hover:text-terracotta-600 font-medium transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              Add brief mood note or trigger...
            </button>
          ) : (
            <div className="space-y-1">
              <label className="block text-[11px] font-semibold text-warm-gray uppercase tracking-wider">
                Mood Reflection / Note
              </label>
              <input
                type="text"
                value={localNote}
                onChange={(e) => setLocalNote(e.target.value)}
                onBlur={handleNoteBlur}
                placeholder="What made you feel this way today?"
                className="w-full px-3 py-1.5 text-xs bg-cream-50 text-warm-charcoal border border-warm-border rounded-xl focus:outline-none focus:bg-white focus:border-terracotta-500"
              />
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}
