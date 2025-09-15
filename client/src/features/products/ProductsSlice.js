import { createSlice } from "@reduxjs/toolkit";
// import electronics from "../../assets/Images/electronics.jpg";

const initialState = { products: [], loading: false };
const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    fetching(state, action) {
      state.loading = true;
    },
    loaded(state, action) {
      state.products = action.payload;
      state.loading = false;
    },
  },
});

export default productsSlice.reducer;

export function getProducts() {
  return async function fetchProduct(dispatch, getState) {
    dispatch({ type: "products/fetching" });
    try {
      const res = await fetch("http://localhost:5000/products");
      const data = await res.json();
      dispatch({ type: "products/loaded", payload: data });
    } catch (err) {
      console.log(err);
    }
  };
}
