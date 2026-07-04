import { useEffect, useRef, useState } from "react";

interface ParallaxOptions {
  speed?: number;
  reverse?: boolean;
}

interface ParallaxReturn {
  ref: React.RefObject<HTMLDivElement | null>;
  offset: number;
}

const mql = typeof window !== "undefined"
  ? window.matchMedia("(prefers-reduced-motion: reduce)")
  : null;

function prefersReducedMotion(): boolean {
  return mql?.matches ?? false;
}

export function useParallax({ speed = 0.3, reverse = false }: ParallaxOptions = {}): ParallaxReturn {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const el = ref.current;
    if (!el) return;

    const handleScroll = () => {
      const rect = el.getBoundingClientRect();
      const scrolled = window.innerHeight - rect.top;
      const factor = reverse ? -speed : speed;
      setOffset(scrolled * factor);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [speed, reverse]);

  return { ref, offset };
}
