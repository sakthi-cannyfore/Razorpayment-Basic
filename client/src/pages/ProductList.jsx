import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { Link } from "react-router-dom";
import { addTocart } from "../app/features/carts/CartSlice.js";
import { fetchProduct } from "../app/features/products/ProductSlice.js";
import toast from "react-hot-toast";

export default function ProductList() {
  const dispatch = useDispatch();
  const { products, loading } = useSelector((state) => state.product);

  const HandleAddtoCart = (product) => {
    if (product) {
      dispatch(addTocart(product));
      toast.success(`${product.name} Product Added Successfully `);
    }
  };

  useEffect(() => {
    dispatch(fetchProduct());
  }, [dispatch]);

  if (loading) return <h2>Loading...</h2>;

  return (
    <>
      <h1>Products</h1>
      <div className="my-4">
        <Link to="/cart" className="p-1 border bg-amber-300">
          Go to Cart
        </Link>
      </div>

      <div style={{ display: "flex", gap: "20px" }}>
        {products.map((product) => (
          <div
            key={product._id}
            style={{ border: "1px solid #ccc", padding: 10 }}
          >
            <img
              src={`http://localhost:8080/${product.image}`}
              alt={product.name}
              width="200"
              className="h-[300px]"
            />
            <h3>{product.name}</h3>
            <p>₹{product.price}</p>

            <button
              onClick={() => HandleAddtoCart(product)}
              className="my-4 border p-3 bg-green-500 cursor-pointer"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </>
  );
}
