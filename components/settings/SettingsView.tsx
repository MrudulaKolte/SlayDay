'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Settings as SettingsIcon, Palette, Type, Droplet, Sparkles, RefreshCw, Clock, Check } from 'lucide-react';
import { Card, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useSettingsStore } from '@/store/useSettingsStore';
import { usePlannerStore } from '@/store/usePlannerStore';
import { storageService } from '@/lib/storage';
import { ThemeMode, FontFamily } from '@/types/settings';

const THEMES: { id: ThemeMode; label: string; bg: string; border: string }[] = [
  { id: 'warm-beige', label: 'Warm Beige', bg: 'bg-[#FAF7F2]', border: 'border-[#E9E2D8]' },
  { id: 'soft-cream', label: 'Soft Cream', bg: 'bg-[#FCFAF7]', border: 'border-[#F0EBE1]' },
  { id: 'terracotta', label: 'Terracotta Warm', bg: 'bg-[#FFF9F6]', border: 'border-[#F5D8CE]' },
  { id: 'sage', label: 'Sage Calm', bg: 'bg-[#F6F8F6]', border: 'border-[#D9E4D9]' },
  { id: 'dark-charcoal', label: 'Dark Charcoal', bg: 'bg-[#1E1917]', border: 'border-[#3D3532]' },
];

const FONTS: { id: FontFamily; label: string; fontClass: string }[] = [
  { id: 'sans', label: 'Modern Sans (Inter)', fontClass: 'font-sans' },
  { id: 'serif', label: 'Classic Serif (Georgia)', fontClass: 'font-serif' },
  { id: 'mono', label: 'Clean Mono (Menlo)', fontClass: 'font-mono' },
];

export function SettingsView() {
  const { settings, updateSettings, resetSettings } = useSettingsStore();
  const { initStore } = usePlannerStore();

  const [waterGoalInput, setWaterGoalInput] = useState(settings.defaultWaterGoal.toString());

  const handleWaterGoalChange = (val: string) => {
    setWaterGoalInput(val);
    const num = parseInt(val, 10);
    if (!isNaN(num) && num > 0) {
      updateSettings({ defaultWaterGoal: num });
    }
  };

  const handleClearAll = async () => {
    if (confirm('Are you sure you want to reset all planner data and settings? This cannot be undone.')) {
      await storageService.clearAllData();
      await resetSettings();
      await initStore();
      alert('All local storage data has been cleared.');
    }
  };

  return (
    <Card className="max-w-4xl mx-auto bg-white/95 p-6 shadow-warm-md space-y-8">
      <CardHeader>
        <CardTitle className="text-2xl text-terracotta-700">
          <SettingsIcon className="w-6 h-6 text-terracotta-500" />
          Application Settings
        </CardTitle>

        <Button onClick={resetSettings} size="sm" variant="outline">
          <RefreshCw className="w-4 h-4" /> Reset Defaults
        </Button>
      </CardHeader>

      {/* Section 1: Color Themes */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-warm-charcoal uppercase tracking-wider flex items-center gap-2">
          <Palette className="w-4 h-4 text-terracotta-500" />
          Color Theme Palette
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {THEMES.map((th) => {
            const isSelected = settings.theme === th.id;
            return (
              <button
                key={th.id}
                onClick={() => updateSettings({ theme: th.id })}
                className={`p-3 rounded-2xl border flex flex-col items-center gap-2 transition-all cursor-pointer shadow-warm-sm ${th.bg} ${th.border} ${
                  isSelected ? 'ring-2 ring-terracotta-500 font-bold scale-[1.03]' : 'hover:scale-[1.02]'
                }`}
              >
                <div className="w-6 h-6 rounded-full border border-warm-border flex items-center justify-center bg-white">
                  {isSelected && <Check className="w-3.5 h-3.5 text-terracotta-600" />}
                </div>
                <span className="text-xs text-warm-charcoal font-medium">{th.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Section 2: Typography & Font Family */}
      <div className="space-y-3 pt-4 border-t border-warm-border/60">
        <h3 className="text-sm font-semibold text-warm-charcoal uppercase tracking-wider flex items-center gap-2">
          <Type className="w-4 h-4 text-terracotta-500" />
          Typography Style
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {FONTS.map((f) => {
            const isSelected = settings.fontFamily === f.id;
            return (
              <button
                key={f.id}
                onClick={() => updateSettings({ fontFamily: f.id })}
                className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-terracotta-50 border-terracotta-500 ring-2 ring-terracotta-500/20'
                    : 'bg-cream-50/60 border-warm-border hover:bg-white'
                }`}
              >
                <div className={`text-base font-bold text-warm-heading ${f.fontClass}`}>
                  Aa Bb Cc 123
                </div>
                <div className="text-xs text-warm-gray mt-1 font-medium">{f.label}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Section 3: Daily Preferences */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-warm-border/60">
        {/* Water Goal Default */}
        <div className="space-y-2">
          <label className="block text-xs font-semibold text-warm-gray uppercase tracking-wider flex items-center gap-1.5">
            <Droplet className="w-4 h-4 text-sky-500" />
            Default Water Intake Goal (Glasses)
          </label>
          <Input
            type="number"
            min={1}
            max={20}
            value={waterGoalInput}
            onChange={(e) => handleWaterGoalChange(e.target.value)}
          />
        </div>

        {/* Time Format */}
        <div className="space-y-2">
          <label className="block text-xs font-semibold text-warm-gray uppercase tracking-wider flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-amber-500" />
            Header Clock Format
          </label>
          <div className="grid grid-cols-2 gap-2">
            {(['12h', '24h'] as const).map((fmt) => (
              <button
                key={fmt}
                onClick={() => updateSettings({ timeFormat: fmt })}
                className={`py-2 px-3 text-xs font-semibold rounded-xl border transition-all ${
                  settings.timeFormat === fmt
                    ? 'bg-terracotta-500 text-white border-terracotta-500 shadow-warm-sm'
                    : 'bg-cream-50 text-warm-gray border-warm-border hover:bg-white'
                }`}
              >
                {fmt === '12h' ? '12-Hour (AM/PM)' : '24-Hour Military'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Section 4: Motion & Animations */}
      <div className="flex items-center justify-between p-4 bg-cream-50 border border-warm-border rounded-2xl">
        <div className="space-y-0.5">
          <div className="text-sm font-semibold text-warm-charcoal flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-500" />
            Framer Motion Micro-Animations
          </div>
          <p className="text-xs text-warm-gray">
            Enable smooth panel transitions, hover scaling, and completion animations.
          </p>
        </div>

        <button
          onClick={() => updateSettings({ animationsEnabled: !settings.animationsEnabled })}
          className={`w-12 h-6 rounded-full transition-colors relative p-0.5 ${
            settings.animationsEnabled ? 'bg-terracotta-500' : 'bg-warm-border'
          }`}
        >
          <div
            className={`w-5 h-5 bg-white rounded-full transition-transform ${
              settings.animationsEnabled ? 'translate-x-6' : 'translate-x-0'
            }`}
          />
        </button>
      </div>

      {/* Danger Zone: Clear Data */}
      <div className="pt-6 border-t border-rose-200">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 bg-rose-50/50 border border-rose-200 rounded-2xl gap-3">
          <div>
            <h4 className="text-sm font-bold text-rose-800">Clear All Local Data</h4>
            <p className="text-xs text-rose-600">
              Permanently wipe all daily planners, history index, templates, and stored settings.
            </p>
          </div>
          <Button onClick={handleClearAll} variant="danger" size="sm">
            Clear LocalStorage
          </Button>
        </div>
      </div>
    </Card>
  );
}
