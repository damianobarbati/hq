export type Product = {
	id: string;
	name: string;
	logo?: string;
	category: "SaaS" | "Open source" | "Developer tool";
	summary: string;
	contribution: string;
	tags: string[];
	links: [ProductLink, ...ProductLink[]];
	preview?: { asset: string; alt: string };
	role?: string;
};

type ProductLink = { label: string; url: string };

export const products: Product[] = [
	{
		id: "voltom",
		name: "Voltom",
		logo: "brands/voltom.svg",
		category: "SaaS",
		summary:
			"Liveness checks, ID verification, and face matching for web apps.",
		contribution:
			"As founder and tech lead, I built the verification platform and optimized computer-vision inference for mobile browsers.",
		tags: ["Computer vision", "Identity"],
		links: [{ label: "Visit Voltom", url: "https://voltom.io/en" }],
		preview: {
			asset: "voltom-home.webp",
			alt: "Voltom homepage introducing biometric verification for people and IDs",
		},
		role: "voltom",
	},
	{
		id: "tubu",
		name: "Tubu",
		logo: "brands/tubu.svg",
		category: "SaaS",
		summary: "TLS-secured HTTP and TCP tunnels to your local services.",
		contribution:
			"I founded Tubu and built a CLI and tunnel service that let developers reach a local service from the internet with a single command.",
		tags: ["Networking", "Developer tools"],
		links: [{ label: "Visit Tubu", url: "https://tubu.dev/" }],
		preview: {
			asset: "tubu.webp",
			alt: "Tubu terminal showing a command and the public URL it creates",
		},
	},
	{
		id: "fotone",
		name: "fotone",
		logo: "brands/fotone.svg",
		category: "Developer tool",
		summary: "A Rust HTTP server for static sites.",
		contribution:
			"I built Fotone to serve a build directory with one command, with support for redirects, custom headers, and fallback routes.",
		tags: ["Rust", "HTTP"],
		links: [
			{
				label: "Documentation",
				url: "https://damianobarbati.github.io/fotone/",
			},
		],
	},
	{
		id: "nano-fw",
		name: "nano-fw",
		logo: "brands/nano-fw.svg",
		category: "Open source",
		summary: "A TypeScript micro-framework for typed HTTP APIs.",
		contribution:
			"I built a framework around Hono, Zod, and Knex that validates requests and responses and generates OpenAPI documentation from the same schemas.",
		tags: ["TypeScript", "Hono", "OpenAPI"],
		links: [
			{
				label: "Documentation",
				url: "https://damianobarbati.github.io/nano-fw/",
			},
			{
				label: "Source code",
				url: "https://github.com/damianobarbati/nano-fw",
			},
		],
	},
	{
		id: "nano-ux",
		name: "nano-ux",
		logo: "brands/nano-ux.svg",
		category: "Open source",
		summary: "An opinionated UI kit for React and Tailwind CSS.",
		contribution:
			"I built the components and CSS-variable theme system. This portfolio uses the same package published to npm.",
		tags: ["React", "Tailwind CSS", "Design system"],
		links: [
			{ label: "Live demo", url: "https://damianobarbati.github.io/nano-ux/" },
			{
				label: "Source code",
				url: "https://github.com/damianobarbati/nano-ux",
			},
		],
	},
	{
		id: "nano-ssg",
		name: "nano-ssg",
		category: "Developer tool",
		summary: "A static site generator for React and Vite.",
		contribution:
			"I built nano-ssg to generate static HTML from React pages and support client navigation. It generates this portfolio.",
		tags: ["React", "Vite"],
		links: [
			{ label: "View on npm", url: "https://www.npmjs.com/package/nano-ssg" },
		],
	},
	{
		id: "miral",
		name: "miral",
		category: "Developer tool",
		summary: "A component explorer for React.",
		contribution:
			"I built miral to preview components in isolation, edit their props, and publish a component catalog.",
		tags: ["React", "Components"],
		links: [
			{ label: "View on npm", url: "https://www.npmjs.com/package/miral" },
		],
	},
	{
		id: "oxlint-better",
		name: "oxlint-better",
		category: "Open source",
		summary: "Oxlint rules for JavaScript and TypeScript codebases.",
		contribution:
			"I built rules for package import aliases, statement spacing, and TypeScript patterns such as repeatedly copying a growing reducer accumulator.",
		tags: ["Oxlint", "TypeScript"],
		links: [
			{
				label: "Source code",
				url: "https://github.com/damianobarbati/oxlint-better",
			},
		],
	},
	{
		id: "get-browser-fingerprint",
		name: "get-browser-fingerprint",
		category: "Open source",
		summary:
			"A JavaScript utility that generates a fingerprint from browser signals.",
		contribution:
			"I built a single async function that returns the fingerprint and the signals used to compute it.",
		tags: ["JavaScript", "Browser APIs"],
		links: [
			{
				label: "Live demo",
				url: "https://damianobarbati.github.io/get-browser-fingerprint/",
			},
			{
				label: "Source code",
				url: "https://github.com/damianobarbati/get-browser-fingerprint",
			},
		],
	},
];

export const saasProducts = products.filter(
	(product) => product.category === "SaaS",
);

const catalogToolIds = [
	"fotone",
	"nano-fw",
	"nano-ux",
	"nano-ssg",
	"miral",
	"oxlint-better",
	"get-browser-fingerprint",
];

export const developerTools = catalogToolIds.map((id) => {
	const tool = products.find((product) => product.id === id);
	if (!tool) throw new Error(`Unknown developer tool: ${id}`);
	return tool;
});
