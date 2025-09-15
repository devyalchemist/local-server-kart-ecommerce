import React, { useState } from "react";
import Icon from "./Icon";
import fashionImage from "../assets/sliderImages/fashion-model.jpg";

import {
  faHeart,
  faEye,
  faPlus,
  faMinus,
  faShoppingBag,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

function ProductCard({ product, setProduct }) {
  const isCarted = product.quantity > 0;
  const [quantity, setQuantity] = useState(0);
  const maxCharacter = 50;

  const productName =
    product.name.length > maxCharacter
      ? `${product.name.slice(0, maxCharacter)}...`
      : product.name;

  function handleResetQuantity() {
    setQuantity(0);
    setProduct(product, 0);
  }

  function handleClick() {
    if (!isCarted) {
      setProduct(product, quantity);
    }
  }

  return (
    <div className="font-main relative flex h-[200px] w-[175px] flex-shrink-0 flex-col items-center overflow-hidden rounded-[12px] sm:h-[320px] sm:w-[280px] sm:rounded-[32px]">
      {/* Product Image */}
      <div className="h-full w-full">
        <img
          src={fashionImage}
          alt={product.name}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Overlay Shade */}
      <div className="absolute inset-0 rounded-[12px] bg-gradient-to-b from-[#2a47592f] via-[rgba(81,81,81,0.854)] to-transparent transition-all duration-1200 hover:bg-none sm:rounded-[32px]"></div>

      {/* Interaction Container */}
      <div className="absolute bottom-1 z-10 flex w-[90%] flex-col gap-2 px-2 py-3 sm:bottom-2">
        {/* Card Heading */}
        <div className="flex w-full justify-between">
          <div className="font-main border-r border-gray-400/50 px-2 text-[0.8rem] text-white">
            <p className="text-[0.8rem] sm:text-[1rem]">{productName}</p>$
            {product.amount}
          </div>
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={handleClick}
          className="font-main flex w-full justify-center rounded-[20px] bg-orange-500 px-6 py-2 text-white sm:justify-between"
        >
          <span className="font-main hidden text-[0.8rem] sm:block">
            {isCarted ? `Added ${product.quantity} items` : "Add to Cart"}
          </span>
          <span
            className={`flex items-center justify-center ${isCarted ? "text-red-500" : ""}`}
          >
            <Icon
              iconType={isCarted ? faXmark : faShoppingBag}
              index={isCarted ? 3 : 0}
              setQuantity={setQuantity}
              resetQuantity={handleResetQuantity}
            />
          </span>
        </button>
      </div>

      {/* Price */}
      {/* <div className="absolute bottom-[120px] left-2 font-bold text-white">
        ${product.amount}
      </div> */}

      {/* Interaction Icons */}
      <div className="absolute top-4 left-4 z-20 flex items-center justify-between text-gray-200 transition-colors duration-200">
        <span className="transition-color flex h-8 w-8 items-center justify-center rounded-full bg-slate-600/60 duration-300 hover:text-orange-500">
          <FontAwesomeIcon icon={faHeart} />
        </span>
      </div>
    </div>
  );
}

export default ProductCard;
