'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { LayoutTemplate, Plus, Play, Briefcase, GraduationCap, Award, Sun, Trash2, CheckCircle2 } from 'lucide-react';
import { Card, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { useTemplateStore } from '@/store/useTemplateStore';
import { usePlannerStore } from '@/store/usePlannerStore';
import { Template } from '@/types/planner';
import { generateId } from '@/lib/utils';

export function TemplatesView() {
  const { templates, addTemplate, deleteTemplate } = useTemplateStore();
  const { applyTemplate, setActiveTab, selectedDateStr } = usePlannerStore();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [templateName, setTemplateName] = useState('');
  const [templateDesc, setTemplateDesc] = useState('');
  const [p1, setP1] = useState('');
  const [p2, setP2] = useState('');
  const [p3, setP3] = useState('');

  const handleApply = (tpl: Template) => {
    applyTemplate(tpl);
    setActiveTab('planner');
  };

  const handleCreateCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!templateName.trim()) return;

    const newTpl: Template = {
      id: generateId(),
      name: templateName.trim(),
      description: templateDesc.trim() || 'Custom user template',
      category: 'custom',
      topPriorities: [p1, p2, p3].filter(Boolean),
      tasks: [
        { text: 'Morning routine & goal setup', completed: false, priority: 'medium', category: 'Personal', order: 0 },
        { text: 'Execute main task block', completed: false, priority: 'high', category: 'Work', order: 1 }
      ],
      appointments: [],
      waterGoal: 8,
    };

    addTemplate(newTpl);
    setTemplateName('');
    setTemplateDesc('');
    setP1('');
    setP2('');
    setP3('');
    setIsModalOpen(false);
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'work': return <Briefcase className="w-5 h-5 text-blue-600" />;
      case 'study': return <GraduationCap className="w-5 h-5 text-amber-600" />;
      case 'weekend': return <Sun className="w-5 h-5 text-emerald-600" />;
      default: return <Award className="w-5 h-5 text-terracotta-600" />;
    }
  };

  return (
    <Card className="max-w-4xl mx-auto bg-white/95 p-6 shadow-warm-md">
      <CardHeader className="mb-6">
        <CardTitle className="text-2xl text-terracotta-700">
          <LayoutTemplate className="w-6 h-6 text-terracotta-500" />
          Planner Templates
        </CardTitle>

        <Button onClick={() => setIsModalOpen(true)} size="sm" variant="primary">
          <Plus className="w-4 h-4" /> Create Custom Template
        </Button>
      </CardHeader>

      <p className="text-xs text-warm-gray mb-6">
        Quickly load pre-designed priorities, task lists, and hydration targets into your planner for{' '}
        <span className="font-semibold text-terracotta-600">{selectedDateStr}</span>.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {templates.map((tpl) => (
          <motion.div
            key={tpl.id}
            whileHover={{ y: -3 }}
            className="flex flex-col justify-between p-5 bg-cream-50/70 border border-warm-border rounded-3xl hover:bg-white hover:border-warm-borderHover shadow-warm-sm transition-all"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-white rounded-xl border border-warm-border shadow-warm-sm">
                    {getCategoryIcon(tpl.category)}
                  </div>
                  <h3 className="text-lg font-serif font-semibold text-warm-heading">
                    {tpl.name}
                  </h3>
                </div>

                {tpl.category === 'custom' && (
                  <button
                    onClick={() => deleteTemplate(tpl.id)}
                    className="p-1.5 text-warm-gray hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors"
                    title="Delete Custom Template"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>

              <p className="text-xs text-warm-gray mb-4 leading-relaxed">
                {tpl.description}
              </p>

              {/* Sample Priorities Preview */}
              <div className="space-y-1.5 mb-5 bg-white/70 p-3 rounded-2xl border border-warm-border/60">
                <span className="text-[10px] font-bold text-warm-gray uppercase tracking-wider block mb-1">
                  Preset Priorities
                </span>
                {tpl.topPriorities.slice(0, 3).map((p, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-warm-charcoal">
                    <CheckCircle2 className="w-3.5 h-3.5 text-terracotta-500 shrink-0" />
                    <span className="truncate">{p}</span>
                  </div>
                ))}
              </div>
            </div>

            <Button onClick={() => handleApply(tpl)} variant="primary" className="w-full gap-2">
              <Play className="w-4 h-4 fill-white" />
              Apply to Today&apos;s Planner
            </Button>
          </motion.div>
        ))}
      </div>

      {/* Create Custom Template Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Create Custom Template"
      >
        <form onSubmit={handleCreateCustom} className="space-y-3">
          <Input
            label="Template Title"
            placeholder="e.g. Hackathon Day, Sprint Review, Travel Day..."
            value={templateName}
            onChange={(e) => setTemplateName(e.target.value)}
            required
            autoFocus
          />
          <Input
            label="Description"
            placeholder="Short description of this routine..."
            value={templateDesc}
            onChange={(e) => setTemplateDesc(e.target.value)}
          />

          <div className="space-y-2 pt-2 border-t border-warm-border/60">
            <label className="block text-xs font-semibold text-warm-gray uppercase tracking-wider">
              Top 3 Default Priorities
            </label>
            <Input
              placeholder="Priority #1"
              value={p1}
              onChange={(e) => setP1(e.target.value)}
            />
            <Input
              placeholder="Priority #2"
              value={p2}
              onChange={(e) => setP2(e.target.value)}
            />
            <Input
              placeholder="Priority #3"
              value={p3}
              onChange={(e) => setP3(e.target.value)}
            />
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Save Template
            </Button>
          </div>
        </form>
      </Modal>
    </Card>
  );
}
