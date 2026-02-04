'use client';

import { useEffect, useRef } from 'react';

interface Snowflake {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  opacity: number;
  wobble: number;
  wobbleSpeed: number;
}

export default function SnowPage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const snowRef = useRef<Snowflake[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    const createSnowflake = (x: number, y: number, isBurst = false) => {
      const radius = Math.random() * 3 + (isBurst ? 1 : 1);
      return {
        x,
        y: isBurst ? y : -10,
        vx: isBurst ? (Math.random() - 0.5) * 6 : (Math.random() - 0.5) * 0.5,
        vy: isBurst ? (Math.random() - 0.5) * 6 : Math.random() * 1.5 + 0.5,
        radius,
        opacity: Math.random() * 0.5 + 0.5,
        wobble: Math.random() * Math.PI * 2,
        wobbleSpeed: Math.random() * 0.05 + 0.01,
      };
    };

    // Initial flakes
    for (let i = 0; i < 100; i++) {
      snowRef.current.push(createSnowflake(Math.random() * canvas.width, Math.random() * canvas.height));
    }

    const animate = () => {
      // Create a nice winter night sky background
      const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
      gradient.addColorStop(0, '#020215');
      gradient.addColorStop(1, '#0b0d2a');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      snowRef.current = snowRef.current.filter((flake) => {
        flake.wobble += flake.wobbleSpeed;
        flake.y += flake.vy;
        flake.x += flake.vx + Math.sin(flake.wobble) * 0.5;

        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${flake.opacity})`;
        ctx.fill();

        // Continuous spawning if some leave
        if (flake.y > canvas.height + 10) {
          flake.y = -10;
          flake.x = Math.random() * canvas.width;
          flake.vy = Math.random() * 1.5 + 0.5;
        }

        return true;
      });

      requestAnimationFrame(animate);
    };

    const animationId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  const handleClick = (e: React.MouseEvent) => {
    // Burst of snow at click position
    for (let i = 0; i < 60; i++) {
      snowRef.current.push({
        x: e.clientX,
        y: e.clientY,
        vx: (Math.random() - 0.5) * 10,
        vy: (Math.random() - 0.5) * 10,
        radius: Math.random() * 4 + 1,
        opacity: Math.random() * 0.8 + 0.2,
        wobble: Math.random() * Math.PI * 2,
        wobbleSpeed: Math.random() * 0.1,
      });
    }
  };

  return (
    <div className="animation-page" style={{ position: 'relative', overflow: 'hidden' }}>
      <canvas
        ref={canvasRef}
        onClick={handleClick}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          display: 'block',
        }}
      />
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          pointerEvents: 'none',
          color: '#fff',
          fontSize: '1.5rem',
          fontWeight: 500,
          textShadow: '0 2px 4px rgba(0,0,0,0.5)',
        }}
      >
        Click anywhere for more Snow
      </div>
    </div>
  );
}
