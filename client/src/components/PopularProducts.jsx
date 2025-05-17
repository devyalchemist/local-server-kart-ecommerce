import React, { useState } from "react";
import ProductsCards from "./ProductCards";

function PopularProducts({ itemInteract, clickedItem }) {
	const titles = ["Popular Products", "Trending", "For You", "Technology"];
	const techProducts = [
		"Playstation",
		"Television",
		"Flashdrives",
		"Keyboard",
		"Mouse",
	];
	const cosmetics = ["Cream", "Toothbrush", "Sponge"];

	function interact(index, productCardIndex, groupIndex) {
		itemInteract(index, productCardIndex, groupIndex);
	}

	return (
		<>
			<div>
				{titles
					.filter((e, i) => {
						return e.startsWith("P") || e.startsWith("F");
					})
					.map((e, i) => {
						return (
							<>
								<ProductsCards
									title={e}
									key={i}
									clickedItem={clickedItem}
									groupIndex={i}
									techProducts={i == 1 ? cosmetics : techProducts}
									interact={interact}
								/>
							</>
						);
					})}
			</div>
		</>
	);
}

export default PopularProducts;
