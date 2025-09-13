import React, { useEffect, useState, useRef } from "react";
import { slider } from "../assets/sliderImages/sliderImages";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faArrowRight } from "@fortawesome/free-solid-svg-icons";
// import "../assets/styles/carousel.css";

function Carousel() {
	const [styleSheet, setStyleSheet] = useState([]);
	useEffect(() => {
		let styles = slider.map((e) => {
			const redCode = Math.floor(Math.random() * 256);
			const greenCode = Math.floor(Math.random() * 256);
			const blueCode = Math.floor(Math.random() * 256);
			return {
				backgroundColor: `rgba(${redCode}, ${greenCode}, ${blueCode}, 0.39 )`,
			};
		});
		let secstyles = slider.map((e) => {
			return { backgroundColor: "rgba(12,12,12,0.3)" };
		});
		setStyleSheet(secstyles);
	}, []);

	const [isAuto, setAuto] = useState(true);
	const [moveStyle, setMoveStyle] = useState({
		marginLeft: "0vw",
	});
	const [moveValue, setMoveValue] = useState(0);
	const timed = useRef(null);

	function moveLeft() {
		console.log(moveValue);
		clearTimeout(timed.current);
		setAuto(false);
		if (moveValue < 0) {
			// const newValue = moveValue + 100;
			setMoveValue((prev) => {
				const newValue = moveValue + 100;
				setMoveStyle((prev) => ({ marginLeft: `${newValue}vw` }));
				return newValue;
			});
			// setMoveStyle((prev) => ({ marginLeft: `${newValue}vw` }));
		}
		timed.current = setTimeout(() => {
			setAuto(true);
		}, 2000);
	}
	function moveRight() {
		console.log(moveValue);
		clearTimeout(timed.current);
		setAuto(false);
		if (moveValue > (slider.length - 1) * -100) {
			// const newValue = moveValue - 100;
			setMoveValue((prev) => {
				const newValue = prev - 100;
				setMoveStyle((prev) => ({ marginLeft: `${newValue}vw` }));
				return newValue;
			});
			// setMoveStyle((prev) => ({ marginLeft: `${newValue}vw` }));
		}
		timed.current = setTimeout(() => {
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
										<div className="navigator">
											<div className="slider-nav-icons">
												<div className="slider-icon" onClick={moveLeft}>
													<FontAwesomeIcon icon={faArrowLeft} />
												</div>
												<div className="slider-icon" onClick={moveRight}>
													<FontAwesomeIcon icon={faArrowRight} />
												</div>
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
