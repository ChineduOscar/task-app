'use client';

import MenuIcon from '../assest/MenuIcon';
import Link from 'next/link';
import Image from 'next/image';
import {
  Plus,
  Search,
  LayoutDashboard,
  Calendar,
  CheckCircle2,
} from 'lucide-react';
import logoname from '@/app/assest/logoname.png';

interface HomeSideMenuProps {
  onAddTask: () => void;
  onClose: () => void;
  isOpen: boolean;
}

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
}

const HomeSideMenu: React.FC<HomeSideMenuProps> = ({
  onAddTask,
  onClose,
  isOpen,
}) => {
  return (
    <aside className='w-84 h-full flex flex-col bg-[#050505] border-r border-white/5 pt-0 p-4 select-none relative'>
      {/* Brand Header with Close Toggle */}
      <div className='flex items-center justify-between px-4 py-6 mb-2'>
        <Link href={'/home'}>
          <div className='flex items-center'>
            <Image
              src={logoname}
              alt='FOCUSMORE'
              width={130}
              height={40}
              className='object-contain'
            />
          </div>
        </Link>

        {/* Toggle Button - Used to close the menu */}
        <button
          onClick={onClose}
          className='p-1.5 text-zinc-500 hover:text-white hover:bg-white/5 rounded-lg transition-all cursor-pointer'
          title='Close Menu'
        >
          <MenuIcon />
        </button>
      </div>

      {/* Primary Action: Add Task */}
      <div className='px-2 mb-6'>
        <button
          onClick={onAddTask}
          className='w-full flex items-center justify-center gap-2 bg-white text-black px-4 py-2.5 rounded-xl font-bold text-sm hover:bg-zinc-200 transition-all active:scale-[0.98] cursor-pointer shadow-[0_0_20px_rgba(255,255,255,0.1)]'
        >
          <Plus size={18} strokeWidth={3} />
          <span>Add Task</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className='px-2 mb-8'>
        <div className='relative group'>
          <Search
            size={14}
            className='absolute left-3 top-1/2 -translate-y-1/2 text-zinc-600 group-focus-within:text-zinc-300 transition-colors'
          />
          <input
            type='text'
            placeholder='Search tasks...'
            className='w-full bg-zinc-900/40 border border-white/5 rounded-xl pl-9 pr-4 py-2 text-xs focus:outline-none focus:border-white/10 focus:bg-zinc-900/60 transition-all placeholder:text-zinc-700 caret-white text-white'
          />
        </div>
      </div>

      {/* Navigation Links */}
      <nav className='flex-1 space-y-1 px-1'>
        <div className='text-[10px] font-bold text-zinc-700 uppercase tracking-[0.2em] px-3 mb-3'>
          Workspace
        </div>

        <NavItem icon={<LayoutDashboard size={18} />} label='Overview' active />
        <NavItem icon={<Calendar size={18} />} label='Upcoming' />
        <NavItem icon={<CheckCircle2 size={18} />} label='Completed' />
      </nav>
    </aside>
  );
};

// Internal NavItem Component
const NavItem: React.FC<NavItemProps> = ({ icon, label, active = false }) => {
  return (
    <a
      href='#'
      className={`flex items-center gap-3 px-3 py-2 rounded-xl transition-all group ${
        active
          ? 'bg-white/5 text-white'
          : 'text-zinc-500 hover:bg-white/2 hover:text-zinc-300'
      }`}
    >
      <span
        className={`${
          active ? 'text-white' : 'text-zinc-600 group-hover:text-zinc-400'
        }`}
      >
        {icon}
      </span>
      <span className='text-sm font-medium'>{label}</span>
    </a>
  );
};

export default HomeSideMenu;
