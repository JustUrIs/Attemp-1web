import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  AiOutlineMessage, 
  AiOutlineHeart, 
  AiOutlineUserAdd,
  AiOutlineBell,
  AiOutlineSearch,
  AiOutlineMore
} from 'react-icons/ai';

const InboxScreen = () => {
  const [activeTab, setActiveTab] = useState('all');

  const tabs = [
    { id: 'all', label: 'All' },
    { id: 'likes', label: 'Likes' },
    { id: 'comments', label: 'Comments' },
    { id: 'followers', label: 'Followers' },
    { id: 'mentions', label: 'Mentions' }
  ];

  const messages = [
    {
      id: 1,
      type: 'like',
      username: '@dance_lover',
      avatar: 'DL',
      message: 'liked your video',
      time: '2m ago',
      isRead: false
    },
    {
      id: 2,
      type: 'comment',
      username: '@creative_user',
      avatar: 'CU',
      message: 'commented: "Amazing moves! 🔥"',
      time: '5m ago',
      isRead: false
    },
    {
      id: 3,
      type: 'follow',
      username: '@new_follower',
      avatar: 'NF',
      message: 'started following you',
      time: '10m ago',
      isRead: true
    },
    {
      id: 4,
      type: 'mention',
      username: '@friend_user',
      avatar: 'FU',
      message: 'mentioned you in a comment',
      time: '15m ago',
      isRead: true
    },
    {
      id: 5,
      type: 'like',
      username: '@music_lover',
      avatar: 'ML',
      message: 'liked your video',
      time: '20m ago',
      isRead: true
    },
    {
      id: 6,
      type: 'comment',
      username: '@art_creator',
      avatar: 'AC',
      message: 'commented: "Love this! 💕"',
      time: '25m ago',
      isRead: true
    }
  ];

  const getIconForType = (type) => {
    switch (type) {
      case 'like':
        return <AiOutlineHeart style={{ color: '#ff0050' }} />;
      case 'comment':
        return <AiOutlineMessage style={{ color: '#00f2ea' }} />;
      case 'follow':
        return <AiOutlineUserAdd style={{ color: '#ff6b35' }} />;
      case 'mention':
        return <AiOutlineBell style={{ color: '#8c52ff' }} />;
      default:
        return <AiOutlineMessage />;
    }
  };

  const filteredMessages = activeTab === 'all' 
    ? messages 
    : messages.filter(msg => msg.type === activeTab);

  return (
    <motion.div 
      className="inbox-screen"
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.3 }}
    >
      {/* Header */}
      <div className="inbox-header">
        <motion.h1 
          className="inbox-title"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          Inbox
        </motion.h1>
        <motion.div
          style={{ display: 'flex', gap: '15px', alignItems: 'center' }}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            style={{ cursor: 'pointer' }}
          >
            <AiOutlineSearch size={24} />
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            style={{ cursor: 'pointer' }}
          >
            <AiOutlineMore size={24} />
          </motion.div>
        </motion.div>
      </div>

      {/* Tabs */}
      <motion.div 
        className="inbox-tabs"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        {tabs.map((tab) => (
          <motion.div
            key={tab.id}
            className={`inbox-tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {tab.label}
          </motion.div>
        ))}
      </motion.div>

      {/* Messages List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        {filteredMessages.map((message, index) => (
          <motion.div
            key={message.id}
            className="message-item"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 + index * 0.1 }}
            whileHover={{ 
              background: 'rgba(255, 255, 255, 0.05)',
              transform: 'translateX(5px)'
            }}
            style={{
              opacity: message.isRead ? 0.7 : 1,
              background: message.isRead ? 'transparent' : 'rgba(255, 255, 255, 0.02)',
              borderRadius: '8px',
              marginBottom: '5px',
              padding: '15px',
              transition: 'all 0.3s ease'
            }}
          >
            <div className="avatar" style={{ 
              background: message.isRead 
                ? 'rgba(255, 255, 255, 0.3)' 
                : 'linear-gradient(45deg, #ff0050, #00f2ea)'
            }}>
              {message.avatar}
            </div>
            
            <div className="message-content">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                <span className="message-name">{message.username}</span>
                {!message.isRead && (
                  <motion.div
                    style={{
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      background: '#ff0050'
                    }}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.6 + index * 0.1 }}
                  />
                )}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                {getIconForType(message.type)}
                <span className="message-text">{message.message}</span>
              </div>
            </div>
            
            <div className="message-time" style={{ fontSize: '12px' }}>
              {message.time}
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Empty State */}
      {filteredMessages.length === 0 && (
        <motion.div
          style={{
            textAlign: 'center',
            padding: '40px 20px',
            color: 'rgba(255, 255, 255, 0.7)'
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div style={{ fontSize: '48px', marginBottom: '20px' }}>📭</div>
          <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '10px' }}>
            No {activeTab === 'all' ? 'notifications' : activeTab} yet
          </h3>
          <p style={{ fontSize: '14px', lineHeight: '1.5' }}>
            When you get {activeTab === 'all' ? 'notifications' : activeTab}, they'll appear here.
          </p>
        </motion.div>
      )}

      {/* Quick Actions */}
      <motion.div
        style={{
          position: 'fixed',
          bottom: '100px',
          right: '20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '15px'
        }}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.8 }}
      >
        <motion.button
          style={{
            width: '50px',
            height: '50px',
            borderRadius: '50%',
            background: 'linear-gradient(45deg, #ff0050, #00f2ea)',
            border: 'none',
            color: '#fff',
            fontSize: '20px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <AiOutlineMessage />
        </motion.button>
      </motion.div>
    </motion.div>
  );
};

export default InboxScreen;