'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckSquare, Plus, Search, Filter, SlidersHorizontal, ListChecks } from 'lucide-react';
import { Card, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { TaskItem } from './TaskItem';
import { TaskModal } from './TaskModal';
import { usePlannerStore } from '@/store/usePlannerStore';
import { Task, TaskCategory, PriorityLevel } from '@/types/planner';

const CATEGORIES: (TaskCategory | 'all')[] = ['all', 'Work', 'Personal', 'Health', 'Study', 'Finance', 'Other'];

export function TaskList() {
  const {
    activePlanner,
    addTask,
    updateTask,
    toggleTask,
    deleteTask,
    reorderTasks,
    searchFilter,
    setSearchFilter,
    categoryFilter,
    setCategoryFilter,
    statusFilter,
    setStatusFilter,
  } = usePlannerStore();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const tasks = activePlanner.tasks || [];

  // Filtering
  const filteredTasks = tasks.filter((t) => {
    // Search
    const matchesSearch = t.text.toLowerCase().includes(searchFilter.toLowerCase()) ||
      (t.notes && t.notes.toLowerCase().includes(searchFilter.toLowerCase()));
    
    // Category
    const matchesCategory = categoryFilter === 'all' || t.category === categoryFilter;

    // Status
    const matchesStatus =
      statusFilter === 'all'
        ? true
        : statusFilter === 'active'
        ? !t.completed
        : t.completed;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  const handleOpenAdd = () => {
    setEditingTask(null);
    setIsModalOpen(true);
  };

  const handleEdit = (task: Task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const handleSaveModal = (data: { text: string; priority: PriorityLevel; category: TaskCategory; dueTime: string; notes: string }) => {
    if (editingTask) {
      updateTask(editingTask.id, data);
    } else {
      addTask(data);
    }
  };

  const handleMoveUp = (index: number) => {
    if (index === 0) return;
    const newTasks = [...filteredTasks];
    const temp = newTasks[index - 1];
    newTasks[index - 1] = newTasks[index];
    newTasks[index] = temp;
    reorderTasks(newTasks);
  };

  const handleMoveDown = (index: number) => {
    if (index === filteredTasks.length - 1) return;
    const newTasks = [...filteredTasks];
    const temp = newTasks[index + 1];
    newTasks[index + 1] = newTasks[index];
    newTasks[index] = temp;
    reorderTasks(newTasks);
  };

  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <Card className="flex flex-col h-full bg-white/90">
      <CardHeader>
        <CardTitle className="text-terracotta-700">
          <CheckSquare className="w-5 h-5 text-terracotta-500" />
          Tasks & Action Items
          <span className="text-xs font-normal text-warm-gray ml-2">
            ({completedCount}/{tasks.length} completed)
          </span>
        </CardTitle>
        <Button onClick={handleOpenAdd} size="sm" variant="primary">
          <Plus className="w-4 h-4" />
          Add Task
        </Button>
      </CardHeader>

      {/* Controls Bar: Search & Filters */}
      <div className="space-y-3 mb-4">
        <div className="flex flex-col sm:flex-row gap-2">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-warm-lightGray absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              placeholder="Search tasks or notes..."
              className="w-full pl-9 pr-3 py-1.5 text-xs bg-cream-50 border border-warm-border rounded-xl focus:outline-none focus:bg-white focus:border-terracotta-500 text-warm-charcoal placeholder:text-warm-lightGray"
            />
          </div>

          {/* Status Segment */}
          <div className="flex items-center gap-1 bg-cream-100 p-1 rounded-xl border border-warm-border self-start sm:self-auto">
            {(['all', 'active', 'completed'] as const).map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-2.5 py-1 text-xs font-semibold rounded-lg capitalize transition-colors ${
                  statusFilter === st
                    ? 'bg-white text-terracotta-600 shadow-warm-sm'
                    : 'text-warm-gray hover:text-warm-charcoal'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          <span className="text-[11px] font-semibold text-warm-gray flex items-center gap-1 shrink-0 mr-1">
            <Filter className="w-3 h-3 text-warm-lightGray" />
            Category:
          </span>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-2.5 py-0.5 text-xs font-medium rounded-lg capitalize transition-colors shrink-0 ${
                categoryFilter === cat
                  ? 'bg-warm-charcoal text-white font-semibold'
                  : 'bg-cream-50 text-warm-gray border border-warm-border hover:bg-cream-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Task Items List */}
      <div className="space-y-2.5 flex-1 overflow-y-auto max-h-[480px] pr-1">
        <AnimatePresence mode="popLayout">
          {filteredTasks.length > 0 ? (
            filteredTasks.map((t, idx) => (
              <TaskItem
                key={t.id}
                task={t}
                onToggle={toggleTask}
                onEdit={handleEdit}
                onDelete={deleteTask}
                onMoveUp={idx > 0 ? () => handleMoveUp(idx) : undefined}
                onMoveDown={idx < filteredTasks.length - 1 ? () => handleMoveDown(idx) : undefined}
              />
            ))
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-10 text-center border-2 border-dashed border-warm-border rounded-2xl p-6 bg-cream-50/50"
            >
              <ListChecks className="w-10 h-10 text-warm-lightGray mb-2" />
              <p className="text-sm font-medium text-warm-charcoal mb-1">
                {searchFilter || categoryFilter !== 'all' || statusFilter !== 'all'
                  ? 'No tasks match your filters'
                  : 'No tasks added yet'}
              </p>
              <p className="text-xs text-warm-gray mb-4 max-w-xs">
                {searchFilter || categoryFilter !== 'all' || statusFilter !== 'all'
                  ? 'Try adjusting your search keywords or active category filters.'
                  : 'Get started by creating your first action item for today.'}
              </p>
              <Button onClick={handleOpenAdd} size="sm" variant="secondary">
                <Plus className="w-4 h-4" /> Add Task
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Task Modal */}
      <TaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveModal}
        initialTask={editingTask}
      />
    </Card>
  );
}
