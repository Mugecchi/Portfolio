import { useIntersectionObserver } from "../hooks/use-intersection-observer";
import { cn } from "../lib/utils";

interface AnimatedTextProps {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  delay?: number;
  staggerMs?: number;
}

export function AnimatedText({
  text,
  className,
  as: Tag = "p",
  delay = 0,
  staggerMs = 30,
}: AnimatedTextProps) {
  const { ref, isInView } = useIntersectionObserver({ threshold: 0.5 });

  return (
    <Tag ref={ref} className={cn("inline", className)} aria-label={text}>
      {text.split("").map((char, i) => (
        <span
          key={i}
          className={cn(
            "inline-block transition-all duration-300",
            isInView
              ? "translate-y-0 opacity-100"
              : "translate-y-4 opacity-0",
          )}
          style={{
            transitionDelay: `${delay + i * staggerMs}ms`,
            transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)",
          }}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </Tag>
  );
}
