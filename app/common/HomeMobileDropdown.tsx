'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Search,
  LayoutDashboard,
  Calendar,
  CheckCircle2,
  Plus,
  X,
} from 'lucide-react';
import logoname from '@/app/assest/logoname.png';

interface HomeMobileDropdownProps {
  isOpen: boolean;
  onClose: () => void;
  onAddTask: () => void;
}

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
}

const HomeMobileDropdown: React.FC<HomeMobileDropdownProps> = ({
  isOpen,
  onClose,
  onAddTask,
}) => {
  if (!isOpen) return null;

  return (
    <div className='fixed inset-0 z-100 lg:hidden'>
      {/* Backdrop */}
      <div
        className='absolute inset-0 bg-black/60 backdrop-blur-sm'
        onClick={onClose}
      />

      {/* Drawer */}
      <div className='absolute left-0 top-0 h-full w-72 bg-[#050505] border-r border-white/10 p-6 animate-in slide-in-from-left duration-300'>
        <div className='flex items-center justify-between mb-10'>
          <Link href={'/home'}>
            <div className='flex items-center'>
              <Image
                src={logoname}
                alt='FOCUSMORE'
                width={120}
                height={40}
                className='object-contain'
              />
            </div>
          </Link>
          <button onClick={onClose} className='text-zinc-500 cursor-pointer'>
            <X size={24} />
          </button>
        </div>

        {/* Add Task */}
        <div className='px-2 mb-6'>
          <button
            onClick={() => {
              onAddTask();
              onClose();
            }}
            className='w-full flex items-center justify-center gap-2 bg-white text-black px-4 py-2.5 rounded-xl font-bold text-sm hover:bg-zinc-200 transition-all active:scale-[0.98] cursor-pointer shadow-[0_0_20px_rgba(255,255,255,0.1)]'
          >
            <Plus size={18} strokeWidth={3} />
            <span>Add Task</span>
          </button>
        </div>

        {/* Search */}
        <div className='px-2 mb-8'>
          <div className='relative group'>
            <Search
              size={14}
              className='absolute left-3 top-1/2 -translate-y-1/2 text-zinc-600 group-focus-within:text-zinc-300'
            />
            <input
              type='text'
              placeholder='Search tasks...'
              className='w-full bg-zinc-900/40 border border-white/5 rounded-xl pl-9 pr-4 py-2 text-xs focus:outline-none focus:border-white/10 transition-all placeholder:text-zinc-700 caret-white text-white'
            />
          </div>
        </div>

        {/* Nav */}
        <nav className='flex-1 space-y-1 px-1'>
          <div className='text-[10px] font-bold text-zinc-700 uppercase tracking-[0.2em] px-3 mb-3'>
            Workspace
          </div>

          <NavItem
            icon={<LayoutDashboard size={18} />}
            label='Overview'
            active
          />
          <NavItem icon={<Calendar size={18} />} label='Upcoming' />
          <NavItem icon={<CheckCircle2 size={18} />} label='Completed' />
        </nav>
      </div>
    </div>
  );
};

export default HomeMobileDropdown;

const NavItem: React.FC<NavItemProps> = ({ icon, label, active = false }) => {
  return (
    <a
      href='#'
      className={`flex items-center gap-3 px-3 py-2 rounded-xl transition-all ${
        active
          ? 'bg-white/5 text-white'
          : 'text-zinc-500 hover:bg-white/5 hover:text-zinc-300'
      }`}
    >
      <span>{icon}</span>
      <span className='text-sm font-medium'>{label}</span>
    </a>
  );
};
