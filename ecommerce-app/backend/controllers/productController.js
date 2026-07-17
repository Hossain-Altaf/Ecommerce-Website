import asyncHandler from "express-async-handler";
import streamifier from "streamifier";
import Product from "../models/Product.js";
import cloudinary from "../config/cloudinary.js";

const uploadToCloudinary = (fileBuffer) =>
  new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: "ecommerce/products" },
      (error, result) => {
        if (result) resolve(result.secure_url);
        else reject(error);
      }
    );
    streamifier.createReadStream(fileBuffer).pipe(stream);
  });

// @desc    Get products (search, filter, sort, paginate)
// @route   GET /api/products
// @access  Public
export const getProducts = asyncHandler(async (req, res) => {
  const pageSize = Number(req.query.limit) || 12;
  const page = Number(req.query.page) || 1;

  const filter = { isActive: true };

  if (req.query.keyword) {
    filter.$text = { $search: req.query.keyword };
  }
  if (req.query.category) {
    filter.category = req.query.category;
  }
  if (req.query.minPrice || req.query.maxPrice) {
    filter.price = {};
    if (req.query.minPrice) filter.price.$gte = Number(req.query.minPrice);
    if (req.query.maxPrice) filter.price.$lte = Number(req.query.maxPrice);
  }
  if (req.query.brand) {
    filter.brand = req.query.brand;
  }

  let sort = { createdAt: -1 };
  if (req.query.sort === "price_asc") sort = { price: 1 };
  if (req.query.sort === "price_desc") sort = { price: -1 };
  if (req.query.sort === "rating") sort = { rating: -1 };

  const count = await Product.countDocuments(filter);
  const products = await Product.find(filter)
    .populate("category", "name slug")
    .sort(sort)
    .limit(pageSize)
    .skip(pageSize * (page - 1));

  res.json({
    products,
    page,
    pages: Math.ceil(count / pageSize),
    total: count,
  });
});

// @desc    Get single product by id or slug
// @route   GET /api/products/:id
// @access  Public
export const getProductById = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const query = id.match(/^[0-9a-fA-F]{24}$/) ? { _id: id } : { slug: id };

  const product = await Product.findOne(query).populate("category", "name slug");
  if (!product) {
    res.status(404);
    throw new Error("Product not found");
  }
  res.json(product);
});

// @desc    Create a product (with image upload)
// @route   POST /api/products
// @access  Private/Admin
export const createProduct = asyncHandler(async (req, res) => {
  const { name, description, brand, category, price, discountPrice, stock, sku, attributes } =
    req.body;

  let images = [];
  if (req.files && req.files.length > 0) {
    images = await Promise.all(req.files.map((f) => uploadToCloudinary(f.buffer)));
  }

  const product = await Product.create({
    name,
    description,
    brand,
    category,
    price,
    discountPrice,
    stock,
    sku,
    attributes: attributes ? JSON.parse(attributes) : [],
    images,
    createdBy: req.user._id,
  });

  res.status(201).json(product);
});

// @desc    Update a product
// @route   PUT /api/products/:id
// @access  Private/Seller (own products) or Admin
export const updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error("Product not found");
  }

  const isOwner = product.createdBy && product.createdBy.toString() === req.user._id.toString();
  if (!isOwner && req.user.role !== "admin") {
    res.status(403);
    throw new Error("Not authorized to edit this product");
  }

  // Sellers can't feature their own products or reassign ownership; admin-only fields
  const fields =
    req.user.role === "admin"
      ? ["name", "description", "brand", "category", "price", "discountPrice", "stock", "sku", "isFeatured", "isActive"]
      : ["name", "description", "brand", "category", "price", "discountPrice", "stock", "sku"];
  fields.forEach((f) => {
    if (req.body[f] !== undefined) product[f] = req.body[f];
  });
  if (req.body.attributes) product.attributes = JSON.parse(req.body.attributes);

  if (req.files && req.files.length > 0) {
    const newImages = await Promise.all(req.files.map((f) => uploadToCloudinary(f.buffer)));
    product.images = [...product.images, ...newImages];
  }

  const updated = await product.save();
  res.json(updated);
});

// @desc    Delete a product
// @route   DELETE /api/products/:id
// @access  Private/Seller (own products) or Admin
export const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error("Product not found");
  }

  const isOwner = product.createdBy && product.createdBy.toString() === req.user._id.toString();
  if (!isOwner && req.user.role !== "admin") {
    res.status(403);
    throw new Error("Not authorized to delete this product");
  }

  await product.deleteOne();
  res.json({ message: "Product removed" });
});

// @desc    Get products created by the logged-in seller
// @route   GET /api/products/mine/list
// @access  Private/Seller or Admin
export const getMyProducts = asyncHandler(async (req, res) => {
  const products = await Product.find({ createdBy: req.user._id })
    .populate("category", "name slug")
    .sort({ createdAt: -1 });
  res.json(products);
});

// @desc    Get featured products
// @route   GET /api/products/featured/list
// @access  Public
export const getFeaturedProducts = asyncHandler(async (req, res) => {
  const products = await Product.find({ isFeatured: true, isActive: true }).limit(8);
  res.json(products);
});
