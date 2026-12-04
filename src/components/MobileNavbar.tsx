"use client";

import { useState, useEffect } from "react";
import { CiMenuFries } from "react-icons/ci";
import Link from "next/link";

import {
	Sheet,
	SheetContent,
	SheetTitle,
	SheetTrigger,
} from "@/components/ui/sheet";
import { routes } from "@/lib/routes";
import { TRoute } from "@/types/types";
import { useActiveSection } from "@/hooks/useActiveSection";
import { profile } from "@/data/data";

const MobileNavbar = () => {
	const [isOpen, setIsOpen] = useState(false);
	
	const validSectionIds = routes.map((r) => r.path);
	const activeSection = useActiveSection(validSectionIds, "#hero");

	useEffect(() => {
		const handleResize = () => {
			if (window.innerWidth >= 768) {
				setIsOpen(false);
			}
		};

		window.addEventListener("resize", handleResize);
		return () => window.removeEventListener("resize", handleResize);
	}, []);

	const handleScroll = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, path: string) => {
		e.preventDefault();
		setIsOpen(false); // Close the menu
		
		setTimeout(() => {
			const targetId = path.replace('#', '');
			const element = document.getElementById(targetId);
			if (element) {
				// Include offset for navbar
				const offsetTop = element.getBoundingClientRect().top + window.scrollY - 100;
				window.scrollTo({
					top: offsetTop,
					behavior: "smooth",
				});
			}
		}, 300); // Wait for menu to close before animating scroll
	};

	return (
		<Sheet open={isOpen} onOpenChange={setIsOpen}>
			<SheetTrigger asChild>
				<button
					className="flex justify-center items-center p-2 rounded-md hover:bg-accent/10 transition-colors"
					aria-label="Open menu"
				>
					<CiMenuFries className="text-[28px] text-accent" />
				</button>
			</SheetTrigger>
			<SheetContent className="flex flex-col glass border-l-0 w-[300px] sm:w-[400px]">
				<SheetTitle></SheetTitle>
				<div className="mt-14 mb-10 text-center">
					<Link 
						href="#hero" 
						onClick={(e) => handleScroll(e, "#hero")}
					>
						<h1 className="text-4xl font-bold font-sans">
							{profile.name.split(" ")[0]}<span className="text-accent">.</span>
						</h1>
					</Link>
				</div>

				<nav className="flex flex-col justify-center items-center gap-8 font-medium text-lg">
					{routes.map((route: TRoute, index) => {
						const isActive = activeSection === route.path;

						return (
							<Link
								href={route.path}
								key={index}
								onClick={(e) => handleScroll(e, route.path)}
							>
								<div className="group relative px-4 py-2">
									<span
										className={`transition-colors duration-300 ${
											isActive ? "text-accent font-semibold" : "text-muted-foreground hover:text-accent dark:text-white/80 dark:hover:text-white"
										}`}
									>
										{route.name !== "Home" ? `/${route.name}` : route.name}
									</span>
									<span
										className={`absolute left-0 bottom-0 w-full h-[2px] bg-accent transition-transform duration-300 origin-center ${
											isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
										}`}
									></span>
								</div>
							</Link>
						)
					})}
				</nav>
			</SheetContent>
		</Sheet>
	);
};

export default MobileNavbar;
