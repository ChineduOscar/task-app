'use client';

import { Plus } from 'lucide-react';

interface NoTasksPageProps {
  onAddTask?: () => void;
}

export default function NoTasks({ onAddTask }: NoTasksPageProps) {
  return (
    <div className='h-full flex flex-col items-center justify-center text-center'>
      <section className='flex-1 flex flex-col items-center justify-center p-6 text-center'>
        <div className='group relative mb-8'>
          <div className='absolute inset-0 bg-white/5 blur-3xl rounded-full group-hover:bg-white/10 transition-all duration-500'></div>

          <button
            className='relative w-20 h-20 lg:w-28 lg:h-28 rounded-full border-2 border-dashed border-white/20 flex items-center justify-center text-zinc-600 hover:text-white hover:border-white/50 hover:scale-105 transition-all cursor-pointer bg-zinc-900/20'
            onClick={onAddTask}
          >
            <Plus size={48} strokeWidth={1} />
          </button>
        </div>

        <h3 className='text-xl lg:text-2xl font-semibold mb-2'>No tasks yet</h3>

        <p className='text-zinc-500 max-w-xs mx-auto'>
          Get started by creating your first task to track your productivity.
        </p>
      </section>
    </div>
  );
}
