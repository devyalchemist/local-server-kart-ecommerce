import React from "react";
import ProductCard from "./ProductCard";
// import "../assets/styles/products.css";

function Products({ setProduct, products, category }) {
	return (
		<>
			<div className="products">
				<h3>{category}</h3>

				<div className="items">
					{products
						.filter((e) => e.category === category)
						.map((e, i) => {
							return (
								<>
									<ProductCard key={i} product={e} setProduct={setProduct} />
								</>
							);
						})}
				</div>
			</div>
		</>
	);
}

export default Products;
