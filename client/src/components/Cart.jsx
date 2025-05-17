import React, { useState } from "react";
import FontAwesome from "./FontAwesome";
import { faCartShopping, faXmark } from "@fortawesome/free-solid-svg-icons";
import "../assets/styles/cart.css";

function Cart({ itemCount, clearCart }) {
	return (
		<>
			<div className="cart-con">
				{/* <div className="cart-func">
					<FontAwesome iconType={faXmark} />
				</div> */}
				<div className="cart-container" onClick={clearCart}>
					<div className="tool-tip">{itemCount}</div>
					<FontAwesome iconType={faCartShopping} />
				</div>
			</div>
		</>
	);
}

export default Cart;
