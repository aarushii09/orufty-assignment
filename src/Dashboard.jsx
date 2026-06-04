import React, { useState } from "react";
import {
  FaHome,
  FaBox,
  FaSearch,
  FaChevronDown,
  FaThLarge,
  FaPlus
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

const Dashboard = () => {

  const navigate = useNavigate();

  const [activeTab, setActiveTab] =
    useState("published");

  return (

    <div className="dashboard-page">

      {/* SIDEBAR */}

      <div className="sidebar">

        {/* LOGO */}

        <div className="logo">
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

          <div
            className="menu-item active" onClick={() =>
              navigate("/dashboard")
            }
          >

            <FaHome />

            <span>Home</span>

          </div>

          <div
            className="menu-item"onClick={() =>
              navigate("/products")
            }
          >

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

          <div className="profile">

            <img
              src="https://i.pravatar.cc/40"
              alt=""
            />

            <FaChevronDown className="down-icon" />

          </div>

        </div>

        {/* TABS */}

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

        {/* EMPTY STATE */}

        <div className="empty-state">

          <div className="icon-wrapper">

            <FaThLarge />

            <FaPlus className="plus-icon" />

          </div>

          {activeTab === "published" ? (

            <>
              <h2>
                No Published Products
              </h2>

              <p>
                Your Published Products will appear here
              </p>

              <span>
                Create your first product to publish
              </span>
            </>

          ) : (

            <>
              <h2>
                No Unpublished Products
              </h2>

              <p>
                Your Unpublished Products will appear here
              </p>

              <span>
                Create your first product to publish
              </span>
            </>

          )}

        </div>

      </div>

    </div>

  );
};

export default Dashboard;