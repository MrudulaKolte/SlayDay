'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Clock, Edit2, Trash2, ChevronDown, ChevronUp, GripVertical, FileText } from 'lucide-react';
import { Task } from '@/types/planner';
import { Badge } from '@/components/ui/Badge';
import { PRIORITY_STYLES, CATEGORY_COLORS, cn } from '@/lib/utils';

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onMoveUp?: () => void;
  onMoveDown?: () => void;
}

export function TaskItem({ task, onToggle, onEdit, onDelete, onMoveUp, onMoveDown }: TaskItemProps) {
  const [showNotes, setShowNotes] = useState(false);
  const priorityInfo = PRIORITY_STYLES[task.priority] || PRIORITY_STYLES.medium;
  const categoryColor = CATEGORY_COLORS[task.category] || CATEGORY_COLORS.Other;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, height: 0, marginBottom: 0 }}
      transition={{ duration: 0.2 }}
      className={cn(
        'group relative bg-white border rounded-2xl p-3.5 shadow-warm-sm transition-all duration-200 hover:shadow-warm-md hover:border-warm-borderHover',
        task.completed ? 'bg-cream-50/60 border-warm-border/80' : 'border-warm-border',
        priorityInfo.borderClass,
        'border-l-4'
      )}
    >
      <div className="flex items-start gap-3">
        {/* Reorder Handles */}
        <div className="flex flex-col items-center justify-center pt-0.5 text-warm-lightGray opacity-0 group-hover:opacity-100 transition-opacity">
          {onMoveUp && (
            <button
              onClick={onMoveUp}
              className="p-0.5 hover:text-warm-charcoal hover:bg-cream-200 rounded transition-colors"
              title="Move Up"
            >
              <ChevronUp className="w-3.5 h-3.5" />
            </button>
          )}
          <GripVertical className="w-3.5 h-3.5 cursor-grab my-0.5" />
          {onMoveDown && (
            <button
              onClick={onMoveDown}
              className="p-0.5 hover:text-warm-charcoal hover:bg-cream-200 rounded transition-colors"
              title="Move Down"
            >
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Custom Checkbox */}
        <button
          type="button"
          onClick={() => onToggle(task.id)}
          className={cn(
            'mt-0.5 relative flex items-center justify-center w-5 h-5 rounded-md border transition-all duration-200 shrink-0 cursor-pointer',
            task.completed
              ? 'bg-emerald-600 border-emerald-600 text-white shadow-sm'
              : 'border-warm-border hover:border-terracotta-500 bg-white text-transparent'
          )}
        >
          {task.completed && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            >
              <Check className="w-3.5 h-3.5 stroke-[3]" />
            </motion.div>
          )}
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2 flex-wrap mb-1">
            <span
              className={cn(
                'text-sm font-medium transition-all break-words',
                task.completed ? 'line-through text-warm-gray font-normal' : 'text-warm-charcoal'
              )}
            >
              {task.text}
            </span>

            {/* Badges */}
            <div className="flex items-center gap-1.5 shrink-0">
              {task.dueTime && (
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">
                  <Clock className="w-3 h-3" />
                  {task.dueTime}
                </span>
              )}
              <span className={cn('text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border', priorityInfo.badgeClass)}>
                {priorityInfo.label}
              </span>
              <span className={cn('text-[10px] font-medium px-2 py-0.5 rounded-md border', categoryColor)}>
                {task.category}
              </span>
            </div>
          </div>

          {/* Notes Toggle */}
          {task.notes && (
            <div className="mt-1">
              <button
                onClick={() => setShowNotes(!showNotes)}
                className="inline-flex items-center gap-1 text-xs text-terracotta-600 hover:text-terracotta-700 font-medium"
              >
                <FileText className="w-3 h-3" />
                {showNotes ? 'Hide details' : 'Show details'}
              </button>

              <AnimatePresence>
                {showNotes && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-2 text-xs text-warm-gray bg-cream-50 p-2.5 rounded-xl border border-warm-border/60 whitespace-pre-wrap"
                  >
                    {task.notes}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>

        {/* Actions (Edit / Delete) */}
        <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100 transition-opacity shrink-0">
          <button
            onClick={() => onEdit(task)}
            className="p-1.5 text-warm-gray hover:text-warm-charcoal hover:bg-cream-100 rounded-lg transition-colors"
            title="Edit Task"
          >
            <Edit2 className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => onDelete(task.id)}
            className="p-1.5 text-warm-gray hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
            title="Delete Task"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
