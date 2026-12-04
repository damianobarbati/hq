import { Link, NavLink, usePathname } from "virtual:ssg/router";
import { Button } from "nano-ux";
import type { ReactNode } from "react";
import * as React from "react";
import { contactEmail, name, path, profiles } from "./data/site";
import { IGitHub, ILinkedIn, ISend } from "./icons";
import "./index.css";

const pageLinks = [
	{ label: "Resume", href: "/experience/" },
	{ label: "Products", href: "/projects/" },
	{ label: "Developer tools", href: "/developer-tools/" },
];

const profileIcons = { GitHub: IGitHub, LinkedIn: ILinkedIn };

const profileLinks = profiles.map(({ label, url }) => {
	const Icon = profileIcons[label];

	const link = (
		<a key={label} href={url} target="_blank" rel="noopener">
			<Icon aria-hidden="true" />
			{label}
		</a>
	);

	return link;
});

type LayoutProps = {
	className?: string;
	pathname?: string;
	children: ReactNode;
};

const Layout = ({ className, pathname, children }: LayoutProps) => {
	const currentPath = usePathname();
	const activePath = pathname ?? currentPath;
	const previousPath = React.useRef(activePath);

	React.useEffect(() => {
		if (previousPath.current === activePath) return;
		previousPath.current = activePath;

		if (location.hash) {
			document.getElementById(location.hash.slice(1))?.scrollIntoView();
			return;
		}

		window.scrollTo(0, 0);
		document.getElementById("main")?.focus({ preventScroll: true });
	}, [activePath]);

	const result = (
		<>
			<a className="skip-link" href="#main">
				Skip to content
			</a>
			<header id="top" className="site-header shell">
				<a
					className="wordmark"
					href={path("#top")}
					aria-label="Damiano Barbati, home"
				>
					<img
						className="brand-mark"
						src={path("logo.svg")}
						width={32}
						height={32}
						alt=""
					/>
					{name}
				</a>
				<nav className="site-nav" aria-label="Main">
					{pageLinks.map(({ label, href }) => (
						<NavLink
							className="page-link"
							key={href}
							href={href}
							data-label={label}
						>
							<span>{label}</span>
						</NavLink>
					))}
					{profileLinks}
					<Button
						className="contact-nav"
						as="a"
						href={`mailto:${contactEmail}`}
						color="fern"
						size="sm"
						variant="outline"
						rightIcon={ISend}
					>
						Contact me
					</Button>
				</nav>
			</header>
			<main id="main" className={className ?? "shell"} tabIndex={-1}>
				{children}
			</main>
			<footer className="site-footer shell">
				<div>
					<p className="footer-name">{name}</p>
					<div className="built-with">
						Built with{" "}
						<a
							href="https://www.npmjs.com/package/nano-ssg"
							target="_blank"
							rel="noopener"
						>
							nano-ssg
						</a>{" "}
						and{" "}
						<a
							href="https://damianobarbati.github.io/nano-ux/"
							target="_blank"
							rel="noopener"
						>
							nano-ux
						</a>
					</div>
				</div>
				<nav className="contact-links" aria-label="Contact and experience">
					<Link href="/experience/">Experience</Link>
					{profileLinks}
				</nav>
			</footer>
		</>
	);

	return result;
};

export default Layout;
