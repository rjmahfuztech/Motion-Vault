'use client';

import { useEffect, useRef } from 'react';

interface Heart {
  x: number;
  y: number;
  baseX: number;
  amplitude: number;
  frequency: number;
  time: number;
  speed: number;
  size: number;
}

export default function HeartsPage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const heartsRef = useRef<Heart[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Automatic loop - spawn hearts from bottom
    const spawnInterval = setInterval(() => {
      const baseX = Math.random() * canvas.width;
      heartsRef.current.push({
        x: baseX,
        y: canvas.height + 20,
        baseX,
        amplitude: Math.random() * 50 + 30,
        frequency: Math.random() * 0.02 + 0.015,
        time: 0,
        speed: Math.random() * 1.5 + 1,
        size: Math.random() * 20 + 30
      });
    }, 300);

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      heartsRef.current = heartsRef.current.filter(heart => {
        heart.time += 1;
        heart.y -= heart.speed; // rise

        // Sinusoidal sway
        heart.x = heart.baseX + Math.sin(heart.time * heart.frequency) * heart.amplitude;

        ctx.font = `${heart.size}px Arial`;
        ctx.fillText('❤️', heart.x - heart.size / 2, heart.y);

        return heart.y > -50;
      });

      requestAnimationFrame(animate);
    };

    animate();

    return () => clearInterval(spawnInterval);
  }, []);

  const handleClick = (e: React.MouseEvent) => {
    // Massive burst at click position
    for (let i = 0; i < 40; i++) {
      heartsRef.current.push({
        x: e.clientX,
        y: e.clientY,
        baseX: e.clientX,
        amplitude: Math.random() * 80 + 40,
        frequency: Math.random() * 0.03 + 0.02,
        time: Math.random() * 100,
        speed: Math.random() * 2.5 + 1,
        size: Math.random() * 25 + 25
      });
    }
  };

  return (
    <>
      <canvas
        ref={canvasRef}
        onClick={handleClick}
        style={{ position: 'absolute', top: 0, left: 0 }}
      />
      <div className="animation-page" style={{ pointerEvents: 'none' }}>
        Click anywhere for more Hearts
      </div>
    </>
  );
}
