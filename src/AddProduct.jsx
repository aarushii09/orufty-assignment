import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaUpload, FaArrowLeft } from "react-icons/fa";

import "./AddProduct.css";

import API from "./api/api";

const AddProduct = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [form, setForm] = useState({
    productName: "",
    productType: "",
    price: "",
    quantityStock: "",
    description: "",
    brandName: "",
  });

  const [files, setFiles] = useState([]);
  const TOKEN_KEY = import.meta.env.VITE_TOKEN_KEY || "token";
  const token = localStorage.getItem(TOKEN_KEY);

  const handleBack = () => navigate("/products");

  const handleChooseFile = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e) => {
    setFiles(Array.from(e.target.files || []));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  };

  const handleSave = async () => {
    try {
      // Basic client-side validation
      const errors = [];
      if (!form.productName.trim()) errors.push("Product name is required");
      if (!form.productType) errors.push("Product type is required");
      if (!form.brandName.trim()) errors.push("Brand name is required");
      if (form.quantityStock === "" || Number.isNaN(Number(form.quantityStock))) errors.push("Quantity must be a number");
      if (form.price === "" || Number.isNaN(Number(form.price))) errors.push("Price must be a number");

      if (errors.length) {
        alert(errors.join("\n"));
        return;
      }
      const fd = new FormData();
      fd.append("productName", form.productName);
      fd.append("productType", form.productType);
      fd.append("mrp", form.price);
      fd.append("quantityStock", form.quantityStock);
      fd.append("sellingPrice", form.price);
      fd.append("brandName", form.brandName);
      fd.append("exchangeEligible", "false");
      fd.append("description", form.description);

      files.forEach((f) => fd.append("images", f));

      const headers = token
        ? { Authorization: `Bearer ${token}` }
        : {};

      await API.post("/products", fd, { headers });

      alert("Product saved");
      navigate("/products");
    } catch (err) {
      console.error(err);
      const serverErrors = err?.response?.data?.errors;
      if (serverErrors) {
        const msgs = Object.values(serverErrors).join("\n");
        alert(msgs);
      } else {
        alert(err?.response?.data?.message || "Failed to save product");
      }
    }
  };

  const handleCancel = () => navigate("/products");

  return (
    <div className="add-product-page">

      {/* HEADER */}

      <div className="page-header">

        <div>

          <h1>Add New Product</h1>

          <p>
            Create and publish a new product
          </p>

        </div>

        <button className="back-btn" onClick={handleBack}>

          <FaArrowLeft />

          Back

        </button>

      </div>

      {/* FORM SECTION */}

      <div className="form-container">

        {/* LEFT */}

        <div className="left-form">

          <div className="input-group">

            <label>Product Name</label>

            <input
              type="text"
              name="productName"
              placeholder="Enter product name"
              value={form.productName}
              onChange={handleChange}
            />

          </div>

          <div className="input-group">

            <label>Category</label>

            <select name="productType" value={form.productType} onChange={handleChange}>

              <option value="">Select category</option>

              <option value="Electronics">Electronics</option>

              <option value="Foods">Foods</option>

              <option value="Clothes">Clothes</option>

              <option value="Beauty Products">Beauty Products</option>

              <option value="Others">Others</option>

            </select>

          </div>

          <div className="input-group">

            <label>Price</label>

            <input
              type="number"
              name="price"
              placeholder="Enter product price"
              value={form.price}
              onChange={handleChange}
            />

          </div>

          <div className="input-group">

            <label>Stock Quantity</label>

            <input
              type="number"
              name="quantityStock"
              placeholder="Enter stock quantity"
              value={form.quantityStock}
              onChange={handleChange}
            />

          </div>

          <div className="input-group">

            <label>Brand Name</label>

            <input
              type="text"
              name="brandName"
              placeholder="Enter brand name"
              value={form.brandName}
              onChange={handleChange}
            />

          </div>

        </div>

        {/* RIGHT */}

        <div className="right-form">

          <div className="input-group">

            <label>Product Description</label>

            <textarea
              name="description"
              rows="8"
              placeholder="Write product description..."
              value={form.description}
              onChange={handleChange}
            ></textarea>

          </div>

          <div className="upload-box">

            <FaUpload className="upload-icon" />

            <h3>Upload Product Image</h3>

            <p>
              Drag & Drop image here
            </p>

            <input
              type="file"
              multiple
              ref={fileInputRef}
              onChange={handleFileChange}
              style={{ display: "none" }}
            />

            <button type="button" onClick={handleChooseFile}>
              Choose File
            </button>

          </div>

        </div>

      </div>

      {/* ACTION BUTTONS */}

      <div className="action-buttons">

        <button className="cancel-btn" onClick={handleCancel}>
          Cancel
        </button>

        <button className="save-btn" onClick={handleSave}>
          Save Product
        </button>

      </div>

    </div>
  );
};

export default AddProduct;