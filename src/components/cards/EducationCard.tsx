import Link from "next/link";
import { FaExternalLinkAlt } from "react-icons/fa";

import { TEducation } from "@/types/types";

interface EducationCardProps {
	education: TEducation;
}

const EducationCard: React.FC<EducationCardProps> = ({ education }) => {
	const { degree, institution, link, year, description, coursework, icon } =
		education;
	return (
		<div className="bg-secondary/10 p-6 rounded-lg shadow-lg hover:shadow-accent/20 transition-all duration-300">
			<div className="flex items-center mb-4">
				<span className="text-accent text-3xl mr-4">{icon}</span>
				<h3 className="h3 ml-4">{degree}</h3>
			</div>
			<div className="flex items-center mb-4">
				<p className="text-white text-lg">{institution}</p>
				<span className="text-accent text-md ml-6">
					<Link href={link} passHref legacyBehavior>
						<a target="_blank">
							<FaExternalLinkAlt />
						</a>
					</Link>
				</span>
			</div>
			<p className="text-accent mb-4">{year}</p>
			<p className="text-white/60 mb-6">{description}</p>
			{coursework.length != 0 && (
				<div className="flex flex-wrap gap-2 mb-4">
					{coursework.map((course, idx) => (
						<span
							key={idx}
							className="bg-accent/20 text-accent px-3 py-1 rounded-sm text-sm"
						>
							{course}
						</span>
					))}
				</div>
			)}
		</div>
	);
};

export default EducationCard;
