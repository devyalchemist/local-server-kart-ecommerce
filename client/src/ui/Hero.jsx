import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
	faShirt,
	faKitchenSet,
	faLightbulb,
} from "@fortawesome/free-solid-svg-icons";
import "../assets/styles/hero.css";

function Hero() {
	return (
		<>
			<div id="hero">
				<div className="hero-ttl">
					Shop,
					<br />
					<span id="green"> Share</span> & Save
				</div>
				<div className="shopping-categories">
					<div className="cat-1">
						<div className="cat-ttl">
							<FontAwesomeIcon icon={faShirt} /> <h3>Clothings</h3>
						</div>
						<ul>
							<li>
								<a href="">Hats</a>
							</li>
							<li>
								<a href="">Shoes</a>
							</li>
							<li>
								<a href="">Snickers</a>
							</li>
							<li>
								<a href="">Vests</a>
							</li>
							<li>
								<a href="">Jackets</a>
							</li>
						</ul>
					</div>
					<div className="cat-2">
						<div className="cat-ttl">
							<FontAwesomeIcon icon={faKitchenSet} />
							<h3>Kitchen Essentials</h3>
						</div>

						<ul>
							<li>
								<a href="">Blenders</a>
							</li>
							<li>
								<a href="">Wine Openers</a>
							</li>
							<li>
								<a href="">Mugs</a>
							</li>
							<li>
								<a href="">Jars</a>
							</li>
							<li>
								<a href="">Toasters</a>
							</li>
						</ul>
					</div>
					<div className="cat-3">
						<div className="cat-ttl">
							<FontAwesomeIcon icon={faLightbulb} /> <h3>Electronics</h3>
						</div>

						<ul>
							<li>
								<a href="">Gaming Consoles</a>
							</li>
							<li>
								<a href="">Ipads</a>
							</li>
							<li>
								<a href="">Speakers</a>
							</li>
							<li>
								<a href="">Microphone</a>
							</li>
							<li>
								<a href="">Printers</a>
							</li>
						</ul>
					</div>
				</div>
			</div>
		</>
	);
}

export default Hero;
