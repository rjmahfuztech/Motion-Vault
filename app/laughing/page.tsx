'use client';

import { useEffect, useRef } from 'react';

interface Laugh {
  x: number;
  y: number;
  baseX: number;
  shakeOffset: number;
  shakeSpeed: number;
  speed: number;
  emoji: string;
  size: number;
}

export default function LaughingPage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const laughsRef = useRef<Laugh[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const emojis = ['😂', '🤣'];

    // Automatic loop - spawn laughing emojis from bottom
    const spawnInterval = setInterval(() => {
      const baseX = Math.random() * canvas.width;
      laughsRef.current.push({
        x: baseX,
        y: canvas.height + 20,
        baseX,
        shakeOffset: 0,
        shakeSpeed: Math.random() * 0.3 + 0.2,
        speed: Math.random() * 2 + 1.5,
        emoji: emojis[Math.floor(Math.random() * emojis.length)],
        size: Math.random() * 20 + 35
      });
    }, 400);

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      laughsRef.current = laughsRef.current.filter(laugh => {
        laugh.y -= laugh.speed; // rise
        laugh.shakeOffset += laugh.shakeSpeed;

        // Shake effect
        laugh.x = laugh.baseX + Math.sin(laugh.shakeOffset) * 10;

        ctx.font = `${laugh.size}px Arial`;
        ctx.fillText(laugh.emoji, laugh.x - laugh.size / 2, laugh.y);

        return laugh.y > -50;
      });

      requestAnimationFrame(animate);
    };

    animate();

    return () => clearInterval(spawnInterval);
  }, []);

  const handleClick = (e: React.MouseEvent) => {
    const emojis = ['😂', '🤣'];
    
    // Massive burst at click position
    for (let i = 0; i < 40; i++) {
      laughsRef.current.push({
        x: e.clientX,
        y: e.clientY,
        baseX: e.clientX + (Math.random() - 0.5) * 100,
        shakeOffset: Math.random() * Math.PI * 2,
        shakeSpeed: Math.random() * 0.4 + 0.3,
        speed: Math.random() * 3 + 2,
        emoji: emojis[Math.floor(Math.random() * emojis.length)],
        size: Math.random() * 25 + 30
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
        Click anywhere for more Laughing
      </div>
    </>
  );
}
