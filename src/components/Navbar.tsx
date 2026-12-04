"use client";

import Link from "next/link";
import { routes } from "@/lib/routes";
import { TRoute } from "@/types/types";
import { useActiveSection } from "@/hooks/useActiveSection";

const Navbar = () => {
	const validSectionIds = routes.map((r) => r.path);
	const activeSection = useActiveSection(validSectionIds, "#hero");

	const handleScroll = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, path: string) => {
		e.preventDefault();
		const targetId = path.replace('#', '');
		const element = document.getElementById(targetId);
		if (element) {
			const offsetTop = element.getBoundingClientRect().top + window.scrollY - 100;
			window.scrollTo({
				top: offsetTop,
				behavior: "smooth",
			});
		}
	};

	return (
		<nav className="flex gap-4 md:gap-6 lg:gap-10 font-medium">
			{routes.map((route: TRoute, index) => {
				if (route.name === "Contact") return null; // Let's talk handles this

				const isActive = activeSection === route.path;

				return (
					<Link 
						href={route.path} 
						key={index}
						onClick={(e) => handleScroll(e, route.path)}
					>
						<div className="group relative">
							<span
								className={`transition-colors duration-300 ${
									isActive ? "text-accent font-semibold" : "text-muted-foreground hover:text-accent dark:text-white/80 dark:hover:text-white"
								}`}
							>
								{route.name !== "Home" ? `/${route.name}` : route.name}
							</span>
							<span
								className={`absolute left-0 -bottom-1 w-full h-[2px] bg-accent transition-transform duration-300 origin-left ${
									isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
								}`}
							></span>
						</div>
					</Link>
				);
			})}
		</nav>
	);
};

export default Navbar;
