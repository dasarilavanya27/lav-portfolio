"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Icon } from "@iconify/react";

import { skillsData } from "@/data/data";

const SkillsSection = () => {
	const [activeCategory, setActiveCategory] = useState(0);

	return (
        <section
            id="skills"
            className="py-24 relative scroll-mt-10 bg-secondary/30"
        >
            <div className="container mx-auto px-4 md:px-8 max-w-6xl">
                <div className="mb-16 text-center">
                    <span className="text-accent font-mono tracking-wider uppercase text-sm mb-2 block">
                        My Arsenal
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold font-sans">
                        Technical Skills
                    </h2>
                    <motion.div 
                        initial={{ scaleX: 0 }} 
                        whileInView={{ scaleX: 1 }} 
                        viewport={{ once: true }} 
                        transition={{ duration: 0.5, delay: 0.2 }} 
                        className="w-24 h-1 bg-accent mx-auto mt-6 rounded-full origin-center"
                    />
                </div>

                {/* Category Tabs */}
                <div className="mb-10">
                    <div className="flex flex-wrap justify-center gap-2 md:gap-3">
                        {skillsData.map((cat, idx) => (
                            <button
                                key={cat.category}
                                onClick={() => setActiveCategory(idx)}
                                className={`px-4 py-2 rounded-full text-sm font-medium font-sans whitespace-nowrap transition-all duration-200 border ${
                                    activeCategory === idx
                                        ? "bg-accent text-white border-accent shadow-lg shadow-accent/20"
                                        : "bg-white/5 border-white/10 text-muted-foreground hover:text-foreground hover:border-accent/40 hover:bg-accent/5"
                                }`}
                            >
                                {cat.category}
                                <span
                                    className={`ml-2 text-xs font-mono ${activeCategory === idx ? "text-white/70" : "text-muted-foreground/60"}`}
                                >
                                    {cat.skills.length}
                                </span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Skills Grid — animated swap */}
                <div className="min-h-[180px]">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeCategory}
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -12 }}
                            transition={{ duration: 0.25 }}
                            className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4"
                        >
                            {skillsData[activeCategory].skills.map(
                                (skill, idx) => (
                                    <motion.div
                                        key={skill.name}
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{
                                            duration: 0.2,
                                            delay: idx * 0.03,
                                        }}
                                        whileHover={{ y: -4 }}
                                        className="group relative flex flex-col items-center justify-center p-4 md:p-5 rounded-2xl cursor-default overflow-hidden"
                                    >
                                        {/* Base border & Background */}
                                        <div className="absolute inset-0 bg-white dark:bg-slate-900 border border-black/10 dark:border-white/10 rounded-2xl transition-colors group-hover:border-transparent"></div>

                                        {/* Running Border effect */}
                                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 overflow-hidden rounded-2xl">
                                            <div className="absolute -inset-[100%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#00000000_50%,hsl(var(--accent))_100%)]"></div>
                                        </div>

                                        {/* Inner Masking */}
                                        <div className="absolute inset-[1.5px] bg-white dark:bg-slate-900 rounded-[14px]"></div>

                                        <div className="relative z-10 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center">
                                            <Icon
                                                icon={skill.icon}
                                                className="text-3xl md:text-4xl transition-transform duration-300 group-hover:scale-110"
                                            />
                                        </div>
                                        <p className="relative z-10 mt-3 text-sm font-medium text-center text-muted-foreground group-hover:text-foreground transition-colors leading-tight">
                                            {skill.name}
                                        </p>
                                    </motion.div>
                                ),
                            )}
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Compact summary bar */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="mt-4 flex items-center justify-center gap-6 flex-wrap text-sm text-muted-foreground font-mono"
                >
                    <span className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-accent/60"></span>
                        {skillsData.length} Categories
                    </span>
                    <span className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-accent/60"></span>
                        {skillsData.reduce(
                            (sum, cat) => sum + cat.skills.length,
                            0,
                        )}{" "}
                        Technologies
                    </span>
                </motion.div>
            </div>
        </section>
    );
};

export default SkillsSection;
