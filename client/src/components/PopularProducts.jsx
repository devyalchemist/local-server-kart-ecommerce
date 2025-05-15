import React from "react";
import "../assets/styles/popularproducts.css";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import FontAwesome from "./FontAwesome";
import {
	faHeart,
	faEye,
	faCartShopping,
} from "@fortawesome/free-solid-svg-icons";
import techImage from "../assets/sliderImages/electronics.jpg";
function PopularProducts({ title, color }) {
	const techProducts = [
		"Playstation",
		"Television",
		"Flashdrives",
		"Keyboard",
		"Mouse",
	];
	const styles = {
		backgroundColor: `${color}`,
	};
	const imagePlaceholderSrc = "https://placehold.co/600x400/png";
	function interact() {
		console.log("clicked");
	}
	const defaultStyle = {
		color: "rgba(0, 0, 0, 0.323)",
	};
	const interactiveIcons = [
		{ icon: faHeart },
		{ icon: faEye },
		{ icon: faCartShopping },
	];
	return (
		<>
			<div id="popular-products">
				<h3>{title}</h3>
				<div className="container">
					<div className="items">
						{techProducts.map((e, i) => {
							return (
								<div style={styles} className="item-con">
									<div key={i} className="item">
										<div className="item-img">
											<img src={imagePlaceholderSrc} alt="" />
										</div>
										<div className="interaction">
											<div className="item-ttl">{e}</div>

											<div className="interaction-icon">
												{interactiveIcons.map((e, i) => {
													return (
														<div className="s-icon">
															<FontAwesome
																defaultStyle={defaultStyle}
																interact={interact}
																iconType={e.icon}
															/>
														</div>
													);
												})}
												{/* <div className="s-icon">
													<FontAwesomeIcon
														style={defaultStyle}
														onClick={interact}
														icon={faHeart}
													/>
												</div>
												<div className="s-icon">
													<FontAwesomeIcon
														style={defaultStyle}
														onClick={interact}
														icon={faEye}
													/>
												</div>
												<div className="s-icon">
													<FontAwesomeIcon
														style={defaultStyle}
														onClick={interact}
														icon={faCartShopping}
													/>
												</div> */}
											</div>
										</div>
										<div className="itemshade"></div>
									</div>
								</div>
							);
						})}
					</div>
				</div>
			</div>
		</>
	);
}

export default PopularProducts;
