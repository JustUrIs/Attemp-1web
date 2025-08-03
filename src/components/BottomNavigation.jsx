import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  AiOutlineHome, 
  AiOutlineSearch, 
  AiOutlinePlus, 
  AiOutlineMessage, 
  AiOutlineUser 
} from 'react-icons/ai';

const BottomNavigation = ({ currentTab, setCurrentTab }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { id: 'home', icon: AiOutlineHome, label: 'Home', path: '/' },
    { id: 'search', icon: AiOutlineSearch, label: 'Discover', path: '/search' },
    { id: 'plus', icon: AiOutlinePlus, label: 'Create', path: '/plus' },
    { id: 'inbox', icon: AiOutlineMessage, label: 'Inbox', path: '/inbox' },
    { id: 'account', icon: AiOutlineUser, label: 'Profile', path: '/account' }
  ];

  const handleNavClick = (item) => {
    setCurrentTab(item.id);
    navigate(item.path);
  };

  return (
    <motion.nav 
      className="bottom-nav"
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = location.pathname === item.path;
        
        return (
          <motion.div
            key={item.id}
            className={`nav-item ${isActive ? 'active' : ''}`}
            onClick={() => handleNavClick(item)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              className="nav-icon"
              animate={isActive ? { scale: 1.1 } : { scale: 1 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <Icon />
            </motion.div>
            <span className="nav-label">{item.label}</span>
          </motion.div>
        );
      })}
    </motion.nav>
  );
};

export default BottomNavigation;