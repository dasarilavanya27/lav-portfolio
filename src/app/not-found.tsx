"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function NotFound() {
	const [rotation, setRotation] = useState(0);

	useEffect(() => {
		const interval = setInterval(() => {
			setRotation((prev) => (prev + 3) % 360);
		}, 100);
		return () => clearInterval(interval);
	}, []);

	return (
		<div className="min-h-screen bg-[var(--ifm-background-color)] flex flex-col items-center justify-center p-8 text-center transition-colors duration-300">
			<motion.div
				initial={{ opacity: 0, y: -50 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 1 }}
				className="max-w-2xl"
			>
				<motion.div
					animate={{ rotate: rotation }}
					className="text-9xl mb-8 inline-block text-accent opacity-80"
				>
					<Compass size={120} />
				</motion.div>
				<h2 className="text-3xl md:text-4xl font-bold mb-4 font-sans text-foreground">
					Oops! You&apos;re Wandering Off the Map
				</h2>
				<p className="text-md md:text-lg mb-8 text-muted-foreground leading-relaxed">
					Looks like you&apos;ve ventured into uncharted territory!{" "}
					<br />
					There&apos;s still so much to explore in my portfolio.
					Let&apos;s get you back on track, shall we? 😉
				</p>
				<motion.div
					whileHover={{ scale: 1.05 }}
					whileTap={{ scale: 0.95 }}
				>
					<Link href="/">
						<Button
							size="lg"
							className="bg-accent hover:bg-accent-hover text-white font-semibold py-6 px-8 rounded-full shadow-lg shadow-accent/20 transition duration-300 ease-in-out"
						>
							<ArrowLeft className="mr-2 h-5 w-5" /> Return to Home Base
						</Button>
					</Link>
				</motion.div>
			</motion.div>
			<motion.div
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
				transition={{ delay: 0.5, duration: 0.5 }}
				className="mt-12 font-mono text-muted-foreground text-sm uppercase tracking-widest"
			>
				<p>Error 404 - Page Not Found</p>
			</motion.div>
		</div>
	);
}
