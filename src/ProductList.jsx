import React, { useState } from "react";

import {
  FaSearch,
  FaHome,
  FaBox,
  FaChevronDown,
  FaTrashAlt,
  FaExternalLinkAlt,
  FaCheckCircle,
} from "react-icons/fa";

import "./ProductList.css";
import { useNavigate } from "react-router-dom";
import API from "./api/api";

const ProductList = () => {

  /* PRODUCTS */

  const initialProducts = [

    {
      id: 1,
      image:
        "https://m.media-amazon.com/images/I/71iW7ZJYLOL.jpg",
      name: "CakeZone Walnut Brownie",
      type: "Food",
      stock: "200",
      mrp: "₹ 2000",
      selling: "₹ 2000",
      brand: "CakeZone",
      images: "2",
      exchange: "YES",
      published: true,
    },

    {
      id: 2,
      image:
        "https://m.media-amazon.com/images/I/71zF2jK2BXL.jpg",
      name: "CakeZone Choco Fudge Brownie",
      type: "Food",
      stock: "200",
      mrp: "₹ 23",
      selling: "₹ 80",
      brand: "CakeZone",
      images: "5",
      exchange: "YES",
      published: false,
    },

    {
      id: 3,
      image:
        "https://m.media-amazon.com/images/I/81z74YqD5FL.jpg",
      name: "Theobroma Christmas Cake",
      type: "Food",
      stock: "200",
      mrp: "₹ 23",
      selling: "₹ 80",
      brand: "CakeZone",
      images: "5",
      exchange: "YES",
      published: true,
    },

  ];

  const [products, setProducts] =
    useState(initialProducts);
  const navigate = useNavigate();

  const [activeTab, setActiveTab] =
    useState("published");

  const [showEditModal, setShowEditModal] =
    useState(false);

  const [showDeleteModal, setShowDeleteModal] =
    useState(false);

  const [toastMessage, setToastMessage] =
    useState("");

  const [selectedProduct, setSelectedProduct] =
    useState(null);

  /* FILTER */

  const filteredProducts = products.filter(
    (item) =>
      activeTab === "published"
        ? item.published
        : !item.published
  );

  /* TOAST */

  const showToast = (message) => {

    setToastMessage(message);

    setTimeout(() => {
      setToastMessage("");
    }, 3000);
  };

  /* PUBLISH */

  const togglePublish = async (id) => {
    try {
      const TOKEN_KEY = import.meta.env.VITE_TOKEN_KEY || "token";
      const token = localStorage.getItem(TOKEN_KEY);

      const target = products.find((p) => p.id === id);
      if (!target) return;

      const action = target.published ? "unpublish" : "publish";

      const headers = token ? { Authorization: `Bearer ${token}` } : {};

      await API.patch(`/products/${id}/${action}`, null, { headers });

      const updated = products.map((item) => {
        if (item.id === id) return { ...item, published: !item.published };
        return item;
      });

      setProducts(updated);
      showToast("Product Updated Successfully");
    } catch (err) {
      console.error(err);
      alert(err?.response?.data?.message || "Failed to update product");
    }
  };

  /* DELETE */

  const handleDelete = () => {

    const updated = products.filter(
      (item) => item.id !== selectedProduct.id
    );

    setProducts(updated);

    setShowDeleteModal(false);

    showToast("Product Deleted Successfully");
  };

  return (

    <div className="product-page">

      {/* SIDEBAR */}

      <div className="sidebar">

        <div className="logo" onClick={() => navigate('/dashboard')} style={{ cursor: 'pointer' }}>
          Productr <span>⚙</span>
        </div>

        <div className="search-box">

          <FaSearch className="search-icon" />

          <input
            type="text"
            placeholder="Search"
          />

        </div>

        <div className="menu">

          <div className="menu-item" onClick={() => navigate('/dashboard')} style={{ cursor: 'pointer' }}>
            <FaHome />
            <span>Home</span>
          </div>

          <div className="menu-item active">
            <FaBox />
            <span>Products</span>
          </div>

        </div>

      </div>

      {/* MAIN */}

      <div className="main-content">

        {/* TOPBAR */}

        <div className="topbar">

          <div className="top-gradient"></div>

          <div className="page-title">

            <FaBox className="title-icon" />

            <span>Products</span>

          </div>

          <div className="top-search">

            <FaSearch className="top-search-icon" />

            <input
              type="text"
              placeholder="Search Services, Products"
            />

          </div>

          <div className="profile">

            <img
              src="https://i.pravatar.cc/40"
              alt=""
            />

            <FaChevronDown className="down-icon" />

          </div>

        </div>

        {/* HEADER */}

        <div className="products-header">

          <div className="tabs">

            <button
              className={
                activeTab === "published"
                  ? "tab active-tab"
                  : "tab"
              }
              onClick={() =>
                setActiveTab("published")
              }
            >
              Published
            </button>

            <button
              className={
                activeTab === "unpublished"
                  ? "tab active-tab"
                  : "tab"
              }
              onClick={() =>
                setActiveTab("unpublished")
              }
            >
              Unpublished
            </button>

          </div>

          <button className="add-product-btn" onClick={() => navigate('/add-product')}>
            + Add Products
          </button>

        </div>

        {/* GRID */}

        <div className="product-grid">

          {filteredProducts.map((item) => (

            <div
              className="product-card"
              key={item.id}
            >

              {/* IMAGE */}

              <div className="image-box">

                <img
                  src={item.image}
                  alt=""
                />

              </div>

              {/* TITLE */}

              <h3>{item.name}</h3>

              {/* DETAILS */}

              <div className="details">

                <p>
                  Product type -
                  <span>{item.type}</span>
                </p>

                <p>
                  Quantity Stock -
                  <span>{item.stock}</span>
                </p>

                <p>
                  MRP-
                  <span>{item.mrp}</span>
                </p>

                <p>
                  Selling Price -
                  <span>{item.selling}</span>
                </p>

                <p>
                  Brand Name -
                  <span>{item.brand}</span>
                </p>

                <p>
                  Total Number of images -
                  <span>{item.images}</span>
                </p>

                <p>
                  Exchange Eligibility -
                  <span>{item.exchange}</span>
                </p>

              </div>

              {/* BUTTONS */}

              <div className="card-buttons">

                <button
                  className={
                    item.published
                      ? "green-btn"
                      : "blue-btn"
                  }
                  onClick={() =>
                    togglePublish(item.id)
                  }
                >
                  {item.published
                    ? "Unpublish"
                    : "Publish"}
                </button>

                <button
                  className="edit-btn"
                  onClick={() => navigate('/edit-product')}
                >
                  Edit

                  <FaExternalLinkAlt />

                </button>

                <button
                  className="delete-btn"
                  onClick={() => {

                    setSelectedProduct(item);

                    setShowDeleteModal(true);

                  }}
                >
                  <FaTrashAlt />
                </button>

              </div>

            </div>

          ))}

        </div>

      </div>

      {/* EDIT MODAL */}

      {showEditModal && (

        <div className="modal-overlay">

          <div className="edit-modal">

            <div className="modal-header">

              <h3>Edit Product</h3>

              <button
                onClick={() =>
                  setShowEditModal(false)
                }
              >
                ×
              </button>

            </div>

            <div className="modal-form">

              <div className="form-group">

                <label>Product Name</label>

                <input
                  type="text"
                  defaultValue={
                    selectedProduct?.name
                  }
                />

              </div>

              <div className="form-group">

                <label>Product Type</label>

                <select>

                  <option>Foods</option>

                </select>

              </div>

              <div className="form-group">

                <label>Quantity Stock</label>

                <input
                  type="text"
                  defaultValue="200"
                />

              </div>

              <div className="form-group">

                <label>MRP</label>

                <input
                  type="text"
                  defaultValue="2000"
                />

              </div>

              <div className="form-group">

                <label>Selling Price</label>

                <input
                  type="text"
                  defaultValue="1500"
                />

              </div>

              <div className="form-group">

                <label>Brand Name</label>

                <input
                  type="text"
                  defaultValue="CakeZone"
                />

              </div>

              {/* UPLOAD */}

              <div className="upload-box">

                <div className="upload-top">

                  <label>
                    Upload Product Images
                  </label>

                  <span>
                    Add More Photos
                  </span>

                </div>

                <div className="image-preview">

                  <div className="preview-image">

                    <img
                      src={selectedProduct?.image}
                      alt=""
                    />

                    <button>×</button>

                  </div>

                </div>

              </div>

              <div className="form-group">

                <label>
                  Exchange or return eligibility
                </label>

                <select>

                  <option>Yes</option>

                </select>

              </div>

              <div className="modal-footer">

                <button
                  className="update-btn"
                  onClick={() => {

                    setShowEditModal(false);

                    showToast(
                      "Product Updated Successfully"
                    );

                  }}
                >
                  Update
                </button>

              </div>

            </div>

          </div>

        </div>

      )}

      {/* DELETE MODAL */}

      {showDeleteModal && (

        <div className="modal-overlay">

          <div className="delete-modal">

            <h3>Delete Product</h3>

            <p>
              Are you sure you want to delete
              this product ?
            </p>

            <div className="delete-actions">

              <button
                className="cancel-btn"
                onClick={() =>
                  setShowDeleteModal(false)
                }
              >
                Cancel
              </button>

              <button
                className="confirm-btn"
                onClick={handleDelete}
              >
                Delete
              </button>

            </div>

          </div>

        </div>

      )}

      {/* TOAST */}

      {toastMessage && (

        <div className="toast">

          <FaCheckCircle />

          <span>{toastMessage}</span>

        </div>

      )}

    </div>

  );
};

export default ProductList;