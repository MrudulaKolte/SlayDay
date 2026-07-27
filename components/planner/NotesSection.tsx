'use client';

import React from 'react';
import { NotebookPen, Sparkles } from 'lucide-react';
import { Card, CardHeader, CardTitle } from '@/components/ui/Card';
import { usePlannerStore } from '@/store/usePlannerStore';

export function NotesSection() {
  const { activePlanner, updateNotes } = usePlannerStore();
  const notesText = activePlanner.notes || '';

  const wordCount = notesText.trim() ? notesText.trim().split(/\s+/).length : 0;
  const charCount = notesText.length;

  return (
    <Card className="flex flex-col h-full bg-gradient-to-b from-white to-cream-50/50">
      <CardHeader>
        <CardTitle className="text-terracotta-700">
          <NotebookPen className="w-5 h-5 text-terracotta-500" />
          Notes & Reflection
        </CardTitle>
        <div className="flex items-center gap-2 text-xs font-mono text-warm-gray">
          <span>{wordCount} words</span>
          <span>•</span>
          <span>{charCount} chars</span>
        </div>
      </CardHeader>

      <div className="relative flex-1 flex flex-col mt-1">
        <textarea
          value={notesText}
          onChange={(e) => updateNotes(e.target.value)}
          placeholder="Capture your thoughts, brain dumps, meeting takeaways, or journal entry for today..."
          className="w-full h-full min-h-[220px] p-4 text-sm font-sans leading-relaxed text-warm-charcoal bg-cream-50/80 border border-warm-border/80 rounded-2xl focus:outline-none focus:bg-white focus:border-terracotta-500 focus:ring-2 focus:ring-terracotta-500/20 placeholder:text-warm-lightGray resize-none transition-all shadow-warm-inner"
        />

        <div className="flex items-center justify-between mt-2 px-1 text-[11px] text-warm-lightGray">
          <span className="flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-amber-500" />
            Autosaves automatically as you type
          </span>
          <span>Supports multiline text & Markdown notes</span>
        </div>
      </div>
    </Card>
  );
}
