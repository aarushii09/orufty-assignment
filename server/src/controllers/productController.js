const Product = require("../models/Product");

// In-memory fallback for development when DB is unavailable
let mockProducts = [];
let mockId = 1;

const ALLOWED_TYPES = [
  "Foods",
  "Electronics",
  "Clothes",
  "Beauty Products",
  "Others",
];

const validateProductInput = (values) => {
  const errors = {};

  const productName = (values.productName || "").toString().trim();
  if (!productName) errors.productName = "Product name is required";

  const productType = (values.productType || "").toString().trim();
  if (!productType) errors.productType = "Product type is required";
  else if (!ALLOWED_TYPES.includes(productType)) errors.productType = "Invalid product type";

  const quantityStock = Number(values.quantityStock);
  if (Number.isNaN(quantityStock)) errors.quantityStock = "Quantity must be a number";
  else if (quantityStock < 0) errors.quantityStock = "Quantity cannot be negative";

  const mrp = Number(values.mrp);
  if (Number.isNaN(mrp)) errors.mrp = "MRP must be a number";
  else if (mrp < 0) errors.mrp = "MRP cannot be negative";

  const sellingPrice = Number(values.sellingPrice);
  if (Number.isNaN(sellingPrice)) errors.sellingPrice = "Selling price must be a number";
  else if (sellingPrice < 0) errors.sellingPrice = "Selling price cannot be negative";

  const brandName = (values.brandName || "").toString().trim();
  if (!brandName) errors.brandName = "Brand name is required";

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    parsed: { productName, productType, quantityStock, mrp, sellingPrice, brandName },
  };
};

const createProduct = async (req, res) => {
  try {
    const imagePaths = req.files ? req.files.map((f) => `/uploads/${f.filename}`) : [];

    const { valid, errors, parsed } = validateProductInput(req.body);
    if (!valid) return res.status(400).json({ success: false, errors });

    if (!global.__DB_CONNECTED) {
      const product = {
        id: mockId++,
        productName: parsed.productName,
        productType: parsed.productType,
        quantityStock: parsed.quantityStock,
        mrp: parsed.mrp,
        sellingPrice: parsed.sellingPrice,
        brandName: parsed.brandName,
        exchangeEligible: req.body.exchangeEligible === "true",
        images: imagePaths,
        status: "unpublished",
        createdAt: new Date(),
      };

      mockProducts.unshift(product);
      return res.status(201).json({ success: true, product });
    }

    const product = await Product.create({
      productName: parsed.productName,
      productType: parsed.productType,
      quantityStock: parsed.quantityStock,
      mrp: parsed.mrp,
      sellingPrice: parsed.sellingPrice,
      brandName: parsed.brandName,
      exchangeEligible: req.body.exchangeEligible === "true",
      images: imagePaths,
    });

    return res.status(201).json({ success: true, product });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: "Failed to create product" });
  }
};

const getProducts = async (req, res) => {
  try {
    const { status } = req.query;

    if (!global.__DB_CONNECTED) {
      let products = mockProducts.slice();
      if (status) products = products.filter((p) => p.status === status);
      return res.json({ success: true, count: products.length, products });
    }

    const filter = {};
    if (status) filter.status = status;

    const products = await Product.find(filter).sort({ createdAt: -1 });
    return res.json({ success: true, count: products.length, products });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false });
  }
};

