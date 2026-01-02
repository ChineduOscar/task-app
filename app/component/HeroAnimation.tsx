import React from 'react';

const HeroAnimation = () => {
  return (
    <div className='hidden order-last lg:flex justify-center items-center'>
      <div className='group relative w-64 h-64 md:w-80 md:h-80 lg:w-100 lg:h-100 flex items-center justify-center cursor-crosshair transition-transform duration-500 hover:scale-105'>
        {/* Outer Ring */}
        <div
          className='absolute inset-0 border border-white/40 rounded-full animate-spin group-hover:[animation-play-state:paused] transition-colors group-hover:border-white/40'
          style={{ animationDuration: '12s' }}
        >
          <div className='absolute top-1/2 left-0 w-2 h-2 bg-white rounded-full -translate-x-1 shadow-[0_0_15px_rgba(255,255,255,0.5)]'></div>
        </div>

        {/* Middle Ring */}
        <div
          className='absolute inset-8 md:inset-12 border border-white/20 rounded-full animate-spin group-hover:[animation-play-state:paused] transition-colors group-hover:border-white/20'
          style={{
            animationDuration: '8s',
            animationDirection: 'reverse',
          }}
        >
          <div className='absolute bottom-1/2 right-0 w-1.5 h-1.5 bg-zinc-500 rounded-full translate-x-1'></div>
        </div>

        {/* Inner Ring */}
        <div
          className='absolute inset-16 md:inset-24 border border-white/10 rounded-full animate-spin group-hover:[animation-play-state:paused] transition-colors'
          style={{ animationDuration: '4s' }}
        >
          <div className='absolute top-0 left-1/2 w-1.5 h-1.5 bg-white rounded-full -translate-x-1/2 shadow-[0_0_8px_rgba(255,255,255,0.8)]'></div>
        </div>

        {/* Center Core */}
        <div className='relative flex items-center justify-center'>
          <div className='absolute w-24 h-24 bg-white/10 rounded-full blur-2xl group-hover:bg-white/20 group-hover:blur-3xl transition-all duration-500 animate-pulse group-hover:[animation-play-state:paused]'></div>
          <div className='w-12 h-12 md:w-16 md:h-16 bg-white rounded-full shadow-[0_0_50px_rgba(255,255,255,0.2)] z-10 flex items-center justify-center group-hover:shadow-[0_0_60px_rgba(255,255,255,0.4)] transition-all duration-500'>
            <div className='w-2 h-2 md:w-3 md:h-3 bg-black rounded-full'></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroAnimation;
