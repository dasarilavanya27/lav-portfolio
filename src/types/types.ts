import { IconType } from "react-icons";

export type TClient = {
	name: string;
	logo: string;
	tools: string[];
	description: string[];
	link?: string;
};

export type TRoute = {
	name: string;
	path: string;
};

export type TEducation = {
	degree: string;
	institution: string;
	link: string;
	year: string;
	description: string;
	coursework: string[];
	icon: JSX.Element;
};

export type TExperience = {
	level: string;
	company: string;
	years: string;
	description: string;
	emoji: JSX.Element;
	logo: string;
	color: string;
	skills: string[];
	achievements: string[];
	clients?: TClient[];
	link?: string;
};

export type TCertification = {
	title: string;
	description: string;
	skills: string[];
	issuer: string;
	issuerLink: string;
	issuedOn: string;
	image: string;
	link: string;
	credentialNumber?: string;
};

export type TProject = {
	title: string;
	description: string;
	image: string;
	technologies: string[];
	github: string;
	live: string;
	highlights: string[];
};

export type TSocialLink = {
	href: string;
	icon: IconType;
	label: string;
	backgroundColor: string;
};

export type TSkill = {
	name: string;
	icon: string;
};

export interface SkillCategory {
	category: string;
	skills: TSkill[];
}
