import express from "express";
import { createOrder } from "../controllers/PaymentController.js";

const router = express.Router();

router.post("/creatOrder", createOrder);

export default router;
