import * as React from "react";
import { path } from "../data/site";

import {
	createProductCloud,
	getOrbitPoint,
	productNames,
} from "../graphics/productCloud";

type ProductCloudProps = { className?: string };

export const ProductCloud = ({ className }: ProductCloudProps) => {
	const canvasRef = React.useRef<HTMLCanvasElement>(null);
	const badges = React.useRef<HTMLDivElement>(null);
	const [loaded, setLoaded] = React.useState(false);
	const select = React.useRef<(target: number) => void>(() => {});
	const [interactive, setInteractive] = React.useState(false);
	const [active, setActive] = React.useState(false);
	const [selectedBadge, setSelectedBadge] = React.useState<number | null>(null);

	React.useEffect(() => {
		const group = badges.current;
		if (!group) return;

		let mounted = true;

		const load = async () => {
			try {
				await Promise.all(
					Array.from(group.querySelectorAll("img"), (image) => image.decode()),
				);

				if (mounted) setLoaded(true);
			} catch {
				// Keep the static showcase when a texture cannot load.
			}
		};

		void load();

		return () => {
			mounted = false;
		};
	}, []);

	React.useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas || !loaded || !badges.current) return;

		const buttons = Array.from(badges.current.querySelectorAll("button"));

		const renderer = createProductCloud(
			canvas,
			Array.from(badges.current.querySelectorAll("img")),
		);

		const motion = matchMedia("(prefers-reduced-motion: reduce)");
		let visible = false;
		let lost = false;
		let frame = 0;
		let previous = 0;
		let phase = 0;
		let resumeAt = 0;
		let selection: { start: number; from: number; to: number } | null = null;
		const count = buttons.length;

		const draw = () => {
			if (renderer && !lost) renderer.draw(phase);

			for (const [index, button] of buttons.entries()) {
				const { x, y, scale, depth } = getOrbitPoint(index, phase);

				button.style.left = `${50 + 50 * x}%`;
				button.style.top = `${50 - 50 * y}%`;
				button.style.height = `${scale * 100}%`;
				button.style.zIndex = String(Math.round((1 + depth) * 100));
			}
		};

		const animate = (now: number) => {
			if (selection) {
				const progress = Math.min(1, (now - selection.start) / 550);

				phase =
					selection.from +
					(selection.to - selection.from) * (1 - (1 - progress) ** 3);

				if (progress === 1) selection = null;
			} else if (!motion.matches && now >= resumeAt && previous) {
				phase += Math.min(now - Math.max(previous, resumeAt), 100) / 4700;
			}

			previous = now;
			draw();

			if (!motion.matches || selection) frame = requestAnimationFrame(animate);
		};

		const sync = () => {
			cancelAnimationFrame(frame);
			previous = 0;

			if (visible && !document.hidden && (!motion.matches || selection))
				frame = requestAnimationFrame(animate);
		};

		select.current = (target) => {
			const distance = target - phase;
			const to = phase + distance - Math.round(distance / count) * count;
			const now = performance.now();

			resumeAt = now + 3000;

			if (motion.matches) {
				selection = null;
				phase = to;
				draw();
			} else {
				selection = { start: now, from: phase, to };
			}

			sync();
		};

		const handlePreference = () => {
			if (selection && motion.matches) {
				phase = selection.to;
				selection = null;
				draw();
			}

			sync();
		};

		const handleLoss = (event: Event) => {
			event.preventDefault();
			lost = true;
			setActive(false);
		};

		const observer = new IntersectionObserver(([entry]) => {
			visible = entry.isIntersecting;
			sync();
		});

		const resize = new ResizeObserver(draw);

		observer.observe(canvas);
		resize.observe(canvas);
		document.addEventListener("visibilitychange", sync);
		canvas.addEventListener("webglcontextlost", handleLoss);
		motion.addEventListener("change", handlePreference);
		draw();
		setActive(Boolean(renderer));
		setInteractive(true);

		return () => {
			cancelAnimationFrame(frame);
			observer.disconnect();
			resize.disconnect();
			document.removeEventListener("visibilitychange", sync);
			canvas.removeEventListener("webglcontextlost", handleLoss);
			motion.removeEventListener("change", handlePreference);

			if (renderer) renderer.dispose();
		};
	}, [loaded]);

	const handleBadgeClick = (event: React.MouseEvent<HTMLButtonElement>) => {
		const position = Number(event.currentTarget.value);

		setSelectedBadge(position);
		select.current(position);
	};

	const result = (
		<figure className={className} aria-label="Product showcase">
			<div className="cloud-stage">
				<canvas ref={canvasRef} aria-hidden="true" />
				<div className="orbit-badges" ref={badges} data-rendered={active}>
					{productNames.map((name, position) => {
						const point = getOrbitPoint(position, 0);
						const brand = name.toLowerCase();

						const result = (
							<button
								key={name}
								data-brand={brand}
								type="button"
								value={position}
								aria-label={`Select ${name}`}
								aria-current={selectedBadge === position || undefined}
								disabled={!interactive}
								onClick={handleBadgeClick}
								style={{
									left: `${50 + 50 * point.x}%`,
									top: `${50 - 50 * point.y}%`,
									height: `${point.scale * 100}%`,
								}}
							>
								<img src={path(`brands/${brand}.webp`)} alt="" />
							</button>
						);

						return result;
					})}
				</div>
			</div>
		</figure>
	);

	return result;
};
