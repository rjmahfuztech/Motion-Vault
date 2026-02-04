'use client';

import { useEffect, useRef } from 'react';

interface ClapHand {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  emoji: string;
  bouncePhase: number;
  bounceSpeed: number;
  scale: number;
  rotation: number;
  opacity: number;
}

export default function ClappingPage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const handsRef = useRef<ClapHand[]>([]);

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

    const emojis = ['👏', '👏🏻', '👏🏼', '👏🏽', '👏🏾', '👏🏿'];

    const createHand = (x: number, y: number, isBurst = false) => {
      return {
        id: Math.random(),
        x,
        y: isBurst ? y : canvas.height + 50,
        vx: (Math.random() - 0.5) * (isBurst ? 6 : 2),
        vy: isBurst ? (Math.random() - 0.5) * 6 : -Math.random() * 2 - 1.5,
        emoji: emojis[Math.floor(Math.random() * emojis.length)],
        bouncePhase: Math.random() * Math.PI * 2,
        bounceSpeed: 0.1 + Math.random() * 0.1,
        scale: isBurst ? 0.8 : 1,
        rotation: (Math.random() - 0.5) * 0.4,
        opacity: 1,
      };
    };

    // Auto-spawn loop
    const spawnInterval = setInterval(() => {
      if (handsRef.current.length < 50) {
        handsRef.current.push(createHand(Math.random() * canvas.width, canvas.height + 50));
      }
    }, 600);

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      handsRef.current = handsRef.current.filter((hand) => {
        hand.y += hand.vy;
        hand.x += hand.vx + Math.sin(hand.bouncePhase) * 0.5;
        hand.bouncePhase += hand.bounceSpeed;
        
        // Rhythmic scaling
        const pulse = 1 + Math.abs(Math.sin(hand.bouncePhase)) * 0.4;
        const currentScale = hand.scale * pulse;

        if (hand.y < -100) return false;

        ctx.save();
        ctx.translate(hand.x, hand.y);
        ctx.rotate(hand.rotation);
        ctx.scale(currentScale, currentScale);
        ctx.font = '50px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        
        // Shadow for premium look
        ctx.shadowBlur = 10;
        ctx.shadowColor = 'rgba(0,0,0,0.1)';
        
        ctx.fillText(hand.emoji, 0, 0);
        ctx.restore();

        return true;
      });

      requestAnimationFrame(animate);
    };

    const animationId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', handleResize);
      clearInterval(spawnInterval);
      cancelAnimationFrame(animationId);
    };
  }, []);

  const handleClick = (e: React.MouseEvent) => {
    const emojis = ['👏', '👏🏻', '👏🏼', '👏🏽', '👏🏾', '👏🏿'];
    // Multi-color celebratory burst
    for (let i = 0; i < 15; i++) {
        const x = e.clientX + (Math.random() - 0.5) * 100;
        const y = e.clientY + (Math.random() - 0.5) * 100;
        
        handsRef.current.push({
            id: Math.random(),
            x,
            y,
            vx: (Math.random() - 0.5) * 10,
            vy: (Math.random() - 0.5) * 10,
            emoji: emojis[Math.floor(Math.random() * emojis.length)],
            bouncePhase: Math.random() * Math.PI * 2,
            bounceSpeed: 0.2,
            scale: 0.8,
            rotation: (Math.random() - 0.5) * 1,
            opacity: 1,
        });
    }
  };

  return (
    <div className="animation-page" style={{ background: '#ffffff', overflow: 'hidden' }}>
      <canvas
        ref={canvasRef}
        onClick={handleClick}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          cursor: 'pointer'
        }}
      />
      <div style={{ position: 'relative', zIndex: 1, pointerEvents: 'none', textAlign: 'center' }}>
        <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🌍</div>
        Click for a Diverse Celebration
      </div>
    </div>
  );
}
