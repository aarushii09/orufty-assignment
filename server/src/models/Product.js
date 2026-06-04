const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    productName: {
      type: String,
      required: true,
      trim: true,
    },

    productType: {
      type: String,
      enum: [
        "Foods",
        "Electronics",
        "Clothes",
        "Beauty Products",
        "Others",
      ],
      required: true,
    },

    quantityStock: {
      type: Number,
      required: true,
    },

    mrp: {
      type: Number,
      required: true,
    },

    sellingPrice: {
      type: Number,
      required: true,
    },

    brandName: {
      type: String,
      required: true,
      trim: true,
    },

    images: [String],

    exchangeEligible: {
      type: Boolean,
      default: false,
    },

    status: {
      type: String,
      enum: ["published", "unpublished"],
      default: "unpublished",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Product", productSchema);