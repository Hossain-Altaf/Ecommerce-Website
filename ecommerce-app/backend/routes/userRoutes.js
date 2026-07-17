import express from "express";
import {
  updateProfile,
  addAddress,
  deleteAddress,
  toggleWishlist,
  getUsers,
  updateUser,
} from "../controllers/userController.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.put("/profile", protect, updateProfile);
router.post("/addresses", protect, addAddress);
router.delete("/addresses/:addressId", protect, deleteAddress);
router.post("/wishlist/:productId", protect, toggleWishlist);

// Admin
router.get("/", protect, admin, getUsers);
router.put("/:id", protect, admin, updateUser);

export default router;
