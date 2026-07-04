import { useEffect, useRef, useState } from "react";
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
	const menuRef = useRef<HTMLDivElement>(null);
	const toggleRef = useRef<HTMLButtonElement>(null);

	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 16);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	useEffect(() => {
		if (!open) return;

		const handleKeyDown = (e: KeyboardEvent) => {
			if (e.key === "Escape") {
				setOpen(false);
				toggleRef.current?.focus();
			}
		};

		document.addEventListener("keydown", handleKeyDown);
		return () => document.removeEventListener("keydown", handleKeyDown);
	}, [open]);

	return (
		<header
			className={cn(
				"fixed inset-x-0 top-0 z-50 transition-all duration-300",
				scrolled
					? "border-b border-border bg-background/80 backdrop-blur-xl"
					: "border-b border-transparent",
			)}
		>
			<nav aria-label="Main navigation" className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
				<a
					href="#home"
					className="flex items-center gap-2 font-mono text-sm font-semibold"
				>
					<span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-primary text-primary-foreground shadow-glow">
						<Code2 className="h-4 w-4" />
					</span>
					<span className="text-foreground">Mugecchi</span>
				</a>

				<div className="hidden items-center gap-1 md:flex" role="list">
					{links.map((l) => (
						<a
							key={l.href}
							href={l.href}
							role="listitem"
							className="relative rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring after:absolute after:bottom-1 after:left-3 after:right-3 after:h-px after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 hover:after:scale-x-100"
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
					ref={toggleRef}
					className="grid h-9 w-9 place-items-center rounded-md border border-border bg-surface md:hidden"
					onClick={() => setOpen((v) => !v)}
					aria-label={open ? "Close menu" : "Open menu"}
					aria-expanded={open}
					aria-controls="mobile-menu"
				>
					{open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
				</button>
			</nav>

			<div
				id="mobile-menu"
				ref={menuRef}
				role="navigation"
				aria-label="Mobile navigation"
				className={cn(
					"overflow-hidden transition-all duration-300 md:hidden",
					open ? "max-h-80 opacity-100" : "max-h-0 opacity-0",
				)}
			>
				<div className="border-t border-border bg-background/95 backdrop-blur-xl">
					<div className="mx-auto flex max-w-6xl flex-col gap-1 px-6 py-4">
						{links.map((l) => (
							<a
								key={l.href}
								href={l.href}
								onClick={() => setOpen(false)}
								className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-surface hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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
			</div>
		</header>
	);
}
