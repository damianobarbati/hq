import { copyFile, mkdir, readdir } from "node:fs/promises";
import { join, resolve } from "node:path";
import tailwind from "@tailwindcss/vite";
import { ssg } from "nano-ssg";
import { defineConfig } from "vite";
import { bio, name } from "./src/data/site.ts";

const base = "/hq/";

export default defineConfig({
	root: "src",
	envDir: "..",
	publicDir: "../public",
	optimizeDeps: {
		include: [
			"react",
			"react/jsx-runtime",
			"react/jsx-dev-runtime",
			"react-dom",
			"react-dom/client",
			"nano-ux",
		],
	},
	base,
	build: { outDir: "../dist", emptyOutDir: true },
	plugins: [
		tailwind(),
		ssg({
			site: {
				name,
				url: "https://damianobarbati.github.io/hq/",
				locale: "en",
				summary: bio,
			},
			metadata: { favicon: `${base}logo.svg` },
		}),
		{
			name: "dark-color-scheme",
			transformIndexHtml(html) {
				const result = {
					html: html.replace("<html ", '<html class="dark" '),
					tags: [
						{ tag: "meta", attrs: { name: "color-scheme", content: "dark" } },
					],
				};

				return result;
			},
		},
		{
			name: "github-pages-directory-urls",
			async closeBundle() {
				if (this.environment.name !== "client") return;

				const output = resolve(
					this.environment.config.root,
					this.environment.config.build.outDir,
				);

				for (const file of await readdir(output, { recursive: true })) {
					if (
						!file.endsWith(".html") ||
						file === "index.html" ||
						file === "404.html"
					)
						continue;

					const directory = join(output, file.slice(0, -5));

					await mkdir(directory, { recursive: true });
					await copyFile(join(output, file), join(directory, "index.html"));
				}
			},
		},
	],
});
