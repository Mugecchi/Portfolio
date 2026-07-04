import { SectionHeading } from "./SectionHeading";
import { SlideInLeft } from "./animations";
import { stagger } from "../lib/animation";

const experience = [
	{
		role: "Full Stack Developer",
		company: "Local Government of Cauayan City",
		period: "2025 — Present",
		description:
			"Contributing to internal and public-facing systems, with a focus on maintainability, user experience, and reliable delivery.",
	},
];

export function Experience() {
	return (
		<section id="experience" className="relative py-24">
			<div className="mx-auto max-w-4xl px-6">
				<SectionHeading
					eyebrow="Journey"
					title="Where I've worked"
					description="Hands-on experience delivering real-world applications and continuous product improvements."
				/>

				<ol className="relative mt-16 border-l border-border pl-8">
					{experience.map((e, i) => (
						<li key={e.role} className="relative pb-12 last:pb-0">
							<span className="absolute -left-[37px] top-1 grid h-4 w-4 place-items-center rounded-full border border-primary/40 bg-background">
								<span className="h-2 w-2 rounded-full bg-primary shadow-glow" />
							</span>

							<SlideInLeft delay={stagger(i, 150)}>
								<div className="rounded-2xl border border-border bg-card p-6 card-hover">
									<div className="flex flex-wrap items-baseline justify-between gap-2">
										<h3 className="text-lg font-semibold">
											{e.role}{" "}
											<span className="text-muted-foreground">· {e.company}</span>
										</h3>
										<span className="font-mono text-xs text-primary">
											{e.period}
										</span>
									</div>
									<p className="mt-3 text-sm text-muted-foreground">
										{e.description}
									</p>
								</div>
							</SlideInLeft>

							{i === 0 && (
								<span className="absolute -left-[34px] top-3 h-3 w-3 animate-ping-slow rounded-full bg-primary/60" />
							)}
						</li>
					))}
				</ol>
			</div>
		</section>
	);
}
