import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  AiOutlineHeart, 
  AiOutlineComment, 
  AiOutlineShare, 
  AiOutlineBookmark,
  AiOutlineMusic,
  AiOutlineUser
} from 'react-icons/ai';

const HomeScreen = () => {
  const [currentTab, setCurrentTab] = useState('forYou');
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);

  const tabs = [
    { id: 'live', label: 'LIVE' },
    { id: 'explore', label: 'Explore' },
    { id: 'shop', label: 'Shop' },
    { id: 'following', label: 'Following' },
    { id: 'friends', label: 'Friends' },
    { id: 'forYou', label: 'For You' }
  ];

  const videos = [
    {
      id: 1,
      username: '@tiktokuser1',
      description: 'Amazing dance moves! 💃 #dance #viral',
      likes: '2.1M',
      comments: '45.2K',
      shares: '12.3K',
      bookmarks: '89.1K',
      music: 'Original Sound - TikTok User',
      avatar: 'TU'
    },
    {
      id: 2,
      username: '@creativeuser',
      description: 'Check out this cool transition! ✨ #transition #creative',
      likes: '1.8M',
      comments: '32.1K',
      shares: '8.9K',
      bookmarks: '67.4K',
      music: 'Trending Beat - Music Creator',
      avatar: 'CU'
    },
    {
      id: 3,
      username: '@funnyvideos',
      description: 'This is hilarious! 😂 #funny #comedy',
      likes: '3.2M',
      comments: '78.5K',
      shares: '15.7K',
      bookmarks: '120.3K',
      music: 'Comedy Sound - Funny Videos',
      avatar: 'FV'
    }
  ];

  const currentVideo = videos[currentVideoIndex];

  const handleTabClick = (tabId) => {
    setCurrentTab(tabId);
  };

  const handleLike = () => {
    setIsLiked(!isLiked);
  };

  const handleBookmark = () => {
    setIsBookmarked(!isBookmarked);
  };

  const handleScroll = (direction) => {
    if (direction === 'up' && currentVideoIndex > 0) {
      setCurrentVideoIndex(currentVideoIndex - 1);
    } else if (direction === 'down' && currentVideoIndex < videos.length - 1) {
      setCurrentVideoIndex(currentVideoIndex + 1);
    }
  };

  useEffect(() => {
    const handleWheel = (e) => {
      if (e.deltaY > 0) {
        handleScroll('down');
      } else {
        handleScroll('up');
      }
    };

    window.addEventListener('wheel', handleWheel);
    return () => window.removeEventListener('wheel', handleWheel);
  }, [currentVideoIndex]);

  return (
    <div className="home-screen">
      {/* Top Navigation */}
      <motion.div 
        className="top-nav"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        <div className="nav-tabs">
          {tabs.map((tab) => (
            <motion.div
              key={tab.id}
              className={`nav-tab ${currentTab === tab.id ? 'active' : ''}`}
              onClick={() => handleTabClick(tab.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {tab.label}
            </motion.div>
          ))}
        </div>
        <motion.div
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          style={{ cursor: 'pointer' }}
        >
          <AiOutlineSearch size={24} />
        </motion.div>
      </motion.div>

      {/* Video Container */}
      <div className="video-container">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentVideo.id}
            className="video-item"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2 }}
            transition={{ duration: 0.3 }}
          >
            {/* Video Content */}
            <div className="video-content">
              <div style={{ marginBottom: '15px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                  <div className="avatar">{currentVideo.avatar}</div>
                  <span style={{ fontWeight: '600' }}>{currentVideo.username}</span>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    style={{
                      background: 'transparent',
                      border: '1px solid #fff',
                      color: '#fff',
                      padding: '4px 12px',
                      borderRadius: '4px',
                      fontSize: '12px',
                      cursor: 'pointer'
                    }}
                  >
                    Follow
                  </motion.button>
                </div>
                <p style={{ fontSize: '14px', lineHeight: '1.4' }}>
                  {currentVideo.description}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '10px' }}>
                  <AiOutlineMusic size={16} />
                  <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.8)' }}>
                    {currentVideo.music}
                  </span>
                </div>
              </div>
            </div>

            {/* Video Actions */}
            <div className="video-actions">
              <motion.div className="action-button" onClick={handleLike}>
                <motion.div 
                  className="action-icon"
                  animate={isLiked ? { scale: [1, 1.3, 1] } : {}}
                  transition={{ duration: 0.3 }}
                >
                  <AiOutlineHeart style={{ color: isLiked ? '#ff0050' : '#fff' }} />
                </motion.div>
                <span className="action-count">{currentVideo.likes}</span>
              </motion.div>

              <motion.div className="action-button">
                <div className="action-icon">
                  <AiOutlineComment />
                </div>
                <span className="action-count">{currentVideo.comments}</span>
              </motion.div>

              <motion.div className="action-button">
                <div className="action-icon">
                  <AiOutlineShare />
                </div>
                <span className="action-count">{currentVideo.shares}</span>
              </motion.div>

              <motion.div className="action-button" onClick={handleBookmark}>
                <motion.div 
                  className="action-icon"
                  animate={isBookmarked ? { scale: [1, 1.3, 1] } : {}}
                  transition={{ duration: 0.3 }}
                >
                  <AiOutlineBookmark style={{ color: isBookmarked ? '#00f2ea' : '#fff' }} />
                </motion.div>
                <span className="action-count">{currentVideo.bookmarks}</span>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default HomeScreen;