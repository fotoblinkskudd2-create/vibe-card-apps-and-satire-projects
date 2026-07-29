import { useEffect, useRef } from 'react';

const COLORS = ['#7cf5c4', '#8ab4ff', '#ffd166', '#ff7ab6', '#c9a2ff'];

/**
 * A canvas burst that fires whenever `trigger` changes. Deliberately not a
 * dependency: 60 lines of particles beat 40 kB of confetti library.
 */
export default function Confetti({ trigger, big = false }) {
  const canvasRef = useRef(null);
  const particles = useRef([]);
  const raf = useRef(0);

  useEffect(() => {
    if (!trigger) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = canvas.offsetWidth * dpr;
    canvas.height = canvas.offsetHeight * dpr;
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = big ? 140 : 60;
    const originX = canvas.offsetWidth / 2;
    const originY = big ? canvas.offsetHeight * 0.35 : canvas.offsetHeight * 0.5;

    for (let i = 0; i < count; i += 1) {
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const speed = (big ? 5 : 3.4) + Math.random() * (big ? 6 : 4);
      particles.current.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2,
        size: 3 + Math.random() * 5,
        spin: (Math.random() - 0.5) * 0.3,
        angle: Math.random() * Math.PI,
        color: COLORS[i % COLORS.length],
        life: 1,
      });
    }

    cancelAnimationFrame(raf.current);
    const tick = () => {
      ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);
      particles.current = particles.current.filter((p) => p.life > 0);

      for (const p of particles.current) {
        p.vy += 0.16;
        p.vx *= 0.99;
        p.x += p.vx;
        p.y += p.vy;
        p.angle += p.spin;
        p.life -= 0.012;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.globalAlpha = Math.max(p.life, 0);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
        ctx.restore();
      }

      if (particles.current.length) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(raf.current);
  }, [trigger, big]);

  return <canvas ref={canvasRef} className="confetti" aria-hidden="true" />;
}
