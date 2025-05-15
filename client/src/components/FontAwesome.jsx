import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import {
// 	faHeart,
// 	faCartShopping,
// 	faEye,
// } from "@fortawesome/free-solid-svg-icons";

function FontAwesome({ defaultStyle, interact, iconType }) {
	return (
		<>
			<FontAwesomeIcon
				style={defaultStyle}
				onClick={interact}
				icon={iconType}
			/>
		</>
	);
}

export default FontAwesome;
