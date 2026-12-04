import type { Product } from "../data/products";
import { ProductCard } from "./ProductCard";

type ProductCatalogProps = {
	title: string;
	products: Product[];
};

export const ProductCatalog = ({ title, products }: ProductCatalogProps) => {
	const result = (
		<section className="product-group" aria-labelledby="catalog-title">
			<header className="page-heading">
				<h1 id="catalog-title">{title}</h1>
			</header>
			<div className="product-catalog">
				{products.map((product) => (
					<ProductCard key={product.id} product={product} />
				))}
			</div>
		</section>
	);

	return result;
};
