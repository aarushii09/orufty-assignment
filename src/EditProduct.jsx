import React from "react";
import { useNavigate } from "react-router-dom";
import { FaUpload, FaArrowLeft } from "react-icons/fa";

import "./EditProduct.css";

const EditProduct = () => {
  const navigate = useNavigate();

  const handleBack = () => navigate("/products");

  const handleUpdate = () => {
    alert("Update not implemented in demo");
  };

  const handleDelete = () => {
    if (confirm("Delete this product?")) {
      alert("Deleted (demo)");
      navigate("/products");
    }
  };

  return (
    <div className="edit-product-page">

      {/* HEADER */}

      <div className="page-header">

        <div>

          <h1>Edit Product</h1>

          <p>
            Update your existing product details
          </p>

        </div>

        <button className="back-btn" onClick={handleBack}>

          <FaArrowLeft />

          Back

        </button>

      </div>

      {/* FORM */}

      <div className="form-container">

        {/* LEFT SIDE */}

        <div className="left-form">

          <div className="input-group">

            <label>Product Name</label>

            <input
              type="text"
              defaultValue="MacBook Pro"
            />

          </div>

          <div className="input-group">

            <label>Category</label>

            <select defaultValue="Laptop">

              <option>Laptop</option>

              <option>Electronics</option>

              <option>Accessories</option>

              <option>Fashion</option>

            </select>

          </div>

          <div className="input-group">

            <label>Price</label>

            <input
              type="number"
              defaultValue="2500"
            />

          </div>

          <div className="input-group">

            <label>Stock Quantity</label>

            <input
              type="number"
              defaultValue="25"
            />

          </div>

        </div>

        {/* RIGHT SIDE */}

        <div className="right-form">

          <div className="input-group">

            <label>Description</label>

            <textarea rows="8">

High-performance laptop with M3 chip and Retina display.

            </textarea>

          </div>

          <div className="image-preview">

            <img
              src="https://images.unsplash.com/photo-1517336714739-489689fd1ca8?q=80&w=1200&auto=format&fit=crop"
              alt="product"
            />

          </div>

          <div className="upload-box">

            <FaUpload className="upload-icon" />

            <h3>Change Product Image</h3>

            <p>
              Upload new product image
            </p>

            <button type="button" onClick={() => alert('Select image (demo)')}>
              Upload Image
            </button>

          </div>

        </div>

      </div>

      {/* ACTION BUTTONS */}

      <div className="action-buttons">

        <button className="delete-btn" onClick={handleDelete}>
          Delete Product
        </button>

        <button className="update-btn" onClick={handleUpdate}>
          Update Product
        </button>

      </div>

    </div>
  );
};

export default EditProduct;