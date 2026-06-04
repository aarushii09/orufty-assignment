const express = require("express");

const {
  createProduct,
  getProducts,
  updateProduct,
  deleteProduct,
  publishProduct,
  unpublishProduct,
  searchProducts,
} = require("../controllers/productController");

const auth = require("../middleware/auth");
const upload = require("../middleware/upload");

const router = express.Router();

router.get("/", getProducts);

router.get("/search", searchProducts);

router.post(
  "/",
  auth,
  upload.array("images", 5),
  createProduct
);

router.put(
  "/:id",
  auth,
  upload.array("images", 5),
  updateProduct
);

router.delete(
  "/:id",
  auth,
  deleteProduct
);

router.patch(
  "/:id/publish",
  auth,
  publishProduct
);

router.patch(
  "/:id/unpublish",
  auth,
  unpublishProduct
);

module.exports = router;