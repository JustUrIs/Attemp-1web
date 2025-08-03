import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  AiOutlineSetting, 
  AiOutlineHeart, 
  AiOutlineBookmark,
  AiOutlineUser,
  AiOutlineLock,
  AiOutlineBell,
  AiOutlineQuestionCircle,
  AiOutlineInfoCircle,
  AiOutlineLogout,
  AiOutlineEdit,
  AiOutlineCamera,
  AiOutlineShare
} from 'react-icons/ai';

const AccountScreen = () => {
  const [activeTab, setActiveTab] = useState('videos');

  const tabs = [
    { id: 'videos', label: 'Videos', count: '12' },
    { id: 'liked', label: 'Liked', count: '89' },
    { id: 'private', label: 'Private', count: '3' }
  ];

  const stats = [
    { number: '1.2K', label: 'Following' },
    { number: '5.8K', label: 'Followers' },
    { number: '12.4K', label: 'Likes' }
  ];

  const menuItems = [
    {
      id: 'edit',
      icon: AiOutlineEdit,
      title: 'Edit profile',
      subtitle: 'Change your profile information'
    },
    {
      id: 'privacy',
      icon: AiOutlineLock,
      title: 'Privacy',
      subtitle: 'Manage your privacy settings'
    },
    {
      id: 'notifications',
      icon: AiOutlineBell,
      title: 'Notifications',
      subtitle: 'Control your notification preferences'
    },
    {
      id: 'help',
      icon: AiOutlineQuestionCircle,
      title: 'Help & Support',
      subtitle: 'Get help and contact support'
    },
    {
      id: 'about',
      icon: AiOutlineInfoCircle,
      title: 'About TikTok',
      subtitle: 'Learn more about the app'
    }
  ];

  const userVideos = [
    { id: 1, title: 'Dance Video #1', views: '2.1K', likes: '156' },
    { id: 2, title: 'Funny Moment', views: '1.8K', likes: '89' },
    { id: 3, title: 'Tutorial', views: '3.2K', likes: '234' },
    { id: 4, title: 'Daily Vlog', views: '1.5K', likes: '67' },
    { id: 5, title: 'Challenge', views: '4.7K', likes: '312' },
    { id: 6, title: 'Behind the Scenes', views: '2.9K', likes: '178' }
  ];

  return (
    <motion.div 
      className="account-screen"
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.3 }}
    >
      {/* Profile Header */}
      <motion.div 
        className="account-header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <motion.div 
          className="account-avatar"
          whileHover={{ scale: 1.05 }}
          style={{ cursor: 'pointer' }}
        >
          TC
        </motion.div>
        
        <div className="account-info">
          <h2>@tiktok_creator</h2>
          <p>Creative content creator 🎬✨</p>
          <p style={{ fontSize: '14px', color: 'rgba(255, 255, 255, 0.6)' }}>
            Joined January 2024
          </p>
        </div>

        <motion.button
          style={{
            background: 'transparent',
            border: '1px solid rgba(255, 255, 255, 0.3)',
            color: '#fff',
            padding: '8px 16px',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '14px'
          }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <AiOutlineEdit size={16} />
        </motion.button>
      </motion.div>

      {/* Stats */}
      <motion.div 
        className="stats-grid"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            className="stat-item"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 + index * 0.1 }}
          >
            <div className="stat-number">{stat.number}</div>
            <div className="stat-label">{stat.label}</div>
          </motion.div>
        ))}
      </motion.div>

      {/* Action Buttons */}
      <motion.div
        style={{
          display: 'flex',
          gap: '10px',
          marginBottom: '30px'
        }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <motion.button
          style={{
            flex: 1,
            background: 'rgba(255, 255, 255, 0.1)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            color: '#fff',
            padding: '12px',
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: '600'
          }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          Follow
        </motion.button>
        <motion.button
          style={{
            background: 'rgba(255, 255, 255, 0.1)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            color: '#fff',
            padding: '12px',
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '14px'
          }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <AiOutlineShare size={16} />
        </motion.button>
      </motion.div>

      {/* Content Tabs */}
      <motion.div
        style={{
          display: 'flex',
          gap: '20px',
          marginBottom: '20px',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          paddingBottom: '10px'
        }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        {tabs.map((tab) => (
          <motion.div
            key={tab.id}
            style={{
              color: activeTab === tab.id ? '#fff' : 'rgba(255, 255, 255, 0.7)',
              cursor: 'pointer',
              fontWeight: '600',
              fontSize: '16px',
              position: 'relative'
            }}
            onClick={() => setActiveTab(tab.id)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {tab.label}
            {activeTab === tab.id && (
              <motion.div
                style={{
                  position: 'absolute',
                  bottom: '-10px',
                  left: '0',
                  right: '0',
                  height: '2px',
                  background: '#fff',
                  borderRadius: '1px'
                }}
                layoutId="activeTab"
              />
            )}
          </motion.div>
        ))}
      </motion.div>

      {/* Videos Grid */}
      {activeTab === 'videos' && (
        <motion.div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '2px',
            marginBottom: '30px'
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          {userVideos.map((video, index) => (
            <motion.div
              key={video.id}
              style={{
                aspectRatio: '9/16',
                background: 'linear-gradient(45deg, #ff0050, #00f2ea)',
                borderRadius: '4px',
                position: 'relative',
                cursor: 'pointer'
              }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.7 + index * 0.05 }}
            >
              <div style={{
                position: 'absolute',
                bottom: '8px',
                left: '8px',
                right: '8px',
                fontSize: '10px',
                fontWeight: '600'
              }}>
                <div style={{ marginBottom: '2px' }}>{video.views}</div>
                <div style={{ color: 'rgba(255,255,255,0.8)' }}>{video.likes}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Settings Menu */}
      <motion.div
        className="menu-section"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <h3 className="menu-title">Settings</h3>
        
        {menuItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.id}
              className="menu-item"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.9 + index * 0.1 }}
            >
              <div className="menu-item-left">
                <div className="menu-icon">
                  <Icon size={20} />
                </div>
                <div>
                  <div style={{ fontWeight: '600', marginBottom: '2px' }}>
                    {item.title}
                  </div>
                  <div style={{ fontSize: '12px', color: 'rgba(255, 255, 255, 0.6)' }}>
                    {item.subtitle}
                  </div>
                </div>
              </div>
              <div style={{ color: 'rgba(255, 255, 255, 0.5)' }}>
                ›
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Logout Button */}
      <motion.div
        style={{ marginTop: '30px' }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
      >
        <motion.button
          style={{
            width: '100%',
            background: 'rgba(255, 59, 48, 0.1)',
            border: '1px solid rgba(255, 59, 48, 0.3)',
            color: '#ff3b30',
            padding: '15px',
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '16px',
            fontWeight: '600',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px'
          }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <AiOutlineLogout size={18} />
          Log Out
        </motion.button>
      </motion.div>
    </motion.div>
  );
};

export default AccountScreen;