import {
	FaCode,
	FaGraduationCap,
	FaGithub,
	FaLinkedinIn,
	FaGoogle,
} from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";

import {
	SkillCategory,
	TCertification,
	TEducation,
	TExperience,
	TProject,
} from "@/types/types";

export const profile = {
	name: "Lavanya Dasari",
	title: "Full Stack Software Engineer",
	location: "Bengaluru, India",
	email: "lavanya.dasari2702@gmail.com",
	phone: "+91 8125829967",
	linkedin: "https://linkedin.com/in/lavanyadasari",
	leetcode: "https://leetcode.com/u/Lavanyadasari27/",
	summary:
		"I build full-stack products that scale—from secure publishing used by 187K+ people to real-time delivery for 10,000 concurrent users and AI screening cut from 72 hours to 5 minutes.",
};

export const metrics = [
	{ value: "600K", label: "monthly publishes shipped for Canva" },
	{ value: "10,000", label: "concurrent users at 109 ms median (Liively)" },
	{ value: "72 h → 5 min", label: "candidate screening time (ReadyTech)" },
];

export const resumeDriveLink = "/Dasari_Lavanya__resume.pdf";
export const heroTitles = ["Full Stack Engineer", "AI Engineer"];

export const socialHandles = {
	Github: { icon: <FaGithub />, url: "https://github.com/dasarilavanya27" },
	LinkedIn: { icon: <FaLinkedinIn />, url: profile.linkedin },
	Google: { icon: <FaGoogle />, url: `mailto:${profile.email}` },
	Medium: { icon: <FaCode />, url: "" },
	Leetcode: { icon: <SiLeetcode />, url: profile.leetcode },
	X: { icon: <FaCode />, url: "" },
};

export const educationData: TEducation[] = [
	{
		degree: "Bachelor of Technology in Civil Engineering | CGPA: 8 / 10",
		institution: "Rajiv Gandhi University of Knowledge Technologies, Basar",
		link: "https://www.rgukt.ac.in/",
		year: "June 2019 – June 2023",
		description: "",
		coursework: [
			"AWS Certified AI Practitioner",
			"Stripe Certified Associate",
			"Stripe Billing",
			"Stripe Professional Developer",
			"Solved 200+ DSA problems on LeetCode",
			"Led a 50-member team to run an org-level hackathon with 450+ participants across 5 universities",
		],
		icon: <FaGraduationCap />,
	},
	{
		degree: "Pre-University Course – MPC",
		institution: "Rajiv Gandhi University of Knowledge Technologies, Basar",
		link: "https://www.rgukt.ac.in/",
		year: "2017 – 2019",
		description:
			"My Pre-University Course provided a strong foundation, igniting my passion for technology in engineering.",
		coursework: [],
		icon: <FaGraduationCap />,
	},
	{
		degree: "High School – CBSE",
		institution: "Atomic Energy Central School, Manuguru",
		link: "https://aecsmanuguru.edu.in/",
		year: "2007 – 2017",
		description:
			"My schooling under the CBSE curriculum built a strong academic foundation and encouraged holistic development through extracurricular activities.",
		coursework: [],
		icon: <FaGraduationCap />,
	},
];

const experienceSkills = [
	"React", "Next.js", "Node.js", "MySQL", "OAuth 2.0", "Claude", "NestJS",
	"GraphQL", "MongoDB", "AWS", "Stripe", "Python", "FastAPI", "Amazon Bedrock",
		"pgvector", "RAG", "TypeScript", "Express.js", "SQS", "SNS", "Cognito", "Distributed Systems",
];

