'use client';

import MenuIcon from '@/app/assest/MenuIcon';
import { Plus, User } from 'lucide-react';

interface HomeHeaderProps {
  isSidebarOpen: boolean;
  onOpenSidebar: () => void;
  onAddTask: () => void;
}

export default function HomeHeader({
  isSidebarOpen,
  onOpenSidebar,
  onAddTask,
}: HomeHeaderProps) {
  return (
    <header className='flex items-center justify-between px-4 md:px-6 lg:px-10 py-4 border-b border-white/5'>
      <div className='flex items-center gap-4'>
        {!isSidebarOpen && (
          <button
            onClick={onOpenSidebar}
            className='p-2 text-zinc-400 hover:text-white cursor-pointer animate-in fade-in duration-300'
          >
            <MenuIcon />
          </button>
        )}
      </div>

      <div className='flex items-center gap-3 md:gap-6'>
        <button
          onClick={onAddTask}
          className='flex items-center justify-center gap-2 bg-white text-black px-2 py-2 md:px-5 md:py-2 rounded-full md:rounded-2xl text-sm font-bold hover:bg-zinc-200 transition-all cursor-pointer shadow-[0_0_20px_rgba(255,255,255,0.1)]'
        >
          <Plus size={20} strokeWidth={3} />
          <span className='hidden md:block'>Add Task</span>
        </button>

        <div className='w-10 h-10 rounded-full border border-white/10 flex items-center justify-center bg-zinc-900 cursor-pointer hover:border-white/30 transition-all'>
          <User size={20} className='text-zinc-400' />
        </div>
      </div>
    </header>
  );
}
