import React from "react";
import { Link } from "react-router-dom";
import "./ForgetPassword.css";

const ForgetPassword = () => {
  return (
    <div className="forgot-page">

      <div className="forgot-container">

        {/* LEFT SECTION */}

        <div className="forgot-left">

          <h1 className="logo">
            Productr <span>⚙</span>
          </h1>

          <div className="image-card">

            <img
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop"
              alt="forgot"
            />

            <div className="overlay"></div>

            <div className="image-text">
              Recover your <br />
              Productr account
            </div>

          </div>

        </div>

        {/* RIGHT SECTION */}

        <div className="forgot-right">

          <div className="form-box">

            <h2>Forgot Password</h2>

            <p className="subtitle">
              Enter your email address to reset your password
            </p>

            <input
              type="email"
              placeholder="Enter your email"
            />

            <button>
              Send Reset Link
            </button>

            <div className="back-login">
              <Link to="/">
                Back to Login
              </Link>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default ForgetPassword;