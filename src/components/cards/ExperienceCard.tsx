import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronUp, ExternalLink } from "lucide-react";

import { TExperience } from "@/types/types";

interface ExperienceCardProps {
	exp: TExperience;
	index: number;
}

const ExperienceCard: React.FC<ExperienceCardProps> = ({ exp, index }) => {
	const {
		level,
		company,
		years,
		description,
		logo,
		color,
		skills,
		achievements,
		clients,
	} = exp;

	const cardRef = useRef(null);
	const isInView = useInView(cardRef, { once: true, margin: "-100px" });
	const isEven = index % 2 === 0;
	const [showAllAchievements, setShowAllAchievements] = useState(false);

	const toggleAchievements = () => {
		setShowAllAchievements(!showAllAchievements);
	};

	const visibleAchievements = showAllAchievements
		? achievements
		: achievements.slice(0, 1);

	return (
        <div className="flex items-center justify-center mb-16" ref={cardRef}>
            <motion.div
                className={`w-full md:w-5/12 ${
                    isEven ? "md:mr-auto" : "md:ml-auto"
                }`}
                initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                animate={
                    isInView
                        ? { opacity: 1, x: 0 }
                        : { opacity: 0, x: isEven ? -50 : 50 }
                }
                transition={{ duration: 0.5, delay: 0.2 }}
            >
                <div
                    className={`bg-secondary/10 mx-3 text-white p-6 rounded-lg shadow-lg transition-all duration-300 hover:shadow-accent/20 hover:scale-105 relative`}
                >
                    <div className="flex items-center mb-4">
                        <div
                            className={`w-12 h-12 ${color} rounded-full flex items-center justify-center mr-4`}
                        >
                            <Image
                                src={logo}
                                alt="Worked company logo"
                                width={28}
                                height={28}
                                className="object-contain"
                            />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold">{level}</h3>
                            <h4 className="text-lg font-semibold text-accent">
                                {company}
                            </h4>
                        </div>
                    </div>
                    <p className="text-sm opacity-80 mb-2">{years}</p>
                    <p className="mb-4">{description}</p>
                    {skills.length !== 0 && (
                        <div className="mb-4">
                            <h5 className="font-semibold mb-2">Key Skills:</h5>
                            <div className="flex flex-wrap gap-2">
                                {skills.map((skill: string, idx: number) => (
                                    <span
                                        key={idx}
                                        className="bg-accent/20 text-accent px-2 py-1 rounded-sm text-sm"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}
                    {achievements && achievements.length > 0 && (
                        <div>
                            <h5 className="font-semibold mb-2">
                                Achievements:
                            </h5>
                            <ul className="list-disc list-inside text-white/60">
                                {visibleAchievements.map(
                                    (achievement: string, idx: number) => (
                                        <li key={idx} className="mb-1">
                                            {achievement}
                                        </li>
                                    ),
                                )}
                                {!showAllAchievements &&
                                    achievements.length > 2 && (
                                        <li className="mb-1">...</li>
                                    )}
                            </ul>
                            {achievements.length > 2 && (
                                <Button
                                    variant="link"
                                    size="sm"
                                    onClick={toggleAchievements}
                                    className="mt-2 text-accent"
                                >
                                    {showAllAchievements ? (
                                        <>
                                            Show Less{" "}
                                            <ChevronUp className="ml-2 h-4 w-4" />
                                        </>
                                    ) : (
                                        <>
                                            Show More{" "}
                                            <ChevronDown className="ml-2 h-4 w-4" />
                                        </>
                                    )}
                                </Button>
                            )}
                        </div>
                    )}

                    {clients && clients.length > 0 && (
                        <div className="mt-6">
                            <h5 className="font-semibold mb-4 text-accent text-lg border-b border-white/20 pb-2">
                                Key Projects & Clients
                            </h5>
                            <div className="space-y-6">
                                {clients.map((client, idx) => (
                                    <div
                                        key={idx}
                                        className="bg-black/20 p-4 rounded-xl shadow-inner"
                                    >
                                        <div className="flex items-center gap-3 mb-3">
                                            {client.logo && (
                                                <div className="relative w-12 h-12 bg-white rounded-md flex items-center justify-center flex-shrink-0">
                                                    <Image
                                                        src={client.logo}
                                                        alt={client.name}
                                                        fill
                                                        className="object-contain rounded-md p-1"
                                                    />
                                                </div>
                                            )}
                                            <div>
                                                {client.link ? (
                                                    <a
                                                        href={client.link}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="inline-flex items-center gap-1.5 hover:opacity-80 transition-opacity"
                                                    >
                                                        <h6 className="font-bold text-white text-base hover:text-accent transition-colors">
                                                            {client.name}
                                                        </h6>
                                                        <ExternalLink className="w-3.5 h-3.5 text-accent" />
                                                    </a>
                                                ) : (
                                                    <h6 className="font-bold text-white text-base">
                                                        {client.name}
                                                    </h6>
                                                )}
                                                <div className="flex flex-wrap gap-1 mt-1">
                                                    {client.tools.map(
                                                        (tool, tIdx) => (
                                                            <span
                                                                key={tIdx}
                                                                className="bg-accent/10 border border-accent/20 px-1.5 py-0.5 rounded text-[10px] uppercase tracking-wider text-accent font-medium"
                                                            >
                                                                {tool}
                                                            </span>
                                                        ),
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                        <ul className="list-disc list-inside text-white/70 text-sm space-y-1.5 ml-1 marker:text-accent/50">
                                            {client.description.map(
                                                (desc, dIdx) => (
                                                    <li
                                                        key={dIdx}
                                                        className="leading-snug"
                                                    >
                                                        {desc}
                                                    </li>
                                                ),
                                            )}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </motion.div>
        </div>
    );
};

export default ExperienceCard;
