'use client';

import { useEffect, useRef } from 'react';

interface Leaf {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rotation: number;
  rotationSpeed: number;
  wobble: number;
  wobbleSpeed: number;
  scale: number;
  size: number;
  color: string;
  type: 'oak' | 'maple';
  tumblePhase: number;
  tumbleSpeed: number;
}

export default function LeavesPage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const leavesRef = useRef<Leaf[]>([]);
  const windRef = useRef(0);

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

    const leafColors = [
      '#e07a5f', // Burnt Sienna
      '#f2cc8f', // Wheat
      '#81b29a', // Sage (Fading)
      '#bc4749', // Deep Red
      '#f4a261', // Sandy Orange
      '#588157', // Forest
    ];

    const createLeaf = (x: number, y: number, isBurst = false): Leaf => {
      const type = Math.random() > 0.5 ? 'oak' : 'maple';
      return {
        x,
        y,
        vx: (Math.random() - 0.5) * (isBurst ? 15 : 4),
        vy: isBurst ? (Math.random() - 0.5) * 15 : Math.random() * 2 + 1.5, // slightly faster fall
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.1, // more rotation
        wobble: Math.random() * Math.PI * 2,
        wobbleSpeed: Math.random() * 0.05 + 0.02,
        scale: Math.random() * 0.3 + 0.8,
        size: Math.random() * 10 + 30, // more consistent size
        color: leafColors[Math.floor(Math.random() * leafColors.length)],
        type,
        tumblePhase: Math.random() * Math.PI * 2,
        tumbleSpeed: Math.random() * 0.12 + 0.08, // faster tumbling
      };
    };

    // Auto-spawn loop for a lush forest feel
    const spawnTimer = setInterval(() => {
      if (leavesRef.current.length < 150) { // even more leaves
        leavesRef.current.push(createLeaf(Math.random() * canvas.width, -100));
      }
    }, 120);

    const drawOak = (ctx: CanvasRenderingContext2D, s: number) => {
      ctx.beginPath();
      ctx.moveTo(0, -s);
      ctx.bezierCurveTo(s/1.5, -s, s, -s/2.5, s/1.8, 0);
      ctx.bezierCurveTo(s, s/2.5, s/1.5, s, 0, s*0.9);
      ctx.bezierCurveTo(-s/1.5, s, -s, s/2.5, -s/1.8, 0);
      ctx.bezierCurveTo(-s, -s/2.5, -s/1.5, -s, 0, -s);
      ctx.fill();
      // Organic vein
      ctx.beginPath();
      ctx.moveTo(0, -s*0.85);
      ctx.lineTo(0, s*0.9);
      ctx.strokeStyle = 'rgba(0,0,0,0.2)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    };

    const drawMaple = (ctx: CanvasRenderingContext2D, s: number) => {
      ctx.beginPath();
      ctx.moveTo(0, -s);
      ctx.lineTo(s*0.4, -s*0.5);
      ctx.lineTo(s*1.1, -s*0.2);
      ctx.lineTo(s*0.6, s*0.3);
      ctx.lineTo(s*0.9, s*0.9);
      ctx.lineTo(0, s*0.6);
      ctx.lineTo(-s*0.9, s*0.9);
      ctx.lineTo(-s*0.6, s*0.3);
      ctx.lineTo(-s*1.1, -s*0.2);
      ctx.lineTo(-s*0.4, -s*0.5);
      ctx.closePath();
      ctx.fill();
      // Vein
      ctx.beginPath();
      ctx.moveTo(0, -s*0.7);
      ctx.lineTo(0, s*0.6);
      ctx.strokeStyle = 'rgba(0,0,0,0.2)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Dynamic Wind Gusts
      windRef.current += 0.01;
      const currentWind = Math.sin(windRef.current) * 2;

      leavesRef.current = leavesRef.current.filter(leaf => {
        leaf.tumblePhase += leaf.tumbleSpeed;
        leaf.wobble += leaf.wobbleSpeed;
        
        // Advanced Physics
        leaf.y += leaf.vy + Math.cos(leaf.wobble) * 1.5;
        leaf.x += currentWind + (Math.sin(leaf.wobble) * 2);
        leaf.rotation += leaf.rotationSpeed;

        ctx.save();
        ctx.translate(leaf.x, leaf.y);
        ctx.rotate(leaf.rotation);
        
        // 3D Flip/Tumble effect
        const verticalScale = Math.sin(leaf.tumblePhase);
        ctx.scale(leaf.scale, leaf.scale * verticalScale);

        ctx.fillStyle = leaf.color;
        ctx.shadowColor = 'rgba(0,0,0,0.1)';
        ctx.shadowBlur = 5;
        ctx.shadowOffsetY = 3;

        if (leaf.type === 'oak') drawOak(ctx, leaf.size);
        else drawMaple(ctx, leaf.size);

        ctx.restore();

        return leaf.y < canvas.height + 100 && leaf.x > -200 && leaf.x < canvas.width + 200;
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
    // Massive "gust" of leaves
    for (let i = 0; i < 40; i++) {
        const x = e.clientX + (Math.random() - 0.5) * 100;
        const y = e.clientY + (Math.random() - 0.5) * 100;
        
        const type = Math.random() > 0.5 ? 'oak' : 'maple';
        leavesRef.current.push({
            x, y,
            vx: (Math.random() - 0.5) * 20,
            vy: (Math.random() - 0.5) * 20,
            rotation: Math.random() * Math.PI * 2,
            rotationSpeed: (Math.random() - 0.5) * 0.2,
            wobble: Math.random() * Math.PI * 2,
            wobbleSpeed: 0.1,
            scale: Math.random() * 0.4 + 0.8,
            size: Math.random() * 15 + 20,
            color: ['#e07a5f', '#f2cc8f', '#bc4749', '#f4a261'][Math.floor(Math.random()*4)],
            type,
            tumblePhase: Math.random() * Math.PI * 2,
            tumbleSpeed: 0.15
        });
    }
  };

  return (
    <div className="animation-page" style={{ position: 'relative', background: '#fff', overflow: 'hidden' }}>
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
        <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🍂</div>
        Click for an Autumn Gust
      </div>
    </div>
  );
}
