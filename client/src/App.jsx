import React, { useState } from "react";
import Header from "./components/Header";
import MenuBar from "./components/MenuBar";
import Carousel from "./components/Carousel";
import Hero from "./components/Hero";
import ProductsCards from "./components/ProductCards";
import Cart from "./components/Cart";
import "./assets/styles/app.css";
import PopularProducts from "./components/PopularProducts";

function App() {
	const [itemCount, setItemCount] = useState(0);
	// const [clickedItem, setClickedItem] = useState([
	// 	{ clickedProductCardIndex: "", clickedItemIndex: "", isCarted: false },
	// ]);
	const [clickedItem, setClickedItem] = useState([
		{
			id: "",
			clickedProductCardGroupIndex: "",
			clickedProductCardIndex: "",
			clickedItemIndex: "",
			isCarted: false,
		},
	]);
	function itemInteract(index, productCardIndex, groupIndex) {
		console.log(
			`pp: ProductCardIndex: ${productCardIndex}, itemIndex: ${index}`
		);
		const isAvailable = clickedItem.some(
			(e) =>
				e.clickedProductCardIndex === productCardIndex &&
				e.clickedItemIndex === index &&
				e.clickedProductCardGroupIndex === groupIndex
		);
		if (index === 2) {
			console.log(`isAvailable: ${isAvailable}`);
			if (isAvailable) {
				setClickedItem((prev) => {
					const clickedItemIndex = prev.findIndex(
						(e) =>
							e.clickedItemIndex === index &&
							e.clickedProductCardIndex === productCardIndex &&
							e.clickedProductCardGroupIndex === groupIndex
					);
					console.log(clickedItemIndex);
					const newArray = [...prev];
					// newArray[clickedItemIndex].isCarted = false;
					newArray[clickedItemIndex].isCarted =
						!newArray[clickedItemIndex].isCarted;

					interact(index, productCardIndex, newArray);
					console.log(newArray);
					return newArray;
				});
			} else {
				setClickedItem((prev) => {
					const newArray = [
						...prev,
						{
							clickedProductCardGroupIndex: groupIndex,
							clickedProductCardIndex: productCardIndex,
							clickedItemIndex: index,
							isCarted: true,
						},
					];
					console.log(newArray);
					interact(index, productCardIndex, newArray);
					return newArray;
				});
			}
		}
	}
	function clearCart() {
		console.log("clicked");
		setClickedItem([
			{
				id: "",
				clickedProductCardGroupIndex: "",
				clickedProductCardIndex: "",
				clickedItemIndex: "",
				isCarted: false,
			},
		]);
		setItemCount(0);
	}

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

	// let color = "#d7d7d7";
	// color = "white";
	return (
		<div>
			<Header />
			<MenuBar />
			<Carousel />
			<Hero />

			<PopularProducts clickedItem={clickedItem} itemInteract={itemInteract} />

			<Cart clearCart={clearCart} itemCount={itemCount} />
		</div>
	);
}

export default App;
