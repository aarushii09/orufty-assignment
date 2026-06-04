import React from "react";
import { Link } from "react-router-dom";
import "./Signup.css";

const Signup = () => {
  return (
    <div className="signup-page">

      <div className="signup-container">

        {/* LEFT SECTION */}

        <div className="signup-left">

          <div className="logo">
            Productr <span>⚙</span>
          </div>

          <div className="image-card">

            <img
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1200&auto=format&fit=crop"
              alt="signup"
            />

            <div className="overlay"></div>

            <div className="image-text">
              Create your <br />
              future products
            </div>

          </div>

        </div>

        {/* RIGHT SECTION */}

        <div className="signup-right">

          <div className="signup-box-main">

            <h1>Create your Productr Account</h1>

            <form>

              <div className="input-group">
                <label>Full Name</label>

                <input
                  type="text"
                  placeholder="Enter your full name"
                />
              </div>

              <div className="input-group">
                <label>Email Address</label>

                <input
                  type="email"
                  placeholder="Enter your email"
                />
              </div>

              <div className="input-group">
                <label>Password</label>

                <input
                  type="password"
                  placeholder="Create password"
                />
              </div>

              <div className="input-group">
                <label>Confirm Password</label>

                <input
                  type="password"
                  placeholder="Confirm password"
                />
              </div>

              <button type="submit" className="signup-btn">
                Create Account
              </button>

            </form>

          </div>

          <div className="login-box-link">

            <p>Already have a Productr Account</p>

            <Link to="/">
              Login Here
            </Link>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Signup;