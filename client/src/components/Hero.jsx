import React from "react";
import { Link } from "react-router";

const Hero = () => {
  return (
    <>
      <h1 className="font-text text-[3rem] leading-12 font-[500]">
        Shop for anything <br /> you want
      </h1>
      <p className="py-4 text-slate-600">
        Save up money on coupons, accesss the Marketpoint, chat with customers
        live
      </p>
      <Link to={"shop"}>
        <button className="rounded-full bg-slate-900 px-6 py-2 text-white">
          Get Started
        </button>
      </Link>
    </>
  );
};

export default Hero;
