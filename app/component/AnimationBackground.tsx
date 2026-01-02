'use client';

import React, { useEffect, useState } from 'react';

interface Particle {
  width: number;
  height: number;
  top: number;
  left: number;
  animationDelay: number;
  animationDuration: number;
}

const AnimatedBackground: React.FC = () => {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const generatedParticles = Array.from({ length: 30 }).map(() => ({
      width: Math.random() * 4 + 2,
      height: Math.random() * 4 + 2,
      top: Math.random() * 100,
      left: Math.random() * 100,
      animationDelay: Math.random() * 5,
      animationDuration: 5 + Math.random() * 10,
    }));
    setParticles(generatedParticles);
  }, []);

  return (
    <div className='absolute inset-0 pointer-events-none overflow-hidden'>
      {particles.map((p, i) => (
        <span
          key={i}
          className='absolute bg-white rounded-full opacity-40 animate-float'
          style={{
            width: `${p.width}px`,
            height: `${p.height}px`,
            top: `${p.top}%`,
            left: `${p.left}%`,
            animationDelay: `${p.animationDelay}s`,
            animationDuration: `${p.animationDuration}s`,
          }}
        />
      ))}

      <style jsx>{`
        @keyframes float {
          0% {
            transform: translateY(0) translateX(0);
            opacity: 0.2;
          }
          50% {
            opacity: 0.5;
          }
          100% {
            transform: translateY(-120vh) translateX(20px);
            opacity: 0.2;
          }
        }
        .animate-float {
          animation-name: float;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }
      `}</style>
    </div>
  );
};

export default AnimatedBackground;
