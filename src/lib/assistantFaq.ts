import {
	educationData,
	experienceData,
	profile,
	projectsData,
	certificationsData,
} from "@/data/data";

type Preset = { triggers: string[]; answer: string };

const clients = experienceData.flatMap((experience) => experience.clients ?? []);
const canva = clients.find((client) => client.name === "Canva");
const liively = clients.find((client) => client.name === "Liively");
const readyTech = clients.find((client) => client.name === "ReadyTech");
const connect = projectsData.find((project) => project.title === "Connect");
const engineerRole = experienceData.find((experience) => experience.level === "Software Engineer");
const canvaAnswer = canva
	? [canva.description[0], canva.description[1], canva.description[2]].filter(Boolean).join(" ")
	: "The portfolio does not currently include details about Canva.";
const liivelyAnswer = liively
	? [liively.description[0], liively.description[2]].filter(Boolean).join(" ")
	: "The portfolio does not currently include details about Liively.";
const education = educationData[0];

const presets: Preset[] = [
	{
		triggers: ["tell me about lavanya", "who is lavanya", "lavanya profile", "give me an overview", "introduce lavanya"],
		answer: `${profile.name} is a ${profile.title} at ${engineerRole?.company ?? "Everest Engineering"}, based in ${profile.location}. ${profile.summary}`,
	},
	{
		triggers: ["what is lavanya interested in building", "what areas does she work in", "what kind of products does she build", "what technologies is lavanya curious about", "what is lavanya interested in", "what topics is she interested in"],
		answer: `Her portfolio highlights full-stack products and AI-assisted tools, including secure publishing integrations, real-time delivery systems, and candidate screening. ${profile.summary}`,
	},
	{
		triggers: ["what are lavanyas hobbies", "what are her hobbies", "what does lavanya enjoy doing in her free time", "what does she do outside work", "what are lavanyas personal interests"],
		answer: "Lavanya hasn't listed specific hobbies or free-time activities in her portfolio. Her professional interests include full-stack product development and AI-assisted tools for practical problems like secure publishing, real-time delivery, and candidate screening.",
	},
	{
		triggers: ["tell me about her experience", "what experience does lavanya have", "what kind of work has she done", "professional background", "work experience", "where does she work"],
		answer: `Lavanya is a Software Engineer at Everest Engineering. She has contributed to products for Canva, Liively, ReadyTech, and Prospero Health, working across publishing, real-time delivery, AI-assisted candidate screening, and healthcare features.`,
	},
	{
		triggers: ["canva", "canva work", "what did she do at canva", "tell me about canva", "canva publishing", "youtube instagram linkedin pinterest publishing"],
		answer: canvaAnswer,
	},
	{
		triggers: ["liively", "delivery system", "delivery assignment", "real time delivery", "what did she build for liively"],
		answer: liivelyAnswer,
	},
	{
		triggers: ["readytech", "candidate screening", "rpl evaluation", "training packages", "what did she build for readytech"],
		answer: readyTech?.description.join(" ") ?? "The portfolio does not currently include details about ReadyTech.",
	},
	{
		triggers: ["connect project", "knowledge sharing platform", "tell me about connect", "what is connect", "s3 uploads"],
		answer: connect?.description ?? "The portfolio does not currently include details about the Connect project.",
	},
	{
		triggers: ["her skills", "what skills does she have", "what technologies does she use", "tech stack", "programming languages", "which tools does she use"],
		answer: "Her core technologies include React, Next.js, TypeScript, Node.js, NestJS, Python, FastAPI, AWS, GraphQL, MongoDB, PostgreSQL, Amazon Bedrock, and RAG.",
	},
	{
		triggers: ["education", "where did she study", "what did she study", "degree", "university"],
		answer: education
			? `Lavanya earned a ${education.degree} from ${education.institution} (${education.year}).`
			: "The portfolio does not currently include education details.",
	},
	{
		triggers: ["certifications", "certificates", "is she certified", "aws certification", "stripe certification"],
		answer: `Her listed certifications include ${certificationsData.map((certification) => certification.title).join(", ")}.`,
	},
];

const ignoredWords = new Set([
	"a", "about", "an", "and", "are", "can", "could", "did", "do", "does", "for", "from",
	"has", "have", "her", "his", "how", "i", "in", "is", "it", "me", "of", "on",
	"please", "she", "tell", "the", "this", "to", "use", "used", "what", "when", "where", "you",
	"which", "who", "why", "with", "would",
]);

function normalize(value: string) {
	return value
		.toLocaleLowerCase()
		.normalize("NFKD")
		.replace(/['’]s\b/g, "")
		.replace(/[’']/g, "")
		.replace(/[^a-z0-9]+/g, " ")
		.trim()
		.replace(/\s+/g, " ");
}

function tokens(value: string) {
	return new Set(normalize(value).split(" ").filter((word) => word.length > 2 && !ignoredWords.has(word)));
}

/** Return a preset only when the wording is a clear match; ambiguous questions use the AI fallback. */
export function findPresetAnswer(question: string): string | null {
	const normalizedQuestion = normalize(question);
	const questionTokens = tokens(question);
	if (!normalizedQuestion || questionTokens.size === 0) return null;

	const ranked = presets
		.map((preset) => {
			const score = Math.max(...preset.triggers.map((trigger) => {
				const normalizedTrigger = normalize(trigger);
				if (normalizedQuestion === normalizedTrigger) return 1;
				if (normalizedQuestion.includes(normalizedTrigger) && tokens(trigger).size >= 2) return 0.96;

				const triggerTokens = tokens(trigger);
				if (triggerTokens.size === 0) return 0;
				const overlap = Array.from(triggerTokens).filter((token) => questionTokens.has(token)).length;
				return (2 * overlap) / (questionTokens.size + triggerTokens.size);
			}));
			return { preset, score };
		})
		.sort((left, right) => right.score - left.score);

	const [best, second] = ranked;
	if (!best || best.score < 0.72 || (second && best.score - second.score < 0.12)) return null;
	return best.preset.answer;
}
