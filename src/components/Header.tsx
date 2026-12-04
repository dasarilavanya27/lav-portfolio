"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import Navbar from "@/components/Navbar";
import MobileNavbar from "@/components/MobileNavbar";
import { ThemeToggle } from "@/components/ThemeToggle";
import { profile } from "@/data/data";

const Header = () => {
    const [scrolled, setScrolled] = useState(false);
    
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

	return (
		<header className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? "glass shadow-md py-4" : "bg-transparent py-6"}`}>
            <div className="container mx-auto px-6 md:px-8">
                <div className="flex justify-between items-center">
                    <Link 
                        href="/" 
                        onClick={(e) => {
                            if (window.location.pathname === "/") {
                                e.preventDefault();
                                window.scrollTo({ top: 0, behavior: "smooth" });
                            }
                        }}
                    >
                        <h1 className="text-3xl font-bold font-sans tracking-tight">
                            {profile.name.split(" ")[0]}<span className="text-accent">.</span>
                        </h1>
                    </Link>

                    {/* Desktop Navbar */}
                    <div className="hidden md:flex justify-center items-center gap-6 lg:gap-8">
                        <Navbar />
                        <div className="flex items-center gap-4 border-l border-white/20 pl-4 ml-2">
                            <ThemeToggle />
                            <Link 
                                href="#contact" 
                                onClick={(e) => {
                                    if (window.location.pathname === "/") {
                                        e.preventDefault();
                                        const element = document.getElementById("contact");
                                        if (element) {
                                            const offsetTop = element.getBoundingClientRect().top + window.scrollY - 100;
                                            window.scrollTo({ top: offsetTop, behavior: "smooth" });
                                        }
                                    }
                                }}
                                className="hidden lg:block group relative px-4 py-1 rounded-md border border-accent text-accent overflow-hidden transition-all"
                            >
                                <span className="absolute left-0 top-0 bottom-0 w-0 bg-accent transition-all duration-300 ease-out group-hover:w-full z-0"></span>
                                <span className="relative z-10 group-hover:text-white transition-colors duration-300">
                                    Let&apos;s Talk
                                </span>
                            </Link>
                        </div>
                    </div>

                    {/* Mobile Navbar */}
                    <div className="md:hidden flex items-center gap-4">
                        <ThemeToggle />
                        <MobileNavbar />
                    </div>
                </div>
            </div>
		</header>
	);
};

export default Header;
