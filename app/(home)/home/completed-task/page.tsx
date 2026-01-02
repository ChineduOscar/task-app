'use client';

import { useState } from 'react';

import { Plus, CheckCircle2, MoreVertical } from 'lucide-react';
import AddTaskModal from '@/app/component/AddTaskModal';
import HomeSideMenu from '@/app/common/HomeSideMenu';
import HomeHeader from '@/app/common/HomeHeader';
import HomeMobileDropdown from '@/app/common/HomeMobileDropdown';
import NoTasks from '@/app/common/NoTask';

interface Task {
  id: string;
  title: string;
  description?: string;
  status: 'todo' | 'completed';
}

export default function Dashboard() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [tasks, setTasks] = useState<Task[]>([
    { id: '1', title: 'Design FOCUSMORE landing page', status: 'completed' },
    {
      id: '2',
      title: 'Fix input autofill background bug',
      description: 'Update globals.css with inset shadow',
      status: 'todo',
    },
    { id: '3', title: 'Implement Framer Motion animations', status: 'todo' },
  ]);

  return (
    <div className='min-h-screen bg-[#050505] text-white selection:bg-white/30 flex overflow-hidden'>
      {isSidebarOpen && (
        <HomeSideMenu
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          onAddTask={() => {
            setIsModalOpen(true);
          }}
        />
      )}
      {/* Main Content Area */}
      <div className='flex w-full'>
        <main className='flex-1 flex flex-col relative'>
          {/* Header */}
          <HomeHeader
            isSidebarOpen={isSidebarOpen}
            onOpenSidebar={() => setIsSidebarOpen(true)}
            onAddTask={() => setIsModalOpen(true)}
          />

          {/* Center Content (Empty State) */}
          <section className='flex-1 overflow-y-auto p-4 lg:p-10'>
            {tasks.length > 0 ? (
              <div className='max-w-4xl mx-auto'>
                {/* Analytics */}

                <div className='flex items-center justify-between mb-6 md:mb-10'>
                  <h2 className='text-xl font-bold tracking-tight text-white'>
                    Completed Tasks
                  </h2>
                  {/* Minimalist Add Button beside heading */}
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className='flex items-center gap-1.5 px-3 py-1.5 bg-zinc-900 border border-white/5 rounded-lg text-[11px] font-bold text-zinc-400 hover:text-white hover:border-white/20 transition-all cursor-pointer'
                  >
                    <Plus
                      size={14}
                      className='group-hover:rotate-90 transition-transform duration-300'
                    />
                    <span>New</span>
                  </button>
                </div>

                <div className='space-y-3'>
                  {tasks.map((task) => (
                    <div
                      key={task.id}
                      className='group flex items-center justify-between p-4 bg-zinc-900/20 border border-white/5 rounded-2xl hover:border-white/10 transition-all'
                    >
                      <div className='flex items-center gap-4'>
                        <button
                          onClick={() => {
                            // Function to toggle status would go here
                          }}
                          className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                            task.status === 'completed'
                              ? 'bg-white border-white text-black'
                              : 'border-white/20 hover:border-white'
                          }`}
                        >
                          {task.status === 'completed' && (
                            <CheckCircle2 size={12} />
                          )}
                        </button>
                        <div>
                          <p
                            className={`text-sm font-medium ${
                              task.status === 'completed'
                                ? 'text-zinc-500 line-through'
                                : 'text-zinc-200'
                            }`}
                          >
                            {task.title}
                          </p>
                          {task.description && (
                            <p className='text-xs text-zinc-600 mt-1'>
                              {task.description}
                            </p>
                          )}
                        </div>
                      </div>
                      <button className='text-zinc-700 hover:text-white transition-colors cursor-pointer'>
                        <MoreVertical size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <NoTasks onAddTask={() => setIsModalOpen(true)} />
            )}
          </section>

          {/* Subtle Background Glow */}
          <div className='absolute bottom-0 right-0 w-full h-125 bg-white/1 blur-[120px] -z-10 pointer-events-none'></div>
        </main>

        {/* Mobile Sidebar */}
        <HomeMobileDropdown
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          onAddTask={() => setIsModalOpen(true)}
        />

        <AddTaskModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      </div>
    </div>
  );
}
