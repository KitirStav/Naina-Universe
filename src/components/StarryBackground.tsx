import React, { useMemo } from 'react';

interface Star {
  id: number;
  left: string;
  top: string;
  size: number;
  duration: string;
  delay: string;
  opacity: number;
}

export const StarryBackground: React.FC = () => {
  const stars = useMemo<Star[]>(() => {
    return Array.from({ length: 65 }, (_, i) => {
      const seed1 = ((i * 37 + 13) % 100);
      const seed2 = ((i * 53 + 29) % 100);
      const seed3 = ((i * 19 + 7) % 5);
      return {
        id: i,
        left: `${seed1}%`,
        top: `${seed2}%`,
        size: (i % 3) + 1.2,
        duration: `${3 + seed3}s`,
        delay: `${(i % 7) * 0.45}s`,
        opacity: 0.35 + (i % 5) * 0.12,
      };
    });
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#060d1f]"
    >
      {/* Dreamy midnight-blue to royal-blue atmospheric gradients */}
      <div
        className="absolute -top-40 -left-40 h-[520px] w-[520px] rounded-full opacity-30 blur-[120px]"
        style={{ background: 'radial-gradient(circle, #1d4ed8 0%, transparent 70%)' }}
      />
      <div
        className="absolute top-1/3 -right-32 h-[480px] w-[480px] rounded-full opacity-25 blur-[130px]"
        style={{ background: 'radial-gradient(circle, #6366f1 0%, transparent 70%)' }}
      />
      <div
        className="absolute -bottom-32 left-1/4 h-[460px] w-[460px] rounded-full opacity-20 blur-[120px]"
        style={{ background: 'radial-gradient(circle, #38bdf8 0%, transparent 70%)' }}
      />

      {/* Soft twinkling stars */}
      {stars.map((star) => (
        <span
          key={star.id}
          className="animate-twinkle absolute rounded-full bg-sky-100"
          style={
            {
              left: star.left,
              top: star.top,
              width: `${star.size}px`,
              height: `${star.size}px`,
              opacity: star.opacity,
              animationDelay: star.delay,
              '--twinkle-duration': star.duration,
              boxShadow: star.size > 2 ? '0 0 8px rgba(186, 230, 253, 0.7)' : undefined,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
};
