"use client";

import Link from "next/link";
import { Fade } from "react-awesome-reveal";
import { motion } from "framer-motion";
import { FaDownload } from "react-icons/fa";
import { TypeAnimation } from "react-type-animation";
import Image from "next/image";

import SocialHandle from "@/components/SocialHandle";
import { Button } from "@/components/ui/button";
import { metrics, profile, resumeDriveLink, heroTitles } from "@/data/data";

const HeroSection = () => {
	const typeAnimationSequence = [
		"A",
		0,
		...heroTitles.flatMap((text) => [text, 500]),
	];

	return (
        <section
            id="hero"
            className="min-h-[90vh] flex items-center relative overflow-hidden pt-20 pb-16"
        >
            {/* Background Orbs */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent opacity-20 dark:opacity-10 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
            <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-violet-300 opacity-20 dark:opacity-10 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
            <div className="absolute -bottom-8 left-1/2 w-96 h-96 bg-purple-300 opacity-20 dark:opacity-10 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>

            <div className="container mx-auto px-6 md:px-8 relative z-10">
                <div className="flex flex-col xl:flex-row items-center justify-between gap-12">
                    <div className="text-center xl:text-left order-2 xl:order-none flex-1">
                        <Fade duration={1000} cascade damping={0.1}>
                            <span className="text-xl md:text-2xl font-medium tracking-wide text-muted-foreground">
                                Hello, I&apos;m
                            </span>
                            <h1 className="h1 mt-2 mb-6">
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-[#a58ce8] dark:to-[#d6c7ff]">
                                    {profile.name}
                                </span>
                            </h1>
                        </Fade>

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5, duration: 1 }}
                            className="mb-6 min-h-[44px] text-xl font-bold text-foreground sm:text-2xl md:text-3xl"
                        >
                            <TypeAnimation
                                preRenderFirstString
                                sequence={typeAnimationSequence}
                                speed={50}
                                deletionSpeed={30}
                                repeat={Infinity}
                                className="custom-cursor font-sans"
                            />
                        </motion.div>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.8, duration: 0.8 }}
                            className="max-w-[600px] mb-10 text-lg mx-auto xl:mx-0 text-muted-foreground leading-relaxed"
                        >
                            {profile.summary}
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.95, duration: 0.8 }}
                            className="mb-8 grid w-full max-w-[600px] grid-cols-1 overflow-hidden rounded-2xl border border-black/10 bg-white/80 text-left shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/[0.04] sm:grid-cols-3"
                        >
                            {metrics.map((metric, index) => (
                                <div
                                    key={metric.label}
                                    className={`px-5 py-4 sm:px-4 md:px-5 ${index > 0 ? "border-t border-black/10 dark:border-white/10 sm:border-l sm:border-t-0" : ""}`}
                                >
                                    <p className={`whitespace-nowrap font-bold tracking-tight text-foreground ${metric.value.includes("→") ? "text-lg sm:text-xl md:text-2xl" : "text-2xl md:text-3xl"}`}>
                                        {metric.value}
                                    </p>
                                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground md:text-sm">
                                        {metric.label}
                                    </p>
                                </div>
                            ))}
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1, duration: 0.8 }}
                            className="flex flex-col sm:flex-row items-center gap-8 justify-center xl:justify-start"
                        >
                            <SocialHandle />

                            <Link
                                href={resumeDriveLink}
                                passHref
                                legacyBehavior
                            >
                                <a
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center"
                                >
                                    <Button
                                        size="lg"
                                        className="w-full sm:w-auto flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-white dark:text-[#17151f] dark:hover:bg-[#a88af5] shadow-[0_0_20px_rgba(118,86,214,0.18)] hover:shadow-[0_0_30px_rgba(118,86,214,0.32)] dark:shadow-[0_0_20px_rgba(182,156,255,0.24)] dark:hover:shadow-[0_0_30px_rgba(182,156,255,0.42)] transition-all rounded-full px-8 py-6 text-lg font-semibold"
                                    >
                                        <FaDownload className="mr-2 h-5 w-5" />
                                        RESUME
                                    </Button>
                                </a>
                            </Link>
                        </motion.div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        transition={{ delay: 0.2, duration: 1, type: "spring" }}
                        className="order-1 xl:order-none flex-1 flex justify-center xl:justify-end"
                    >
                        <div className="relative w-[280px] h-[280px] md:w-[400px] md:h-[400px] xl:w-[500px] xl:h-[500px]">
                            {/* Animated gradient border ring */}
                            {/* <div className="absolute inset-0 rounded-full border-2 border-dashed border-accent/40 animate-[spin_20s_linear_infinite]"></div> */}
                            {/* <div className="absolute inset-4 rounded-full border border-solid border-accent/20"></div> */}

                            {/* Floating image container */}
                            <motion.div
                                animate={{ y: [0, -15, 0] }}
                                transition={{
                                    repeat: Infinity,
                                    duration: 6,
                                    ease: "easeInOut",
                                }}
                                className="absolute inset-8 rounded-full overflow-hidden border-4 border-black/10 dark:border-white/10 shadow-2xl"
                            >
                                <Image
                                    src="/lavanya-profile.png"
                                    priority
                                    quality={100}
                                    fill
                                    alt={profile.name}
                                    className="object-cover"
                                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                />
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
