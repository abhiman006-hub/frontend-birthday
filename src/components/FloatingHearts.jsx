
import { useMemo } from 'react';

export function Particles({ items, count, className = '' }) {
  const bits = useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const char = items[i % items.length];

      return {
        id: i,
        char,
        style: {
          left: `${Math.random() * 100}%`,
          fontSize: `${8 + Math.random() * 20}px`,
          animationDuration: `${9 + Math.random() * 12}s`,
          animationDelay: `${-Math.random() * 18}s`,
          '--drift': `${-35 + Math.random() * 70}px`,
          '--rotate': `${Math.random() * 360}deg`,
          opacity: 0.25 + Math.random() * 0.55,
        },
      };
    });
  }, [count, items]);

  return (
    <div className={`particles ${className}`} aria-hidden="true">
      {bits.map((bit) => (
        <span key={bit.id} style={bit.style}>
          {bit.char}
        </span>
      ))}
    </div>
  );
}

export default function FloatingHearts() {
  return (
    <Particles
      className="rise premium-particles"
      count={32}
      items={['♥', '♡', '✦', '✧', '·', '❀']}
    />
  );
}
