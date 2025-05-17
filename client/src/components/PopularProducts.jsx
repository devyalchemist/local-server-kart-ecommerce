import React from "react";
import ProductsCards from "./ProductCards";

function PopularProducts() {
	const titles = ["Popular Products", "Trending", "For You", "Technology"];
	return (
		<>
			<div>
				{titles.map((e, i) => {
					return <ProductsCards title={e} key={i} index={i} />;
				})}
			</div>
		</>
	);
}

export default PopularProducts;
