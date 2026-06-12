import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FiHome, 
  FiPieChart, 
  FiList, 
  FiSettings, 
  FiLogOut 
} from 'react-icons/fi';
import { useAuth } from '../contexts/AuthContext';
import './Sidebar.css';

const Sidebar = () => {
  const location = useLocation();
  const { logout } = useAuth();

  const navItems = [
    { path: '/', name: 'Dashboard', icon: <FiHome /> },
    { path: '/transactions', name: 'Transactions', icon: <FiList /> },
    { path: '/analytics', name: 'Analytics', icon: <FiPieChart /> },
    { path: '/settings', name: 'Settings', icon: <FiSettings /> },
  ];

  return (
    <motion.div 
      className="sidebar glass-panel"
      initial={{ x: -250 }}
      animate={{ x: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <div className="sidebar-header">
        <div className="logo-circle">
          <span className="logo-icon">F</span>
        </div>
        <h2 className="logo-text">FinTrack</h2>
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <NavLink
              to={item.path}
              key={item.name}
              className={`nav-item ${isActive ? 'active' : ''}`}
            >
              {isActive && (
                <motion.div 
                  layoutId="active-indicator"
                  className="active-indicator"
                  initial={false}
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-name">{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <button onClick={logout} className="nav-item logout-btn">
          <span className="nav-icon"><FiLogOut /></span>
          <span className="nav-name">Logout</span>
        </button>
      </div>
    </motion.div>
  );
};

export default Sidebar;
