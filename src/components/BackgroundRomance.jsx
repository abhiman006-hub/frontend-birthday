
import { useMemo } from 'react';

export default function BackgroundRomance() {
  const roses = useMemo(
    () =>
      Array.from({ length: 9 }, (_, i) => ({
        id: i,
        style: {
          left: `${5 + Math.random() * 90}%`,
          top: `${5 + Math.random() * 85}%`,
          fontSize: `${30 + Math.random() * 16}px`,
          animationDelay: `${Math.random() * 8}s`,
          animationDuration: `${7 + Math.random() * 5}s`,
        },
      })),
    []
  );

  const messages = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => ({
        id: i,
        style: {
          left: `${Math.random() * 100}%`,
          animationDelay: `${-Math.random() * 20}s`,
          animationDuration: `${12 + Math.random() * 12}s`,
          fontSize: `${10 + Math.random() * 5}px`,
          '--drift': `${-45 + Math.random() * 90}px`,
        },
      })),
    []
  );

  return (
    <div className="romance-background" aria-hidden="true">

      {/* Blooming roses */}
      <div className="blooming-roses">
        {roses.map((rose) => (
          <span key={rose.id} style={rose.style}>
            🌹
          </span>
        ))}
      </div>

      {/* Falling love messages */}
      <div className="love-particles">
        {messages.map((message) => (
          <span key={message.id} style={message.style}>
            I Love You...
          </span>
        ))}
      </div>

    </div>
  );
}
