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
	cardGroupIndex,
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
					e.clickedItemIndex === index &&
					e.clickedProductCardGroupIndex === cardGroupIndex
		  )
		: false;
	return (
		<>
			<FontAwesomeIcon
				key={index}
				style={isClicked ? clickedStyle : defaultStyle}
				onClick={() => interact(index, productCardIndex, cardGroupIndex)}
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
