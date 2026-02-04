'use client';

import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  color: string;
  size: number;
  friction: number;
  gravity: number;
  flicker: boolean;
}

interface Rocket {
  x: number;
  y: number;
  targetY: number;
  vx: number;
  vy: number;
  color: string;
  exploded: boolean;
}

export default function FireworksPage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rocketsRef = useRef<Rocket[]>([]);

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

    const colors = ['#ff4444', '#ffaa44', '#ffff44', '#44ff44', '#44aaff', '#aa44ff', '#ffffff'];

    const createExplosion = (x: number, y: number, color: string) => {
      const particleCount = 100 + Math.random() * 50;
      const isWillow = Math.random() > 0.7;

      for (let i = 0; i < particleCount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = isWillow ? Math.random() * 4 + 2 : Math.random() * 8 + 2;
        particlesRef.current.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: isWillow ? 0.01 + Math.random() * 0.01 : 0.015 + Math.random() * 0.02,
          color,
          size: Math.random() * 2 + 1,
          friction: isWillow ? 0.98 : 0.95,
          gravity: isWillow ? 0.15 : 0.2,
          flicker: Math.random() > 0.5
        });
      }
    };

    const createRocket = (x?: number, targetY?: number) => {
      const startX = x ?? (0.2 + Math.random() * 0.6) * canvas.width;
      const tY = targetY ?? (0.1 + Math.random() * 0.4) * canvas.height;
      rocketsRef.current.push({
        x: startX,
        y: canvas.height,
        targetY: tY,
        vx: (Math.random() - 0.5) * 2,
        vy: -(Math.random() * 5 + 8),
        color: colors[Math.floor(Math.random() * colors.length)],
        exploded: false
      });
    };

    // Auto-launch loop - many more fireworks at once
    const launchInterval = setInterval(() => {
      // Launch up to 5 simultaneous rockets if density is low
      if (rocketsRef.current.length < 8) {
        const count = Math.floor(Math.random() * 2) + 2; // 2 to 3 at a time
        for (let i = 0; i < count; i++) {
          createRocket();
        }
      }
    }, 1200);

    const animate = () => {
      // Semi-transparent overlay for trails
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = 'rgba(0, 4, 40, 0.15)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.globalCompositeOperation = 'lighter';

      // Update Rockets
      rocketsRef.current = rocketsRef.current.filter(rocket => {
        rocket.x += rocket.vx;
        rocket.y += rocket.vy;
        rocket.vy += 0.1; // gravity

        // Draw trail/fuse
        ctx.beginPath();
        ctx.arc(rocket.x, rocket.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = rocket.color;
        ctx.fill();

        if (rocket.vy >= 0 || rocket.y <= rocket.targetY) {
          createExplosion(rocket.x, rocket.y, rocket.color);
          return false;
        }
        return true;
      });

      // Update Particles
      particlesRef.current = particlesRef.current.filter(p => {
        p.vx *= p.friction;
        p.vy *= p.friction;
        p.vy += p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;

        if (p.alpha <= 0) return false;

        const flickerAlpha = p.flicker ? (Math.random() > 0.2 ? p.alpha : 0) : p.alpha;
        
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = flickerAlpha;
        ctx.fill();
        ctx.globalAlpha = 1;

        return true;
      });

      requestAnimationFrame(animate);
    };

    const animationId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', handleResize);
      clearInterval(launchInterval);
      cancelAnimationFrame(animationId);
    };
  }, []);

  const handleClick = (e: React.MouseEvent) => {
    // Launch a SALVO of rockets to click position area
    const baseX = e.clientX;
    const baseY = e.clientY;
    
    const colors = ['#ff4444', '#ffaa44', '#ffff44', '#44ff44', '#44aaff', '#aa44ff', '#ffffff'];
    
    // 3-rocket grand salvo
    for (let i = 0; i < 3; i++) {
      const offsetX = (i - 1) * 30; // slight spread
      rocketsRef.current.push({
        x: baseX + offsetX,
        y: window.innerHeight,
        targetY: baseY + (Math.random() - 0.5) * 50,
        vx: (Math.random() - 0.5) * 1,
        vy: -14 - Math.random() * 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        exploded: false
      });
    }
  };

  return (
    <div className="animation-page" style={{ position: 'relative', background: '#000428' }}>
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
      <div style={{ position: 'relative', zIndex: 1, pointerEvents: 'none', color: '#fff', textAlign: 'center' }}>
        <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🎆</div>
        Click anywhere to launch a rocket
      </div>
    </div>
  );
}
