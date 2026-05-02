import { ArrowRight, Code, FolderGit2, Mail } from "lucide-react";
import { Button } from "../components/ui/button";

export function Contact() {
	return (
		<section id="contact" className="relative py-24">
			<div className="mx-auto max-w-4xl px-6">
				<div className="relative overflow-hidden rounded-3xl border border-border bg-card p-10 text-center shadow-elevated sm:p-16">
					<div className="pointer-events-none absolute inset-0 bg-gradient-glow opacity-80" />
					<div className="pointer-events-none absolute -bottom-32 left-1/2 h-72 w-[120%] -translate-x-1/2 rounded-full bg-accent/15 blur-[100px]" />

					<div className="relative">
						<span className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
							Let's connect
						</span>
						<h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">
							Let's build something useful
						</h2>
						<p className="mx-auto mt-4 max-w-xl text-muted-foreground">
							I am Jon Carlo Miguel C. Rivera. The fastest way to reach me is by
							email or GitHub. Explore my code, follow my work, and connect for
							collaboration opportunities.
						</p>

						<div className="mt-8 flex flex-wrap items-center justify-center gap-3">
							<Button variant="hero" size="lg" asChild>
								<a href="mailto:migguirivera1@gmail.com">
									<Mail className="h-4 w-4" />
									migguirivera1@gmail.com
								</a>
							</Button>
							<Button variant="hero" size="lg" asChild>
								<a
									href="https://github.com/Mugecchi"
									target="_blank"
									rel="noreferrer"
								>
									<Code className="h-4 w-4" />
									GitHub profile
								</a>
							</Button>
							<Button variant="outline" size="lg" asChild>
								<a
									href="https://github.com/Mugecchi?tab=repositories"
									target="_blank"
									rel="noreferrer"
								>
									View repositories
									<FolderGit2 className="ml-1 h-4 w-4" />
								</a>
							</Button>
							<Button variant="outline" size="lg" asChild>
								<a
									href="https://github.com/Mugecchi?tab=followers"
									target="_blank"
									rel="noreferrer"
								>
									Follow updates
									<ArrowRight className="ml-1 h-4 w-4" />
								</a>
							</Button>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
