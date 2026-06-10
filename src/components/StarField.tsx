import { useMemo } from 'react';

export default function StarField() {
  // Generate stars once on mount
  const stars = useMemo(() => {
    return Array.from({ length: 100 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      size: Math.random() * 2 + 1,
      animationDuration: `${Math.random() * 3 + 2}s`,
      animationDelay: `${Math.random() * 2}s`,
      opacity: Math.random() * 0.5 + 0.3
    }));
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[#0A1929]">
      {/* Static background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A1929] via-[#0F1419] to-[#0A1929]" />
      
      {/* Lightweight CSS stars */}
      {stars.map((star) => (
        <div
          key={star.id}
          className="absolute rounded-full bg-[#3282B8] animate-twinkle"
          style={{
            left: star.left,
            top: star.top,
            width: `${star.size}px`,
            height: `${star.size}px`,
            opacity: star.opacity,
            animationDuration: star.animationDuration,
            animationDelay: star.animationDelay,
            willChange: 'opacity'
          }}
        />
      ))}
      
      {/* Subtle glow effect */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,240,255,0.03)_0%,transparent_70%)]" />
    </div>
  );
}
