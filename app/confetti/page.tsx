'use client';

import { useEffect } from 'react';
import confetti from 'canvas-confetti';

export default function ConfettiPage() {
  useEffect(() => {
    // Automatic sequence - coordinated blasts from multiple sides
    let count = 0;
    const interval = setInterval(() => {
      const mode = count % 3;
      
      if (mode === 0) {
        // Side blasts (Left and Right)
        confetti({
          particleCount: 80,
          angle: 60,
          spread: 55,
          origin: { x: 0, y: 0.6 },
          colors: ['#ffdd00', '#ff0000', '#ee00ff']
        });
        confetti({
          particleCount: 80,
          angle: 120,
          spread: 55,
          origin: { x: 1, y: 0.6 },
          colors: ['#00ddff', '#00ff00', '#0000ff']
        });
      } else if (mode === 1) {
        // Bottom center blast
        confetti({
          particleCount: 120,
          angle: 90,
          spread: 100,
          origin: { x: 0.5, y: 1 },
          scalar: 1.2
        });
      } else {
        // Scattered random
        confetti({
          particleCount: 40,
          spread: 360,
          origin: { x: Math.random(), y: Math.random() * 0.5 }
        });
      }
      
      count++;
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  const handleClick = (e: React.MouseEvent) => {
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;

    // Grand Finale Click - simultaneous bursts
    // 1. Center burst
    confetti({
      particleCount: 150,
      spread: 120,
      origin: { x, y },
      scalar: 1.5
    });

    // 2. Corner bursts targeting center-ish
    confetti({
      particleCount: 50,
      angle: 60,
      spread: 45,
      origin: { x: 0, y: 1 }
    });
    confetti({
      particleCount: 50,
      angle: 120,
      spread: 45,
      origin: { x: 1, y: 1 }
    });
  };

  return (
    <div className="animation-page" onClick={handleClick} style={{ cursor: 'pointer' }}>
      <div>
        <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🎉</div>
        Click anywhere for a Grand Celebration
      </div>
    </div>
  );
}
