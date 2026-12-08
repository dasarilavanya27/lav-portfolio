import {
	certificationsData,
	educationData,
	experienceData,
	profile,
	projectsData,
	skillsData,
} from "@/data/data";

/** Public portfolio facts supplied to the assistant as its only source of truth. */
export const assistantName = profile.name;

export const assistantProfile = [
	`Name: ${profile.name}`,
	`Role: ${profile.title}`,
	`Location: ${profile.location}`,
	`Summary: ${profile.summary}`,
	"",
	"Experience:",
	...experienceData.flatMap((experience) => [
		`${experience.level} at ${experience.company} (${experience.years}): ${experience.description}`,
		...(experience.clients ?? []).flatMap((client) => [
			`${client.name}: ${client.description.join(" ")}`,
			`Technologies used for ${client.name}: ${client.tools.join(", ")}`,
		]),
	]),
	"",
	"Projects:",
	...projectsData.map(
		(project) =>
			`${project.title}: ${project.description} Technologies: ${project.technologies.join(", ")}.`,
	),
	"",
	"Skills:",
	...skillsData.map(
		(category) =>
			`${category.category}: ${category.skills.map((skill) => skill.name).join(", ")}`,
	),
	"",
	"Education:",
	...educationData.map(
		(education) =>
			`${education.degree}, ${education.institution} (${education.year}). ${education.coursework.length ? `Additional details: ${education.coursework.join("; ")}` : ""}`,
	),
	"",
	"Certifications:",
	...certificationsData.map(
		(certification) =>
			`${certification.title}, issued by ${certification.issuer} (${certification.issuedOn}). ${certification.description}`,
	),
].join("\n");
