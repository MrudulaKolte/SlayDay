'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CalendarClock, Plus, Clock, Trash2, CheckCircle2, Circle } from 'lucide-react';
import { Card, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { usePlannerStore } from '@/store/usePlannerStore';
import { Appointment } from '@/types/planner';

export function AppointmentsSection() {
  const { activePlanner, addAppointment, toggleAppointment, deleteAppointment } = usePlannerStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [time, setTime] = useState('09:00');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const appointments = activePlanner.appointments || [];

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addAppointment({
      time,
      title: title.trim(),
      description: description.trim(),
    });
    setTitle('');
    setDescription('');
    setTime('10:00');
    setIsModalOpen(false);
  };

  return (
    <Card className="flex flex-col h-full bg-white/90">
      <CardHeader>
        <CardTitle className="text-terracotta-700">
          <CalendarClock className="w-5 h-5 text-terracotta-500" />
          Schedule & Appointments
        </CardTitle>
        <Button onClick={() => setIsModalOpen(true)} size="sm" variant="secondary">
          <Plus className="w-4 h-4" /> Add Event
        </Button>
      </CardHeader>

      <div className="space-y-3 flex-1 overflow-y-auto max-h-[350px] pr-1 mt-1">
        <AnimatePresence mode="popLayout">
          {appointments.length > 0 ? (
            appointments.map((appt) => (
              <motion.div
                key={appt.id}
                layout
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="group flex items-start gap-3 p-3 bg-cream-50/70 border border-warm-border rounded-2xl hover:bg-white hover:shadow-warm-sm transition-all"
              >
                {/* Time Badge */}
                <div className="flex items-center gap-1 bg-amber-100 text-amber-900 font-mono text-xs font-semibold px-2.5 py-1 rounded-xl shrink-0 border border-amber-200">
                  <Clock className="w-3 h-3 text-amber-700" />
                  {appt.time}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <h4
                    onClick={() => toggleAppointment(appt.id)}
                    className={`text-sm font-semibold cursor-pointer transition-all ${
                      appt.completed ? 'line-through text-warm-gray font-normal' : 'text-warm-charcoal'
                    }`}
                  >
                    {appt.title}
                  </h4>
                  {appt.description && (
                    <p className="text-xs text-warm-gray mt-0.5 break-words">
                      {appt.description}
                    </p>
                  )}
                </div>

                {/* Toggle & Delete */}
                <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100 transition-opacity shrink-0">
                  <button
                    onClick={() => toggleAppointment(appt.id)}
                    className="p-1 text-warm-gray hover:text-emerald-600 rounded-lg transition-colors"
                  >
                    {appt.completed ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <Circle className="w-4 h-4" />
                    )}
                  </button>
                  <button
                    onClick={() => deleteAppointment(appt.id)}
                    className="p-1 text-warm-gray hover:text-rose-600 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="text-center py-8 text-warm-gray border border-dashed border-warm-border rounded-2xl bg-cream-50/40 p-4">
              <CalendarClock className="w-8 h-8 text-warm-lightGray mx-auto mb-2" />
              <p className="text-xs font-medium">No appointments scheduled for today.</p>
            </div>
          )}
        </AnimatePresence>
      </div>

      {/* Add Appointment Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Schedule Appointment"
      >
        <form onSubmit={handleAdd} className="space-y-4">
          <Input
            label="Time"
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            required
          />
          <Input
            label="Appointment Title"
            placeholder="e.g., Client Review Call, Dentist Appointment..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            autoFocus
          />
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-warm-gray uppercase tracking-wider">
              Description / Location (Optional)
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g., Google Meet link, Room 402, bring notes..."
              rows={3}
              className="w-full px-3.5 py-2 text-sm bg-cream-50 text-warm-charcoal border border-warm-border rounded-xl focus:outline-none focus:bg-white focus:border-terracotta-500 text-warm-charcoal placeholder:text-warm-lightGray resize-none"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Add to Schedule
            </Button>
          </div>
        </form>
      </Modal>
    </Card>
  );
}
