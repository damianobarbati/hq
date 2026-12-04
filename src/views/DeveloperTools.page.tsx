import { ProductCatalog } from "../components/ProductCatalog";
import { developerTools } from "../data/products";
import { pageTitle } from "../data/site";

export const route = {
	pattern: "/developer-tools",
	title: pageTitle("Developer tools"),
	canonical: "/hq/developer-tools/",
};

export const Page = () => {
	const result = (
		<ProductCatalog title="Developer tools" products={developerTools} />
	);

	return result;
};
