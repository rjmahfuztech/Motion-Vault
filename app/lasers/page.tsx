'use client';

import { useEffect, useRef } from 'react';

interface Laser {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  progress: number;
  color: string;
}

export default function LasersPage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const lasersRef = useRef<Laser[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const colors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff'];

    // Automatic loop - shoot lasers from edges to center
    const spawnInterval = setInterval(() => {
      const side = Math.floor(Math.random() * 4);
      let x1, y1;
      
      switch(side) {
        case 0: x1 = 0; y1 = Math.random() * canvas.height; break; // left
        case 1: x1 = canvas.width; y1 = Math.random() * canvas.height; break; // right
        case 2: x1 = Math.random() * canvas.width; y1 = 0; break; // top
        default: x1 = Math.random() * canvas.width; y1 = canvas.height; break; // bottom
      }

      lasersRef.current.push({
        x1,
        y1,
        x2: centerX,
        y2: centerY,
        progress: 0,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }, 100);

    const animate = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      lasersRef.current = lasersRef.current.filter(laser => {
        laser.progress += 0.05;

        const currentX = laser.x1 + (laser.x2 - laser.x1) * laser.progress;
        const currentY = laser.y1 + (laser.y2 - laser.y1) * laser.progress;

        ctx.strokeStyle = laser.color;
        ctx.lineWidth = 3;
        ctx.shadowBlur = 10;
        ctx.shadowColor = laser.color;
        ctx.beginPath();
        ctx.moveTo(laser.x1, laser.y1);
        ctx.lineTo(currentX, currentY);
        ctx.stroke();

        return laser.progress < 1;
      });

      requestAnimationFrame(animate);
    };

    animate();

    return () => clearInterval(spawnInterval);
  }, []);

  const handleClick = (e: React.MouseEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const colors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff'];

    // Massive laser burst from all edges to click position
    for (let i = 0; i < 20; i++) {
      const side = Math.floor(Math.random() * 4);
      let x1, y1;
      
      switch(side) {
        case 0: x1 = 0; y1 = Math.random() * canvas.height; break;
        case 1: x1 = canvas.width; y1 = Math.random() * canvas.height; break;
        case 2: x1 = Math.random() * canvas.width; y1 = 0; break;
        default: x1 = Math.random() * canvas.width; y1 = canvas.height; break;
      }

      lasersRef.current.push({
        x1,
        y1,
        x2: e.clientX,
        y2: e.clientY,
        progress: 0,
        color: colors[Math.floor(Math.random() * colors.length)]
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
        Click anywhere for more Lasers
      </div>
    </>
  );
}
