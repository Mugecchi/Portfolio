import { Code, Briefcase, Star } from "lucide-react";
import { FadeIn } from "./animations";

const socialLinks = [
	{ icon: Code, href: "https://github.com/Mugecchi", label: "GitHub" },
	{ icon: Briefcase, href: "https://github.com/Mugecchi?tab=repositories", label: "Repositories" },
	{ icon: Star, href: "https://github.com/Mugecchi?tab=stars", label: "Stars" },
];

export function Footer() {
	return (
		<footer className="border-t border-border py-10" role="contentinfo">
			<FadeIn>
				<div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
				<p className="font-mono text-xs text-muted-foreground">
					© {new Date().getFullYear()} Jon Carlo Miguel C. Rivera. All rights reserved.
				</p>
				<div className="flex items-center gap-2" aria-label="Social links">
					{socialLinks.map(({ icon: Icon, href, label }) => (
						<a
							key={label}
							href={href}
							target="_blank"
							rel="noreferrer"
							aria-label={`Visit ${label} profile`}
							className="grid h-9 w-9 place-items-center rounded-lg border border-border bg-surface text-muted-foreground transition-all active:scale-90 hover:border-primary/50 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
						>
							<Icon className="h-4 w-4" />
						</a>
					))}
				</div>
			</div>
			</FadeIn>
		</footer>
	);
}
