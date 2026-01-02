'use client';

import { useState, useEffect } from 'react';
import { Plus, CheckCircle2, MoreVertical, Calendar } from 'lucide-react';
import AddTaskModal from '@/app/component/AddTaskModal';
import HomeSideMenu from '@/app/common/HomeSideMenu';
import HomeHeader from '@/app/common/HomeHeader';
import HomeMobileDropdown from '@/app/common/HomeMobileDropdown';
import HomeAnalytics from '@/app/component/HomeAnalytics';
import NoTasks from '@/app/common/NoTask';
import { toast } from 'react-toastify';
import { API_BASE_URL } from '@/app/config/api';
import Cookies from 'js-cookie';

interface ApiErrorResponse {
  message?: string;
  errors?: Record<string, string[]>;
}

interface Task {
  id: string;
  title: string;
  description?: string;
  status: 'todo' | 'completed';
  createdAt: string;
}

export default function Dashboard() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [tasks, setTasks] = useState<Task[]>([]);
  const token = Cookies.get('token');

  // fetch all tasks
  const fetchTasks = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/tasks`, {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      if (res.ok) {
        const tasksFromApi = data.data.map((task: any) => ({
          id: task.id.toString(),
          title: task.title,
          description: task.description,
          status: task.completed ? 'completed' : 'todo',
          createdAt: task.created_at,
        }));
        setTasks(tasksFromApi);
        console.log(tasksFromApi);
      } else {
        const apiError = data as ApiErrorResponse;

        const errorMessage = apiError.errors
          ? Object.values(apiError.errors)[0][0]
          : apiError.message || 'Something went wrong fetching tasks';

        toast.error(errorMessage);
      }
    } catch (err) {
      toast.error('Something went wrong fetching tasks');
    }
  };

  // delete task
  const deleteTask = async (id: string) => {
    try {
      const res = await fetch(`${API_BASE_URL}/tasks/${id}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.ok) {
        setTasks(tasks.filter((t) => t.id !== id));
        toast.success('Task deleted');
      } else {
        const data = await res.json();
        toast.error(data.message || 'Failed to delete task');
      }
    } catch (err) {
      toast.error('Something went wrong deleting task');
    }
  };

  // toggle complete status
  const toggleTaskStatus = async (task: Task) => {
    try {
      const res = await fetch(`${API_BASE_URL}/tasks/${task.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ completed: task.status === 'todo' }),
      });

      const data = await res.json();
      if (res.ok) {
        setTasks((prev) =>
          prev.map((t) =>
            t.id === task.id
              ? { ...t, status: t.status === 'todo' ? 'completed' : 'todo' }
              : t
          )
        );
        toast.success('Task updated');
      } else {
        toast.error(data.message || 'Failed to update task');
      }
    } catch (err) {
      toast.error('Something went wrong updating task');
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const formatDateLabel = (date: string) => {
    const taskDate = new Date(date);
    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);

    if (taskDate.toDateString() === today.toDateString()) return 'Today';
    if (taskDate.toDateString() === yesterday.toDateString())
      return 'Yesterday';

    return taskDate.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className='min-h-screen bg-[#050505] text-white selection:bg-white/30 flex overflow-hidden'>
      {isSidebarOpen && (
        <HomeSideMenu
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          onAddTask={() => setIsModalOpen(true)}
        />
      )}

      <div className='flex w-full'>
        <main className='flex-1 flex flex-col relative'>
          <HomeHeader
            isSidebarOpen={isSidebarOpen}
            onOpenSidebar={() => setIsSidebarOpen(true)}
            onAddTask={() => setIsModalOpen(true)}
          />

          <section className='flex-1 overflow-y-auto p-4 lg:p-10'>
            {tasks.length > 0 ? (
              <div className='max-w-4xl mx-auto'>
                <HomeAnalytics tasks={tasks} />

                <div className='flex items-center justify-between mb-6 md:mb-10'>
                  <h2 className='text-xl font-bold tracking-tight text-white'>
                    Active Tasks
                  </h2>
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className='flex items-center gap-1.5 px-3 py-1.5 bg-zinc-900 border border-white/5 rounded-lg text-[11px] font-bold text-zinc-400 hover:text-white hover:border-white/20 transition-all cursor-pointer'
                  >
                    <Plus size={14} />
                    <span>New</span>
                  </button>
                </div>

                <div className='space-y-3'>
                  {tasks.map((task) => (
                    <div
                      key={task.id}
                      className='group flex items-center justify-between p-4 bg-zinc-900/20 border border-white/5 rounded-2xl hover:border-white/10 transition-all'
                    >
                      <div className='flex items-start gap-4'>
                        <button
                          onClick={() => toggleTaskStatus(task)}
                          className={`mt-0.5 w-5 h-5 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                            task.status === 'completed'
                              ? 'bg-white border-white text-black'
                              : 'border-white/20 hover:border-white'
                          }`}
                        >
                          {task.status === 'completed' && (
                            <CheckCircle2 size={12} />
                          )}
                        </button>

                        <div className='flex flex-col gap-1'>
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
                            <p className='text-xs text-zinc-600'>
                              {task.description}
                            </p>
                          )}

                          <div className='flex items-center gap-1.5 mt-1'>
                            <Calendar size={10} className='text-zinc-700' />
                            <span className='text-[10px] text-zinc-500 font-medium uppercase tracking-wider'>
                              {formatDateLabel(task.createdAt)}
                            </span>
                          </div>
                        </div>
                      </div>

                      <button
                        // onClick={() => deleteTask(task.id)}
                        className='text-zinc-700 hover:text-white transition-colors cursor-pointer self-start'
                      >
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

          <div className='absolute bottom-0 right-0 w-full h-125 bg-white/1 blur-[120px] -z-10 pointer-events-none'></div>
        </main>

        <HomeMobileDropdown
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          onAddTask={() => setIsModalOpen(true)}
        />

        <AddTaskModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          // onTaskAdded={fetchTasks}
        />
      </div>
    </div>
  );
}
