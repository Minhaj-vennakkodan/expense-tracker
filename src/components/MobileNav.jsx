import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FiHome, 
  FiPieChart, 
  FiList, 
  FiSettings
} from 'react-icons/fi';
import './MobileNav.css';

const MobileNav = () => {
  const navItems = [
    { path: '/', name: 'Home', icon: <FiHome /> },
    { path: '/transactions', name: 'List', icon: <FiList /> },
    { path: '/analytics', name: 'Stats', icon: <FiPieChart /> },
    { path: '/settings', name: 'More', icon: <FiSettings /> },
  ];

  return (
    <div className="mobile-nav glass-panel">
      {navItems.map((item) => (
        <NavLink
          to={item.path}
          key={item.name}
          className={({ isActive }) => `mobile-nav-item ${isActive ? 'active' : ''}`}
        >
          {({ isActive }) => (
            <>
              <span className="mobile-icon">{item.icon}</span>
              <span className="mobile-name">{item.name}</span>
              {isActive && (
                <motion.div 
                  layoutId="mobile-indicator"
                  className="mobile-indicator"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
            </>
          )}
        </NavLink>
      ))}
    </div>
  );
};

export default MobileNav;
