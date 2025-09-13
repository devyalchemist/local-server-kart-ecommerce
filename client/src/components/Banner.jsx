
const Banner = ({ background }) => {
  return (
    <>
      <div className="font-main relative h-[300px] w-full overflow-hidden rounded-[12px]">
        {/* Background image */}
        <img
          src={background}
          alt="Banner background"
          className="h-full w-full object-cover"
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#064E3B] via-[#064E3B]/80 to-transparent"></div>

        {/* Text + button container */}
        <div className="absolute inset-0 flex flex-col justify-center px-12 py-12 text-white">
          <h1 className="font-text text-[1.5rem] font-bold">
            End of Season Sale – Up to 50% Off!
          </h1>
          <button className="mt-4 self-start rounded-full bg-[#FF7F50] px-6 py-2 text-white transition hover:bg-[#ff9f70]">
            Shop Now
          </button>
        </div>
      </div>
    </>
  );
};

export default Banner;