export const experienceData: TExperience[] = [
	{
		level: "Software Engineer",
		company: "Everest Engineering",
		years: "Jan 2024 – Present",
		description:
			"Collaborated with international clients to build and scale web products across publishing, delivery, and AI-assisted candidate screening.",
		emoji: <FaCode className="text-2xl" />,
		logo: "",
		color: "bg-emerald-500",
		link: "",
		skills: experienceSkills,
		achievements: [],
		clients: [
			{
				name: "Canva",
				logo: "",
				tools: ["React", "Next.js", "Node.js", "MySQL", "OAuth 2.0", "Claude"],
				description: [
					"Built OAuth 2.0 integrations for YouTube, Instagram, LinkedIn and Pinterest so Canva designs publish securely across platforms, reaching 187K+ monthly users.",
					"Built the Preview UI and Publish Intents with platform-specific validation, retries and error handling, supporting 600K monthly publishes (Instagram 500K+, YouTube 97K+).",
					"Designed an AI-powered SDLC workflow with Claude and Atlassian MCP that automates requirement analysis, specs and implementation, cutting dev turnaround by 30%.",
					"Wrote custom Claude skills (Jira Create, Epic Slicer) that turn BA requirements into tickets and split epics into tasks.",
					"Introduced Spec-Driven Development with OpenSpec: specs reviewed by humans before code runs, with automated PRs after validation.",
				],
			},
			{
				name: "Liively",
				logo: "",
				tools: ["React", "NestJS", "GraphQL", "MongoDB", "AWS", "Stripe"],
				description: [
					"Engineered a real-time delivery assignment system using NestJS and GraphQL subscriptions, implementing priority-based dispatch logic and live order tracking.",
					"Designed multi-order batching (2–3 orders per trip) to cut transit time at peak volume.",
					"Built a scalable backend using AWS ECS Fargate, SQS, SNS, S3 and Cognito, supporting 10,000 concurrent users at 109 ms median response time.",
					"Integrated Stripe payment workflows and AWS services to support 10,000+ orders with 100% platform uptime.",
				],
			},
			{
				name: "ReadyTech",
				logo: "",
				tools: ["Python", "FastAPI", "LangChain", "Amazon Bedrock", "PostgreSQL", "pgvector", "RAG"],
				description: [
					"Built a RAG-based RPL evaluation platform using Python, FastAPI, Amazon Bedrock, Claude and PostgreSQL/pgvector, ingesting 2K+ VET Australian training packages and achieving 87% top-3 matching accuracy with embedding-based semantic search.",
					"Automated screening workflows through a full-stack portal, reducing turnaround from 72 hours to under 5 minutes.",
				],
			},
			{
				name: "Impact Obesity – Prospero Health",
				logo: "",
				tools: ["React Native", "TypeScript", "Node.js", "Prisma"],
				description: [
					"Developed healthcare mobile features using React Native and TypeScript, including a Food Journal for weekly tracking and a dynamic Hydration Tracker with personalized water intake calculations.",
					"Engineered a reusable DonutChart component to eliminate code duplication, backed by robust Node.js and Prisma API integrations for reliable data retrieval.",
				],
			},
		],
		},
		{
			level: "Software Engineer Intern",
			company: "Everest Engineering",
			years: "July 2023 – December 2023 · Bengaluru",
			description: "Developed full-stack features using React, TypeScript, Express.js, and MySQL, following SOLID principles, Clean Code practices, and TDD to build maintainable applications.",
			emoji: <FaCode className="text-2xl" />,
			logo: "",
			color: "bg-emerald-500",
			skills: ["React", "TypeScript", "Express.js", "MySQL", "SOLID", "Clean Code", "TDD"],
			achievements: [],
		},
	];

export const projectsData: TProject[] = [
	{
		title: "Connect",
		description:
			"Full-stack knowledge-sharing platform used by 250+ internal users, with secure authentication, media-rich discovery and S3 uploads. REST APIs and query tuning reduced API latency by 30%. GitHub Actions CI/CD with Jest automates build and deployment.",
		image: "",
		technologies: ["React", "Next.js", "Node.js", "MongoDB", "AWS S3", "GitHub Actions", "Jest"],
		github: "",
		live: "",
		highlights: [
			"Used by 250+ internal users.",
			"Secure authentication, media-rich discovery and S3 uploads.",
			"REST APIs and query tuning reduced API latency by 30%.",
			"GitHub Actions CI/CD with Jest automates build and deployment.",
		],
	},
	{
		title: "Discover Lavanya",
		description:
			"An interactive AI guide that helps visitors explore my experience and projects. It answers common questions from curated FAQs, then uses OpenAI for custom questions grounded in portfolio information.",
		image: "",
		technologies: ["Next.js", "React", "TypeScript", "OpenAI Responses API"],
		github: "https://github.com/dasarilavanya27/lavanya-portfolio",
		live: "https://lavanya-dasari.vercel.app",
		highlights: [
			"Answers visitors’ questions about Lavanya’s experience, projects, skills, education, certifications, and interests.",
			"Custom AI answers stay grounded in the portfolio profile.",
			"Daily custom-question limits help control API usage, with optional Redis-backed counting.",
		],
	},
];

