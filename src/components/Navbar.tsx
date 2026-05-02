import { useEffect, useState } from "react";
import { Code2, Menu, X } from "lucide-react";
import { Button } from ".//ui/button";
import { cn } from "../lib/utils";

const links = [
	{ href: "#about", label: "About" },
	{ href: "#skills", label: "Skills" },
	{ href: "#projects", label: "Projects" },
	{ href: "#experience", label: "Experience" },
	{ href: "#contact", label: "Contact" },
];

export function Navbar() {
	const [scrolled, setScrolled] = useState(false);
	const [open, setOpen] = useState(false);

	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 16);
		onScroll();
		window.addEventListener("scroll", onScroll);
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	return (
		<header
			className={cn(
				"fixed inset-x-0 top-0 z-50 transition-all duration-300",
				scrolled
					? "border-b border-border bg-background/80 backdrop-blur-xl"
					: "border-b border-transparent",
			)}
		>
			<nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
				<a
					href="#home"
					className="flex items-center gap-2 font-mono text-sm font-semibold"
				>
					<span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-primary text-primary-foreground shadow-glow">
						<Code2 className="h-4 w-4" />
					</span>
					<span className="text-foreground">Mugecchi</span>
				</a>

				<div className="hidden items-center gap-1 md:flex">
					{links.map((l) => (
						<a
							key={l.href}
							href={l.href}
							className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
						>
							{l.label}
						</a>
					))}
				</div>

				<div className="hidden md:block">
					<Button variant="hero" size="sm" asChild>
						<a href="#contact">Let's collaborate</a>
					</Button>
				</div>

				<button
					className="grid h-9 w-9 place-items-center rounded-md border border-border bg-surface md:hidden"
					onClick={() => setOpen((v) => !v)}
					aria-label="Toggle menu"
				>
					{open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
				</button>
			</nav>

			{open && (
				<div className="border-t border-border bg-background/95 backdrop-blur-xl md:hidden">
					<div className="mx-auto flex max-w-6xl flex-col gap-1 px-6 py-4">
						{links.map((l) => (
							<a
								key={l.href}
								href={l.href}
								onClick={() => setOpen(false)}
								className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-surface hover:text-foreground"
							>
								{l.label}
							</a>
						))}
						<Button variant="hero" size="sm" className="mt-2" asChild>
							<a href="#contact" onClick={() => setOpen(false)}>
								Let's collaborate
							</a>
						</Button>
					</div>
				</div>
			)}
		</header>
	);
}
