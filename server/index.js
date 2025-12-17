import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { db } from "./config/db.js";
import ProductRout from "./routes/ProductRoutes.js";
import PaymentRout from "./routes/PaymentRoute.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

db();

app.use("/uploads", express.static("uploads"));
app.use("/api/product", ProductRout);
app.use("/api/payment", PaymentRout);

app.listen(process.env.PORT, () => {
  console.log("serveris running");
});
