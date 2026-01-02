import React from 'react';

interface Task {
  id: string;
  title: string;
  description?: string;
  status: 'todo' | 'completed';
}

interface AnalyticsDashboardProps {
  tasks: Task[];
}

const HomeAnalytics: React.FC<AnalyticsDashboardProps> = ({ tasks }) => {
  const completedCount = tasks.filter((t) => t.status === 'completed').length;
  const totalTasks = tasks.length;
  const productivityScore =
    totalTasks > 0 ? Math.round((completedCount / totalTasks) * 100) : 0;
  const remainingCount = totalTasks - completedCount;

  return (
    <div className='grid grid-cols-1 md:grid-cols-4 gap-4 mb-10 md:mb-16'>
      {/* Productivity Score - Spans 2 columns on desktop */}
      <div className='md:col-span-2 bg-gradient-to-br from-zinc-900/40 to-zinc-900/20 border border-white/5 p-5 md:p-6 rounded-3xl relative overflow-hidden group flex flex-col justify-between min-h-[160px]'>
        <div className='relative z-10'>
          <p className='text-[10px] uppercase tracking-wider text-zinc-500 font-bold mb-1'>
            Overall Productivity
          </p>
          <div className='flex items-baseline gap-2'>
            <h4 className='text-4xl font-bold tracking-tight text-white'>
              {productivityScore}%
            </h4>
            <span className='text-xs font-medium text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full'>
              +12%
            </span>
          </div>
        </div>

        {/* Decorative Sparkline Graph */}
        <div className='absolute bottom-0 right-0 w-1/2 h-20 opacity-50 group-hover:opacity-100 transition-opacity'>
          <svg viewBox='0 0 100 40' className='w-full h-full'>
            <path
              d='M0 35 Q 20 35, 40 20 T 80 10 T 100 5'
              fill='none'
              stroke='url(#gradient)'
              strokeWidth='3'
              strokeLinecap='round'
              className='dash-offset-anim'
            />
            <defs>
              <linearGradient id='gradient' x1='0%' y1='0%' x2='100%' y2='0%'>
                <stop offset='0%' stopColor='#3f3f46' />
                <stop offset='100%' stopColor='#10b981' />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <div className='absolute bottom-0 left-0 w-full h-1 bg-zinc-800' />
        <div
          className='absolute bottom-0 left-0 h-1 bg-emerald-500 transition-all duration-1000'
          style={{ width: `${productivityScore}%` }}
        />
      </div>

      {/* Completion Rate */}
      <div className='grid grid-cols-2 gap-4 md:col-span-2'>
        <div className='col-span-1 bg-zinc-900/20 border border-white/5 p-5 rounded-3xl flex flex-col justify-between'>
          <p className='text-[10px] uppercase tracking-wider text-zinc-500 font-bold mb-4'>
            Completed
          </p>
          <div className='flex items-end justify-between'>
            <h4 className='text-3xl font-semibold'>{completedCount}</h4>
            <div className='relative flex items-center justify-center'>
              <div className='absolute w-8 h-8 border-2 border-emerald-500/20 rounded-full animate-ping' />
              <div className='w-8 h-8 border-2 border-white/10 rounded-full flex items-center justify-center bg-zinc-900'>
                <div className='w-1.5 h-1.5 bg-emerald-500 rounded-full' />
              </div>
            </div>
          </div>
        </div>

        {/* Tasks Remaining */}
        <div className='col-span-1 bg-zinc-900/20 border border-white/5 p-5 rounded-3xl flex flex-col justify-between'>
          <p className='text-[10px] uppercase tracking-wider text-zinc-500 font-bold mb-4'>
            Remaining
          </p>
          <div>
            <h4 className='text-3xl font-semibold text-zinc-100'>
              {remainingCount}
            </h4>
            <p className='text-[10px] text-zinc-500 mt-1'>
              Active tasks in queue
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        .dash-offset-anim {
          stroke-dasharray: 100;
          stroke-dashoffset: 100;
          animation: draw 2s ease-out forwards;
        }
        @keyframes draw {
          to {
            stroke-dashoffset: 0;
          }
        }
      `}</style>
    </div>
  );
};

export default HomeAnalytics;
