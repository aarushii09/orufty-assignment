import React, { useRef } from "react";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaCamera,
} from "react-icons/fa";

import "./Profile.css";

const Profile = () => {
  const fileRef = useRef(null);

  const handleCamera = () => {
    fileRef.current?.click();
  };

  const handleSave = () => {
    alert("Profile save not implemented in demo");
  };

  const handleFileChange = (e) => {
    const f = e.target.files?.[0];
    if (f) alert(`Selected file: ${f.name}`);
  };

  return (
    <div className="profile-page">

      {/* PROFILE CARD */}

      <div className="profile-card">

        {/* TOP SECTION */}

        <div className="profile-top">

          <div className="profile-image">

            <img
              src="https://randomuser.me/api/portraits/women/44.jpg"
              alt="profile"
            />

            <input type="file" ref={fileRef} style={{ display: "none" }} onChange={handleFileChange} />

            <button className="camera-btn" onClick={handleCamera}>

              <FaCamera />

            </button>

          </div>

          <div className="profile-info">

            <h1>Aarushi Gupta</h1>

            <p>Frontend Developer</p>

          </div>

        </div>

        {/* DETAILS */}

        <div className="details-grid">

          <div className="detail-box">

            <FaEnvelope className="detail-icon" />

            <div>
              <h3>Email</h3>
              <p>aarushi@gmail.com</p>
            </div>

          </div>

          <div className="detail-box">

            <FaPhone className="detail-icon" />

            <div>
              <h3>Phone</h3>
              <p>+91 9876543210</p>
            </div>

          </div>

          <div className="detail-box">

            <FaMapMarkerAlt className="detail-icon" />

            <div>
              <h3>Location</h3>
              <p>Delhi, India</p>
            </div>

          </div>

        </div>

        {/* FORM */}

        <div className="profile-form">

          <div className="input-group">

            <label>Full Name</label>

            <input
              type="text"
              defaultValue="Aarushi Gupta"
            />

          </div>

          <div className="input-group">

            <label>Email Address</label>

            <input
              type="email"
              defaultValue="aarushi@gmail.com"
            />

          </div>

          <div className="input-group">

            <label>Phone Number</label>

            <input
              type="text"
              defaultValue="+91 9876543210"
            />

          </div>

          <div className="input-group">

            <label>Bio</label>

            <textarea rows="5">

Passionate frontend developer focused on building modern and responsive web applications.

            </textarea>

          </div>

          <button className="save-btn" onClick={handleSave}>
            Save Changes
          </button>

        </div>

      </div>

    </div>
  );
};

export default Profile;