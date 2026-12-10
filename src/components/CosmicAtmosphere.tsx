import { useEffect, useRef } from 'react';

interface StarPoint {
  x: number;
  y: number;
  r: number;
  phase: number;
  speed: number;
}

export default function CosmicAtmosphere() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let t = 0;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const stars: StarPoint[] = Array.from({ length: 85 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.7 + Math.random() * 1.6,
      phase: Math.random() * Math.PI * 2,
      speed: 0.015 + Math.random() * 0.025,
    }));

    // Fixed constellation nodes (normalized 0..1)
    const constellationA = [
      { x: 0.34, y: 0.14 },
      { x: 0.40, y: 0.19 },
      { x: 0.46, y: 0.15 },
      { x: 0.52, y: 0.22 },
      { x: 0.48, y: 0.29 },
    ];
    const constellationB = [
      { x: 0.62, y: 0.72 },
      { x: 0.68, y: 0.78 },
      { x: 0.75, y: 0.74 },
      { x: 0.81, y: 0.81 },
    ];

    const draw = () => {
      t += 0.012;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // 1. Twinkling Stars
      for (const s of stars) {
        const alpha = 0.25 + 0.65 * Math.abs(Math.sin(t * 2 + s.phase));
        ctx.beginPath();
        ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(253, 230, 138, ${alpha.toFixed(2)})`;
        ctx.fill();
      }

      // 2. Constellations (Lines + Bright Nodes)
      const drawConstellation = (pts: { x: number; y: number }[]) => {
        ctx.beginPath();
        pts.forEach((p, idx) => {
          if (idx === 0) ctx.moveTo(p.x * w, p.y * h);
          else ctx.lineTo(p.x * w, p.y * h);
        });
        ctx.strokeStyle = 'rgba(255, 179, 92, 0.24)';
        ctx.lineWidth = 1;
        ctx.stroke();

        pts.forEach((p) => {
          ctx.beginPath();
          ctx.arc(p.x * w, p.y * h, 2.5, 0, Math.PI * 2);
          ctx.fillStyle = '#FDE68A';
          ctx.fill();
        });
      };
      drawConstellation(constellationA);
      drawConstellation(constellationB);

      // 3. Glowing Sun (Surya) top-center-right
      const sunX = w * 0.48;
      const sunY = h * 0.16;
      const sunGlow = ctx.createRadialGradient(sunX, sunY, 4, sunX, sunY, 38);
      sunGlow.addColorStop(0, 'rgba(255, 180, 60, 0.95)');
      sunGlow.addColorStop(0.45, 'rgba(255, 153, 51, 0.35)');
      sunGlow.addColorStop(1, 'rgba(255, 153, 51, 0)');
      ctx.fillStyle = sunGlow;
      ctx.beginPath();
      ctx.arc(sunX, sunY, 38, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.arc(sunX, sunY, 10, 0, Math.PI * 2);
      ctx.fillStyle = '#FF9933';
      ctx.fill();

      // 4. Crescent Moon (Chandra) bottom-center-left
      const moonX = w * 0.38;
      const moonY = h * 0.80;
      ctx.save();
      ctx.beginPath();
      ctx.arc(moonX, moonY, 13, 0, Math.PI * 2);
      ctx.fillStyle = '#FDE68A';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(moonX + 5, moonY - 3, 11, 0, Math.PI * 2);
      ctx.fillStyle = '#120A07';
      ctx.fill();
      ctx.restore();

      // 5. Rahu (☊) & Ketu (☋) Lunar Nodes along subtle orbital ellipse
      const rahuX = w * 0.28 + Math.cos(t * 0.6) * 28;
      const rahuY = h * 0.22 + Math.sin(t * 0.6) * 14;
      const ketuX = w * 0.56 + Math.cos(t * 0.6 + Math.PI) * 28;
      const ketuY = h * 0.78 + Math.sin(t * 0.6 + Math.PI) * 14;

      ctx.font = '600 11px Manrope, sans-serif';
      ctx.fillStyle = 'rgba(147, 197, 253, 0.85)';
      ctx.fillText('☊ RAHU', rahuX, rahuY);
      ctx.fillStyle = 'rgba(253, 186, 116, 0.85)';
      ctx.fillText('☋ KETU', ketuX, ketuY);

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      data-testid="cinematic-atmosphere"
      className="pointer-events-none fixed inset-0 z-[1] w-full h-full opacity-90"
      aria-hidden="true"
    />
  );
}
