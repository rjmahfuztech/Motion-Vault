'use client';

import { useEffect, useState } from 'react';
import Particles, { initParticlesEngine } from '@tsparticles/react';
import { loadSlim } from '@tsparticles/slim';
import type { Engine, ISourceOptions } from '@tsparticles/engine';

export default function StarsPage() {
  const [init, setInit] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine: Engine) => {
      await loadSlim(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  const particlesOptions: ISourceOptions = {
    background: {
      color: '#00040a',
    },
    fpsLimit: 120,
    interactivity: {
      events: {
        onClick: {
          enable: true,
          mode: 'push',
        },
      },
      modes: {
        push: {
          quantity: 60,
        },
      },
    },
    particles: {
      color: {
        value: ['#FFFFFF', '#FFFACD', '#FFE135'],
      },
      move: {
        direction: 'none',
        enable: true,
        outModes: {
          default: 'out',
        },
        random: true,
        speed: { min: 0.5, max: 2.5 }, // slowed down for cinematic feel
        straight: false,
      },
      number: {
        density: {
          enable: true,
        },
        value: 150,
      },
      opacity: {
        value: { min: 0.3, max: 1 },
        animation: {
          enable: true,
          speed: 1,
          sync: false,
        },
      },
      shape: {
        type: 'star',
        options: {
          star: {
            sides: 5,
          },
        },
      },
      size: {
        value: { min: 1, max: 4 },
      },
    },
    emitters: [
      {
        direction: 'right',
        rate: {
          delay: 2,
          quantity: 1,
        },
        position: {
          x: -10,
          y: { min: 0, max: 50 },
        },
        particles: {
          move: {
            speed: 20,
            straight: true,
            trail: {
              enable: true,
              fillColor: '#00040a',
              length: 10,
            },
          },
          size: {
            value: { min: 4, max: 8 },
          },
          opacity: {
            value: 1,
          },
        },
      },
      {
        direction: 'bottom-right',
        rate: {
          delay: 4,
          quantity: 1,
        },
        position: {
          x: { min: 0, max: 50 },
          y: -10,
        },
        particles: {
          move: {
            speed: 15,
            straight: true,
            trail: {
              enable: true,
              fillColor: '#00040a',
              length: 15,
            },
          },
          size: {
            value: { min: 3, max: 6 },
          },
        },
      },
    ],
    detectRetina: true,
  };

  if (!init) return null;

  return (
    <div
      className="animation-page"
      style={{
        position: 'relative',
        background: '#00040a',
        width: '100vw',
        height: '100vh',
        cursor: 'pointer',
        overflow: 'hidden',
      }}
    >
      <Particles id="tsparticles" options={particlesOptions} />
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          zIndex: 1,
          pointerEvents: 'none',
          color: '#ffffff',
          fontSize: '1rem',
          fontWeight: 300,
          letterSpacing: '0.1rem',
          textTransform: 'uppercase',
          opacity: 0.6,
          textAlign: 'center',
          userSelect: 'none',
        }}
      >
        Click anywhere for a Supernova
      </div>
    </div>
  );
}
