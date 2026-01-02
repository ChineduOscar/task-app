'use client';

import React, { useEffect, useState, useRef } from 'react';
import { X, Calendar, AlignLeft, Loader2 } from 'lucide-react';
import { toast } from 'react-toastify';
import { API_BASE_URL } from '../config/api';
import Cookies from 'js-cookie';

interface AddTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  // onRefresh: () => void;
  // token: string;
}

export default function AddTaskModal({
  isOpen,
  onClose,
}: // onRefresh,
// token,
AddTaskModalProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState<Date | null>(null);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const datePickerRef = useRef<HTMLDivElement>(null);
  const token = Cookies.get('token');
  console.log(token);

  // Dynamic Date Calculations
  const today = new Date();
  const tomorrow = new Date();
  tomorrow.setDate(today.getDate() + 1);

  const getDayName = (date: Date) =>
    date.toLocaleDateString('en-US', { weekday: 'short' });

  const formatDateLabel = (date: Date | null) => {
    if (!date) return 'Set Date';
    if (date.toDateString() === today.toDateString()) return 'Today';
    if (date.toDateString() === tomorrow.toDateString()) return 'Tomorrow';
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  // Close modal on 'Esc' key press
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  // Close date picker when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        datePickerRef.current &&
        !datePickerRef.current.contains(event.target as Node)
      ) {
        setShowDatePicker(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return toast.error('Please enter a task title');

    setIsSubmitting(true);

    try {
      const res = await fetch(`${API_BASE_URL}/tasks`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: title,
          description: description,
          due_date: dueDate?.toISOString(),
          completed: false,
        }),
      });

      const details = JSON.stringify({
        title: title,
        description: description,
        due_date: dueDate?.toISOString(),
        completed: false,
      });
      console.log(details);
      const data = await res.json();

      if (res.ok) {
        toast.success('Task created successfully!');
        setTitle('');
        setDescription('');
        setDueDate(null);
        // onRefresh();
        onClose(); // Close modal
      } else {
        const errorMessage = data.message || 'Failed to create task';
        toast.error(errorMessage);
      }
    } catch (err) {
      toast.error('Network error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  const handleQuickSelect = (type: 'today' | 'tomorrow') => {
    const selected = type === 'today' ? new Date() : new Date();
    if (type === 'tomorrow') selected.setDate(selected.getDate() + 1);
    setDueDate(selected);
    setShowDatePicker(false);
  };

  return (
    <div className='fixed inset-0 z-100 flex items-center justify-center p-4 sm:p-6'>
      <div
        className='absolute inset-0 bg-black/60 backdrop-blur-md'
        onClick={onClose}
      />

      <div className='relative w-full max-w-125 bg-[#0c0c0c] border border-white/10 rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200'>
        <div className='flex items-center justify-between px-6 py-4 border-b border-white/5'>
          <h2 className='text-lg font-semibold tracking-tight text-white'>
            New Task
          </h2>
          <button
            onClick={onClose}
            className='p-1 text-zinc-500 hover:text-white transition-colors cursor-pointer'
          >
            <X size={20} />
          </button>
        </div>

        <form className='p-6 space-y-6' onSubmit={handleSubmit}>
          {/* Task Title */}
          <div className='space-y-2'>
            <input
              autoFocus
              type='text'
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder='What needs to be done?'
              className='w-full bg-transparent text-xl font-medium text-white placeholder:text-zinc-700 focus:outline-none caret-white'
            />
          </div>

          {/* Description */}
          <div className='flex gap-3'>
            <AlignLeft size={18} className='text-zinc-600 mt-1' />
            <textarea
              placeholder='Add a description...'
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className='w-full bg-transparent text-sm text-zinc-400 placeholder:text-zinc-700 focus:outline-none resize-none'
            />
          </div>

          <div className='grid grid-cols-1'>
            <div className='space-y-2 relative' ref={datePickerRef}>
              <label className='text-[10px] uppercase tracking-wider font-bold text-zinc-500 ml-1'>
                Due Date
              </label>
              <button
                type='button'
                onClick={() => setShowDatePicker(!showDatePicker)}
                className={`w-full flex items-center gap-3 bg-zinc-900/50 border rounded-xl px-4 py-3 text-xs transition-all cursor-pointer hover:border-white/20 ${
                  dueDate
                    ? 'border-white/40 text-white'
                    : 'border-white/5 text-zinc-400'
                }`}
              >
                <Calendar
                  size={14}
                  className={dueDate ? 'text-white' : 'text-zinc-400'}
                />
                {formatDateLabel(dueDate)}
              </button>

              {showDatePicker && (
                <div className='absolute bottom-full mb-2 left-0 w-56 bg-[#141414] border border-white/10 rounded-2xl shadow-2xl p-2 z-50 animate-in fade-in slide-in-from-bottom-2'>
                  <div className='flex flex-col gap-1'>
                    <button
                      type='button'
                      onClick={() => handleQuickSelect('today')}
                      className='flex items-center justify-between px-3 py-2.5 hover:bg-white/5 rounded-lg text-xs text-zinc-300 transition-colors group'
                    >
                      <div className='flex items-center gap-2'>
                        <span className='w-1.5 h-1.5 rounded-full bg-blue-500'></span>
                        <span>Today</span>
                      </div>
                      <span className='text-zinc-600 group-hover:text-zinc-400'>
                        {getDayName(today)}
                      </span>
                    </button>

                    <button
                      type='button'
                      onClick={() => handleQuickSelect('tomorrow')}
                      className='flex items-center justify-between px-3 py-2.5 hover:bg-white/5 rounded-lg text-xs text-zinc-300 transition-colors group'
                    >
                      <div className='flex items-center gap-2'>
                        <span className='w-1.5 h-1.5 rounded-full bg-orange-500'></span>
                        <span>Tomorrow</span>
                      </div>
                      <span className='text-zinc-600 group-hover:text-zinc-400'>
                        {getDayName(tomorrow)}
                      </span>
                    </button>

                    <div className='h-px bg-white/5 my-1' />

                    <div className='px-3 py-2'>
                      <label className='text-[10px] text-zinc-500 font-bold uppercase block mb-2'>
                        Pick a date
                      </label>
                      <input
                        type='date'
                        min={today.toISOString().split('T')[0]}
                        className='w-full bg-zinc-900 border border-white/10 rounded-lg p-2 text-white text-[11px] focus:outline-none focus:border-white/20 transition-colors [color-scheme:dark]'
                        onChange={(e) => {
                          if (e.target.value) {
                            setDueDate(new Date(e.target.value));
                            setShowDatePicker(false);
                          }
                        }}
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className='flex items-center justify-end gap-3 pt-4 border-t border-white/5'>
            <button
              type='button'
              onClick={onClose}
              disabled={isSubmitting}
              className='px-5 py-2.5 rounded-xl text-sm font-semibold text-zinc-400 hover:text-white transition-colors disabled:opacity-50'
            >
              Cancel
            </button>
            <button
              type='submit'
              disabled={isSubmitting}
              className='bg-white text-black px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-zinc-200 transition-all shadow-[0_0_20px_rgba(255,255,255,0.1)] flex items-center gap-2 disabled:bg-zinc-400'
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={16} className='animate-spin' />
                  Creating...
                </>
              ) : (
                'Create Task'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
