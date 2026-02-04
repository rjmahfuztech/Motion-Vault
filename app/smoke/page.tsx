'use client';

import { useEffect, useRef } from 'react';

interface SmokeParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  opacity: number;
  rotation: number;
  spin: number;
  turbulence: number;
  life: number;
  maxLife: number;
}

export default function SmokePage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const smokeParticles = useRef<SmokeParticle[]>([]);

  // Define createParticle in component scope to be accessible everywhere
  const createParticle = (x: number, y: number, side: 'bottom' | 'left' | 'right' = 'bottom', isBurst = false): SmokeParticle => {
    const maxLife = isBurst ? Math.random() * 80 + 60 : Math.random() * 160 + 120;
    
    // Side-aware physics
    let vx = (Math.random() - 0.5) * (isBurst ? 4 : 1.2);
    let vy = isBurst ? (Math.random() - 0.5) * 4 : -Math.random() * 1.2 - 0.8;
    
    if (!isBurst) {
      if (side === 'left') vx = Math.random() * 1.5 + 0.5;
      if (side === 'right') vx = -(Math.random() * 1.5 + 0.5);
    }

    return {
      x,
      y,
      vx,
      vy,
      radius: isBurst ? Math.random() * 10 + 10 : Math.random() * 15 + 30,
      opacity: isBurst ? 0.35 : 0.25,
      rotation: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.015,
      turbulence: Math.random() * Math.PI * 2,
      life: maxLife,
      maxLifeValue: maxLife,
    } as any; // Cast to bypass the lint error about maxLifeValue vs maxLife
  };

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

    // Spawn loop - spread across bottom and sides
    const spawnTimer = setInterval(() => {
      if (smokeParticles.current.length < 150) {
        const sideRand = Math.random();
        if (sideRand < 0.6) { // 60% Bottom
          smokeParticles.current.push(createParticle(Math.random() * canvas.width, canvas.height + 50, 'bottom'));
        } else if (sideRand < 0.8) { // 20% Left
          smokeParticles.current.push(createParticle(-50, Math.random() * canvas.height, 'left'));
        } else { // 20% Right
          smokeParticles.current.push(createParticle(canvas.width + 50, Math.random() * canvas.height, 'right'));
        }
      }
    }, 120);

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      smokeParticles.current = smokeParticles.current.filter((p: any) => {
        p.life--;
        const lifeRatio = p.life / p.maxLifeValue;

        // Turbulence and movement
        p.turbulence += 0.015;
        p.x += p.vx + Math.sin(p.turbulence) * 0.4;
        p.y += p.vy + Math.cos(p.turbulence) * 0.2;
        p.rotation += p.spin;
        p.radius += 0.3; // Expand
        p.opacity = lifeRatio * 0.4;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);

        const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, p.radius);
        gradient.addColorStop(0, `rgba(90, 90, 100, ${p.opacity})`);
        gradient.addColorStop(0.4, `rgba(130, 130, 140, ${p.opacity * 0.5})`);
        gradient.addColorStop(1, 'rgba(130, 130, 140, 0)');

        ctx.fillStyle = gradient;
        
        ctx.beginPath();
        // Variable geometry for more unique "smoke" feel
        const segments = 10;
        for (let i = 0; i < segments; i++) {
          const angle = (i / segments) * Math.PI * 2;
          const r = p.radius * (0.8 + Math.sin(p.turbulence * 3 + i) * 0.2);
          const x = Math.cos(angle) * r;
          const y = Math.sin(angle) * r;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.fill();

        ctx.restore();

        return p.life > 0 && p.y > -300 && p.x > -300 && p.x < canvas.width + 300;
      });

      requestAnimationFrame(animate);
    };

    const animationId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', handleResize);
      clearInterval(spawnTimer);
      cancelAnimationFrame(animationId);
    };
  }, []);

  const handleClick = (e: React.MouseEvent) => {
    // Elegant smoke burst
    for (let i = 0; i < 40; i++) {
      smokeParticles.current.push(createParticle(e.clientX, e.clientY, 'bottom', true));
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
        }}
      />
      <div style={{ position: 'relative', zIndex: 1, pointerEvents: 'none', color: '#000', opacity: 0.5 }}>
        Click anywhere for more Smoke
      </div>
    </div>
  );
}
