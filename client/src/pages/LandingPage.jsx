import Carousel from "../components/Carousel";
import Header from "../components/Header";
import Box from "../ui/Box";
import MenuBar from "../components/MenuBar";
import electronicsImg from "../assets/sliderImages/electronics.jpg";
import Hero from "../components/Hero";
import Banner from "../components/Banner";
import products from "../data/products.json";
import ProductCard from "../components/ProductCard";
function LandingPage() {
  return (
    <div>
      <Header />
      <MenuBar />
      <Box>
        <Hero />
      </Box>
      <Box>
        <Banner background={electronicsImg} />
      </Box>
      <Box>
        <h1 className="font-main text-[1.5rem]">Popular Products</h1>
        <div className="flex gap-4">
          {products.map((e, i) => (
            <ProductCard key={i} product={e} />
          ))}
        </div>
      </Box>
    </div>
  );
}

export default LandingPage;
