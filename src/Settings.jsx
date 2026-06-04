import React from "react";
import {
  FaBell,
  FaMoon,
  FaLock,
  FaUserShield,
} from "react-icons/fa";

import "./Settings.css";

const Settings = () => {
  const handleUpdatePassword = () => {
    alert("Password update not implemented in demo");
  };

  return (
    <div className="settings-page">

      {/* HEADER */}

      <div className="settings-header">

        <h1>Settings</h1>

        <p>
          Manage your account preferences and security
        </p>

      </div>

      {/* SETTINGS CONTAINER */}

      <div className="settings-container">

        {/* ACCOUNT SETTINGS */}

        <div className="settings-card">

          <div className="card-title">

            <FaUserShield className="card-icon" />

            <h2>Account Settings</h2>

          </div>

          <div className="setting-item">

            <div>
              <h3>Profile Visibility</h3>
              <p>Allow others to view your profile</p>
            </div>

            <label className="switch">
              <input type="checkbox" defaultChecked />
              <span className="slider"></span>
            </label>

          </div>

          <div className="setting-item">

            <div>
              <h3>Email Notifications</h3>
              <p>Receive account-related emails</p>
            </div>

            <label className="switch">
              <input type="checkbox" defaultChecked />
              <span className="slider"></span>
            </label>

          </div>

        </div>

        {/* NOTIFICATIONS */}

        <div className="settings-card">

          <div className="card-title">

            <FaBell className="card-icon" />

            <h2>Notifications</h2>

          </div>

          <div className="setting-item">

            <div>
              <h3>Push Notifications</h3>
              <p>Receive instant updates</p>
            </div>

            <label className="switch">
              <input type="checkbox" />
              <span className="slider"></span>
            </label>

          </div>

          <div className="setting-item">

            <div>
              <h3>Marketing Emails</h3>
              <p>Receive promotional offers</p>
            </div>

            <label className="switch">
              <input type="checkbox" />
              <span className="slider"></span>
            </label>

          </div>

        </div>

        {/* APPEARANCE */}

        <div className="settings-card">

          <div className="card-title">

            <FaMoon className="card-icon" />

            <h2>Appearance</h2>

          </div>

          <div className="setting-item">

            <div>
              <h3>Dark Mode</h3>
              <p>Switch to dark theme</p>
            </div>

            <label className="switch">
              <input type="checkbox" />
              <span className="slider"></span>
            </label>

          </div>

        </div>

        {/* SECURITY */}

        <div className="settings-card">

          <div className="card-title">

            <FaLock className="card-icon" />

            <h2>Security</h2>

          </div>

          <div className="input-group">

            <label>Current Password</label>

            <input
              type="password"
              placeholder="Enter current password"
            />

          </div>

          <div className="input-group">

            <label>New Password</label>

            <input
              type="password"
              placeholder="Enter new password"
            />

          </div>

          <button className="save-btn" onClick={handleUpdatePassword}>
            Update Password
          </button>

        </div>

      </div>

    </div>
  );
};

export default Settings;