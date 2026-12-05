"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";

import { projectsData } from "@/data/data";
import { TProject } from "@/types/types";

const ProjectCard = ({ project }: { project: TProject }) => {
	const {
		title,
		description,
		image,
		technologies,
		github,
		live,
		highlights,
	} = project;

	return (
        <div className="glass overflow-hidden rounded-2xl shadow-md shadow-violet-900/5 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(118,86,214,0.18)] group h-full flex flex-col border border-violet-200/80 dark:border-white/10">
            <div className="relative h-64 w-full overflow-hidden">
                {image ? (
                    <Image
                        src={image}
                        alt={title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 50vw"
                    />
                ) : (
                    <div
                        role="img"
                        aria-label={`${title} project preview`}
                        className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-violet-200 via-[#f1eaff] to-purple-300 dark:from-violet-950/70 dark:via-[#211e2b] dark:to-purple-900/50"
                    >
                        <span className="text-6xl font-bold tracking-tight text-[#5b3caf] dark:text-violet-100">
                            {title.split(/[ –-]/)[0]}
                        </span>
                    </div>
                )}
                {/* Keep image contrast on hover; the placeholder already has its own contrast. */}
                {image && (
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-60 group-hover:opacity-80 transition-opacity"></div>
                )}

                {/* Float links on image top right */}
                <div className="absolute top-4 right-4 flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0">
                    {github && (
                        <Link href={github} passHref legacyBehavior>
                            <a
                                target="_blank"
                                className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-accent hover:text-white transition-colors border border-white/20"
                            >
                                <FaGithub size={18} />
                            </a>
                        </Link>
                    )}
                    {live && (
                        <Link href={live} passHref legacyBehavior>
                            <a
                                target="_blank"
                                className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-accent hover:text-white transition-colors border border-white/20"
                            >
                                <FaExternalLinkAlt size={16} />
                            </a>
                        </Link>
                    )}
                </div>
            </div>

            <div className="p-6 md:p-8 flex-1 flex flex-col">
                <h3 className="text-2xl font-bold font-sans mb-3 text-foreground group-hover:text-accent transition-colors">
                    {title}
                </h3>
                <p className="text-muted-foreground mb-6 text-base leading-relaxed">
                    {description}
                </p>

                <div className="mb-6">
                    <h4 className="text-base font-semibold mb-3 tracking-wider text-foreground">
                        KEY FEATURES
                    </h4>
                    <ul className="space-y-2">
                        {highlights.map((highlight, idx) => (
                            <li
                                key={idx}
                                className="flex gap-2 text-base text-foreground/80 leading-relaxed"
                            >
                                <span className="text-accent min-w-[10px]">
                                    ▹
                                </span>
                                <span>{highlight}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="mt-auto pt-6 flex flex-wrap gap-2">
                    {technologies.map((tech, idx) => (
                        <span
                            key={idx}
                            className="font-mono text-sm text-accent px-2 py-1 bg-accent/10 rounded border border-accent/20"
                        >
                            {tech}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
};

const ProjectsSection = () => {
	return (
		<section id="projects" className="py-24 relative min-h-screen scroll-mt-10">
			<div className="container mx-auto px-4 md:px-8 max-w-6xl">
				<div className="mb-20 text-center">
                    <span className="text-accent font-mono tracking-wider uppercase text-sm mb-2 block">Project Showcase</span>
					<h2 className="text-4xl md:text-5xl font-bold font-sans">Innovative Projects</h2>
                    <motion.div 
                        initial={{ scaleX: 0 }} 
                        whileInView={{ scaleX: 1 }} 
                        viewport={{ once: true }} 
                        transition={{ duration: 0.5, delay: 0.2 }} 
                        className="w-24 h-1 bg-accent mx-auto mt-6 rounded-full origin-center"
                    />
				</div>

				<div className="grid gap-8 lg:grid-cols-2">
					{projectsData.map((project, index) => (
						<motion.div
							key={index}
							initial={{ opacity: 0, y: 50 }}
							whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
							transition={{ duration: 0.5, delay: index * 0.1 }}
						>
							<ProjectCard project={project} />
						</motion.div>
					))}
				</div>
			</div>
		</section>
	);
};

export default ProjectsSection;
