import { configureStore } from "@reduxjs/toolkit";
import cartslice from "./features/carts/CartSlice.js";
import fetchProduct from "./features/products/ProductSlice.js";

export const store = configureStore({
  reducer: {
    product: fetchProduct,
    cart: cartslice,
  },
});
