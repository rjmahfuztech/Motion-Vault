'use client';

import { useEffect, useRef } from 'react';

interface Gift {
  x: number;
  y: number;
  vx: number;
  vy: number;
  emoji: string;
  bounces: number;
  scale: number;
}

export default function GiftsPage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const giftsRef = useRef<Gift[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const emojis = ['🎁', '🎈'];

    // Automatic loop - spawn gifts from top
    const spawnInterval = setInterval(() => {
      giftsRef.current.push({
        x: Math.random() * canvas.width,
        y: -50,
        vx: (Math.random() - 0.5) * 3,
        vy: 0,
        emoji: emojis[Math.floor(Math.random() * emojis.length)],
        bounces: 0,
        scale: 1
      });
    }, 500);

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.font = '50px Arial';

      giftsRef.current = giftsRef.current.filter(gift => {
        gift.vy += 0.5; // gravity
        gift.y += gift.vy;
        gift.x += gift.vx;

        // Bounce off floor
        if (gift.y >= canvas.height - 50) {
          gift.y = canvas.height - 50;
          gift.vy *= -0.7; // bounce with energy loss
          gift.bounces++;
          
          // Pop animation on bounce
          gift.scale = 1.5;
        }

        // Return scale to normal
        gift.scale += (1 - gift.scale) * 0.1;

        // Bounce off walls
        if (gift.x <= 0 || gift.x >= canvas.width) {
          gift.vx *= -1;
        }

        ctx.save();
        ctx.translate(gift.x, gift.y);
        ctx.scale(gift.scale, gift.scale);
        ctx.fillText(gift.emoji, -25, 25);
        ctx.restore();

        return gift.bounces < 5;
      });

      requestAnimationFrame(animate);
    };

    animate();

    return () => clearInterval(spawnInterval);
  }, []);

  const handleClick = (e: React.MouseEvent) => {
    const emojis = ['🎁', '🎈'];
    
    // Massive burst at click position
    for (let i = 0; i < 30; i++) {
      giftsRef.current.push({
        x: e.clientX,
        y: e.clientY,
        vx: (Math.random() - 0.5) * 15,
        vy: (Math.random() - 0.5) * 15 - 5,
        emoji: emojis[Math.floor(Math.random() * emojis.length)],
        bounces: 0,
        scale: 1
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
        Click anywhere for more Gifts
      </div>
    </>
  );
}
