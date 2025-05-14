import React, { useEffect, useState } from "react";
import { slider } from "../assets/sliderImages/sliderImages";

function Carousel() {
	// let [redCode, greenCode, blueCode] = [255, 122, 50];
	// let color = `rgba(${redCode}, ${greenCode}, ${blueCode}, 0.227)`;
	// const [style, setStyle] = useState({
	// 	backgroundColor: "rgba(255, 122, 50, 0.227)",
	// });
	const [styleSheet, setStyleSheet] = useState([]);
	// const[heroMessage, setHeroMessage] = useState([])
	useEffect(() => {
		const styles = slider.map((e) => {
			const redCode = Math.floor(Math.random() * 256);
			const greenCode = Math.floor(Math.random() * 256);
			const blueCode = Math.floor(Math.random() * 256);
			return {
				backgroundColor: `rgba(${redCode}, ${greenCode}, ${blueCode}, 0.39 )`,
			};
		});
		setStyleSheet(styles);
	}, []);

	// function randomizeColor() {
	// 	const redCode = Math.floor(Math.random() * 256);
	// 	const greenCode = Math.floor(Math.random() * 256);
	// 	const blueCode = Math.floor(Math.random() * 256);
	// 	setStyle({
	// 		backgroundColor: `rgba(${redCode}, ${greenCode}, ${blueCode}, 0.227)`,
	// 	});
	// }

	// for (content of slider) {
	// 	randomizeColor();
	// 	setStyleSheet((prev) => {
	// 		return [...prev, style];
	// 	});
	// }
	const [isAuto, setAuto] = useState(true);
	const [moveStyle, setMoveStyle] = useState({
		marginLeft: "0vw",
	});
	const [moveValue, setMoveValue] = useState(0);
	let timed;

	function moveLeft() {
		console.log(moveValue);
		clearTimeout(timed);
		setAuto(false);
		if (moveValue < 0) {
			const newValue = moveValue + 100;
			setMoveValue(newValue);
			setMoveStyle((prev) => ({ marginLeft: `${newValue}vw` }));
		}
		timed = setTimeout(() => {
			setAuto(true);
		}, 2000);
	}
	function moveRight() {
		console.log(moveValue);
		clearTimeout(timed);
		setAuto(false);
		if (moveValue > (slider.length - 1) * -100) {
			const newValue = moveValue - 100;
			setMoveValue(newValue);
			setMoveStyle((prev) => ({ marginLeft: `${newValue}vw` }));
		}
		timed = setTimeout(() => {
			setAuto(true);
		}, 2000);
	}
	return (
		<>
			<div id="carousel">
				<div className="slider">
					<div
						style={moveStyle}
						className={isAuto ? "slider-con carousel" : "slider-con"}>
						{slider.map((e, i) => {
							return (
								<div key={i} className="slider-img">
									<img src={e.src} alt="" />
									<div style={styleSheet[i]} className="img-shade">
										<div className="slider-category">
											<h3>{e.category}</h3>
										</div>
										<div className="message">{e.message}</div>
										<div className="shop-more">
											<button>Shop Now</button>
										</div>
										<div className="slider-nav-icons">
											<div className="slider-icon" onClick={moveLeft}>
												<i class="fa-solid fa-arrow-left"></i>
											</div>
											<div className="slider-icon" onClick={moveRight}>
												<i class="fa-solid fa-arrow-right"></i>
											</div>
										</div>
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

export default Carousel;
