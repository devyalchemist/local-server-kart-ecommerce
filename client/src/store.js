import { configureStore } from "@reduxjs/toolkit";
import productsSlice from "./features/products/ProductsSlice";
// import { getProducts } from "./features/products/ProductsSlice";

const store = configureStore({
  reducer: {
    products: productsSlice,
  },
});

export default store;
