import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  AiOutlineCamera, 
  AiOutlineVideoCamera, 
  AiOutlinePicture,
  AiOutlineMusic,
  AiOutlineSmile,
  AiOutlineEdit,
  AiOutlineUpload
} from 'react-icons/ai';

const PlusScreen = () => {
  const [selectedOption, setSelectedOption] = useState(null);

  const uploadOptions = [
    {
      id: 'camera',
      icon: AiOutlineCamera,
      title: 'Record',
      subtitle: 'Record a new video',
      color: '#ff0050'
    },
    {
      id: 'upload',
      icon: AiOutlineUpload,
      title: 'Upload',
      subtitle: 'Upload from gallery',
      color: '#00f2ea'
    },
    {
      id: 'template',
      icon: AiOutlinePicture,
      title: 'Template',
      subtitle: 'Use a template',
      color: '#ff6b35'
    },
    {
      id: 'music',
      icon: AiOutlineMusic,
      title: 'Music',
      subtitle: 'Add background music',
      color: '#8c52ff'
    },
    {
      id: 'effects',
      icon: AiOutlineSmile,
      title: 'Effects',
      subtitle: 'Add special effects',
      color: '#ffd23f'
    },
    {
      id: 'edit',
      icon: AiOutlineEdit,
      title: 'Edit',
      subtitle: 'Edit existing video',
      color: '#ff6b9d'
    }
  ];

  const handleOptionClick = (option) => {
    setSelectedOption(option);
    // Here you would typically open the camera, file picker, etc.
    console.log('Selected option:', option.title);
  };

  return (
    <motion.div 
      className="plus-screen"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.3 }}
    >
      <div className="plus-content">
        {/* Main Upload Button */}
        <motion.div
          className="plus-icon"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          style={{ cursor: 'pointer' }}
          onClick={() => handleOptionClick(uploadOptions[0])}
        >
          <AiOutlineCamera />
        </motion.div>

        <motion.h2 
          className="plus-title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          Create Content
        </motion.h2>

        <motion.p 
          className="plus-subtitle"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          Share your creativity with the world. Record a new video or upload from your gallery.
        </motion.p>

        {/* Upload Options Grid */}
        <motion.div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '15px',
            marginTop: '40px',
            width: '100%'
          }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          {uploadOptions.map((option, index) => {
            const Icon = option.icon;
            return (
              <motion.div
                key={option.id}
                style={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  borderRadius: '12px',
                  padding: '20px',
                  textAlign: 'center',
                  cursor: 'pointer',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  transition: 'all 0.3s ease'
                }}
                whileHover={{ 
                  scale: 1.05,
                  background: 'rgba(255, 255, 255, 0.1)',
                  borderColor: option.color
                }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleOptionClick(option)}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + index * 0.1 }}
              >
                <motion.div
                  style={{
                    width: '50px',
                    height: '50px',
                    borderRadius: '50%',
                    background: `linear-gradient(45deg, ${option.color}, ${option.color}80)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 15px',
                    fontSize: '24px'
                  }}
                  whileHover={{ scale: 1.1 }}
                >
                  <Icon />
                </motion.div>
                <div style={{ fontSize: '16px', fontWeight: '600', marginBottom: '5px' }}>
                  {option.title}
                </div>
                <div style={{ fontSize: '12px', color: 'rgba(255, 255, 255, 0.7)' }}>
                  {option.subtitle}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          style={{
            marginTop: '40px',
            width: '100%'
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '15px' }}>
            Quick Actions
          </h3>
          
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            {['Draft', 'Saved', 'Favorites', 'History'].map((action, index) => (
              <motion.button
                key={action}
                style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  borderRadius: '20px',
                  padding: '8px 16px',
                  color: '#fff',
                  fontSize: '14px',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
                whileHover={{ 
                  scale: 1.05,
                  background: 'rgba(255, 255, 255, 0.2)'
                }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.9 + index * 0.1 }}
              >
                {action}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Tips Section */}
        <motion.div
          style={{
            marginTop: '30px',
            padding: '20px',
            background: 'rgba(255, 255, 255, 0.05)',
            borderRadius: '12px',
            border: '1px solid rgba(255, 255, 255, 0.1)'
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
        >
          <h4 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '10px' }}>
            💡 Tips for Better Content
          </h4>
          <ul style={{ fontSize: '14px', color: 'rgba(255, 255, 255, 0.8)', lineHeight: '1.5' }}>
            <li>• Use good lighting for better video quality</li>
            <li>• Keep your content authentic and engaging</li>
            <li>• Add trending hashtags to reach more people</li>
            <li>• Engage with your audience in comments</li>
          </ul>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default PlusScreen;