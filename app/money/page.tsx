'use client';

import { useEffect, useRef } from 'react';

interface Bill {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rotation: number;
  rotationSpeed: number;
  flip: number;
}

export default function MoneyPage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const billsRef = useRef<Bill[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Automatic loop - generate bills from top
    const spawnInterval = setInterval(() => {
      billsRef.current.push({
        x: Math.random() * canvas.width,
        y: -30,
        vx: (Math.random() - 0.5) * 2, // horizontal drift
        vy: Math.random() * 2 + 1, // falling speed
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 5,
        flip: 0
      });
    }, 300);

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.font = '40px Arial';

      billsRef.current = billsRef.current.filter(bill => {
        bill.y += bill.vy;
        bill.x += bill.vx;
        bill.rotation += bill.rotationSpeed;
        bill.flip += 0.05;
        bill.vy += 0.05; // gravity

        ctx.save();
        ctx.translate(bill.x, bill.y);
        ctx.rotate((bill.rotation * Math.PI) / 180);
        ctx.scale(Math.cos(bill.flip), 1); // flip effect
        ctx.fillText('💵', -20, 20);
        ctx.restore();

        return bill.y < canvas.height + 50;
      });

      requestAnimationFrame(animate);
    };

    animate();

    return () => clearInterval(spawnInterval);
  }, []);

  const handleClick = (e: React.MouseEvent) => {
    // Massive burst at click position
    for (let i = 0; i < 50; i++) {
      billsRef.current.push({
        x: e.clientX,
        y: e.clientY,
        vx: (Math.random() - 0.5) * 10,
        vy: (Math.random() - 0.5) * 10 - 5,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 10,
        flip: 0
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
        Click anywhere for more Money
      </div>
    </>
  );
}
