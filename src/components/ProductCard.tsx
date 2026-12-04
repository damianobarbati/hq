import type { Product } from "../data/products";
import { path } from "../data/site";
import { IArrowUpRight, ITerminal } from "../icons";

type ProductCardProps = { product: Product };

export const ProductCard = ({ product }: ProductCardProps) => {
	const titleId = `product-${product.id}`;
	const summaryId = `${titleId}-summary`;

	const result = (
		<a
			className="product-card"
			data-brand={product.id}
			href={product.links[0].url}
			target="_blank"
			rel="noopener"
			aria-labelledby={titleId}
			aria-describedby={summaryId}
		>
			<h2 id={titleId}>{product.name}</h2>
			<IArrowUpRight className="product-outbound" aria-hidden="true" />
			<p id={summaryId}>{product.summary}</p>
			<span className="product-card-mark" aria-hidden="true">
				{product.logo ? (
					<img src={path(product.logo)} width={48} height={48} alt="" />
				) : (
					<ITerminal />
				)}
			</span>
			<ul className="product-card-tags" aria-label="Topics">
				{product.tags.map((tag) => (
					<li key={tag}>{tag}</li>
				))}
			</ul>
		</a>
	);

	return result;
};
