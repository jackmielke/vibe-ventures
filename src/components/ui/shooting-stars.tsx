import { useEffect, useRef } from "react";

interface ShootingStar {
  x: number;
  y: number;
  length: number;
  speed: number;
  opacity: number;
  angle: number;
}

export function ShootingStars({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const starsRef = useRef<ShootingStar[]>([]);
  const animationRef = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const createStar = (): ShootingStar => ({
      x: Math.random() * canvas.width * 1.5,
      y: -20,
      length: Math.random() * 80 + 40,
      speed: Math.random() * 3 + 2,
      opacity: Math.random() * 0.5 + 0.3,
      angle: (Math.PI / 4) + (Math.random() * 0.2 - 0.1), // ~45 degrees with slight variation
    });

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Spawn new stars occasionally (reduced frequency)
      if (Math.random() < 0.007 && starsRef.current.length < 3) {
        starsRef.current.push(createStar());
      }

      starsRef.current = starsRef.current.filter((star) => {
        // Update position
        star.x -= Math.cos(star.angle) * star.speed;
        star.y += Math.sin(star.angle) * star.speed;

        // Draw the shooting star
        const gradient = ctx.createLinearGradient(
          star.x,
          star.y,
          star.x + Math.cos(star.angle) * star.length,
          star.y - Math.sin(star.angle) * star.length
        );
        gradient.addColorStop(0, `rgba(120, 220, 232, ${star.opacity})`);
        gradient.addColorStop(0.3, `rgba(167, 139, 250, ${star.opacity * 0.6})`);
        gradient.addColorStop(1, "rgba(255, 255, 255, 0)");

        ctx.beginPath();
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 2;
        ctx.moveTo(star.x, star.y);
        ctx.lineTo(
          star.x + Math.cos(star.angle) * star.length,
          star.y - Math.sin(star.angle) * star.length
        );
        ctx.stroke();

        // Add a small glow at the head
        ctx.beginPath();
        ctx.arc(star.x, star.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
        ctx.fill();

        // Remove if off screen
        return star.y < canvas.height + 50 && star.x > -50;
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`fixed inset-0 pointer-events-none ${className}`}
      style={{ zIndex: 0 }}
    />
  );
}
