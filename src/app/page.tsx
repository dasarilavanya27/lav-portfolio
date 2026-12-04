import HeroSection from "@/components/sections/HeroSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import SkillsSection from "@/components/sections/SkillsSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import EducationSection from "@/components/sections/EducationSection";
import ContactSection from "@/components/sections/ContactSection";
import Footer from "@/components/Footer";
import { Toaster } from "@/components/ui/toaster";

export default function Home() {
	return (
		<div className="flex flex-col">
            <HeroSection />
            <ExperienceSection />
            <SkillsSection />
            {/* <DSASection /> */}
            <ProjectsSection />
            <EducationSection />
            <ContactSection />
            
            <Footer />
            <Toaster />
		</div>
	);
}
