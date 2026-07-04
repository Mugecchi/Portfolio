import { ArrowRight, Code, Briefcase, Users, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "../components/ui/button";
import { stagger } from "../lib/animation";
import { useParallax } from "../hooks/use-parallax";
import { FrontendShowcase } from "./FrontendShowcase";

interface GitHubProfile {
	public_repos: number;
	followers: number;
	following: number;
}

export function Hero() {
	const [profile, setProfile] = useState<GitHubProfile | null>(null);
	const gridParallax = useParallax({ speed: 0.15 });
	const blobParallax = useParallax({ speed: 0.25 });

	useEffect(() => {
		let isMounted = true;

		async function loadProfile() {
			try {
				const response = await fetch("https://api.github.com/users/Mugecchi");

				if (!response.ok) {
					throw new Error("Failed to load profile");
				}

				const data = (await response.json()) as GitHubProfile;
				if (isMounted) {
					setProfile(data);
				}
			} catch {
				// Keep static fallback stats when profile fetch fails.
			}
		}

		void loadProfile();

		return () => {
			isMounted = false;
		};
	}, []);

	return (
		<section id="home" className="relative overflow-hidden pt-32 pb-24">
			<div
				ref={gridParallax.ref}
				aria-hidden="true"
				className="pointer-events-none absolute inset-0 will-change-transform"
				style={{ transform: `translateY(${gridParallax.offset}px)` }}
			>
				<div className="absolute inset-0 grid-pattern opacity-30 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
			</div>
			<div ref={blobParallax.ref} aria-hidden="true" className="pointer-events-none absolute inset-0 will-change-transform" style={{ transform: `translateY(${blobParallax.offset}px)` }}>
				<div className="absolute -left-32 top-40 h-72 w-72 rounded-full bg-primary/20 blur-[120px] animate-glow-pulse" />
				<div className="absolute -right-32 top-60 h-72 w-72 rounded-full bg-accent/20 blur-[120px] animate-glow-pulse" />
				<div className="absolute left-1/4 top-80 h-48 w-48 rounded-full bg-primary/10 blur-[100px] animate-float" />
				<div className="absolute right-1/3 top-96 h-36 w-36 rounded-full bg-accent/10 blur-[80px] animate-float [animation-delay:-3s]" />
			</div>
			<div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[600px] bg-gradient-glow" />

			<div className="relative mx-auto max-w-6xl px-6">
				<div className="mx-auto flex max-w-3xl flex-col items-center text-center">
					<div
						className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-4 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur animate-fade-in"
						style={{ animationFillMode: "both" }}
					>
						<Sparkles className="h-3.5 w-3.5 text-primary" />
						Available for new projects
					</div>

					<h1
						className="mt-6 text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl animate-fade-in-up"
						style={{ animationDelay: `${stagger(0)}ms`, animationFillMode: "both" }}
					>
						Jon Carlo Miguel C. Rivera builds{" "}
						<span className="text-gradient">modern</span>
						<br />
						web experiences.
					</h1>

					<div
						className="animate-fade-in-up"
						style={{ animationDelay: `${stagger(1)}ms`, animationFillMode: "both" }}
					>
						<FrontendShowcase />
					</div>

					<p
						className="mt-6 max-w-2xl text-base text-muted-foreground sm:text-lg animate-fade-in-up"
						style={{ animationDelay: `${stagger(2)}ms`, animationFillMode: "both" }}
					>
						I am Jon Carlo Miguel C. Rivera, an open-source focused developer
						sharing code, projects, and experiments on GitHub as Mugecchi. I
						build with React, TypeScript, and modern tooling to ship fast,
						practical products.
					</p>

					<div
						className="mt-8 flex flex-wrap items-center justify-center gap-3 animate-fade-in-up"
						style={{ animationDelay: `${stagger(3)}ms`, animationFillMode: "both" }}
					>
						<Button variant="hero" size="lg" asChild>
							<a href="#projects">
								View my work
								<ArrowRight className="ml-1 h-4 w-4" />
							</a>
						</Button>
						<Button variant="outline" size="lg" asChild>
							<a href="#contact">Get in touch</a>
						</Button>
					</div>

					<div
						className="mt-10 flex items-center gap-2 animate-fade-in"
						style={{ animationDelay: `${stagger(4)}ms`, animationFillMode: "both" }}
					>
						{[
							{
								icon: Code,
								href: "https://github.com/Mugecchi",
								label: "GitHub Profile",
							},
							{
								icon: Briefcase,
								href: "https://github.com/Mugecchi?tab=repositories",
								label: "Repositories",
							},
							{
								icon: Users,
								href: "https://github.com/Mugecchi?tab=followers",
								label: "Followers",
							},
						].map(({ icon: Icon, href, label }) => (
							<a
								key={label}
								href={href}
								target="_blank"
								rel="noreferrer"
								aria-label={label}
								className="grid h-10 w-10 place-items-center rounded-lg border border-border bg-surface text-muted-foreground transition-all active:scale-90 hover:-translate-y-0.5 hover:border-primary/50 hover:text-primary hover:shadow-glow"
							>
								<Icon className="h-4 w-4" />
							</a>
						))}
					</div>
				</div>

				{/* Stats */}
				<div className="mx-auto mt-20 grid max-w-3xl grid-cols-2 gap-4 border-t border-border pt-10">
					{[
						{
							value: String(profile?.public_repos ?? 0),
							label: "Public repositories",
						},
						{
							value: String(profile?.followers ?? 0),
							label: "GitHub followers",
						},
					].map((s) => (
						<div key={s.label} className="text-center">
							<div className="text-2xl font-bold text-gradient sm:text-3xl">
								{s.value}
							</div>
							<div className="mt-1 text-xs text-muted-foreground sm:text-sm">
								{s.label}
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
