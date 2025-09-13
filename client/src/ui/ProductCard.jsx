import React, { useState } from "react";
import "../assets/styles/productcard.css";
import Icon from "./Icon";
import techImage from "../assets/sliderImages/electronics.jpg";
import fashionImage from "../assets/sliderImages/fashion-model.jpg";
import fashionImageTwo from "../assets/sliderImages/fashion-wears.jpg";

// import techImage from "../assets/sliderImages/electronics.jpg";

import {
	faHeart,
	faEye,
	faPlus,
	faMinus,
	faShoppingBag,
	faXmark,
} from "@fortawesome/free-solid-svg-icons";

function ProductCard({ product, setProduct }) {
	const isCarted = product.quantity > 0;
	const [quantity, setQuantity] = useState(0);
	const maxCharacter = 12;

	const productName =
		product.name.length > maxCharacter
			? `${product.name.slice(0, maxCharacter)}...`
			: product.name;
	// const colorScheme = {
	// 	defaultStyle: {
	// 		color: "#fff",
	// 	},
	// 	clickedStyle: {
	// 		color: "orange",
	// 	},
	// };
	function handleResetQuantity() {
		setQuantity(0);
		setProduct(product, 0);
	}
	function handleClick() {
		if (!isCarted) {
			setProduct(product, quantity);
			console.log("button clicked");
		}
	}
	return (
		<>
			<div className="item-con">
				<div className="item-img">
					<img src={fashionImage} alt="" />
				</div>
				<div className="interaction">
					<div className="card-heading">
						<div className="item-ttl">{productName}</div>
						<div className="interact-icons">
							<span className="icon">
								<Icon
									iconType={faMinus}
									setQuantity={() =>
										setQuantity((prev) => (prev > 0 ? prev - 1 : prev))
									}
									index={1}
								/>
							</span>
							<input
								type="text"
								className="quantity-input"
								value={quantity}
								onChange={(e) =>
									setQuantity(
										e.target.value < product.stock
											? Number(e.target.value)
											: product.stock
									)
								}
							/>
							<span className="icon">
								<Icon
									iconType={faPlus}
									setQuantity={() =>
										setQuantity((prev) =>
											prev < product.stock ? prev + 1 : prev
										)
									}
									index={2}
								/>
							</span>
						</div>
					</div>

					<button className="add-to-cart" onClick={handleClick}>
						{isCarted ? `Added ${product.quantity} items` : "Add to Cart"}
						<span className="icon" style={isCarted ? { color: "red" } : null}>
							<Icon
								iconType={isCarted ? faXmark : faShoppingBag}
								index={isCarted ? 3 : 0}
								setQuantity={setQuantity}
								resetQuantity={handleResetQuantity}
							/>
						</span>
					</button>
				</div>
				<div className="price">{`$${product.amount}`}</div>
				<div className="interaction-icon">
					<span className="icon">
						{
							<Icon
								iconType={faEye}
								index={1}
								setQuantity={setQuantity}
								resetQuantity={handleResetQuantity}
							/>
						}
					</span>
					<span className="icon">
						{
							<Icon
								iconType={faHeart}
								index={1}
								setQuantity={setQuantity}
								resetQuantity={handleResetQuantity}
							/>
						}
					</span>
				</div>
				<div className="itemshade"></div>
			</div>
		</>
	);
}

export default ProductCard;
