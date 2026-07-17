import express from "express";
import {
  getDashboardStats,
  getSalesReport,
  getTopProducts,
} from "../controllers/adminController.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect, admin);

router.get("/dashboard", getDashboardStats);
router.get("/sales", getSalesReport);
router.get("/top-products", getTopProducts);

export default router;
