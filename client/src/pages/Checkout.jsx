import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { clearItem } from "../app/features/carts/CartSlice.js";

export default function Checkout() {
  const { cartItems } = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const totalAmount = cartItems.reduce((acc, item) => acc + item.price, 0);

  const handlePayment = async () => {
    const { data } = await axios.post(
      "http://localhost:8080/api/payment/creatOrder",
      { amount: totalAmount }
    );

    const options = {
      key: `your key `,
      amount: data.amount,
      currency: "INR",
      order_id: data.id,
      name: "MERN Shop",
      handler: function () {
        alert("Payment Successful");
        dispatch(clearItem());
      },
    };

    const razor = new window.Razorpay(options);
    razor.open();
  };

  return (
    <>
      <h1>Checkout</h1>
      <h3>Total: ₹{totalAmount}</h3>

      <button onClick={handlePayment}>Pay Now</button>
    </>
  );
}
