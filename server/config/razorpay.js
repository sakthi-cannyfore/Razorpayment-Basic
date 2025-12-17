import Razorpay from "razorpay";

export const getRazorpayInstance = () => {
  if (!process.env.RAZORPAY_KEY_ID) {
    throw new Error("Razorpay ENV not loaded");
  }

  return new Razorpay({
    key_id: `rzp_test_RsDQZRqzUdVDmm`,
    key_secret: `TuwBoud22HMbMgXtROGgo5Dr`,
  });
};
