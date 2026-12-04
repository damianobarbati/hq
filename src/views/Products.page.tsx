import { ProductCatalog } from "../components/ProductCatalog";
import { saasProducts } from "../data/products";
import { pageTitle } from "../data/site";

export const route = {
	pattern: "/projects",
	title: pageTitle("Products"),
	canonical: "/hq/projects/",
};

export const Page = () => {
	const result = <ProductCatalog title="Products" products={saasProducts} />;
	return result;
};
