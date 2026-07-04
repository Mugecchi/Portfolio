import { useEffect, useRef, useState } from "react";
import { cn } from "../lib/utils";

const shapes = [
  { id: 1, size: "h-3 w-3", color: "bg-primary/40", animation: "animate-ping-slow", top: "15%", left: "10%", delay: "0s" },
  { id: 2, size: "h-2 w-2", color: "bg-accent/40", animation: "animate-ping-slow", top: "20%", right: "15%", delay: "-0.5s" },
  { id: 3, size: "h-4 w-4", color: "bg-primary/30", animation: "animate-float", top: "70%", left: "20%", delay: "0s" },
  { id: 4, size: "h-3 w-3", color: "bg-accent/30", animation: "animate-float", top: "65%", right: "25%", delay: "-2s" },
  { id: 5, size: "h-2 w-2", color: "bg-primary/20", animation: "animate-ping-slow", top: "45%", left: "5%", delay: "-1s" },
  { id: 6, size: "h-3 w-3", color: "bg-accent/20", animation: "animate-float", top: "40%", right: "8%", delay: "-1.5s" },
  { id: 7, size: "h-5 w-5", color: "bg-primary/10", animation: "animate-ping-slow", top: "80%", left: "40%", delay: "-2.5s" },
  { id: 8, size: "h-4 w-4", color: "bg-accent/10", animation: "animate-float", top: "10%", left: "60%", delay: "-3s" },
];

export function FrontendShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      setMousePos({ x, y });
    };

    el.addEventListener("mousemove", onMove);
    return () => el.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative mx-auto mt-6 max-w-xl overflow-hidden rounded-2xl border border-border/50 bg-surface/30 p-8 backdrop-blur-sm"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-transform duration-500 ease-out"
        style={{
          transform: `perspective(600px) rotateX(${mousePos.y * -4}deg) rotateY(${mousePos.x * 4}deg)`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
        <div
          className="absolute -inset-full opacity-30 transition-transform duration-700"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, var(--primary) 0%, transparent 60%)",
            transform: `translate(${mousePos.x * 20}px, ${mousePos.y * 20}px)`,
          }}
        />
      </div>

      {shapes.map((s) => (
        <div
          key={s.id}
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute rounded-full transition-transform duration-1000 ease-out",
            s.size,
            s.color,
            s.animation,
          )}
          style={{
            top: s.top,
            left: s.left,
            right: s.right as string | undefined,
            animationDelay: s.delay,
            transform: `translate(${mousePos.x * (8 + s.id * 2)}px, ${mousePos.y * (8 + s.id * 2)}px)`,
          }}
        />
      ))}

      <div
        className="relative text-center transition-transform duration-500 ease-out"
        style={{
          transform: `perspective(600px) rotateX(${mousePos.y * 2}deg) rotateY(${mousePos.x * -2}deg)`,
        }}
      >
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary/80">
          CSS · React · Motion
        </p>
        <p className="mt-3 bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_auto] bg-clip-text text-xl font-bold text-transparent sm:text-2xl animate-gradient-x">
          Frontend craftsmanship in motion
        </p>

        <div className="mt-5 flex items-center justify-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary animate-float" />
            Responsive
          </span>
          <span className="flex items-center gap-1.5">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent animate-float [animation-delay:-1.5s]" />
            Interactive
          </span>
          <span className="flex items-center gap-1.5">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary animate-float [animation-delay:-3s]" />
            Performant
          </span>
        </div>
      </div>
    </div>
  );
}
