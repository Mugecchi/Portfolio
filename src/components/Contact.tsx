import { ArrowRight, Code, FolderGit2, Mail, Send, Loader2 } from "lucide-react";
import { useState } from "react";
import { Button } from "../components/ui/button";
import { toast } from "sonner";

export function Contact() {
	const [formState, setFormState] = useState<"idle" | "loading" | "success">("idle");
	const [focusedField, setFocusedField] = useState<string | null>(null);
	const [errors, setErrors] = useState<Record<string, string>>({});

	async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
		e.preventDefault();
		setErrors({});

		const form = e.currentTarget;
		const data = new FormData(form);

		const name = (data.get("name") as string).trim();
		const email = (data.get("email") as string).trim();
		const message = (data.get("message") as string).trim();

		const newErrors: Record<string, string> = {};
		if (!name) newErrors.name = "Name is required";
		if (!email) newErrors.email = "Email is required";
		else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) newErrors.email = "Invalid email address";
		if (!message) newErrors.message = "Message is required";

		if (Object.keys(newErrors).length > 0) {
			setErrors(newErrors);
			toast.error("Please fix the highlighted fields.");
			return;
		}

		setFormState("loading");

		await new Promise((r) => setTimeout(r, 1500));

		toast.success("Message sent! I'll get back to you soon.");
		setFormState("success");
		form.reset();

		setTimeout(() => setFormState("idle"), 3000);
	}

	const fieldClasses = (name: string) =>
		`w-full rounded-xl border bg-surface px-4 pt-6 pb-3 text-sm text-foreground outline-none transition-all duration-300 focus-visible:ring-2 focus-visible:ring-ring ${
			errors[name]
				? "border-destructive shadow-[0_0_20px_-8px] shadow-destructive/30"
				: focusedField === name
					? "border-primary/60 shadow-[0_0_20px_-8px] shadow-primary/30"
					: "border-border hover:border-muted-foreground/30"
		}`;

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

						<form onSubmit={handleSubmit} noValidate className="mx-auto mt-10 max-w-lg space-y-5 text-left">
							<div className="relative">
								<label
									htmlFor="name"
									className={`absolute left-4 transition-all duration-300 pointer-events-none ${
										focusedField === "name" || errors.name
											? "top-2 text-[10px] text-primary"
											: "top-[18px] text-sm text-muted-foreground"
									}`}
								>
									Name
								</label>
								<input
									id="name"
									name="name"
									required
									aria-required="true"
									aria-invalid={!!errors.name}
									aria-describedby={errors.name ? "name-error" : undefined}
									className={fieldClasses("name")}
									onFocus={() => setFocusedField("name")}
									onBlur={() => setFocusedField(null)}
								/>
								{errors.name && (
									<p id="name-error" role="alert" className="mt-1 text-xs text-destructive">
										{errors.name}
									</p>
								)}
							</div>

							<div className="relative">
								<label
									htmlFor="email"
									className={`absolute left-4 transition-all duration-300 pointer-events-none ${
										focusedField === "email" || errors.email
											? "top-2 text-[10px] text-primary"
											: "top-[18px] text-sm text-muted-foreground"
									}`}
								>
									Email
								</label>
								<input
									id="email"
									name="email"
									type="email"
									required
									aria-required="true"
									aria-invalid={!!errors.email}
									aria-describedby={errors.email ? "email-error" : undefined}
									className={fieldClasses("email")}
									onFocus={() => setFocusedField("email")}
									onBlur={() => setFocusedField(null)}
								/>
								{errors.email && (
									<p id="email-error" role="alert" className="mt-1 text-xs text-destructive">
										{errors.email}
									</p>
								)}
							</div>

							<div className="relative">
								<label
									htmlFor="message"
									className={`absolute left-4 transition-all duration-300 pointer-events-none ${
										focusedField === "message" || errors.message
											? "top-2 text-[10px] text-primary"
											: "top-[18px] text-sm text-muted-foreground"
									}`}
								>
									Message
								</label>
								<textarea
									id="message"
									name="message"
									rows={4}
									required
									aria-required="true"
									aria-invalid={!!errors.message}
									aria-describedby={errors.message ? "message-error" : undefined}
									className={fieldClasses("message") + " resize-none"}
									onFocus={() => setFocusedField("message")}
									onBlur={() => setFocusedField(null)}
								/>
								{errors.message && (
									<p id="message-error" role="alert" className="mt-1 text-xs text-destructive">
										{errors.message}
									</p>
								)}
							</div>

							<Button
								type="submit"
								variant="hero"
								size="lg"
								className="w-full"
								disabled={formState === "loading"}
							>
								{formState === "loading" ? (
									<>
										<Loader2 className="h-4 w-4 animate-spin" />
										Sending...
									</>
								) : formState === "success" ? (
									"Sent!"
								) : (
									<>
										<Send className="h-4 w-4" />
										Send message
									</>
								)}
							</Button>
						</form>

						<div className="mt-10 flex flex-wrap items-center justify-center gap-3 border-t border-border pt-8">
							<Button variant="outline" size="lg" asChild>
								<a href="mailto:migguirivera1@gmail.com">
									<Mail className="h-4 w-4" />
									migguirivera1@gmail.com
								</a>
							</Button>
							<Button variant="outline" size="lg" asChild>
								<a href="https://github.com/Mugecchi" target="_blank" rel="noreferrer">
									<Code className="h-4 w-4" />
									GitHub profile
								</a>
							</Button>
							<Button variant="outline" size="lg" asChild>
								<a href="https://github.com/Mugecchi?tab=repositories" target="_blank" rel="noreferrer">
									View repositories
									<FolderGit2 className="ml-1 h-4 w-4" />
								</a>
							</Button>
							<Button variant="outline" size="lg" asChild>
								<a href="https://github.com/Mugecchi?tab=followers" target="_blank" rel="noreferrer">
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