"use client";

import { FaGithub, FaGoogle, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { SiLeetcode } from "react-icons/si";

import { profile, socialHandles } from "@/data/data";

const Footer = () => {
	const currentYear = new Date().getFullYear();

	return (
        <footer className="bg-[var(--ifm-footer-background-color)] border-t border-white/10 pt-12 pb-8 transition-colors duration-300">
            <div className="container mx-auto px-4 md:px-8">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex flex-col items-center md:items-start">
                        <h2 className="text-2xl font-bold font-sans tracking-tight mb-2">
                            {profile.name}<span className="text-accent">.</span>
                        </h2>
                        <p className="text-muted-foreground text-base text-center md:text-left max-w-sm leading-relaxed">
                            {profile.summary}
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-x-12 gap-y-4 text-muted-foreground text-base font-medium">
                        <a
                            href={socialHandles.LinkedIn.url || "#"}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 hover:text-[#0E76A8] transition-colors"
                        >
                            <FaLinkedin size={18} /> <span>LinkedIn</span>
                        </a>
                        <a
                            href={socialHandles.Google.url || "#"}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 hover:text-[#EA4336] transition-colors"
                        >
                            <FaGoogle size={18} /> <span>Google</span>
                        </a>
                        {socialHandles.Github.url && <a
                            href={socialHandles.Github.url || "#"}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 hover:text-foreground transition-colors"
                        >
                            <FaGithub size={18} /> <span>GitHub</span>
                        </a>}
                        <a
                            href={socialHandles.Leetcode.url || "#"}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 hover:text-[#FFB700] transition-colors"
                        >
                            <SiLeetcode size={18} /> <span>Leetcode</span>
                        </a>
                        {socialHandles.X.url && <a
                            href={socialHandles.X.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 hover:text-foreground transition-colors"
                        >
                            <FaXTwitter size={18} /> <span>X</span>
                        </a>}
                    </div>
                </div>

                <div className="border-t border-white/10 mt-8 pt-8 flex justify-center items-center text-base text-muted-foreground">
                    <p>
                        &copy; {currentYear}{" "}
                        <a
                            href={socialHandles.LinkedIn.url || "#"}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-accent"
                        >
                            {profile.name}
                        </a>
                        . All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
