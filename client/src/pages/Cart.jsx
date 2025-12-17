import { useDispatch, useSelector } from "react-redux";
import { removeItems } from "../app/features/carts/CartSlice.js";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

export default function Cart() {
  const { cartItems } = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  console.log("##$#$,cartItems", cartItems);

  return (
    <div className="p-5 grid grid-cols-1 md:grid-row-6">
      <h1>Cart</h1>
      <div className="my-3">
        <Link to="/">
          <span className="my-3 text-blue-400">{"<< Back"}</span>
        </Link>
      </div>
      {cartItems.length === 0 && <p>Your cart is empty</p>}

      {cartItems.map((item) => (
        <div
          key={item._id}
          className="border w-full p-2 flex justify-between items-center"
        >
          <img
            src={`http://localhost:8080/${item.image}`}
            className="object-cover w-[200px] h-auto"
          />
          <div>
            <h4>{item.name}</h4>
            <p className="text-green-500">₹{item.price}</p>
            <p>₹{item.description}</p>
            <button
              onClick={() => {
                dispatch(removeItems(item._id)),
                  toast.error(`${item.name} Removed Successfully`);
              }}
              className="my-7 bg-red-500 text-white p-4"
            >
              Remove
            </button>
          </div>
        </div>
      ))}

      {cartItems.length > 0 && (
        <div className="my-4 p-3">
          <Link to="/checkout" className="border bg-green-600 ">
            {" "}
            <span className="p-4">Proceed to Checkout</span>
          </Link>
        </div>
      )}
    </div>
  );
}
