import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiUser, FiBell, FiShield, FiLogOut } from 'react-icons/fi';
import { useAuth } from '../contexts/AuthContext';
import { useCurrency, currencySymbols } from '../contexts/CurrencyContext';
import './Settings.css';

const Settings = () => {
  const { currentUser, logout } = useAuth();
  const { currency, changeCurrency } = useCurrency();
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
            <div className="toggle-group currency-group">
              <div className="toggle-info">
                <label>Primary Currency</label>
                <p>Choose the currency symbol used across the app.</p>
              </div>
              <select 
                value={currency} 
                onChange={(e) => changeCurrency(e.target.value)}
                className="currency-select"
              >
                {Object.keys(currencySymbols).map((code) => (
                  <option key={code} value={code}>
                    {code} ({currencySymbols[code]})
                  </option>
                ))}
              </select>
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
