"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FaExternalLinkAlt } from "react-icons/fa";

import { certificationsData, educationData } from "@/data/data";
import CertificationCard from "@/components/cards/CertificationCard";
import { TEducation } from "@/types/types";

const EducationCard = ({
    education,
    isFeatured = false,
}: {
    education: TEducation;
    isFeatured?: boolean;
}) => {
    const { degree, institution, link, year, description, coursework, icon } =
        education;
    const institutionParts = institution.match(/^(.*\s)([^,\s]+\s+[^,\s]+),\s*(.+)$/);
    const institutionPrefix = institutionParts?.[1] ?? "";
    const institutionTail = institutionParts
        ? `${institutionParts[2]}, ${institutionParts[3]}`
        : institution;

    return (
        <div
            className={`glass p-8 rounded-2xl h-full border border-black/5 dark:border-white/5 transition-all hover:border-accent/30 ${isFeatured ? "bg-gradient-to-br from-secondary/40 to-transparent" : ""}`}
        >
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center text-2xl flex-shrink-0">
                        {icon}
                    </div>
                    <div>
                        <h3 className="text-2xl font-bold font-sans">
                            {degree}
                        </h3>
                        <div className="mt-1 text-lg text-foreground/80">
                            {institutionPrefix}
                            <span className="inline-flex items-center gap-2 whitespace-nowrap">
                                {institutionTail}
                                {link && (
                                    <Link href={link} passHref legacyBehavior>
                                        <a
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={`Visit ${institution}`}
                                            className="text-accent transition-colors hover:text-accent-hover"
                                        >
                                            <FaExternalLinkAlt size={12} />
                                        </a>
                                    </Link>
                                )}
                            </span>
                        </div>
                    </div>
                </div>
                {year && <div className="inline-flex self-start items-center px-4 py-2 rounded-full bg-accent text-white font-mono text-sm font-semibold whitespace-nowrap">
                    {year}
                </div>}
            </div>

            {description && <p className="text-muted-foreground leading-relaxed mb-8">
                {description}
            </p>}

            {coursework.length > 0 && (
                <div>
                    <h4 className="text-sm font-bold font-sans uppercase tracking-widest text-foreground mb-4">
                        Certifications & Highlights
                    </h4>
                    <div className="mt-auto flex flex-wrap gap-2">
                        {coursework.map((course, idx) => (
                            <span
                                key={idx}
                                className="font-mono text-sm text-accent px-2 py-1 bg-accent/10 rounded border border-accent/20"
                            >
                                {course}
                            </span>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

const EducationSection = () => {
    const bachelorsData = educationData[0];
    const secondaryData = educationData.slice(1);

    return (
        <section
            id="education"
            className="py-24 relative min-h-screen scroll-mt-10 bg-secondary/30"
        >
            <div className="container mx-auto px-4 md:px-8 max-w-6xl">
                <div className="mb-20 text-center">
                    <span className="text-accent font-mono tracking-wider uppercase text-sm mb-2 block">
                        Academic Journey
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold font-sans">
                        My Education
                    </h2>
                    <motion.div 
                        initial={{ scaleX: 0 }} 
                        whileInView={{ scaleX: 1 }} 
                        viewport={{ once: true }} 
                        transition={{ duration: 0.5, delay: 0.2 }} 
                        className="w-24 h-1 bg-accent mx-auto mt-6 rounded-full origin-center"
                    />
                </div>

                <div className="grid gap-6 grid-cols-1 lg:grid-cols-12 mb-8">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.5 }}
                        className="lg:col-span-12 xl:col-span-12"
                    >
                        <EducationCard
                            education={bachelorsData}
                            isFeatured={true}
                        />
                    </motion.div>
                </div>

                <div className="grid gap-6 grid-cols-1 md:grid-cols-2">
                    {secondaryData.map((edu, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <EducationCard education={edu} />
                        </motion.div>
                    ))}
                </div>

                <div className="mt-24">
                    <div className="mb-16 text-center">
                        <span className="text-accent font-mono tracking-wider uppercase text-sm mb-2 block">
                            Credentials
                        </span>
                        <h3 className="text-4xl md:text-5xl font-bold font-sans">
                            My Certifications
                        </h3>
                        <motion.div
                            initial={{ scaleX: 0 }}
                            whileInView={{ scaleX: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="w-24 h-1 bg-accent mx-auto mt-6 rounded-full origin-center"
                        />
                    </div>
                    <div className="grid gap-8 grid-cols-1 md:grid-cols-2 max-w-5xl mx-auto mb-16">
                        {certificationsData.map((certification, index) => (
                            <motion.div
                                key={certification.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                            >
                                <CertificationCard certification={certification} />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default EducationSection;
