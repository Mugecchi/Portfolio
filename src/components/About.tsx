import { Coffee, Globe, Rocket } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { SlideUp } from "./animations";
import { stagger } from "../lib/animation";

const highlights = [
	{
		icon: Rocket,
		title: "Shipped with speed",
		text: "I prioritize performance, clean architecture, and practical delivery from idea to deployment.",
	},
	{
		icon: Globe,
		title: "Open-source mindset",
		text: "I share code publicly, iterate in the open, and document work clearly for collaboration.",
	},
	{
		icon: Coffee,
		title: "Community and impact",
		text: "I care about useful software that solves real problems and helps teams move faster.",
	},
];

export function About() {
	return (
		<section id="about" className="relative py-24">
			<div className="mx-auto max-w-6xl px-6">
				<SectionHeading
					eyebrow="About"
					title="Building useful software in public"
					description="I focus on modern web development, open-source projects, and practical solutions that create real impact."
				/>

				<div className="mt-16 grid gap-6 md:grid-cols-3">
					{highlights.map(({ icon: Icon, title, text }, i) => (
						<SlideUp key={title} delay={stagger(i, 100)}>
							<div className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 card-hover">
							<div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
							<div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-primary text-primary-foreground shadow-glow">
								<Icon className="h-5 w-5" />
							</div>
							<h3 className="mt-5 text-lg font-semibold">{title}</h3>
							<p className="mt-2 text-sm text-muted-foreground">{text}</p>
						</div>
						</SlideUp>
					))}
				</div>
			</div>
		</section>
	);
}
