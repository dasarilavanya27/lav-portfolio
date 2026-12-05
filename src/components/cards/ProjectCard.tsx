import Image from "next/image";
import Link from "next/link";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";

import { TProject } from "@/types/types";
interface ProjectCardProps {
	project: TProject;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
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
		<div className="bg-secondary/10 p-6 rounded-lg shadow-lg hover:shadow-accent/20 transition-all duration-300">
			{image ? <Image
				src={image}
				alt={title}
				width={800}
				height={600}
				className="w-full h-auto object-cover rounded-lg mb-6"
			/> : <div className="mb-6 flex h-56 items-center justify-center rounded-lg bg-gradient-to-br from-violet-400/25 via-[#f2eefa] dark:via-[#211e2b] to-purple-300/25 dark:to-purple-300/20"><span className="text-6xl font-bold text-white/80">C</span></div>}
			<h3 className="h3 mb-4">{title}</h3>
			<p className="text-white/60 mb-4">{description}</p>
			<div className="flex flex-wrap gap-3 mb-4">
				{technologies.map((tech, idx) => (
					<span
						key={idx}
						className="bg-accent/20 text-accent px-3 py-1 rounded-sm text-sm"
					>
						{tech}
					</span>
				))}
			</div>
			<h4 className="text-lg font-semibold mb-2">Key Features:</h4>
			<ul className="list-disc list-inside text-white/60 mb-6">
				{highlights.map((highlight, idx) => (
					<li key={idx} className="mb-2">
						{highlight}
					</li>
				))}
			</ul>
			<div className="flex gap-8">
				{github && <Link href={github} passHref legacyBehavior>
					<a
						target="_blank"
						className="flex items-center gap-2 text-accent transition-colors"
					>
						<FaGithub /> GitHub
					</a>
				</Link>}
				{live.length != 0 && (
					<Link href={live} passHref legacyBehavior>
						<a
							target="_blank"
							className="flex items-center gap-2 text-accent transition-colors"
						>
							<FaExternalLinkAlt /> Live Demo
						</a>
					</Link>
				)}
			</div>
		</div>
	);
};

export default ProjectCard;
