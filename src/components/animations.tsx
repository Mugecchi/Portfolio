import type { ReactNode } from "react";
import { useIntersectionObserver } from "../hooks/use-intersection-observer";
import { cn } from "../lib/utils";
import type { AnimationVariant } from "../lib/animation";
import { animationClass } from "../lib/animation";

interface AnimationWrapperProps {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "article" | "span";
  delay?: number;
}

function AnimationWrapper({
  children,
  className,
  as: Tag = "div",
  variant,
  delay = 0,
}: AnimationWrapperProps & { variant: AnimationVariant }) {
  const { ref, isInView } = useIntersectionObserver();

  return (
    <Tag
      ref={ref}
      className={cn(
        isInView ? animationClass[variant] : "opacity-0",
        className,
      )}
      style={{ animationDelay: delay ? `${delay}ms` : undefined, animationFillMode: "both" }}
    >
      {children}
    </Tag>
  );
}

export function FadeIn(props: AnimationWrapperProps) {
  return <AnimationWrapper {...props} variant="fade-in" />;
}

export function SlideUp(props: AnimationWrapperProps) {
  return <AnimationWrapper {...props} variant="fade-in-up" />;
}

export function SlideDown(props: AnimationWrapperProps) {
  return <AnimationWrapper {...props} variant="fade-in-down" />;
}

export function ScaleIn(props: AnimationWrapperProps) {
  return <AnimationWrapper {...props} variant="scale-in" />;
}

export function SlideInLeft(props: AnimationWrapperProps) {
  return <AnimationWrapper {...props} variant="slide-in-left" />;
}

export function SlideInRight(props: AnimationWrapperProps) {
  return <AnimationWrapper {...props} variant="slide-in-right" />;
}

interface StaggerContainerProps {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "article" | "span";
}

export function StaggerContainer({
  children,
  className,
  as: Tag = "div",
}: StaggerContainerProps) {
  return <Tag className={className}>{children}</Tag>;
}
