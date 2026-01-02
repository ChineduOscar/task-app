'use client';

import { useState, useEffect } from 'react';
import Header from './common/Header';
import HeroAnimation from './component/HeroAnimation';
import Link from 'next/link';
import AnimatedBackground from './component/AnimationBackground';

export default function LandingPage() {
  return (
    <div className='min-h-screen bg-[#050505] text-white selection:bg-white/30 overflow-x-hidden relative'>
      <Header />

      {/* Floating Background Particles */}
      <AnimatedBackground />

      {/* Hero Section */}
      <header className='px-8 min-h-[calc(100vh-80px)] flex flex-col justify-center items-center max-w-7xl mx-auto relative z-10'>
        <div className='flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-20 w-full'>
          <HeroAnimation />
          <div className='text-center lg:text-left flex-1 max-w-2xl'>
            <h1 className='text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 bg-linear-to-b from-white to-gray-400 bg-clip-text text-transparent leading-[1.1]'>
              Track your <br className='hidden md:block' /> productivity now.
            </h1>
            <p className='text-lg md:text-xl text-gray-400 leading-relaxed mb-10'>
              Learn to multitask and get more done with a personal assistant for
              reminders and performance insights.
            </p>
            <div className='flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4'>
              <Link href={'/signup'}>
                <button className='w-full sm:w-auto px-8 py-3 bg-white text-black rounded-2xl font-semibold hover:bg-zinc-200 transition-colors cursor-pointer'>
                  Start Free Trial
                </button>
              </Link>
            </div>
          </div>
        </div>
      </header>
    </div>
  );
}
