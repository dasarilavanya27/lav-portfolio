"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { MessageCircle, Send, Sparkles, X } from "lucide-react";

export default function PortfolioAssistant() {
	const [isOpen, setIsOpen] = useState(false);
	const [draft, setDraft] = useState("");
	const [questions, setQuestions] = useState<string[]>([]);

	const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		const question = draft.trim();
		if (!question) return;

		setQuestions((current) => [...current, question]);
		setDraft("");
	};

	useEffect(() => {
		if (!isOpen) return;

		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") setIsOpen(false);
		};

		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [isOpen]);

	return (
		<div className="fixed bottom-5 right-5 z-[60] flex flex-col items-end gap-3 sm:bottom-7 sm:right-7">
			{isOpen && (
				<section
					id="portfolio-assistant-panel"
					role="dialog"
					aria-labelledby="portfolio-assistant-title"
					aria-modal="false"
					className="max-h-[calc(100dvh-6rem)] w-[min(24rem,calc(100vw-2rem))] overflow-y-auto rounded-3xl border border-border bg-card text-card-foreground shadow-2xl shadow-black/20"
				>
					<header className="flex items-center justify-between gap-3 bg-accent px-5 py-4 text-white">
						<div className="flex min-w-0 items-center gap-3">
							<div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/15">
								<Sparkles aria-hidden="true" size={21} />
							</div>
							<div className="min-w-0">
								<h2 id="portfolio-assistant-title" className="truncate font-semibold leading-tight">
									Explore Lavanya&apos;s Profile
								</h2>
								<p className="mt-1 text-xs text-white/80">Portfolio guide · Preview</p>
							</div>
						</div>
						<button
							type="button"
							onClick={() => setIsOpen(false)}
							aria-label="Close portfolio assistant"
							className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white/90 transition-colors hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
						>
							<X aria-hidden="true" size={19} />
						</button>
					</header>

					<div className="space-y-5 p-5">
						<div className="flex items-start gap-3">
							<div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent/10 text-xs font-bold text-accent">
								LD
							</div>
							<div className="rounded-2xl rounded-tl-sm bg-secondary px-4 py-3 text-sm leading-relaxed text-foreground">
								Hi! I&apos;m here to help you get to know Lavanya. Ask me anything about her background and work.
							</div>
						</div>

						<div className="space-y-2">
							<p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">You could ask</p>
							{[
								"Can you tell me about Lavanya?",
								"What kind of work has she done?",
								"What is Lavanya interested in building?",
							].map((question) => (
								<button
									type="button"
									key={question}
									onClick={() => setDraft(question)}
									className="block w-fit max-w-full rounded-full border border-border px-3 py-2 text-left text-xs text-muted-foreground transition-colors hover:border-accent/50 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
								>
									{question}
								</button>
							))}
						</div>

						{questions.length > 0 && (
							<div className="space-y-3" aria-live="polite">
								{questions.map((question, index) => (
									<div key={`${question}-${index}`} className="space-y-2">
										<p className="ml-auto w-fit max-w-[90%] rounded-2xl rounded-br-sm bg-accent px-4 py-3 text-sm text-white">
											{question}
										</p>
										<p className="rounded-xl border border-accent/20 bg-accent/5 px-3 py-2 text-xs text-muted-foreground">
											AI replies will be available in the next step.
										</p>
									</div>
								))}
							</div>
						)}

						<form onSubmit={handleSubmit} className="flex items-center gap-2 rounded-2xl border border-input bg-background px-4 py-2 focus-within:ring-2 focus-within:ring-accent/50">
							<input
								value={draft}
								onChange={(event) => setDraft(event.target.value)}
								placeholder="Ask about Lavanya&apos;s work…"
								aria-label="Ask a question about Lavanya"
								className="min-w-0 flex-1 bg-transparent py-1 text-sm text-foreground outline-none placeholder:text-muted-foreground/70"
							/>
							<button
								type="submit"
								disabled={!draft.trim()}
								aria-label="Send question"
								className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-accent transition-colors hover:bg-accent/10 disabled:cursor-not-allowed disabled:opacity-40"
							>
								<Send aria-hidden="true" size={17} />
							</button>
						</form>
					</div>
				</section>
			)}

			<button
				type="button"
				onClick={() => setIsOpen((open) => !open)}
				aria-label={isOpen ? "Close portfolio assistant" : "Open portfolio assistant"}
				aria-expanded={isOpen}
				aria-controls={isOpen ? "portfolio-assistant-panel" : undefined}
				className="group flex h-14 items-center gap-2.5 rounded-full bg-accent px-5 text-white shadow-lg shadow-accent/30 transition-colors hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
			>
				{isOpen ? <X aria-hidden="true" size={20} /> : <MessageCircle aria-hidden="true" size={20} />}
				<span className="font-semibold">Ask about me</span>
				{!isOpen && <Sparkles aria-hidden="true" size={15} className="text-white/80" />}
			</button>
		</div>
	);
}
