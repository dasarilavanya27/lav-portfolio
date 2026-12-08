"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { MessageCircle, Send, Sparkles, X } from "lucide-react";

type ChatMessage = { role: "user" | "assistant"; content: string };

export default function PortfolioAssistant() {
	const [isOpen, setIsOpen] = useState(false);
	const [draft, setDraft] = useState("");
	const [messages, setMessages] = useState<ChatMessage[]>([]);
	const [isSending, setIsSending] = useState(false);
	const [error, setError] = useState("");
	const conversationRef = useRef<HTMLDivElement>(null);

	const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		const question = draft.trim();
		if (!question || isSending) return;

		const nextMessages: ChatMessage[] = [...messages, { role: "user", content: question }];
		setMessages(nextMessages);
		setDraft("");
		setError("");
		setIsSending(true);

		try {
			const response = await fetch("/api/assistant", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ messages: nextMessages.slice(-8) }),
			});
			const result = (await response.json()) as { answer?: string; error?: string };
			if (!response.ok || !result.answer) {
				throw new Error(result.error || "I couldn't get an answer. Please try again.");
			}

			setMessages((current) => [...current, { role: "assistant", content: result.answer! }]);
		} catch (caughtError) {
			setMessages((current) => current.slice(0, -1));
			setDraft(question);
			setError(caughtError instanceof Error ? caughtError.message : "I couldn't get an answer. Please try again.");
		} finally {
			setIsSending(false);
		}
	};

	useEffect(() => {
		if (!isOpen) return;

		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") setIsOpen(false);
		};

		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [isOpen]);

	useEffect(() => {
		conversationRef.current?.scrollTo({
			top: conversationRef.current.scrollHeight,
			behavior: "smooth",
		});
	}, [messages, isSending]);

	return (
		<div className="fixed bottom-5 right-5 z-[60] flex flex-col items-end gap-3 sm:bottom-7 sm:right-7">
			{isOpen && (
				<section
					id="portfolio-assistant-panel"
					role="dialog"
					aria-labelledby="portfolio-assistant-title"
					aria-modal="false"
					className="assistant-panel flex w-[min(24rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border border-border bg-card text-card-foreground shadow-2xl shadow-black/20"
				>
					<header className="flex shrink-0 items-center justify-between gap-3 bg-accent px-5 py-4 text-white">
						<div className="flex min-w-0 items-center gap-3">
							<div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/15">
								<Sparkles aria-hidden="true" size={21} />
							</div>
							<div className="min-w-0">
								<h2 id="portfolio-assistant-title" className="truncate font-semibold leading-tight">
									Explore Lavanya&apos;s Profile
								</h2>
								<p className="mt-1 text-xs text-white/80">AI portfolio guide</p>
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

					<div ref={conversationRef} className="assistant-scroll-area min-h-0 flex-1 space-y-5 p-5">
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

						<div className="space-y-3" aria-live="polite" aria-relevant="additions text">
							{messages.map((message, index) => (
								<p
									key={`${message.role}-${index}`}
									className={message.role === "user"
										? "ml-auto w-fit max-w-[90%] whitespace-pre-wrap rounded-2xl rounded-br-sm bg-accent px-4 py-3 text-sm text-white"
										: "w-fit max-w-[95%] whitespace-pre-wrap rounded-2xl rounded-tl-sm bg-secondary px-4 py-3 text-sm leading-relaxed text-foreground"}
								>
									{message.content}
								</p>
							))}
							{isSending && (
								<p className="w-fit rounded-2xl rounded-tl-sm bg-secondary px-4 py-3 text-sm text-muted-foreground">
									Thinking…
								</p>
							)}
						</div>

						<p className="text-xs text-muted-foreground">Answers are based on information in Lavanya&apos;s portfolio.</p>
						{error && <p role="alert" className="text-xs text-red-500">{error}</p>}

					</div>
					<form onSubmit={handleSubmit} className="flex shrink-0 items-center gap-2 border-t border-border bg-card px-4 py-3">
						<div className="flex min-w-0 flex-1 items-center gap-2 rounded-2xl border border-input bg-background px-4 py-2 focus-within:ring-2 focus-within:ring-accent/50">
							<input
								value={draft}
								onChange={(event) => setDraft(event.target.value)}
								maxLength={600}
								disabled={isSending}
								placeholder="Ask about Lavanya&apos;s work…"
								aria-label="Ask a question about Lavanya"
								className="min-w-0 flex-1 bg-transparent py-1 text-sm text-foreground outline-none placeholder:text-muted-foreground/70"
							/>
							<button
								type="submit"
								disabled={!draft.trim() || isSending}
								aria-label="Send question"
								className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-accent transition-colors hover:bg-accent/10 disabled:cursor-not-allowed disabled:opacity-40"
							>
								{isSending ? <span aria-hidden="true">…</span> : <Send aria-hidden="true" size={17} />}
							</button>
						</div>
					</form>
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
