import express from "express";
import {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  getFeaturedProducts,
  getMyProducts,
} from "../controllers/productController.js";
import { getProductReviews, createReview } from "../controllers/reviewController.js";
import { protect, sellerOrAdmin } from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";

const router = express.Router();

router.get("/featured/list", getFeaturedProducts);
router.get("/mine/list", protect, sellerOrAdmin, getMyProducts);
router.get("/", getProducts);
router.get("/:id", getProductById);
router.post("/", protect, sellerOrAdmin, upload.array("images", 6), createProduct);
router.put("/:id", protect, sellerOrAdmin, upload.array("images", 6), updateProduct);
router.delete("/:id", protect, sellerOrAdmin, deleteProduct);

// Nested reviews
router.get("/:productId/reviews", getProductReviews);
router.post("/:productId/reviews", protect, createReview);

export default router;
