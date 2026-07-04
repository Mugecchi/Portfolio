export function stagger(index: number, baseDelay = 80): number {
  return index * baseDelay;
}

export function getAnimationProps(
  animation: string,
  delayMs?: number,
): React.CSSProperties {
  return {
    animation,
    animationDelay: delayMs ? `${delayMs}ms` : undefined,
    animationFillMode: "both",
  };
}

export type AnimationVariant =
  | "fade-in"
  | "fade-in-up"
  | "fade-in-down"
  | "scale-in"
  | "slide-in-left"
  | "slide-in-right";

export const animationClass: Record<AnimationVariant, string> = {
  "fade-in": "animate-fade-in",
  "fade-in-up": "animate-fade-in-up",
  "fade-in-down": "animate-fade-in-down",
  "scale-in": "animate-scale-in",
  "slide-in-left": "animate-slide-in-left",
  "slide-in-right": "animate-slide-in-right",
};

export { cn } from "./utils";
