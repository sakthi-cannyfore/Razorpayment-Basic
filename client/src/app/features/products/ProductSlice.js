import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

let BaseUrl = `http://localhost:8080/api/product/`;

export const fetchProduct = createAsyncThunk("/api/product", async () => {
  const { data } = await axios.get(BaseUrl);
  console.log("initialFetcj ####", data);
  return data;
});

const initialState = {
  products: [],
  loading: false,
  error: null,
};

const getProduct = createSlice({
  name: "products",
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(fetchProduct.pending, (state, action) => {
        state.loading = true;
      })
      .addCase(fetchProduct.fulfilled, (state, action) => {
        state.products = action.payload;
        state.loading = false;
      });
  },
});

export default getProduct.reducer;
