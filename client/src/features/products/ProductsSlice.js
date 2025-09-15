import { createSlice } from "@reduxjs/toolkit";
// import electronics from "../../assets/Images/electronics.jpg";

const initialState = { products: [], loading: false, adding: false };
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
    added(state, action) {
      state.adding = false;
    },
    adding(state, action) {
      state.adding = true;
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
export function addProducts(product) {
  return async function addProductsAPI(dispatch, getState) {
    dispatch({ type: "products/adding" });
    try {
      const res = await fetch("http://localhost:5000/products", {
        method: "POST",
        body: JSON.stringify(product),
        headers: {
          "content-type": "application/json",
        },
      });
      if (!res.ok) throw Error("Could not add to the server");
      dispatch({ type: "products/added" });
      console.log("added");
    } catch (err) {
      console.log(err);
    }
  };
}
