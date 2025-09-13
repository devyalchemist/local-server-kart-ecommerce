import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

function Icon({ iconType, index, setQuantity, resetQuantity }) {
	// const isClicked = product.isCarted;
	// function handleClick() {
	// 	if (index === 2 && isClicked === false) {
	// 		setProduct(product);
	// 		console.log("clicked");
	// 		console.log(product);
	// 	}
	// }
	function handleClick() {
		if (index === 3) {
			// setQuantity(0);
			resetQuantity();
			console.log("clicked 3");
		} else if (index !== 0) {
			setQuantity();
		}
	}
	return (
		<>
			<FontAwesomeIcon key={index} onClick={handleClick} icon={iconType} />
		</>
	);
}

export default Icon;
