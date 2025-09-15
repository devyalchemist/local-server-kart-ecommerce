import Carousel from "../components/Carousel";
import Header from "../components/Header";
import Box from "../ui/Box";
import MenuBar from "../components/MenuBar";
import electronicsImg from "../assets/Images/electronics.jpg";
import Hero from "../components/Hero";
import Banner from "../components/Banner";
// import products from "../data/products.json";
import ProductCard from "../components/ProductCard";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { getProducts } from "../features/products/ProductsSlice";
function LandingPage() {
  const dispatch = useDispatch();
  const products = useSelector((store) => store.products.products);
  // const [products, setProducts] = useState(useSelector((store) => store.products))
  console.log(products);

  useEffect(() => {
    async function getProduct() {
      dispatch(getProducts());
    }
    getProduct();
  }, [dispatch]);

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
        <h1 className="font-main px-4 py-2 text-[1.5rem]">Popular Products</h1>

        <div className="flex w-full flex-wrap justify-between gap-y-3 overflow-x-scroll overflow-y-hidden scroll-smooth [&::-webkit-scrollbar]:hidden">
          {products.map((e, i) => (
            <ProductCard key={i} product={e} />
          ))}
        </div>
      </Box>
    </div>
  );
}

export default LandingPage;
