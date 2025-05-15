import React from "react";
import Header from "./components/Header";
import MenuBar from "./components/MenuBar";
import Carousel from "./components/Carousel";
import Hero from "./components/Hero";
import PopularProducts from "./components/PopularProducts";
import "./assets/styles/app.css";

function App() {
	let color = "#d7d7d7";
	color = "white";
	return (
		<div>
			<Header />
			<MenuBar />
			<Carousel />
			<Hero />
			<PopularProducts title="Popular Products" color={color} />
			<PopularProducts title="Trending" color={color} />
			<PopularProducts title="Electronics" color={color} />
		</div>
	);
}

export default App;
