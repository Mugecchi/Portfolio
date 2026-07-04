import { ArrowUpRight, Code } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { SectionHeading } from "./SectionHeading";
import { SlideUp } from "./animations";
import { stagger } from "../lib/animation";

interface Project {
	title: string;
	description: string;
	tags: string[];
	live?: string;
	source?: string;
	featured?: boolean;
	gradient: string;
}

interface GitHubRepo {
	name: string;
	description: string | null;
	html_url: string;
	homepage: string | null;
	language: string | null;
	stargazers_count: number;
	fork: boolean;
}

const fallbackProjects: Project[] = [
	{
		title: "GitHub Profile",
		description:
			"Central hub for all public code, contributions, and ongoing work by Mugecchi.",
		tags: ["GitHub", "Open Source"],
		live: "https://github.com/Mugecchi",
		source: "https://github.com/Mugecchi",
		featured: true,
		gradient: "from-primary/30 via-primary/10 to-transparent",
	},
	{
		title: "Repository Collection",
		description:
			"Browse all public repositories, source code, and project histories in one place.",
		tags: ["Repositories", "Source Code"],
		live: "https://github.com/Mugecchi?tab=repositories",
		source: "https://github.com/Mugecchi?tab=repositories",
		featured: true,
		gradient: "from-accent/30 via-accent/10 to-transparent",
	},
	{
		title: "Stars and Interests",
		description:
			"A snapshot of technologies, tools, and projects followed across the GitHub ecosystem.",
		tags: ["Learning", "Tech Radar"],
		live: "https://github.com/Mugecchi?tab=stars",
		source: "https://github.com/Mugecchi?tab=stars",
		gradient: "from-primary/20 to-transparent",
	},
];

const gradients = [
	"from-primary/30 via-primary/10 to-transparent",
	"from-accent/30 via-accent/10 to-transparent",
	"from-primary/20 to-transparent",
	"from-accent/20 to-transparent",
] as const;

function toProject(repo: GitHubRepo, index: number): Project {
	const repoTags = [
		repo.language,
		repo.stargazers_count > 0 ? `★ ${repo.stargazers_count}` : null,
	]
		.filter(Boolean)
		.map(String);

	return {
		title: repo.name,
		description: repo.description ?? "Open-source project on GitHub.",
		tags: repoTags.length > 0 ? repoTags : ["GitHub"],
		live: repo.homepage || undefined,
		source: repo.html_url,
		featured: index < 2,
		gradient: gradients[index % gradients.length],
	};
}

export function Projects() {
	const [repos, setRepos] = useState<GitHubRepo[]>([]);
	const [loading, setLoading] = useState(true);
	const [failed, setFailed] = useState(false);

	useEffect(() => {
		let isMounted = true;

		async function loadRepos() {
			try {
				const response = await fetch(
					"https://api.github.com/users/Mugecchi/repos?per_page=100&sort=updated",
				);

				if (!response.ok) {
					throw new Error("Failed to load GitHub repositories");
				}

				const data = (await response.json()) as GitHubRepo[];
				const nonForkRepos = data.filter((repo) => !repo.fork);

				if (isMounted) {
					setRepos(nonForkRepos);
				}
			} catch {
				if (isMounted) {
					setFailed(true);
				}
			} finally {
				if (isMounted) {
					setLoading(false);
				}
			}
		}

		void loadRepos();

		return () => {
			isMounted = false;
		};
	}, []);

	const projects = useMemo(() => {
		if (repos.length === 0) {
			return fallbackProjects;
		}

		return repos.map(toProject);
	}, [repos]);

	return (
		<section id="projects" className="relative py-24">
			<div className="mx-auto max-w-6xl px-6">
				<SectionHeading
					eyebrow="GitHub Projects"
					title="All code from my GitHub"
					description="Live public repositories from github.com/Mugecchi."
				/>

				<div className="mt-6 flex items-center justify-between gap-3">
					<p className="text-sm text-muted-foreground">
						{loading
							? "Loading repositories from GitHub..."
							: failed
								? "Unable to load GitHub right now, showing curated fallback projects."
								: `Showing ${projects.length} public repositories.`}
					</p>
					<a
						href="https://github.com/Mugecchi"
						target="_blank"
						rel="noreferrer"
						className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-2 text-sm text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
					>
						View profile
						<ArrowUpRight className="h-4 w-4" />
					</a>
				</div>

				<div className="mt-16 grid gap-6 md:grid-cols-2">
					{projects.map((p, i) => (
						<SlideUp key={p.title} delay={stagger(i, 100)}>
							<article
								className={`group relative overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-elevated ${
									p.featured ? "md:p-8" : ""
								}`}
							>
							<div
								className={`pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gradient-to-br ${p.gradient} blur-3xl opacity-60 transition-opacity group-hover:opacity-100`}
							/>

							<div className="relative flex h-full flex-col">
								<div className="flex items-start justify-between gap-4">
									<h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
										{p.title}
									</h3>
									<div className="flex items-center gap-1.5">
										{p.source && (
											<a
												href={p.source}
												target="_blank"
												rel="noreferrer"
												aria-label={`${p.title} source code`}
												className="grid h-9 w-9 place-items-center rounded-lg border border-border bg-surface text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
											>
												<Code className="h-4 w-4" />
											</a>
										)}
										{p.live && (
											<a
												href={p.live}
												target="_blank"
												rel="noreferrer"
												aria-label={`${p.title} live site`}
												className="grid h-9 w-9 place-items-center rounded-lg border border-border bg-surface text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:text-primary"
											>
												<ArrowUpRight className="h-4 w-4" />
											</a>
										)}
									</div>
								</div>

								<p className="mt-3 flex-1 text-sm text-muted-foreground sm:text-base">
									{p.description}
								</p>

								<div className="mt-6 flex flex-wrap gap-2">
									{p.tags.map((t) => (
										<span
											key={t}
											className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-xs text-muted-foreground"
										>
											{t}
										</span>
									))}
								</div>
							</div>
						</article>
						</SlideUp>
					))}
				</div>
			</div>
		</section>
	);
}
