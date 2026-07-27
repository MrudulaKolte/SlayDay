'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Droplet, Plus, Minus, Settings2, Sparkles } from 'lucide-react';
import { Card, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { usePlannerStore } from '@/store/usePlannerStore';

export function WaterTracker() {
  const { activePlanner, incrementWater, decrementWater, setWaterGoal } = usePlannerStore();
  const [isGoalModalOpen, setIsGoalModalOpen] = useState(false);

  const waterCount = activePlanner.waterCount || 0;
  const waterGoal = activePlanner.waterGoal || 8;
  const percentage = Math.min(Math.round((waterCount / waterGoal) * 100), 100);
  const isGoalReached = waterCount >= waterGoal;

  const [tempGoal, setTempGoal] = useState(waterGoal.toString());

  const handleSaveGoal = (e: React.FormEvent) => {
    e.preventDefault();
    const g = parseInt(tempGoal, 10);
    if (!isNaN(g) && g > 0) {
      setWaterGoal(g);
    }
    setIsGoalModalOpen(false);
  };

  return (
    <Card className="flex flex-col h-full bg-gradient-to-br from-sky-50/40 via-white to-sky-50/20 border-sky-100/80">
      <CardHeader>
        <CardTitle className="text-sky-800">
          <Droplet className="w-5 h-5 text-sky-500 fill-sky-500" />
          Water Tracker
        </CardTitle>

        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setTempGoal(waterGoal.toString());
              setIsGoalModalOpen(true);
            }}
            className="p-1.5 text-warm-gray hover:text-sky-600 hover:bg-sky-50 rounded-xl transition-colors"
            title="Edit Daily Water Goal"
          >
            <Settings2 className="w-4 h-4" />
          </button>
        </div>
      </CardHeader>

      <div className="flex flex-col justify-between flex-1 space-y-4 mt-1">
        {/* Progress Bar & Stat */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-warm-gray uppercase tracking-wider">
              Hydration Progress
            </span>
            <span className="text-sm font-bold text-sky-700 font-mono">
              {waterCount} / {waterGoal} Glasses ({percentage}%)
            </span>
          </div>

          <div className="relative w-full h-3 bg-sky-100 rounded-full overflow-hidden p-0.5 border border-sky-200">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${percentage}%` }}
              transition={{ type: 'spring', stiffness: 120, damping: 20 }}
              className="h-full bg-gradient-to-r from-sky-400 to-sky-600 rounded-full shadow-sm"
            />
          </div>
        </div>

        {/* Interactive Glasses Grid */}
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-2.5 py-2">
          {Array.from({ length: waterGoal }).map((_, idx) => {
            const isFilled = idx < waterCount;
            return (
              <motion.button
                key={idx}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => {
                  if (isFilled) decrementWater();
                  else incrementWater();
                }}
                className={`group relative h-12 rounded-xl border flex flex-col justify-end overflow-hidden transition-all shadow-warm-sm ${
                  isFilled
                    ? 'border-sky-400 bg-sky-50 ring-2 ring-sky-400/20'
                    : 'border-warm-border bg-white hover:border-sky-300'
                }`}
              >
                {/* Liquid Fill Animation */}
                {isFilled && (
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: '100%' }}
                    transition={{ type: 'spring', stiffness: 200, damping: 25 }}
                    className="absolute inset-0 bg-gradient-to-t from-sky-500 to-sky-400 opacity-95"
                  />
                )}
                <div className="relative z-10 flex items-center justify-center h-full">
                  <Droplet
                    className={`w-5 h-5 transition-colors ${
                      isFilled ? 'text-white fill-white' : 'text-sky-300 group-hover:text-sky-400'
                    }`}
                  />
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Quick Increment / Decrement controls */}
        <div className="flex items-center justify-between gap-3 pt-1">
          <Button onClick={decrementWater} size="sm" variant="outline" className="flex-1">
            <Minus className="w-4 h-4" /> Remove
          </Button>

          {isGoalReached && (
            <motion.span
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              className="text-xs font-bold text-emerald-700 bg-emerald-100 px-3 py-1.5 rounded-xl border border-emerald-300 flex items-center gap-1 shrink-0"
            >
              <Sparkles className="w-3.5 h-3.5" /> Goal Met!
            </motion.span>
          )}

          <Button onClick={incrementWater} size="sm" variant="primary" className="flex-1 bg-sky-600 hover:bg-sky-700">
            <Plus className="w-4 h-4" /> Add Glass
          </Button>
        </div>
      </div>

      {/* Goal Edit Modal */}
      <Modal
        isOpen={isGoalModalOpen}
        onClose={() => setIsGoalModalOpen(false)}
        title="Custom Water Goal"
      >
        <form onSubmit={handleSaveGoal} className="space-y-4">
          <Input
            label="Daily Target (Number of Glasses)"
            type="number"
            min={1}
            max={20}
            value={tempGoal}
            onChange={(e) => setTempGoal(e.target.value)}
            required
            autoFocus
          />
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setIsGoalModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Save Target
            </Button>
          </div>
        </form>
      </Modal>
    </Card>
  );
}
