import { Code, Briefcase, Star } from "lucide-react";

export function Footer() {
	return (
		<footer className="border-t border-border py-10">
			<div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
				<p className="font-mono text-xs text-muted-foreground">
					© {new Date().getFullYear()} Jon Carlo Miguel C. Rivera - Built and
					maintained in public.
				</p>
				<div className="flex items-center gap-2">
					{[
						{
							icon: Code,
							href: "https://github.com/Mugecchi",
							label: "GitHub",
						},
						{
							icon: Briefcase,
							href: "https://github.com/Mugecchi?tab=repositories",
							label: "Repositories",
						},
						{
							icon: Star,
							href: "https://github.com/Mugecchi?tab=stars",
							label: "Stars",
						},
					].map(({ icon: Icon, href, label }) => (
						<a
							key={label}
							href={href}
							target="_blank"
							rel="noreferrer"
							aria-label={label}
							className="grid h-9 w-9 place-items-center rounded-lg border border-border bg-surface text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
						>
							<Icon className="h-4 w-4" />
						</a>
					))}
				</div>
			</div>
		</footer>
	);
}
