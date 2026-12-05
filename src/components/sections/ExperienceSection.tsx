"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ChevronDown, ExternalLink, Calendar, Briefcase } from "lucide-react";

import { experienceData } from "@/data/data";
import { TExperience } from "@/types/types";

const ExperienceCard = ({ exp, index, isExpanded, onToggle, setCardRef }: {
	exp: TExperience;
	index: number;
	isExpanded: boolean;
	onToggle: (header: HTMLButtonElement) => void;
	setCardRef: (node: HTMLDivElement | null) => void;
}) => {
	return (
        <motion.div
            ref={setCardRef}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="group"
        >
            <div
                className={`relative glass rounded-2xl border transition-all duration-300 overflow-hidden ${
                    isExpanded
                        ? "border-accent/30 shadow-[0_0_30px_rgba(118,86,214,0.08)]"
                        : "border-black/5 dark:border-white/5 hover:border-accent/20 hover:shadow-lg"
                }`}
            >
                {/* Accent left bar */}
                <div
                    className={`absolute left-0 top-0 bottom-0 w-1 transition-all duration-300 ${isExpanded ? "bg-accent" : "bg-accent/30 group-hover:bg-accent/60"}`}
                ></div>

                {/* Header — always visible, clickable to expand */}
                <button
                    onClick={(event) => onToggle(event.currentTarget)}
                    className="w-full text-left p-6 md:p-8 focus:outline-none"
                >
                    <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6">
                        {/* Logo */}
                        <div className="w-14 h-14 rounded-xl bg-white overflow-hidden shadow-sm flex-shrink-0 border border-black/5">
                            {exp.logo ? <Image
                                src={exp.logo}
                                alt={exp.company}
                                width={56}
                                height={56}
                                className="object-cover"
                            /> : <div className="flex h-full w-full items-center justify-center text-accent"><Briefcase size={26} /></div>}
                        </div>

                        {/* Title & Company */}
                        <div className="flex-1 min-w-0">
                            <h3 className="text-xl md:text-2xl font-bold font-sans text-foreground leading-tight">
                                {exp.level}
                            </h3>
                            <div className="flex items-center gap-2 mt-1.5">
                                {exp.link ? (
                                    <a
                                        href={exp.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-accent font-semibold hover:underline transition-all inline-flex items-center gap-1.5 text-base"
                                        onClick={(e) => e.stopPropagation()}
                                    >
                                        {exp.company}
                                        <ExternalLink className="w-3.5 h-3.5 opacity-60" />
                                    </a>
                                ) : (
                                    <span className="text-accent font-semibold text-base">
                                        {exp.company}
                                    </span>
                                )}
                            </div>
                        </div>

                        {/* Date badge & toggle */}
                        <div className="flex items-center gap-4 flex-shrink-0">
                            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 text-accent font-mono text-sm font-medium">
                                <Calendar className="w-3.5 h-3.5" />
                                {exp.years}
                            </span>
                            <div
                                className={`w-8 h-8 rounded-full flex items-center justify-center bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`}
                            >
                                <ChevronDown className="w-4 h-4 text-muted-foreground" />
                            </div>
                        </div>
                    </div>

                    {/* Skills — always visible as compact pills */}
                    {exp.skills.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mt-4 ml-0 md:ml-20">
                            {exp.skills.map((skill, idx) => (
                                <span
                                    key={idx}
                                    className="bg-secondary/60 border border-black/10 dark:border-white/10 px-2.5 py-0.5 rounded-full text-xs font-mono text-muted-foreground"
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>
                    )}
                </button>

                {/* Expandable content */}
                <AnimatePresence>
                    {isExpanded && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                            className="overflow-hidden"
                        >
                            <div className="px-6 md:px-8 pb-6 md:pb-8 md:pl-24 border-t border-black/5 dark:border-white/5 pt-6">
                                {/* Description */}
                                <p className="text-muted-foreground leading-relaxed mb-6">
                                    {exp.description}
                                </p>

                                {/* Achievements */}
                                {exp.achievements?.length > 0 && (
                                    <div className="bg-black/[0.03] dark:bg-white/[0.03] p-5 rounded-xl border border-black/5 dark:border-white/5 mb-6">
                                        <h5 className="font-semibold mb-4 flex items-center gap-2 text-sm uppercase tracking-wider text-muted-foreground">
                                            <Briefcase className="w-4 h-4 text-accent" />
                                            Key Achievements
                                        </h5>
                                        <ul className="space-y-3">
                                            {exp.achievements.map(
                                                (achievement, idx) => (
                                                    <li
                                                        key={idx}
                                                        className="flex gap-3 text-base text-foreground/80 leading-relaxed"
                                                    >
                                                        <span className="text-accent mt-0.5 flex-shrink-0">
                                                            ▹
                                                        </span>
                                                        <span>
                                                            {achievement}
                                                        </span>
                                                    </li>
                                                ),
                                            )}
                                        </ul>
                                    </div>
                                )}

                                {/* Clients / Projects */}
                                {exp.clients && exp.clients.length > 0 && (
                                    <div className="space-y-4">
                                        <h5 className="font-semibold mb-1 flex items-center gap-2 text-sm uppercase tracking-wider text-muted-foreground border-b border-black/5 dark:border-white/5 pb-2">
                                            <Briefcase className="w-4 h-4 text-accent" />
                                            Key Projects & Clients
                                        </h5>
                                        <div className="grid grid-cols-1 gap-4">
                                            {exp.clients.map((client, idx) => (
                                                <div key={idx} className="bg-black/[0.02] dark:bg-white/[0.02] p-5 rounded-xl border border-black/5 dark:border-white/5 hover:border-accent/20 transition-all duration-300">
                                                    <div className="flex items-start gap-4 mb-4">
                                                        {client.logo && (
                                                            <div className="relative w-14 h-14 bg-white rounded-lg p-1.5 shadow-sm border border-black/5 flex items-center justify-center flex-shrink-0">
                                                                <Image src={client.logo} alt={client.name} fill className="object-contain p-1.5" />
                                                            </div>
                                                        )}
                                                        <div className="flex-1 min-w-0">
                                                            {client.link ? (
                                                                <a href={client.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:opacity-80 transition-opacity">
                                                                    <h6 className="font-bold text-foreground text-lg leading-tight hover:text-accent transition-colors">
                                                                        {client.name}
                                                                    </h6>
                                                                    <ExternalLink className="w-3.5 h-3.5 text-accent opacity-70" />
                                                                </a>
                                                            ) : (
                                                                <h6 className="font-bold text-foreground text-lg leading-tight">
                                                                    {client.name}
                                                                </h6>
                                                            )}
                                                            <div className="flex flex-wrap gap-1.5 mt-2">
                                                                {client.tools.map((tool, tIdx) => (
                                                                    <span key={tIdx} className="bg-accent/10 border border-accent/20 px-2.5 py-0.5 rounded-full text-xs font-mono text-accent whitespace-nowrap">
                                                                        {tool}
                                                                    </span>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <ul className="space-y-2 mt-4 md:ml-[72px]">
                                                        {client.description.map((desc, dIdx) => (
                                                            <li key={dIdx} className="flex gap-3 text-base text-foreground/80 leading-relaxed">
                                                                <span className="text-accent/60 mt-0.5 flex-shrink-0">
                                                                    ▹
                                                                </span>
                                                                <span>{desc}</span>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.div>
    );
};

const ExperienceSection = () => {
	const [expandedIndex, setExpandedIndex] = useState<number>(0); // Keep one experience open by default
	const cardRefs = React.useRef<Array<HTMLDivElement | null>>([]);
	const scrollTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null);

	const handleToggle = (index: number, clickedHeader: HTMLButtonElement) => {
		if (scrollTimer.current) {
			clearTimeout(scrollTimer.current);
			scrollTimer.current = null;
		}

		// Keep one card open at all times; clicking the active card does not close it.
		if (expandedIndex === index) return;

		const selectedCard = cardRefs.current[index];
		const previousTop = selectedCard?.getBoundingClientRect().top ?? clickedHeader.getBoundingClientRect().top;
		setExpandedIndex(index);

		// The outgoing panel changes the page height. Compensate for that shift so
		// the selected card stays at the same viewport position after the animation.
		scrollTimer.current = setTimeout(() => {
			scrollTimer.current = null;
			const currentTop = cardRefs.current[index]?.getBoundingClientRect().top;
			if (currentTop === undefined) return;

			const scrollAdjustment = currentTop - previousTop;
			if (Math.abs(scrollAdjustment) > 1) window.scrollBy(0, scrollAdjustment);
		}, 350);
	};

	return (
		<section id="experience" className="py-24 relative scroll-mt-10">
			<div className="container mx-auto px-4 md:px-8 max-w-5xl">
				<div className="mb-16 text-center">
					<span className="text-accent font-mono tracking-wider uppercase text-sm mb-2 block">My Career Path</span>
					<h2 className="text-4xl md:text-5xl font-bold font-sans">Professional Experience</h2>
					<motion.div 
                        initial={{ scaleX: 0 }} 
                        whileInView={{ scaleX: 1 }} 
                        viewport={{ once: true }} 
                        transition={{ duration: 0.5, delay: 0.2 }} 
                        className="w-24 h-1 bg-accent mx-auto mt-6 rounded-full origin-center"
                    />
				</div>

				{/* Experience cards — accordion style */}
				<div className="space-y-4">
					{experienceData.map((exp, index) => (
						<ExperienceCard
							key={index}
							exp={exp}
							index={index}
							isExpanded={expandedIndex === index}
							onToggle={(header) => handleToggle(index, header)}
							setCardRef={(node) => { cardRefs.current[index] = node; }}
						/>
					))}
				</div>
			</div>
		</section>
	);
};

export default ExperienceSection;
