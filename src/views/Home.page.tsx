import { Link } from "virtual:ssg/router";
import { Badge, Button } from "nano-ux";
import * as React from "react";
import { ProductCloud } from "../components/ProductCloud";
import { saasProducts } from "../data/products";
import { contactEmail, name, path } from "../data/site";
import { IArrowRight, IArrowUpRight } from "../icons";

export const route = {
	title: `${name} - AI Engineer, Tech Lead, Full stack developer`,
	description:
		"Damiano Barbati is a founder and tech lead who builds AI and SaaS products, from browser-based identity verification to developer infrastructure.",
	canonical: "/hq/",
};

const featuredProducts = [...saasProducts].reverse();

const techStack = [
	"TypeScript",
	"Node.js",
	"React",
	"Hono",
	"PostgreSQL",
	"Redis",
	"Docker",
	"Kubernetes",
	"AWS",
	"Azure",
	"GitHub Actions",
	"Vitest",
	"Playwright",
	"k6",
	"Lighthouse",
	"ONNX Runtime",
	"Computer vision",
	"AI agent workflows",
];

const packages = [
	{
		name: "fotone",
		logo: "brands/fotone.svg",
		description: "Rust web server",
		website: "https://damianobarbati.github.io/fotone/",
	},
	{
		name: "nano-fw",
		logo: "brands/nano-fw.svg",
		description: "Typed API framework",
		website: "https://damianobarbati.github.io/nano-fw/",
	},
	{
		name: "nano-ux",
		logo: "brands/nano-ux.svg",
		description: "React UI kit",
		website: "https://damianobarbati.github.io/nano-ux/",
	},
	{
		name: "miral",
		description: "Component explorer",
	},
	{
		name: "nano-ssg",
		description: "Static site generator",
	},
];

export const Page = () => {
	const [ready, setReady] = React.useState(false);
	const [address, setAddress] = React.useState("");

	React.useEffect(() => setReady(true), []);

	const handleRevealClick = () => {
		setAddress(contactEmail);
	};

	const result = (
		<>
			<header className="intro">
				<div className="intro-body">
					<h1>
						AI Engineer
						<br />
						<span>Tech Lead</span>
						<br />
						<span className="intro-role">Full stack developer</span>
					</h1>
					<p>
						Building software since 2010. Shipping AI products, leading
						engineering teams, and creating developer tools.
					</p>
					<div className="intro-actions">
						<Button as="a" color="fern" href="#contact">
							Contact me <IArrowUpRight aria-hidden="true" />
						</Button>
					</div>
				</div>
				<ProductCloud className="art-field" />
			</header>
			<section id="about" className="home-about" aria-labelledby="about-title">
				<h2 id="about-title" className="about-heading">
					About
				</h2>
				<div className="prose">
					<p>
						<strong>
							Complex software works. Simple software works better.
						</strong>
					</p>
					<p>
						I’m Damiano, a founder and hands-on engineering lead based in Rome.
						I work directly with clients and engineering teams, from deciding
						what to build through to deployment. I set clear milestones, test
						performance before release, and write API docs that other developers
						can use on their own.
					</p>
					<p>
						Today I’m building Voltom and optimizing computer vision models so
						identity checks can run in mobile browsers. I also build open-source
						tools for problems I run into while shipping software.
					</p>
					<p>Outside work, I like sunny weather, dogs, and CrossFit.</p>
				</div>
				<h3 id="stack-title" className="about-heading">
					Stack
				</h3>
				<ul className="about-stack" aria-labelledby="stack-title">
					{techStack.map((tool) => (
						<li key={tool}>
							<Badge size="sm">{tool}</Badge>
						</li>
					))}
				</ul>
			</section>
			<div className="work-columns">
				<section
					id="products"
					className="selected-work"
					aria-labelledby="work-title"
				>
					<div className="section-heading">
						<h2 id="work-title">Products</h2>
						<Link className="text-action" href="/projects/">
							Browse products <IArrowRight aria-hidden="true" />
						</Link>
					</div>
					<div className="work-grid">
						{featuredProducts.map((product) => {
							const result = (
								<a
									key={product.id}
									className="card feature-card"
									data-brand={product.id}
									href={product.links[0].url}
								>
									<div className="feature-heading">
										<img
											className="product-logo"
											src={path(`brands/${product.id}.svg`)}
											width={36}
											height={36}
											alt=""
										/>
										<h3>{product.name}</h3>
										<IArrowUpRight
											className="feature-arrow"
											aria-hidden="true"
										/>
									</div>
									<p>{product.summary}</p>
									{!!product.preview && (
										<img
											className="product-preview"
											src={path(product.preview.asset)}
											alt=""
										/>
									)}
								</a>
							);

							return result;
						})}
					</div>
				</section>
				<section id="packages" aria-labelledby="packages-title">
					<div className="section-heading">
						<h2 id="packages-title">Developer tools</h2>
						<Link
							className="text-action"
							href="/developer-tools/"
							target="_blank"
							rel="noopener"
						>
							Browse developer tools <IArrowRight aria-hidden="true" />
						</Link>
					</div>
					<div className="grid">
						{packages.map((product) => (
							<article key={product.name} className="tool-row">
								<h3 className="tool-name">
									{!!product.logo && (
										<img
											src={path(product.logo)}
											width={28}
											height={28}
											alt=""
										/>
									)}
									{product.name}
								</h3>
								<p className="tool-summary">{product.description}</p>
								<div className="flex flex-wrap gap-2">
									{!!product.website && (
										<Button
											className="website-button"
											as="a"
											color="secondary"
											size="sm"
											href={product.website}
											target="_blank"
											rel="noopener"
											aria-label={`${product.name} website`}
										>
											Website
										</Button>
									)}
									<Button
										className="npm-button"
										as="a"
										color="secondary"
										size="sm"
										href={`https://www.npmjs.com/package/${product.name}`}
										target="_blank"
										rel="noopener"
										aria-label={`${product.name} on npm`}
									>
										npm
									</Button>
								</div>
							</article>
						))}
					</div>
				</section>
			</div>
			<section
				id="contact"
				className="home-contact"
				aria-labelledby="contact-title"
				tabIndex={-1}
			>
				<div>
					<h2 id="contact-title">Have a project in mind?</h2>
					<p>Tell me what you’re building.</p>
				</div>
				<Button
					color="fern"
					hidden={!ready || !!address}
					onClick={handleRevealClick}
					aria-controls="email-address"
					aria-expanded={!!address}
				>
					Contact me <IArrowUpRight aria-hidden="true" />
				</Button>
				<a
					id="email-address"
					hidden={!address}
					href={address ? `mailto:${address}` : undefined}
					ref={(element) => {
						if (element && address) element.focus();
					}}
				>
					{address}
				</a>
			</section>
		</>
	);

	return result;
};
