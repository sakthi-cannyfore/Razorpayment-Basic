import express from "express";
import { upload } from "../middlewares/Uploadmiddleware.js";
import Product from "../models/Product.js";

const router = express.Router();

router.post("/", upload.single("image"), async (req, res) => {
  const product = await Product.create({
    ...req.body,
    image: req.file.path.replace(/\\/g, "/"),
  });
  res.json(product);
});

router.get("/", async (req, res) => {
  const product = await Product.find({});

  res.json(product);
});

export default router;
