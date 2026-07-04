import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Experience } from "./components/Experience";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Navbar } from "./components/Navbar";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";
import { Toaster } from "./components/ui/sonner";

const App = () => {
	return (
		<>
			<a
				href="#main-content"
				className="sr-only fixed left-4 top-4 z-[100] rounded-lg bg-primary px-4 py-2 text-sm text-primary-foreground focus:not-sr-only focus:outline-none focus:ring-2 focus:ring-ring"
			>
				Skip to main content
			</a>

			<Navbar />

			<main id="main-content">
				<Hero />
				<div className="[contain-intrinsic-size:auto_500px] [content-visibility:auto]">
					<About />
				</div>
				<div className="[contain-intrinsic-size:auto_500px] [content-visibility:auto]">
					<Skills />
				</div>
				<div className="[contain-intrinsic-size:auto_500px] [content-visibility:auto]">
					<Projects />
				</div>
				<div className="[contain-intrinsic-size:auto_500px] [content-visibility:auto]">
					<Experience />
				</div>
				<div className="[contain-intrinsic-size:auto_500px] [content-visibility:auto]">
					<Contact />
				</div>
			</main>

			<Footer />

			<Toaster
				position="bottom-right"
				toastOptions={{
					duration: 4000,
				}}
			/>
		</>
	);
};

export default App;
