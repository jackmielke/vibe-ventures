import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  size: number;
  opacity: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: "gold" | "silver";
}

const GOLD_COLORS = {
  fill: "rgba(255, 215, 100, ",
  glow: "rgba(255, 180, 50, 0.9)",
};

const SILVER_COLORS = {
  fill: "rgba(220, 230, 255, ",
  glow: "rgba(180, 200, 255, 0.9)",
};

export function StarCursorTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const starsRef = useRef<Star[]>([]);
  const mouseRef = useRef({ x: 0, y: 0 });
  const animationRef = useRef<number>();
  const lastSpawnRef = useRef(0);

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

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
      
      const now = Date.now();
      if (now - lastSpawnRef.current > 80) {
        // Spawn 1 star occasionally
        const count = Math.random() > 0.7 ? 1 : 0;
        if (count === 0) {
          lastSpawnRef.current = now;
          return;
        }
        for (let i = 0; i < count; i++) {
          const angle = Math.random() * Math.PI * 2;
          const speed = Math.random() * 0.8 + 0.3;
          starsRef.current.push({
            x: e.clientX + (Math.random() - 0.5) * 16,
            y: e.clientY + (Math.random() - 0.5) * 16,
            size: Math.random() * 4 + 2,
            opacity: Math.random() * 0.5 + 0.5,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 0.5,
            life: 0,
            maxLife: Math.random() * 50 + 40,
            color: Math.random() > 0.5 ? "gold" : "silver",
          });
        }
        lastSpawnRef.current = now;
      }
    };

    const drawStar = (
      ctx: CanvasRenderingContext2D, 
      x: number, 
      y: number, 
      size: number, 
      opacity: number,
      color: "gold" | "silver"
    ) => {
      const colors = color === "gold" ? GOLD_COLORS : SILVER_COLORS;
      
      ctx.save();
      ctx.translate(x, y);
      
      // Draw a 4-point star
      ctx.beginPath();
      for (let i = 0; i < 4; i++) {
        const angle = (i * Math.PI) / 2;
        const outerX = Math.cos(angle) * size;
        const outerY = Math.sin(angle) * size;
        const innerAngle = angle + Math.PI / 4;
        const innerX = Math.cos(innerAngle) * (size * 0.3);
        const innerY = Math.sin(innerAngle) * (size * 0.3);
        
        if (i === 0) {
          ctx.moveTo(outerX, outerY);
        } else {
          ctx.lineTo(outerX, outerY);
        }
        ctx.lineTo(innerX, innerY);
      }
      ctx.closePath();
      
      ctx.fillStyle = `${colors.fill}${opacity})`;
      ctx.shadowColor = colors.glow;
      ctx.shadowBlur = size * 3;
      ctx.fill();
      
      // Add extra glow layer
      ctx.shadowBlur = size * 6;
      ctx.fill();
      
      ctx.restore();
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      starsRef.current = starsRef.current.filter((star) => {
        star.life++;
        star.x += star.vx;
        star.y += star.vy;
        star.vy += 0.015; // gentle gravity
        
        const lifeRatio = star.life / star.maxLife;
        const currentOpacity = star.opacity * (1 - lifeRatio);
        const currentSize = star.size * (1 - lifeRatio * 0.3);
        
        if (currentOpacity > 0.01) {
          drawStar(ctx, star.x, star.y, currentSize, currentOpacity, star.color);
          return true;
        }
        return false;
      });

      // Limit max stars
      if (starsRef.current.length > 15) {
        starsRef.current = starsRef.current.slice(-15);
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", handleMouseMove);
    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handleMouseMove);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-50"
      style={{ mixBlendMode: "screen" }}
    />
  );
}
