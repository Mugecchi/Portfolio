import { SectionHeading } from "./SectionHeading";
import { SlideUp } from "./animations";
import { stagger } from "../lib/animation";

const groups = [
	{
		title: "Frontend",
		skills: [
			"React",
			"TypeScript",
			"Vite",
			"TanStack",
			"Tailwind CSS",
			"Shadcn UI",
		],
	},
	{
		title: "Backend and Data",
		skills: [
			"Node.js",
			"Express",
			"REST APIs",
			"PostgreSQL",
			"MongoDB",
			"Firebase",
		],
	},
	{
		title: "Tooling and Workflow",
		skills: ["Git", "GitHub", "GitHub Actions", "ESLint", "Prettier", "Docker"],
	},
];

export function Skills() {
	return (
		<section id="skills" className="relative py-24">
			<div className="absolute inset-0 grid-pattern opacity-20 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
			<div className="relative mx-auto max-w-6xl px-6">
				<SectionHeading
					eyebrow="Stack"
					title="Core tools behind my projects"
					description="A practical stack I use to design, build, and ship maintainable web applications."
				/>

				<div className="mt-16 grid gap-6 md:grid-cols-3">
					{groups.map((g, i) => (
						<SlideUp key={g.title} delay={stagger(i, 120)}>
							<div className="rounded-2xl border border-border bg-card/60 p-6 backdrop-blur card-hover">
								<div className="flex items-center gap-2">
									<span className="h-2 w-2 rounded-full bg-primary shadow-glow" />
									<h3 className="font-mono text-sm uppercase tracking-widest text-muted-foreground">
										{g.title}
									</h3>
								</div>
								<div className="mt-5 flex flex-wrap gap-2">
									{g.skills.map((s) => (
										<span
											key={s}
											className="rounded-lg border border-border bg-surface px-3 py-1.5 text-sm transition-all hover:scale-105 hover:border-primary/50 hover:text-primary"
										>
											{s}
										</span>
									))}
								</div>
							</div>
						</SlideUp>
					))}
				</div>
			</div>
		</section>
	);
}
