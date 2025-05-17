import React, { useState } from "react";
import "../assets/styles/popularproducts.css";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Cart from "./Cart";
import FontAwesome from "./FontAwesome";
import {
	faHeart,
	faEye,
	faCartShopping,
	faPlus,
} from "@fortawesome/free-solid-svg-icons";
import techImage from "../assets/sliderImages/electronics.jpg";
function ProductsCards({
	title,
	color,
	cartInteract,
	clickedItem,
	groupIndex,
	techProducts,
	interact,
}) {
	// const [isCarted, setCarted] = useState(false);

	// const techProducts = [
	// 	"Playstation",
	// 	"Television",
	// 	"Flashdrives",
	// 	"Keyboard",
	// 	"Mouse",
	// ];
	const styles = {
		backgroundColor: `${color}`,
	};
	const imagePlaceholderSrc = "https://placehold.co/600x400/png";
	const defaultStyle = {
		color: "rgba(0, 0, 0, 0.226)",
	};
	const clickedStyle = {
		color: "orange",
	};
	const interactiveIcons = [
		{ icon: faHeart },
		{ icon: faEye },
		{ icon: faPlus },
	];

	return (
		<>
			<div id="popular-products">
				<h3>{title}</h3>
				<div className="container">
					<div className="items">
						{techProducts.map((e, i) => {
							return (
								<div key={i} style={styles} className="item-con">
									<div className="item">
										<div className="item-img">
											<img src={imagePlaceholderSrc} alt="" />
										</div>
										<div className="interaction">
											<div className="item-ttl">{e}</div>

											<div className="interaction-icon">
												{interactiveIcons.map((e, index) => {
													return (
														<div key={index} className="s-icon">
															<FontAwesome
																cardGroupIndex={groupIndex}
																index={index}
																productCardIndex={i}
																clickedItem={clickedItem}
																defaultStyle={defaultStyle}
																clickedStyle={clickedStyle}
																interact={interact}
																iconType={e.icon}
															/>
														</div>
													);
												})}
											</div>
										</div>
										<div className="itemshade"></div>
									</div>
								</div>
							);
						})}
						{/* <Cart itemCount={itemCount} /> */}
					</div>
				</div>
			</div>
		</>
	);
}

export default ProductsCards;
