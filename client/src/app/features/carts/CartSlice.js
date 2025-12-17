import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cartItems: JSON.parse(localStorage.getItem("cart")) || [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addTocart: (state, action) => {
      const exist = state.cartItems.find((item) => {
        item._id === action.payload._id;
      });

      if (!exist) {
        state.cartItems.push(action.payload);
        localStorage.setItem("cart", JSON.stringify(state.cartItems));
      }
    },

    removeItems: (state, action) => {
      state.cartItems = state.cartItems.filter((item) => {
        return item._id !== action.payload;
      });
      return localStorage.setItem("cart", JSON.stringify(state.cartItems));
    },

    clearItem: (state) => {
      (state.cartItems = []), localStorage.removeItem("cart");
    },
  },
});

export const { addTocart, removeItems, clearItem } = cartSlice.actions;

export default cartSlice.reducer;
