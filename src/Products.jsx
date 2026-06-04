import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import API from "./api/api";

import {
  FaSearch,
  FaHome,
  FaBox,
  FaChevronDown,
  FaThLarge,
  FaPlus
} from "react-icons/fa";

import "./Products.css";


const Products = () => {

  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  const getProducts = async () => {

  try{

    const res =
    await API.get("/products");

    setProducts(res.data.products || []);

  }

  catch(error){

    console.log(error);

  }

};

  useEffect(() => {
    getProducts();
  }, []);

  const togglePublish = async (rawId, currentStatus) => {
    try {
      const TOKEN_KEY = import.meta.env.VITE_TOKEN_KEY || "token";
      const token = localStorage.getItem(TOKEN_KEY);
      const headers = token ? { Authorization: `Bearer ${token}` } : {};

      const action = currentStatus === "published" ? "unpublish" : "publish";

      await API.patch(`/products/${rawId}/${action}`, null, { headers });

      // Refresh list
      await getProducts();
    } catch (err) {
      console.error(err);
      alert(err?.response?.data?.message || "Failed to update product");
    }
  };

  return (

    <div className="products-page">

      {/* SIDEBAR */}

      <div className="sidebar">

        {/* LOGO */}

        <div className="logo" onClick={() => navigate('/dashboard') } style={{ cursor: 'pointer' }}>
          Productr <span>⚙</span>
        </div>

        {/* SEARCH */}

        <div className="search-box">

          <FaSearch className="search-icon" />

          <input
            type="text"
            placeholder="Search"
          />

        </div>

        {/* MENU */}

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

      {/* MAIN CONTENT */}

      <div className="main-content">

        {/* TOPBAR */}

        <div className="topbar">

          <div className="top-gradient"></div>

          <div className="page-title">

            <FaBox className="title-icon" />

            <span>Products</span>

          </div>

          <div className="profile">

            <img
              src="https://i.pravatar.cc/40"
              alt="profile"
            />

            <FaChevronDown className="down-icon" />

          </div>

        </div>

        {/* EMPTY SECTION */}

          {products.length === 0 ? (

            <div className="empty-state">

              <div className="icon-wrapper">

                <FaThLarge />

                <FaPlus className="plus-icon" />

              </div>

              <h2>
                Feels a little empty over here...
              </h2>

              <p>
                You can create products without connecting store
              </p>

              <span>
                you can add products to store anytime
              </span>

              <button className="add-btn" onClick={() => navigate('/add-product')}>
                Add your Products
              </button>

            </div>

          ) : (

            <div className="product-grid">
              {products.map((p) => {
                const id = p._id || p.id;
                const published = p.status ? p.status === 'published' : p.published;
                return (
                  <div className="product-card" key={id}>
                    <div className="image-box">
                      <img src={(p.images && p.images[0]) || p.image || 'https://via.placeholder.com/150'} alt="" />
                    </div>

                    <h3>{p.productName || p.name}</h3>

                    <div className="details">
                      <p>Brand Name - <span>{p.brandName || p.brand}</span></p>
                      <p>Quantity Stock - <span>{p.quantityStock || p.stock}</span></p>
                      <p>MRP - <span>{p.mrp}</span></p>
                    </div>

                    <div className="card-buttons">
                      <button className={published ? 'green-btn' : 'blue-btn'} onClick={() => togglePublish(id, p.status || (p.published ? 'published' : 'unpublished'))}>
                        {published ? 'Unpublish' : 'Publish'}
                      </button>

                      <button className="edit-btn" onClick={() => navigate('/edit-product')}>
                        Edit
                      </button>
                    </div>

                  </div>
                );
              })}
            </div>

          )}

      </div>

    </div>

  );
};

export default Products;