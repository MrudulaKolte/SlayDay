'use client';

import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Task, PriorityLevel, TaskCategory } from '@/types/planner';

interface TaskFormData {
  text: string;
  priority: PriorityLevel;
  category: TaskCategory;
  dueTime: string;
  notes: string;
}

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: TaskFormData) => void;
  initialTask?: Task | null;
}

const CATEGORIES: TaskCategory[] = ['Work', 'Personal', 'Health', 'Study', 'Finance', 'Other'];
const PRIORITIES: { value: PriorityLevel; label: string; color: string }[] = [
  { value: 'low', label: 'Low', color: 'border-emerald-300 bg-emerald-50 text-emerald-700' },
  { value: 'medium', label: 'Medium', color: 'border-amber-300 bg-amber-50 text-amber-700' },
  { value: 'high', label: 'High', color: 'border-rose-300 bg-rose-50 text-rose-700' },
];

export function TaskModal({ isOpen, onClose, onSave, initialTask }: TaskModalProps) {
  const { register, handleSubmit, reset, setValue, watch, formState: { errors } } = useForm<TaskFormData>({
    defaultValues: {
      text: '',
      priority: 'medium',
      category: 'Work',
      dueTime: '',
      notes: '',
    },
  });

  const selectedPriority = watch('priority');
  const selectedCategory = watch('category');

  useEffect(() => {
    if (initialTask) {
      reset({
        text: initialTask.text,
        priority: initialTask.priority,
        category: initialTask.category,
        dueTime: initialTask.dueTime || '',
        notes: initialTask.notes || '',
      });
    } else {
      reset({
        text: '',
        priority: 'medium',
        category: 'Work',
        dueTime: '',
        notes: '',
      });
    }
  }, [initialTask, isOpen, reset]);

  const onSubmit = (data: TaskFormData) => {
    onSave(data);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={initialTask ? 'Edit Task' : 'Add New Task'}
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Task Title */}
        <Input
          label="Task Description"
          placeholder="e.g., Prepare quarterly presentation deck..."
          {...register('text', { required: 'Task title is required' })}
          error={errors.text?.message}
          autoFocus
        />

        {/* Priority Selector */}
        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-warm-gray uppercase tracking-wider">
            Priority Level
          </label>
          <div className="grid grid-cols-3 gap-2">
            {PRIORITIES.map((p) => (
              <button
                key={p.value}
                type="button"
                onClick={() => setValue('priority', p.value)}
                className={`py-2 px-3 text-xs font-semibold rounded-xl border transition-all text-center ${
                  selectedPriority === p.value
                    ? `${p.color} ring-2 ring-amber-500/20 font-bold`
                    : 'border-warm-border bg-cream-50 text-warm-gray hover:bg-white'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* Category Selector */}
        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-warm-gray uppercase tracking-wider">
            Category
          </label>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setValue('category', cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                  selectedCategory === cat
                    ? 'bg-terracotta-500 text-white border-terracotta-500 shadow-warm-sm'
                    : 'bg-cream-50 text-warm-gray border-warm-border hover:bg-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Due Time */}
        <Input
          label="Due Time (Optional)"
          type="time"
          {...register('dueTime')}
        />

        {/* Notes */}
        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-warm-gray uppercase tracking-wider">
            Notes / Details (Optional)
          </label>
          <textarea
            {...register('notes')}
            rows={3}
            placeholder="Add additional context, links, or sub-steps..."
            className="w-full px-3.5 py-2 text-sm bg-cream-50 text-warm-charcoal border border-warm-border rounded-xl focus:outline-none focus:bg-white focus:border-terracotta-500 focus:ring-2 focus:ring-terracotta-500/20 placeholder:text-warm-lightGray resize-none"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-2 pt-3 border-t border-warm-border/60">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            {initialTask ? 'Save Changes' : 'Create Task'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
