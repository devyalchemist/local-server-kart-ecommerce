import React, { useState } from "react";
import Icon from "./Icon";
// import techImage from "../assets/Images/electronics.jpg";
import fashionImage from "../assets/sliderImages/fashion-model.jpg";
// import fashionImageTwo from "../assets/sliderImages/fashion-wears.jpg";

import {
  faHeart,
  faEye,
  faPlus,
  faMinus,
  faShoppingBag,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";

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
    <div className="relative flex h-[380px] w-[300px] flex-shrink-0 flex-col items-center overflow-hidden rounded-[40px]">
      {/* Product Image */}
      <div className="h-full w-full">
        <img
          src={fashionImage}
          alt={product.name}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Overlay Shade */}
      <div className="absolute inset-0 rounded-[40px] bg-gradient-to-b from-[#2a47592f] via-[rgba(81,81,81,0.854)] to-transparent"></div>

      {/* Interaction Container */}
      <div className="absolute bottom-2 z-10 flex w-[90%] flex-col gap-2 px-2 py-3">
        {/* Card Heading */}
        <div className="flex w-full justify-between">
          <div className="font-poppins border-r border-gray-400/50 px-2 text-[0.8rem] text-white">
            <p className="text-[0.9rem]">{productName}</p>${product.amount}
          </div>

          <div className="flex items-center gap-2 px-2">
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-orange-500 text-[0.8rem] text-white">
              <Icon
                iconType={faMinus}
                setQuantity={() =>
                  setQuantity((prev) => (prev > 0 ? prev - 1 : prev))
                }
                index={1}
              />
            </span>

            <input
              type="text"
              value={quantity}
              onChange={(e) =>
                setQuantity(
                  e.target.value < product.stock
                    ? Number(e.target.value)
                    : product.stock,
                )
              }
              className="w-[30px] rounded border-none px-1 py-[2px] text-center text-[0.5rem] outline-none"
            />

            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-orange-500 text-[0.8rem] text-white">
              <Icon
                iconType={faPlus}
                setQuantity={() =>
                  setQuantity((prev) =>
                    prev < product.stock ? prev + 1 : prev,
                  )
                }
                index={2}
              />
            </span>
          </div>
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={handleClick}
          className="font-poppins flex w-full justify-between rounded-[20px] bg-orange-500 px-6 py-2 text-white"
        >
          {isCarted ? `Added ${product.quantity} items` : "Add to Cart"}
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
      <div className="absolute top-2 right-2 left-2 z-20 flex items-center justify-between text-gray-200 transition-colors duration-200">
        <span className="transition-transform duration-200 hover:text-orange-500">
          <Icon
            iconType={faEye}
            index={1}
            setQuantity={setQuantity}
            resetQuantity={handleResetQuantity}
          />
        </span>
        <span className="transition-transform duration-200 hover:text-orange-500">
          <Icon
            iconType={faHeart}
            index={1}
            setQuantity={setQuantity}
            resetQuantity={handleResetQuantity}
          />
        </span>
      </div>
    </div>
  );
}

export default ProductCard;