const updateProduct = async (req, res) => {
  try {
    if (!global.__DB_CONNECTED) {
      const idx = mockProducts.findIndex((p) => String(p.id) === String(req.params.id));
      if (idx === -1) return res.status(404).json({ success: false, message: "Product not found" });

      const existing = mockProducts[idx];
      const merged = {
        productName: req.body.productName ?? existing.productName,
        productType: req.body.productType ?? existing.productType,
        quantityStock: req.body.quantityStock ?? existing.quantityStock,
        mrp: req.body.mrp ?? existing.mrp,
        sellingPrice: req.body.sellingPrice ?? existing.sellingPrice,
        brandName: req.body.brandName ?? existing.brandName,
      };

      const { valid, errors, parsed } = validateProductInput(merged);
      if (!valid) return res.status(400).json({ success: false, errors });

      const imagePaths = req.files?.length ? req.files.map((f) => `/uploads/${f.filename}`) : existing.images;

      mockProducts[idx] = {
        ...existing,
        productName: parsed.productName,
        productType: parsed.productType,
        quantityStock: parsed.quantityStock,
        mrp: parsed.mrp,
        sellingPrice: parsed.sellingPrice,
        brandName: parsed.brandName,
        exchangeEligible: req.body.exchangeEligible === "true",
        images: imagePaths,
      };

      return res.json({ success: true, product: mockProducts[idx] });
    }

    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ success: false, message: "Product not found" });

    const merged = {
      productName: req.body.productName ?? product.productName,
      productType: req.body.productType ?? product.productType,
      quantityStock: req.body.quantityStock ?? product.quantityStock,
      mrp: req.body.mrp ?? product.mrp,
      sellingPrice: req.body.sellingPrice ?? product.sellingPrice,
      brandName: req.body.brandName ?? product.brandName,
    };

    const { valid, errors, parsed } = validateProductInput(merged);
    if (!valid) return res.status(400).json({ success: false, errors });

    const imagePaths = req.files?.length ? req.files.map((f) => `/uploads/${f.filename}`) : product.images;

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      {
        productName: parsed.productName,
        productType: parsed.productType,
        quantityStock: parsed.quantityStock,
        mrp: parsed.mrp,
        sellingPrice: parsed.sellingPrice,
        brandName: parsed.brandName,
        exchangeEligible: req.body.exchangeEligible === "true",
        images: imagePaths,
      },
      { new: true }
    );

    return res.json({ success: true, product: updatedProduct });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false });
  }
};

const deleteProduct = async (req, res) => {
  try {
    if (!global.__DB_CONNECTED) {
      const idx = mockProducts.findIndex((p) => String(p.id) === String(req.params.id));
      if (idx === -1) return res.status(404).json({ success: false, message: "Product not found" });
      mockProducts.splice(idx, 1);
      return res.json({ success: true, message: "Product deleted" });
    }

    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ success: false, message: "Product not found" });

    await Product.findByIdAndDelete(req.params.id);
    return res.json({ success: true, message: "Product deleted" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false });
  }
};

const publishProduct = async (req, res) => {
  try {
    if (!global.__DB_CONNECTED) {
      const idx = mockProducts.findIndex((p) => String(p.id) === String(req.params.id));
      if (idx === -1) return res.status(404).json({ success: false });
      mockProducts[idx].status = "published";
      return res.json({ success: true, product: mockProducts[idx] });
    }

    const product = await Product.findByIdAndUpdate(req.params.id, { status: "published" }, { new: true });
    return res.json({ success: true, product });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false });
  }
};

const unpublishProduct = async (req, res) => {
  try {
    if (!global.__DB_CONNECTED) {
      const idx = mockProducts.findIndex((p) => String(p.id) === String(req.params.id));
      if (idx === -1) return res.status(404).json({ success: false });
      mockProducts[idx].status = "unpublished";
      return res.json({ success: true, product: mockProducts[idx] });
    }

    const product = await Product.findByIdAndUpdate(req.params.id, { status: "unpublished" }, { new: true });
    return res.json({ success: true, product });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false });
  }
};

const searchProducts = async (req, res) => {
  try {
    const { q } = req.query;
    if (!global.__DB_CONNECTED) {
      const products = mockProducts.filter((p) => p.productName.toLowerCase().includes((q || "").toLowerCase()));
      return res.json({ success: true, products });
    }

    const products = await Product.find({ productName: { $regex: q, $options: "i" } });
    return res.json({ success: true, products });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false });
  }
};

module.exports = {
  createProduct,
  getProducts,
  updateProduct,
  deleteProduct,
  publishProduct,
  unpublishProduct,
  searchProducts,
};
