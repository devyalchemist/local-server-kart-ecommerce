import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars } from "@fortawesome/free-solid-svg-icons";
// import "../assets/styles/headermenu.css";

function MenuBar() {
  return (
    <>
      <div className="hidden">
        <form
          id="search-products-form"
          action="/search-products"
          method="post"
          hidden
        ></form>
        <button
          form="search-products-form"
          id="search-products-submit"
          type="submit"
          hidden
        ></button>
      </div>

      <div
        id="menu-bar"
        className="bg-main/80 flex w-full items-center justify-center px-5 py-2"
      >
        <div className="flex w-full items-center justify-between">
          {/* Menu button */}

          {/* Search bar */}
          <div className="flex w-full flex-5">
            <input
              form="search-products-form"
              type="text"
              placeholder="search top products"
              required
              className="w-full border-[0.5px] border-black px-4 py-1 text-base text-black outline-none"
            />
            <label
              form="search-products-form"
              htmlFor="search-products-submit"
              className="bg-component block px-5 py-2 text-base text-white"
            >
              Search
            </label>
          </div>

          {/* Topics navigation */}
          <div className="flex-6">
            <ul className="flex justify-around">
              <li className="mt-0.5 px-5 py-2 transition ease-in-out hover:text-orange-500">
                <a
                  href="#home"
                  className="text-white transition ease-in-out hover:text-orange-500"
                >
                  Be a Seller
                </a>
              </li>
              <li className="mt-0.5 px-5 py-2 transition ease-in-out hover:text-orange-500">
                <a
                  href="#top-picks"
                  className="text-white transition ease-in-out hover:text-orange-500"
                >
                  Top Picks
                </a>
              </li>
              <li className="mt-0.5 px-5 py-2 transition ease-in-out hover:text-orange-500">
                <a
                  href="#trending"
                  className="text-white transition ease-in-out hover:text-orange-500"
                >
                  Trending
                </a>
              </li>
              <li className="mt-0.5 px-5 py-2 transition ease-in-out hover:text-orange-500">
                <a
                  href="#categories"
                  className="text-white transition ease-in-out hover:text-orange-500"
                >
                  Categories
                </a>
              </li>
            </ul>
          </div>

          {/* Authenticate button */}
          <div className="flex flex-1 justify-end">
            <a
              href="/authenticate"
              className="rounded-full border border-white px-5 py-2 transition ease-in-out hover:border-transparent hover:bg-orange-500"
            >
              Sign in
            </a>
          </div>

          {/* Theme controller */}
          <div className="flex-1">
            <div className="switch-con">
              <div className="switch"></div>
            </div>
          </div>
          <div className="flex-1">
            <div className="cursor-pointer text-xl text-white">
              <FontAwesomeIcon icon={faBars} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default MenuBar;
