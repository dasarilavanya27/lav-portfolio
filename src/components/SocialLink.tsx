import Link from "next/link";
import { motion } from "framer-motion";

import { TSocialLink } from "@/types/types";

const SocialLink = ({
	href,
	icon: Icon,
	label,
	backgroundColor,
}: TSocialLink) => (
	<Link href={href} passHref legacyBehavior>
		<motion.a
			target="_blank"
			rel="noopener noreferrer"
			style={{ backgroundColor }}
			className="w-10 h-10 text-white transition-colors flex justify-center items-center rounded-lg"
			whileHover={{ scale: 1.2, rotate: 5 }}
			whileTap={{ scale: 0.9 }}
		>
			<Icon size={22} />
			<span className="sr-only">{label}</span>
		</motion.a>
	</Link>
);

export default SocialLink;
