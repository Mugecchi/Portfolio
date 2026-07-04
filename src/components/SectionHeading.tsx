import { SlideUp } from "./animations";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "items-center text-center" : "items-start text-left";
  return (
    <SlideUp>
      <div className={`mx-auto flex max-w-2xl flex-col gap-4 ${alignment}`}>
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
          {eyebrow}
        </span>
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">{title}</h2>
        {description && <p className="text-base text-muted-foreground">{description}</p>}
      </div>
    </SlideUp>
  );
}
