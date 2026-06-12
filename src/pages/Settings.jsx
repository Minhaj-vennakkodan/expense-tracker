import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiUser, FiBell, FiShield, FiMoon, FiLogOut } from 'react-icons/fi';
import { useAuth } from '../contexts/AuthContext';
import './Settings.css';

const Settings = () => {
  const { currentUser, logout } = useAuth();
  const [notifications, setNotifications] = useState(true);

  return (
    <motion.div 
      className="settings-container"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <header className="settings-header">
        <div>
          <h1>Settings</h1>
          <p>Manage your account preferences.</p>
        </div>
      </header>

      <div className="settings-content">
        {/* Profile Section */}
        <div className="settings-section glass-panel">
          <div className="section-header">
            <div className="icon-wrapper"><FiUser /></div>
            <h2>Profile Details</h2>
          </div>
          <div className="section-body">
            <div className="info-group">
              <label>Full Name</label>
              <div className="info-value">{currentUser?.displayName || 'User'}</div>
            </div>
            <div className="info-group">
              <label>Email Address</label>
              <div className="info-value">{currentUser?.email}</div>
            </div>
          </div>
        </div>

        {/* Preferences Section */}
        <div className="settings-section glass-panel">
          <div className="section-header">
            <div className="icon-wrapper"><FiBell /></div>
            <h2>Preferences</h2>
          </div>
          <div className="section-body">
            <div className="toggle-group">
              <div className="toggle-info">
                <label>Email Notifications</label>
                <p>Receive monthly summaries and alerts.</p>
              </div>
              <label className="switch">
                <input 
                  type="checkbox" 
                  checked={notifications} 
                  onChange={() => setNotifications(!notifications)} 
                />
                <span className="slider round"></span>
              </label>
            </div>
            <div className="toggle-group">
              <div className="toggle-info">
                <label>Dark Mode</label>
                <p>Toggle dark theme (FinTrack is currently always dark!)</p>
              </div>
              <label className="switch">
                <input type="checkbox" checked={true} readOnly />
                <span className="slider round"></span>
              </label>
            </div>
          </div>
        </div>

        {/* Danger Zone */}
        <div className="settings-section glass-panel danger-zone">
          <div className="section-header">
            <div className="icon-wrapper danger"><FiShield /></div>
            <h2 className="text-red">Account Security</h2>
          </div>
          <div className="section-body">
            <button className="btn btn-outline" style={{width: '100%', marginBottom: '1rem'}}>
              Change Password
            </button>
            <button className="btn btn-danger" onClick={logout} style={{width: '100%'}}>
              <FiLogOut /> Log Out
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Settings;
