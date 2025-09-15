import React from "react";
import ProductCard from "./ProductCard";
// import "../assets/styles/products.css";

function Products({ setProduct, products, category }) {
  return (
    <>
      <div className="px-5 py-12">
        <h3 className="mb-6 text-xl font-bold">{category}</h3>

        <div className="flex w-[100%] gap-8 overflow-x-scroll overflow-y-hidden scroll-smooth [&::-webkit-scrollbar]:hidden">
          {products
            .filter((e) => e.category === category)
            .map((e, i) => (
              <ProductCard key={i} product={e} setProduct={setProduct} />
            ))}
        </div>
      </div>
    </>
  );
}

export default Products;