const skill = (name: string, icon: string) => ({ name, icon });
export const skillsData: SkillCategory[] = [
	{
		category: "Languages",
		skills: [skill("JavaScript", "devicon:javascript"), skill("TypeScript", "devicon:typescript"), skill("Python", "devicon:python"), skill("C++", "devicon:cplusplus"), skill("SQL", "devicon:mysql")],
	},
	{
		category: "Frontend",
		skills: [skill("React", "devicon:react"), skill("Next.js", "devicon:nextjs"), skill("React Native", "devicon:react"), skill("HTML", "devicon:html5"), skill("CSS", "devicon:css3"), skill("Tamagui", "mdi:palette")],
	},
	{
		category: "Backend",
		skills: [skill("Node.js", "devicon:nodejs"), skill("NestJS", "devicon:nestjs"), skill("Express.js", "mdi:server"), skill("GraphQL", "simple-icons:graphql"), skill("REST APIs", "mdi:api"), skill("Microservices", "carbon:cloud-services"), skill("Distributed Systems", "carbon:network-3"), skill("OAuth 2.0", "mdi:shield-key")],
	},
	{
		category: "Cloud & DevOps",
		skills: [skill("AWS", "skill-icons:aws-dark"), skill("AWS Lambda", "skill-icons:aws-dark"), skill("Amazon ECS", "skill-icons:aws-dark"), skill("Amazon S3", "skill-icons:aws-dark"), skill("Amazon SQS", "skill-icons:aws-dark"), skill("Amazon SNS", "skill-icons:aws-dark"), skill("Amazon Cognito", "skill-icons:aws-dark"), skill("Docker", "devicon:docker"), skill("CI/CD", "carbon:continuous-deployment"), skill("GitHub Actions", "devicon:githubactions"), skill("Amazon Bedrock", "skill-icons:aws-dark")],
	},
	{
		category: "Databases",
		skills: [skill("MySQL", "devicon:mysql"), skill("PostgreSQL", "devicon:postgresql"), skill("MongoDB", "devicon:mongodb")],
	},
	{
			category: "GenAI & Tools",
			skills: [skill("RAG", "carbon:machine-learning-model"), skill("LangChain", "simple-icons:langchain"), skill("Vector Search", "uis:vector-square"), skill("Embeddings", "mdi:layers-outline"), skill("Claude", "simple-icons:claude"), skill("Jira MCP", "hugeicons:api"), skill("Stripe", "simple-icons:stripe"), skill("Jest", "mdi:flask"), skill("TDD", "mdi:test-tube"), skill("System Design", "mdi:sitemap")],
	},
];

export const certificationsData: TCertification[] = [
	{
		title: "AWS Certified AI Practitioner",
		description: "Understands AI, machine learning, and generative AI concepts and how to apply these technologies responsibly with AWS services.",
		skills: ["Artificial Intelligence", "Generative AI", "AWS Bedrock"],
		issuer: "Amazon Web Services (AWS)",
		issuerLink: "https://aws.amazon.com/certification/",
		issuedOn: "November 10, 2025",
		image: "/certifications/aws-ai-practitioner-badge.png",
		link: "https://www.credly.com/badges/0cef9e12-3bec-490d-8e13-bdc8c2a22424/public_url",
	},
	{
		title: "Stripe Associate Developer",
		description: "A Stripe Associate Developer can develop payment integrations using low-code and no-code Stripe solutions.",
		skills: ["Payments", "Payment Methods", "Stripe Link"],
		issuer: "Stripe",
		issuerLink: "https://stripe.com/",
		issuedOn: "March 10, 2025",
		image: "/certifications/stripe-associate-badge.png",
		link: "https://stripecertifications.credential.net/171487a9-500a-4a91-85e9-d2e905cb616b#acc.hQFYOaPr",
		credentialNumber: "136436209",
	},
	{
		title: "Stripe Professional Billing Developer",
		description: "A Stripe Billing Developer can integrate recurring revenue solutions using Stripe APIs and built-in surfaces.",
		skills: ["Stripe Billing"],
		issuer: "Stripe",
		issuerLink: "https://stripe.com/",
		issuedOn: "April 29, 2025",
		image: "/certifications/stripe-billing-badge.png",
		link: "https://stripecertifications.credential.net/f05f8794-251f-4d68-a916-4578c46b9b00#acc.R28uENb9",
		credentialNumber: "141408471",
	},
	{
		title: "Stripe Professional Payments Developer",
		description: "A Stripe Professional Payments Developer can integrate eCommerce payment solutions using Stripe APIs and built-in surfaces.",
		skills: ["Collecting Payments", "Common API Patterns", "eCommerce", "Payments, Payouts and Webhooks", "Webhooks", "Setup Intents", "Payment Intents"],
		issuer: "Stripe",
		issuerLink: "https://stripe.com/",
		issuedOn: "March 19, 2025",
		image: "/certifications/stripe-payments-badge.png",
		link: "https://stripecertifications.credential.net/fa374f04-c3a8-42a4-a77f-d4188031d58f#acc.tlx0jMWe",
		credentialNumber: "137405447",
	},
];
