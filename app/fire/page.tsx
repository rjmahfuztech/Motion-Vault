'use client';

import { useEffect, useRef } from 'react';

interface Flame {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  life: number;
  color: string;
}

export default function FirePage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const flamesRef = useRef<Flame[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Optimized colors for additive blending
    const colors = [
      'rgba(255, 69, 0, 0.5)',   // Orangered
      'rgba(255, 140, 0, 0.4)',  // Darkorange
      'rgba(255, 165, 0, 0.3)',  // Orange
      'rgba(255, 215, 0, 0.2)',  // Gold
    ];

    // Automatic loop - generate fire from multiple positions
    const spawnInterval = setInterval(() => {
      const sources = [
        { x: canvas.width * 0.2, y: canvas.height, vx: 1.5, vy: 3 },      // Bottom Left
        { x: canvas.width * 0.5, y: canvas.height, vx: 1.5, vy: 3 },      // Bottom Center
        { x: canvas.width * 0.8, y: canvas.height, vx: 1.5, vy: 3 },      // Bottom Right
        { x: canvas.width * 0.25, y: canvas.height * 0.4, vx: 2, vy: 2 }, // Top Left Side Center
        { x: canvas.width * 0.75, y: canvas.height * 0.4, vx: 2, vy: 2 }  // Top Right Side Center
      ];
      
      sources.forEach(source => {
        for (let i = 0; i < 1; i++) {
          flamesRef.current.push({
            x: source.x + (Math.random() - 0.5) * 100,
            y: source.y + (Math.random() - 0.5) * 50,
            vx: (Math.random() - 0.5) * source.vx,
            vy: -(Math.random() * source.vy + 2),
            radius: Math.random() * 20 + 10,
            life: 1,
            color: colors[Math.floor(Math.random() * colors.length)]
          });
        }
      });
    }, 100);

    const animate = () => {
      // Clear with trail effect
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = 'rgba(0, 0, 0, 0.15)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Use additive blending for glowing effect without shadows
      ctx.globalCompositeOperation = 'lighter';

      flamesRef.current = flamesRef.current.filter(flame => {
        flame.y += flame.vy;
        flame.x += flame.vx;
        flame.life -= 0.012;
        flame.radius *= 0.98; // Shrink slightly

        const currentRadius = Math.max(0, flame.radius * flame.life);

        if (currentRadius > 0) {
          ctx.fillStyle = flame.color;
          ctx.beginPath();
          ctx.arc(flame.x, flame.y, currentRadius, 0, Math.PI * 2);
          ctx.fill();
        }

        return flame.life > 0;
      });

      requestAnimationFrame(animate);
    };

    animate();

    return () => clearInterval(spawnInterval);
  }, []);

  const handleClick = (e: React.MouseEvent) => {
    // Lightweight burst
    for (let i = 0; i < 30; i++) {
      flamesRef.current.push({
        x: e.clientX + (Math.random() - 0.5) * 40,
        y: e.clientY + (Math.random() - 0.5) * 40,
        vx: (Math.random() - 0.5) * 8,
        vy: (Math.random() - 0.5) * 8 - 2,
        radius: Math.random() * 25 + 15,
        life: 1,
        color: 'rgba(255, 200, 50, 0.5)'
      });
    }
  };

  return (
    <>
      <canvas
        ref={canvasRef}
        onClick={handleClick}
        style={{ position: 'absolute', top: 0, left: 0, background: '#000' }}
      />
      <div className="animation-page" style={{ pointerEvents: 'none', color: '#ffffff' }}>
        Click anywhere for more Fire
      </div>
    </>
  );
}
