import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars } from "@fortawesome/free-solid-svg-icons";
import "../assets/styles/headermenu.css";

function MenuBar() {
	return (
		<>
			<div className="hidden-forms">
				<form
					id="search-products-form"
					action="/search-products"
					method="post"
					hidden></form>
				<button
					form="search-products-form"
					id="search-products-submit"
					type="submit"
					hidden></button>
			</div>
			<div id="menu-bar">
				<div className="b-container">
					<div className="menu-btn">
						{/* <i class="fa-solid fa-socks"></i> */}
						<FontAwesomeIcon icon={faBars} />
					</div>
					<div className="menu-searchbar">
						<input
							form="search-products-form"
							type="text"
							placeholder="search top products"
							required
						/>

						<label
							form="search-products-form"
							className="menu-search-btn"
							htmlFor="search-products-submit">
							Search
						</label>
					</div>
					<div className="topics">
						<ul>
							<li>
								<a href="#home">Be a Seller</a>
							</li>
							<li>
								<a href="#top-picks">Top Picks</a>
							</li>
							<li>
								<a href="#trending">Trending</a>
							</li>
							<li>
								<a href="#categories">Categories</a>
							</li>
						</ul>
					</div>
					<div className="authenticate">
						<a href="/authenticate">Sign in</a>
					</div>
					<div className="theme-controller">
						<div className="switch-con">
							<div className="switch"></div>
						</div>
					</div>
				</div>
			</div>
		</>
	);
}

export default MenuBar;
