import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { AiOutlineSearch, AiOutlineFire, AiOutlineTrendingUp } from 'react-icons/ai';

const SearchScreen = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('trending');

  const trendingHashtags = [
    '#dance', '#comedy', '#food', '#travel', '#fashion', '#beauty',
    '#fitness', '#music', '#art', '#gaming', '#pets', '#nature'
  ];

  const trendingVideos = [
    { id: 1, title: 'Amazing Dance', views: '2.1M', hashtag: '#dance' },
    { id: 2, title: 'Funny Moment', views: '1.8M', hashtag: '#comedy' },
    { id: 3, title: 'Delicious Food', views: '3.2M', hashtag: '#food' },
    { id: 4, title: 'Travel Vlog', views: '1.5M', hashtag: '#travel' },
    { id: 5, title: 'Fashion Show', views: '2.7M', hashtag: '#fashion' },
    { id: 6, title: 'Beauty Tutorial', views: '1.9M', hashtag: '#beauty' }
  ];

  const categories = [
    { id: 'trending', label: 'Trending', icon: AiOutlineFire },
    { id: 'top', label: 'Top', icon: AiOutlineTrendingUp },
    { id: 'users', label: 'Users', icon: AiOutlineSearch },
    { id: 'sounds', label: 'Sounds', icon: AiOutlineSearch },
    { id: 'live', label: 'LIVE', icon: AiOutlineSearch }
  ];

  return (
    <motion.div 
      className="search-screen"
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.3 }}
    >
      {/* Search Header */}
      <div className="search-header">
        <motion.div
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          <input
            type="text"
            className="search-input"
            placeholder="Search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </motion.div>
      </div>

      {/* Categories */}
      <div style={{ marginBottom: '20px' }}>
        <div style={{ display: 'flex', gap: '15px', overflowX: 'auto', paddingBottom: '10px' }}>
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <motion.button
                key={category.id}
                className={`nav-tab ${activeTab === category.id ? 'active' : ''}`}
                onClick={() => setActiveTab(category.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  whiteSpace: 'nowrap',
                  padding: '8px 16px',
                  background: activeTab === category.id ? 'rgba(255,255,255,0.1)' : 'transparent',
                  border: 'none',
                  borderRadius: '20px',
                  color: activeTab === category.id ? '#fff' : 'rgba(255,255,255,0.7)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px'
                }}
              >
                <Icon size={16} />
                {category.label}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Trending Section */}
      <div className="trending-section">
        <motion.h3 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          Trending Hashtags
        </motion.h3>
        
        <motion.div 
          className="trending-grid"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          {trendingHashtags.map((hashtag, index) => (
            <motion.div
              key={index}
              className="trending-item"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
            >
              {hashtag}
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Trending Videos */}
      <div style={{ marginTop: '30px' }}>
        <motion.h3 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          Trending Videos
        </motion.h3>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
          {trendingVideos.map((video, index) => (
            <motion.div
              key={video.id}
              className="trending-item"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                padding: '15px',
                textAlign: 'left'
              }}
            >
              <div style={{ marginBottom: '8px' }}>
                <div style={{ fontSize: '14px', fontWeight: '600', marginBottom: '4px' }}>
                  {video.title}
                </div>
                <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.8)' }}>
                  {video.views} views
                </div>
              </div>
              <div style={{ fontSize: '12px', color: '#00f2ea' }}>
                {video.hashtag}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Discover Section */}
      <div style={{ marginTop: '30px' }}>
        <motion.h3 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          Discover
        </motion.h3>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
          {Array.from({ length: 9 }, (_, index) => (
            <motion.div
              key={index}
              className="trending-item"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.7 + index * 0.05 }}
              style={{
                aspectRatio: '1/1',
                fontSize: '12px',
                fontWeight: '600'
              }}
            >
              #{index + 1}
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default SearchScreen;