// Run with: npm run seed
import dotenv from "dotenv";
import connectDB from "../config/db.js";
import User from "../models/User.js";
import Category from "../models/Category.js";

dotenv.config();
connectDB();

const seed = async () => {
  try {
    const adminExists = await User.findOne({ email: "admin@example.com" });
    if (!adminExists) {
      await User.create({
        name: "Admin",
        email: "admin@example.com",
        password: "admin123", // change immediately after first login
        role: "admin",
      });
      console.log("Admin user created: admin@example.com / admin123");
    }

    const sellerExists = await User.findOne({ email: "seller@example.com" });
    if (!sellerExists) {
      await User.create({
        name: "Demo Seller",
        email: "seller@example.com",
        password: "seller123", // change immediately after first login
        role: "seller",
        shopName: "Demo Shop",
      });
      console.log("Seller user created: seller@example.com / seller123");
    }

    const categories = ["Electronics", "Fashion", "Home & Kitchen", "Books", "Sports"];
    for (const name of categories) {
      const exists = await Category.findOne({ name });
      if (!exists) await Category.create({ name });
    }
    console.log("Categories seeded");

    console.log("Seeding complete");
    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seed();
