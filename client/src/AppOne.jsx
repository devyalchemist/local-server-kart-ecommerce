import { BrowserRouter, Route, Routes } from "react-router";
import LandingPage from "./pages/LandingPage";
import "./index.css";
import CartDetails from "./pages/CartDetails";
import Order from "./pages/Order";
import ProtectedRoute from "./pages/ProtectedRoute";
import Authenticate from "./pages/Authenticate";
import Shop from "./pages/Shop";
import Product from "./pages/Product";
import User from "./pages/User";
import Blog from "./pages/Blog";
const AppOne = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />

          <Route path="authenticate" element={<Authenticate />} />
          <Route
            path="shop"
            element={
              <ProtectedRoute>
                <Shop />
              </ProtectedRoute>
            }
          >
            <Route path="cart" element={<CartDetails />} />
            <Route path="checkout" element={<Order />} />
            <Route path="product/:id" element={<Product />} />
          </Route>

          <Route path="user" element={<User />} />	
          <Route path="blog" element={<Blog />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default AppOne;
