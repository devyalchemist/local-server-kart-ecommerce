import React, { useState } from "react";
import "./index.css";
import Header from "./components/Header";
import MenuBar from "./components/MenuBar";
import Carousel from "./components/Carousel";
import Products from "./components/Products";
import Hero from "./components/Hero-v1";
import Cart from "./components/Cart";
import { products as productsArray } from "./assets/scripts/products";
// import "./assets/styles/app.css";

function Application() {
	const [products, setProducts] = useState([...productsArray]);

	function handleCart(value, quantity) {
		setProducts((prev) => {
			return prev.map((e) =>
				e.id === value.id ? { ...e, quantity: quantity } : e
			);
		});
	}
	return (
		<div>
			<Header />
			<MenuBar />
			<Hero />
			<Carousel />

			<Products
				category="fashion"
				products={products}
				setProduct={handleCart}
			/>

			<Cart products={products} setProducts={handleCart} />
		</div>
	);
}

export default Application;
