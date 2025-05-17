import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

function FontAwesome({
	defaultStyle,
	interact,
	iconType,
	index,
	productCardIndex,
	clickedItem,
	clickedStyle,
}) {
	// const isClicked = clickedItem.some(
	// 	(e) =>
	// 		e.isCarted &&
	// 		e.clickedProductCardIndex === productCardIndex &&
	// 		e.clickedItemIndex === index
	// );
	const isClicked = Array.isArray(clickedItem)
		? clickedItem.some(
				(e) =>
					e.isCarted &&
					e.clickedProductCardIndex === productCardIndex &&
					e.clickedItemIndex === index
		  )
		: false;
	return (
		<>
			<FontAwesomeIcon
				key={index}
				style={isClicked ? clickedStyle : defaultStyle}
				onClick={() => interact(index, productCardIndex)}
				icon={iconType}
			/>
		</>
	);
}

export default FontAwesome;
// for(item of clickedItem){
//     clickedItem.isCarted &&
// 				clickedItem.clickedProductCardIndex === productCardIndex &&
// 				clickedItem.clickedItemIndex === index
// 					? clickedStyle
// 					: defaultStyle
// }
