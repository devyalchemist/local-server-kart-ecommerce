import React, { useState } from "react";
import Header from "./components/Header";
import MenuBar from "./components/MenuBar";
import Carousel from "./components/Carousel";
import Hero from "./components/Hero";
import ProductsCards from "./components/ProductCards";
import Cart from "./components/Cart";
import "./assets/styles/app.css";

function App() {
	const [itemCount, setItemCount] = useState(0);
	// const [clickedItem, setClickedItem] = useState([
	// 	{ clickedProductCardIndex: "", clickedItemIndex: "", isCarted: false },
	// ]);

	function interact(index, productCardIndex, clickedItemArray) {
		console.log(`this is the app: ${clickedItemArray}`);
		console.log(clickedItemArray);
		const clickedItem = clickedItemArray.filter((e) => {
			return e.isCarted === true;
		});
		console.log(clickedItem);
		const cartCount = clickedItem.length;
		console.log(cartCount);
		setItemCount((prev) => cartCount);

		// console.log(index);
		// if (index >= 0) {
		// 	if (isCarted) {
		// 		setItemCount((prev) => prev + 1);
		// 		console.log(
		// 			`ProductCardIndex: ${productCardIndex}, itemIndex: ${index}`
		// 		);
		// 	} else {
		// 		setItemCount((prev) => prev - 1);
		// 		console.log(
		// 			`ProductCardIndex: ${productCardIndex}, itemIndex: ${index}`
		// 		);
		// 	}
		// }
	}
	function clearCart() {
		setItemCount(0);
	}
	let color = "#d7d7d7";
	color = "white";
	return (
		<div>
			<Header />
			<MenuBar />
			<Carousel />
			<Hero />
			<ProductsCards
				cartInteract={interact}
				title="Popular Products"
				color={color}
			/>
			<ProductsCards
				cartInteract={interact}
				title="Popular Products"
				color={color}
			/>
			{/* <PopularProducts title="Trending" color={color} />
			<PopularProducts title="Electronics" color={color} /> */}
			<Cart clearCart={clearCart} itemCount={itemCount} />
		</div>
	);
}

export default App;
