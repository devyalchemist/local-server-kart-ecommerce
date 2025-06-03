import React from "react";
import FontAwesome from "./FontAwesome";
import { faCartShopping } from "@fortawesome/free-solid-svg-icons";
import "../assets/styles/cart.css";
import { products as items } from "../assets/scripts/products";

function Cart({ products, setProducts }) {
	const productCount = products.filter((e) => e.quantity > 0).length;

	return (
		<>
			<div className="cart-con">
				{/* <div className="cart-func">
					<FontAwesome iconType={faXmark} />
				</div> */}
				<div className="cart-container" onClick={() => setProducts(items)}>
					<div className="tool-tip">{productCount}</div>
					<FontAwesome iconType={faCartShopping} />
				</div>
			</div>
		</>
	);
}

export default Cart;
