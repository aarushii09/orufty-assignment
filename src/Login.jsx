import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Login.css";
import API from "./api/api";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email) {
      alert("Please enter email");
      return;
    }

    try {
      setLoading(true);

      const response = await API.post(
        "/auth/send-otp",
        {
          email,
        }
      );

      if (response.data.success) {
        alert("OTP Sent Successfully");

        navigate("/otp-verification", {
          state: { email },
        });
      }
    } catch (error) {
      console.log(error);

      alert(
        error?.response?.data?.message ||
          "Login Failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="main-container">

        {/* LEFT SECTION */}

        <div className="left-section">

          <div className="logo">
            Productr <span>⚙</span>
          </div>

          <div className="runner-card">

            <img
              src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1000&auto=format&fit=crop"
              alt="runner"
            />

            <div className="overlay"></div>

            <div className="card-text">
              Uplist your <br />
              product to market
            </div>

          </div>
        </div>

        {/* RIGHT SECTION */}

        <div className="right-section">

          <form
            className="login-box"
            onSubmit={handleLogin}
          >

            <h2>
              Login to your Productr Account
            </h2>

            <div className="form-group">

              <label>
                Email or Phone number
              </label>

              <input
                type="text"
                placeholder="Enter email or phone number"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
              />

            </div>

            <button
              type="submit"
              className="login-btn"
              disabled={loading}
            >
              {loading
                ? "Please wait..."
                : "Login"}
            </button>

          </form>

          <div className="signup-box">

            <p>
              Don't have a Productr Account
            </p>

            <Link to="/signup">
              SignUp Here
            </Link>

          </div>

        </div>
      </div>
    </div>
  );
};

export default Login;