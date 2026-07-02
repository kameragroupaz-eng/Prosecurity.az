import React, { useEffect, useRef } from 'react';

export const ParticlesBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Track particles
    const particlesCount = Math.min(60, Math.floor((width * height) / 25000));
    const particles: {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      alpha: number;
      alphaSpeed: number;
      isBokeh: boolean;
    }[] = [];

    const createParticle = (isInitial = false) => {
      const isBokeh = Math.random() > 0.7;
      return {
        x: Math.random() * width,
        y: isInitial ? Math.random() * height : height + 20,
        size: isBokeh ? Math.random() * 15 + 6 : Math.random() * 2 + 0.5,
        speedX: Math.random() * 0.2 - 0.1,
        speedY: isBokeh ? -(Math.random() * 0.15 + 0.05) : -(Math.random() * 0.5 + 0.2), // float upwards
        alpha: isBokeh ? Math.random() * 0.12 + 0.02 : Math.random() * 0.6 + 0.1,
        alphaSpeed: Math.random() * 0.004 + 0.001,
        isBokeh
      };
    };

    // Populate particles
    for (let i = 0; i < particlesCount; i++) {
      particles.push(createParticle(true));
    }

    const resizeHandler = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resizeHandler);

    // Draw and update
    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p, idx) => {
        p.x += p.speedX;
        p.y += p.speedY;
        p.alpha += p.alphaSpeed;

        // Fade in and out effect
        if (p.alpha > (p.isBokeh ? 0.15 : 0.7) || p.alpha < 0.01) {
          p.alphaSpeed = -p.alphaSpeed;
        }

        // Draw particle with golden glowing theme
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        if (p.isBokeh) {
          ctx.fillStyle = `rgba(245, 158, 11, ${Math.max(0.01, p.alpha)})`; // Amber-500
          ctx.shadowBlur = p.size * 0.8;
          ctx.shadowColor = 'rgba(245, 158, 11, 0.2)';
        } else {
          ctx.fillStyle = `rgba(251, 191, 36, ${Math.max(0.01, p.alpha)})`; // Amber-400
          ctx.shadowBlur = p.size * 2.5;
          ctx.shadowColor = '#fbbf24';
        }
        ctx.fill();

        // If particle moves off the top screen, reset at the bottom
        if (p.y < -20 || p.x < -20 || p.x > width + 20) {
          particles[idx] = createParticle(false);
        }
      });

      // Clear shadow effects for performance
      ctx.shadowBlur = 0;

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resizeHandler);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 0.65 }}
    />
  );
};
