import mongoose from "mongoose";

const ProductScheme = new mongoose.Schema(
  {
    name: String,
    description: String,
    price: Number,
    image: String,
    sizes: [String],
    colors: [String],
  },
  { timestamps: true }
);

export default mongoose.model("product", ProductScheme);
