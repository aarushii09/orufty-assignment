import React, { useRef, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "./api/api";
import "./OtpVerification.css";
import {
  useLocation
}
  from "react-router-dom";

const OtpVerification = () => {

  const location = useLocation();
  const email = location.state?.email;
  console.log(email);
  const navigate = useNavigate();


  const [otp, setOtp] = useState(new Array(6).fill(""));

  const inputRefs = useRef([]);
  const EMAIL_KEY = import.meta.env.VITE_EMAIL_KEY || "email";
  const TOKEN_KEY = import.meta.env.VITE_TOKEN_KEY || "token";
  const [verifying, setVerifying] = useState(false);

  const handleVerifyOTP = async () => {
    const finalOtp = otp.join("");

    if (finalOtp.length < 6) {
      alert("Enter complete OTP");
      return;
    }

    const email = localStorage.getItem(EMAIL_KEY);

    if (!email) {
      alert("Email missing. Please start login again.");
      return;
    }

    try {
      // disable button by setting a loading flag
      setVerifying(true);

      const res = await API.post("/auth/verify-otp", {
        email,
        otp: finalOtp,
      });

      console.log(res.data);

      // save token if provided (key from env)
      if (res.data.token) {
        localStorage.setItem(TOKEN_KEY, res.data.token);
      }

      localStorage.removeItem(EMAIL_KEY);

      alert("OTP Verified Successfully");

      navigate("/dashboard");
    } catch (error) {
      console.log(error);
      const msg = error?.response?.data?.message || "Invalid OTP";
      alert(msg);
    } finally {
      setVerifying(false);
    }
  };

  /* HANDLE OTP */

  const handleChange = (value, index) => {

    if (isNaN(value)) return;

    const newOtp = [...otp];

    newOtp[index] = value;

    setOtp(newOtp);

    /* AUTO NEXT INPUT */

    if (value && index < 5) {
      inputRefs.current[index + 1].focus();
    }

  };

  /* VERIFY */

  const handleVerify = () => {

    const finalOtp = otp.join("");

    if (finalOtp.length < 6) {

      alert("Enter complete OTP");

      return;
    }

    alert("OTP Verified");

    navigate("/dashboard");
  };

  const [seconds, setSeconds] =
    useState(20);

  useEffect(() => {

    if (seconds > 0) {

      const timer =
        setTimeout(() => {

          setSeconds(seconds - 1);

        }, 1000);

      return () => clearTimeout(timer);

    }

  }, [seconds]);

  const handleResendOTP =
    async () => {
      console.log(email);

      try {

        await API.post(
          "/auth/login",
          {
            email
          }
        );

        alert(
          "OTP Sent Again"
        );

        setSeconds(20);

      }

      catch (error) {

        console.log(error);

        alert(
          "Failed to Resend OTP"
        );

      }

    };

  return (

    <div className="otp-page">

      <div className="otp-container">

        {/* LEFT SECTION */}

        <div className="otp-left">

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

        <div className="otp-right">

          <div className="otp-box">

            <h2>
              Login to your Productr Account
            </h2>

            <label>
              Enter OTP
            </label>

            {/* OTP INPUTS */}

            <div className="otp-inputs">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  type="text"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(e.target.value, index)}
                  ref={(el) => (inputRefs.current[index] = el)}
                />
              ))}
            </div>

            {/* BUTTON */}

            <button className="otp-btn" onClick={handleVerifyOTP} disabled={verifying}>
              {verifying ? "Verifying..." : "Verify OTP"}
            </button>

            {/* RESEND */}

            <p className="resend-text">

              Didn't receive OTP ?

              <span>

                <span

                  onClick={() => {

                    if (seconds === 0) {

                      handleResendOTP();

                    }

                  }}

                  style={{

                    cursor:
                      seconds === 0
                        ? "pointer"
                        : "not-allowed"

                  }}

                >

                  {
                    seconds > 0
                      ? `Resend in ${seconds}s`
                      : "Resend OTP"
                  }

                </span>

              </span>

            </p>

          </div>

        </div>

      </div>

    </div>
  );
};

export default OtpVerification;